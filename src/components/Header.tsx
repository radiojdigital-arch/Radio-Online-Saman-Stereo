import { Menu, Play, Pause, X } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  isPlayingLive: boolean;
  onToggleLive: () => void;
}

const NAV_LINKS = [
  { href: '#programacion', label: 'Programación' },
  { href: '#noticias', label: 'Noticias' },
  { href: '#raices', label: 'Nuestra Tierra' },
  { href: '#podcasts', label: 'Podcasts' },
  { href: '#participa', label: 'Participa' }
];

export function Header({ isPlayingLive, onToggleLive }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="relative md:sticky top-0 z-30 bg-[#FAFAF8]/95 backdrop-blur-md border-b border-[#E5E7E3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line clean wordmark */}
        <a
          href="#inicio"
          className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#0B2E22] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#16654E]"
        >
          Samaná Online Estéreo
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Navegación principal"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#3A4A43]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#0B2E22] underline-offset-4 hover:underline transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#16654E]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleLive}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-[#F59E0B] text-[#0B1F17] hover:bg-[#FBBF24] transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2E22]"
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
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#0B2E22] hover:bg-[#E9F4EF] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#E5E7E3] bg-[#FAFAF8] px-4 py-4 space-y-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 px-3 rounded-lg text-sm font-medium text-[#1D2D26] hover:bg-[#E9F4EF] transition-colors"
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
