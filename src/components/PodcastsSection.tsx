import { ArrowRight, Headphones, Heart, Search } from 'lucide-react';
import { useState } from 'react';
import { PODCAST_EPISODES, PodcastEpisode } from '../data/radioData';

interface PodcastsSectionProps {
  favoritePodcastIds: string[];
  onToggleFavoritePodcast: (id: string) => void;
}

const PODCAST_CATEGORIES: Array<'Todos' | PodcastEpisode['category']> = [
  'Todos',
  'Crónicas',
  'Cultura',
  'Campo'
];

export function PodcastsSection({
  favoritePodcastIds,
  onToggleFavoritePodcast
}: PodcastsSectionProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<'Todos' | PodcastEpisode['category']>('Todos');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredEpisodes = PODCAST_EPISODES.filter((ep) => {
    const matchesCat =
      selectedCategory === 'Todos' || ep.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      ep.title.toLowerCase().includes(q) ||
      ep.description.toLowerCase().includes(q) ||
      ep.host.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  return (
    <section
      id="podcasts"
      className="py-16 lg:py-24 bg-[#E6F3EE] dark:bg-[#0A221A] border-t border-[#D3E6DF] dark:border-[#18352A] transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#16654E] dark:text-[#4CD4A8] mb-2">
              Historias que puedes volver a escuchar
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111D18] dark:text-[#F3F8F5] [text-wrap:balance]">
              Voces de nuestra tierra
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search
                className="w-4 h-4 text-[#576760] dark:text-[#8FA89C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar crónica o tema..."
                aria-label="Buscar episodios de podcast"
                className="pl-9 pr-3 py-2 text-sm bg-white dark:bg-[#0F2C22] border border-[#CFE0D9] dark:border-[#234A3C] rounded-lg text-[#111D18] dark:text-[#F3F8F5] placeholder:text-[#6B7C74] dark:placeholder:text-[#84A093] focus:outline-none focus:border-[#16654E] dark:focus:border-[#4CD4A8] w-56"
              />
            </div>

            <button
              type="button"
              onClick={() => {
                setSelectedCategory('Todos');
                setSearchQuery('');
              }}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#16654E] dark:text-[#4CD4A8] hover:text-[#0B3D2E] dark:hover:text-[#7CE4C1] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Todos los podcasts</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Category Filter Bar */}
        <div className="mb-8">
          <div
            role="tablist"
            aria-label="Filtrar podcasts por temática"
            className="inline-flex items-center gap-1 p-1 bg-white/75 dark:bg-[#0F2C22] border border-[#CFE0D9] dark:border-[#234A3C] rounded-lg"
          >
            {PODCAST_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#16654E] text-white'
                      : 'text-[#3A4A43] dark:text-[#A8BEB3] hover:text-[#111D18] dark:hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Episodes Grid or Clean Empty State */}
        {filteredEpisodes.length === 0 ? (
          <div className="border-t border-b border-[#C5DDD3] dark:border-[#1E4436] py-14 text-center">
            <Headphones
              className="w-8 h-8 text-[#16654E] dark:text-[#4CD4A8] mx-auto mb-3"
              aria-hidden="true"
            />
            <h3 className="font-display text-lg font-bold text-[#111D18] dark:text-[#F3F8F5]">
              No encontramos episodios con ese criterio
            </h3>
            <p className="mt-1 text-sm text-[#4D5E56] dark:text-[#A5BBB1]">
              Aquí encontrarás las entrevistas y programas grabados de nuestra emisora.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('Todos');
                setSearchQuery('');
              }}
              className="mt-4 px-4 py-2 rounded-lg text-sm font-semibold bg-[#16654E] text-white hover:bg-[#114E3C] transition-colors cursor-pointer"
            >
              Mostrar todos los episodios
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredEpisodes.map((episode) => {
              return (
                <article
                  key={episode.id}
                  className="bg-white dark:bg-[#0F2B21] rounded-2xl p-6 border transition-colors flex items-start justify-between gap-5 border-[#D5E6DF] dark:border-[#1E4436] hover:border-[#9EC4B5] dark:hover:border-[#2E6651]"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2 text-xs text-[#576760] dark:text-[#96AEA3]">
                      <span className="font-semibold uppercase tracking-[0.1em] text-[#16654E] dark:text-[#4CD4A8]">
                        {episode.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{episode.duration}</span>
                      <span aria-hidden="true">·</span>
                      <span>{episode.date}</span>
                    </div>

                    <h3 className="mt-2 font-display text-lg sm:text-xl font-bold text-[#111D18] dark:text-[#F3F8F5] leading-snug">
                      {episode.title}
                    </h3>

                    <p className="mt-2 text-sm text-[#4D5E56] dark:text-[#AFC3B9] leading-relaxed">
                      {episode.description}
                    </p>

                    <p className="mt-3 text-xs text-[#64756D] dark:text-[#8FA89C]">
                      Conduce: {episode.host}
                    </p>
                  </div>

                  <div className="flex flex-col items-center gap-2 shrink-0">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 bg-[#E9F4EF] dark:bg-[#13382B] text-[#16654E] dark:text-[#4CD4A8]"
                      aria-hidden="true"
                    >
                      <Headphones className="w-4 h-4" />
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleFavoritePodcast(episode.id)}
                      aria-pressed={favoritePodcastIds.includes(episode.id)}
                      aria-label={
                        favoritePodcastIds.includes(episode.id)
                          ? `Quitar ${episode.title} de favoritos`
                          : `Guardar ${episode.title} en favoritos`
                      }
                      className={`w-10 h-10 rounded-lg border flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16654E] dark:focus-visible:outline-[#4CD4A8] ${
                        favoritePodcastIds.includes(episode.id)
                          ? 'border-[#FECDD3] dark:border-[#881337] bg-[#FFF1F2] dark:bg-[#4C0519]/50 text-[#E11D48] dark:text-[#FB7185]'
                          : 'border-[#DCE5E0] dark:border-[#234A3C] text-[#64756D] dark:text-[#8FA89C] hover:text-[#E11D48] dark:hover:text-[#FB7185] hover:border-[#FECDD3] dark:hover:border-[#881337]'
                      }`}
                    >
                      <Heart
                        className={`w-4 h-4 ${
                          favoritePodcastIds.includes(episode.id) ? 'fill-current' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
