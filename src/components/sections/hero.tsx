import { ArrowRight, ArrowDown } from "lucide-react";
import { profile } from "@/data/profile";
import { Button } from "@/components/primitives/button";
import { SplitReveal } from "@/components/primitives/split-reveal";
import { HeroPipeline } from "./hero-pipeline";

/** Renders the headline with its accent phrase set in italic serif. */
function Headline() {
  const { headline, headlineAccent } = profile.hero;
  const [before, after] = headline.split(headlineAccent);
  return (
    <>
      {before}
      <span className="serif text-accent-soft">{headlineAccent}</span>
      {after}
    </>
  );
}

export function Hero() {
  return (
    <HeroPipeline>
      <p className="label flex items-center gap-2.5">
        <span className="h-1.5 w-1.5 rounded-full bg-result" aria-hidden />
        {profile.hero.badge}
      </p>

      <SplitReveal on="load" delay={0.1}>
        <h1 id="hero-title" className="mt-6">
          <span className="block text-base font-medium tracking-normal text-muted sm:text-lg">
            {profile.name} — {profile.role}
          </span>
          <span data-split className="mt-5 block text-[2.75rem] leading-[0.98] font-semibold text-foreground sm:text-[4rem] lg:text-[4.5rem]">
            <Headline />
          </span>
        </h1>
      </SplitReveal>

      <p className="mt-7 max-w-lg text-lg leading-relaxed text-muted">{profile.hero.subhead}</p>

      <div className="mt-9 flex flex-wrap items-center gap-3">
        <Button href={profile.hero.secondaryCta.href} variant="primary">
          {profile.hero.secondaryCta.label}
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Button>
        <Button href={profile.hero.primaryCta.href} variant="secondary">
          {profile.hero.primaryCta.label}
          <ArrowDown className="h-4 w-4" aria-hidden />
        </Button>
      </div>
    </HeroPipeline>
  );
}
