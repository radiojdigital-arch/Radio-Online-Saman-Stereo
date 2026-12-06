import { ArrowRight, Calendar, MapPin, Mic, Moon, Pause, Play, Sun } from 'lucide-react';
import { IMAGES, RadioProgram } from '../data/radioData';

interface HeroSectionProps {
  isPlayingLive: boolean;
  onToggleLive: () => void;
  currentProgram: RadioProgram;
  customShowTitle?: string;
  isDark: boolean;
  onToggleTheme: () => void;
}

export function HeroSection({
  isPlayingLive,
  onToggleLive,
  currentProgram,
  customShowTitle,
  isDark,
  onToggleTheme
}: HeroSectionProps) {
  const activeShowName = customShowTitle?.trim() || currentProgram.title;

  return (
    <section id="inicio" className="relative">
      {/* Full-bleed regional Andean sunrise hero */}
      <div className="relative min-h-[540px] lg:min-h-[600px] flex items-center overflow-hidden bg-[#072B20]">
        <img
          src={IMAGES.heroMountains}
          alt="Amanecer sobre las montañas y valles de Samaná, Caldas"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Measured multi-stop scrim for crisp WCAG AA legibility */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#051F17]/92 via-[#06261C]/72 to-[#051F17]/30"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#051F17]/65 via-transparent to-transparent"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase text-[#FBBF24] mb-4">
              Radio con identidad regional
            </p>

            <h1 className="font-display font-extrabold tracking-tight leading-[1.02] text-white text-[clamp(2.5rem,5vw,4.35rem)] [text-wrap:balance]">
              SAMANÁ
              <span className="block text-[#F59E0B] mt-1">ONLINE ESTÉREO</span>
            </h1>

            <p className="mt-5 text-xl sm:text-2xl font-medium text-white/95 leading-snug [text-wrap:balance]">
              La voz que nos une, la música que nos identifica.
            </p>

            <p className="mt-2.5 text-base sm:text-lg text-white/80 max-w-xl leading-relaxed">
              Desde Samaná, Caldas, conectando corazones, historias y culturas.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onToggleLive}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg text-sm font-bold tracking-wide bg-[#F59E0B] text-[#0B1F17] hover:bg-[#FBBF24] active:scale-[0.99] transition-all duration-150 shadow-sm cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {isPlayingLive ? (
                  <>
                    <Pause className="w-4 h-4 fill-current" aria-hidden="true" />
                    <span>PAUSAR EN VIVO</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                    <span>ESCUCHAR EN VIVO</span>
                  </>
                )}
              </button>

              <a
                href="#programacion"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg text-sm font-semibold tracking-wide text-white border border-white/45 bg-white/10 hover:bg-white/20 transition-colors duration-150 backdrop-blur-xs whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <span>NUESTRA PROGRAMACIÓN</span>
              </a>
            </div>
          </div>
        </div>

        {/* Regional location attribution at bottom right */}
        <div className="hidden md:flex items-center gap-2 absolute bottom-6 right-8 z-10 text-xs text-white/85">
          <MapPin className="w-3.5 h-3.5 text-[#FBBF24]" aria-hidden="true" />
          <span>Samaná, el corazón del Oriente de Caldas</span>
        </div>
      </div>

      {/* Live Now Strip anchored directly below Hero */}
      <div className="bg-white dark:bg-[#0B221A] border-b border-[#E5E7E3] dark:border-[#18352A] transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <div className="w-11 h-11 rounded-full bg-[#E9F4EF] dark:bg-[#13382B] text-[#16654E] dark:text-[#4CD4A8] flex items-center justify-center shrink-0">
              <Mic className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#16654E] dark:text-[#4CD4A8]">
                En este momento en la radio
              </p>
              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                <h2 className="font-display text-base sm:text-lg font-bold text-[#111D18] dark:text-[#F3F8F5] truncate">
                  {activeShowName}
                </h2>
                <span className="text-xs sm:text-sm text-[#4D5E56] dark:text-[#A5BBB1] font-mono tabular-nums">
                  {currentProgram.startTime} – {currentProgram.endTime} · Con {currentProgram.host}
                </span>
              </div>
              <p className="text-sm text-[#576760] dark:text-[#96AEA3] truncate">
                {currentProgram.description}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 shrink-0 self-start sm:self-center">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[#FAFAF8] dark:bg-[#112F24] text-[#111D18] dark:text-[#EDF4F0] border border-[#DCE5E0] dark:border-[#244A3B] hover:border-[#9EB9AE] dark:hover:border-[#39705A] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {isDark ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-[#FBBF24]" aria-hidden="true" />
                  <span>Modo claro</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-[#16654E]" aria-hidden="true" />
                  <span>Modo oscuro</span>
                </>
              )}
            </button>

            <a
              href="#programacion"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#16654E] dark:text-[#4CD4A8] hover:text-[#0B3D2E] dark:hover:text-[#7CE4C1] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Ver programación</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
