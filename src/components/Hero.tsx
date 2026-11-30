"use client";

import { useState } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { copyToClipboard } from "@/lib/clipboard";
import AvailabilityStatus from "./AvailabilityStatus";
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
    <section className="relative pt-24 pb-12 sm:pt-28 sm:pb-16 md:pt-36 md:pb-24 bg-canvas overflow-hidden">
      {/* Background Aurora Wavy Line */}
      <AuroraWave />

      {/* Container aligned with Nav (max-w-6xl mx-auto px-4 sm:px-6 lg:px-8) */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Desktop two-column grid (12 cols) / Mobile single column */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-stretch">
          {/* Left Column (col-span-7) */}
          <div className="md:col-span-7 flex flex-col items-start text-left justify-between">
            <div className="w-full">
              {/* Status + Copy Email Line */}
              <div className="mb-6 sm:mb-8 md:mb-10">
                <AvailabilityStatus
                  email={PORTFOLIO_DATA.developer.email}
                  location="Takoradi, Ghana"
                  responseTime="24h"
                />
              </div>

              <h1 className="text-[32px] sm:text-4xl md:text-[54px] font-semibold tracking-tight leading-[1.08] md:leading-[1.05] text-white mb-5 sm:mb-6 max-w-[16ch]">
                {hero.headlinePrefix}{" "}
                <span className="text-accent-bright font-medium">
                  {hero.headlineAccent}
                </span>{" "}
                {hero.headlineSuffix}
              </h1>

              <p className="text-[15px] sm:text-base md:text-lg max-w-xl text-ink/90 mb-7 sm:mb-8 font-normal leading-relaxed">
                {hero.subtitle}
              </p>
            </div>

            {/* Left-aligned buttons row with gap-3 */}
            <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto mb-2 md:mb-0">
              {/* Primary CTA: Emerald #10B981 -> hover #34D399 */}
              <a
                href="#projects"
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 sm:px-5 py-2.5 rounded-[4px] text-xs font-mono font-semibold bg-accent hover:bg-accent-bright text-canvas active:opacity-90 transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:outline-1 focus-visible:outline-accent"
              >
                <span>View projects →</span>
              </a>

              {/* Secondary button: subtle slate surface */}
              <button
                type="button"
                onClick={handleCopyEmail}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-[4px] text-xs font-mono text-ink bg-surface/90 border border-line-strong hover:border-accent-bright hover:text-white active:bg-white/[0.06] transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:outline-1 focus-visible:outline-accent"
              >
                <span aria-live="polite">
                  {emailCopied ? "Email copied!" : "Email me →"}
                </span>
              </button>
            </div>
          </div>

          {/* Right Column (col-span-5): "Currently" Elevated Card */}
          <div className="md:col-span-5 w-full flex flex-col">
            <div className="w-full h-full rounded-[4px] border border-line bg-surface font-mono text-xs divide-y divide-line flex flex-col justify-between">
              {/* NOW - emerald highlight */}
              <div className="p-3.5 sm:p-4 flex flex-col justify-center gap-1 flex-1">
                <span className="text-[11px] text-ink-muted uppercase tracking-wider">
                  NOW
                </span>
                <span className="text-accent-bright font-medium">
                  {hero.currently.focus}
                </span>
              </div>

              {/* STACK */}
              <div className="p-3.5 sm:p-4 flex flex-col justify-center gap-1 flex-1">
                <span className="text-[11px] text-ink-muted uppercase tracking-wider">
                  STACK
                </span>
                <span className="text-ink">
                  {hero.currently.stack}
                </span>
              </div>

              {/* LAST SHIPPED */}
              <div className="p-3.5 sm:p-4 flex flex-col justify-center gap-1 flex-1">
                <span className="text-[11px] text-ink-muted uppercase tracking-wider">
                  LAST SHIPPED
                </span>
                <span className="text-ink">
                  {hero.currently.lastShipped}
                </span>
              </div>

              {/* BASED IN */}
              <div className="p-3.5 sm:p-4 flex flex-col justify-center gap-1 flex-1">
                <span className="text-[11px] text-ink-muted uppercase tracking-wider">
                  BASED IN
                </span>
                <span className="text-ink">
                  {hero.currently.basedIn}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Social links */}
        <div className="mt-8 md:mt-12">
          <SocialLinks size="sm" />
        </div>
      </div>
    </section>
  );
}
