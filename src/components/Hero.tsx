"use client";

import { useState } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { copyToClipboard } from "@/lib/clipboard";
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
    <section className="relative pt-24 pb-12 sm:pt-28 sm:pb-16 md:pt-36 md:pb-24 bg-bg">
      {/* Container aligned with Nav (max-w-6xl mx-auto px-4 sm:px-6 lg:px-8) */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl flex flex-col items-start text-left">
          <h1 className="text-[32px] sm:text-4xl md:text-[54px] font-semibold tracking-tight leading-[1.08] md:leading-[1.05] text-text mb-5 sm:mb-6 max-w-[18ch]">
            {hero.headlinePrefix}{" "}
            <span className="text-accent font-semibold">
              {hero.headlineAccent}
            </span>{" "}
            {hero.headlineSuffix}
          </h1>

          <p className="text-[15px] sm:text-base md:text-lg max-w-2xl text-muted mb-7 sm:mb-8 font-normal leading-relaxed">
            {hero.subtitle}
          </p>

          {/* Left-aligned buttons row with gap-3 */}
          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
            {/* Primary button */}
            <a
              href="#projects"
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 sm:px-5 py-2.5 rounded-md text-xs font-mono font-medium bg-accent hover:bg-accent-hover text-surface transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <span>View projects →</span>
            </a>

            {/* Secondary button */}
            <button
              type="button"
              onClick={handleCopyEmail}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-md text-xs font-mono font-medium text-text bg-surface border border-border hover:border-text hover:text-accent transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <span aria-live="polite">
                {emailCopied ? "Email copied!" : "Email me →"}
              </span>
            </button>
          </div>
        </div>

        {/* Social links */}
        <div className="mt-8 md:mt-10">
          <SocialLinks />
        </div>
      </div>
    </section>
  );
}
