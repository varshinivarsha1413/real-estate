import { PropertiesShowcase } from "@/components/sections/properties-showcase";
import { LuxuryButton } from "@/components/ui/luxury-button";
import { PageIntro } from "@/components/ui/page-intro";
import { properties } from "@/lib/data";

export default function PropertiesPage() {
  return (
    <div>
      <PageIntro
        description="A collection of ultra-luxury homes selected for material depth, quiet confidence, and a rare sense of arrival."
        eyebrow="Properties"
        title="Residences With a Stronger Presence Than Noise"
      >
        <LuxuryButton href="/contact" variant="glass">
          Schedule a Consultation
        </LuxuryButton>
      </PageIntro>
      <PropertiesShowcase properties={properties} variant="page" />
    </div>
  );
}
