"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

import { cn } from "@/lib/utils";

type PropertyGalleryCarouselProps = {
  images: string[];
  title: string;
};

export function PropertyGalleryCarousel({ images, title }: PropertyGalleryCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const changeSlide = (direction: number) => {
    setActiveIndex((current) => (current + direction + images.length) % images.length);
  };

  return (
    <div className="glass-panel overflow-hidden rounded-[2.25rem] p-4 sm:p-5">
      <div className="relative h-[340px] overflow-hidden rounded-[1.75rem] sm:h-[480px]">
        <AnimatePresence mode="wait">
          <motion.div
            animate={{ opacity: 1 }}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            key={images[activeIndex]}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <Image
              alt={`${title} gallery image ${activeIndex + 1}`}
              className="object-cover"
              fill
              sizes="(max-width: 768px) 100vw, 70vw"
              src={images[activeIndex]}
            />
          </motion.div>
        </AnimatePresence>

        <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent,rgba(5,6,18,0.42))]" />

        <div className="absolute inset-x-4 bottom-4 flex items-center justify-between">
          <div className="flex gap-2">
            <button
              aria-label="Previous gallery image"
              className="glass-panel flex h-11 w-11 items-center justify-center rounded-full"
              data-cursor="interactive"
              onClick={() => changeSlide(-1)}
              type="button"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              aria-label="Next gallery image"
              className="glass-panel flex h-11 w-11 items-center justify-center rounded-full"
              data-cursor="interactive"
              onClick={() => changeSlide(1)}
              type="button"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
          <div className="rounded-full border border-white/15 bg-black/25 px-4 py-2 text-[10px] uppercase tracking-[0.32em] text-white/72">
            {activeIndex + 1} / {images.length}
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-4 gap-3">
        {images.map((image, index) => (
          <button
            className={cn(
              "relative h-20 overflow-hidden rounded-2xl border border-white/10 transition",
              activeIndex === index ? "border-primary shadow-[0_0_0_1px_rgba(212,174,95,0.42)]" : "opacity-70 hover:opacity-100",
            )}
            data-cursor="interactive"
            key={image}
            onClick={() => setActiveIndex(index)}
            type="button"
          >
            <Image alt="" className="object-cover" fill sizes="25vw" src={image} />
          </button>
        ))}
      </div>
    </div>
  );
}
