import type { ReactNode } from "react";

interface CompactInfoCardProps {
  eyebrow: string;
  title: string;
  summary: string;
  hoverDetail: string;
  logoSlot: ReactNode;
  className?: string;
}

/**
 * Compact Row 1 interactive card with icon/logo placeholder, short heading,
 * minimal summary, and smooth hover/focus reveal of additional context.
 */
export function CompactInfoCard({
  eyebrow,
  title,
  summary,
  hoverDetail,
  logoSlot,
  className = "",
}: CompactInfoCardProps) {
  return (
    <article
      tabIndex={0}
      className={`bento-card group relative flex min-h-[156px] flex-col justify-between overflow-hidden rounded-2xl border border-[var(--color-black)]/10 bg-[var(--color-white)] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--color-black)]/25 focus-visible:-translate-y-0.5 focus-visible:border-[var(--color-red-primary)] focus-visible:outline-none ${className}`}
    >
      {/* Subtle #C00000 top accent bar on hover */}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-[var(--color-red-primary)] transition-transform duration-300 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100"
      />

      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          {logoSlot}
          <span className="font-[family-name:var(--font-condensed)] text-[11px] font-medium tracking-[0.18em] text-[var(--color-black)]/45 uppercase">
            {eyebrow}
          </span>
        </div>

        <span
          aria-hidden="true"
          className="font-[family-name:var(--font-condensed)] text-[10px] font-medium tracking-[0.16em] text-[var(--color-black)]/35 uppercase transition-opacity duration-300 group-hover:opacity-0 group-focus-visible:opacity-0"
        >
          Hover
        </span>
      </div>

      <div className="relative mt-4">
        <h3 className="font-[family-name:var(--font-condensed)] text-2xl leading-none font-medium tracking-[-0.01em] text-[var(--color-black)] uppercase">
          {title}
        </h3>

        {/* Cross-fading summary -> hover detail without shifting card height */}
        <div className="relative mt-2 min-h-[2.6rem]">
          <p className="text-xs leading-relaxed text-[var(--color-black)]/65 transition-all duration-300 group-hover:-translate-y-1 group-hover:opacity-0 group-focus-visible:-translate-y-1 group-focus-visible:opacity-0">
            {summary}
          </p>
          <p className="absolute inset-0 translate-y-1.5 text-xs leading-relaxed text-[var(--color-black)]/90 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
            {hoverDetail}
          </p>
        </div>
      </div>
    </article>
  );
}
