import { profile, type Project } from "@/data/profile";
import { SectionHeading } from "@/components/primitives/section-heading";
import { SplitReveal } from "@/components/primitives/split-reveal";
import { ProjectDiagram } from "./project-diagram";

/*
 * Case studies as sticky stacking cards: on tall desktop viewports each card
 * pins under the header and the next one slides over it. Elsewhere they are
 * a normal vertical list. Titles lead with the outcome (from profile.ts).
 */
export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <SectionHeading
          id="projects-title"
          index="01"
          label="Selected work"
          title={
            <>
              Systems I’ve built, and <em>what they changed.</em>
            </>
          }
          description="Five automations across sales, legal, voice, CRM and content. Each one replaces work that used to be done by hand."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 sm:mt-20">
          {profile.projects.map((p, i) => (
            <CaseCard key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CaseCard({ project, index }: { project: Project; index: number }) {
  const headingId = `project-${project.id}`;
  return (
    <article
      id={`case-${project.id}`}
      aria-labelledby={headingId}
      className="group panel scroll-mt-24 overflow-hidden [@media(min-width:64rem)_and_(min-height:860px)]:sticky"
      style={{ top: `calc(5.5rem + ${index * 1.25}rem)` }}
    >
      {/* Accent light in the corner, colour-coded to the pipeline */}
      <span
        className="pointer-events-none absolute -top-40 -left-24 h-80 w-80 rounded-full bg-accent/10 blur-[90px] transition-opacity duration-700 group-hover:opacity-100 lg:opacity-60"
        aria-hidden
      />

      <div className="relative grid grid-cols-1 gap-10 p-6 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-12">
        <div className="min-w-0 lg:col-span-7">
          <p className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="serif text-3xl leading-none text-muted-2">{String(index + 1).padStart(2, "0")}</span>
            <span className="label text-accent">{project.category}</span>
            <span className="label">· {project.title}</span>
          </p>

          <SplitReveal>
            <h3
              id={headingId}
              className="mt-5 text-[2rem] leading-[1.02] font-semibold text-foreground sm:text-5xl"
            >
              {project.headline}
            </h3>
          </SplitReveal>

          <dl className="mt-8 grid gap-6 sm:grid-cols-2">
            <div>
              <dt className="label">The problem</dt>
              <dd className="mt-2 text-[0.95rem] leading-relaxed text-muted">{project.problem}</dd>
            </div>
            <div>
              <dt className="label">What the system does</dt>
              <dd className="mt-2 text-[0.95rem] leading-relaxed text-foreground/90">{project.summary}</dd>
            </div>
          </dl>

          <div className="mt-8 flex flex-wrap items-end gap-x-10 gap-y-6 border-t border-border pt-7">
            <p>
              <span className="label block">Result</span>
              <span className="glow-result mt-2 block font-heading text-5xl font-semibold tracking-[-0.045em] text-result">
                {project.result.value}
              </span>
              <span className="mt-1.5 block max-w-[15rem] text-sm leading-snug text-foreground/85">
                {project.result.label}
              </span>
            </p>
            {project.extra.map((e) => (
              <p key={e.label}>
                <span className="block font-heading text-2xl font-semibold tracking-tight text-foreground">{e.value}</span>
                <span className="mt-1 block max-w-[10rem] text-sm leading-snug text-muted">{e.label}</span>
              </p>
            ))}
          </div>

          <ul className="mt-7 flex flex-wrap gap-1.5" aria-label="Built with">
            {project.tools.map((t) => (
              <li key={t} className="rounded-full border border-border px-3 py-1 text-xs text-muted">
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="min-w-0 [perspective:1400px] lg:col-span-5 lg:self-center">
          <div className="transition-transform duration-700 ease-out-expo [transform-style:preserve-3d] group-hover:[transform:rotateX(4deg)_rotateY(-7deg)_translateZ(10px)] motion-reduce:transform-none">
            <ProjectDiagram project={project} />
          </div>
        </div>
      </div>
    </article>
  );
}
