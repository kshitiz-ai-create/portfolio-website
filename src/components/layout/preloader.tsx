"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * First-visit intro: a 0→100 counter, then a curtain lift.
 * The overlay is server-rendered with a CSS failsafe (it leaves on its own
 * after ~1.5 s even without JS); reduced motion hides it entirely.
 * Repeat visits in the same tab skip it.
 */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      let seen = false;
      try {
        seen = sessionStorage.getItem("intro-seen") === "1";
        sessionStorage.setItem("intro-seen", "1");
      } catch {
        /* storage blocked: just play it */
      }
      if (seen) {
        el.style.display = "none";
        return;
      }
      // Hand control from the CSS failsafe to GSAP
      el.style.animation = "none";
      const counter = { v: 0 };
      gsap
        .timeline()
        .to(counter, {
          v: 100,
          duration: 0.9,
          ease: "power2.inOut",
          onUpdate: () => {
            if (count.current) count.current.textContent = String(Math.round(counter.v)).padStart(3, "0");
          },
        })
        .to(el, { clipPath: "inset(0 0 100% 0)", duration: 0.85, ease: "expo.inOut" }, "+=0.05")
        .set(el, { display: "none" });
    },
    { scope: root }
  );

  return (
    <div ref={root} className="preloader" aria-hidden>
      <div className="absolute inset-x-0 bottom-0 mx-auto flex max-w-7xl items-end justify-between px-5 pb-8 sm:px-6">
        <p className="label">
          Kshitiz Khandelwal <span className="text-muted-2/60">/</span> AI automation
        </p>
        <span ref={count} className="font-mono text-[clamp(3rem,10vw,7rem)] leading-none tracking-tight text-foreground tabular-nums">
          000
        </span>
      </div>
      <span className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-accent via-accent-2 to-result" />
    </div>
  );
}
