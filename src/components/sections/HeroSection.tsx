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
            className="inline-flex items-center justify-center p-1 text-[var(--color-warm-grey)] transition-colors duration-300 hover:text-[var(--color-black)] focus-visible:text-[var(--color-black)] focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-black)]"
          >
            {item.icon}
          </a>
        </li>
      ))}
    </ul>
  );
}

/**
 * Scroll-driven monochrome cinematic Hero Section for Othman Haddaji.
 *
 * Synchronized across three reversible scroll phases:
 * - Phase A (0-20%): Dark #111111 silhouette, subtle white rim lighting, medium-grey atmosphere.
 * - Phase B (20-65%): Frontal studio key-light reveal via radial mask, exposure ramp, subtle zoom-out.
 * - Phase C (65-100%): Full monochrome portrait on Warm White #F8F5EF with oversized Bodoni Moda
 *   editorial heading, Geist Mono subtitle, and discreet links.
 */
export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const vignetteRef = useRef<HTMLDivElement | null>(null);
  const backdropGlowRef = useRef<HTMLDivElement | null>(null);
  const frontalLightRef = useRef<HTMLDivElement | null>(null);
  const portraitStageRef = useRef<HTMLDivElement | null>(null);
  const rimLightRef = useRef<HTMLDivElement | null>(null);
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
        gsap.set(section, { backgroundColor: "#F8F5EF" });
        gsap.set(vignetteRef.current, { opacity: 0.06 });
        gsap.set(backdropGlowRef.current, { opacity: 0.9, scale: 1 });
        gsap.set(frontalLightRef.current, { opacity: 0.14, scale: 1 });
        gsap.set(portraitStageRef.current, { scale: 1 });
        gsap.set(rimLightRef.current, { opacity: 0.12 });
        gsap.set(silhouetteRef.current, { opacity: 0.08 });
        gsap.set(illuminatedRef.current, {
          opacity: 1,
          filter: "grayscale(1) brightness(1) contrast(1.06)",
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

      // Phase A (0 -> 20%): Subtle rim-light readiness in dark studio atmosphere
      timeline
        .to(
          rimLightRef.current,
          { opacity: 0.82, duration: 18, ease: "sine.inOut" },
          0
        )
        .to(
          backdropGlowRef.current,
          { opacity: 0.22, scale: 0.92, duration: 18, ease: "sine.inOut" },
          0
        )
        .to(
          scrollIndicatorRef.current,
          { opacity: 0, y: 10, duration: 12, ease: "power2.in" },
          18
        );

      // Phase B (20 -> 65%): Frontal studio key light turns on and illuminates facial features
      timeline
        .to(
          section,
          { backgroundColor: "#E4E0D8", duration: 45, ease: "power1.inOut" },
          20
        )
        .to(
          vignetteRef.current,
          { opacity: 0.3, duration: 45, ease: "power1.out" },
          20
        )
        .to(
          backdropGlowRef.current,
          { opacity: 0.72, scale: 1, duration: 45, ease: "power2.out" },
          20
        )
        .to(
          frontalLightRef.current,
          { opacity: 0.42, scale: 1.02, duration: 24, ease: "power2.out" },
          20
        )
        .to(
          frontalLightRef.current,
          { opacity: 0.14, scale: 1, duration: 26, ease: "power1.inOut" },
          44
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
            "--light-core": "56%",
            "--light-mid": "84%",
            "--light-outer": "118%",
            filter: "grayscale(1) brightness(1.03) contrast(1.08)",
            duration: 45,
            ease: "power2.inOut",
          },
          20
        )
        .to(
          rimLightRef.current,
          { opacity: 0.16, duration: 42, ease: "power2.out" },
          24
        )
        .to(
          silhouetteRef.current,
          { opacity: 0.18, duration: 40, ease: "power1.out" },
          25
        )
        .to(
          portraitStageRef.current,
          { scale: 1, duration: 56, ease: "power2.out" },
          20
        );

      // Phase C (65 -> 100%): Warm White #F8F5EF background & staggered identity reveal
      timeline
        .to(
          section,
          { backgroundColor: "#F8F5EF", duration: 22, ease: "power1.out" },
          65
        )
        .to(
          vignetteRef.current,
          { opacity: 0.06, duration: 22, ease: "power1.out" },
          65
        )
        .to(
          backdropGlowRef.current,
          { opacity: 0.92, duration: 22, ease: "power1.out" },
          65
        )
        .to(
          silhouetteRef.current,
          { opacity: 0.06, duration: 20, ease: "power1.out" },
          65
        )
        .to(
          illuminatedRef.current,
          {
            "--light-core": "100%",
            "--light-mid": "135%",
            "--light-outer": "165%",
            filter: "grayscale(1) brightness(1) contrast(1.06)",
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
          { opacity: 1, y: 0, duration: 13, ease: "power3.out" },
          70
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
      className="relative h-[100svh] w-full overflow-hidden bg-[var(--color-grey-medium)]"
    >
      <HeroLighting
        vignetteRef={vignetteRef}
        backdropGlowRef={backdropGlowRef}
        frontalLightRef={frontalLightRef}
      />

      <HeroPortrait
        stageRef={portraitStageRef}
        rimLightRef={rimLightRef}
        silhouetteRef={silhouetteRef}
        illuminatedRef={illuminatedRef}
      />

      {/* Editorial typography layout revealed in Phase C */}
      <div className="pointer-events-none relative z-20 mx-auto flex h-full w-full max-w-[1600px] flex-col items-center justify-between px-5 pt-6 pb-8 text-center sm:px-10 sm:pt-8 lg:px-14 lg:pt-7 lg:pb-[12svh] xl:px-20">
        {/* Top Monumental Display Heading (85-90% width on desktop) */}
        <div className="flex w-full max-w-[90vw] flex-col items-center lg:max-w-[90%]">
          <p
            ref={greetingRef}
            className="font-mono text-xs font-normal tracking-[0.16em] text-[var(--color-warm-grey)] will-change-[opacity,transform] sm:text-sm"
            style={{ opacity: 0, transform: "translateY(14px)" }}
          >
            Hi, I&apos;m
          </p>

          <h1
            ref={nameRef}
            className="mt-1.5 w-full font-serif text-[clamp(3.5rem,11vw,10rem)] font-normal leading-[0.92] tracking-[-0.03em] text-[var(--color-black)] will-change-[opacity,transform] sm:mt-2 lg:whitespace-nowrap"
            style={{ opacity: 0, transform: "translateY(24px)" }}
          >
            Othman Haddaji
          </h1>

          {/* Mobile & Tablet secondary stack directly beneath heading */}
          <div className="mt-3 flex flex-col items-center lg:hidden">
            <p
              className="hero-reveal-role font-mono text-base font-normal tracking-[-0.015em] text-[var(--color-warm-grey)] will-change-[opacity,transform] sm:text-lg"
              style={{ opacity: 0, transform: "translateY(16px)" }}
            >
              Software Developer &amp; AI Student.
            </p>
            <p
              className="hero-reveal-tagline mt-1.5 max-w-[32ch] text-xs leading-relaxed font-normal text-[var(--color-warm-grey)] will-change-[opacity,transform] sm:text-sm"
              style={{ opacity: 0, transform: "translateY(16px)" }}
            >
              Building software. Exploring artificial intelligence.
            </p>
            <SocialLinks className="hero-reveal-socials pointer-events-auto mt-3.5 flex items-center gap-5 will-change-[opacity,transform]" />
          </div>
        </div>

        {/* Desktop bottom flanking editorial metadata (keeps center portrait clear) */}
        <div className="hidden w-full items-end justify-between lg:grid lg:grid-cols-[1fr_minmax(380px,42vw)_1fr]">
          <div className="flex flex-col items-start text-left">
            <p
              className="hero-reveal-role max-w-[26ch] font-mono text-[22px] leading-snug font-normal tracking-[-0.015em] text-[var(--color-warm-grey)] will-change-[opacity,transform]"
              style={{ opacity: 0, transform: "translateY(18px)" }}
            >
              Software Developer &amp; AI Student.
            </p>
          </div>

          <div aria-hidden="true" />

          <div className="flex flex-col items-end justify-self-end text-right">
            <p
              className="hero-reveal-tagline max-w-[27ch] text-base leading-relaxed font-normal tracking-[-0.01em] text-[var(--color-warm-grey)] will-change-[opacity,transform]"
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
