"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

/**
 * "Decodes" its text once when scrolled into view (GSAP ScrambleText).
 * The real text is server-rendered; reduced motion shows it unchanged.
 */
export function Scramble({
  text,
  className,
  chars = "0123456789%~–+",
  duration = 1.2,
}: {
  text: string;
  className?: string;
  chars?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inner = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      const target = inner.current;
      if (!el || !target) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 90%",
          once: true,
          onEnter: () =>
            gsap.to(target, {
              duration,
              ease: "none",
              scrambleText: { text, chars, revealDelay: 0.3, speed: 0.7 },
            }),
        });
      });
      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span ref={inner} aria-hidden>
        {text}
      </span>
    </span>
  );
}
