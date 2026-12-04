"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

const NAV_LINKS = [
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "about", label: "About", href: "#about" },
  { id: "services", label: "Services", href: "#services" },
  { id: "experience", label: "Experience", href: "#experience" },
] as const;

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const sections = [...NAV_LINKS.map((item) => item.id), "contact"]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: 0.05 }
    );

    sections.forEach((section) => observer.observe(section));

    const handleScroll = () => {
      if (window.scrollY < 160) {
        setActiveSection("");
      } else if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        setActiveSection("contact");
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    const mediaQuery = window.matchMedia("(min-width: 768px)");
    const handleMediaChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        setMobileMenuOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    mediaQuery.addEventListener("change", handleMediaChange);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      mediaQuery.removeEventListener("change", handleMediaChange);
    };
  }, [mobileMenuOpen]);

  return (
    <>
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-canvas/75 backdrop-blur-xs md:hidden"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      <header className="fixed top-0 left-0 right-0 z-50 bg-canvas/90 backdrop-blur-md border-b border-white/[0.07] pt-[max(0.625rem,env(safe-area-inset-top))] pb-2.5 sm:py-3.5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
          {/* Brand / Moniker */}
          <a
            href="#"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 min-w-0 focus-visible:outline-none focus-visible:outline-1 focus-visible:outline-accent"
          >
            <div className="w-9 h-9 sm:w-8 sm:h-8 shrink-0 rounded-xl bg-surface/90 border border-white/10 flex items-center justify-center font-mono font-bold text-xs text-ink hover:border-accent/60 transition-colors duration-150">
              FK
            </div>
            <div className="min-w-0">
              <span className="font-semibold text-sm tracking-tight text-ink block leading-tight truncate">
                {PORTFOLIO_DATA.developer.name}
              </span>
              <span className="text-[11px] text-ink-muted block font-mono font-normal truncate">
                Software Engineer
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1 text-[13px]">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`px-3.5 py-1.5 rounded-full transition-colors duration-150 focus-visible:outline-none focus-visible:outline-1 focus-visible:outline-accent ${
                    isActive
                      ? "text-accent bg-accent/10 font-semibold"
                      : "text-ink-muted hover:text-ink hover:bg-white/[0.05] font-medium"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Right CTA - "Get in Touch" in Nav Only */}
          <div className="hidden md:flex items-center">
            <a
              href="#contact"
              className={`inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-semibold px-4 py-1.5 rounded-full border transition-colors duration-150 focus-visible:outline-none focus-visible:outline-1 focus-visible:outline-accent ${
                activeSection === "contact"
                  ? "text-accent bg-accent/10 border-accent/40"
                  : "text-ink bg-white/[0.04] hover:bg-white/[0.08] border-white/12 hover:border-accent/60"
              }`}
            >
              <span>Get in Touch ↗</span>
            </a>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden min-w-[44px] min-h-[44px] -mr-2 flex items-center justify-center shrink-0 text-ink rounded-full hover:bg-white/[0.06] active:bg-white/[0.1] transition-colors duration-150 focus-visible:outline-none focus-visible:outline-1 focus-visible:outline-accent cursor-pointer"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile Navigation"
            className="md:hidden bg-surface/95 border-t border-white/[0.07] mt-2.5 px-4 pt-3 pb-5 max-h-[calc(100dvh-4.5rem)] overflow-y-auto overscroll-contain"
          >
            <div className="flex flex-col gap-1 text-sm font-medium">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    aria-current={isActive ? "location" : undefined}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`min-h-[44px] flex items-center justify-between px-4 py-2.5 active:bg-white/[0.08] rounded-xl hover:bg-white/[0.04] transition-colors duration-150 focus-visible:outline-none focus-visible:outline-1 focus-visible:outline-accent ${
                      isActive
                        ? "text-accent bg-accent/10"
                        : "text-ink hover:text-ink"
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
                    )}
                  </a>
                );
              })}

              <div className="pt-3 border-t border-white/[0.07] mt-2">
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full min-h-[44px] flex items-center justify-center py-3 px-5 text-sm font-semibold text-canvas bg-mint hover:bg-mint-hover active:opacity-90 rounded-full transition-colors duration-150 focus-visible:outline-none focus-visible:outline-1 focus-visible:outline-accent"
                >
                  Get in Touch ↗
                </a>
              </div>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
