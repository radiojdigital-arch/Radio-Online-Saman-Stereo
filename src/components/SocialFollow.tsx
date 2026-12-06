interface SocialPlatform {
  id: 'facebook' | 'instagram' | 'x' | 'whatsapp';
  name: string;
  href: string;
  ariaLabel: string;
}

const SOCIAL_PLATFORMS: SocialPlatform[] = [
  {
    id: 'facebook',
    name: 'Facebook',
    href: 'https://www.facebook.com',
    ariaLabel: 'Seguir a Samaná Online Estéreo en Facebook'
  },
  {
    id: 'instagram',
    name: 'Instagram',
    href: 'https://www.instagram.com',
    ariaLabel: 'Seguir a Samaná Online Estéreo en Instagram'
  },
  {
    id: 'x',
    name: 'X',
    href: 'https://x.com',
    ariaLabel: 'Seguir a Samaná Online Estéreo en X'
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    href: 'https://wa.me/573000000000?text=Hola%20Saman%C3%A1%20Online%20Est%C3%A9reo',
    ariaLabel: 'Escribir a Samaná Online Estéreo por WhatsApp'
  }
];

function SocialIcon({ id }: { id: SocialPlatform['id'] }) {
  if (id === 'facebook') {
    return (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
        <path d="M13.5 21v-8.2h2.75l.41-3.2H13.5V7.56c0-.93.26-1.56 1.59-1.56h1.7V3.14c-.29-.04-1.31-.14-2.49-.14-2.46 0-4.15 1.5-4.15 4.26V9.6H7.37v3.2h2.78V21h3.35z" />
      </svg>
    );
  }
  if (id === 'instagram') {
    return (
      <svg
        viewBox="0 0 24 24"
        className="w-4 h-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (id === 'x') {
    return (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
        <path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.67l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64z" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-4 h-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 11.5a8.5 8.5 0 0 1-12.56 7.47L3 20.5l1.6-5.23A8.5 8.5 0 1 1 21 11.5z" />
      <path d="M9.5 9.2c.2-.5.5-.5.8-.5h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.5-.1.7l-.5.6c-.1.2-.1.3 0 .5a7.2 7.2 0 0 0 2.5 2.4c.2.1.4.1.5 0l.7-.6c.2-.2.5-.2.7-.1l1.5.7c.3.1.4.3.4.5v.5c0 .4-.4.9-1 1.1-.8.2-2.2 0-4.1-1.1a10.2 10.2 0 0 1-3.3-3.4c-1-1.7-1.1-3-.8-3.7z" />
    </svg>
  );
}

export function SocialFollow() {
  return (
    <div className="mt-6">
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#96B3A6] mb-3">
        Conecta con nuestra comunidad
      </p>
      <div className="flex items-center gap-2.5">
        {SOCIAL_PLATFORMS.map((platform) => (
          <a
            key={platform.id}
            href={platform.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={platform.ariaLabel}
            title={platform.name}
            className="w-10 h-10 rounded-lg border border-white/15 bg-white/5 text-[#D7E6DF] hover:bg-[#F59E0B] hover:border-[#F59E0B] hover:text-[#0B1F17] transition-colors duration-150 flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
          >
            <SocialIcon id={platform.id} />
          </a>
        ))}
      </div>
    </div>
  );
}
