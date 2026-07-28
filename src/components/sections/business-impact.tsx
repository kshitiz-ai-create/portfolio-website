"use client";

import { profile } from "@/data/profile";
import { SectionHeading } from "@/components/primitives/section-heading";
import {
  RevealStagger,
  fadeUp,
} from "@/components/primitives/reveal";
import { AnimatedCounter } from "@/components/primitives/animated-counter";
import { motion } from "framer-motion";

export function BusinessImpact() {
  return (
    <section className="relative py-24 sm:py-32 border-t border-border">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          kicker="// Business impact"
          title="Measurable outcomes, not vanity metrics."
          description="Every system I ship is judged by one thing: the hours and revenue it returns to the business."
        />

        <RevealStagger className="mt-16">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-px overflow-hidden rounded-card border border-border bg-border/40">
            {profile.metrics.map((m) => (
              <motion.div
                key={m.label}
                variants={fadeUp}
                className="group relative bg-background p-7 sm:p-8 transition-colors hover:bg-card"
              >
                <div className="text-4xl sm:text-5xl lg:text-[3.25rem] font-semibold tracking-tight tabular-nums text-gradient">
                  <AnimatedCounter value={m.value} suffix={m.suffix} />
                </div>
                <div className="mt-4 text-sm font-medium text-foreground leading-snug">
                  {m.label}
                </div>
                <div className="mt-1.5 text-xs text-muted-2 leading-relaxed">
                  {m.sub}
                </div>
                <div className="mt-5 h-px w-8 bg-accent/40 transition-all duration-300 group-hover:w-16" />
              </motion.div>
            ))}
          </div>
        </RevealStagger>
      </div>
    </section>
  );
}
