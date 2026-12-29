import { ArrowRight, Calendar, MapPin, Mic, Moon, Pause, Play, Radio, Sun } from 'lucide-react';
import { RadioProgram } from '../data/radioData';
import { LiveRadioController } from '../hooks/useLiveRadio';
import { LivePlayerCard } from './LivePlayerCard';

interface HeroSectionProps {
  currentProgram: RadioProgram;
  isDark: boolean;
  onToggleTheme: () => void;
  isLiveHighlighted: boolean;
  radio: LiveRadioController;
}

export function HeroSection({
  currentProgram,
  isDark,
  onToggleTheme,
  isLiveHighlighted,
  radio
}: HeroSectionProps) {
  const activeShowName = currentProgram.title;

  return (
    <section id="inicio" className="relative">
      {/* Full-bleed Samaná park & temple hero */}
      <div className="relative min-h-[540px] lg:min-h-[600px] flex items-center overflow-hidden bg-[#072B20]">
        <img
          src="/assets/aistudio/Saman_-Parque_y_Templo_25bf7495.jpg"
          alt="Parque principal, letras de Samaná y templo parroquial en Samaná, Caldas"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Measured multi-stop scrim for crisp WCAG AA legibility while letting the temple shine */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#051F17]/90 via-[#06261C]/62 to-[#051F17]/15"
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
              <span className="block text-[#F59E0B] mt-1">EN LINEA ESTEREO</span>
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
                onClick={radio.togglePlay}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg text-sm font-bold tracking-wide bg-[#F59E0B] text-[#0B1F17] hover:bg-[#FBBF24] active:scale-[0.99] transition-all duration-150 shadow-sm cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {radio.isPlaying ? (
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

      {/* Live Broadcast Section featuring the adapted 340x340 embedded player */}
      <div
        id="reproductor-en-vivo"
        className="scroll-mt-20 bg-white dark:bg-[#0B221A] border-b border-[#E5E7E3] dark:border-[#18352A] transition-colors duration-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
          <div className="flex flex-col lg:flex-row items-center lg:items-center justify-between gap-8 lg:gap-12">
            {/* Left: Current program details & controls */}
            <div className="w-full lg:flex-1 min-w-0">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#E9F4EF] dark:bg-[#13382B] text-[#16654E] dark:text-[#4CD4A8] flex items-center justify-center shrink-0">
                  <Mic className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#16654E] dark:text-[#4CD4A8]">
                    <Radio className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>En este momento en la radio</span>
                  </p>
                  <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111D18] dark:text-[#F3F8F5] [text-wrap:balance]">
                    {activeShowName}
                  </h2>
                  <p className="mt-1.5 text-sm font-mono tabular-nums text-[#4D5E56] dark:text-[#A5BBB1]">
                    {currentProgram.startTime} – {currentProgram.endTime} · Con {currentProgram.host}
                  </p>
                </div>
              </div>

              <p className="mt-5 text-base text-[#4D5E56] dark:text-[#B0C4BA] leading-relaxed max-w-2xl">
                {currentProgram.description}
              </p>

              <p className="mt-3 text-xs sm:text-sm text-[#64756D] dark:text-[#8FA89C]">
                <span>Samaná, Caldas</span>
                <span aria-hidden="true" className="mx-2">·</span>
                <span>{currentProgram.genre}</span>
                <span aria-hidden="true" className="mx-2">·</span>
                <span>Señal digital en vivo</span>
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href="#programacion"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#16654E] dark:text-[#4CD4A8] hover:text-[#0B3D2E] dark:hover:text-[#7CE4C1] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Ver programación</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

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
              </div>
            </div>

            {/* Right: Inline live audio player card (no iframe, no popup) */}
            <div className="shrink-0 w-full sm:w-auto flex justify-center lg:justify-end">
              <LivePlayerCard radio={radio} isHighlighted={isLiveHighlighted} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
