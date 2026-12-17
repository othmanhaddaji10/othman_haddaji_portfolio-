import { ABOUT_DATA } from "@/data/about";

interface LocationCardProps {
  className?: string;
}

/**
 * Row 2 Right Bottom — Compact Location card
 * Monochromatic vector map background with a small #C00000 location marker.
 */
export function LocationCard({ className = "" }: LocationCardProps) {
  const { location } = ABOUT_DATA;

  return (
    <article
      className={`bento-card group relative flex min-h-[156px] flex-col justify-between overflow-hidden rounded-2xl border border-[var(--color-black)]/10 bg-[var(--color-white)] p-5 transition-colors duration-300 hover:border-[var(--color-black)]/25 ${className}`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 400 220"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-90 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
      >
        <rect width="400" height="220" fill="#F2F2F2" />
        <path
          d="M0 84 Q110 66 205 48 T400 28 L400 0 L0 0 Z"
          fill="#E5E5E5"
        />
        <g stroke="#111111" strokeOpacity="0.09" strokeWidth="1.2" fill="none">
          <path d="M0 124 Q170 96 400 110" />
          <path d="M0 174 Q190 148 400 165" />
          <path d="M90 72 L132 220" />
          <path d="M210 48 L232 220" />
          <path d="M312 38 L292 220" />
          <circle cx="218" cy="116" r="28" />
          <circle cx="218" cy="116" r="56" strokeDasharray="3 4" />
        </g>
      </svg>

      {/* Small #C00000 location marker */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[51%] left-[54.5%] z-10 -translate-x-1/2 -translate-y-1/2"
      >
        <span className="animate-location-ping absolute inset-0 h-3 w-3 rounded-full bg-[var(--color-red-primary)]" />
        <span className="relative block h-3 w-3 rounded-full border-2 border-[var(--color-white)] bg-[var(--color-red-primary)]" />
      </div>

      <div className="relative z-10">
        <span className="font-[family-name:var(--font-condensed)] text-[11px] font-medium tracking-[0.2em] text-[var(--color-black)]/55 uppercase">
          {location.eyebrow}
        </span>
      </div>

      <div className="relative z-10 mt-8">
        <h3 className="font-[family-name:var(--font-condensed)] text-2xl leading-none font-medium tracking-[-0.01em] text-[var(--color-black)] uppercase">
          {location.title}
        </h3>
        <p className="mt-1 font-mono text-[10px] tracking-[0.06em] text-[var(--color-black)]/55">
          {location.coordinates}
        </p>
      </div>
    </article>
  );
}
