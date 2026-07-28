"use client";

import { motion } from "framer-motion";
import {
  Search,
  PenLine,
  Code,
  FlaskConical,
  Rocket,
  Zap,
} from "lucide-react";
import { profile } from "@/data/profile";
import { RevealStagger, fadeUp } from "@/components/primitives/reveal";
import { SectionHeading } from "@/components/primitives/section-heading";

const stepIcons = [Search, PenLine, Code, FlaskConical, Rocket, Zap];

export function Process() {
  return (
    <section id="process" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          kicker="// My Process"
          title="From discovery to optimization."
          description="A repeatable system that turns manual workflows into owned, AI-powered systems — built one layer at a time."
          align="center"
          className="mx-auto mb-16 md:mb-20"
        />

        {/* Desktop: horizontal timeline (xl+ where 6 cols have room) */}
        <div className="hidden xl:block relative">
          {/* Connecting line */}
          <div
            className="absolute left-0 right-0 top-[55px] h-px"
            aria-hidden="true"
          >
            <motion.div
              className="h-full bg-gradient-to-r from-transparent via-accent/60 to-transparent"
              style={{ originX: 0 }}
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{
                duration: 1.4,
                ease: [0.22, 1, 0.36, 1],
                delay: 0.2,
              }}
            />
          </div>

          <RevealStagger className="grid grid-cols-6 gap-6">
            {profile.process.map((item, i) => {
              const Icon = stepIcons[i];
              return (
                <motion.div
                  key={item.step}
                  variants={fadeUp}
                  className="relative flex flex-col items-center"
                >
                  {/* Node dot on the line */}
                  <div
                    className="absolute top-[50px] z-10"
                    aria-hidden="true"
                  >
                    <div className="w-2.5 h-2.5 rounded-full bg-accent shadow-[0_0_12px_rgba(110,231,255,0.5)]" />
                  </div>

                  {/* Card */}
                  <div className="glass rounded-card p-5 pt-6 mt-14 w-full text-center">
                    <div className="mx-auto mb-4 inline-flex items-center justify-center w-10 h-10 rounded-xl bg-card-2 text-accent">
                      <Icon className="w-5 h-5" />
                    </div>
                    <p className="font-mono text-xs text-muted-2 mb-2">
                      {String(i + 1).padStart(2, "0")}
                    </p>
                    <h3 className="text-sm font-semibold text-foreground mb-2 leading-snug">
                      {item.step}
                    </h3>
                    <p className="text-xs text-muted leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </RevealStagger>
        </div>

        {/* Mobile / tablet: vertical timeline */}
        <div className="xl:hidden relative">
          {/* Vertical connecting line */}
          <div
            className="absolute left-6 top-3 bottom-3 w-px"
            aria-hidden="true"
          >
            <motion.div
              className="w-full h-full bg-gradient-to-b from-transparent via-accent/60 to-transparent"
              style={{ originY: 0 }}
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 1.2,
                ease: [0.22, 1, 0.36, 1],
                delay: 0.2,
              }}
            />
          </div>

          <RevealStagger className="flex flex-col gap-8">
            {profile.process.map((item, i) => {
              const Icon = stepIcons[i];
              return (
                <motion.div
                  key={item.step}
                  variants={fadeUp}
                  className="relative pl-14"
                >
                  {/* Node dot on the line */}
                  <div
                    className="absolute left-[19px] top-5 z-10"
                    aria-hidden="true"
                  >
                    <div className="w-2.5 h-2.5 rounded-full bg-accent shadow-[0_0_12px_rgba(110,231,255,0.5)]" />
                  </div>

                  {/* Card */}
                  <div className="glass rounded-card p-5">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-card-2 text-accent shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="font-mono text-xs text-muted-2">
                          {String(i + 1).padStart(2, "0")}
                        </p>
                        <h3 className="text-base font-semibold text-foreground">
                          {item.step}
                        </h3>
                      </div>
                    </div>
                    <p className="text-sm text-muted leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </RevealStagger>
        </div>
      </div>
    </section>
  );
}
