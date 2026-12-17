import type { RefObject } from "react";

interface ScrollIndicatorProps {
  indicatorRef: RefObject<HTMLDivElement | null>;
}

/**
 * Minimalist scroll prompt layered above the portrait silhouette (z-40)
 * in white condensed typography with a floating downward arrow.
 * Fades out smoothly as the user starts scrolling.
 */
export function ScrollIndicator({ indicatorRef }: ScrollIndicatorProps) {
  return (
    <div
      ref={indicatorRef}
      className="pointer-events-none absolute bottom-6 left-1/2 z-40 flex -translate-x-1/2 flex-col items-center gap-2 will-change-[opacity,transform] sm:bottom-8"
      style={{ opacity: 1 }}
    >
      <span className="font-[family-name:var(--font-condensed)] text-xs font-medium tracking-[0.24em] text-[var(--color-white)] uppercase sm:text-[13px]">
        Scroll to discover
      </span>

      <svg
        viewBox="0 0 16 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="animate-scroll-arrow h-5 w-4 text-[var(--color-white)]"
      >
        <path d="M8 2v15" />
        <path d="m3.5 12.5 4.5 4.5 4.5-4.5" />
      </svg>
    </div>
  );
}
