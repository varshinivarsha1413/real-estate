import Image from "next/image";
import Link from "next/link";

import { properties } from "@/lib/data";

import { Reveal } from "../ui/reveal";
import { SectionHeading } from "../ui/section-heading";
import { TiltCard } from "../ui/tilt-card";

export function FeaturedProperties() {
  return (
    <section className="relative py-16 sm:py-20">
      <div className="luxury-container">
        <Reveal>
          <SectionHeading
            action={
              <Link
                className="text-xs uppercase tracking-[0.32em] text-primary transition hover:text-white"
                data-cursor="interactive"
                href="/properties"
              >
                View Full Collection
              </Link>
            }
            description="A tightly curated collection of residences with cinematic arrival, layered interiors, and precise privacy."
            eyebrow="Featured Properties"
            title="Residences That Hold Their Own Presence"
          />
        </Reveal>

        <div className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4">
          {properties.map((property, index) => (
            <Reveal
              className="min-w-[84vw] snap-center sm:min-w-[520px] lg:min-w-[620px]"
              delay={index * 0.08}
              key={property.slug}
            >
              <TiltCard>
                <Link
                  className="group glass-panel relative block overflow-hidden rounded-[2rem]"
                  data-cursor="interactive"
                  href={`/properties/${property.slug}`}
                >
                  <div className="relative h-[440px] overflow-hidden">
                    <Image
                      alt={property.title}
                      className="object-cover transition duration-700 group-hover:scale-110"
                      fill
                      sizes="(max-width: 1024px) 84vw, 620px"
                      src={property.cardImage}
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,6,18,0.08),rgba(5,6,18,0.72)_60%,rgba(5,6,18,0.94)_100%)]" />
                    <div className="absolute inset-x-0 bottom-0 p-7">
                      <div className="mb-4 flex items-center justify-between gap-4">
                        <span className="rounded-full border border-white/15 bg-black/20 px-4 py-2 text-[10px] uppercase tracking-[0.32em] text-white/70">
                          {property.bhk} BHK
                        </span>
                        <span className="font-heading text-3xl text-white/95">{property.price}</span>
                      </div>
                      <h3 className="font-heading text-3xl tracking-[0.05em] text-white/95">{property.title}</h3>
                      <p className="mt-2 text-sm uppercase tracking-[0.28em] text-primary/85">{property.location}</p>
                      <p className="mt-4 max-w-xl text-sm leading-7 text-white/65">{property.summary}</p>
                    </div>
                  </div>
                </Link>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
