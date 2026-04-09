"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const mediaQuery = window.matchMedia("(pointer: fine)");
    const updateMode = () => setEnabled(mediaQuery.matches);

    updateMode();
    mediaQuery.addEventListener("change", updateMode);

    const handleMove = (event: MouseEvent) => {
      setPosition({ x: event.clientX, y: event.clientY });
    };

    const handleHover = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      setHovered(Boolean(target?.closest("a, button, [data-cursor='interactive']")));
    };

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseover", handleHover);

    return () => {
      mediaQuery.removeEventListener("change", updateMode);
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseover", handleHover);
    };
  }, []);

  if (!enabled) {
    return null;
  }

  return (
    <>
      <motion.div
        animate={{
          x: position.x - 28,
          y: position.y - 28,
          scale: hovered ? 1.35 : 1,
          opacity: hovered ? 0.95 : 0.7,
        }}
        className="pointer-events-none fixed left-0 top-0 z-[90] h-14 w-14 rounded-full bg-[radial-gradient(circle,rgba(255,214,138,0.34),rgba(109,75,173,0.22),transparent_72%)] blur-md"
        transition={{ type: "spring", stiffness: 260, damping: 28, mass: 0.3 }}
      />
      <motion.div
        animate={{
          x: position.x - 4,
          y: position.y - 4,
          scale: hovered ? 1.8 : 1,
        }}
        className="pointer-events-none fixed left-0 top-0 z-[91] h-2 w-2 rounded-full bg-primary shadow-[0_0_20px_rgba(220,185,107,0.85)]"
        transition={{ type: "spring", stiffness: 420, damping: 32, mass: 0.2 }}
      />
    </>
  );
}
