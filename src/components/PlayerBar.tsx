import {
  History,
  Moon,
  Pause,
  Play,
  Radio,
  Settings2,
  Sun,
  Volume2,
  VolumeX,
  X
} from 'lucide-react';
import { useState } from 'react';
import { RECENT_SONGS, RecentSong } from '../data/radioData';
import { StationLogo } from './StationLogo';

interface PlayerBarProps {
  isPlaying: boolean;
  onTogglePlay: () => void;
  title: string;
  subtitle: string;
  modeLabel: string;
  volume: number;
  isMuted: boolean;
  onVolumeChange: (val: number) => void;
  onToggleMute: () => void;
  onOpenStreamConfig: () => void;
  statusMessage?: string | null;
  isDark: boolean;
  onToggleTheme: () => void;
  activeSongId: string | null;
  onToggleSong: (song: RecentSong) => void;
}

export function PlayerBar({
  isPlaying,
  onTogglePlay,
  title,
  subtitle,
  modeLabel,
  volume,
  isMuted,
  onVolumeChange,
  onToggleMute,
  onOpenStreamConfig,
  statusMessage,
  isDark,
  onToggleTheme,
  activeSongId,
  onToggleSong
}: PlayerBarProps) {
  const [historyOpen, setHistoryOpen] = useState(false);

  return (
    <div
      role="region"
      aria-label="Reproductor de radio en vivo"
      className="fixed bottom-0 inset-x-0 z-40 bg-[#041C14]/98 backdrop-blur-md border-t-2 border-[#F59E0B] text-white"
    >
      {historyOpen && (
        <div
          role="dialog"
          aria-label="Historial de canciones recientes"
          className="absolute bottom-full right-4 sm:right-6 lg:right-8 mb-2 w-[calc(100vw-2rem)] sm:w-96 rounded-xl bg-[#07261C] border border-white/15 shadow-2xl overflow-hidden"
        >
          <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#4CC9A0]">
                Historial al aire
              </p>
              <h3 className="font-display text-sm font-bold text-white">
                Canciones Recientes
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setHistoryOpen(false)}
              aria-label="Cerrar historial"
              className="w-7 h-7 rounded-md hover:bg-white/10 flex items-center justify-center text-[#B7CEC3] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="divide-y divide-white/10 max-h-72 overflow-y-auto">
            {RECENT_SONGS.map((song) => {
              const isSongPlaying = activeSongId === song.id && isPlaying;
              return (
                <div
                  key={song.id}
                  className="px-4 py-2.5 flex items-center justify-between gap-3 hover:bg-white/5 transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <button
                      type="button"
                      onClick={() => onToggleSong(song)}
                      aria-label={
                        isSongPlaying
                          ? `Pausar ${song.title}`
                          : `Reproducir ${song.title}`
                      }
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                        isSongPlaying
                          ? 'bg-[#F59E0B] text-[#0B1F17]'
                          : 'bg-white/10 text-white hover:bg-[#F59E0B] hover:text-[#0B1F17]'
                      }`}
                    >
                      {isSongPlaying ? (
                        <Pause className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                      ) : (
                        <Play className="w-3.5 h-3.5 fill-current ml-0.5" aria-hidden="true" />
                      )}
                    </button>
                    <div className="min-w-0">
                      <p className="font-display text-xs font-bold text-white truncate">
                        {song.title}
                      </p>
                      <p className="text-[11px] text-[#9AC2B2] truncate">
                        {song.artist} · {song.genre}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-[11px] tabular-nums text-[#9AC2B2] shrink-0">
                    {song.playedAt}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4">
        {/* Left: Station Identity */}
        <div className="flex items-center gap-3 min-w-0">
          <StationLogo size="sm" />
          <div className="min-w-0">
            <p className="font-display text-xs sm:text-sm font-bold tracking-tight text-white truncate">
              SAMANÁ ONLINE ESTÉREO
            </p>
            <p className="text-[11px] sm:text-xs text-[#9AC2B2] truncate">
              {statusMessage || subtitle}
            </p>
          </div>
        </div>

        {/* Center: Equalizer + Play/Pause + Active Program */}
        <div className="flex items-center gap-3 sm:gap-5">
          {/* 5-bar waveform visualizer */}
          <div
            className="hidden md:flex items-center gap-1 h-6 w-10 justify-center"
            aria-hidden="true"
          >
            <span
              className={`w-1 h-4 rounded-full bg-[#38B28B] origin-bottom ${
                isPlaying ? 'animate-eq-1' : 'scale-y-[0.35] opacity-60'
              }`}
            />
            <span
              className={`w-1 h-6 rounded-full bg-[#38B28B] origin-bottom ${
                isPlaying ? 'animate-eq-2' : 'scale-y-[0.45] opacity-60'
              }`}
            />
            <span
              className={`w-1 h-5 rounded-full bg-[#F59E0B] origin-bottom ${
                isPlaying ? 'animate-eq-3' : 'scale-y-[0.3] opacity-60'
              }`}
            />
            <span
              className={`w-1 h-6 rounded-full bg-[#38B28B] origin-bottom ${
                isPlaying ? 'animate-eq-4' : 'scale-y-[0.5] opacity-60'
              }`}
            />
            <span
              className={`w-1 h-4 rounded-full bg-[#38B28B] origin-bottom ${
                isPlaying ? 'animate-eq-5' : 'scale-y-[0.35] opacity-60'
              }`}
            />
          </div>

          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={isPlaying ? 'Pausar transmisión' : 'Reproducir transmisión'}
            className="w-11 h-11 rounded-full bg-[#F59E0B] text-[#0B1F17] hover:bg-[#FBBF24] active:scale-95 transition-all flex items-center justify-center shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {isPlaying ? (
              <Pause className="w-5 h-5 fill-current" aria-hidden="true" />
            ) : (
              <Play className="w-5 h-5 fill-current ml-0.5" aria-hidden="true" />
            )}
          </button>

          <div className="hidden sm:block min-w-0 max-w-[220px] lg:max-w-[280px]">
            <p className="font-display text-sm font-bold text-white truncate">
              {title}
            </p>
            <p className="text-xs text-[#9AC2B2] truncate">
              Desde Samaná para el mundo
            </p>
          </div>
        </div>

        {/* Right: Mode label + Volume + Settings */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <span className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-white/15 bg-white/5 text-[11px] font-semibold tracking-wider uppercase text-[#FBBF24]">
            <Radio className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{modeLabel}</span>
          </span>

          <button
            type="button"
            onClick={onToggleMute}
            aria-label={isMuted ? 'Activar sonido' : 'Silenciar'}
            className="w-9 h-9 rounded-lg border border-white/15 hover:bg-white/10 flex items-center justify-center text-[#D7E6DF] transition-colors cursor-pointer"
          >
            {isMuted || volume === 0 ? (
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
            value={isMuted ? 0 : volume}
            onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
            aria-label="Control de volumen"
            className="hidden sm:block w-20 accent-[#F59E0B] cursor-pointer"
          />

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            title={isDark ? 'Modo claro' : 'Modo oscuro'}
            className="w-9 h-9 rounded-lg border border-white/15 hover:bg-white/10 flex items-center justify-center text-[#D7E6DF] transition-colors cursor-pointer"
          >
            {isDark ? (
              <Sun className="w-4 h-4 text-[#FBBF24]" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setHistoryOpen((prev) => !prev)}
            aria-expanded={historyOpen}
            aria-label="Ver canciones recientes"
            title="Canciones recientes"
            className={`w-9 h-9 rounded-lg border flex items-center justify-center transition-colors cursor-pointer ${
              historyOpen
                ? 'border-[#F59E0B] bg-[#F59E0B]/15 text-[#FBBF24]'
                : 'border-white/15 hover:bg-white/10 text-[#D7E6DF]'
            }`}
          >
            <History className="w-4 h-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onOpenStreamConfig}
            aria-label="Configurar señal de transmisión"
            title="Configurar transmisión"
            className="w-9 h-9 rounded-lg border border-white/15 hover:bg-white/10 flex items-center justify-center text-[#D7E6DF] transition-colors cursor-pointer"
          >
            <Settings2 className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
