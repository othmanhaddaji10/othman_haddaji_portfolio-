import { ABOUT_DATA } from "@/data/about";
import { CompactInfoCard } from "@/components/about/CompactInfoCard";

interface CardProps {
  className?: string;
}

export function CommunityCard({ className = "" }: CardProps) {
  const { community } = ABOUT_DATA.backgroundRow;

  return (
    <CompactInfoCard
      eyebrow={community.eyebrow}
      title={community.title}
      summary={community.summary}
      hoverDetail={community.hoverDetail}
      className={className}
      logoSlot={
        <div
          aria-label="Community logo placeholder"
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-dashed border-[var(--color-black)]/20 bg-[var(--color-studio-light)] font-[family-name:var(--font-condensed)] text-[9px] font-medium tracking-[0.12em] text-[var(--color-black)]/50 uppercase"
        >
          {community.logoLabel}
        </div>
      }
    />
  );
}
