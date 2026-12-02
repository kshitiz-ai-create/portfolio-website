import { profile } from "@/data/profile";
import { LocalTime } from "@/components/primitives/local-time";

export function Footer() {
  return (
    <footer className="overflow-hidden border-t border-border pt-14 pb-8">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="label">
            {profile.role} · {profile.location} · <LocalTime />
          </p>
          <ul className="flex items-center gap-6 text-sm text-muted">
            <li>
              <a href={`mailto:${profile.email}`} className="transition-colors hover:text-foreground">
                Email
              </a>
            </li>
            <li>
              <a
                href={profile.linkedin.href}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-foreground"
              >
                LinkedIn<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a href="#top" className="transition-colors hover:text-foreground">
                Back to top
              </a>
            </li>
          </ul>
        </div>

        {/* Oversized wordmark */}
        <p
          className="mt-14 text-[clamp(3rem,13vw,12rem)] leading-[0.85] font-semibold tracking-[-0.05em] whitespace-nowrap text-transparent select-none [-webkit-text-stroke:1px_rgba(214,232,245,0.14)]"
          aria-hidden
        >
          Kshitiz <span className="serif tracking-[-0.02em]">Khandelwal</span>
        </p>
      </div>
    </footer>
  );
}
