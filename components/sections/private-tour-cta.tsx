import { LuxuryButton } from "../ui/luxury-button";
import { Reveal } from "../ui/reveal";

export function PrivateTourCTA() {
  return (
    <section className="relative pb-20 pt-12 sm:pb-24">
      <div className="luxury-container">
        <Reveal>
          <div className="glass-panel relative overflow-hidden rounded-[2.5rem] px-6 py-10 sm:px-10 sm:py-12 lg:px-14">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,215,132,0.16),transparent_26%),radial-gradient(circle_at_bottom_left,rgba(112,82,176,0.18),transparent_30%)]" />
            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-[11px] uppercase tracking-[0.45em] text-primary/85">Private Access</p>
                <h2 className="mt-4 font-heading text-4xl tracking-[0.04em] text-foreground sm:text-5xl">
                  Reserve a private tour tailored around pace, preference, and discretion.
                </h2>
                <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
                  Viewings are curated one-to-one, with time and sequence designed to let each residence settle in properly.
                </p>
              </div>
              <LuxuryButton href="/contact" size="lg" variant="gold">
                Book a Private Tour
              </LuxuryButton>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
