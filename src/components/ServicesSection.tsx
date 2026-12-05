"use client";

import { motion } from "framer-motion";
import { Layout, Server, Rocket } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export default function ServicesSection() {
  const serviceIcons = [Layout, Server, Rocket];

  return (
    <section id="services" className="py-14 sm:py-20 md:py-24 border-t border-white/[0.06] bg-band relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <span className="text-xs font-semibold text-accent uppercase tracking-wider block mb-2 font-mono">
            What I Do
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-ink tracking-tight">
            Services & Expertise
          </h2>
          <p className="text-sm sm:text-base text-ink-muted mt-3 leading-relaxed">
            Everything you need to launch, scale, or modernize your digital products.
          </p>
        </div>

        {/* Services Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {PORTFOLIO_DATA.developer.services.map((service, idx) => {
            const Icon = serviceIcons[idx] || Layout;

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="p-5 sm:p-7 rounded-2xl border border-white/[0.08] bg-surface/90 hover:bg-surface-elevated/90 hover:border-sky-400/30 hover:-translate-y-1 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] hover:shadow-[0_18px_36px_-15px_rgba(2,6,23,0.7)] transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="w-10 h-10 rounded-full bg-sky-400/10 border border-sky-400/20 flex items-center justify-center text-sky-300 group-hover:bg-sky-400/15 group-hover:border-sky-400/35 transition-colors duration-300 mb-4 sm:mb-5">
                    <Icon className="w-5 h-5" />
                  </div>

                  <h3 className="text-lg font-semibold text-ink group-hover:text-sky-300 transition-colors duration-200 mb-2 sm:mb-2.5">
                    {service.title}
                  </h3>

                  <p className="text-[13px] sm:text-sm text-ink-muted leading-relaxed mb-5 sm:mb-6">
                    {service.description}
                  </p>
                </div>

                <div>
                  <span className="text-[11px] font-semibold text-ink-muted uppercase tracking-wider block mb-2.5 font-mono">
                    Key Tools & Capabilities
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {service.skills.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="text-[11px] px-3 py-1 rounded-full bg-white/[0.05] border border-white/[0.06] text-ink/90 font-mono transition-colors hover:bg-white/[0.09] hover:border-sky-400/30"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
