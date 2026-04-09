"use client";

import { useState } from "react";

import { LuxuryButton } from "./ui/luxury-button";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="glass-panel rounded-[2.25rem] p-6 sm:p-8">
      <div className="mb-6">
        <p className="text-[11px] uppercase tracking-[0.45em] text-primary/80">Schedule an Introduction</p>
        <h2 className="mt-3 font-heading text-4xl tracking-[0.04em] text-foreground">Tell us what you&apos;re looking for.</h2>
      </div>

      <form
        className="space-y-4"
        onSubmit={(event) => {
          event.preventDefault();
          setSubmitted(true);
        }}
      >
        <input
          className="w-full rounded-[1.4rem] border border-border bg-white/70 px-4 py-4 text-base text-foreground placeholder:text-muted-foreground dark:bg-black/15"
          name="name"
          placeholder="Full name"
          required
          type="text"
        />
        <input
          className="w-full rounded-[1.4rem] border border-border bg-white/70 px-4 py-4 text-base text-foreground placeholder:text-muted-foreground dark:bg-black/15"
          name="email"
          placeholder="Email address"
          required
          type="email"
        />
        <input
          className="w-full rounded-[1.4rem] border border-border bg-white/70 px-4 py-4 text-base text-foreground placeholder:text-muted-foreground dark:bg-black/15"
          name="phone"
          placeholder="Phone number"
          type="tel"
        />
        <textarea
          className="min-h-36 w-full rounded-[1.4rem] border border-border bg-white/70 px-4 py-4 text-base text-foreground placeholder:text-muted-foreground dark:bg-black/15"
          name="message"
          placeholder="Preferred city, budget, and what kind of residence you want to experience."
          required
        />
        <LuxuryButton className="w-full justify-center" type="submit">
          Request Private Call
        </LuxuryButton>
      </form>

      {submitted ? (
        <p className="mt-4 rounded-2xl border border-primary/20 bg-primary/10 px-4 py-3 text-sm text-primary">
          Your request has been captured for a private follow-up.
        </p>
      ) : null}
    </div>
  );
}
