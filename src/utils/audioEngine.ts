// Web Audio + HTML5 Stream Audio Engine for Samaná Online Estéreo
// Supports real Icecast/Shoutcast/MP3 stream URLs when configured,
// and falls back to a warm harmonic ambient radio broadcast soundscape
// so playback, mute, and volume controls work reliably offline or in preview.

class RadioAudioEngine {
  private audioEl: HTMLAudioElement | null = null;
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private chordTimer: number | null = null;
  private activeOscillators: OscillatorNode[] = [];
  private isPlaying = false;
  private volume = 0.75;
  private muted = false;
  private onErrorCallback: ((msg: string) => void) | null = null;

  public setErrorHandler(cb: (msg: string) => void) {
    this.onErrorCallback = cb;
  }

  private getEffectiveGain(): number {
    return this.muted ? 0 : this.volume * 0.14;
  }

  public setVolume(nextVolume: number) {
    this.volume = Math.max(0, Math.min(1, nextVolume));
    if (this.audioEl) {
      this.audioEl.volume = this.muted ? 0 : this.volume;
    }
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(
        this.getEffectiveGain(),
        this.ctx.currentTime,
        0.05
      );
    }
  }

  public setMuted(nextMuted: boolean) {
    this.muted = nextMuted;
    if (this.audioEl) {
      this.audioEl.muted = nextMuted;
    }
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(
        this.getEffectiveGain(),
        this.ctx.currentTime,
        0.05
      );
    }
  }

  public async start(streamUrl?: string, baseHz = 220): Promise<void> {
    this.stop();
    this.isPlaying = true;

    const trimmedUrl = streamUrl?.trim();
    if (trimmedUrl) {
      try {
        const el = new Audio(trimmedUrl);
        el.crossOrigin = 'anonymous';
        el.volume = this.muted ? 0 : this.volume;
        el.muted = this.muted;
        this.audioEl = el;
        await el.play();
        return;
      } catch {
        this.audioEl = null;
        this.onErrorCallback?.(
          'No se pudo conectar con la URL externa; reproduciendo señal ambiental de respaldo.'
        );
      }
    }

    this.startAmbientHarmonic(baseHz);
  }

  private startAmbientHarmonic(baseHz: number) {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    masterGain.gain.exponentialRampToValueAtTime(
      Math.max(0.0001, this.getEffectiveGain()),
      ctx.currentTime + 0.6
    );
    masterGain.connect(ctx.destination);

    this.ctx = ctx;
    this.masterGain = masterGain;

    // Gentle Andean-inspired major/ninth acoustic chord progression
    const progressions = [
      [1, 1.25, 1.5, 1.875],
      [1.125, 1.333, 1.667, 2],
      [0.889, 1.125, 1.333, 1.667],
      [1, 1.25, 1.5, 2]
    ];
    let step = 0;

    const playChord = () => {
      if (!this.isPlaying || !this.ctx || !this.masterGain) return;
      const ratios = progressions[step % progressions.length];
      step += 1;

      const now = this.ctx.currentTime;
      ratios.forEach((ratio, idx) => {
        if (!this.ctx || !this.masterGain) return;
        const osc = this.ctx.createOscillator();
        const noteGain = this.ctx.createGain();
        osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(baseHz * ratio, now);

        noteGain.gain.setValueAtTime(0.0001, now);
        noteGain.gain.linearRampToValueAtTime(0.22 / ratios.length, now + 0.8 + idx * 0.12);
        noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 4.4);

        osc.connect(noteGain);
        noteGain.connect(this.masterGain);
        osc.start(now);
        osc.stop(now + 4.5);
        this.activeOscillators.push(osc);
      });
    };

    playChord();
    this.chordTimer = window.setInterval(playChord, 4200);
  }

  public stop() {
    this.isPlaying = false;

    if (this.audioEl) {
      this.audioEl.pause();
      this.audioEl.src = '';
      this.audioEl = null;
    }

    if (this.chordTimer !== null) {
      clearInterval(this.chordTimer);
      this.chordTimer = null;
    }

    this.activeOscillators.forEach((osc) => {
      try {
        osc.stop();
      } catch {
        // Ignore already stopped oscillators
      }
    });
    this.activeOscillators = [];

    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
      this.masterGain = null;
    }
  }
}

export const radioAudioEngine = new RadioAudioEngine();
