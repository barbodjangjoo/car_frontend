import { useLandingMotion } from "./hooks/useLandingMotion";
import { MarketingHeader } from "../../layouts/marketing/MarketingHeader";
import { HeroSection } from "./components/HeroSection";
import { BrandStrip } from "./components/BrandStrip";
import { ExperienceSection } from "./components/ExperienceSection";
import { VehicleSpotlight } from "./components/VehicleSpotlight";
import { GaragePreviewSection } from "./components/GaragePreviewSection";
import { InstallBanner } from "./components/InstallBanner";
import { MarketingFooter } from "../../layouts/marketing/MarketingFooter";

export function HomePage() {
  const ref = useLandingMotion();
  return (
    <div ref={ref} className="home">
      <MarketingHeader />
      <HeroSection />
      <BrandStrip />
      <ExperienceSection />
      <VehicleSpotlight />
      <GaragePreviewSection />
      <InstallBanner />
      <MarketingFooter />
    </div>
  );
}
