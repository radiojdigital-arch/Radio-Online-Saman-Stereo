import { Menu, Pause, Play, Search, X } from 'lucide-react';
import { useState } from 'react';
import { PodcastEpisode, RadioProgram, RecentSong } from '../data/radioData';
import { GlobalSearch } from './GlobalSearch';
import { StationLogo } from './StationLogo';
import { WeatherWidget } from './WeatherWidget';

interface HeaderProps {
  isPlayingLive: boolean;
  onToggleLive: () => void;
  onSelectSong: (song: RecentSong) => void;
  onSelectPodcast: (episode: PodcastEpisode) => void;
  onSelectProgram: (program: RadioProgram) => void;
}

const NAV_LINKS = [
  { href: '#programacion', label: 'Programación' },
  { href: '#noticias', label: 'Noticias' },
  { href: '#podcasts', label: 'Podcasts' },
  { href: '#favoritos', label: 'Favoritos' },
  { href: '#participa', label: 'Participa' }
];

export function Header({
  isPlayingLive,
  onToggleLive,
  onSelectSong,
  onSelectPodcast,
  onSelectProgram
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  return (
    <header className="relative md:sticky top-0 z-30 bg-[#FAFAF8]/95 dark:bg-[#061510]/95 backdrop-blur-md border-b border-[#E5E7E3] dark:border-[#18352A] transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-6">
        {/* Zone 1: Station logo + single-line clean wordmark */}
        <a
          href="#inicio"
          className="inline-flex items-center gap-2.5 font-display text-base sm:text-lg xl:text-xl font-bold tracking-tight text-[#0B2E22] dark:text-[#F3F8F5] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#16654E] dark:focus-visible:outline-[#4CD4A8]"
        >
          <StationLogo size="sm" />
          <span className="hidden sm:inline">Samaná Online Estéreo</span>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Navegación principal"
          className="hidden lg:flex items-center gap-4 xl:gap-6 text-xs xl:text-sm font-medium text-[#3A4A43] dark:text-[#B4C8BE]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#0B2E22] dark:hover:text-white underline-offset-4 hover:underline transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#16654E] dark:focus-visible:outline-[#4CD4A8]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Global Search + Weather widget + primary action + mobile triggers */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <div className="hidden md:block">
            <GlobalSearch
              onSelectSong={onSelectSong}
              onSelectPodcast={onSelectPodcast}
              onSelectProgram={onSelectProgram}
            />
          </div>

          <button
            type="button"
            onClick={() => {
              setMobileSearchOpen((prev) => !prev);
              setMobileMenuOpen(false);
            }}
            aria-expanded={mobileSearchOpen}
            aria-label={mobileSearchOpen ? 'Cerrar buscador' : 'Abrir buscador'}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#0B2E22] dark:text-[#EDF4F0] hover:bg-[#E9F4EF] dark:hover:bg-[#13382B] transition-colors cursor-pointer"
          >
            <Search className="w-4 h-4" aria-hidden="true" />
          </button>

          <WeatherWidget />

          <button
            type="button"
            onClick={onToggleLive}
            className="hidden sm:inline-flex items-center gap-2 px-3.5 xl:px-4 py-2 rounded-lg text-xs xl:text-sm font-semibold bg-[#F59E0B] text-[#0B1F17] hover:bg-[#FBBF24] transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2E22] dark:focus-visible:outline-white"
          >
            {isPlayingLive ? (
              <>
                <Pause className="w-4 h-4 fill-current" aria-hidden="true" />
                <span>Pausar señal</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                <span>Escuchar en vivo</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen((prev) => !prev);
              setMobileSearchOpen(false);
            }}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#0B2E22] dark:text-[#EDF4F0] hover:bg-[#E9F4EF] dark:hover:bg-[#13382B] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileSearchOpen && (
        <div className="md:hidden border-t border-[#E5E7E3] dark:border-[#18352A] bg-[#FAFAF8] dark:bg-[#0B221A] px-4 py-3">
          <GlobalSearch
            fullWidth
            onSelectSong={onSelectSong}
            onSelectPodcast={onSelectPodcast}
            onSelectProgram={onSelectProgram}
            onResultChosen={() => setMobileSearchOpen(false)}
          />
        </div>
      )}

      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#E5E7E3] dark:border-[#18352A] bg-[#FAFAF8] dark:bg-[#0B221A] px-4 py-4 space-y-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 px-3 rounded-lg text-sm font-medium text-[#1D2D26] dark:text-[#DCE8E2] hover:bg-[#E9F4EF] dark:hover:bg-[#14372A] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              onToggleLive();
              setMobileMenuOpen(false);
            }}
            className="w-full mt-2 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-semibold bg-[#F59E0B] text-[#0B1F17] hover:bg-[#FBBF24] transition-colors cursor-pointer"
          >
            {isPlayingLive ? (
              <>
                <Pause className="w-4 h-4 fill-current" aria-hidden="true" />
                <span>Pausar señal en vivo</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                <span>Escuchar en vivo</span>
              </>
            )}
          </button>
        </div>
      )}
    </header>
  );
}
