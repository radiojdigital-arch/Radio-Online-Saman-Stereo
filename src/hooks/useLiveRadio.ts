import Hls from 'hls.js';
import { useCallback, useEffect, useRef, useState } from 'react';

export const LIVE_PLAYER_URL =
  'https://embed.clrd.net/player/01a2c3af-577e-7d91-837c-b06d16ea50cd';

export const LIVE_STREAM_URL =
  'https://hls.cloudrad.io/bf4170a6/stream.m3u8?from=p-16ea50cd';

export interface LiveRadioController {
  isPlaying: boolean;
  isBuffering: boolean;
  error: string | null;
  volume: number;
  isMuted: boolean;
  togglePlay: () => void;
  startPlay: () => void;
  setVolume: (next: number) => void;
  toggleMute: () => void;
}

export function useLiveRadio(): LiveRadioController {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const hlsRef = useRef<Hls | null>(null);
  const desiredPlayingRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [volume, setVolumeState] = useState(0.85);
  const [isMuted, setIsMuted] = useState(false);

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
  }, [destroyHls, ensureAudioElement, isMuted, volume]);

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

  useEffect(() => {
    return () => {
      desiredPlayingRef.current = false;
      destroyHls();
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.removeAttribute('src');
        audioRef.current = null;
      }
    };
  }, [destroyHls]);

  return {
    isPlaying,
    isBuffering,
    error,
    volume,
    isMuted,
    togglePlay,
    startPlay,
    setVolume,
    toggleMute
  };
}
