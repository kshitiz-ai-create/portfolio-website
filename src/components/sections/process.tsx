"use client";

import { useRef } from "react";
import { profile } from "@/data/profile";
import { gsap, useGSAP } from "@/lib/gsap";
import { CINEMATIC_MQ } from "@/lib/use-can-render-3d";

/*
 * Process: on `cinematic` screens the section pins and the six steps travel
 * horizontally as you scroll (GSAP ScrollTrigger pin + scrub). Elsewhere it
 * is a plain grid. All text is server-rendered either way.
 */
export function Process() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(CINEMATIC_MQ, () => {
        const el = track.current;
        if (!el || !section.current) return;
        const distance = () => el.scrollWidth - el.clientWidth;
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });
        tl.to(el, { x: () => -distance(), ease: "none" }, 0);
        if (bar.current) tl.fromTo(bar.current, { scaleX: 0 }, { scaleX: 1, ease: "none" }, 0);
      });
      return () => mm.revert();
    },
    { scope: section }
  );

  return (
    <section
      id="process"
      ref={section}
      aria-labelledby="process-title"
      className="relative overflow-hidden border-t border-border py-24 sm:py-32 cinematic:flex cinematic:h-svh cinematic:flex-col cinematic:justify-center cinematic:py-0"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="label flex items-center gap-3">
              <span className="text-accent">(02)</span>
              <span>How I work</span>
            </p>
            <h2
              id="process-title"
              className="mt-6 text-[2.4rem] leading-[1.02] font-semibold text-foreground sm:text-5xl md:text-[3.75rem]"
            >
              From a manual process to <em>a system you own.</em>
            </h2>
          </div>
          <div className="hidden w-64 cinematic:block">
            <p className="label">Scroll to move through the process</p>
            <span className="mt-3 block h-px w-full bg-border-strong">
              <span ref={bar} className="block h-px w-full origin-left bg-gradient-to-r from-accent via-accent-2 to-result" />
            </span>
          </div>
        </div>
      </div>

      <ol
        ref={track}
        className="mx-auto mt-14 grid max-w-7xl gap-4 px-5 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 cinematic:flex cinematic:max-w-none cinematic:gap-5 cinematic:pr-[8vw] cinematic:pl-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))]"
      >
        {profile.process.map((item, i) => (
          <li
            key={item.step}
            className="panel group/step flex flex-col justify-between p-7 cinematic:h-[22rem] cinematic:w-[26rem] cinematic:shrink-0"
          >
            <div className="flex items-start justify-between">
              <span className="serif text-6xl leading-none text-muted-2/70 transition-colors duration-500 group-hover/step:text-accent-soft">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="label">{i < 2 ? "Plan" : i < 4 ? "Build" : "Run"}</span>
            </div>
            <div className="mt-10">
              <h3 className="text-2xl font-semibold text-foreground">{item.step}</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{item.detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
