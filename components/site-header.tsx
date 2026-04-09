"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { navLinks } from "@/lib/data";
import { cn } from "@/lib/utils";

import { ThemeToggle } from "./theme-toggle";
import { LuxuryButton } from "./ui/luxury-button";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4">
      <div className="luxury-container">
        <div className="glass-panel flex items-center justify-between rounded-full px-4 py-3 sm:px-6">
          <Link className="group flex items-center gap-3" data-cursor="interactive" href="/">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-primary/30 bg-white/5 text-[10px] font-semibold uppercase tracking-[0.28em] text-primary">
              AE
            </span>
            <div>
              <p className="font-heading text-lg tracking-[0.22em] text-foreground">Aureum Estates</p>
              <p className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground">
                Rare Residences
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                className={cn(
                  "text-xs uppercase tracking-[0.32em] text-muted-foreground transition hover:text-primary",
                  pathname === link.href && "text-primary",
                )}
                data-cursor="interactive"
                href={link.href}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <ThemeToggle />
            <LuxuryButton href="/contact" size="sm" variant="glass">
              Private Tour
            </LuxuryButton>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle />
            <button
              aria-label={open ? "Close menu" : "Open menu"}
              className="glass-panel flex h-11 w-11 items-center justify-center rounded-full"
              data-cursor="interactive"
              onClick={() => setOpen((current) => !current)}
              type="button"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            className="luxury-container pt-3 lg:hidden"
            exit={{ opacity: 0, y: -16 }}
            initial={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
          >
            <div className="glass-panel rounded-[2rem] p-6">
              <div className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    className={cn(
                      "rounded-2xl border border-white/5 px-4 py-3 text-xs uppercase tracking-[0.32em] text-muted-foreground transition hover:border-primary/20 hover:text-primary",
                      pathname === link.href && "border-primary/25 text-primary",
                    )}
                    data-cursor="interactive"
                    href={link.href}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
              <LuxuryButton className="mt-5 w-full" href="/contact" variant="gold">
                Book a Viewing
              </LuxuryButton>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
