import { profile } from "@/data/profile";

/** Infinite CSS marquee of the toolset (duplicated track, paused on hover / reduced motion). */
export function Marquee() {
  const items = profile.stack.flatMap((g) => g.items);
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li key={item} className="flex items-center">
          <span className="px-7 text-[clamp(1.25rem,2.4vw,2rem)] font-medium tracking-tight whitespace-nowrap text-foreground/80">
            {item}
          </span>
          <span className="h-1.5 w-1.5 rotate-45 bg-accent/60" aria-hidden />
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-label="Tools I build with" className="border-y border-border py-8 sm:py-10">
      <div className="marquee overflow-hidden">
        <div className="marquee__track">
          {row(false)}
          {row(true)}
        </div>
      </div>
    </section>
  );
}
