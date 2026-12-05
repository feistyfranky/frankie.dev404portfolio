"use client";

import { useSyncExternalStore } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import SocialLinks from "./SocialLinks";

const emptySubscribe = () => () => {};

export default function Footer() {
  const currentYear = useSyncExternalStore(
    emptySubscribe,
    () => new Date().getFullYear(),
    () => 2026
  );

  return (
    <footer className="border-t border-white/[0.07] bg-canvas pt-10 pb-[max(2.5rem,env(safe-area-inset-bottom))] sm:py-12 relative z-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-surface border border-sky-400/20 flex items-center justify-center font-mono font-bold text-xs text-sky-300">
              FK
            </div>
            <div>
              <span className="text-sm font-semibold text-ink block">
                {PORTFOLIO_DATA.developer.name}
              </span>
              <p className="text-[11px] font-mono text-ink-muted">
                {PORTFOLIO_DATA.developer.role}
              </p>
            </div>
          </div>

          {/* Socials & Contact Links */}
          <SocialLinks size="sm" />
        </div>

        <div className="mt-8 pt-6 border-t border-line flex flex-col sm:flex-row items-center justify-between text-xs text-ink-muted gap-2 text-center sm:text-left">
          <div>
            &copy; {currentYear} {PORTFOLIO_DATA.developer.name}. All rights reserved.
          </div>
          <div className="text-ink-muted">
            Takoradi, Ghana • Open to Remote Worldwide
          </div>
        </div>
      </div>
    </footer>
  );
}
