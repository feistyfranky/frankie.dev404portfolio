"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Copy, Check } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { copyToClipboard } from "@/lib/clipboard";
import AuroraWave from "./AuroraWave";
import SocialLinks from "./SocialLinks";

const HERO_EASE = [0.22, 1, 0.36, 1] as const;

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
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: HERO_EASE }}
            className="inline-flex items-center gap-2.5 text-xs font-mono text-ink-muted mb-4 sm:mb-5"
          >
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-mint opacity-65" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-mint" />
            </span>
            <span>{PORTFOLIO_DATA.developer.statusText}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05, ease: HERO_EASE }}
            className="text-[32px] sm:text-4xl md:text-[54px] font-semibold tracking-tight leading-[1.08] md:leading-[1.05] text-ink mb-5 sm:mb-6 max-w-[20ch]"
          >
            {hero.headlinePrefix}{" "}
            <span className="bg-gradient-to-r from-sky-300 via-cyan-200 to-indigo-300 bg-clip-text text-transparent font-medium">
              {hero.headlineAccent}
            </span>
            {hero.headlineSuffix ? ` ${hero.headlineSuffix}` : ""}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1, ease: HERO_EASE }}
            className="text-[15px] sm:text-base md:text-lg max-w-xl text-ink/85 mb-7 sm:mb-8 font-normal leading-relaxed"
          >
            {hero.subtitle}
          </motion.p>

          {/* Left-aligned buttons row with gap-3 */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.16, ease: HERO_EASE }}
            className="flex flex-wrap items-center gap-3 w-full sm:w-auto"
          >
            {/* Primary CTA: Crisp Platinum Ivory */}
            <a
              href="#projects"
              className="group flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 min-h-[44px] px-6 py-2.5 rounded-full text-xs sm:text-[13px] font-semibold bg-ink hover:bg-white text-canvas shadow-[0_1px_18px_rgba(244,247,251,0.14)] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:outline-1 focus-visible:outline-accent"
            >
              <span>View projects</span>
              <span className="inline-block transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true">→</span>
            </a>

            {/* Secondary button: honest copy-to-clipboard action */}
            <button
              type="button"
              onClick={handleCopyEmail}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-full text-xs sm:text-[13px] font-medium text-ink bg-white/[0.04] border border-white/12 hover:border-sky-400/50 hover:bg-white/[0.08] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:outline-1 focus-visible:outline-accent"
            >
              {emailCopied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-mint shrink-0" />
                  <span aria-live="polite" className="text-mint">Email copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-sky-300 shrink-0" />
                  <span aria-live="polite">Copy email</span>
                </>
              )}
            </button>
          </motion.div>
        </div>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.22, ease: HERO_EASE }}
          className="mt-8 md:mt-10"
        >
          <SocialLinks size="sm" />
        </motion.div>
      </div>
    </section>
  );
}
