export default function BrandLogo({
  size = 'md',
  showWordmark = true,
  subtitle = '',
  className = '',
}) {
  const sizes = {
    sm: { icon: 28, text: 'text-lg tracking-[0.26em]' },
    md: { icon: 32, text: 'text-xl tracking-[0.28em]' },
    lg: { icon: 40, text: 'text-2xl tracking-[0.3em]' },
    xl: { icon: 56, text: 'text-3xl tracking-[0.34em]' },
  };

  const current = sizes[size] || sizes.md;

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width={current.icon}
        height={current.icon}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M32 6L54 18.7V45.3L32 58L10 45.3V18.7L32 6Z"
          stroke="#D4AF62"
          strokeWidth="2"
          strokeLinejoin="miter"
        />
        <path
          d="M24 21H41M24 21V45M24 32.5H36.5"
          stroke="#F5F5F0"
          strokeWidth="2.6"
          strokeLinecap="square"
        />
        <path d="M39 39.5L46 43.5V26.5L39 30.5V39.5Z" fill="#087F5B" />
      </svg>

      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-serif font-medium uppercase text-[#F5F5F0] ${current.text}`}
          >
            FUZER
          </span>
          {subtitle ? (
            <span className="mt-1 text-[9px] font-sans uppercase tracking-[0.28em] text-[#969C96]">
              {subtitle}
            </span>
          ) : null}
        </span>
      )}
    </span>
  );
}
