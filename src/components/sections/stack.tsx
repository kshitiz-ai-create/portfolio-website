import { profile } from "@/data/profile";
import { SectionHeading } from "@/components/primitives/section-heading";

export function Stack() {
  return (
    <section id="stack" aria-labelledby="stack-title" className="border-t border-border py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-6 lg:grid-cols-12">
        <SectionHeading
          id="stack-title"
          index="03"
          label="Tools"
          title={
            <>
              The stack <em>behind</em> the systems.
            </>
          }
          description="Chosen per project for reliability and for how well they fit the tools a business already runs on."
          className="lg:col-span-5"
        />

        <dl className="grid gap-3 sm:grid-cols-2 lg:col-span-7 lg:self-end">
          {profile.stack.map((group, gi) => (
            <div key={group.group} className="panel clip-reveal p-6">
              <dt className="label flex items-center justify-between">
                {group.group}
                <span className="font-mono text-[0.7rem] text-muted-2/70">{String(gi + 1).padStart(2, "0")}</span>
              </dt>
              <dd className="mt-4">
                <ul className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <li key={item} className="rounded-full border border-border bg-white/[0.02] px-3 py-1 text-sm text-foreground/90">
                      {item}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
