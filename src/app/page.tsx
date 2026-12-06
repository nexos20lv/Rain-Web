import fs from "node:fs";
import path from "node:path";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { FeatureSplits } from "@/components/FeatureSplits";
import { PrivacyGrid } from "@/components/PrivacyGrid";
import { InstallSection } from "@/components/InstallSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { BottomCta } from "@/components/BottomCta";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  const hasHeroScreenshot = fs.existsSync(
    path.join(process.cwd(), "public", "images", "rain-hero.jpg")
  );

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero hasHeroScreenshot={hasHeroScreenshot} />
        <FeatureSplits />
        <PrivacyGrid />
        <InstallSection />
        <FaqAccordion showViewAll />
        <BottomCta />
      </main>
      <Footer />
    </>
  );
}
