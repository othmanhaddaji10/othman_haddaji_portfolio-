"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HeroLighting } from "@/components/hero/HeroLighting";
import { HeroPortrait } from "@/components/hero/HeroPortrait";
import { ScrollIndicator } from "@/components/hero/ScrollIndicator";

gsap.registerPlugin(ScrollTrigger);

const SOCIAL_LINKS = [
  {
    label: "GitHub",
    href: "https://github.com/othmanhaddaji10",
    external: true,
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="h-[18px] w-[18px]"
      >
        <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/othman-haddaji-00251a336/",
    external: true,
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="h-[18px] w-[18px]"
      >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    label: "Email",
    href: "mailto:othmanhaddaji36@gmail.com",
    external: false,
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="h-[18px] w-[18px]"
      >
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
] as const;

function SocialLinks({ className }: { className: string }) {
  return (
    <ul
      aria-label="Social links"
      className={className}
      style={{ opacity: 0, transform: "translateY(14px)" }}
    >
      {SOCIAL_LINKS.map((item) => (
        <li key={item.label}>
          <a
            href={item.href}
            target={item.external ? "_blank" : undefined}
            rel={item.external ? "noopener noreferrer" : undefined}
            aria-label={item.label}
            title={item.label}
            className="inline-flex items-center justify-center p-1 text-[var(--color-black)]/65 transition-colors duration-300 hover:text-[var(--color-black)] focus-visible:text-[var(--color-black)] focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-red-primary)]"
          >
            {item.icon}
          </a>
        </li>
      ))}
    </ul>
  );
}

/**
 * Scroll-driven cinematic Hero Section for Othman Haddaji.
 *
 * Synchronized across three reversible scroll phases:
 * - Phase A (0-20%): #111111 dark silhouette on animated neutral studio grey with scroll prompt.
 * - Phase B (20-65%): Radial studio light progressively reveals the natural-color portrait.
 * - Phase C (65-100%): Bright #F2F2F2 studio backdrop, oversized #C00000 Anton display heading
 *   layered behind the portrait, and condensed editorial metadata.
 */
export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const studioGlowRef = useRef<HTMLDivElement | null>(null);
  const portraitStageRef = useRef<HTMLDivElement | null>(null);
  const silhouetteRef = useRef<HTMLDivElement | null>(null);
  const illuminatedRef = useRef<HTMLDivElement | null>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement | null>(null);
  const greetingRef = useRef<HTMLParagraphElement | null>(null);
  const nameRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        gsap.set(section, { backgroundColor: "#F2F2F2" });
        gsap.set(studioGlowRef.current, { opacity: 0.92, scale: 1 });
        gsap.set(portraitStageRef.current, { scale: 1 });
        gsap.set(silhouetteRef.current, { opacity: 0 });
        gsap.set(illuminatedRef.current, {
          opacity: 1,
          filter: "brightness(1)",
          "--light-core": "100%",
          "--light-mid": "135%",
          "--light-outer": "165%",
        });
        gsap.set(scrollIndicatorRef.current, { opacity: 0 });
        gsap.set(
          [
            greetingRef.current,
            nameRef.current,
            ".hero-reveal-role",
            ".hero-reveal-tagline",
            ".hero-reveal-socials",
          ],
          {
            opacity: 1,
            y: 0,
          }
        );
        return;
      }

      const timeline = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=2600",
          pin: true,
          scrub: 0.85,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Phase A (0 -> 20%): Dark silhouette on soft grey (#D9D9D9) with moving spotlight
      timeline
        .to(
          studioGlowRef.current,
          { opacity: 0.48, scale: 0.96, duration: 18, ease: "sine.inOut" },
          0
        )
        .to(
          scrollIndicatorRef.current,
          { opacity: 0, y: 10, duration: 10, ease: "power2.in" },
          4
        );

      // Phase B (20 -> 65%): Radial studio light progressively reveals natural skin tones
      timeline
        .to(
          section,
          { backgroundColor: "#E6E6E6", duration: 45, ease: "power1.inOut" },
          20
        )
        .to(
          studioGlowRef.current,
          { opacity: 0.78, scale: 1, duration: 45, ease: "power2.out" },
          20
        )
        .to(
          illuminatedRef.current,
          {
            opacity: 1,
            duration: 18,
            ease: "power2.out",
          },
          20
        )
        .to(
          illuminatedRef.current,
          {
            "--light-core": "58%",
            "--light-mid": "86%",
            "--light-outer": "118%",
            filter: "brightness(1)",
            duration: 45,
            ease: "power2.inOut",
          },
          20
        )
        .to(
          silhouetteRef.current,
          { opacity: 0.12, duration: 40, ease: "power1.out" },
          25
        )
        .to(
          portraitStageRef.current,
          { scale: 1, duration: 56, ease: "power2.out" },
          20
        );

      // Phase C (65 -> 100%): Bright #F2F2F2 studio backdrop, oversized red heading & metadata
      timeline
        .to(
          section,
          { backgroundColor: "#F2F2F2", duration: 22, ease: "power1.out" },
          65
        )
        .to(
          studioGlowRef.current,
          { opacity: 0.96, duration: 22, ease: "power1.out" },
          65
        )
        .to(
          silhouetteRef.current,
          { opacity: 0, duration: 18, ease: "power1.out" },
          65
        )
        .to(
          illuminatedRef.current,
          {
            "--light-core": "100%",
            "--light-mid": "135%",
            "--light-outer": "165%",
            filter: "brightness(1)",
            duration: 22,
            ease: "power1.out",
          },
          65
        )
        .to(
          greetingRef.current,
          { opacity: 1, y: 0, duration: 10, ease: "power3.out" },
          67
        )
        .to(
          nameRef.current,
          { opacity: 1, y: 0, duration: 14, ease: "power3.out" },
          69
        )
        .to(
          ".hero-reveal-role",
          { opacity: 1, y: 0, duration: 11, ease: "power3.out" },
          75
        )
        .to(
          ".hero-reveal-tagline",
          { opacity: 1, y: 0, duration: 11, ease: "power3.out" },
          79
        )
        .to(
          ".hero-reveal-socials",
          { opacity: 1, y: 0, duration: 10, ease: "power3.out" },
          83
        )
        // Brief settled beat at 100% before unpinning
        .to(section, { duration: 7 }, 93);
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Othman Haddaji Hero"
      className="relative h-[100svh] w-full overflow-hidden bg-[var(--color-studio-soft)]"
    >
      <HeroLighting studioGlowRef={studioGlowRef} />

      {/* Oversized condensed uppercase heading layered BEHIND the portrait (z-[6] < z-10) */}
      <div className="pointer-events-none absolute inset-x-0 top-[9svh] z-[6] flex justify-center px-4 text-center sm:top-[10svh] sm:px-8 lg:top-[11svh] lg:px-10">
        <h1
          ref={nameRef}
          className="w-[90vw] max-w-[1520px] font-[family-name:var(--font-anton)] text-[clamp(3.25rem,13.4vw,12.5rem)] font-normal leading-[0.88] tracking-[-0.02em] text-[var(--color-red-primary)] uppercase will-change-[opacity,transform] lg:whitespace-nowrap"
          style={{ opacity: 0, transform: "translateY(28px)" }}
        >
          OTHMAN HADDAJI
        </h1>
      </div>

      {/* Centered natural-color portrait layered IN FRONT of the red heading (z-10) */}
      <HeroPortrait
        stageRef={portraitStageRef}
        silhouetteRef={silhouetteRef}
        illuminatedRef={illuminatedRef}
      />

      {/* Foreground editorial metadata (z-20) */}
      <div className="pointer-events-none relative z-20 mx-auto flex h-full w-full max-w-[1600px] flex-col items-center justify-between px-5 pt-5 pb-8 text-center sm:px-10 sm:pt-7 lg:px-14 lg:pt-8 lg:pb-[11svh] xl:px-20">
        {/* Top subtle greeting & mobile/tablet secondary stack */}
        <div className="flex w-full flex-col items-center">
          <p
            ref={greetingRef}
            className="font-[family-name:var(--font-condensed)] text-sm font-medium tracking-[0.18em] text-[var(--color-black)]/70 uppercase will-change-[opacity,transform] sm:text-base"
            style={{ opacity: 0, transform: "translateY(14px)" }}
          >
            Hi, I&apos;m
          </p>

          {/* Spacer matching the z-[6] heading height on mobile/tablet so subtitle sits below */}
          <div className="mt-28 flex flex-col items-center sm:mt-36 lg:hidden">
            <p
              className="hero-reveal-role font-[family-name:var(--font-condensed)] text-xl leading-[1.2] font-medium tracking-[0.02em] text-[var(--color-black)] uppercase will-change-[opacity,transform] sm:text-2xl"
              style={{ opacity: 0, transform: "translateY(16px)" }}
            >
              Software Developer &amp; AI Student.
            </p>
            <p
              className="hero-reveal-tagline mt-1.5 max-w-[32ch] font-[family-name:var(--font-condensed)] text-sm leading-[1.4] font-normal tracking-[0.02em] text-[var(--color-black)]/75 will-change-[opacity,transform] sm:text-base"
              style={{ opacity: 0, transform: "translateY(16px)" }}
            >
              Building software. Exploring artificial intelligence.
            </p>
            <SocialLinks className="hero-reveal-socials pointer-events-auto mt-3.5 flex items-center gap-5 will-change-[opacity,transform]" />
          </div>
        </div>

        {/* Desktop bottom flanking editorial metadata */}
        <div className="hidden w-full items-end justify-between lg:grid lg:grid-cols-[1fr_minmax(380px,42vw)_1fr]">
          <div className="flex flex-col items-start text-left">
            <p
              className="hero-reveal-role max-w-[26ch] font-[family-name:var(--font-condensed)] text-[26px] leading-[1.15] font-medium tracking-[0.015em] text-[var(--color-black)] uppercase will-change-[opacity,transform]"
              style={{ opacity: 0, transform: "translateY(18px)" }}
            >
              Software Developer &amp; AI Student.
            </p>
          </div>

          <div aria-hidden="true" />

          <div className="flex flex-col items-end justify-self-end text-right">
            <p
              className="hero-reveal-tagline max-w-[28ch] font-[family-name:var(--font-condensed)] text-[18px] leading-[1.35] font-normal tracking-[0.015em] text-[var(--color-black)]/75 will-change-[opacity,transform]"
              style={{ opacity: 0, transform: "translateY(18px)" }}
            >
              Building software. Exploring artificial intelligence.
            </p>
            <SocialLinks className="hero-reveal-socials pointer-events-auto mt-4 flex items-center gap-5 will-change-[opacity,transform]" />
          </div>
        </div>
      </div>

      <ScrollIndicator indicatorRef={scrollIndicatorRef} />
    </section>
  );
}
