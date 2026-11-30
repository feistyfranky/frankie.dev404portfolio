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
    <section id="projects" className="py-14 sm:py-20 md:py-24 border-t border-[#E8EEF2]/15 bg-[#000412] relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <span className="text-xs font-semibold text-accent uppercase tracking-wider block mb-2 font-mono">
            Portfolio
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight">
            Featured Projects
          </h2>
          <p className="text-sm sm:text-base text-[#E8EEF2] mt-3 leading-relaxed">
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
                  className={`min-h-[40px] sm:min-h-[36px] px-3.5 py-2 sm:py-1.5 rounded-[4px] text-xs border transition-colors cursor-pointer inline-flex items-center gap-2 ${
                    isSelected
                      ? "bg-accent text-[#000412] border-accent font-semibold"
                      : "bg-[#000412] text-[#8A99A8] border-[#E8EEF2]/15 hover:border-accent hover:text-[#E8EEF2]"
                  }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`text-[11px] ${
                      isSelected ? "text-[#000412]/80" : "text-[#8A99A8]/70"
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
            const logoBackdrop =
              project.logoBg === "light" ? "bg-white" : "bg-[#000412]";

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.35, delay: (idx % 2) * 0.06 }}
                className={`rounded-[4px] border border-[#E8EEF2]/15 bg-[#000412] hover:border-accent p-4 sm:p-6 lg:p-7 flex flex-col justify-between transition-all group ${
                  isFeatured ? "md:col-span-2 md:grid md:grid-cols-12 md:gap-7 md:items-center" : ""
                }`}
              >
                {/* Preview Column */}
                {project.image && (
                  <div className={isFeatured ? "md:col-span-6" : ""}>
                    {/* Header Badges (Mobile + Standard Cards) */}
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4 font-mono md:hidden">
                      <span className="text-xs font-medium px-2.5 py-0.5 rounded-[4px] bg-[#000412] text-[#E8EEF2] border border-[#E8EEF2]/20">
                        {project.categoryLabel}
                      </span>
                      <span className="text-xs font-medium px-2.5 py-0.5 rounded-[4px] bg-accent/15 text-accent border border-accent/30">
                        {project.badge}
                      </span>
                    </div>

                    {!isFeatured && (
                      <div className="hidden md:flex flex-wrap items-center justify-between gap-2 mb-4 font-mono">
                        <span className="text-xs font-medium px-2.5 py-0.5 rounded-[4px] bg-[#000412] text-[#E8EEF2] border border-[#E8EEF2]/20">
                          {project.categoryLabel}
                        </span>
                        <span className="text-xs font-medium px-2.5 py-0.5 rounded-[4px] bg-accent/15 text-accent border border-accent/30">
                          {project.badge}
                        </span>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      aria-label={`Inspect ${project.title} details`}
                      className={`relative block w-full ${
                        isFeatured
                          ? "aspect-[16/10] md:aspect-[16/11]"
                          : "aspect-[16/10] md:h-48 md:aspect-auto"
                      } mb-4 ${isFeatured ? "md:mb-0" : ""} rounded-[4px] overflow-hidden border border-[#E8EEF2]/10 bg-[#000412] cursor-pointer text-left focus-visible:outline-none focus-visible:outline-1 focus-visible:outline-accent`}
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
                        className="object-cover group-hover:scale-[1.03] transition-transform duration-500 opacity-90 group-hover:opacity-100"
                      />
                    </button>
                  </div>
                )}

                {/* Content Column */}
                <div className={`flex flex-col justify-between h-full ${isFeatured ? "md:col-span-6" : ""}`}>
                  <div>
                    {isFeatured && (
                      <div className="hidden md:flex flex-wrap items-center justify-between gap-2 mb-4 font-mono">
                        <span className="text-xs font-medium px-2.5 py-0.5 rounded-[4px] bg-[#000412] text-[#E8EEF2] border border-[#E8EEF2]/20">
                          {project.categoryLabel}
                        </span>
                        <span className="text-xs font-medium px-2.5 py-0.5 rounded-[4px] bg-accent/15 text-accent border border-accent/30">
                          {project.badge}
                        </span>
                      </div>
                    )}

                    {/* Logo + Title */}
                    <div className="flex items-center gap-3 mb-2.5">
                      {project.logo && (
                        <div
                          className={`w-9 h-9 rounded-[4px] border border-[#E8EEF2]/15 ${logoBackdrop} p-1 flex items-center justify-center shrink-0 overflow-hidden`}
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
                        <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-accent transition-colors leading-snug">
                          {project.title}
                        </h3>
                      </div>
                    </div>

                    <p className="text-[13px] sm:text-sm text-[#E8EEF2] leading-relaxed mb-4">
                      {project.description}
                    </p>

                    {/* Business Impact Box */}
                    <div className="p-3.5 rounded-[4px] bg-[#000412] border border-[#E8EEF2]/15 mb-4">
                      <div className="text-xs font-semibold text-accent flex items-center gap-1.5 mb-1 font-mono">
                        <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0" />
                        <span>Real-World Impact</span>
                      </div>
                      <p className="text-[13px] sm:text-xs text-[#E8EEF2] leading-relaxed">
                        {project.impact}
                      </p>
                    </div>
                  </div>

                  {/* Footer: Tags + Action Links */}
                  <div>
                    <div className="flex flex-wrap gap-1.5 mb-4 pt-3 border-t border-[#E8EEF2]/15">
                      {project.tags.slice(0, 4).map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-xs px-2.5 py-0.5 rounded-[4px] bg-[#000412] text-[#8A99A8] border border-[#E8EEF2]/15 font-mono"
                        >
                          {tag}
                        </span>
                      ))}
                      {project.tags.length > 4 && (
                        <span className="text-xs px-2 py-0.5 rounded-[4px] bg-[#000412] text-[#8A99A8]/80 border border-[#E8EEF2]/10 font-mono">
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
                          className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-[38px] px-4 py-2.5 sm:py-2 rounded-[4px] text-xs font-semibold text-[#000412] bg-accent hover:opacity-90 active:opacity-80 transition-opacity whitespace-nowrap"
                        >
                          <span>Live Preview</span>
                          <ExternalLink className="w-3.5 h-3.5 text-[#000412]" />
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-[38px] px-3.5 py-2.5 sm:py-2 rounded-[4px] text-xs font-mono font-medium text-[#E8EEF2] hover:text-white bg-[#000412] hover:border-accent active:border-accent border border-[#E8EEF2]/20 transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <span>Case Study</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-accent" />
                      </button>

                      {project.links.github && (
                        <a
                          href={project.links.github}
                          target="_blank"
                          rel="noreferrer"
                          className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-[38px] px-3.5 py-2.5 sm:py-2 rounded-[4px] text-xs font-medium text-[#E8EEF2] hover:text-white bg-[#000412] hover:border-accent active:border-accent border border-[#E8EEF2]/20 transition-colors whitespace-nowrap"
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
                <span className="text-xs font-mono text-[#8A99A8]">
                  {selectedProject.tagline}
                </span>
                <div className="flex flex-wrap items-center gap-2.5">
                  {selectedProject.links.demo && (
                    <a
                      href={selectedProject.links.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="min-h-[40px] sm:min-h-0 inline-flex items-center gap-1.5 px-3.5 py-2 sm:py-1.5 rounded-[4px] text-xs font-semibold text-[#000412] bg-accent hover:opacity-90 transition-opacity"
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
                <div className="relative w-full aspect-[16/9] rounded-[4px] overflow-hidden border border-[#E8EEF2]/15 bg-[#000412]">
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
                    className={`w-10 h-10 rounded-[4px] border border-[#E8EEF2]/15 ${
                      selectedProject.logoBg === "light" ? "bg-white" : "bg-[#000412]"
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
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  {selectedProject.title}
                </h3>
              </div>

              <p className="text-sm text-[#E8EEF2] leading-relaxed">
                {selectedProject.description}
              </p>

              <div className="p-3.5 rounded-[4px] bg-[#000412] border border-[#E8EEF2]/15">
                <div className="text-xs font-semibold text-accent flex items-center gap-1.5 mb-1 font-mono">
                  <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0" />
                  <span>Real-World Impact</span>
                </div>
                <p className="text-xs sm:text-sm text-[#E8EEF2] leading-relaxed">
                  {selectedProject.impact}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-[#8A99A8] mb-2">
                  Key Capabilities & Architecture
                </h4>
                <div className="space-y-2">
                  {selectedProject.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#E8EEF2]">
                      <span className="w-1.5 h-1.5 bg-accent mt-2 flex-shrink-0" />
                      <span className="leading-relaxed">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-2">
                {selectedProject.tags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="text-xs px-2.5 py-0.5 rounded-[4px] bg-[#000412] text-[#8A99A8] border border-[#E8EEF2]/15 font-mono"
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
