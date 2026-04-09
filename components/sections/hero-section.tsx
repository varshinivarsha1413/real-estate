"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";

import { LuxuryButton } from "@/components/ui/luxury-button";

const heroLayers = ["/images/entrance.jpg", "/images/buildings.jpg"];

const particles = Array.from({ length: 18 }, (_, index) => ({
  id: index,
  left: `${(index * 11) % 100}%`,
  top: `${(index * 17) % 100}%`,
  delay: index * 0.3,
  duration: 4 + (index % 5),
}));

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % heroLayers.length);
    }, 6500);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <section className="relative flex min-h-screen items-end overflow-hidden px-0 pb-14 pt-28 sm:items-center sm:pb-20">
      <div className="absolute inset-0">
        {heroLayers.map((image, index) => (
          <motion.div
            animate={{
              opacity: activeIndex === index ? 1 : 0,
              scale: activeIndex === index ? 1.08 : 1.02,
            }}
            className="absolute inset-0"
            key={image}
            transition={{ duration: 2.4, ease: "easeInOut" }}
          >
            <Image
              alt=""
              className="object-cover"
              fill
              priority={index === 0}
              sizes="100vw"
              src={image}
            />
          </motion.div>
        ))}

        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,250,241,0.12),rgba(241,230,205,0.42)_52%,rgba(233,223,203,0.82)_100%)] dark:bg-[linear-gradient(180deg,rgba(0,0,0,0.16),rgba(2,3,10,0.65)_52%,rgba(4,5,14,0.95)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(255,216,137,0.22),transparent_24%),radial-gradient(circle_at_14%_18%,rgba(255,248,229,0.45),transparent_32%)] dark:bg-[radial-gradient(circle_at_50%_18%,rgba(255,216,137,0.12),transparent_22%),radial-gradient(circle_at_15%_20%,rgba(113,81,175,0.18),transparent_30%)]" />
      </div>

      <div className="absolute inset-0 overflow-hidden">
        {particles.map((particle) => (
          <motion.span
            animate={{ opacity: [0, 0.8, 0], y: [0, -18, -40] }}
            className="absolute h-1.5 w-1.5 rounded-full bg-slate-950/25 blur-[1px] dark:bg-white/70"
            initial={{ opacity: 0 }}
            key={particle.id}
            style={{ left: particle.left, top: particle.top }}
            transition={{
              delay: particle.delay,
              duration: particle.duration,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          />
        ))}
        <motion.div
          animate={{ opacity: [0.12, 0.28, 0.12], x: ["-4%", "6%", "-4%"] }}
          className="absolute left-[-15%] top-[18%] h-[1px] w-[50%] rotate-[-18deg] bg-gradient-to-r from-transparent via-slate-950/20 to-transparent blur-[2px] dark:via-white/50"
          transition={{ duration: 9, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        />
        <motion.div
          animate={{ opacity: [0.08, 0.2, 0.08], x: ["4%", "-8%", "4%"] }}
          className="absolute right-[-10%] top-[30%] h-[1px] w-[48%] rotate-[16deg] bg-gradient-to-r from-transparent via-primary/70 to-transparent blur-[3px]"
          transition={{ duration: 11, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        />
      </div>

      <div className="luxury-container relative">
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl"
          initial={{ opacity: 0, y: 30 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="mb-5 text-[11px] uppercase tracking-[0.45em] text-primary/80">Ultra Luxury Residences</p>
          <h1 className="font-heading text-5xl leading-[0.95] tracking-[0.05em] text-slate-950 dark:text-white dark:[text-shadow:0_0_24px_rgba(255,255,255,0.16)] sm:text-7xl lg:text-[7.5rem]">
            Step Into Something Rare
          </h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-slate-900/78 dark:text-white/72 sm:text-lg">
            Not just a home. A presence. A space that reflects who you&apos;re becoming.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <LuxuryButton href="/properties" size="lg" variant="gold">
              Explore Residences
            </LuxuryButton>
            <LuxuryButton href="/about" size="lg" variant="glass">
              Discover the Brand
            </LuxuryButton>
          </div>

          <div className="mt-12 grid max-w-2xl grid-cols-2 gap-4 sm:grid-cols-3">
            {[
              ["04", "Signature residences"],
              ["24/7", "Private concierge"],
              ["Global", "Investment reach"],
            ].map(([value, label]) => (
              <div className="glass-panel rounded-3xl px-5 py-4" key={label}>
                <p className="font-heading text-3xl text-slate-950 dark:text-white/95">{value}</p>
                <p className="mt-2 text-[11px] uppercase tracking-[0.28em] text-slate-800/60 dark:text-white/55">{label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
