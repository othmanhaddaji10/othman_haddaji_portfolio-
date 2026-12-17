import { ABOUT_DATA } from "@/data/about";
import { CompactInfoCard } from "@/components/about/CompactInfoCard";

interface CardProps {
  className?: string;
}

export function EducationCard({ className = "" }: CardProps) {
  const { education } = ABOUT_DATA.backgroundRow;

  return (
    <CompactInfoCard
      eyebrow={education.eyebrow}
      title={education.title}
      summary={education.summary}
      hoverDetail={education.hoverDetail}
      className={className}
      logoSlot={
        <div
          aria-label="Institution logo placeholder"
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-dashed border-[var(--color-black)]/20 bg-[var(--color-studio-light)] font-[family-name:var(--font-condensed)] text-[9px] font-medium tracking-[0.12em] text-[var(--color-black)]/50 uppercase"
        >
          {education.logoLabel}
        </div>
      }
    />
  );
}
