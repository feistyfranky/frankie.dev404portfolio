"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { copyToClipboard } from "@/lib/clipboard";
import AuroraWave from "./AuroraWave";
import SocialLinks from "./SocialLinks";

export default function Hero() {
  const [emailCopied, setEmailCopied] = useState(false);
  const { hero } = PORTFOLIO_DATA.developer;

  const handleCopyEmail = async () => {
    const ok = await copyToClipboard(PORTFOLIO_DATA.developer.email);
    if (ok) {
      setEmailCopied(true);
      setTimeout(() => {
        setEmailCopied(false);
      }, 2000);
    }
  };

  return (
    <section className="relative pt-24 pb-12 sm:pt-28 sm:pb-14 md:pt-32 md:pb-20 bg-canvas overflow-hidden">
      {/* Background Aurora Wavy Line */}
      <AuroraWave />

      {/* Container aligned with Nav (max-w-6xl mx-auto px-4 sm:px-6 lg:px-8) */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl flex flex-col items-start text-left">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-ink-muted mb-4 sm:mb-5">
            <span className="w-2 h-2 rounded-full bg-mint shrink-0" aria-hidden="true" />
            <span>{PORTFOLIO_DATA.developer.statusText}</span>
          </div>

          <h1 className="text-[32px] sm:text-4xl md:text-[54px] font-semibold tracking-tight leading-[1.08] md:leading-[1.05] text-ink mb-5 sm:mb-6 max-w-[20ch]">
            {hero.headlinePrefix}{" "}
            <span className="text-accent font-medium">
              {hero.headlineAccent}
            </span>
            {hero.headlineSuffix ? ` ${hero.headlineSuffix}` : ""}
          </h1>

          <p className="text-[15px] sm:text-base md:text-lg max-w-xl text-ink/90 mb-7 sm:mb-8 font-normal leading-relaxed">
            {hero.subtitle}
          </p>

          {/* Left-aligned buttons row with gap-3 */}
          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
            {/* Primary CTA: Crisp Mint (#34D399) */}
            <a
              href="#projects"
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 min-h-[44px] px-6 py-2.5 rounded-full text-xs sm:text-[13px] font-semibold bg-mint hover:bg-mint-hover text-canvas active:opacity-90 transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:outline-1 focus-visible:outline-accent"
            >
              <span>View projects →</span>
            </a>

            {/* Secondary button: honest copy-to-clipboard action */}
            <button
              type="button"
              onClick={handleCopyEmail}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-full text-xs sm:text-[13px] font-medium text-ink bg-white/[0.04] border border-white/12 hover:border-accent/60 hover:bg-white/[0.07] active:bg-white/[0.1] transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:outline-1 focus-visible:outline-accent"
            >
              {emailCopied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-mint shrink-0" />
                  <span aria-live="polite">Email copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-accent shrink-0" />
                  <span aria-live="polite">Copy email</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Social links */}
        <div className="mt-8 md:mt-10">
          <SocialLinks size="sm" />
        </div>
      </div>
    </section>
  );
}
