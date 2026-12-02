import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/primitives/button";
import { CopyEmail } from "@/components/primitives/copy-email";
import { LocalTime } from "@/components/primitives/local-time";
import { SplitReveal } from "@/components/primitives/split-reveal";
import { profile } from "@/data/profile";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden py-28 sm:py-40">
      {/* Pipeline-coloured horizon glow */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/70 to-transparent" aria-hidden />
      <div
        className="pointer-events-none absolute -bottom-56 left-1/2 h-[520px] w-[1100px] -translate-x-1/2 rounded-[50%] opacity-80 blur-[110px]"
        style={{ background: "radial-gradient(closest-side, rgba(110,231,255,0.18), rgba(157,140,255,0.12) 55%, transparent)" }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
        <p className="label flex items-center gap-3">
          <span className="text-accent">(04)</span>
          <span>Contact</span>
        </p>

        <SplitReveal>
          <h2
            id="contact-title"
            className="mt-8 max-w-5xl text-[2.9rem] leading-[0.96] font-semibold text-foreground sm:text-7xl lg:text-[7rem]"
          >
            Have a process that <em>eats hours</em> every week?
          </h2>
        </SplitReveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <div className="reveal lg:col-span-6">
            <p className="max-w-lg text-lg leading-relaxed text-muted">{profile.contact.subtext}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button href={profile.contact.primaryCta.href} variant="accent">
                {profile.contact.primaryCta.label}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Button>
              <Button
                href={profile.linkedin.href}
                variant="secondary"
                newTab
                aria-label="Kshitiz Khandelwal on LinkedIn (opens in a new tab)"
              >
                {profile.linkedin.label}
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </Button>
            </div>
          </div>

          <div className="panel reveal p-7 sm:p-8 lg:col-span-6">
            <dl className="grid gap-6">
              <div>
                <dt className="label">Email</dt>
                <dd className="mt-2 flex flex-wrap items-center gap-3">
                  <a
                    href={profile.contact.secondaryCta.href}
                    className="text-lg break-all text-foreground underline decoration-border-strong underline-offset-[6px] transition-colors hover:text-accent hover:decoration-accent sm:text-xl"
                  >
                    {profile.email}
                  </a>
                  <CopyEmail email={profile.email} />
                </dd>
              </div>
              <div className="grid grid-cols-2 gap-6 border-t border-border pt-6">
                <div>
                  <dt className="label">Based in</dt>
                  <dd className="mt-1.5 text-foreground">{profile.location}</dd>
                </div>
                <div>
                  <dt className="label">Local time</dt>
                  <dd className="mt-1.5 text-foreground">
                    <LocalTime />
                  </dd>
                </div>
              </div>
              <div className="border-t border-border pt-6">
                <dt className="label">Availability</dt>
                <dd className="mt-1.5 flex items-center gap-2 text-foreground">
                  <span className="h-1.5 w-1.5 rounded-full bg-result shadow-[0_0_10px_rgba(198,255,90,0.8)]" aria-hidden />
                  {profile.hero.badge}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
