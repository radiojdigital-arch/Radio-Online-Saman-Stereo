import { Calendar, Headphones, Music2, Search, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  PODCAST_EPISODES,
  PROGRAM_SCHEDULE,
  PodcastEpisode,
  RECENT_SONGS,
  RadioProgram,
  RecentSong
} from '../data/radioData';

interface GlobalSearchProps {
  onSelectSong: (song: RecentSong) => void;
  onSelectPodcast: (episode: PodcastEpisode) => void;
  onSelectProgram: (program: RadioProgram) => void;
  fullWidth?: boolean;
  onResultChosen?: () => void;
}

export function GlobalSearch({
  onSelectSong,
  onSelectPodcast,
  onSelectProgram,
  fullWidth = false,
  onResultChosen
}: GlobalSearchProps) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const normalized = query.trim().toLowerCase();

  const results = useMemo(() => {
    if (!normalized) {
      return { songs: [], podcasts: [], programs: [] };
    }

    const songs = RECENT_SONGS.filter(
      (s) =>
        s.title.toLowerCase().includes(normalized) ||
        s.artist.toLowerCase().includes(normalized) ||
        s.genre.toLowerCase().includes(normalized) ||
        s.program.toLowerCase().includes(normalized)
    ).slice(0, 4);

    const podcasts = PODCAST_EPISODES.filter(
      (p) =>
        p.title.toLowerCase().includes(normalized) ||
        p.host.toLowerCase().includes(normalized) ||
        p.category.toLowerCase().includes(normalized) ||
        p.description.toLowerCase().includes(normalized)
    ).slice(0, 4);

    const programs = PROGRAM_SCHEDULE.filter(
      (prog) =>
        prog.title.toLowerCase().includes(normalized) ||
        prog.host.toLowerCase().includes(normalized) ||
        prog.genre.toLowerCase().includes(normalized) ||
        prog.dayGroup.toLowerCase().includes(normalized) ||
        prog.description.toLowerCase().includes(normalized)
    ).slice(0, 4);

    return { songs, podcasts, programs };
  }, [normalized]);

  const totalCount =
    results.songs.length + results.podcasts.length + results.programs.length;

  useEffect(() => {
    const handlePointerDown = (e: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const closeAndNotify = () => {
    setOpen(false);
    onResultChosen?.();
  };

  return (
    <div
      ref={wrapperRef}
      className={`relative ${fullWidth ? 'w-full' : 'w-44 xl:w-56 shrink-0'}`}
    >
      <div className="relative flex items-center">
        <Search
          className="w-3.5 h-3.5 text-[#576760] dark:text-[#8FA89C] absolute left-3 pointer-events-none"
          aria-hidden="true"
        />
        <input
          type="search"
          value={query}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          placeholder="Buscar música, podcast..."
          aria-label="Buscar en canciones recientes, podcasts y programación"
          className="w-full pl-8 pr-7 py-1.5 text-xs sm:text-sm rounded-lg bg-[#EFF3F0] dark:bg-[#0E261E] border border-transparent focus:border-[#16654E] dark:focus:border-[#4CD4A8] focus:bg-white dark:focus:bg-[#0B221A] text-[#111D18] dark:text-[#F3F8F5] placeholder:text-[#64756D] dark:placeholder:text-[#84A093] focus:outline-none transition-colors"
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setOpen(false);
            }}
            aria-label="Limpiar búsqueda"
            className="absolute right-2 p-0.5 rounded text-[#576760] dark:text-[#8FA89C] hover:text-[#111D18] dark:hover:text-white cursor-pointer"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        )}
      </div>

      {open && normalized.length > 0 && (
        <div
          role="listbox"
          aria-label="Resultados de búsqueda"
          className="absolute right-0 mt-2 w-80 sm:w-96 max-w-[calc(100vw-2rem)] max-h-[70vh] overflow-y-auto rounded-xl bg-white dark:bg-[#0B221A] border border-[#E5E7E3] dark:border-[#204537] shadow-xl z-50 text-left divide-y divide-[#EFF2EE] dark:divide-[#18352A]"
        >
          {totalCount === 0 ? (
            <div className="p-5 text-center">
              <p className="font-display text-sm font-semibold text-[#111D18] dark:text-[#F3F8F5]">
                Sin resultados para “{query.trim()}”
              </p>
              <p className="mt-1 text-xs text-[#576760] dark:text-[#96AEA3]">
                Prueba con un artista, programa, locutor o tema de podcast.
              </p>
            </div>
          ) : (
            <>
              {results.songs.length > 0 && (
                <div className="p-2">
                  <p className="px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#16654E] dark:text-[#4CD4A8]">
                    Canciones recientes
                  </p>
                  {results.songs.map((song) => (
                    <button
                      key={song.id}
                      type="button"
                      onClick={() => {
                        onSelectSong(song);
                        closeAndNotify();
                      }}
                      className="w-full px-2.5 py-2 rounded-lg flex items-center gap-3 text-left hover:bg-[#F2F8F5] dark:hover:bg-[#13382B] transition-colors cursor-pointer"
                    >
                      <Music2
                        className="w-4 h-4 text-[#D97706] dark:text-[#FBBF24] shrink-0"
                        aria-hidden="true"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="font-display text-xs sm:text-sm font-bold text-[#111D18] dark:text-[#F3F8F5] truncate">
                          {song.title}
                        </p>
                        <p className="text-xs text-[#576760] dark:text-[#96AEA3] truncate">
                          {song.artist} · {song.genre}
                        </p>
                      </div>
                      <span className="font-mono text-[11px] tabular-nums text-[#64756D] dark:text-[#8FA89C] shrink-0">
                        {song.playedAt}
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {results.podcasts.length > 0 && (
                <div className="p-2">
                  <p className="px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#16654E] dark:text-[#4CD4A8]">
                    Podcasts
                  </p>
                  {results.podcasts.map((episode) => (
                    <button
                      key={episode.id}
                      type="button"
                      onClick={() => {
                        onSelectPodcast(episode);
                        closeAndNotify();
                      }}
                      className="w-full px-2.5 py-2 rounded-lg flex items-center gap-3 text-left hover:bg-[#F2F8F5] dark:hover:bg-[#13382B] transition-colors cursor-pointer"
                    >
                      <Headphones
                        className="w-4 h-4 text-[#16654E] dark:text-[#4CD4A8] shrink-0"
                        aria-hidden="true"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="font-display text-xs sm:text-sm font-bold text-[#111D18] dark:text-[#F3F8F5] truncate">
                          {episode.title}
                        </p>
                        <p className="text-xs text-[#576760] dark:text-[#96AEA3] truncate">
                          {episode.host} · {episode.category}
                        </p>
                      </div>
                      <span className="font-mono text-[11px] tabular-nums text-[#64756D] dark:text-[#8FA89C] shrink-0">
                        {episode.duration}
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {results.programs.length > 0 && (
                <div className="p-2">
                  <p className="px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#16654E] dark:text-[#4CD4A8]">
                    Programación
                  </p>
                  {results.programs.map((program) => (
                    <button
                      key={program.id}
                      type="button"
                      onClick={() => {
                        onSelectProgram(program);
                        closeAndNotify();
                      }}
                      className="w-full px-2.5 py-2 rounded-lg flex items-center gap-3 text-left hover:bg-[#F2F8F5] dark:hover:bg-[#13382B] transition-colors cursor-pointer"
                    >
                      <Calendar
                        className="w-4 h-4 text-[#16654E] dark:text-[#4CD4A8] shrink-0"
                        aria-hidden="true"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="font-display text-xs sm:text-sm font-bold text-[#111D18] dark:text-[#F3F8F5] truncate">
                          {program.title}
                        </p>
                        <p className="text-xs text-[#576760] dark:text-[#96AEA3] truncate">
                          {program.dayGroup} · {program.host}
                        </p>
                      </div>
                      <span className="font-mono text-[11px] tabular-nums text-[#64756D] dark:text-[#8FA89C] shrink-0">
                        {program.startTime}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}
