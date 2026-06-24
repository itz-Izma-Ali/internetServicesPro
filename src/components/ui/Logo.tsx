/** Inline SVG logo mark inspired by the Internet Services Pro rocket
 *  (blue -> cyan -> green gradient orbiting ring). Scales crisply, no asset needed. */
export function Logo({ className = "", showText = true, light = false }: {
  className?: string;
  showText?: boolean;
  light?: boolean;
}) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 48 48" className="h-9 w-9 shrink-0" role="img" aria-label="Internet Services Pro">
        <defs>
          <linearGradient id="ispRocket" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1761d9" />
            <stop offset="50%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#2eb84e" />
          </linearGradient>
        </defs>
        {/* orbit ring */}
        <ellipse
          cx="24" cy="24" rx="20" ry="9"
          transform="rotate(-35 24 24)"
          fill="none" stroke="url(#ispRocket)" strokeWidth="2.4" opacity="0.55"
        />
        {/* rocket body */}
        <path
          d="M30 12c-7 2-12 7-15 14l4 4c7-3 12-8 14-15 .4-1.4-1.6-3.4-3-3z"
          fill="url(#ispRocket)"
        />
        {/* window */}
        <circle cx="27" cy="18" r="2.4" fill="#ffffff" />
        {/* fins / flame */}
        <path d="M15 26l-4 6 6-2 2-2-4-2z" fill="url(#ispRocket)" opacity="0.85" />
      </svg>
      {showText && (
        <span className="flex flex-col leading-none">
          <span className={`font-display text-[1.05rem] font-extrabold tracking-tight ${light ? "text-white" : "text-ink-900"}`}>
            Internet Services
          </span>
          <span className="text-[0.95rem] font-extrabold leading-tight text-gradient">Pro</span>
        </span>
      )}
    </span>
  );
}
