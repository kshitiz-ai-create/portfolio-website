import {
  ArrowRight,
  FileText,
  Phone,
  Radar,
  Search,
  PenLine,
  Send,
  type LucideIcon,
} from "lucide-react";
import type { CSSProperties } from "react";
import type { Project } from "@/data/profile";

/*
 * Original, illustrative workflow diagrams — one layout per kind of system.
 * Every label comes from the project's own data in profile.ts. These are
 * explanations, not screenshots, and the frame says so.
 * Server component: hover/focus sequencing is pure CSS (.flow-step/.flow-dot).
 */

const delay = (i: number) => ({ "--i": i }) as CSSProperties;

export function ProjectDiagram({ project }: { project: Project }) {
  return (
    <figure className="overflow-hidden rounded-2xl border border-border-strong bg-[#090c10]/90 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9),0_0_0_1px_rgba(110,231,255,0.04)]">
      {/* Window chrome */}
      <div className="flex items-center gap-3 border-b border-border px-4 py-3">
        <span className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
        </span>
        <span className="flex min-w-0 flex-1 items-center justify-center gap-2 text-xs">
          <span className="truncate text-muted">{project.flow.input}</span>
          <ArrowRight className="h-3 w-3 shrink-0 text-accent" aria-hidden />
          <span className="truncate text-foreground">{project.flow.output}</span>
        </span>
        <span className="label hidden items-center gap-1.5 text-[0.7rem] sm:flex" aria-hidden>
          <span className="h-1.5 w-1.5 rounded-full bg-result" />
          flow
        </span>
      </div>

      <div className="p-5 sm:p-6">
        {project.flow.kind === "pipeline" && <Pipeline project={project} />}
        {project.flow.kind === "monitor" && <Monitor project={project} />}
        {project.flow.kind === "conversation" && <Conversation project={project} />}
        {project.flow.kind === "loop" && <Loop project={project} />}
        {project.flow.kind === "content" && <Content project={project} />}
      </div>

      <figcaption className="label border-t border-border px-5 py-3 text-xs">
        Illustrative diagram of the workflow — not a client screenshot.
      </figcaption>
    </figure>
  );
}

/* AI SDR — a linear, numbered pipeline */
function Pipeline({ project }: { project: Project }) {
  return (
    <ol className="relative grid gap-2.5">
      <span className="absolute top-4 bottom-4 left-[15px] w-px bg-gradient-to-b from-accent/50 via-border-strong to-result/40" aria-hidden>
        <span className="packet-down" />
      </span>
      {project.steps.map((s, i) => (
        <li key={s} className="relative flex items-center gap-4">
          <span
            className="flow-dot relative z-10 grid h-[31px] w-[31px] shrink-0 place-items-center rounded-full border border-border-strong bg-card-2 font-mono text-[0.7rem] text-muted"
            style={delay(i)}
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <span
            className="flow-step flex-1 rounded-xl border border-border bg-background/60 px-4 py-2.5 text-sm text-muted"
            style={delay(i)}
          >
            {s}
          </span>
        </li>
      ))}
    </ol>
  );
}

/* USPTO — many signals watched, one brief produced */
function Monitor({ project }: { project: Project }) {
  return (
    <div className="grid items-center gap-4 sm:grid-cols-[1fr_auto_1fr]">
      <div className="rounded-xl border border-border bg-background/60 p-4">
        <p className="flex items-center gap-2 text-xs text-muted-2">
          <Radar className="h-3.5 w-3.5 text-accent" aria-hidden />
          Watching for
        </p>
        <ul className="mt-3 grid gap-2">
          {project.steps.map((s, i) => (
            <li
              key={s}
              className="flow-step flex items-center gap-2.5 rounded-lg border border-border px-3 py-2 text-sm text-muted"
              style={delay(i)}
            >
              <span className="flow-dot h-1.5 w-1.5 shrink-0 rounded-full bg-white/25" style={delay(i)} />
              {s}
            </li>
          ))}
        </ul>
      </div>

      <ArrowRight className="mx-auto h-4 w-4 rotate-90 text-muted-2 sm:rotate-0" aria-hidden />

      <div className="flow-step rounded-xl border border-border bg-background/60 p-4" style={delay(4)}>
        <p className="flex items-center gap-2 text-sm font-medium text-foreground">
          <FileText className="h-4 w-4 text-accent" aria-hidden />
          {project.flow.output}
        </p>
        {/* Abstract text lines — deliberately not real content */}
        <div className="mt-4 grid gap-2" aria-hidden>
          {[92, 78, 85, 60].map((w, i) => (
            <span key={i} className="h-1.5 rounded-full bg-white/10" style={{ width: `${w}%` }} />
          ))}
        </div>
        <p className="mt-4 text-xs text-muted-2">AI-generated from the raw legal update</p>
      </div>
    </div>
  );
}

/* Voice — a call timeline */
function Conversation({ project }: { project: Project }) {
  return (
    <div>
      <div className="flex items-center gap-3 rounded-xl border border-border bg-background/60 px-4 py-3">
        <span className="grid h-8 w-8 place-items-center rounded-full bg-accent/10">
          <Phone className="h-4 w-4 text-accent" aria-hidden />
        </span>
        <span className="text-sm text-foreground">{project.flow.input}</span>
        {/* Waveform — animates only while the card is hovered */}
        <span className="ml-auto flex h-5 items-center gap-[3px]" aria-hidden>
          {[40, 75, 55, 90, 45, 70, 35].map((h, i) => (
            <span
              key={i}
              className="w-[3px] origin-center rounded-full bg-accent/60 group-hover:animate-pulse"
              style={{ height: `${h}%`, animationDelay: `${i * 90}ms` }}
            />
          ))}
        </span>
      </div>

      <div className="relative mt-3 ml-4">
        <span className="absolute top-0 bottom-0 left-0 w-px" aria-hidden>
          <span className="packet-down" />
        </span>
      <ol className="grid gap-2 border-l border-border-strong pl-5">
        {project.steps.map((s, i) => (
          <li key={s} className="relative">
            <span
              className="flow-dot absolute top-1/2 -left-[24px] h-2 w-2 -translate-y-1/2 rounded-full bg-white/25"
              style={delay(i)}
              aria-hidden
            />
            <span
              className="flow-step block rounded-xl border border-border bg-background/60 px-4 py-2.5 text-sm text-muted"
              style={delay(i)}
            >
              {s}
            </span>
          </li>
        ))}
      </ol>
      </div>
    </div>
  );
}

/* CRM — a lifecycle loop */
function Loop({ project }: { project: Project }) {
  const n = project.steps.length;
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[340px]">
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden>
        <circle cx="50" cy="50" r="32" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="0.5" strokeDasharray="1.5 2" />
        <circle cx="50" cy="50" r="32" fill="none" stroke="#6ee7ff" strokeWidth="0.6" strokeDasharray="12 202" className="opacity-60" />
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <span className="max-w-[7rem] text-center text-sm text-foreground">{project.flow.output}</span>
      </div>
      <ol>
        {project.steps.map((s, i) => {
          const angle = (i / n) * 2 * Math.PI - Math.PI / 2;
          const left = 50 + 32 * Math.cos(angle);
          const top = 50 + 32 * Math.sin(angle);
          return (
            <li
              key={s}
              className="flow-step absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-border bg-card-2 px-3 py-1.5 text-xs whitespace-nowrap text-muted sm:text-sm"
              style={{ left: `${left}%`, top: `${top}%`, ...delay(i) }}
            >
              {s}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/* LinkedIn — research → generate → publish, plus the reported reach change */
const contentIcons: LucideIcon[] = [Search, PenLine, Send];

function Content({ project }: { project: Project }) {
  return (
    <div>
      <ol className="grid grid-cols-3 gap-2.5">
        {project.steps.map((s, i) => {
          const Icon = contentIcons[i] ?? Send;
          return (
            <li
              key={s}
              className="flow-step rounded-xl border border-border bg-background/60 p-3 text-sm text-muted"
              style={delay(i)}
            >
              <Icon className="h-4 w-4 text-accent" aria-hidden />
              <span className="mt-3 block">{s}</span>
              <span className="mt-3 grid gap-1.5" aria-hidden>
                <span className="h-1 w-full rounded-full bg-white/10" />
                <span className="h-1 w-2/3 rounded-full bg-white/10" />
              </span>
            </li>
          );
        })}
      </ol>

      {/* Relative bars drawn to the reported ~40% — not a chart of real data points */}
      <div className="mt-5 grid gap-2.5 text-xs text-muted-2">
        <div className="flex items-center gap-3">
          <span className="w-24 shrink-0">Before</span>
          <span className="h-2 rounded-full bg-white/15" style={{ width: "50%" }} />
        </div>
        <div className="flex items-center gap-3">
          <span className="w-24 shrink-0">After 60 days</span>
          <span
            className="h-2 rounded-full bg-result/80"
            style={{ width: "70%" }}
          />
          <span className="text-result">~+40%</span>
        </div>
      </div>
    </div>
  );
}
