"use client";

import { ABOUT_DATA } from "@/data/about";
import { useCardSpotlight } from "@/components/about/useCardSpotlight";

interface CollaborationCardProps {
  className?: string;
}

/**
 * Row 2 Right Top — Collaboration & availability card
 * White surface with crisp #111111 typography and subtle #C00000 availability indicator.
 */
export function CollaborationCard({ className = "" }: CollaborationCardProps) {
  const { cardRef, handlePointerMove, handlePointerLeave } =
    useCardSpotlight<HTMLElement>();

  const { collaboration } = ABOUT_DATA;

  return (
    <article
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`bento-card relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--color-black)]/10 bg-[var(--color-white)] p-5 transition-colors duration-300 hover:border-[var(--color-black)]/25 ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: "var(--spot-opacity, 0)",
          background:
            "radial-gradient(300px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(17, 17, 17, 0.045), transparent 70%)",
        }}
      />

      <div className="relative z-10 flex items-center justify-between gap-3">
        <span className="font-[family-name:var(--font-condensed)] text-[11px] font-medium tracking-[0.2em] text-[var(--color-black)]/45 uppercase">
          {collaboration.eyebrow}
        </span>
        <span className="inline-flex items-center gap-1.5 font-[family-name:var(--font-condensed)] text-[11px] font-medium tracking-[0.12em] text-[var(--color-black)]/70 uppercase">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-[var(--color-red-primary)]"
          />
          {collaboration.statusLabel}
        </span>
      </div>

      <div className="relative z-10 mt-5">
        <h3 className="font-[family-name:var(--font-condensed)] text-2xl leading-none font-medium tracking-[-0.01em] text-[var(--color-black)] uppercase">
          {collaboration.title}
        </h3>
        <p className="mt-2 text-xs leading-relaxed text-[var(--color-black)]/70">
          {collaboration.description}
        </p>
      </div>
    </article>
  );
}
