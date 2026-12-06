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
import { getLatestReleaseSummary } from "@/lib/github";

export default async function HomePage() {
  const hasHeroScreenshot = fs.existsSync(
    path.join(process.cwd(), "public", "images", "rain-hero.jpg")
  );
  const latestRelease = await getLatestReleaseSummary();

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero hasHeroScreenshot={hasHeroScreenshot} latestRelease={latestRelease} />
        <FeatureSplits />
        <PrivacyGrid />
        <InstallSection latestRelease={latestRelease} />
        <FaqAccordion showViewAll />
        <BottomCta latestRelease={latestRelease} />
      </main>
      <Footer />
    </>
  );
}
