import type { RefObject } from "react";

interface HeroLightingProps {
  studioGlowRef: RefObject<HTMLDivElement | null>;
}

/**
 * Moving Studio Spotlight behind the portrait and typography:
 * - Large, diffused radial spotlight sweeping smoothly left-to-right on a 12s loop.
 * - Multi-stop gradient falloff inside an oversized canvas to prevent visible boundaries.
 * - Scroll-synchronized intensity via studioGlowRef while ambient motion runs independently.
 */
export function HeroLighting({ studioGlowRef }: HeroLightingProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Scroll-synchronized intensity wrapper */}
      <div
        ref={studioGlowRef}
        className="absolute inset-0 z-[2] will-change-[opacity,transform]"
        style={{
          opacity: 0.36,
          transform: "scale(0.94)",
        }}
      >
        {/* Primary diffused studio spotlight moving left to right and back (12s loop) */}
        <div
          className="animate-studio-spotlight absolute -inset-[22%] will-change-[transform,opacity]"
          style={{
            background:
              "radial-gradient(circle 48vmax at 50% 42%, rgba(255, 255, 255, 0.96) 0%, rgba(255, 255, 255, 0.58) 24%, rgba(242, 242, 242, 0.24) 48%, rgba(242, 242, 242, 0) 74%)",
          }}
        />

        {/* Soft counter-balancing studio fill for realistic diffused depth */}
        <div
          className="animate-studio-fill absolute -inset-[18%] will-change-[transform,opacity]"
          style={{
            background:
              "radial-gradient(ellipse 62% 52% at 50% 56%, rgba(255, 255, 255, 0.44) 0%, rgba(242, 242, 242, 0.16) 44%, rgba(242, 242, 242, 0) 74%)",
          }}
        />
      </div>
    </div>
  );
}
