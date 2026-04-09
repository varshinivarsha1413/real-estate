import Image from "next/image";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type PageIntroProps = {
  eyebrow: string;
  title: string;
  description: string;
  image?: string;
  children?: ReactNode;
  className?: string;
};

export function PageIntro({
  eyebrow,
  title,
  description,
  image = "/images/gradient.jpg",
  children,
  className,
}: PageIntroProps) {
  return (
    <section className={cn("relative overflow-hidden px-0 pb-12 pt-28 sm:pb-16 sm:pt-32", className)}>
      <div className="absolute inset-0">
        <Image alt="" className="object-cover opacity-45 dark:opacity-35" fill priority sizes="100vw" src={image} />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,249,238,0.18),rgba(239,229,209,0.76))] dark:bg-[linear-gradient(180deg,rgba(5,6,18,0.2),rgba(5,6,18,0.9))]" />
      </div>
      <div className="luxury-container relative">
        <div className="glass-panel max-w-4xl rounded-[2rem] p-8 sm:p-10 lg:p-14">
          <p className="text-[11px] uppercase tracking-[0.45em] text-primary/80">{eyebrow}</p>
          <h1 className="mt-4 max-w-3xl font-heading text-5xl leading-[1.02] tracking-[0.04em] text-balance sm:text-6xl lg:text-7xl">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
            {description}
          </p>
          {children ? <div className="mt-8">{children}</div> : null}
        </div>
      </div>
    </section>
  );
}
