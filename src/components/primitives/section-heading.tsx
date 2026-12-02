import { cn } from "@/lib/utils";
import { SplitReveal } from "./split-reveal";

/**
 * Section label + h2 (masked line reveal) + optional intro.
 * Server component; only the reveal wrapper is client-side.
 * Wrap a phrase in <em> inside `title` to set it in the italic serif.
 */
export function SectionHeading({
  index,
  label,
  title,
  description,
  id,
  className,
}: {
  index: string;
  label: string;
  title: React.ReactNode;
  description?: string;
  /** id for the h2, so the section can use aria-labelledby */
  id?: string;
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", className)}>
      <p className="label flex items-center gap-3">
        <span className="text-accent">({index})</span>
        <span>{label}</span>
      </p>
      <SplitReveal>
        <h2
          id={id}
          className="mt-6 text-[2.4rem] leading-[1.02] font-semibold text-foreground sm:text-5xl md:text-[3.75rem]"
        >
          {title}
        </h2>
      </SplitReveal>
      {description && (
        <p className="reveal mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
