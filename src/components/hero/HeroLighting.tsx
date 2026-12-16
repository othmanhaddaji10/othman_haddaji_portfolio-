import type { RefObject } from "react";

interface HeroLightingProps {
  vignetteRef: RefObject<HTMLDivElement | null>;
  backdropGlowRef: RefObject<HTMLDivElement | null>;
  frontalLightRef: RefObject<HTMLDivElement | null>;
}

/**
 * Monochrome studio lighting layers:
 * 1. Ambient atmospheric vignette for Phase A depth.
 * 2. Soft backdrop halo behind the portrait silhouette.
 * 3. Frontal studio key-light falloff synchronized with the portrait reveal.
 * 4. Subtle photographic monochrome film grain.
 */
export function HeroLighting({
  vignetteRef,
  backdropGlowRef,
  frontalLightRef,
}: HeroLightingProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Subtle ambient studio vignette (dims edges in Phase A, lifts in Phase B-C) */}
      <div
        ref={vignetteRef}
        className="absolute inset-0 z-0 will-change-[opacity]"
        style={{
          background:
            "radial-gradient(ellipse 84% 78% at 50% 45%, rgba(192, 192, 192, 0) 28%, rgba(17, 17, 17, 0.24) 100%)",
          opacity: 1,
        }}
      />

      {/* Backdrop softbox glow behind the head and shoulders */}
      <div
        ref={backdropGlowRef}
        className="absolute inset-0 z-[5] will-change-[opacity,transform]"
        style={{
          background:
            "radial-gradient(circle 48vmax at 50% 44%, rgba(248, 245, 239, 0.92) 0%, rgba(232, 227, 217, 0.42) 42%, rgba(220, 220, 220, 0) 74%)",
          opacity: 0.14,
          transform: "scale(0.88)",
        }}
      />

      {/* Frontal studio key-light sweep across the subject during Phase B */}
      <div
        ref={frontalLightRef}
        className="absolute inset-0 z-20 will-change-[opacity,transform]"
        style={{
          background:
            "radial-gradient(ellipse 46% 52% at 50% 42%, rgba(255, 255, 255, 0.34) 0%, rgba(255, 255, 255, 0.12) 42%, rgba(255, 255, 255, 0) 74%)",
          mixBlendMode: "soft-light",
          opacity: 0,
          transform: "scale(0.84)",
        }}
      />

      {/* Subtle photographic monochrome film grain */}
      <div
        className="hero-film-grain absolute inset-0 z-30 opacity-[0.045]"
        style={{ mixBlendMode: "overlay" }}
      />
    </div>
  );
}
