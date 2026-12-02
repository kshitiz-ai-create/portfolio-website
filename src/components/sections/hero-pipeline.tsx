"use client";

import dynamic from "next/dynamic";
import { useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowDown } from "lucide-react";
import { profile } from "@/data/profile";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { scrollToY } from "@/lib/lenis-store";
import { CINEMATIC_MQ, useCanRender3D } from "@/lib/use-can-render-3d";
import { cn } from "@/lib/utils";
import { PipelineVisual } from "./pipeline-visual";
import type { ProgressRef } from "@/components/three/pipeline-scene";

const STAGES = profile.pipeline;
// Each stage's colour role: signal → signal → decision → signal → result
const STAGE_COLOR = ["var(--accent)", "var(--accent)", "var(--accent-2)", "var(--accent)", "var(--result)"];

// The 3D bundle (three + R3F + drei) only downloads when this renders.
const PipelineScene = dynamic(() => import("@/components/three/pipeline-scene"), {
  ssr: false,
  loading: () => null,
});

/**
 * Hero shell. On large screens with motion allowed (`cinematic:`), the hero
 * is a tall scroll track with a sticky frame: scrolling moves the 3D camera
 * through the five stages and the rail at the bottom tracks it.
 * Everywhere else it is a normal hero with the self-playing SVG pipeline.
 */
export function HeroPipeline({ children }: { children: ReactNode }) {
  const trackRef = useRef<HTMLElement>(null);
  const progress = useRef(0) as ProgressRef;
  const [active, setActive] = useState(0);
  const [onScreen, setOnScreen] = useState(true);
  const webgl = useCanRender3D();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(CINEMATIC_MQ, () => {
        ScrollTrigger.create({
          trigger: trackRef.current,
          start: "top top",
          end: "bottom bottom",
          onUpdate: (self) => {
            progress.current = self.progress;
            const a = Math.min(STAGES.length - 1, Math.round(self.progress * (STAGES.length - 1)));
            setActive((prev) => (prev === a ? prev : a));
          },
        });
        ScrollTrigger.create({
          trigger: trackRef.current,
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) => setOnScreen(self.isActive),
        });
      });
      return () => mm.revert();
    },
    { scope: trackRef }
  );

  const goTo = (i: number) => {
    const el = trackRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const travel = el.offsetHeight - window.innerHeight;
    scrollToY(top + (travel * i) / (STAGES.length - 1));
  };

  return (
    <section
      id="top"
      ref={trackRef}
      aria-labelledby="hero-title"
      className="relative cinematic:h-[320vh]"
    >
      <div className="relative cinematic:sticky cinematic:top-0 cinematic:h-svh cinematic:overflow-hidden">
        {/* Stage (desktop): 3D scene, or the SVG pipeline driven by scroll */}
        <div
          className="absolute inset-y-0 right-0 hidden w-[68%] cinematic:block [mask-image:linear-gradient(to_right,transparent_10%,black_50%)]"
          aria-hidden
        >
          {webgl ? (
            <PipelineScene progress={progress} active={onScreen} />
          ) : (
            <div className="flex h-full items-center pr-10 pl-[20%]">
              <PipelineVisual controlledActive={active} />
            </div>
          )}
        </div>

        <div className="pointer-events-none relative mx-auto flex max-w-7xl flex-col px-5 pt-28 pb-16 sm:px-6 sm:pt-36 cinematic:h-full cinematic:justify-between cinematic:pt-28 cinematic:pb-8">
          <div className="pointer-events-auto max-w-2xl">{children}</div>

          {/* Phones, tablets, reduced motion: the self-playing SVG pipeline */}
          <div className="pointer-events-auto mt-14 cinematic:hidden">
            <PipelineVisual />
          </div>

          {/* Desktop rail: the five stages, synced to scroll, clickable */}
          <div className="pointer-events-auto hidden cinematic:block">
            <div className="flex items-center justify-between gap-6 border-b border-border pb-3">
              <p className="label flex items-center gap-2">
                <ArrowDown className="h-3.5 w-3.5" aria-hidden />
                Scroll to follow one lead through the system — or pick a stage
              </p>
              <p className="label" aria-hidden>
                {String(active + 1).padStart(2, "0")} / {String(STAGES.length).padStart(2, "0")}
              </p>
            </div>
            <ol className="mt-4 grid grid-cols-5 gap-6">
              {STAGES.map((stage, i) => (
                <li key={stage.id}>
                  <button
                    type="button"
                    onClick={() => goTo(i)}
                    aria-current={i === active ? "step" : undefined}
                    className="group/stage w-full rounded-md text-left"
                    style={{ "--stage": STAGE_COLOR[i] } as CSSProperties}
                  >
                    <span className="relative block h-px w-full bg-border-strong">
                      <span
                        className={cn(
                          "absolute inset-y-0 left-0 bg-[var(--stage)] transition-[width] duration-700 ease-out-expo",
                          i <= active ? "w-full" : "w-0"
                        )}
                      />
                    </span>
                    <span className="mt-3 flex items-baseline gap-2">
                      <span className="font-mono text-xs text-muted-2">{String(i + 1).padStart(2, "0")}</span>
                      <span
                        className={cn(
                          "text-[0.95rem] font-medium transition-colors duration-300",
                          i === active ? "text-foreground" : "text-muted-2 group-hover/stage:text-muted"
                        )}
                      >
                        {stage.label}
                      </span>
                    </span>
                    <span
                      className={cn(
                        "mt-1.5 block text-sm leading-snug text-muted transition-opacity duration-500",
                        i === active ? "opacity-100" : "opacity-0 group-hover/stage:opacity-60 group-focus-visible/stage:opacity-100"
                      )}
                    >
                      {stage.detail}
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
