"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/primitives/button";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";
import { LocalTime } from "@/components/primitives/local-time";

const NAV_LINKS = [
  { label: "Work", href: "#projects" },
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

  // Close the mobile menu with Escape
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const solid = scrolled || menuOpen;

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-foreground focus:px-5 focus:py-2.5 focus:text-sm focus:font-medium focus:text-background"
      >
        Skip to content
      </a>

      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300",
          solid ? "border-border bg-background/80 backdrop-blur-xl" : "border-transparent bg-transparent"
        )}
      >
        <nav
          aria-label="Main"
          className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-6"
        >
          <a href="#top" className="text-[1.05rem] font-semibold tracking-tight text-foreground">
            Kshitiz <span className="serif text-[1.15rem] font-normal text-accent-soft">Khandelwal</span>
          </a>

          <ul className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-sm text-muted transition-colors hover:text-foreground">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-5 md:flex">
            <p className="label hidden items-center gap-2 xl:flex">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-result opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-result" />
              </span>
              Jaipur <LocalTime />
            </p>
            <Button href={profile.contact.primaryCta.href} variant="primary" size="sm">
              Book a call
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="-mr-2 inline-flex h-10 w-10 items-center justify-center rounded-full text-muted transition-colors hover:text-foreground md:hidden"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>

        {menuOpen && (
          <div id="mobile-menu" className="border-t border-border bg-background px-5 pt-2 pb-6 md:hidden">
            <ul className="flex flex-col">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="block border-b border-border py-3.5 text-base text-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-5">
                <Button href={profile.contact.primaryCta.href} variant="primary" size="md" className="w-full">
                  Book a discovery call
                </Button>
              </li>
            </ul>
          </div>
        )}
      </header>
    </>
  );
}
