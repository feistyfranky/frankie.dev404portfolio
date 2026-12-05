"use client";

import { motion } from "framer-motion";
import { MessageSquare, Smartphone, ShieldCheck } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export default function AboutSection() {
  const principles = [
    {
      icon: MessageSquare,
      title: "Clear, Jargon-Free Communication",
      description: "I speak plain English, not developer riddles. You'll always know the status of your project, what's being built, and when it will be delivered."
    },
    {
      icon: Smartphone,
      title: "Mobile & User-First Design",
      description: "Over 60% of web traffic is mobile. Every page is crafted to look stunning, load fast, and feel effortless on phones, tablets, and desktops."
    },
    {
      icon: ShieldCheck,
      title: "Reliable & Scalable Quality",
      description: "Built using modern industry standards with security, accessibility, and high performance from day one, so your application is built to last."
    }
  ];

  return (
    <section id="about" className="py-14 sm:py-20 md:py-24 border-t border-white/[0.06] bg-canvas relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <span className="text-xs font-semibold text-accent uppercase tracking-wider block mb-2 font-mono">
            About Me
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-ink tracking-tight">
            A developer who cares about your business
          </h2>
          <p className="text-sm sm:text-base text-ink-muted mt-3 leading-relaxed">
            I don&apos;t just write code — I build software that helps companies save time,
            attract customers, and operate more smoothly.
          </p>
        </div>

        {/* Narrative Box */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="p-5 sm:p-8 rounded-2xl border border-white/[0.08] bg-surface/90 hover:border-sky-400/25 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] transition-colors duration-300 mb-6 sm:mb-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 text-sm text-ink leading-relaxed">
            <p>
              {PORTFOLIO_DATA.developer.aboutParagraphs[0]}
            </p>
            <p>
              {PORTFOLIO_DATA.developer.aboutParagraphs[1]}
            </p>
          </div>
        </motion.div>

        {/* Key Highlights Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8 sm:mb-12">
          {PORTFOLIO_DATA.developer.highlights.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="p-4 sm:p-5 rounded-2xl border border-white/[0.08] bg-surface/90 hover:bg-surface-elevated/90 hover:border-sky-400/30 hover:-translate-y-0.5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] transition-all duration-300"
            >
              <span className="text-[11px] font-mono uppercase tracking-wider text-ink-muted block mb-1">
                {stat.label}
              </span>
              <span className="text-xl sm:text-2xl font-bold tracking-tight inline-block bg-gradient-to-br from-sky-300 via-cyan-200 to-indigo-300 bg-clip-text text-transparent">
                {stat.value}
              </span>
              <span className="text-xs text-ink-muted block mt-1 leading-snug">
                {stat.detail}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Core Principles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {principles.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="p-5 sm:p-6 rounded-2xl bg-surface/90 hover:bg-surface-elevated/90 border border-white/[0.08] hover:border-sky-400/30 hover:-translate-y-1 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="w-10 h-10 rounded-full bg-sky-400/10 border border-sky-400/20 flex items-center justify-center text-sky-300 group-hover:bg-sky-400/15 group-hover:border-sky-400/35 transition-colors duration-300 mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-semibold text-ink group-hover:text-sky-300 transition-colors duration-200 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-[13px] sm:text-sm text-ink-muted leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
