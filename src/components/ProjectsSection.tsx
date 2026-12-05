"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink, CheckCircle2, ArrowUpRight } from "lucide-react";
import { PORTFOLIO_DATA, type Project } from "@/data/portfolio";
import { GithubIcon } from "./SocialIcons";
import Modal from "./Modal";

function getDomainLabel(url?: string): string {
  if (!url) return "";
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const useFeaturedHeroCard = PORTFOLIO_DATA.projects.length === 3;

  return (
    <section id="projects" className="py-14 sm:py-20 md:py-24 border-t border-white/[0.06] bg-band relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-[radial-gradient(ellipse_60%_100%_at_50%_0%,rgba(56,189,248,0.06),transparent)]"
        aria-hidden="true"
      />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-10 sm:mb-14"
        >
          <span className="text-xs font-semibold text-sky-300 uppercase tracking-wider block mb-2 font-mono">
            Portfolio
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-ink tracking-tight">
            Featured Projects
          </h2>
          <p className="text-sm sm:text-base text-ink-muted mt-3 leading-relaxed">
            Real-world applications built for usability, performance, and business growth.
          </p>
        </motion.div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 md:gap-8">
          {PORTFOLIO_DATA.projects.map((project, idx) => {
            const isFeatured = useFeaturedHeroCard && idx === 0;
            const logoBackdrop =
              project.logoBg === "light" ? "bg-white" : "bg-surface-nested";
            const domainLabel = getDomainLabel(project.links.demo);

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.45, delay: (idx % 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className={`rounded-2xl border border-white/[0.08] bg-surface/90 hover:bg-surface-elevated/90 hover:border-sky-400/30 hover:-translate-y-1 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] hover:shadow-[0_18px_40px_-15px_rgba(2,6,23,0.75),inset_0_1px_0_0_rgba(255,255,255,0.06)] p-5 sm:p-6 lg:p-7 flex flex-col justify-between transition-all duration-300 group ${
                  isFeatured ? "md:col-span-2 md:grid md:grid-cols-12 md:gap-7 md:items-center" : ""
                }`}
              >
                {/* Preview Column */}
                {project.image && (
                  <div className={isFeatured ? "md:col-span-6" : ""}>
                    {/* Header Badges (Mobile + Standard Cards) */}
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4 font-mono md:hidden">
                      <span className="text-[11px] font-medium px-3 py-1 rounded-full bg-white/[0.04] text-ink border border-white/[0.08]">
                        {project.categoryLabel}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-medium px-3 py-1 rounded-full bg-mint/10 text-mint border border-mint/25">
                        <span className="w-1.5 h-1.5 rounded-full bg-mint" aria-hidden="true" />
                        {project.badge}
                      </span>
                    </div>

                    {!isFeatured && (
                      <div className="hidden md:flex flex-wrap items-center justify-between gap-2 mb-4 font-mono">
                        <span className="text-[11px] font-medium px-3 py-1 rounded-full bg-white/[0.04] text-ink border border-white/[0.08]">
                          {project.categoryLabel}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-medium px-3 py-1 rounded-full bg-mint/10 text-mint border border-mint/25">
                          <span className="w-1.5 h-1.5 rounded-full bg-mint" aria-hidden="true" />
                          {project.badge}
                        </span>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      aria-label={`Inspect ${project.title} details`}
                      className={`group/img relative block w-full mb-4 ${
                        isFeatured ? "md:mb-0" : ""
                      } rounded-xl overflow-hidden border border-white/[0.08] hover:border-sky-400/45 bg-canvas cursor-pointer text-left transition-all duration-300 focus-visible:outline-none focus-visible:outline-1 focus-visible:outline-sky-300`}
                    >
                      <div className="flex items-center justify-between gap-2 px-3 py-2 bg-surface-nested border-b border-white/[0.06]">
                        <div className="flex items-center gap-1.5" aria-hidden="true">
                          <span className="w-2 h-2 rounded-full bg-white/15" />
                          <span className="w-2 h-2 rounded-full bg-white/15" />
                          <span className="w-2 h-2 rounded-full bg-white/15" />
                        </div>
                        {domainLabel && (
                          <span className="text-[10px] font-mono text-ink-muted truncate">
                            {domainLabel}
                          </span>
                        )}
                      </div>

                      <div className="relative w-full aspect-[16/10] overflow-hidden bg-surface-nested">
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          sizes={
                            isFeatured
                              ? "(max-width: 767px) calc(100vw - 4rem), 480px"
                              : "(max-width: 767px) calc(100vw - 4rem), 450px"
                          }
                          className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-500 opacity-95 group-hover:opacity-100"
                        />
                        <div
                          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-canvas/85 via-canvas/25 to-transparent"
                          aria-hidden="true"
                        />
                        <span className="pointer-events-none absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-canvas/85 backdrop-blur-md border border-white/15 text-[11px] font-mono text-ink opacity-90 sm:opacity-0 sm:translate-y-1 sm:group-hover/img:opacity-100 sm:group-hover/img:translate-y-0 transition-all duration-200">
                          <span>Inspect</span>
                          <ArrowUpRight className="w-3 h-3 text-sky-300" />
                        </span>
                      </div>
                    </button>
                  </div>
                )}

                {/* Content Column */}
                <div className={`flex flex-col justify-between h-full ${isFeatured ? "md:col-span-6" : ""}`}>
                  <div>
                    {isFeatured && (
                      <div className="hidden md:flex flex-wrap items-center justify-between gap-2 mb-4 font-mono">
                        <span className="text-[11px] font-medium px-3 py-1 rounded-full bg-white/[0.04] text-ink border border-white/[0.08]">
                          {project.categoryLabel}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-medium px-3 py-1 rounded-full bg-mint/10 text-mint border border-mint/25">
                          <span className="w-1.5 h-1.5 rounded-full bg-mint" aria-hidden="true" />
                          {project.badge}
                        </span>
                      </div>
                    )}

                    {/* Logo + Title */}
                    <div className="flex items-center gap-3 mb-2.5">
                      {project.logo && (
                        <div
                          className={`w-9 h-9 rounded-xl border border-white/[0.08] ${logoBackdrop} p-1 flex items-center justify-center shrink-0 overflow-hidden`}
                        >
                          <Image
                            src={project.logo}
                            alt={`${project.title} logo`}
                            width={32}
                            height={32}
                            className="w-full h-full object-contain"
                          />
                        </div>
                      )}
                      <div className="min-w-0">
                        <h3 className="text-lg sm:text-xl font-bold text-ink group-hover:text-sky-300 transition-colors duration-200 leading-snug">
                          {project.title}
                        </h3>
                      </div>
                    </div>

                    <p className="text-[13px] sm:text-sm text-ink-muted leading-relaxed mb-4">
                      {project.description}
                    </p>

                    {/* Business Impact Callout (no nested box) */}
                    <div className="border-l-2 border-sky-400/60 pl-3.5 py-0.5 mb-5">
                      <div className="text-[11px] font-semibold text-sky-300 flex items-center gap-1.5 mb-1 font-mono uppercase tracking-wider">
                        <CheckCircle2 className="w-3.5 h-3.5 text-sky-300 shrink-0" />
                        <span>Real-World Impact</span>
                      </div>
                      <p className="text-[13px] sm:text-xs text-ink/90 leading-relaxed">
                        {project.impact}
                      </p>
                    </div>
                  </div>

                  {/* Footer: Action Links */}
                  <div className="pt-4 border-t border-white/[0.07]">
                    <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                      {project.links.demo && (
                        <a
                          href={project.links.demo}
                          target="_blank"
                          rel="noreferrer"
                          className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-[38px] px-5 py-2.5 sm:py-2 rounded-full text-xs font-semibold text-canvas bg-ink hover:bg-white shadow-[0_1px_14px_rgba(244,247,251,0.12)] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 whitespace-nowrap group/cta"
                        >
                          <span>Live Preview</span>
                          <ExternalLink className="w-3.5 h-3.5 text-canvas transition-transform duration-200 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-[38px] px-5 py-2.5 sm:py-2 rounded-full text-xs font-medium text-ink bg-white/[0.04] hover:bg-white/[0.08] border border-white/12 hover:border-sky-400/50 active:scale-[0.98] hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap cursor-pointer group/btn"
                      >
                        <span>Case Study</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-sky-300 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                      </button>

                      {project.links.github && (
                        <a
                          href={project.links.github}
                          target="_blank"
                          rel="noreferrer"
                          className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-[38px] px-5 py-2.5 sm:py-2 rounded-full text-xs font-medium text-ink bg-white/[0.04] hover:bg-white/[0.08] border border-white/12 hover:border-sky-400/50 active:scale-[0.98] hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap"
                        >
                          <GithubIcon className="w-3.5 h-3.5" />
                          <span>Source Code</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Project Case Study Modal */}
        <Modal
          open={selectedProject !== null}
          onClose={() => setSelectedProject(null)}
          title={selectedProject?.title ?? "Project Details"}
          headerLabel={
            selectedProject
              ? `${selectedProject.categoryLabel} · ${selectedProject.badge}`
              : undefined
          }
          footer={
            selectedProject && (
              <>
                <span className="text-xs text-ink-muted">
                  {selectedProject.tagline}
                </span>
                <div className="flex flex-wrap items-center gap-2.5">
                  {selectedProject.links.demo && (
                    <a
                      href={selectedProject.links.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="min-h-[40px] sm:min-h-0 inline-flex items-center gap-1.5 px-4 py-2 sm:py-1.5 rounded-full text-xs font-semibold text-canvas bg-ink hover:bg-white shadow-[0_1px_12px_rgba(244,247,251,0.12)] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200"
                    >
                      <span>Visit Live Site</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </>
            )
          }
        >
          {selectedProject && (
            <div className="space-y-4">
              {selectedProject.image && (
                <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden border border-white/[0.08] bg-surface-nested">
                  <Image
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    fill
                    loading="eager"
                    sizes="(max-width: 768px) 92vw, 720px"
                    className="object-cover"
                  />
                </div>
              )}

              <div className="flex items-center gap-3">
                {selectedProject.logo && (
                  <div
                    className={`w-10 h-10 rounded-xl border border-white/[0.08] ${
                      selectedProject.logoBg === "light" ? "bg-white" : "bg-surface-nested"
                    } p-1 flex items-center justify-center shrink-0 overflow-hidden`}
                  >
                    <Image
                      src={selectedProject.logo}
                      alt={`${selectedProject.title} logo`}
                      width={36}
                      height={36}
                      className="w-full h-full object-contain"
                    />
                  </div>
                )}
                <h3 className="text-xl sm:text-2xl font-bold text-ink">
                  {selectedProject.title}
                </h3>
              </div>

              <p className="text-sm text-ink-muted leading-relaxed">
                {selectedProject.description}
              </p>

              <div className="border-l-2 border-sky-400/60 pl-3.5 py-0.5">
                <div className="text-[11px] font-semibold text-sky-300 flex items-center gap-1.5 mb-1 font-mono uppercase tracking-wider">
                  <CheckCircle2 className="w-3.5 h-3.5 text-sky-300 shrink-0" />
                  <span>Real-World Impact</span>
                </div>
                <p className="text-xs sm:text-sm text-ink leading-relaxed">
                  {selectedProject.impact}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-ink-muted mb-2">
                  Key Capabilities & Architecture
                </h4>
                <div className="space-y-2">
                  {selectedProject.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-ink">
                      <span className="w-1.5 h-1.5 rounded-full bg-sky-400 mt-2 flex-shrink-0" />
                      <span className="leading-relaxed">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-2">
                {selectedProject.tags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="text-[11px] px-3 py-1 rounded-full bg-white/[0.05] border border-white/[0.06] text-ink-muted font-mono"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </Modal>
      </div>
    </section>
  );
}
