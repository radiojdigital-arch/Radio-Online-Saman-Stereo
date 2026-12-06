import { ArrowRight, Clock } from 'lucide-react';
import { useState } from 'react';
import { NEWS_ARTICLES, NewsArticle } from '../data/radioData';

interface NewsSectionProps {
  onSelectArticle: (article: NewsArticle) => void;
}

const CATEGORIES: Array<'Todas' | NewsArticle['category']> = [
  'Todas',
  'Turismo',
  'Cultura',
  'Nuestra Gente',
  'Agenda'
];

export function NewsSection({ onSelectArticle }: NewsSectionProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<'Todas' | NewsArticle['category']>('Todas');
  const [showAll, setShowAll] = useState(false);

  const filtered =
    selectedCategory === 'Todas'
      ? NEWS_ARTICLES
      : NEWS_ARTICLES.filter((a) => a.category === selectedCategory);

  const visibleArticles = showAll ? filtered : filtered.slice(0, 3);
  const featured = visibleArticles[0];
  const secondary = visibleArticles.slice(1);

  return (
    <section id="noticias" className="py-16 lg:py-24 bg-[#FAFAF8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#16654E] mb-2">
              Lo que pasa en nuestra tierra
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111D18] [text-wrap:balance]">
              Samaná y el Oriente de Caldas
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {/* Interactive category filter segmented control */}
            <div
              role="tablist"
              aria-label="Filtrar noticias por categoría"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EFF3F0] rounded-lg"
            >
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-white text-[#111D18] shadow-xs'
                        : 'text-[#4D5E56] hover:text-[#111D18]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#16654E] hover:text-[#0B3D2E] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>{showAll ? 'Ver destacadas' : 'Todas las noticias'}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Asymmetric 3-Card Layout matching screenshot 1 */}
        {visibleArticles.length === 0 ? (
          <div className="rounded-2xl border border-[#E5E7E3] bg-white p-12 text-center">
            <p className="font-display text-lg font-semibold text-[#111D18]">
              No hay notas publicadas en esta categoría todavía
            </p>
            <p className="mt-1 text-sm text-[#576760]">
              Explora todas las crónicas de nuestra región para seguir leyendo.
            </p>
            <button
              type="button"
              onClick={() => setSelectedCategory('Todas')}
              className="mt-4 px-4 py-2 rounded-lg text-sm font-semibold bg-[#16654E] text-white hover:bg-[#114E3C] transition-colors cursor-pointer"
            >
              Ver todas las noticias
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Featured Lead Photo Card */}
            {featured && (
              <article className="lg:col-span-5 group">
                <button
                  type="button"
                  onClick={() => onSelectArticle(featured)}
                  className="relative w-full h-full min-h-[390px] lg:min-h-[440px] rounded-2xl overflow-hidden text-left block bg-[#0B2E22] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16654E] cursor-pointer"
                >
                  <img
                    src={featured.image}
                    alt={featured.imageAlt}
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#051B14]/95 via-[#051B14]/50 to-transparent"
                    aria-hidden="true"
                  />

                  <div className="relative z-10 h-full flex flex-col justify-end p-6 sm:p-7">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#FBBF24]">
                      <span>{featured.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-white/80 normal-case tracking-normal font-normal">
                        {featured.date}
                      </span>
                    </div>

                    <h3 className="mt-2 font-display text-2xl sm:text-[26px] font-bold leading-tight text-white [text-wrap:balance]">
                      {featured.title}
                    </h3>

                    <p className="mt-2.5 text-sm text-white/85 leading-relaxed line-clamp-2">
                      {featured.excerpt}
                    </p>

                    <div className="mt-5 pt-4 border-t border-white/15 flex items-center justify-between text-xs text-white/80">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{featured.readTime}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold text-white group-hover:translate-x-0.5 transition-transform">
                        Leer crónica
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </button>
              </article>
            )}

            {/* Secondary Cards */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {secondary.map((article) => (
                <article
                  key={article.id}
                  className="bg-white rounded-2xl border border-[#E5E7E3] overflow-hidden flex flex-col hover:border-[#C9D2CC] transition-colors group"
                >
                  <button
                    type="button"
                    onClick={() => onSelectArticle(article)}
                    className="flex flex-col flex-1 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16654E]"
                  >
                    {/* Visual Header: Triptych or Single Photo */}
                    <div className="h-52 w-full overflow-hidden bg-[#E9F4EF] shrink-0">
                      {article.isTriptych ? (
                        <div className="grid grid-cols-3 gap-1 h-full w-full bg-white">
                          <div className="overflow-hidden">
                            <img
                              src={article.image}
                              alt={article.imageAlt}
                              referrerPolicy="no-referrer"
                              className="h-full w-full object-cover object-left transition-transform duration-500 group-hover:scale-105"
                            />
                          </div>
                          <div className="overflow-hidden">
                            <img
                              src={article.image}
                              alt=""
                              referrerPolicy="no-referrer"
                              className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                            />
                          </div>
                          <div className="overflow-hidden">
                            <img
                              src={article.image}
                              alt=""
                              referrerPolicy="no-referrer"
                              className="h-full w-full object-cover object-right transition-transform duration-500 group-hover:scale-105"
                            />
                          </div>
                        </div>
                      ) : (
                        <img
                          src={article.image}
                          alt={article.imageAlt}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      )}
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-2 text-xs text-[#576760]">
                          <span className="font-semibold uppercase tracking-[0.1em] text-[#16654E]">
                            {article.category}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{article.date}</span>
                        </div>

                        <h3 className="mt-2 font-display text-lg sm:text-xl font-bold text-[#111D18] leading-snug group-hover:text-[#16654E] transition-colors">
                          {article.title}
                        </h3>

                        <p className="mt-2 text-sm text-[#4D5E56] leading-relaxed">
                          {article.excerpt}
                        </p>
                      </div>

                      <div className="mt-5 pt-4 border-t border-[#EFF2EE] flex items-center justify-between text-xs text-[#576760]">
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{article.readTime}</span>
                        </span>
                        <span className="inline-flex items-center gap-1 font-semibold text-[#16654E] group-hover:translate-x-0.5 transition-transform">
                          Leer nota
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </span>
                      </div>
                    </div>
                  </button>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
