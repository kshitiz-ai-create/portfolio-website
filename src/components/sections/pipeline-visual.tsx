"use client";

import { useEffect, useId, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { profile } from "@/data/profile";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

/*
 * Isometric pipeline: Inquiry → Enrich → AI decision → Action → Result.
 * Pure SVG (no WebGL): renders on the server as a static diagram, then
 * hydrates into a slow auto-play that visitors can pause or step through.
 */

const STAGES = profile.pipeline;
const STEP_MS = 2200;

// Isometric geometry (viewBox units)
const A = 62; // half-width of a tile
const B = 36; // half-height (≈ A·tan30°)
const T = 16; // slab thickness
const LIFT = 12; // how far the active slab rises
const X0 = 92;
const Y0 = 128;
const DX = 100;
const DY = 57.7;

const center = (i: number) => ({ x: X0 + i * DX, y: Y0 + i * DY });

function slabFaces(cx: number, cy: number) {
  const top = `${cx},${cy - B} ${cx + A},${cy} ${cx},${cy + B} ${cx - A},${cy}`;
  const left = `${cx - A},${cy} ${cx},${cy + B} ${cx},${cy + B + T} ${cx - A},${cy + T}`;
  const right = `${cx},${cy + B} ${cx + A},${cy} ${cx + A},${cy + T} ${cx},${cy + B + T}`;
  return { top, left, right };
}

export function PipelineVisual({
  controlledActive,
}: {
  /** When set, the stage comes from outside (scroll) and the controls are hidden. */
  controlledActive?: number;
} = {}) {
  const uid = useId();
  const reduced = usePrefersReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef, { amount: 0.3 });
  const [ownActive, setActive] = useState(0);
  const controlled = controlledActive !== undefined;
  const active = controlled ? controlledActive : ownActive;
  // null = follow the system setting; true/false = visitor's explicit choice
  const [userPaused, setUserPaused] = useState<boolean | null>(null);

  const paused = userPaused ?? reduced;
  const playing = !controlled && !paused && inView;

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(
      () => setActive((i) => (i + 1) % STAGES.length),
      STEP_MS
    );
    return () => window.clearInterval(id);
  }, [playing]);

  const select = (i: number) => {
    setActive(i);
    setUserPaused(true);
  };

  const packet = center(active);
  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <div ref={rootRef} className="relative">
      <figure className="relative">
        <svg
          viewBox="0 20 620 420"
          className="h-auto w-full"
          role="img"
          aria-labelledby={`${uid}-title`}
        >
          <title id={`${uid}-title`}>
            Diagram of an automation pipeline: inquiry, enrich, AI decision,
            action, result.
          </title>
          <defs>
            <linearGradient id={`${uid}-slab`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#6ee7ff" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#a78bfa" stopOpacity="0.22" />
            </linearGradient>
            <radialGradient id={`${uid}-floor`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#6ee7ff" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#6ee7ff" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Floor: faint isometric grid */}
          <ellipse cx="300" cy="250" rx="300" ry="170" fill={`url(#${uid}-floor)`} />
          <g stroke="rgba(255,255,255,0.05)" strokeWidth="1">
            {Array.from({ length: 9 }, (_, k) => {
              const o = (k - 4) * 58;
              return (
                <g key={k}>
                  <line x1={0} y1={250 + o - 173} x2={600} y2={250 + o + 173} />
                  <line x1={0} y1={250 + o + 173} x2={600} y2={250 + o - 173} />
                </g>
              );
            })}
          </g>

          {STAGES.map((stage, i) => {
            const { x, y } = center(i);
            const isActive = i === active;
            const done = i < active;
            const faces = slabFaces(x, y);
            const next = i < STAGES.length - 1 ? center(i + 1) : null;

            return (
              <g key={stage.id}>
                {/* Ground shadow stays put while the slab lifts */}
                <ellipse
                  cx={x}
                  cy={y + B + T + 4}
                  rx={A * 0.8}
                  ry={B * 0.45}
                  fill="black"
                  opacity={isActive ? 0.55 : 0.35}
                />

                <motion.g
                  initial={false}
                  animate={{ y: isActive ? -LIFT : 0 }}
                  transition={{ duration: reduced ? 0 : 0.5, ease }}
                  onClick={() => select(i)}
                  style={{ cursor: "pointer" }}
                >
                  <polygon points={faces.left} fill="#0d0d10" stroke="rgba(255,255,255,0.08)" />
                  <polygon points={faces.right} fill="#141417" stroke="rgba(255,255,255,0.08)" />
                  <polygon points={faces.top} fill="#1a1a1e" />
                  <polygon
                    points={faces.top}
                    fill={`url(#${uid}-slab)`}
                    stroke={isActive ? "#6ee7ff" : done ? "rgba(110,231,255,0.35)" : "rgba(255,255,255,0.16)"}
                    strokeWidth={isActive ? 1.5 : 1}
                    style={{ opacity: isActive ? 1 : 0, transition: "opacity .4s" }}
                  />
                  {!isActive && (
                    <polygon
                      points={faces.top}
                      fill="none"
                      stroke={done ? "rgba(110,231,255,0.35)" : "rgba(255,255,255,0.16)"}
                    />
                  )}
                  {/* Step number lying flat on the top face */}
                  <text
                    transform={`matrix(0.866 -0.5 0.866 0.5 ${x} ${y})`}
                    textAnchor="middle"
                    dominantBaseline="central"
                    className="font-mono"
                    fontSize="24"
                    fontWeight={600}
                    fill={isActive ? "#e6fbff" : "rgba(255,255,255,0.35)"}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </text>
                </motion.g>

                {/* Label, upright, above-right of the slab */}
                <text
                  x={x + 18}
                  y={y - B - LIFT - 14}
                  fontSize="17"
                  fontWeight={500}
                  fill={isActive ? "#f4f4f5" : "rgba(244,244,245,0.55)"}
                  style={{ transition: "fill .3s" }}
                >
                  {stage.label}
                </text>

                {/* Rail to the next slab (front edge → back edge) */}
                {next && (
                  <line
                    x1={x + A / 2}
                    y1={y + B / 2}
                    x2={next.x - A / 2}
                    y2={next.y - B / 2}
                    stroke={i < active ? "rgba(110,231,255,0.6)" : "rgba(255,255,255,0.18)"}
                    strokeWidth="1.5"
                    strokeDasharray="4 5"
                    style={{ transition: "stroke .4s" }}
                  />
                )}
              </g>
            );
          })}

          {/* The "job" travelling through the pipeline */}
          <motion.g
            initial={false}
            animate={{ x: packet.x - A / 2 + 6, y: packet.y - LIFT - B / 2 + 4 }}
            transition={{ duration: reduced ? 0 : 0.6, ease }}
          >
            <ellipse rx="14" ry="8" fill="#6ee7ff" opacity="0.18" />
            <ellipse rx="6" ry="3.5" fill="#e6fbff" />
          </motion.g>
        </svg>
      </figure>

      {/* Controls + caption. All stage text is server-rendered. */}
      {!controlled && (
      <div className="mt-2 rounded-2xl border border-border bg-card/80 p-4 sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <p id={`${uid}-hint`} className="text-sm text-muted-2">
            Select a stage to see what happens
          </p>
          <button
            type="button"
            onClick={() => setUserPaused(!paused)}
            aria-pressed={paused}
            className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border border-border-strong px-3 text-xs font-medium text-foreground transition-colors hover:bg-white/[0.05]"
          >
            {paused ? <Play size={13} aria-hidden /> : <Pause size={13} aria-hidden />}
            {paused ? "Play" : "Pause"}
            <span className="sr-only"> pipeline animation</span>
          </button>
        </div>

        <ol
          className="mt-4 grid grid-cols-5 gap-1.5"
          aria-describedby={`${uid}-hint`}
        >
          {STAGES.map((stage, i) => (
            <li key={stage.id}>
              <button
                type="button"
                onClick={() => select(i)}
                aria-current={i === active ? "step" : undefined}
                aria-controls={`${uid}-caption`}
                className={cn(
                  "flex w-full flex-col items-start gap-1 rounded-lg border px-2 py-2 text-left transition-colors",
                  i === active
                    ? "border-accent/50 bg-accent/[0.08]"
                    : "border-transparent hover:border-border-strong"
                )}
              >
                <span
                  className={cn(
                    "h-0.5 w-full rounded-full transition-colors",
                    i <= active ? "bg-accent" : "bg-white/10"
                  )}
                  aria-hidden
                />
                <span className="font-mono text-[0.7rem] text-muted-2">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={cn(
                    "text-[0.8rem] leading-tight font-medium sm:text-sm",
                    i === active ? "text-foreground" : "text-muted"
                  )}
                >
                  {stage.label}
                </span>
              </button>
            </li>
          ))}
        </ol>

        {/* Stacked captions — the grid cell sizes to the longest, so no layout shift */}
        <div id={`${uid}-caption`} className="mt-4 grid">
          {STAGES.map((stage, i) => (
            <p
              key={stage.id}
              aria-hidden={i !== active}
              className={cn(
                "col-start-1 row-start-1 text-[0.95rem] leading-relaxed transition-opacity duration-300",
                i === active ? "text-foreground opacity-100" : "opacity-0"
              )}
            >
              <span className="text-accent">{stage.label}.</span> {stage.detail}
            </p>
          ))}
        </div>
      </div>
      )}
    </div>
  );
}
