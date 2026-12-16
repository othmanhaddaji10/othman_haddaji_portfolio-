import Image from "next/image";
import type { RefObject } from "react";

interface HeroPortraitProps {
  stageRef: RefObject<HTMLDivElement | null>;
  rimLightRef: RefObject<HTMLDivElement | null>;
  silhouetteRef: RefObject<HTMLDivElement | null>;
  illuminatedRef: RefObject<HTMLDivElement | null>;
}

const PORTRAIT_SRC = "/images/hero-portrait.webp";
const PORTRAIT_WIDTH = 765;
const PORTRAIT_HEIGHT = 1024;

/**
 * Two perfectly aligned portrait layers + contour rim-light layer:
 * - Rim-light edge highlight behind the head and shoulders in Phase A.
 * - Dark #111111 silhouette layer obscuring facial features initially.
 * - Fully illuminated monochrome portrait revealed via a soft radial lighting mask.
 */
export function HeroPortrait({
  stageRef,
  rimLightRef,
  silhouetteRef,
  illuminatedRef,
}: HeroPortraitProps) {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex translate-y-[8%] justify-center sm:translate-y-[10%] lg:translate-y-[15%]">
      <div
        ref={stageRef}
        className="relative aspect-[765/1024] h-[66svh] w-auto shrink-0 origin-[50%_42%] will-change-transform sm:h-[72svh] lg:h-[min(88svh,78vw)]"
        style={{ transform: "scale(1.075)" }}
      >
        {/* Subtle white rim lighting tracing the head and shoulders contour */}
        <div
          ref={rimLightRef}
          aria-hidden="true"
          className="absolute inset-0 -translate-y-[2px] scale-[1.007] will-change-[opacity]"
          style={{
            opacity: 0.68,
            WebkitMaskImage:
              "linear-gradient(to bottom, #000000 0%, #000000 68%, transparent 95%)",
            maskImage:
              "linear-gradient(to bottom, #000000 0%, #000000 68%, transparent 95%)",
          }}
        >
          <Image
            src={PORTRAIT_SRC}
            alt=""
            width={PORTRAIT_WIDTH}
            height={PORTRAIT_HEIGHT}
            preload
            fetchPriority="high"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 80vw, 66vw"
            className="h-full w-full object-contain object-bottom select-none"
            style={{
              filter: "brightness(0) invert(1) blur(2px)",
            }}
          />
        </div>

        {/* Layer 1: Dark silhouette (#111111 tone, facial features obscured) */}
        <div
          ref={silhouetteRef}
          aria-hidden="true"
          className="absolute inset-0 will-change-[opacity]"
          style={{ opacity: 1 }}
        >
          <Image
            src={PORTRAIT_SRC}
            alt=""
            width={PORTRAIT_WIDTH}
            height={PORTRAIT_HEIGHT}
            preload
            fetchPriority="high"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 80vw, 66vw"
            className="h-full w-full object-contain object-bottom select-none"
            style={{
              filter:
                "grayscale(1) brightness(0.045) contrast(1.85) drop-shadow(0 -2px 10px rgba(255, 255, 255, 0.35))",
            }}
          />
        </div>

        {/* Layer 2: Fully illuminated monochrome portrait revealed by radial light mask */}
        <div
          ref={illuminatedRef}
          className="hero-portrait-light-mask absolute inset-0 will-change-[opacity,filter]"
          style={{
            opacity: 0,
            filter: "grayscale(1) brightness(0.42) contrast(1.22)",
          }}
        >
          <Image
            src={PORTRAIT_SRC}
            alt="Monochrome studio portrait of Othman Haddaji"
            width={PORTRAIT_WIDTH}
            height={PORTRAIT_HEIGHT}
            preload
            fetchPriority="high"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 80vw, 66vw"
            className="h-full w-full object-contain object-bottom select-none"
          />
        </div>
      </div>
    </div>
  );
}
