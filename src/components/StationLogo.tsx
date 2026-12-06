interface StationLogoProps {
  size?: 'sm' | 'md' | 'lg';
}

export function StationLogo({ size = 'md' }: StationLogoProps) {
  const dimensions =
    size === 'sm' ? 'h-10 w-10' : size === 'lg' ? 'h-16 w-16' : 'h-12 w-12';

  return (
    <div
      className={`${dimensions} shrink-0 rounded-full bg-[#FAFAF8] p-1 flex items-center justify-center shadow-sm border border-emerald-900/15`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 64 64" className="h-full w-full" fill="none">
        <circle cx="32" cy="32" r="30" fill="#FFFFFF" stroke="#16654E" strokeWidth="1.5" />
        {/* Warm Andean sun */}
        <circle cx="38" cy="22" r="6" fill="#F59E0B" />
        {/* Radio arcs */}
        <path
          d="M23 19C26 15.5 30 14 34 14"
          stroke="#16654E"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M19 15C23.5 10.5 29.5 8.5 36 8.5"
          stroke="#16654E"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.7"
        />
        {/* Mountain ridges of Samaná */}
        <path
          d="M8 43L23 26L33 36L43 24L56 43H8Z"
          fill="#16654E"
        />
        <path
          d="M17 43L29 31L39 40L47 31L56 43H17Z"
          fill="#0B3D2E"
        />
        {/* River / valley ribbon */}
        <path
          d="M14 47C23 44 37 49 50 45"
          stroke="#F59E0B"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
