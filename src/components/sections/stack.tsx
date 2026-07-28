"use client";

import { motion } from "framer-motion";
import { Bot, Workflow, Database, Plug, type LucideIcon } from "lucide-react";
import { profile } from "@/data/profile";
import { RevealStagger, fadeUp } from "@/components/primitives/reveal";
import { SectionHeading } from "@/components/primitives/section-heading";

const groupIconMap: Record<string, LucideIcon> = {
  "AI Models": Bot,
  Automation: Workflow,
  "Data & Storage": Database,
  Integrations: Plug,
};

export function Stack() {
  return (
    <section
      id="stack"
      className="relative py-24 md:py-32 border-t border-border"
    >
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          kicker="// Technology"
          title="The stack behind the systems."
          description="A focused, proven toolkit — every tool chosen for reliability and real-world results."
          align="center"
          className="mx-auto mb-16 md:mb-20"
        />

        <RevealStagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {profile.stack.map((group) => {
            const Icon = groupIconMap[group.group] ?? Plug;
            return (
              <motion.div
                key={group.group}
                variants={fadeUp}
                className="glow-card rounded-card p-6"
              >
                <div className="mb-6 flex items-center gap-3">
                  <div className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-border bg-card-2">
                    {/* vector gradient fill */}
                    <div
                      className="absolute inset-0 opacity-25 bg-gradient-to-br from-accent/70 via-accent-2/50 to-accent-3/40"
                      aria-hidden
                    />
                    <Icon
                      className="relative h-[1.05rem] w-[1.05rem] text-accent"
                      aria-hidden
                    />
                  </div>
                  <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-foreground">
                    {group.group}
                  </h3>
                </div>

                <ul className="space-y-3">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="group/item flex items-center gap-2.5"
                    >
                      <span
                        className="h-1 w-1 shrink-0 rounded-full bg-accent/0 group-hover/item:bg-accent transition-colors duration-300"
                        aria-hidden
                      />
                      <span className="text-sm text-muted group-hover/item:text-foreground transition-colors duration-300">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </RevealStagger>
      </div>
    </section>
  );
}
