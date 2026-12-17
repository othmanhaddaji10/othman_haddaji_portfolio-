"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BentoGrid } from "@/components/about/BentoGrid";
import { ABOUT_DATA } from "@/data/about";

gsap.registerPlugin(ScrollTrigger);

/**
 * Phase 02 — Interactive About Me Section
 * Compact 3-row Bento Grid layout with subtle GSAP staggered entrance animations.
 */
export function AboutSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const labelRef = useRef<HTMLParagraphElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".bento-card", section);

      if (prefersReducedMotion) {
        gsap.set([labelRef.current, ...cards], { opacity: 1, y: 0 });
        return;
      }

      gsap.fromTo(
        labelRef.current,
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        cards,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.06,
          ease: "power3.out",
          scrollTrigger: {
            trigger: cards[0] ?? section,
            start: "top 86%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-label="About Me"
      className="relative w-full border-t border-[var(--color-black)]/10 bg-[var(--color-studio-light)] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1080px] px-4 sm:px-6 lg:px-8">
        <p
          ref={labelRef}
          className="mb-5 font-[family-name:var(--font-condensed)] text-xs font-medium tracking-[0.22em] text-[var(--color-red-primary)] uppercase"
        >
          {ABOUT_DATA.sectionLabel}
        </p>

        <BentoGrid />
      </div>
    </section>
  );
}
