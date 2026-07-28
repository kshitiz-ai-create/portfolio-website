import { Mail, ExternalLink } from "lucide-react";
import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="relative border-t border-border bg-background py-14 overflow-hidden">
      {/* Gradient accent line */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-accent/60 to-transparent"
        aria-hidden
      />
      {/* Soft vector glow */}
      <div
        className="pointer-events-none absolute -bottom-24 left-1/2 h-40 w-96 -translate-x-1/2 rounded-full bg-accent-2/10 blur-[90px]"
        aria-hidden
      />

      <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 sm:flex-row">
        {/* Wordmark */}
        <a
          href="#top"
          className="font-heading text-base font-semibold tracking-tight text-foreground"
        >
          Kshitiz<span className="text-muted font-normal"> Khandelwal</span>
        </a>

        {/* Contact links */}
        <div className="flex items-center gap-5">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors hover:text-accent"
            aria-label="Send email"
          >
            <Mail size={14} />
            <span className="hidden sm:inline">Email</span>
          </a>

          <a
            href={profile.linkedin.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors hover:text-accent"
            aria-label="LinkedIn profile"
          >
            <ExternalLink size={14} />
            <span className="hidden sm:inline">LinkedIn</span>
          </a>

          <a
            href="#top"
            className="inline-flex items-center gap-1 font-mono text-xs text-muted transition-colors hover:text-accent"
          >
            <span>&uarr;</span> Top
          </a>
        </div>
      </div>
    </footer>
  );
}
