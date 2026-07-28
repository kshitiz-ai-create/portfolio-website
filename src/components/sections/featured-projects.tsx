"use client";

import { profile } from "@/data/profile";
import { SectionHeading } from "@/components/primitives/section-heading";
import { RevealStagger, fadeUp } from "@/components/primitives/reveal";
import { motion } from "framer-motion";
import { Bot, Scale, Phone, Users, Share2, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const iconMap: Record<string, LucideIcon> = {
  "ai-sdr": Bot,
  uspto: Scale,
  voice: Phone,
  crm: Users,
  linkedin: Share2,
};

export function FeaturedProjects() {
  return (
    <section
      id="projects"
      className="relative py-24 sm:py-32 border-t border-border"
    >
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          kicker="// Featured Projects"
          title="Production systems, not demos."
          description="Each system below is deployed and running for a real client — built, monitored, and owned by the business."
        />

        <RevealStagger className="mt-16 grid gap-5 sm:grid-cols-2">
          {profile.projects.map((s) => (
            <ProjectCard key={s.id} system={s} />
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}

function ProjectCard({
  system,
}: {
  system: (typeof profile.projects)[number];
}) {
  const Icon = iconMap[system.id] ?? Bot;
  return (
    <motion.article
      variants={fadeUp}
      whileHover={{ y: -4, transition: { duration: 0.25 } }}
      className="glow-card group flex flex-col p-8"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="glass rounded-2xl p-3">
          <Icon className="h-6 w-6 text-accent" aria-hidden />
        </div>
        <span className="shrink-0 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-muted-2 border border-border rounded-full px-2.5 py-1">
          {system.tag}
        </span>
      </div>

      <h3 className="mt-6 font-heading text-xl font-semibold tracking-tight text-foreground">
        {system.title}
      </h3>

      <dl className="mt-6 grid gap-5">
        <Field label="Problem" body={system.problem} tone="muted" />
        <Field label="Solution" body={system.solution} tone="foreground" />
        <Field label="Business Impact" body={system.impact} tone="accent" />
      </dl>

      <div className="mt-auto pt-7 flex flex-wrap gap-2">
        {system.tech.map((t) => (
          <span
            key={t}
            className="font-mono text-[0.68rem] text-muted border border-border rounded-full px-2.5 py-1 transition-colors group-hover:text-foreground/80"
          >
            {t}
          </span>
        ))}
      </div>
    </motion.article>
  );
}

function Field({
  label,
  body,
  tone,
}: {
  label: string;
  body: string;
  tone: "muted" | "foreground" | "accent";
}) {
  return (
    <div>
      <dt className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-muted-2">
        {label}
      </dt>
      <dd
        className={cn(
          "mt-1.5 text-sm leading-relaxed",
          tone === "accent" && "text-accent",
          tone === "foreground" && "text-foreground/80",
          tone === "muted" && "text-muted"
        )}
      >
        {body}
      </dd>
    </div>
  );
}
