import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap transition-[background-color,border-color,color,translate] duration-200 hover:-translate-y-px active:translate-y-0 motion-reduce:hover:translate-y-0",
  {
    variants: {
      variant: {
        primary: "bg-foreground text-background hover:bg-white",
        accent: "bg-accent text-background hover:bg-accent-soft",
        secondary:
          "border border-border-strong text-foreground hover:border-white/30 hover:bg-white/[0.04]",
        ghost: "text-muted hover:text-foreground",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        md: "h-10 px-5 text-sm",
        lg: "h-12 px-6 text-[0.95rem]",
      },
    },
    defaultVariants: { variant: "primary", size: "lg" },
  }
);

export interface ButtonProps extends VariantProps<typeof buttonVariants> {
  href: string;
  children: ReactNode;
  className?: string;
  /** Opens in a new tab. Leave off for in-page anchors and mailto: links. */
  newTab?: boolean;
  "aria-label"?: string;
}

/** Link styled as a button. Server-safe — no client JS. */
export function Button({
  href,
  children,
  variant,
  size,
  className,
  newTab,
  ...rest
}: ButtonProps) {
  return (
    <a
      href={href}
      className={cn(buttonVariants({ variant, size }), className)}
      {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...rest}
    >
      {children}
    </a>
  );
}
