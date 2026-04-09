"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { startTransition, useDeferredValue, useState } from "react";

import type { Property } from "@/lib/data";

import { LuxuryButton } from "../ui/luxury-button";
import { Reveal } from "../ui/reveal";
import { SectionHeading } from "../ui/section-heading";
import { LuxurySelect } from "../ui/luxury-select";
import { TiltCard } from "../ui/tilt-card";

type PropertiesShowcaseProps = {
  properties: Property[];
  variant?: "home" | "page";
};

const priceOptions = [
  { label: "All Prices", value: "all" },
  { label: "Under $15M", value: "under-15" },
  { label: "$15M - $20M", value: "15-20" },
  { label: "$20M+", value: "20-plus" },
];

function matchesPrice(property: Property, filter: string) {
  if (filter === "under-15") {
    return property.priceValue < 15;
  }

  if (filter === "15-20") {
    return property.priceValue >= 15 && property.priceValue < 20;
  }

  if (filter === "20-plus") {
    return property.priceValue >= 20;
  }

  return true;
}

export function PropertiesShowcase({ properties, variant = "home" }: PropertiesShowcaseProps) {
  const [bhk, setBhk] = useState("all");
  const [price, setPrice] = useState("all");
  const [location, setLocation] = useState("all");

  const bhkOptions = [
    { label: "All Configurations", value: "all" },
    ...[...new Set(properties.map((property) => property.bhk))]
      .sort((a, b) => a - b)
      .map((value) => ({
        label: `${value} BHK`,
        value: value.toString(),
      })),
  ];

  const locationOptions = [
    { label: "All Locations", value: "all" },
    ...[...new Set(properties.map((property) => property.location))].map((entry) => ({
      label: entry,
      value: entry,
    })),
  ];

  const filteredProperties = properties.filter((property) => {
    const bhkMatch = bhk === "all" || property.bhk.toString() === bhk;
    const locationMatch = location === "all" || property.location === location;
    return bhkMatch && locationMatch && matchesPrice(property, price);
  });

  const deferredProperties = useDeferredValue(filteredProperties);

  return (
    <section className="relative py-16 sm:py-20">
      <div className="luxury-container">
        <Reveal>
          <SectionHeading
            description={
              variant === "home"
                ? "Filter by residence type, spend, and locale without breaking the calm of the page."
                : "A refined collection of homes selected for presence, privacy, and uncompromising finish."
            }
            eyebrow={variant === "home" ? "Property Grid" : "Curated Collection"}
            title={variant === "home" ? "A Collection Worth Slowing Down For" : "Explore the Portfolio"}
          />
        </Reveal>

        <Reveal delay={0.1}>
          <div className="glass-panel rounded-[2rem] p-5 sm:p-6">
            <div className="grid gap-4 md:grid-cols-3">
              <LuxurySelect
                label="BHK"
                onValueChange={(nextValue) =>
                  startTransition(() => {
                    setBhk(nextValue);
                  })
                }
                options={bhkOptions}
                value={bhk}
              />

              <LuxurySelect
                label="Price"
                onValueChange={(nextValue) =>
                  startTransition(() => {
                    setPrice(nextValue);
                  })
                }
                options={priceOptions}
                value={price}
              />

              <LuxurySelect
                label="Location"
                onValueChange={(nextValue) =>
                  startTransition(() => {
                    setLocation(nextValue);
                  })
                }
                options={locationOptions}
                value={location}
              />
            </div>
          </div>
        </Reveal>

        <motion.div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3" layout>
          <AnimatePresence mode="popLayout">
            {deferredProperties.map((property) => (
              <motion.article
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                initial={{ opacity: 0, y: 16 }}
                key={property.slug}
                layout
                transition={{ duration: 0.45, ease: "easeOut" }}
              >
                <TiltCard className="h-full">
                  <div className="glass-panel group h-full overflow-hidden rounded-[2rem]">
                    <div className="relative h-72 overflow-hidden">
                      <Image
                        alt={property.title}
                        className="object-cover transition duration-700 group-hover:scale-110"
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                        src={property.cardImage}
                      />
                      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,5,15,0.08),rgba(4,5,15,0.8)_100%)]" />
                      <div className="absolute left-5 top-5 rounded-full border border-white/15 bg-black/25 px-3 py-2 text-[10px] uppercase tracking-[0.32em] text-white/70">
                        {property.bhk} BHK
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-[11px] uppercase tracking-[0.35em] text-primary/80">{property.location}</p>
                          <h3 className="mt-3 font-heading text-3xl tracking-[0.04em] text-foreground">{property.title}</h3>
                        </div>
                        <p className="font-heading text-2xl text-foreground">{property.price}</p>
                      </div>
                      <p className="mt-4 text-sm leading-7 text-muted-foreground">{property.summary}</p>
                      <div className="mt-6 flex items-center justify-between gap-3">
                        <p className="text-[11px] uppercase tracking-[0.28em] text-muted-foreground">{property.features.area}</p>
                        <LuxuryButton href={`/properties/${property.slug}`} size="sm" variant="glass">
                          View Details
                        </LuxuryButton>
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {deferredProperties.length === 0 ? (
          <div className="mt-10 rounded-[2rem] border border-dashed border-white/10 px-6 py-10 text-center text-sm text-muted-foreground">
            No residences match that combination yet. Try opening the filters back up.
          </div>
        ) : null}

        {variant === "home" ? (
          <div className="mt-10 flex justify-center">
            <LuxuryButton href="/properties" size="lg" variant="ghost">
              See the Full Portfolio
            </LuxuryButton>
          </div>
        ) : null}
      </div>
    </section>
  );
}
