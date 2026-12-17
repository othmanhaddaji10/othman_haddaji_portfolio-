import Image from "next/image";
import type { RefObject } from "react";

interface HeroPortraitProps {
  stageRef: RefObject<HTMLDivElement | null>;
  silhouetteRef: RefObject<HTMLDivElement | null>;
  illuminatedRef: RefObject<HTMLDivElement | null>;
}

const PORTRAIT_SRC = "/images/hero.png";
const PORTRAIT_WIDTH = 1122;
const PORTRAIT_HEIGHT = 1402;

/**
 * Two perfectly aligned portrait layers using the transparent hero.png asset:
 * - Layer 1: Clean #111111 silhouette for Phase A.
 * - Layer 2: Original natural-color portrait revealed progressively via a radial studio mask.
 */
export function HeroPortrait({
  stageRef,
  silhouetteRef,
  illuminatedRef,
}: HeroPortraitProps) {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex translate-y-[6%] justify-center sm:translate-y-[8%] lg:translate-y-[10%]">
      <div
        ref={stageRef}
        className="relative aspect-[1122/1402] h-[64svh] w-auto shrink-0 origin-[50%_42%] will-change-transform sm:h-[70svh] lg:h-[min(92svh,80vw)]"
        style={{ transform: "scale(1.06)" }}
      >
        {/* Layer 1: Clean #111111 dark silhouette */}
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
            quality={95}
            preload
            fetchPriority="high"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 80vw, 66vw"
            className="h-full w-full object-contain object-bottom select-none"
            style={{
              filter: "brightness(0.065)",
            }}
          />
        </div>

        {/* Layer 2: Original natural-color portrait revealed via radial light mask */}
        <div
          ref={illuminatedRef}
          className="hero-portrait-light-mask absolute inset-0 will-change-[opacity,filter]"
          style={{
            opacity: 0,
            filter: "brightness(0.45)",
          }}
        >
          <Image
            src={PORTRAIT_SRC}
            alt="Studio portrait of Othman Haddaji"
            width={PORTRAIT_WIDTH}
            height={PORTRAIT_HEIGHT}
            quality={95}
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
