import { AmenitiesSection } from "@/components/sections/amenities-section";
import { AmbientBackdrop } from "@/components/sections/ambient-backdrop";
import { ExperienceSection } from "@/components/sections/experience-section";
import { FeaturedProperties } from "@/components/sections/featured-properties";
import { HeroSection } from "@/components/sections/hero-section";
import { PrivateTourCTA } from "@/components/sections/private-tour-cta";
import { PropertiesShowcase } from "@/components/sections/properties-showcase";
import { properties } from "@/lib/data";

export default function HomePage() {
  return (
    <div className="relative isolate">
      <AmbientBackdrop />
      <HeroSection />
      <FeaturedProperties />
      <ExperienceSection />
      <PropertiesShowcase properties={properties} />
      <AmenitiesSection />
      <PrivateTourCTA />
    </div>
  );
}
