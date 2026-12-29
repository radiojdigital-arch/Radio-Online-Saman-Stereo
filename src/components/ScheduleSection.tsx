import { Heart, Play, Radio } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PROGRAM_SCHEDULE, RadioProgram } from '../data/radioData';

interface ScheduleSectionProps {
  currentProgram: RadioProgram;
  onFocusLivePlayer: () => void;
  selectedDay?: RadioProgram['dayGroup'];
  onDayChange?: (day: RadioProgram['dayGroup']) => void;
  favoriteProgramIds: string[];
  onToggleFavoriteProgram: (id: string) => void;
}

const DAY_GROUPS: RadioProgram['dayGroup'][] = [
  'Lunes a Viernes',
  'Sábados',
  'Domingos'
];

export function ScheduleSection({
  currentProgram,
  onFocusLivePlayer,
  selectedDay,
  onDayChange,
  favoriteProgramIds,
  onToggleFavoriteProgram
}: ScheduleSectionProps) {
  const [internalDay, setInternalDay] = useState<RadioProgram['dayGroup']>(
    selectedDay ?? currentProgram.dayGroup
  );

  useEffect(() => {
    if (selectedDay) {
      setInternalDay(selectedDay);
    }
  }, [selectedDay]);

  const activeDay = selectedDay ?? internalDay;

  const handleSelectDay = (day: RadioProgram['dayGroup']) => {
    setInternalDay(day);
    onDayChange?.(day);
  };

  const programs = PROGRAM_SCHEDULE.filter((p) => p.dayGroup === activeDay);

  return (
    <section
      id="programacion"
      className="py-16 lg:py-20 bg-white dark:bg-[#091D16] border-t border-b border-[#E5E7E3] dark:border-[#18352A] transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#16654E] dark:text-[#4CD4A8] mb-2">
              Parrilla de programación
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111D18] dark:text-[#F3F8F5] [text-wrap:balance]">
              Horarios que acompañan tu día
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Seleccionar día de programación"
            className="inline-flex items-center gap-1 p-1 bg-[#EFF3F0] dark:bg-[#102B22] rounded-lg self-start md:self-auto"
          >
            {DAY_GROUPS.map((day) => {
              const selected = activeDay === day;
              return (
                <button
                  key={day}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleSelectDay(day)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    selected
                      ? 'bg-white dark:bg-[#1B4234] text-[#111D18] dark:text-white shadow-xs'
                      : 'text-[#4D5E56] dark:text-[#A8BEB3] hover:text-[#111D18] dark:hover:text-white'
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>
        </div>

        <div className="divide-y divide-[#E5E7E3] dark:divide-[#18352A] border-t border-b border-[#E5E7E3] dark:border-[#18352A]">
          {programs.map((program) => {
            const isLiveNow = program.id === currentProgram.id;
            return (
              <div
                key={program.id}
                className={`py-5 px-4 sm:px-6 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-colors ${
                  isLiveNow
                    ? 'bg-[#F2F8F5] dark:bg-[#113025]'
                    : 'hover:bg-[#FAFAF8] dark:hover:bg-[#0D271E]'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-8 min-w-0">
                  <div className="font-mono text-sm font-semibold tabular-nums text-[#16654E] dark:text-[#4CD4A8] w-32 shrink-0">
                    {program.startTime} – {program.endTime}
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <h3 className="font-display text-lg font-bold text-[#111D18] dark:text-[#F3F8F5]">
                        {program.title}
                      </h3>
                      {isLiveNow && (
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#16654E] dark:text-[#FBBF24]">
                          <Radio className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Al aire ahora</span>
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-sm text-[#4D5E56] dark:text-[#B0C4BA] leading-relaxed max-w-2xl">
                      {program.description}
                    </p>
                    <p className="mt-1.5 text-xs text-[#64756D] dark:text-[#8FA89C]">
                      <span>Conducción: {program.host}</span>
                      <span aria-hidden="true" className="mx-2">·</span>
                      <span>{program.genre}</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0 self-start md:self-center">
                  {isLiveNow && (
                    <button
                      type="button"
                      onClick={onFocusLivePlayer}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs font-bold bg-[#F59E0B] text-[#0B1F17] hover:bg-[#FBBF24] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                      <span>Sintonizar ahora</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => onToggleFavoriteProgram(program.id)}
                    aria-pressed={favoriteProgramIds.includes(program.id)}
                    aria-label={
                      favoriteProgramIds.includes(program.id)
                        ? `Quitar ${program.title} de favoritos`
                        : `Guardar ${program.title} en favoritos`
                    }
                    className={`w-10 h-10 rounded-lg border flex items-center justify-center transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16654E] dark:focus-visible:outline-[#4CD4A8] ${
                      favoriteProgramIds.includes(program.id)
                        ? 'border-[#FECDD3] dark:border-[#881337] bg-[#FFF1F2] dark:bg-[#4C0519]/50 text-[#E11D48] dark:text-[#FB7185]'
                        : 'border-[#DCE5E0] dark:border-[#234A3C] text-[#64756D] dark:text-[#8FA89C] hover:text-[#E11D48] dark:hover:text-[#FB7185] hover:border-[#FECDD3] dark:hover:border-[#881337]'
                    }`}
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        favoriteProgramIds.includes(program.id) ? 'fill-current' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
