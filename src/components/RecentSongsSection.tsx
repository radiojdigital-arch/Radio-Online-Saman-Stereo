import { Music2, Pause, Play } from 'lucide-react';
import { useState } from 'react';
import { RECENT_SONGS, RecentSong } from '../data/radioData';

interface RecentSongsSectionProps {
  activeSongId: string | null;
  isPlayingAudio: boolean;
  onToggleSong: (song: RecentSong) => void;
}

const GENRE_FILTERS: Array<'Todas' | RecentSong['genre']> = [
  'Todas',
  'Andina',
  'Tropical',
  'Popular'
];

export function RecentSongsSection({
  activeSongId,
  isPlayingAudio,
  onToggleSong
}: RecentSongsSectionProps) {
  const [selectedGenre, setSelectedGenre] =
    useState<'Todas' | RecentSong['genre']>('Todas');

  const songs =
    selectedGenre === 'Todas'
      ? RECENT_SONGS
      : RECENT_SONGS.filter((song) => song.genre === selectedGenre);

  return (
    <section
      id="canciones-recientes"
      className="py-16 lg:py-20 bg-[#FAFAF8] dark:bg-[#061510] border-b border-[#E5E7E3] dark:border-[#18352A] transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#16654E] dark:text-[#4CD4A8] mb-2">
              Historial de cabina
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111D18] dark:text-[#F3F8F5] [text-wrap:balance]">
              Canciones Recientes
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar canciones recientes por género"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EFF3F0] dark:bg-[#0E261E] rounded-lg self-start md:self-auto"
          >
            {GENRE_FILTERS.map((genre) => {
              const active = selectedGenre === genre;
              return (
                <button
                  key={genre}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedGenre(genre)}
                  className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white dark:bg-[#183C2F] text-[#111D18] dark:text-white shadow-xs'
                      : 'text-[#4D5E56] dark:text-[#A8BEB3] hover:text-[#111D18] dark:hover:text-white'
                  }`}
                >
                  {genre}
                </button>
              );
            })}
          </div>
        </div>

        <div className="bg-white dark:bg-[#0B221A] rounded-2xl border border-[#E5E7E3] dark:border-[#1B3A2E] overflow-hidden">
          <div className="divide-y divide-[#E5E7E3] dark:divide-[#18352A]">
            {songs.map((song, idx) => {
              const isCurrent = activeSongId === song.id;
              const isSongPlaying = isCurrent && isPlayingAudio;

              return (
                <div
                  key={song.id}
                  className={`px-4 sm:px-6 py-4 flex items-center justify-between gap-4 transition-colors ${
                    isCurrent
                      ? 'bg-[#F2F8F5] dark:bg-[#113025]'
                      : 'hover:bg-[#FAFAF8] dark:hover:bg-[#0E2920]'
                  }`}
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span className="hidden sm:inline-block w-6 text-xs font-mono tabular-nums text-[#64756D] dark:text-[#8FA89C] shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>

                    <button
                      type="button"
                      onClick={() => onToggleSong(song)}
                      aria-label={
                        isSongPlaying
                          ? `Pausar ${song.title}`
                          : `Reproducir ${song.title}`
                      }
                      className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16654E] dark:focus-visible:outline-[#4CD4A8] ${
                        isSongPlaying
                          ? 'bg-[#16654E] text-white'
                          : 'bg-[#EFF3F0] dark:bg-[#13382B] text-[#16654E] dark:text-[#4CD4A8] hover:bg-[#F59E0B] hover:text-[#0B1F17] dark:hover:bg-[#F59E0B] dark:hover:text-[#0B1F17]'
                      }`}
                    >
                      {isSongPlaying ? (
                        <Pause className="w-4 h-4 fill-current" aria-hidden="true" />
                      ) : (
                        <Play className="w-4 h-4 fill-current ml-0.5" aria-hidden="true" />
                      )}
                    </button>

                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="font-display text-sm sm:text-base font-bold text-[#111D18] dark:text-[#F3F8F5] truncate">
                          {song.title}
                        </h3>
                      </div>
                      <p className="text-xs sm:text-sm text-[#4D5E56] dark:text-[#AFC3B9] truncate">
                        <span>{song.artist}</span>
                        <span aria-hidden="true" className="mx-1.5">·</span>
                        <span>{song.genre}</span>
                        <span
                          aria-hidden="true"
                          className="hidden md:inline mx-1.5"
                        >
                          ·
                        </span>
                        <span className="hidden md:inline text-[#64756D] dark:text-[#8FA89C]">
                          {song.program}
                        </span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 shrink-0 text-right">
                    <div className="hidden sm:block">
                      <p className="font-mono text-xs tabular-nums text-[#4D5E56] dark:text-[#AFC3B9]">
                        {song.duration}
                      </p>
                      <p className="text-[11px] text-[#64756D] dark:text-[#8FA89C]">
                        {song.playedAt}
                      </p>
                    </div>
                    <Music2
                      className="w-4 h-4 text-[#8FA199] dark:text-[#5B7A6D] sm:hidden"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
