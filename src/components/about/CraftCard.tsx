"use client";

import { ABOUT_DATA } from "@/data/about";
import { TechMarquee } from "@/components/about/TechMarquee";
import { useCardSpotlight } from "@/components/about/useCardSpotlight";

interface CraftCardProps {
  className?: string;
}

/**
 * Row 2 Left — Large Craft card
 * Dark #111111 surface with white typography, intro placeholder,
 * animated technology marquee, and additional description placeholder.
 */
export function CraftCard({ className = "" }: CraftCardProps) {
  const { cardRef, handlePointerMove, handlePointerLeave } =
    useCardSpotlight<HTMLElement>();

  const { craft } = ABOUT_DATA;

  return (
    <article
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`bento-card relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--color-black)] bg-[var(--color-black)] p-6 text-[var(--color-white)] transition-colors duration-300 ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: "var(--spot-opacity, 0)",
          background:
            "radial-gradient(380px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(255, 255, 255, 0.09), transparent 70%)",
        }}
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between gap-4">
          <span className="font-[family-name:var(--font-condensed)] text-[11px] font-medium tracking-[0.2em] text-[var(--color-white)]/55 uppercase">
            {craft.eyebrow}
          </span>
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-[var(--color-red-primary)]"
          />
        </div>

        <h3 className="mt-3 font-[family-name:var(--font-condensed)] text-3xl font-medium tracking-[-0.01em] text-[var(--color-white)] uppercase">
          {craft.title}
        </h3>
        <p className="mt-2.5 max-w-[46ch] text-xs leading-relaxed text-[var(--color-white)]/75 sm:text-sm">
          {craft.introPlaceholder}
        </p>
      </div>

      <div className="relative z-10 my-5">
        <TechMarquee items={craft.technologies} />
      </div>

      <p className="relative z-10 max-w-[48ch] text-xs leading-relaxed text-[var(--color-white)]/60">
        {craft.secondaryPlaceholder}
      </p>
    </article>
  );
}
