import { ContactForm } from "@/components/contact-form";
import { PageIntro } from "@/components/ui/page-intro";
import { Reveal } from "@/components/ui/reveal";

export default function ContactPage() {
  return (
    <div>
      <PageIntro
        description="Tell us what you’re looking for and we’ll shape a discreet introduction around location, pace, and intent."
        eyebrow="Contact"
        title="Begin the Conversation Privately"
      />

      <section className="pb-20 pt-6">
        <div className="luxury-container grid gap-6 lg:grid-cols-[0.92fr_1.08fr]">
          <Reveal>
            <ContactForm />
          </Reveal>

          <Reveal delay={0.08}>
            <div className="glass-panel overflow-hidden rounded-[2.25rem] p-4 sm:p-5">
              <div className="mb-4 px-2">
                <p className="text-[11px] uppercase tracking-[0.45em] text-primary/80">Visit Us</p>
                <h2 className="mt-3 font-heading text-4xl tracking-[0.04em] text-foreground">Private office, central district.</h2>
                <p className="mt-3 max-w-xl text-sm leading-7 text-muted-foreground">
                  By appointment only. Meetings and guided viewings are coordinated one-to-one for privacy and comfort.
                </p>
              </div>
              <div className="overflow-hidden rounded-[1.75rem]">
                <iframe
                  className="h-[520px] w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  src="https://www.google.com/maps?q=Bandra%20West%20Mumbai&z=14&output=embed"
                  title="Aureum Estates office map"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
