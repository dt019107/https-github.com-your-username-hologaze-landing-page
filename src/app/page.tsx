import { CreatorSection } from "@/components/CreatorSection";
import { FaqSection } from "@/components/FaqSection";
import { FeaturesSection } from "@/components/FeaturesSection";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
import { TopGamesSection } from "@/components/TopGamesSection";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0E0617] text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-[4px] focus:bg-[#3DDEED] focus:px-4 focus:py-2 focus:font-semibold focus:text-[#182627]"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        <HeroSection />
        <FeaturesSection />
        <CreatorSection />
        <TopGamesSection />
        <FaqSection />
      </main>

      <Footer />
    </div>
  );
}
