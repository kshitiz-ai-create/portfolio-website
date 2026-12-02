"use client";

import { useRef, type ReactNode } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";

/**
 * Masked line-by-line reveal for the heading inside `children`.
 * The text is server-rendered; GSAP only splits and animates it.
 * `on="load"` plays immediately (hero), `on="scroll"` when it enters view.
 */
export function SplitReveal({
  children,
  on = "scroll",
  delay = 0,
  className,
}: {
  children: ReactNode;
  on?: "load" | "scroll";
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      // An explicit [data-split] child wins; otherwise the first heading.
      const target =
        root?.querySelector<HTMLElement>("[data-split]") ??
        root?.querySelector<HTMLElement>("h1, h2, h3");
      if (!root || !target) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const split = SplitText.create(target, {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, {
              yPercent: 110,
              duration: 1.15,
              ease: "expo.out",
              stagger: 0.09,
              delay,
              scrollTrigger:
                on === "scroll" ? { trigger: root, start: "top 85%", once: true } : undefined,
            }),
        });
        return () => split.revert();
      });
      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
