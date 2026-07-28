"use client";

import { profile } from "@/data/profile";
import { Button } from "@/components/primitives/button";
import { Magnetic } from "@/components/primitives/magnetic";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  UserPlus,
  Bot,
  Send,
  Database,
} from "lucide-react";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

const NODES = [
  { label: "Trigger", icon: UserPlus },
  { label: "Enrich", icon: Sparkles },
  { label: "AI", icon: Bot },
  { label: "Outreach", icon: Send },
  { label: "Sync", icon: Database },
];

export function Hero() {
  const reduced = usePrefersReducedMotion();

  return (
    <section
      id="top"
      className="relative min-h-[100svh] flex items-center pt-32 pb-24 overflow-hidden"
    >
      {/* Local depth glow */}
      <div
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-[460px] w-[760px] rounded-full bg-accent-2/20 blur-[150px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute top-1/3 right-0 h-[360px] w-[360px] rounded-full bg-accent/10 blur-[130px]"
        aria-hidden
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 w-full">
        <div className="grid lg:grid-cols-12 gap-14 items-center">
          {/* Text */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="glass inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-xs font-mono tracking-wide text-muted">
                <span className="relative flex h-2 w-2">
                  <span
                    className={`absolute inline-flex h-full w-full rounded-full bg-accent ${
                      reduced ? "" : "animate-ping opacity-75"
                    }`}
                  />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                {profile.hero.badge}
              </span>
            </motion.div>

            <motion.h1
              className="mt-8 text-[clamp(3rem,7vw,6rem)] font-semibold leading-[1.02] tracking-tight"
              initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.7, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="text-gradient-accent">{profile.hero.headline}</span>
            </motion.h1>

            <motion.p
              className="mt-7 max-w-xl text-lg sm:text-xl text-muted leading-relaxed"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
            >
              {profile.hero.subhead}
            </motion.p>

            <motion.div
              className="mt-10 flex flex-wrap items-center gap-4"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
            >
              <Magnetic strength={16}>
                <Button href={profile.hero.primaryCta.href} variant="primary">
                  {profile.hero.primaryCta.label}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Magnetic>
              <Button href={profile.hero.secondaryCta.href} variant="secondary">
                {profile.hero.secondaryCta.label}
              </Button>
            </motion.div>
          </div>

          {/* Animated AI workflow visualization */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="relative glass rounded-card p-6 sm:p-7" aria-hidden>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-[0.65rem] tracking-[0.2em] uppercase text-muted-2">
                    Automation pipeline
                  </span>
                  <span className="font-mono text-[0.65rem] tracking-[0.2em] uppercase text-accent">
                    {reduced ? "IDLE" : "RUNNING"}
                  </span>
                </div>

                <div className="space-y-3">
                  {NODES.map((n, i) => {
                    const Icon = n.icon;
                    return (
                      <motion.div
                        key={n.label}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: 0.45,
                          delay: reduced ? 0 : 0.12 * i + 0.45,
                        }}
                        className="relative"
                      >
                        <div className="flex items-center gap-3 rounded-2xl border border-border bg-white/[0.02] px-4 py-3">
                          <div
                            className={`flex h-9 w-9 items-center justify-center rounded-xl bg-accent/10 ${
                              n.label === "AI" && !reduced
                                ? "ring-1 ring-accent/40"
                                : ""
                            }`}
                          >
                            <Icon
                              className={`h-4 w-4 ${
                                n.label === "AI" ? "text-accent" : "text-muted"
                              }`}
                            />
                          </div>
                          <span className="text-sm font-medium text-foreground">
                            {n.label}
                          </span>
                          <span className="ml-auto font-mono text-[0.6rem] tracking-[0.18em] text-muted-2">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                        </div>

                        {i < NODES.length - 1 && (
                          <div className="relative ml-[33px] h-5 w-px bg-border">
                            {!reduced && (
                              <motion.span
                                className="absolute -left-[2px] top-0 h-1 w-1 rounded-full bg-accent"
                                animate={{ y: [0, 16, 0], opacity: [0, 1, 0] }}
                                transition={{
                                  duration: 1.6,
                                  repeat: Infinity,
                                  delay: 0.4 * i,
                                  ease: "easeInOut",
                                }}
                              />
                            )}
                          </div>
                        )}
                      </motion.div>
                    );
                  })}
                </div>

                {!reduced && <div className="mt-6 h-px w-full signal-line" />}
                <div className="mt-4 flex items-center justify-between">
                  <span className="font-mono text-[0.6rem] tracking-[0.18em] uppercase text-muted-2">
                    Throughput
                  </span>
                  <span className="font-mono text-xs text-accent">100+ / day</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
