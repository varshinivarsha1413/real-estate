"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

import { experiencePoints } from "@/lib/data";

import { Reveal } from "../ui/reveal";

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section className="relative py-16 sm:py-24" ref={sectionRef}>
      <div className="luxury-container">
        <Reveal>
          <div className="glass-panel relative overflow-hidden rounded-[2.5rem]">
            <motion.div className="absolute inset-0" style={{ y }}>
              <Image
                alt="Luxury experience"
                className="object-cover"
                fill
                sizes="100vw"
                src="/images/buildings.jpg"
              />
            </motion.div>
            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,249,239,0.18),rgba(240,229,208,0.56)_55%,rgba(232,222,201,0.82)_100%)] dark:bg-[linear-gradient(135deg,rgba(6,8,20,0.42),rgba(6,8,20,0.82)_55%,rgba(6,8,20,0.95)_100%)]" />
            <div className="relative px-6 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
              <p className="text-[11px] uppercase tracking-[0.45em] text-primary/85">A Curated Experience</p>
              <h2 className="mt-5 max-w-2xl font-heading text-4xl leading-tight tracking-[0.04em] text-slate-950 dark:text-white sm:text-5xl lg:text-6xl">
                Experience Elevated Living
              </h2>
              <p className="mt-5 max-w-2xl text-sm leading-8 text-slate-900/75 dark:text-white/70 sm:text-base">
                Every touchpoint is composed to feel effortless: arrival, service, silence, and the quality of light that stays with you.
              </p>

              <div className="mt-10 grid gap-4 md:grid-cols-3">
                {experiencePoints.map((point) => (
                  <div className="rounded-[1.75rem] border border-slate-900/8 bg-white/42 px-5 py-5 backdrop-blur-lg dark:border-white/10 dark:bg-white/[0.06]" key={point}>
                    <p className="text-sm leading-7 text-slate-900/78 dark:text-white/76">{point}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
