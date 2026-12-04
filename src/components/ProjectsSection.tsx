"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink, CheckCircle2, ArrowUpRight } from "lucide-react";
import { PORTFOLIO_DATA, type Project } from "@/data/portfolio";
import { GithubIcon } from "./SocialIcons";
import Modal from "./Modal";

const CATEGORY_LABELS: Record<string, string> = {
  all: "All Projects",
  web: "Web Platforms",
  fullstack: "Full-Stack",
  mobile: "Mobile",
};

function getLogoBackdropClass(logoBg?: Project["logoBg"]): string {
  if (logoBg === "light") return "bg-surface";
  if (logoBg === "dark") return "bg-text";
  return "bg-bg";
}

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of PORTFOLIO_DATA.projects) {
      counts.set(p.category, (counts.get(p.category) ?? 0) + 1);
    }
    return [
      { id: "all", label: CATEGORY_LABELS.all, count: PORTFOLIO_DATA.projects.length },
      ...Array.from(counts.entries()).map(([id, count]) => ({
        id,
        label: CATEGORY_LABELS[id] ?? id,
        count,
      })),
    ];
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "all") return PORTFOLIO_DATA.projects;
    return PORTFOLIO_DATA.projects.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const useFeaturedHeroCard =
    activeCategory === "all" && filteredProjects.length === 3;

  return (
    <section id="projects" className="py-14 sm:py-20 md:py-24 border-t border-border bg-bg relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <span className="text-xs font-medium text-muted uppercase tracking-wide block mb-2 font-mono">
            Portfolio
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-text tracking-tight">
            Featured Projects
          </h2>
          <p className="text-sm sm:text-base text-muted mt-3 leading-relaxed">
            Real-world applications built for usability, performance, and business growth.
          </p>
        </div>

        {/* Category Filter Tabs */}
        {categories.length > 2 && (
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center justify-center gap-2 mb-8 sm:mb-10 font-mono"
          >
            {categories.map((cat) => {
              const isSelected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`min-h-[40px] sm:min-h-[36px] px-3.5 py-2 sm:py-1.5 rounded-md text-xs border transition-colors cursor-pointer inline-flex items-center gap-2 focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                    isSelected
                      ? "bg-text text-surface border-text font-medium"
                      : "bg-surface text-muted border-border hover:border-text hover:text-text"
                  }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`text-[11px] ${
                      isSelected ? "text-surface" : "text-muted"
                    }`}
                  >
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 md:gap-8">
          {filteredProjects.map((project, idx) => {
            const isFeatured = useFeaturedHeroCard && idx === 0;
            const logoBackdrop = getLogoBackdropClass(project.logoBg);

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.35, delay: (idx % 2) * 0.06 }}
                className={`rounded-lg border border-border bg-surface p-4 sm:p-6 lg:p-7 flex flex-col justify-between transition-colors ${
                  isFeatured ? "md:col-span-2 md:grid md:grid-cols-12 md:gap-7 md:items-center" : ""
                }`}
              >
                {/* Preview Column */}
                {project.image && (
                  <div className={isFeatured ? "md:col-span-6" : ""}>
                    {/* Header Badges (Mobile + Standard Cards) */}
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4 font-mono md:hidden">
                      <span className="text-xs font-normal px-2.5 py-0.5 rounded-md bg-transparent text-muted border border-border">
                        {project.categoryLabel}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-normal px-2.5 py-0.5 rounded-md bg-transparent text-text border border-border">
                        <span className="w-1.5 h-1.5 bg-accent" aria-hidden="true" />
                        {project.badge}
                      </span>
                    </div>

                    {!isFeatured && (
                      <div className="hidden md:flex flex-wrap items-center justify-between gap-2 mb-4 font-mono">
                        <span className="text-xs font-normal px-2.5 py-0.5 rounded-md bg-transparent text-muted border border-border">
                          {project.categoryLabel}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-xs font-normal px-2.5 py-0.5 rounded-md bg-transparent text-text border border-border">
                          <span className="w-1.5 h-1.5 bg-accent" aria-hidden="true" />
                          {project.badge}
                        </span>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      aria-label={`Inspect ${project.title} details`}
                      className={`group/img relative block w-full ${
                        isFeatured
                          ? "aspect-[16/10] md:aspect-[16/11]"
                          : "aspect-[16/10] md:h-48 md:aspect-auto"
                      } mb-4 ${isFeatured ? "md:mb-0" : ""} rounded-md overflow-hidden border border-border bg-bg cursor-pointer text-left focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent`}
                    >
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes={
                          isFeatured
                            ? "(max-width: 767px) calc(100vw - 4rem), 480px"
                            : "(max-width: 767px) calc(100vw - 4rem), 450px"
                        }
                        className="object-cover group-hover/img:scale-[1.03] transition-transform duration-500"
                      />
                    </button>
                  </div>
                )}

                {/* Content Column */}
                <div className={`flex flex-col justify-between h-full ${isFeatured ? "md:col-span-6" : ""}`}>
                  <div>
                    {isFeatured && (
                      <div className="hidden md:flex flex-wrap items-center justify-between gap-2 mb-4 font-mono">
                        <span className="text-xs font-normal px-2.5 py-0.5 rounded-md bg-transparent text-muted border border-border">
                          {project.categoryLabel}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-xs font-normal px-2.5 py-0.5 rounded-md bg-transparent text-text border border-border">
                          <span className="w-1.5 h-1.5 bg-accent" aria-hidden="true" />
                          {project.badge}
                        </span>
                      </div>
                    )}

                    {/* Logo + Title */}
                    <div className="flex items-center gap-3 mb-2.5">
                      {project.logo && (
                        <div
                          className={`w-9 h-9 rounded-md border border-border ${logoBackdrop} p-1 flex items-center justify-center shrink-0 overflow-hidden`}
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
                        <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-text leading-snug">
                          {project.title}
                        </h3>
                      </div>
                    </div>

                    <p className="text-[13px] sm:text-sm text-muted leading-relaxed mb-4">
                      {project.description}
                    </p>

                    {/* Business Impact Box */}
                    <div className="p-3.5 rounded-md bg-bg border border-border mb-4">
                      <div className="text-xs font-medium text-text flex items-center gap-1.5 mb-1 font-mono">
                        <CheckCircle2 className="w-3.5 h-3.5 text-muted shrink-0" />
                        <span>Real-World Impact</span>
                      </div>
                      <p className="text-[13px] sm:text-xs text-muted leading-relaxed">
                        {project.impact}
                      </p>
                    </div>
                  </div>

                  {/* Footer: Tags + Action Links */}
                  <div>
                    <div className="flex flex-wrap gap-1.5 mb-4 pt-3 border-t border-border">
                      {project.tags.slice(0, 4).map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-xs px-2.5 py-0.5 rounded-md bg-transparent text-muted border border-border font-mono"
                        >
                          {tag}
                        </span>
                      ))}
                      {project.tags.length > 4 && (
                        <span className="text-xs px-2 py-0.5 rounded-md bg-transparent text-muted border border-border font-mono">
                          +{project.tags.length - 4}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                      {project.links.demo && (
                        <a
                          href={project.links.demo}
                          target="_blank"
                          rel="noreferrer"
                          className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-[38px] px-4 py-2.5 sm:py-2 rounded-md text-xs font-mono font-medium text-surface bg-accent hover:bg-accent-hover transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                        >
                          <span>Live Preview</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-[38px] px-3.5 py-2.5 sm:py-2 rounded-md text-xs font-mono font-medium text-text bg-surface border border-border hover:border-text hover:text-accent transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                      >
                        <span>Case Study</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>

                      {project.links.github && (
                        <a
                          href={project.links.github}
                          target="_blank"
                          rel="noreferrer"
                          className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-[38px] px-3.5 py-2.5 sm:py-2 rounded-md text-xs font-mono font-medium text-text bg-surface border border-border hover:border-text hover:text-accent transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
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
                <span className="text-xs font-mono text-muted">
                  {selectedProject.tagline}
                </span>
                <div className="flex flex-wrap items-center gap-2.5">
                  {selectedProject.links.demo && (
                    <a
                      href={selectedProject.links.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="min-h-[40px] sm:min-h-0 inline-flex items-center gap-1.5 px-3.5 py-2 sm:py-1.5 rounded-md text-xs font-mono font-medium text-surface bg-accent hover:bg-accent-hover transition-colors focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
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
                <div className="relative w-full aspect-[16/9] rounded-md overflow-hidden border border-border bg-bg">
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
                    className={`w-10 h-10 rounded-md border border-border ${getLogoBackdropClass(
                      selectedProject.logoBg
                    )} p-1 flex items-center justify-center shrink-0 overflow-hidden`}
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
                <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-text">
                  {selectedProject.title}
                </h3>
              </div>

              <p className="text-sm text-muted leading-relaxed">
                {selectedProject.description}
              </p>

              <div className="p-3.5 rounded-md bg-bg border border-border">
                <div className="text-xs font-medium text-text flex items-center gap-1.5 mb-1 font-mono">
                  <CheckCircle2 className="w-3.5 h-3.5 text-muted shrink-0" />
                  <span>Real-World Impact</span>
                </div>
                <p className="text-xs sm:text-sm text-muted leading-relaxed">
                  {selectedProject.impact}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-wide text-muted mb-2">
                  Key Capabilities & Architecture
                </h4>
                <div className="space-y-2">
                  {selectedProject.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-text">
                      <span className="w-1.5 h-1.5 bg-muted mt-2 flex-shrink-0" />
                      <span className="leading-relaxed">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-2">
                {selectedProject.tags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="text-xs px-2.5 py-0.5 rounded-md bg-transparent text-muted border border-border font-mono"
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
