"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

const NAV_LINKS = [
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "about", label: "About", href: "#about" },
  { id: "services", label: "Services", href: "#services" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "contact", label: "Contact", href: "#contact" },
] as const;

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const [isDarkBand, setIsDarkBand] = useState(true);

  useEffect(() => {
    const sections = NAV_LINKS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );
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

    const updateBand = () => {
      const projectsEl = document.getElementById("projects");
      const contactEl = document.getElementById("contact");
      const probeY = 64;

      if (contactEl && contactEl.getBoundingClientRect().top <= probeY) {
        setIsDarkBand(true);
      } else if (projectsEl && projectsEl.getBoundingClientRect().top <= probeY) {
        setIsDarkBand(false);
      } else {
        setIsDarkBand(true);
      }
    };

    const handleScroll = () => {
      updateBand();
      if (window.scrollY < 160) {
        setActiveSection("");
      } else if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        setActiveSection("contact");
      }
    };

    updateBand();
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
          className={`${isDarkBand ? "band-dark" : ""} fixed inset-0 z-40 bg-bg md:hidden`}
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      <header
        className={`${
          isDarkBand ? "band-dark" : ""
        } fixed top-0 left-0 right-0 z-50 bg-bg text-text border-b border-border transition-colors duration-150 pt-[max(0.625rem,env(safe-area-inset-top))] pb-2.5 sm:py-3.5`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
          {/* Brand / Moniker */}
          <a
            href="#"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 min-w-0 rounded-md focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <div className="w-9 h-9 sm:w-8 sm:h-8 shrink-0 rounded-md bg-surface border border-border flex items-center justify-center font-mono font-medium text-xs text-text hover:border-text transition-colors duration-150">
              FK
            </div>
            <div className="min-w-0">
              <span className="font-semibold text-sm tracking-tight text-text block leading-tight truncate">
                {PORTFOLIO_DATA.developer.name}
              </span>
              <span className="text-[11px] text-muted block font-mono font-normal truncate">
                Software Engineer
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1 border border-border rounded-md bg-surface px-3 py-1 font-mono text-xs">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`px-2.5 py-1 rounded-md transition-colors duration-150 focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-accent ${
                    isActive
                      ? "text-text font-medium underline decoration-accent underline-offset-4"
                      : "text-muted hover:text-accent"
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
              className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-text bg-surface border border-border hover:border-text hover:text-accent px-3.5 py-1.5 rounded-md transition-colors duration-150 focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <span>Get in Touch ↗</span>
            </a>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden min-w-[44px] min-h-[44px] flex items-center justify-center shrink-0 text-text rounded-md border border-border bg-surface hover:border-text transition-colors duration-150 focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-accent cursor-pointer"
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
            className="md:hidden bg-surface border-t border-border mt-2.5 px-4 pt-3 pb-5 max-h-[calc(100dvh-4.5rem)] overflow-y-auto overscroll-contain"
          >
            <div className="flex flex-col gap-1.5 font-mono text-sm">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    aria-current={isActive ? "location" : undefined}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`min-h-[44px] flex items-center justify-between px-3.5 py-2.5 rounded-md hover:bg-bg hover:text-accent transition-colors duration-150 focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-accent ${
                      isActive
                        ? "text-text font-medium bg-bg"
                        : "text-text"
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="w-1.5 h-1.5 bg-accent" aria-hidden="true" />
                    )}
                  </a>
                );
              })}

              <div className="pt-3 border-t border-border mt-2">
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`w-full min-h-[44px] flex items-center justify-center py-3 px-4 text-sm font-semibold ${
                    isDarkBand ? "text-[#0E0F11]" : "text-surface"
                  } bg-accent hover:bg-accent-hover rounded-md transition-colors duration-150 focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent`}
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
