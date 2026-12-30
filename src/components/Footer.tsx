import { ArrowUpRight } from 'lucide-react';
import { SocialFollow } from './SocialFollow';
import { StationLogo } from './StationLogo';

interface FooterProps {
  onOpenAdvertise: () => void;
  onOpenContact: () => void;
  onOpenPrivacy: () => void;
  onListenLive: () => void;
}

export function Footer({
  onOpenAdvertise,
  onOpenContact,
  onOpenPrivacy,
  onListenLive
}: FooterProps) {
  return (
    <footer className="bg-[#062B20] text-[#D7E6DF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          {/* Station Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-4">
              <StationLogo size="lg" />
              <div>
                <p className="font-display text-lg font-extrabold tracking-tight text-white leading-tight">
                  SAMANÁ
                  <span className="block">EN LINEA ESTEREO</span>
                </p>
                <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4CC9A0]">
                  La voz que nos une
                </p>
              </div>
            </div>

            <p className="mt-5 text-sm text-[#B7CEC3] leading-relaxed max-w-sm">
              Una emisora hecha para nuestra gente, nuestra cultura y nuestra
              región. Desde Samaná, Caldas, Colombia, conectando al Oriente de
              Caldas con el mundo.
            </p>

            <SocialFollow />
          </div>

          {/* Explore Column */}
          <div className="md:col-span-3 md:col-start-7">
            <h3 className="font-display text-sm font-bold text-white mb-4">
              Explora la emisora
            </h3>
            <ul className="space-y-2.5 text-sm text-[#B7CEC3]">
              <li>
                <a
                  href="#programacion"
                  className="hover:text-white transition-colors"
                >
                  Programación
                </a>
              </li>
              <li>
                <a
                  href="#noticias"
                  className="hover:text-white transition-colors"
                >
                  Noticias de nuestra tierra
                </a>
              </li>
              <li>
                <a
                  href="#podcasts"
                  className="hover:text-white transition-colors"
                >
                  Podcasts
                </a>
              </li>
              <li>
                <a
                  href="#favoritos"
                  className="hover:text-white transition-colors"
                >
                  Mis favoritos
                </a>
              </li>
              <li>
                <a
                  href="#raices"
                  className="hover:text-white transition-colors"
                >
                  Agenda regional
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenAdvertise}
                  className="inline-flex items-center gap-1 hover:text-white transition-colors cursor-pointer"
                >
                  <span>Pauta con nosotros</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </li>
            </ul>
          </div>

          {/* Connect Column */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-bold text-white mb-4">
              Conectemos
            </h3>
            <ul className="space-y-2.5 text-sm text-[#B7CEC3]">
              <li>
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Contacto
                </button>
              </li>
              <li>
                <a
                  href="#participa"
                  className="hover:text-white transition-colors"
                >
                  Participación de oyentes
                </a>
              </li>
              <li className="text-[#96B3A6]">Samaná, Caldas, Colombia</li>
              <li>
                <button
                  type="button"
                  onClick={onListenLive}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Escuchar en vivo
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#96B3A6]">
          <p>© 2026 Samaná Online Estéreo. Todos los derechos reservados.</p>
          <button
            type="button"
            onClick={onOpenPrivacy}
            className="hover:text-white transition-colors cursor-pointer"
          >
            Política de privacidad
          </button>
        </div>
      </div>
    </footer>
  );
}
