import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";

/** "Pick the job, not the feature": each chip jumps to the project that does it. */
export function Jobs() {
  return (
    <section aria-labelledby="jobs-title" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 id="jobs-title" className="text-2xl font-semibold text-foreground sm:text-4xl">
            What do you need <em>taken off your plate?</em>
          </h2>
          <p className="label">Pick a job — see the system that does it</p>
        </div>

        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {profile.projects.map((p, i) => (
            <li key={p.id} className="reveal">
              <a
                href={`#case-${p.id}`}
                className="panel group/job flex h-full flex-col justify-between gap-8 p-5 transition-transform duration-500 ease-out-expo hover:-translate-y-1"
              >
                <span className="flex items-start justify-between gap-3">
                  <span className="font-mono text-xs text-muted-2">{String(i + 1).padStart(2, "0")}</span>
                  <ArrowUpRight
                    className="h-4 w-4 text-muted-2 transition-all duration-500 ease-out-expo group-hover/job:translate-x-0.5 group-hover/job:-translate-y-0.5 group-hover/job:text-accent"
                    aria-hidden
                  />
                </span>
                <span>
                  <span className="block text-lg leading-snug font-medium text-foreground">{p.job}</span>
                  <span className="mt-2 block text-sm text-muted">{p.title}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
