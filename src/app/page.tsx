import { AboutSection } from "@/components/sections/AboutSection";
import { HeroSection } from "@/components/sections/HeroSection";

export default function Home() {
  return (
    <main className="w-full bg-[var(--color-studio-light)]">
      <HeroSection />
      <AboutSection />
    </main>
  );
}
