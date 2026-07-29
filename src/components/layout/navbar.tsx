"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/primitives/button";
import { Magnetic } from "@/components/primitives/magnetic";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Projects", href: "#projects" },
  { label: "Process", href: "#process" },
  { label: "Stack", href: "#stack" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Skip to content */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[60] focus:rounded-2xl focus:bg-foreground focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-background"
      >
        Skip to content
      </a>

      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "border-b border-white/10 bg-[#111218]/95 backdrop-blur-xl shadow-[0_12px_35px_-18px_rgba(0,0,0,0.9)]"
            : "bg-transparent border-b border-transparent"
        )}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          {/* Wordmark */}
          <a
            href="#top"
            className="font-heading text-base font-semibold tracking-tight text-foreground hover:text-accent transition-colors"
          >
            Kshitiz<span className="text-muted font-normal"> Khandelwal</span>
          </a>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="font-mono text-xs uppercase tracking-widest text-muted hover:text-accent transition-colors duration-300"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <Magnetic strength={12}>
              <Button
                href={`mailto:${profile.email}?subject=AI%20Automation%20Discovery%20Call`}
                variant="secondary"
                size="sm"
                external
              >
                Book a call
              </Button>
            </Magnetic>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="md:hidden inline-flex items-center justify-center rounded-xl p-2 text-muted hover:text-foreground hover:bg-white/[0.04] transition-colors"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>

        {/* Mobile panel */}
        {menuOpen && (
          <div className="md:hidden border-t border-white/10 bg-[#111218]/98 backdrop-blur-xl px-6 pb-6 pt-2 shadow-2xl">
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="block font-mono text-xs uppercase tracking-widest text-muted hover:text-accent transition-colors duration-300 py-3"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <Button
                  href={`mailto:${profile.email}?subject=AI%20Automation%20Discovery%20Call`}
                  variant="secondary"
                  size="md"
                  className="w-full"
                  external
                >
                  Book a call
                </Button>
              </li>
            </ul>
          </div>
        )}
      </header>
    </>
  );
}
