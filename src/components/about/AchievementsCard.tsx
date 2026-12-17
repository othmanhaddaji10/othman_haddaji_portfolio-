import { ABOUT_DATA } from "@/data/about";
import { CompactInfoCard } from "@/components/about/CompactInfoCard";

interface CardProps {
  className?: string;
}

export function AchievementsCard({ className = "" }: CardProps) {
  const { achievements } = ABOUT_DATA.backgroundRow;

  return (
    <CompactInfoCard
      eyebrow={achievements.eyebrow}
      title={achievements.title}
      summary={achievements.summary}
      hoverDetail={achievements.hoverDetail}
      className={className}
      logoSlot={
        <div
          aria-label="Achievements icon placeholder"
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-dashed border-[var(--color-black)]/20 bg-[var(--color-studio-light)] text-[var(--color-black)]/60"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="h-4 w-4"
          >
            <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
            <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
            <path d="M4 22h16" />
            <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
            <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
            <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
          </svg>
        </div>
      }
    />
  );
}
