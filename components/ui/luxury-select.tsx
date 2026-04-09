"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

type LuxurySelectOption = {
  label: string;
  value: string;
};

type LuxurySelectProps = {
  label: string;
  options: LuxurySelectOption[];
  value: string;
  onValueChange: (value: string) => void;
  className?: string;
};

export function LuxurySelect({
  label,
  options,
  value,
  onValueChange,
  className,
}: LuxurySelectProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const selectedOption =
    options.find((option) => option.value === value) ?? options[0];

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node | null;

      if (containerRef.current && target && !containerRef.current.contains(target)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown, { passive: true });
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div className={cn("relative", className)} ref={containerRef}>
      <span className="mb-2 block text-[11px] uppercase tracking-[0.35em] text-muted-foreground">
        {label}
      </span>

      <button
        aria-expanded={open}
        aria-haspopup="listbox"
        className="flex w-full items-center justify-between rounded-2xl border border-white/10 bg-[rgba(7,9,20,0.94)] px-4 py-3 text-left text-sm text-white shadow-[0_18px_45px_rgba(6,8,20,0.35)] transition hover:border-primary/40"
        data-cursor="interactive"
        onClick={() => setOpen((current) => !current)}
        type="button"
      >
        <span>{selectedOption?.label}</span>
        <ChevronDown
          className={cn(
            "h-4 w-4 text-primary transition duration-300",
            open && "rotate-180",
          )}
        />
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className="absolute left-0 right-0 top-[calc(100%+0.75rem)] z-40 overflow-hidden rounded-[1.6rem] border border-white/10 bg-[rgba(7,9,20,0.98)] p-2 shadow-[0_24px_60px_rgba(4,6,18,0.5)] backdrop-blur-2xl"
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
          >
            <div className="max-h-72 overflow-y-auto pr-1" role="listbox">
              {options.map((option) => {
                const active = option.value === value;

                return (
                  <button
                    className={cn(
                      "flex w-full items-center justify-between rounded-[1.1rem] px-4 py-3 text-sm text-white/78 transition",
                      active
                        ? "bg-white/8 text-white"
                        : "hover:bg-white/6 hover:text-white",
                    )}
                    data-cursor="interactive"
                    key={option.value}
                    onClick={() => {
                      setOpen(false);
                      onValueChange(option.value);
                    }}
                    role="option"
                    type="button"
                  >
                    <span>{option.label}</span>
                    <Check
                      className={cn(
                        "h-4 w-4 text-primary transition",
                        active ? "opacity-100" : "opacity-0",
                      )}
                    />
                  </button>
                );
              })}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
