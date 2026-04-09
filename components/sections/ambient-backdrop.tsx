"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";

import { ambientLayers } from "@/lib/data";

export function AmbientBackdrop() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % ambientLayers.length);
    }, 5000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {ambientLayers.map((image, index) => (
        <motion.div
          animate={{ opacity: activeIndex === index ? 0.14 : 0 }}
          className="absolute inset-0"
          key={image}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        >
          <Image alt="" className="object-cover" fill sizes="100vw" src={image} />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,247,231,0.54),rgba(236,228,209,0.78))] dark:bg-[linear-gradient(180deg,rgba(4,6,18,0.92),rgba(5,7,18,0.98))]" />
        </motion.div>
      ))}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,214,138,0.18),transparent_26%),radial-gradient(circle_at_18%_18%,rgba(255,249,234,0.32),transparent_34%),linear-gradient(180deg,transparent,rgba(238,231,213,0.7)_58%,rgba(238,231,213,0.88))] dark:bg-[radial-gradient(circle_at_top,rgba(114,84,180,0.16),transparent_28%),linear-gradient(180deg,transparent,rgba(5,7,18,0.9)_50%,rgba(5,7,18,1))]" />
    </div>
  );
}
