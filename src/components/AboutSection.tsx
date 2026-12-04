"use client";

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
    <section id="about" className="py-14 sm:py-20 md:py-24 border-t border-border bg-bg relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <span className="text-xs font-medium text-muted uppercase tracking-wide block mb-2 font-mono">
            About Me
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-text tracking-tight">
            A developer who cares about your business
          </h2>
          <p className="text-sm sm:text-base text-muted mt-3 leading-relaxed">
            I don&apos;t just write code — I build software that helps companies save time,
            attract customers, and operate more smoothly.
          </p>
        </div>

        {/* Narrative Box */}
        <div className="p-5 sm:p-8 rounded-lg border border-border bg-surface mb-6 sm:mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 text-sm text-text leading-relaxed">
            <p>
              {PORTFOLIO_DATA.developer.aboutParagraphs[0]}
            </p>
            <p>
              {PORTFOLIO_DATA.developer.aboutParagraphs[1]}
            </p>
          </div>
        </div>

        {/* Key Highlights Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8 sm:mb-12">
          {PORTFOLIO_DATA.developer.highlights.map((stat) => (
            <div
              key={stat.label}
              className="p-4 sm:p-5 rounded-lg border border-border bg-surface"
            >
              <span className="text-[11px] font-mono uppercase tracking-wide text-muted block mb-1">
                {stat.label}
              </span>
              <span className="text-xl sm:text-2xl font-medium text-text font-mono block">
                {stat.value}
              </span>
              <span className="text-xs text-muted block mt-1 leading-snug">
                {stat.detail}
              </span>
            </div>
          ))}
        </div>

        {/* Core Principles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {principles.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-5 sm:p-6 rounded-lg bg-surface border border-border flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-md bg-bg border border-border flex items-center justify-center text-text mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-semibold tracking-tight text-text mb-2">
                    {item.title}
                  </h3>
                  <p className="text-[13px] sm:text-sm text-muted leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
