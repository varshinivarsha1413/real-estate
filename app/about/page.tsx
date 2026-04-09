import Image from "next/image";

import { PageIntro } from "@/components/ui/page-intro";
import { Reveal } from "@/components/ui/reveal";

export default function AboutPage() {
  return (
    <div>
      <PageIntro
        description="We work with clients who want more than square footage. They want proportion, atmosphere, discretion, and a home that feels composed."
        eyebrow="About"
        title="A Brand Built Around Restraint, Light, and Lasting Presence"
      />

      <section className="py-6 sm:py-10">
        <div className="luxury-container grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <div className="glass-panel rounded-[2.25rem] p-8 sm:p-10">
              <p className="text-[11px] uppercase tracking-[0.45em] text-primary/85">Our Lens</p>
              <h2 className="mt-4 font-heading text-4xl tracking-[0.04em] text-foreground sm:text-5xl">
                Luxury feels strongest when it doesn&apos;t need to explain itself.
              </h2>
              <p className="mt-6 text-sm leading-8 text-muted-foreground sm:text-base">
                Aureum Estates curates residences for people who value silence, architecture, material honesty, and the emotional shape of a room. We pair that with concierge-led guidance and a process that never feels transactional.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {[
                  ["12+", "Years in luxury advisory"],
                  ["4", "Cities under active curation"],
                  ["100%", "Private viewing model"],
                ].map(([value, label]) => (
                  <div className="rounded-[1.5rem] border border-white/8 bg-white/[0.03] px-4 py-5" key={label}>
                    <p className="font-heading text-3xl text-foreground">{value}</p>
                    <p className="mt-2 text-xs leading-6 text-muted-foreground">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="glass-panel relative min-h-[420px] overflow-hidden rounded-[2.25rem]">
              <Image
                alt="Aureum Estates interior"
                className="object-cover"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                src="/images/interior2.jpg"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,6,18,0.08),rgba(5,6,18,0.85))]" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="pb-20 pt-10">
        <div className="luxury-container grid gap-6 md:grid-cols-3">
          {[
            ["Curated, never crowded", "We keep the portfolio tight so every residence has room to be understood properly."],
            ["Story-first presentation", "Every showing is paced around sequence, material, and how the space changes with light."],
            ["Private by default", "Clients are guided quietly, with service that feels polished without feeling visible."],
          ].map(([title, text], index) => (
            <Reveal delay={index * 0.08} key={title}>
              <div className="glass-panel h-full rounded-[2rem] p-7">
                <h3 className="font-heading text-3xl tracking-[0.04em] text-foreground">{title}</h3>
                <p className="mt-4 text-sm leading-7 text-muted-foreground">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
