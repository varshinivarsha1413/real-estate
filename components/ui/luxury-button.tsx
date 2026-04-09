import Link, { type LinkProps } from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";

type SharedProps = {
  children: ReactNode;
  className?: string;
  size?: "sm" | "md" | "lg";
  variant?: "gold" | "glass" | "ghost";
};

type ButtonProps = SharedProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: never;
  };

type AnchorProps = SharedProps &
  Omit<LinkProps, "href"> & {
    href: string;
  };

const sizeClasses = {
  sm: "px-4 py-2.5 text-[11px]",
  md: "px-6 py-3.5 text-xs",
  lg: "px-7 py-4 text-xs sm:px-8 sm:py-4",
};

const variantClasses = {
  gold: "bg-gold-gradient text-slate-950 shadow-gold hover:scale-[1.02]",
  glass:
    "glass-panel text-foreground hover:border-primary/40 hover:bg-white/10 hover:text-primary",
  ghost: "border border-white/10 bg-transparent text-foreground hover:border-primary/40 hover:text-primary",
};

const baseClassName =
  "button-ripple inline-flex items-center justify-center rounded-full font-semibold uppercase tracking-[0.3em] transition duration-500";

export function LuxuryButton(props: ButtonProps | AnchorProps) {
  const className = cn(
    baseClassName,
    sizeClasses[props.size ?? "md"],
    variantClasses[props.variant ?? "gold"],
    props.className,
  );

  if ("href" in props && props.href) {
    const anchorProps = props as AnchorProps;
    const { children, href, size, variant, className: _, ...rest } = anchorProps;

    return (
      <Link className={className} data-cursor="interactive" href={href} {...rest}>
        {children}
      </Link>
    );
  }

  const buttonProps = props as ButtonProps;
  const { children, size, variant, className: _, type, ...rest } = buttonProps;

  return (
    <button className={className} data-cursor="interactive" type={type ?? "button"} {...rest}>
      {children}
    </button>
  );
}
