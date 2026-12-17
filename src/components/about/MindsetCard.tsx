import Image from "next/image";
import { ABOUT_DATA } from "@/data/about";

interface MindsetCardProps {
  className?: string;
}

/**
 * Row 3 — Wide Mindset card
 * Contains a small section heading, short introduction placeholder,
 * and 4 vertical photographic placeholders with smooth hover expansion.
 */
export function MindsetCard({ className = "" }: MindsetCardProps) {
  const { mindset } = ABOUT_DATA;

  return (
    <article
      className={`bento-card relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--color-black)]/10 bg-[var(--color-white)] p-5 sm:p-6 ${className}`}
    >
      <div className="flex flex-col justify-between gap-2 md:flex-row md:items-end">
        <div>
          <span className="font-[family-name:var(--font-condensed)] text-[11px] font-medium tracking-[0.2em] text-[var(--color-black)]/50 uppercase">
            {mindset.eyebrow}
          </span>
          <h3 className="mt-1.5 font-[family-name:var(--font-condensed)] text-2xl leading-none font-medium tracking-[-0.01em] text-[var(--color-black)] uppercase sm:text-3xl">
            {mindset.title}
          </h3>
        </div>

        <p className="max-w-[44ch] text-xs leading-relaxed text-[var(--color-black)]/65 sm:text-sm md:text-right">
          {mindset.introPlaceholder}
        </p>
      </div>

      {/* Four vertical photographic placeholders with smooth hover expansion */}
      <div className="group/gallery mt-5 grid grid-cols-2 gap-3 sm:flex sm:h-[250px] lg:h-[280px]">
        {mindset.photos.map((photo) => (
          <div
            key={photo.id}
            tabIndex={0}
            className="group/photo relative aspect-[3/4] overflow-hidden rounded-xl border border-[var(--color-black)]/10 bg-[var(--color-black)] transition-all duration-500 ease-out sm:aspect-auto sm:flex-1 sm:group-hover/gallery:opacity-75 sm:hover:!flex-[1.6] sm:hover:!opacity-100 sm:focus-visible:!flex-[1.6] sm:focus-visible:!opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-red-primary)]"
          >
            <Image
              src={photo.imageSrc}
              alt={photo.imageAlt}
              fill
              sizes="(max-width: 640px) 50vw, 25vw"
              className="object-cover transition-transform duration-700 ease-out group-hover/photo:scale-[1.04]"
            />

            {/* Minimal dark bottom scrim for caption contrast */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[var(--color-black)]/75 via-[var(--color-black)]/20 to-transparent"
            />

            <div className="relative z-10 flex h-full flex-col justify-between p-3.5">
              <span className="self-end font-[family-name:var(--font-condensed)] text-[10px] font-medium tracking-[0.18em] text-[var(--color-white)]/65 uppercase">
                {photo.label}
              </span>

              <div className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[var(--color-red-primary)] opacity-0 transition-opacity duration-300 group-hover/photo:opacity-100 group-focus-visible/photo:opacity-100"
                />
                <span className="font-[family-name:var(--font-condensed)] text-xs font-medium tracking-[0.12em] text-[var(--color-white)] uppercase">
                  {photo.caption}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}
