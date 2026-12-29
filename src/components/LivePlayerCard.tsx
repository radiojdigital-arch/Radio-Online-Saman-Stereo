import { Check, Copy, Loader2, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { useState } from 'react';
import { LIVE_PLAYER_URL, LiveRadioController } from '../hooks/useLiveRadio';
import { StationLogo } from './StationLogo';

interface LivePlayerCardProps {
  radio: LiveRadioController;
  isHighlighted?: boolean;
}

export function LivePlayerCard({
  radio,
  isHighlighted = false
}: LivePlayerCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(LIVE_PLAYER_URL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const statusText = radio.error
    ? 'Error de conexión'
    : radio.isBuffering
      ? 'Conectando señal...'
      : radio.isPlaying
        ? 'Reproduciendo en vivo'
        : 'Listo para reproducir';

  return (
    <div
      className={`w-full max-w-[390px] rounded-2xl bg-[#07261C] text-white border border-[#1E4436] p-6 shadow-md transition-shadow duration-300 ${
        isHighlighted
          ? 'ring-2 ring-[#F59E0B] ring-offset-4 ring-offset-white dark:ring-offset-[#0B221A]'
          : ''
      }`}
    >
      <div className="flex items-center gap-4">
        <StationLogo size="lg" />
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4CC9A0]">
            Señal digital en vivo
          </p>
          <h3 className="mt-0.5 font-display text-lg font-bold text-white leading-tight">
            Samaná en Línea Estéreo
          </h3>
          <p className="mt-1 text-xs text-[#9AC2B2]">{statusText}</p>
        </div>
      </div>

      {/* Inline Audio Controls */}
      <div className="mt-6 flex items-center gap-4 rounded-xl bg-[#041912] border border-white/10 px-4 py-3.5">
        <button
          type="button"
          onClick={radio.togglePlay}
          aria-label={
            radio.isPlaying || radio.isBuffering
              ? 'Pausar radio en vivo'
              : 'Reproducir radio en vivo'
          }
          className="w-12 h-12 rounded-full bg-[#F59E0B] text-[#0B1F17] hover:bg-[#FBBF24] active:scale-95 transition-all flex items-center justify-center shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {radio.isBuffering ? (
            <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
          ) : radio.isPlaying ? (
            <Pause className="w-5 h-5 fill-current" aria-hidden="true" />
          ) : (
            <Play className="w-5 h-5 fill-current ml-0.5" aria-hidden="true" />
          )}
        </button>

        {/* Equalizer bars */}
        <div
          className="flex items-center gap-1 h-7 w-10 justify-center shrink-0"
          aria-hidden="true"
        >
          <span
            className={`w-1 h-4 rounded-full bg-[#38B28B] origin-bottom ${
              radio.isPlaying ? 'animate-eq-1' : 'scale-y-[0.35] opacity-55'
            }`}
          />
          <span
            className={`w-1 h-6 rounded-full bg-[#38B28B] origin-bottom ${
              radio.isPlaying ? 'animate-eq-2' : 'scale-y-[0.45] opacity-55'
            }`}
          />
          <span
            className={`w-1 h-5 rounded-full bg-[#F59E0B] origin-bottom ${
              radio.isPlaying ? 'animate-eq-3' : 'scale-y-[0.3] opacity-55'
            }`}
          />
          <span
            className={`w-1 h-6 rounded-full bg-[#38B28B] origin-bottom ${
              radio.isPlaying ? 'animate-eq-4' : 'scale-y-[0.5] opacity-55'
            }`}
          />
          <span
            className={`w-1 h-4 rounded-full bg-[#38B28B] origin-bottom ${
              radio.isPlaying ? 'animate-eq-5' : 'scale-y-[0.35] opacity-55'
            }`}
          />
        </div>

        {/* Volume */}
        <div className="flex items-center gap-2 flex-1 min-w-0 justify-end">
          <button
            type="button"
            onClick={radio.toggleMute}
            aria-label={radio.isMuted ? 'Activar sonido' : 'Silenciar'}
            className="w-8 h-8 rounded-lg hover:bg-white/10 flex items-center justify-center text-[#D7E6DF] transition-colors cursor-pointer shrink-0"
          >
            {radio.isMuted || radio.volume === 0 ? (
              <VolumeX className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Volume2 className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={radio.isMuted ? 0 : radio.volume}
            onChange={(e) => radio.setVolume(parseFloat(e.target.value))}
            aria-label="Volumen de la radio"
            className="w-24 sm:w-28 accent-[#F59E0B] cursor-pointer"
          />
        </div>
      </div>

      {radio.error && (
        <p
          role="alert"
          className="mt-3 text-xs text-amber-200 bg-amber-950/60 border border-amber-500/40 rounded-lg px-3 py-2"
        >
          {radio.error}
        </p>
      )}

      <div className="mt-4 pt-4 border-t border-white/10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#9AC2B2] mb-1.5">
          URL del reproductor
        </p>
        <div className="flex items-center gap-2 rounded-lg bg-[#041912] border border-white/10 px-3 py-2">
          <span
            className="min-w-0 flex-1 font-mono text-xs text-[#D7E6DF] truncate select-all"
            title={LIVE_PLAYER_URL}
          >
            {LIVE_PLAYER_URL}
          </span>
          <button
            type="button"
            onClick={() => void handleCopyUrl()}
            aria-label={copied ? 'Enlace copiado' : 'Copiar URL del reproductor'}
            className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#4CC9A0]" aria-hidden="true" />
                <span>Copiado</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Copiar</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
