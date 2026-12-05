"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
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
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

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
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-canvas/75 backdrop-blur-xs md:hidden"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      <header className="fixed top-0 left-0 right-0 z-50 bg-canvas/85 backdrop-blur-md border-b border-white/[0.07] pt-[max(0.625rem,env(safe-area-inset-top))] pb-2.5 sm:py-3.5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
          {/* Brand / Moniker */}
          <a
            href="#"
            onClick={() => setMobileMenuOpen(false)}
            className="group flex items-center gap-3 min-w-0 focus-visible:outline-none focus-visible:outline-1 focus-visible:outline-accent"
          >
            <div className="w-9 h-9 sm:w-8 sm:h-8 shrink-0 rounded-xl bg-surface/90 border border-white/10 flex items-center justify-center font-mono font-bold text-xs text-ink group-hover:border-accent/60 group-hover:text-accent transition-all duration-200">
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
                  className={`relative px-3.5 py-1.5 rounded-full transition-colors duration-200 focus-visible:outline-none focus-visible:outline-1 focus-visible:outline-accent ${
                    isActive
                      ? "text-sky-300 font-semibold"
                      : "text-ink-muted hover:text-ink hover:bg-white/[0.05] font-medium"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-sky-400/12 border border-sky-400/25 -z-10"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right CTA - "Get in Touch" in Nav Only */}
          <div className="hidden md:flex items-center">
            <a
              href="#contact"
              className={`inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-semibold px-4 py-1.5 rounded-full border transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-none focus-visible:outline-1 focus-visible:outline-accent ${
                activeSection === "contact"
                  ? "text-sky-300 bg-sky-400/12 border-sky-400/35"
                  : "text-ink bg-white/[0.04] hover:bg-white/[0.08] border-white/12 hover:border-sky-400/50"
              }`}
            >
              <span>Get in Touch ↗</span>
            </a>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden min-w-[44px] min-h-[44px] -mr-2 flex items-center justify-center shrink-0 text-ink rounded-full hover:bg-white/[0.06] active:bg-white/[0.1] active:scale-95 transition-all duration-200 focus-visible:outline-none focus-visible:outline-1 focus-visible:outline-accent cursor-pointer"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Top Reading Scroll Progress Line */}
        <motion.div
          style={{ scaleX }}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left bg-gradient-to-r from-sky-400 via-cyan-300 to-indigo-400"
          aria-hidden="true"
        />

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              id="mobile-nav-drawer"
              aria-label="Mobile Navigation"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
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
                          ? "text-sky-300 bg-sky-400/10"
                          : "text-ink hover:text-ink"
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive && (
                        <span className="w-1.5 h-1.5 rounded-full bg-sky-400" aria-hidden="true" />
                      )}
                    </a>
                  );
                })}

                <div className="pt-3 border-t border-white/[0.07] mt-2">
                  <a
                    href="#contact"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full min-h-[44px] flex items-center justify-center py-3 px-5 text-sm font-semibold text-canvas bg-ink hover:bg-white active:scale-[0.98] rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:outline-1 focus-visible:outline-accent"
                  >
                    Get in Touch ↗
                  </a>
                </div>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
