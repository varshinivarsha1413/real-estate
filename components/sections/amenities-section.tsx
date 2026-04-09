import Image from "next/image";

import { amenities } from "@/lib/data";

import { Reveal } from "../ui/reveal";
import { SectionHeading } from "../ui/section-heading";
import { TiltCard } from "../ui/tilt-card";

export function AmenitiesSection() {
  return (
    <section className="relative py-16 sm:py-20">
      <div className="luxury-container">
        <Reveal>
          <SectionHeading
            description="Amenities shaped to feel more like a private members' world than a residential checklist."
            eyebrow="Amenities"
            title="Service, Leisure, and Wellness in Quiet Balance"
          />
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {amenities.map((amenity, index) => (
            <Reveal delay={index * 0.08} key={amenity.title}>
              <TiltCard className="h-full">
                <div className="group glass-panel h-full overflow-hidden rounded-[2rem]">
                  <div className="relative h-72 overflow-hidden">
                    <Image
                      alt={amenity.title}
                      className="object-cover transition duration-700 group-hover:scale-110"
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
                      src={amenity.image}
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent,rgba(4,5,15,0.78))]" />
                    <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100">
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,216,137,0.14),transparent_30%)]" />
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-heading text-2xl tracking-[0.04em] text-foreground">{amenity.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-muted-foreground">{amenity.text}</p>
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
