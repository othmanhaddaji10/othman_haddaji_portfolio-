import { AchievementsCard } from "@/components/about/AchievementsCard";
import { CollaborationCard } from "@/components/about/CollaborationCard";
import { CommunityCard } from "@/components/about/CommunityCard";
import { CraftCard } from "@/components/about/CraftCard";
import { EducationCard } from "@/components/about/EducationCard";
import { LocationCard } from "@/components/about/LocationCard";
import { MindsetCard } from "@/components/about/MindsetCard";

/**
 * Compact 3-Row Asymmetric Bento Grid:
 * - Row 1: Community, Education, Achievements
 * - Row 2: Craft (left) + Collaboration & Location stacked (right)
 * - Row 3: Mindset (wide 4-photo gallery)
 */
export function BentoGrid() {
  return (
    <div className="flex flex-col gap-3.5 lg:gap-4">
      {/* Row 1 — Personal background */}
      <div className="grid grid-cols-1 gap-3.5 md:grid-cols-3 lg:gap-4">
        <CommunityCard />
        <EducationCard />
        <AchievementsCard />
      </div>

      {/* Row 2 — Professional identity */}
      <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-12 lg:gap-4">
        <CraftCard className="lg:col-span-7" />

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1 lg:gap-4">
          <CollaborationCard />
          <LocationCard />
        </div>
      </div>

      {/* Row 3 — Mindset */}
      <MindsetCard />
    </div>
  );
}
