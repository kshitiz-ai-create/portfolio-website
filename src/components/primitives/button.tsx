"use client";

import { cva, type VariantProps } from "class-variance-authority";
import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-300 focus-visible:outline-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-foreground text-background hover:bg-white/90 shadow-[0_8px_40px_-12px_rgba(110,231,255,0.5)]",
        accent:
          "bg-accent text-background hover:bg-accent-soft shadow-[0_8px_40px_-12px_rgba(110,231,255,0.6)]",
        secondary:
          "border border-border-strong bg-card/40 text-foreground hover:border-accent/50 hover:bg-card",
        ghost: "text-muted hover:text-foreground",
        outline:
          "border border-accent/40 text-accent hover:bg-accent/10",
      },
      size: {
        sm: "px-4 py-2 text-xs",
        md: "px-5 py-2.5 text-sm",
        lg: "px-6 py-3.5 text-sm",
      },
    },
    defaultVariants: { variant: "primary", size: "lg" },
  }
);

export interface ButtonProps
  extends VariantProps<typeof buttonVariants> {
  href: string;
  children: ReactNode;
  className?: string;
  external?: boolean;
}

export function Button({
  href,
  children,
  variant,
  size,
  className,
  external,
}: ButtonProps) {
  const cls = cn(buttonVariants({ variant, size }), className);
  const motionProps = {
    whileHover: { y: -1 },
    whileTap: { scale: 0.98 },
    transition: { duration: 0.2 },
  };

  if (external) {
    return (
      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={cls}
        {...motionProps}
      >
        {children}
      </motion.a>
    );
  }
  return (
    <motion.div {...motionProps}>
      <Link href={href} className={cls}>
        {children}
      </Link>
    </motion.div>
  );
}
