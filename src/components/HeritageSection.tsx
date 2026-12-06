import { ArrowRight } from 'lucide-react';
import { IMAGES } from '../data/radioData';

interface HeritageSectionProps {
  onOpenRegionGuide: () => void;
}

export function HeritageSection({ onOpenRegionGuide }: HeritageSectionProps) {
  return (
    <section
      id="raices"
      className="py-16 lg:py-24 bg-[#FAFAF8] dark:bg-[#061510] transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Signature 3-panel triptych photo matching screenshot 3 */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden bg-white dark:bg-[#0C221A] p-1.5 border border-[#E5E7E3] dark:border-[#1B3A2E] shadow-sm">
              <div className="grid grid-cols-3 gap-1.5 h-[320px] sm:h-[380px] rounded-xl overflow-hidden">
                <div className="overflow-hidden">
                  <img
                    src={IMAGES.culturaPueblo}
                    alt="Balcones floridos y arquitectura tradicional del Oriente de Caldas"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-left"
                  />
                </div>
                <div className="overflow-hidden">
                  <img
                    src={IMAGES.culturaPueblo}
                    alt="Calle empedrada con vista a las montañas verdes de Samaná"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div className="overflow-hidden">
                  <img
                    src={IMAGES.culturaPueblo}
                    alt="Puertas tradicionales de madera en el paisaje cultural cafetero"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-right"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right: Editorial story */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#16654E] dark:text-[#4CD4A8] mb-3">
              Orgullosos de nuestras raíces
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111D18] dark:text-[#F3F8F5] leading-[1.12] [text-wrap:balance]">
              Una tierra con mil historias. Una radio para contarlas.
            </h2>

            <p className="mt-5 text-base sm:text-lg text-[#4D5E56] dark:text-[#B0C4BA] leading-relaxed max-w-xl">
              La calidez de nuestra gente, la riqueza de nuestras montañas y las
              tradiciones que nos unen. Descubre el lugar que siempre llevamos en
              el corazón.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={onOpenRegionGuide}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold bg-[#1B6E57] text-white hover:bg-[#145543] dark:hover:bg-[#22856A] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16654E] dark:focus-visible:outline-[#4CD4A8]"
              >
                <span>Conoce nuestra región</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <p className="text-xs text-[#64756D] dark:text-[#8FA89C]">
                Samaná · Florencia · San Diego · Berlín · Encimadas
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
