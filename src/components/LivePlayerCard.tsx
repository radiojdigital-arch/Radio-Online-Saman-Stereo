import {
  Loader2,
  Pause,
  Play,
  RotateCcw,
  SlidersHorizontal,
  Volume2,
  VolumeX
} from 'lucide-react';
import {
  EQ_MAX_DB,
  EQ_MIN_DB,
  EQ_PRESETS,
  EqSettings,
  LiveRadioController
} from '../hooks/useLiveRadio';
import { StationLogo } from './StationLogo';

interface LivePlayerCardProps {
  radio: LiveRadioController;
  isHighlighted?: boolean;
}

const EQ_BANDS: Array<{
  key: keyof EqSettings;
  label: string;
  freq: string;
}> = [
  { key: 'bass', label: 'Graves', freq: '200 Hz' },
  { key: 'mid', label: 'Medios', freq: '1 kHz' },
  { key: 'treble', label: 'Agudos', freq: '3.2 kHz' }
];

function formatDb(value: number): string {
  if (value > 0) return `+${value} dB`;
  return `${value} dB`;
}

export function LivePlayerCard({
  radio,
  isHighlighted = false
}: LivePlayerCardProps) {
  const statusText = radio.error
    ? 'Error de conexión'
    : radio.isBuffering
      ? 'Conectando señal...'
      : radio.isPlaying
        ? 'Reproduciendo en vivo'
        : 'Listo para reproducir';

  const isFlat =
    radio.eq.bass === 0 && radio.eq.mid === 0 && radio.eq.treble === 0;

  return (
    <div
      className={`w-full max-w-[400px] rounded-2xl bg-[#07261C] text-white border border-[#1E4436] p-6 shadow-md transition-shadow duration-300 ${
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
            Samaná en línea estéreo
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

      {/* Interactive 3-band Equalizer */}
      <div className="mt-4 rounded-xl bg-[#041912] border border-white/10 p-4">
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#4CC9A0]">
            <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Ecualizador</span>
          </div>

          {!isFlat && (
            <button
              type="button"
              onClick={radio.resetEq}
              className="inline-flex items-center gap-1 text-[11px] font-medium text-[#B7CEC3] hover:text-white transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" aria-hidden="true" />
              <span>Restablecer</span>
            </button>
          )}
        </div>

        {/* Presets */}
        <div
          role="group"
          aria-label="Perfiles de ecualización"
          className="grid grid-cols-4 gap-1.5 mb-3.5"
        >
          {EQ_PRESETS.map((preset) => {
            const active =
              radio.eq.bass === preset.values.bass &&
              radio.eq.mid === preset.values.mid &&
              radio.eq.treble === preset.values.treble;
            return (
              <button
                key={preset.id}
                type="button"
                aria-pressed={active}
                onClick={() => radio.applyEqSettings(preset.values)}
                className={`px-2 py-1.5 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#F59E0B] text-[#0B1F17]'
                    : 'bg-white/5 text-[#C5D9CF] hover:bg-white/15 hover:text-white'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>

        {/* Sliders */}
        <div className="space-y-3">
          {EQ_BANDS.map(({ key, label, freq }) => {
            const value = radio.eq[key];
            const inputId = `eq-band-${key}`;
            return (
              <div key={key} className="space-y-1">
                <div className="flex items-baseline justify-between gap-2 text-xs">
                  <label htmlFor={inputId} className="font-semibold text-[#EAF3EE]">
                    {label}{' '}
                    <span className="font-mono text-[10px] font-normal text-[#89ADA0]">
                      {freq}
                    </span>
                  </label>
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      value === 0 ? 'text-[#89ADA0]' : 'text-[#FBBF24]'
                    }`}
                  >
                    {formatDb(value)}
                  </span>
                </div>
                <input
                  id={inputId}
                  type="range"
                  min={EQ_MIN_DB}
                  max={EQ_MAX_DB}
                  step={1}
                  value={value}
                  onChange={(e) => radio.setEqBand(key, Number(e.target.value))}
                  aria-label={`Ajustar ${label.toLowerCase()} en decibelios`}
                  className="w-full h-1.5 accent-[#F59E0B] cursor-pointer"
                />
              </div>
            );
          })}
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
    </div>
  );
}
