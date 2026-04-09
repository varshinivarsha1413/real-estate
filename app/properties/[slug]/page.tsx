import Image from "next/image";
import { notFound } from "next/navigation";

import { PropertyGalleryCarousel } from "@/components/property-gallery-carousel";
import { LuxuryButton } from "@/components/ui/luxury-button";
import { Reveal } from "@/components/ui/reveal";
import { getPropertyBySlug, properties } from "@/lib/data";

type PropertyDetailsPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return properties.map((property) => ({
    slug: property.slug,
  }));
}

export default async function PropertyDetailsPage({ params }: PropertyDetailsPageProps) {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);

  if (!property) {
    notFound();
  }

  return (
    <div className="pb-24">
      <section className="relative overflow-hidden px-0 pb-10 pt-28 sm:pb-14 sm:pt-32">
        <div className="absolute inset-0">
          <Image alt={property.title} className="object-cover" fill priority sizes="100vw" src={property.heroImage} />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,250,241,0.12),rgba(242,232,209,0.46)_58%,rgba(232,222,202,0.84))] dark:bg-[linear-gradient(180deg,rgba(4,5,15,0.12),rgba(4,5,15,0.72)_58%,rgba(4,5,15,0.96))]" />
        </div>

        <div className="luxury-container relative">
          <div className="max-w-4xl">
            <p className="text-[11px] uppercase tracking-[0.45em] text-primary/80">{property.location}</p>
            <h1 className="mt-4 font-heading text-5xl leading-[0.98] tracking-[0.04em] text-slate-950 dark:text-white sm:text-6xl lg:text-7xl">
              {property.title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-900/76 dark:text-white/72">{property.summary}</p>
          </div>
        </div>
      </section>

      <section className="pb-6">
        <div className="luxury-container grid gap-6 xl:grid-cols-[1.1fr_0.55fr]">
          <Reveal>
            <div className="glass-panel rounded-[2.25rem] p-7 sm:p-8">
              <div className="flex flex-col gap-5 border-b border-white/8 pb-6 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.35em] text-muted-foreground">Starting from</p>
                  <p className="mt-3 font-heading text-5xl text-foreground">{property.price}</p>
                </div>
                <div className="rounded-[1.4rem] border border-primary/15 bg-primary/10 px-5 py-4 text-sm text-primary">
                  Crafted for those who move differently. Every corner reflects light, space, and quiet luxury.
                </div>
              </div>

              <p className="mt-6 text-sm leading-8 text-muted-foreground sm:text-base">
                Crafted for those who move differently. Every corner reflects light, space, and quiet luxury.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {[
                  ["Bedrooms", property.features.bedrooms.toString()],
                  ["Bathrooms", property.features.bathrooms.toString()],
                  ["Parking", property.features.parking.toString()],
                  ["Area", property.features.area],
                ].map(([label, value]) => (
                  <div className="rounded-[1.5rem] border border-white/8 bg-white/[0.03] px-4 py-5" key={label}>
                    <p className="text-[11px] uppercase tracking-[0.32em] text-muted-foreground">{label}</p>
                    <p className="mt-3 font-heading text-3xl text-foreground">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <aside className="glass-panel rounded-[2.25rem] p-7 sm:sticky sm:top-28 sm:self-start">
              <p className="text-[11px] uppercase tracking-[0.45em] text-primary/80">Private Access</p>
              <h2 className="mt-4 font-heading text-3xl tracking-[0.04em] text-foreground">Schedule a discreet viewing.</h2>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">
                Our advisors coordinate private visits, portfolio walkthroughs, and investment conversations around your pace.
              </p>
              <LuxuryButton className="mt-8 w-full justify-center" href="/contact" size="lg">
                Schedule Private Visit
              </LuxuryButton>
            </aside>
          </Reveal>
        </div>
      </section>

      <section className="py-6">
        <div className="luxury-container">
          <Reveal>
            <PropertyGalleryCarousel images={property.gallery} title={property.title} />
          </Reveal>
        </div>
      </section>

      <section className="py-8 sm:py-10">
        <div className="luxury-container">
          <Reveal>
            <div className="glass-panel rounded-[2.25rem] p-7 sm:p-8">
              <p className="text-[11px] uppercase tracking-[0.45em] text-primary/80">Amenities</p>
              <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                {property.amenities.map((amenity, index) => (
                  <div className="rounded-[1.5rem] border border-white/8 bg-white/[0.03] px-4 py-5" key={amenity}>
                    <p className="text-[11px] uppercase tracking-[0.32em] text-muted-foreground">0{index + 1}</p>
                    <p className="mt-3 text-sm leading-7 text-foreground">{amenity}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="fixed inset-x-4 bottom-4 z-40 sm:hidden">
        <LuxuryButton className="w-full justify-center" href="/contact" size="lg">
          Schedule Private Visit
        </LuxuryButton>
      </div>
    </div>
  );
}
