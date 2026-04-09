"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import type { MouseEvent, ReactNode } from "react";

import { cn } from "@/lib/utils";

type TiltCardProps = {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
};

export function TiltCard({ children, className, innerClassName }: TiltCardProps) {
  const rotateX = useSpring(useMotionValue(0), { stiffness: 180, damping: 18 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 180, damping: 18 });

  const handleMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const offsetX = event.clientX - rect.left;
    const offsetY = event.clientY - rect.top;
    const percentX = offsetX / width - 0.5;
    const percentY = offsetY / height - 0.5;

    rotateX.set(percentY * -10);
    rotateY.set(percentX * 12);
  };

  const resetTilt = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      className={cn("transform-gpu", className)}
      onMouseLeave={resetTilt}
      onMouseMove={handleMove}
      style={{ perspective: 1200 }}
      whileHover={{ y: -8 }}
    >
      <motion.div
        className={cn("h-full w-full transform-gpu", innerClassName)}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
