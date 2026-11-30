"use client";

import { useSyncExternalStore } from "react";
import { ArrowUp } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import SocialLinks from "./SocialLinks";

const emptySubscribe = () => () => {};

export default function Footer() {
  const currentYear = useSyncExternalStore(
    emptySubscribe,
    () => new Date().getFullYear(),
    () => 2026
  );

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-[#E8EEF2]/15 bg-[#000412] pt-10 pb-[max(2.5rem,env(safe-area-inset-bottom))] sm:py-12 relative z-10 font-mono">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-[4px] bg-[#000412] border border-[#E8EEF2]/20 flex items-center justify-center font-bold text-xs text-accent">
              FK
            </div>
            <div>
              <span className="text-sm font-semibold text-white block font-sans">
                {PORTFOLIO_DATA.developer.name}
              </span>
              <p className="text-xs text-[#8A99A8]">
                {PORTFOLIO_DATA.developer.role}
              </p>
            </div>
          </div>

          {/* Socials & Back to Top */}
          <div className="flex items-center gap-3 sm:gap-4">
            <SocialLinks size="sm" />

            <button
              type="button"
              onClick={scrollToTop}
              className="w-11 h-11 sm:w-9 sm:h-9 inline-flex items-center justify-center rounded-[4px] bg-[#000412] hover:bg-white/[0.04] active:bg-white/[0.08] text-[#E8EEF2] hover:text-accent border border-[#E8EEF2]/20 transition-all cursor-pointer"
              title="Back to Top"
              aria-label="Back to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[#E8EEF2]/15 flex flex-col sm:flex-row items-center justify-between text-xs text-[#8A99A8] gap-2 text-center sm:text-left">
          <div>
            &copy; {currentYear} {PORTFOLIO_DATA.developer.name}. All rights reserved.
          </div>
          <div className="text-[#8A99A8]">
            Takoradi, Ghana • Open to Remote Worldwide
          </div>
        </div>
      </div>
    </footer>
  );
}
