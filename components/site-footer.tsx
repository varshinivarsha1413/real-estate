import Link from "next/link";

import { navLinks } from "@/lib/data";

export function SiteFooter() {
  return (
    <footer className="relative border-t border-white/8 py-8">
      <div className="luxury-container flex flex-col gap-8 rounded-[2rem] border border-white/8 bg-white/[0.03] px-6 py-8 backdrop-blur-xl sm:px-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-md">
          <p className="font-heading text-2xl tracking-[0.18em] text-foreground">Aureum Estates</p>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            Crafted for a quieter kind of status. Homes that feel collected, cinematic, and deeply private.
          </p>
        </div>
        <div className="flex flex-wrap gap-4 lg:justify-end">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              className="text-xs uppercase tracking-[0.32em] text-muted-foreground transition hover:text-primary"
              data-cursor="interactive"
              href={link.href}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
