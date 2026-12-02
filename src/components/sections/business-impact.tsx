import { profile } from "@/data/profile";
import { Scramble } from "@/components/primitives/scramble";

/** Proof strip under the hero: each number "decodes" in and names its project. */
export function BusinessImpact() {
  return (
    <section id="results" aria-labelledby="results-title" className="pt-24 pb-4 sm:pt-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2 id="results-title" className="text-2xl font-semibold text-foreground sm:text-4xl">
            Results from <em>deployed</em> systems
          </h2>
          <p className="label">Figures as reported per project · “~” means about</p>
        </div>

        <dl className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {profile.metrics.map((m) => (
            <div key={m.label} className="panel clip-reveal overflow-hidden p-7 sm:p-8">
              <span className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-result/10 blur-3xl" aria-hidden />
              <dt className="sr-only">{m.source}</dt>
              <dd className="relative">
                <Scramble
                  text={m.value}
                  className="glow-result block font-heading text-5xl font-semibold tracking-[-0.045em] text-result tabular-nums sm:text-[3.5rem]"
                />
                <span className="mt-4 block text-[0.95rem] leading-snug text-foreground/90">{m.label}</span>
                <span className="label mt-6 flex items-center gap-2 border-t border-border pt-4" aria-hidden>
                  <span className="h-1 w-1 rounded-full bg-accent" />
                  {m.source}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
