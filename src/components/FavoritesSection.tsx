import { Calendar, Headphones, Heart, Music2, Radio, Trash2 } from 'lucide-react';
import { useState } from 'react';
import {
  FavoritesState,
  PODCAST_EPISODES,
  PROGRAM_SCHEDULE,
  RECENT_SONGS,
  RadioProgram
} from '../data/radioData';

interface FavoritesSectionProps {
  favorites: FavoritesState;
  currentProgramId: string;
  onToggleFavoriteProgram: (id: string) => void;
  onToggleFavoritePodcast: (id: string) => void;
  onToggleFavoriteSong: (id: string) => void;
  onClearFavorites: () => void;
  onFocusLivePlayer: () => void;
  onJumpToProgram: (program: RadioProgram) => void;
}

type FavoriteTab = 'Todos' | 'Programas' | 'Podcasts' | 'Canciones';

const TABS: FavoriteTab[] = ['Todos', 'Programas', 'Podcasts', 'Canciones'];

export function FavoritesSection({
  favorites,
  currentProgramId,
  onToggleFavoriteProgram,
  onToggleFavoritePodcast,
  onToggleFavoriteSong,
  onClearFavorites,
  onFocusLivePlayer,
  onJumpToProgram
}: FavoritesSectionProps) {
  const [activeTab, setActiveTab] = useState<FavoriteTab>('Todos');

  const savedPrograms = PROGRAM_SCHEDULE.filter((p) =>
    favorites.programs.includes(p.id)
  );
  const savedPodcasts = PODCAST_EPISODES.filter((ep) =>
    favorites.podcasts.includes(ep.id)
  );
  const savedSongs = RECENT_SONGS.filter((song) =>
    favorites.songs.includes(song.id)
  );

  const totalFavorites =
    savedPrograms.length + savedPodcasts.length + savedSongs.length;

  const visiblePrograms =
    activeTab === 'Todos' || activeTab === 'Programas' ? savedPrograms : [];
  const visiblePodcasts =
    activeTab === 'Todos' || activeTab === 'Podcasts' ? savedPodcasts : [];
  const visibleSongs =
    activeTab === 'Todos' || activeTab === 'Canciones' ? savedSongs : [];

  const visibleCount =
    visiblePrograms.length + visiblePodcasts.length + visibleSongs.length;

  return (
    <section
      id="favoritos"
      className="py-16 lg:py-20 bg-white dark:bg-[#091D16] border-t border-[#E5E7E3] dark:border-[#18352A] transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#16654E] dark:text-[#4CD4A8] mb-2">
              Tu selección personal
            </p>
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111D18] dark:text-[#F3F8F5] [text-wrap:balance]">
                Mis Favoritos
              </h2>
              <span className="text-sm font-mono tabular-nums text-[#576760] dark:text-[#96AEA3]">
                {totalFavorites}{' '}
                {totalFavorites === 1 ? 'guardado' : 'guardados'}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              role="tablist"
              aria-label="Filtrar favoritos por tipo"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EFF3F0] dark:bg-[#102B22] rounded-lg"
            >
              {TABS.map((tab) => {
                const selected = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveTab(tab)}
                    className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      selected
                        ? 'bg-white dark:bg-[#1B4234] text-[#111D18] dark:text-white shadow-xs'
                        : 'text-[#4D5E56] dark:text-[#A8BEB3] hover:text-[#111D18] dark:hover:text-white'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>

            {totalFavorites > 0 && (
              <button
                type="button"
                onClick={onClearFavorites}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-[#576760] dark:text-[#96AEA3] hover:text-red-700 dark:hover:text-red-300 hover:bg-[#FAFAF8] dark:hover:bg-[#112F24] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Limpiar lista</span>
              </button>
            )}
          </div>
        </div>

        {visibleCount === 0 ? (
          <div className="rounded-2xl border border-[#E5E7E3] dark:border-[#1B3A2E] bg-[#FAFAF8] dark:bg-[#0C221A] px-6 py-12 text-center">
            <Heart
              className="w-8 h-8 text-[#16654E] dark:text-[#4CD4A8] mx-auto mb-3"
              aria-hidden="true"
            />
            <h3 className="font-display text-lg font-bold text-[#111D18] dark:text-[#F3F8F5]">
              {totalFavorites === 0
                ? 'Aún no tienes favoritos guardados'
                : `No tienes ${activeTab.toLowerCase()} en favoritos`}
            </h3>
            <p className="mt-1.5 text-sm text-[#4D5E56] dark:text-[#AFC3B9] max-w-lg mx-auto">
              Pulsa el ícono de corazón en cualquier programa de la parrilla,
              canción reciente o episodio de podcast para tenerlo siempre a la
              mano.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#programacion"
                className="px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-white dark:bg-[#112F24] text-[#111D18] dark:text-[#EDF4F0] border border-[#DCE5E0] dark:border-[#244A3B] hover:border-[#16654E] dark:hover:border-[#4CD4A8] transition-colors whitespace-nowrap shrink-0"
              >
                Explorar programación
              </a>
              <a
                href="#canciones-recientes"
                className="px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-white dark:bg-[#112F24] text-[#111D18] dark:text-[#EDF4F0] border border-[#DCE5E0] dark:border-[#244A3B] hover:border-[#16654E] dark:hover:border-[#4CD4A8] transition-colors whitespace-nowrap shrink-0"
              >
                Ver canciones recientes
              </a>
              <a
                href="#podcasts"
                className="px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-[#16654E] text-white hover:bg-[#114E3C] transition-colors whitespace-nowrap shrink-0"
              >
                Explorar podcasts
              </a>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {visiblePrograms.map((program) => {
              const isLiveNow = program.id === currentProgramId;
              return (
                <article
                  key={`fav-prog-${program.id}`}
                  className="rounded-2xl p-5 bg-[#FAFAF8] dark:bg-[#0C221A] border border-[#E5E7E3] dark:border-[#1B3A2E] flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#16654E] dark:text-[#4CD4A8]">
                        <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Programa</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => onToggleFavoriteProgram(program.id)}
                        aria-label={`Quitar ${program.title} de favoritos`}
                        aria-pressed={true}
                        className="w-9 h-9 rounded-lg flex items-center justify-center text-[#E11D48] dark:text-[#FB7185] hover:bg-white dark:hover:bg-[#13382B] transition-colors cursor-pointer shrink-0"
                      >
                        <Heart className="w-4 h-4 fill-current" aria-hidden="true" />
                      </button>
                    </div>

                    <h3 className="mt-2 font-display text-lg font-bold text-[#111D18] dark:text-[#F3F8F5] leading-snug">
                      {program.title}
                    </h3>

                    <p className="mt-1 text-xs text-[#576760] dark:text-[#96AEA3] font-mono tabular-nums">
                      {program.dayGroup} · {program.startTime} – {program.endTime}
                    </p>
                    <p className="mt-2 text-sm text-[#4D5E56] dark:text-[#AFC3B9] line-clamp-2">
                      {program.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#E5E7E3] dark:border-[#18352A] flex items-center justify-between gap-2">
                    <span className="text-xs text-[#64756D] dark:text-[#8FA89C] truncate">
                      {program.host}
                    </span>
                    {isLiveNow ? (
                      <button
                        type="button"
                        onClick={onFocusLivePlayer}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-[#F59E0B] text-[#0B1F17] hover:bg-[#FBBF24] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <Radio className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Al aire</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onJumpToProgram(program)}
                        className="text-xs font-semibold text-[#16654E] dark:text-[#4CD4A8] hover:underline cursor-pointer whitespace-nowrap shrink-0"
                      >
                        Ver en parrilla
                      </button>
                    )}
                  </div>
                </article>
              );
            })}

            {visiblePodcasts.map((episode) => {
              return (
                <article
                  key={`fav-pod-${episode.id}`}
                  className="rounded-2xl p-5 bg-[#FAFAF8] dark:bg-[#0C221A] border border-[#E5E7E3] dark:border-[#1B3A2E] flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#16654E] dark:text-[#4CD4A8]">
                        <Headphones className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Podcast · {episode.category}</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => onToggleFavoritePodcast(episode.id)}
                        aria-label={`Quitar ${episode.title} de favoritos`}
                        aria-pressed={true}
                        className="w-9 h-9 rounded-lg flex items-center justify-center text-[#E11D48] dark:text-[#FB7185] hover:bg-white dark:hover:bg-[#13382B] transition-colors cursor-pointer shrink-0"
                      >
                        <Heart className="w-4 h-4 fill-current" aria-hidden="true" />
                      </button>
                    </div>

                    <h3 className="mt-2 font-display text-lg font-bold text-[#111D18] dark:text-[#F3F8F5] leading-snug">
                      {episode.title}
                    </h3>

                    <p className="mt-1 text-xs text-[#576760] dark:text-[#96AEA3] font-mono tabular-nums">
                      {episode.duration} · {episode.date}
                    </p>
                    <p className="mt-2 text-sm text-[#4D5E56] dark:text-[#AFC3B9] line-clamp-2">
                      {episode.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#E5E7E3] dark:border-[#18352A] flex items-center justify-between gap-2">
                    <span className="text-xs text-[#64756D] dark:text-[#8FA89C] truncate">
                      {episode.host}
                    </span>
                    <a
                      href="#podcasts"
                      className="text-xs font-semibold text-[#16654E] dark:text-[#4CD4A8] hover:underline whitespace-nowrap shrink-0"
                    >
                      Ver episodio
                    </a>
                  </div>
                </article>
              );
            })}

            {visibleSongs.map((song) => {
              return (
                <article
                  key={`fav-song-${song.id}`}
                  className="rounded-2xl p-5 bg-[#FAFAF8] dark:bg-[#0C221A] border border-[#E5E7E3] dark:border-[#1B3A2E] flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#16654E] dark:text-[#4CD4A8]">
                        <Music2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Canción · {song.genre}</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => onToggleFavoriteSong(song.id)}
                        aria-label={`Quitar ${song.title} de favoritos`}
                        aria-pressed={true}
                        className="w-9 h-9 rounded-lg flex items-center justify-center text-[#E11D48] dark:text-[#FB7185] hover:bg-white dark:hover:bg-[#13382B] transition-colors cursor-pointer shrink-0"
                      >
                        <Heart className="w-4 h-4 fill-current" aria-hidden="true" />
                      </button>
                    </div>

                    <h3 className="mt-2 font-display text-lg font-bold text-[#111D18] dark:text-[#F3F8F5] leading-snug">
                      {song.title}
                    </h3>

                    <p className="mt-1 text-sm text-[#4D5E56] dark:text-[#AFC3B9]">
                      {song.artist}
                    </p>
                    <p className="mt-1 text-xs text-[#64756D] dark:text-[#8FA89C]">
                      {song.program}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#E5E7E3] dark:border-[#18352A] flex items-center justify-between gap-2">
                    <span className="font-mono text-xs tabular-nums text-[#64756D] dark:text-[#8FA89C]">
                      {song.duration} · {song.playedAt}
                    </span>
                    <a
                      href="#canciones-recientes"
                      className="text-xs font-semibold text-[#16654E] dark:text-[#4CD4A8] hover:underline whitespace-nowrap shrink-0"
                    >
                      Ver historial
                    </a>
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
