interface StationLogoProps {
  size?: 'sm' | 'md' | 'lg';
}

export function StationLogo({ size = 'md' }: StationLogoProps) {
  const dimensions =
    size === 'sm' ? 'h-11 w-11' : size === 'lg' ? 'h-20 w-20' : 'h-12 w-12';

  return (
    <div
      className={`${dimensions} shrink-0 rounded-full overflow-hidden bg-[#FCFBFA] shadow-xs border border-[#DCE5E0] dark:border-[#234A3C] flex items-center justify-center`}
    >
      <img
        src="/assets/aistudio/Logo_Saman__Online_acb9f328.jpg"
        alt="Logo Samaná Online Estéreo"
        className="h-full w-full object-cover object-center scale-[1.68]"
      />
    </div>
  );
}
