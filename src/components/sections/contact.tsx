"use client";

import { ArrowRight, Mail, ExternalLink } from "lucide-react";
import { Button } from "@/components/primitives/button";
import { Reveal, blurIn } from "@/components/primitives/reveal";
import { Magnetic } from "@/components/primitives/magnetic";
import { profile } from "@/data/profile";

export function Contact() {
  const kicker = "// Contact";
  return (
    <section id="contact" className="relative isolate px-5 py-24 md:py-32">
      {/* Soft animated radial gradient glow behind panel */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center overflow-hidden"
        aria-hidden="true"
      >
        <div className="h-[420px] w-[420px] rounded-full bg-accent/10 blur-[100px] md:h-[560px] md:w-[560px]" />
        <div className="absolute h-[320px] w-[320px] rounded-full bg-accent-2/10 blur-[80px] md:h-[420px] md:w-[420px]" />
      </div>

      <div className="mx-auto max-w-3xl">
        <Reveal variant={blurIn}>
          <div className="glow-card relative rounded-card px-6 py-16 text-center md:px-16 md:py-20">
            {/* Signal line accent at top */}
            <div
              className="signal-line absolute top-0 left-6 right-6 h-px rounded-full md:left-12 md:right-12"
              aria-hidden="true"
            />

            <p className="kicker mb-5">{kicker}</p>
            <h2 className="font-heading text-3xl font-semibold tracking-tight text-gradient-accent md:text-4xl lg:text-5xl leading-tight">
              {profile.contact.headline}
            </h2>

            <p className="mx-auto mt-5 max-w-lg text-muted md:text-lg leading-relaxed">
              {profile.contact.subtext}
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Magnetic>
                <Button
                  href={profile.contact.primaryCta.href}
                  variant="primary"
                  external
                >
                  {profile.contact.primaryCta.label}
                  <ArrowRight size={16} />
                </Button>
              </Magnetic>

              <Button
                href={profile.contact.secondaryCta.href}
                variant="secondary"
                external
              >
                {profile.contact.secondaryCta.label}
                <Mail size={16} />
              </Button>

              <Button
                href={profile.linkedin.href}
                variant="ghost"
                external
              >
                <ExternalLink size={16} />
                {profile.linkedin.label}
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
