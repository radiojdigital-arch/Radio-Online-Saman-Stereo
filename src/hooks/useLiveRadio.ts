import Hls from 'hls.js';
import { useCallback, useEffect, useRef, useState } from 'react';

export const LIVE_PLAYER_URL =
  'https://embed.clrd.net/player/01a2c3af-577e-7d91-837c-b06d16ea50cd';

export const LIVE_STREAM_URL =
  'https://hls.cloudrad.io/bf4170a6/stream.m3u8?from=p-16ea50cd';

const EQ_STORAGE_KEY = 'samana_radio_eq';

export const EQ_MIN_DB = -12;
export const EQ_MAX_DB = 12;

export interface EqSettings {
  bass: number;
  mid: number;
  treble: number;
}

export const DEFAULT_EQ: EqSettings = {
  bass: 0,
  mid: 0,
  treble: 0
};

export interface EqPreset {
  id: string;
  label: string;
  values: EqSettings;
}

export const EQ_PRESETS: EqPreset[] = [
  { id: 'flat', label: 'Plano', values: { bass: 0, mid: 0, treble: 0 } },
  { id: 'voice', label: 'Voz', values: { bass: -2, mid: 4, treble: 2 } },
  { id: 'music', label: 'Música', values: { bass: 3, mid: 0, treble: 3 } },
  { id: 'bass', label: 'Graves+', values: { bass: 6, mid: -1, treble: 1 } }
];

function clampDb(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(EQ_MIN_DB, Math.min(EQ_MAX_DB, Math.round(value)));
}

function loadSavedEq(): EqSettings {
  try {
    const raw = localStorage.getItem(EQ_STORAGE_KEY);
    if (!raw) return DEFAULT_EQ;
    const parsed = JSON.parse(raw) as Partial<EqSettings>;
    return {
      bass: typeof parsed.bass === 'number' ? clampDb(parsed.bass) : 0,
      mid: typeof parsed.mid === 'number' ? clampDb(parsed.mid) : 0,
      treble: typeof parsed.treble === 'number' ? clampDb(parsed.treble) : 0
    };
  } catch {
    return DEFAULT_EQ;
  }
}

export interface LiveRadioController {
  isPlaying: boolean;
  isBuffering: boolean;
  error: string | null;
  volume: number;
  isMuted: boolean;
  eq: EqSettings;
  togglePlay: () => void;
  startPlay: () => void;
  setVolume: (next: number) => void;
  toggleMute: () => void;
  setEqBand: (band: keyof EqSettings, value: number) => void;
  applyEqSettings: (next: EqSettings) => void;
  resetEq: () => void;
}

interface AudioEqGraph {
  ctx: AudioContext;
  source: MediaElementAudioSourceNode;
  bass: BiquadFilterNode;
  mid: BiquadFilterNode;
  treble: BiquadFilterNode;
}

export function useLiveRadio(): LiveRadioController {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const hlsRef = useRef<Hls | null>(null);
  const eqGraphRef = useRef<AudioEqGraph | null>(null);
  const desiredPlayingRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [volume, setVolumeState] = useState(0.85);
  const [isMuted, setIsMuted] = useState(false);
  const [eq, setEq] = useState<EqSettings>(loadSavedEq);

  const eqRef = useRef<EqSettings>(eq);
  useEffect(() => {
    eqRef.current = eq;
    try {
      localStorage.setItem(EQ_STORAGE_KEY, JSON.stringify(eq));
    } catch {
      // Ignore storage errors
    }
  }, [eq]);

  const applyFilterGains = useCallback((settings: EqSettings) => {
    const graph = eqGraphRef.current;
    if (!graph) return;
    const now = graph.ctx.currentTime;
    graph.bass.gain.setTargetAtTime(settings.bass, now, 0.02);
    graph.mid.gain.setTargetAtTime(settings.mid, now, 0.02);
    graph.treble.gain.setTargetAtTime(settings.treble, now, 0.02);
  }, []);

  const ensureEqGraph = useCallback((audio: HTMLAudioElement) => {
    if (eqGraphRef.current) {
      if (eqGraphRef.current.ctx.state === 'suspended') {
        void eqGraphRef.current.ctx.resume().catch(() => {});
      }
      return;
    }

    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return;

      const ctx = new AudioCtx();
      const source = ctx.createMediaElementSource(audio);

      const bass = ctx.createBiquadFilter();
      bass.type = 'lowshelf';
      bass.frequency.value = 200;
      bass.gain.value = eqRef.current.bass;

      const mid = ctx.createBiquadFilter();
      mid.type = 'peaking';
      mid.frequency.value = 1000;
      mid.Q.value = 1.0;
      mid.gain.value = eqRef.current.mid;

      const treble = ctx.createBiquadFilter();
      treble.type = 'highshelf';
      treble.frequency.value = 3200;
      treble.gain.value = eqRef.current.treble;

      source.connect(bass);
      bass.connect(mid);
      mid.connect(treble);
      treble.connect(ctx.destination);

      eqGraphRef.current = { ctx, source, bass, mid, treble };
      if (ctx.state === 'suspended') {
        void ctx.resume().catch(() => {});
      }
    } catch {
      // Fallback gracefully to direct element playback if Web Audio graph is unavailable
    }
  }, []);

  const destroyHls = useCallback(() => {
    if (hlsRef.current) {
      hlsRef.current.destroy();
      hlsRef.current = null;
    }
  }, []);

  const ensureAudioElement = useCallback((): HTMLAudioElement => {
    if (audioRef.current) {
      return audioRef.current;
    }

    const audio = new Audio();
    audio.crossOrigin = 'anonymous';
    audio.preload = 'none';
    audio.volume = isMuted ? 0 : volume;
    audio.muted = isMuted;

    audio.addEventListener('playing', () => {
      setIsPlaying(true);
      setIsBuffering(false);
      setError(null);
    });

    audio.addEventListener('waiting', () => {
      if (desiredPlayingRef.current) {
        setIsBuffering(true);
      }
    });

    audio.addEventListener('stalled', () => {
      if (desiredPlayingRef.current) {
        setIsBuffering(true);
      }
    });

    audio.addEventListener('pause', () => {
      setIsPlaying(false);
      setIsBuffering(false);
    });

    audio.addEventListener('error', () => {
      if (desiredPlayingRef.current) {
        setIsPlaying(false);
        setIsBuffering(false);
        setError('No se pudo reproducir la señal en vivo. Intenta nuevamente.');
      }
    });

    audioRef.current = audio;
    return audio;
  }, [isMuted, volume]);

  const stopPlay = useCallback(() => {
    desiredPlayingRef.current = false;
    setIsPlaying(false);
    setIsBuffering(false);
    destroyHls();
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
    }
  }, [destroyHls]);

  const startPlay = useCallback(() => {
    setError(null);
    desiredPlayingRef.current = true;
    setIsBuffering(true);

    const audio = ensureAudioElement();
    audio.volume = isMuted ? 0 : volume;
    audio.muted = isMuted;
    ensureEqGraph(audio);

    destroyHls();

    if (Hls.isSupported()) {
      const hls = new Hls({
        enableWorker: true,
        lowLatencyMode: true
      });
      hlsRef.current = hls;

      hls.on(Hls.Events.ERROR, (_event, data) => {
        if (!data.fatal || !desiredPlayingRef.current) {
          return;
        }
        if (data.type === Hls.ErrorTypes.NETWORK_ERROR) {
          hls.startLoad();
        } else if (data.type === Hls.ErrorTypes.MEDIA_ERROR) {
          hls.recoverMediaError();
        } else {
          desiredPlayingRef.current = false;
          setIsPlaying(false);
          setIsBuffering(false);
          setError('La señal en vivo no está disponible en este momento.');
          destroyHls();
        }
      });

      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        if (!desiredPlayingRef.current) return;
        void audio.play().catch(() => {
          desiredPlayingRef.current = false;
          setIsPlaying(false);
          setIsBuffering(false);
          setError('Pulsa reproducir nuevamente para iniciar el audio.');
        });
      });

      hls.loadSource(LIVE_STREAM_URL);
      hls.attachMedia(audio);
      return;
    }

    if (audio.canPlayType('application/vnd.apple.mpegurl')) {
      audio.src = LIVE_STREAM_URL;
      void audio.play().catch(() => {
        desiredPlayingRef.current = false;
        setIsPlaying(false);
        setIsBuffering(false);
        setError('Pulsa reproducir nuevamente para iniciar el audio.');
      });
      return;
    }

    desiredPlayingRef.current = false;
    setIsPlaying(false);
    setIsBuffering(false);
    setError('Tu navegador no es compatible con la señal en vivo.');
  }, [destroyHls, ensureAudioElement, ensureEqGraph, isMuted, volume]);

  const togglePlay = useCallback(() => {
    if (isPlaying || isBuffering) {
      stopPlay();
    } else {
      startPlay();
    }
  }, [isBuffering, isPlaying, startPlay, stopPlay]);

  const setVolume = useCallback((next: number) => {
    const clamped = Math.max(0, Math.min(1, next));
    setVolumeState(clamped);
    if (clamped > 0) {
      setIsMuted(false);
    }
    const audio = audioRef.current;
    if (audio) {
      audio.volume = clamped;
      audio.muted = clamped === 0;
    }
  }, []);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      const audio = audioRef.current;
      if (audio) {
        audio.muted = next;
        audio.volume = next ? 0 : volume;
      }
      return next;
    });
  }, [volume]);

  const setEqBand = useCallback(
    (band: keyof EqSettings, value: number) => {
      const clamped = clampDb(value);
      setEq((prev) => {
        const next = { ...prev, [band]: clamped };
        applyFilterGains(next);
        return next;
      });
    },
    [applyFilterGains]
  );

  const applyEqSettings = useCallback(
    (next: EqSettings) => {
      const sanitized: EqSettings = {
        bass: clampDb(next.bass),
        mid: clampDb(next.mid),
        treble: clampDb(next.treble)
      };
      setEq(sanitized);
      applyFilterGains(sanitized);
    },
    [applyFilterGains]
  );

  const resetEq = useCallback(() => {
    setEq(DEFAULT_EQ);
    applyFilterGains(DEFAULT_EQ);
  }, [applyFilterGains]);

  useEffect(() => {
    return () => {
      desiredPlayingRef.current = false;
      destroyHls();
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.removeAttribute('src');
        audioRef.current = null;
      }
      if (eqGraphRef.current) {
        void eqGraphRef.current.ctx.close().catch(() => {});
        eqGraphRef.current = null;
      }
    };
  }, [destroyHls]);

  return {
    isPlaying,
    isBuffering,
    error,
    volume,
    isMuted,
    eq,
    togglePlay,
    startPlay,
    setVolume,
    toggleMute,
    setEqBand,
    applyEqSettings,
    resetEq
  };
}
