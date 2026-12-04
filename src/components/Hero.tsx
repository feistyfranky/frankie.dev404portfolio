"use client";

import { useState } from "react";
import Image from "next/image";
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
    <section className="band-dark relative pt-24 pb-16 md:pt-32 md:pb-24 bg-bg text-text">
      {/* Container aligned with Nav (max-w-6xl mx-auto px-4 sm:px-6 lg:px-8) */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-8 flex flex-col items-start text-left">
            <h1 className="text-[32px] sm:text-4xl md:text-[52px] font-semibold tracking-tight leading-[1.08] md:leading-[1.06] text-text mb-5 sm:mb-6">
              {hero.headlinePrefix}{" "}
              <span className="text-accent font-semibold whitespace-nowrap">
                {hero.headlineAccent}
              </span>{" "}
              {hero.headlineSuffix}
            </h1>

            <p className="text-base md:text-lg max-w-2xl text-text mb-7 sm:mb-8 font-normal leading-relaxed">
              {hero.subtitle}
            </p>

            {/* Left-aligned buttons row with gap-3 */}
            <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
              {/* Primary button */}
              <a
                href="#projects"
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 sm:px-5 py-2.5 rounded-md text-xs font-mono font-semibold bg-accent hover:bg-accent-hover text-[#0E0F11] transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <span>View projects →</span>
              </a>

              {/* Secondary button */}
              <button
                type="button"
                onClick={handleCopyEmail}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-md text-xs font-mono font-medium text-text bg-transparent border border-border hover:border-text hover:text-accent transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <span aria-live="polite">
                  {emailCopied ? "Email copied!" : "Email me →"}
                </span>
              </button>
            </div>

            {/* Social links */}
            <div className="mt-8 md:mt-10">
              <SocialLinks />
            </div>
          </div>

          {/* TODO: Replace /portrait-placeholder.png with portrait photo */}
          <div className="hidden lg:block lg:col-span-4">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-md border border-border bg-surface">
              <Image
                src="/portrait-placeholder.png"
                alt="Portrait photo placeholder for Frank Kodi"
                fill
                priority
                sizes="(min-width: 1024px) 360px, 1px"
                className="object-cover"
              />
            </div>
            <p className="mt-2 font-mono text-xs tracking-wide text-muted">
              TODO: Portrait photo
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
