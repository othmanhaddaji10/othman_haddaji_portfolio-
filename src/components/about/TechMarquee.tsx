interface TechMarqueeProps {
  items: readonly string[];
}

/**
 * Compact infinite horizontal technology marquee with edge fade masks.
 * Pauses on hover or keyboard focus-within, and stops under prefers-reduced-motion.
 */
export function TechMarquee({ items }: TechMarqueeProps) {
  const duplicated = [...items, ...items];

  return (
    <div
      className="group/marquee relative w-full overflow-hidden border-y border-[var(--color-white)]/12 py-3.5"
      style={{
        WebkitMaskImage:
          "linear-gradient(to right, transparent 0%, #000000 8%, #000000 92%, transparent 100%)",
        maskImage:
          "linear-gradient(to right, transparent 0%, #000000 8%, #000000 92%, transparent 100%)",
      }}
    >
      <ul
        aria-label="Technologies"
        className="animate-marquee flex w-max items-center gap-2.5 motion-reduce:w-full motion-reduce:flex-wrap"
      >
        {duplicated.map((tech, index) => {
          const isDuplicate = index >= items.length;
          return (
            <li
              key={`${tech}-${index}`}
              aria-hidden={isDuplicate}
              className={`shrink-0 rounded-full border border-[var(--color-white)]/18 bg-[var(--color-white)]/[0.04] px-3 py-1 font-[family-name:var(--font-condensed)] text-[11px] font-medium tracking-[0.12em] text-[var(--color-white)]/90 uppercase transition-colors duration-300 hover:border-[var(--color-red-primary)] hover:text-[var(--color-white)] ${
                isDuplicate ? "motion-reduce:hidden" : ""
              }`}
            >
              {tech}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
