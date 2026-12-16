import type { RefObject } from "react";

interface ScrollIndicatorProps {
  indicatorRef: RefObject<HTMLDivElement | null>;
}

/**
 * Discreet monochrome scroll prompt displayed during Phase A (Darkness)
 * and faded out smoothly as the studio key light turns on in Phase B.
 */
export function ScrollIndicator({ indicatorRef }: ScrollIndicatorProps) {
  return (
    <div
      ref={indicatorRef}
      className="pointer-events-none absolute bottom-6 left-1/2 z-30 flex -translate-x-1/2 flex-col items-center gap-2.5 will-change-[opacity,transform] sm:bottom-8"
      style={{ opacity: 1 }}
    >
      <span className="font-mono text-[10px] tracking-[0.26em] text-[var(--color-white)]/85 uppercase sm:text-[11px]">
        Scroll to discover
      </span>
      <span
        aria-hidden="true"
        className="animate-scroll-line block h-6 w-px bg-[var(--color-white)]/75"
      />
    </div>
  );
}
