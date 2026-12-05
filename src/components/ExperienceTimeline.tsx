"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Calendar, MapPin, GraduationCap, Award, ExternalLink } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import Modal from "./Modal";

interface PreviewCertificate {
  image: string;
  title: string;
  issuer: string;
}

export default function ExperienceTimeline() {
  const [previewCert, setPreviewCert] = useState<PreviewCertificate | null>(null);
  const [expandedCerts, setExpandedCerts] = useState<Record<string, boolean>>({});

  const toggleCertDescription = (id: string) => {
    setExpandedCerts((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="experience" className="py-14 sm:py-20 md:py-24 border-t border-white/[0.06] bg-canvas relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <span className="text-xs font-semibold text-accent uppercase tracking-wider block mb-2 font-mono">
            Career History
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-ink tracking-tight">
            Work Experience
          </h2>
          <p className="text-sm sm:text-base text-ink-muted mt-3 leading-relaxed">
            A track record of delivering high-impact projects on time and scaling web applications.
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="space-y-5 sm:space-y-6">
          {PORTFOLIO_DATA.experience.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.45, delay: Math.min(idx, 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="p-5 sm:p-6 lg:p-7 rounded-2xl border border-white/[0.08] bg-surface/90 hover:bg-surface-elevated/90 hover:border-sky-400/30 hover:-translate-y-0.5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] transition-all duration-300"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-3">
                <div className="min-w-0">
                  <h3 className="text-lg sm:text-xl font-bold text-ink">
                    {exp.role}
                  </h3>
                  <div className="text-sm font-medium text-sky-300 flex flex-wrap items-center gap-x-2 gap-y-1 mt-1">
                    <span>{exp.company}</span>
                    <span className="hidden sm:inline text-ink-muted" aria-hidden="true">•</span>
                    <span className="text-xs text-ink-muted inline-flex items-center gap-1 font-mono">
                      <MapPin className="w-3 h-3 shrink-0" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-[11px] text-ink bg-white/[0.04] px-3 py-1 rounded-full border border-white/[0.08] w-fit shrink-0 font-mono">
                  <Calendar className="w-3.5 h-3.5 text-sky-300 shrink-0" />
                  <span>{exp.period}</span>
                </div>
              </div>

              {exp.description && (
                <p className="text-[13px] sm:text-sm text-ink-muted leading-relaxed mb-4">
                  {exp.description}
                </p>
              )}

              {/* Achievements */}
              <div className="space-y-2 mb-4">
                {exp.achievements.map((ach, aIdx) => (
                  <div key={aIdx} className="flex items-start gap-2.5 text-[13px] sm:text-xs text-ink">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-400 mt-1.5 flex-shrink-0" />
                    <span className="leading-relaxed">{ach}</span>
                  </div>
                ))}
              </div>

              {/* Skills Tags */}
              <div className="flex flex-wrap gap-1.5 pt-3.5 border-t border-white/[0.07]">
                {exp.techStack.map((tech, tIdx) => (
                  <span
                    key={tIdx}
                    className="text-[11px] px-3 py-1 rounded-full bg-white/[0.05] border border-white/[0.06] text-ink-muted font-mono"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Education Box */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 sm:mt-8"
        >
          <div className="p-5 sm:p-6 rounded-2xl border border-white/[0.08] bg-surface/90 hover:bg-surface-elevated/90 hover:border-sky-400/30 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] transition-all duration-300 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start sm:items-center gap-3.5 min-w-0">
              <div className="w-10 h-10 rounded-full bg-sky-400/10 border border-sky-400/20 flex items-center justify-center text-sky-300 flex-shrink-0">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h4 className="text-base font-bold text-ink">
                  {PORTFOLIO_DATA.education.degree}
                </h4>
                <p className="text-sm text-sky-300 font-medium mt-0.5">
                  {PORTFOLIO_DATA.education.school}
                  {PORTFOLIO_DATA.education.period ? ` • ${PORTFOLIO_DATA.education.period}` : ""}
                </p>
                {PORTFOLIO_DATA.education.description && (
                  <p className="text-[13px] sm:text-xs text-ink-muted mt-1 leading-relaxed">
                    {PORTFOLIO_DATA.education.description}
                  </p>
                )}
              </div>
            </div>

            <div className="text-[11px] text-ink bg-white/[0.04] px-3.5 py-1.5 rounded-full border border-white/[0.08] font-mono shrink-0">
              BSc IT Degree
            </div>
          </div>
        </motion.div>

        {/* Licenses & Certifications */}
        {PORTFOLIO_DATA.certifications && PORTFOLIO_DATA.certifications.length > 0 && (
          <div className="mt-12 sm:mt-14">
            <div className="flex flex-wrap items-end justify-between gap-2 mb-6">
              <div>
                <span className="text-xs font-semibold text-sky-300 uppercase tracking-wider block mb-1 font-mono">
                  Credentials
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-ink tracking-tight flex items-center gap-2">
                  <Award className="w-5 h-5 text-sky-300 shrink-0" />
                  <span>Licenses & Certifications</span>
                </h3>
              </div>
              <span className="text-xs font-mono text-ink-muted">
                {PORTFOLIO_DATA.certifications.length} Credentials
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {PORTFOLIO_DATA.certifications.map((cert, cIdx) => (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.4, delay: (cIdx % 2) * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className="p-5 sm:p-6 rounded-2xl border border-white/[0.08] bg-surface/90 hover:bg-surface-elevated/90 hover:border-sky-400/30 hover:-translate-y-0.5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-start gap-3.5 mb-2">
                      {cert.imageUrl && (
                        <div className="w-12 h-12 rounded-xl border border-white/[0.08] bg-surface-nested/80 p-1.5 flex items-center justify-center shrink-0">
                          <Image
                            src={cert.imageUrl}
                            alt={cert.title}
                            width={44}
                            height={44}
                            className="w-full h-full object-contain"
                          />
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-1.5">
                          <h4 className="text-sm font-semibold text-ink group-hover:text-sky-300 transition-colors duration-200 leading-snug">
                            {cert.title}
                          </h4>
                          {cert.certificateImage ? (
                            <button
                              type="button"
                              onClick={() =>
                                setPreviewCert({
                                  image: cert.certificateImage!,
                                  title: cert.title,
                                  issuer: cert.issuer,
                                })
                              }
                              className="inline-flex items-center justify-center gap-1.5 text-[11px] font-mono text-sky-300 shrink-0 w-fit min-h-[36px] sm:min-h-0 px-3 py-1.5 sm:py-0.5 rounded-full border border-sky-400/30 hover:border-sky-300 active:bg-sky-400/15 bg-sky-400/5 hover:bg-sky-400/10 transition-all cursor-pointer"
                            >
                              <span>View certificate</span>
                              <ExternalLink className="w-3 h-3" />
                            </button>
                          ) : cert.url && cert.url.trim() !== "" ? (
                            <a
                              href={cert.url}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center justify-center gap-1.5 text-[11px] font-mono text-sky-300 shrink-0 w-fit min-h-[36px] sm:min-h-0 px-3 py-1.5 sm:py-0.5 rounded-full border border-sky-400/30 hover:border-sky-300 active:bg-sky-400/15 bg-sky-400/5 hover:bg-sky-400/10 transition-all"
                            >
                              <span>Show credential</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-[11px] font-mono text-ink-muted shrink-0 w-fit px-3 py-0.5 rounded-full border border-white/[0.08] bg-white/[0.04]">
                              <span>Show credential</span>
                              <ExternalLink className="w-3 h-3" />
                            </span>
                          )}
                        </div>

                        <p className="text-xs text-ink-muted mb-1">
                          {cert.issuer}
                        </p>

                        {cert.issueDate && (
                          <p className="text-xs text-ink-muted/80 font-mono">
                            {cert.issueDate}
                          </p>
                        )}
                      </div>
                    </div>

                    {cert.credentialId && (
                      <p className="text-[11px] text-ink-muted/75 font-mono mt-2 break-all">
                        Credential ID: <span className="text-ink">{cert.credentialId}</span>
                      </p>
                    )}

                    {cert.description && (
                      <div className="mt-3 border-t border-white/[0.07] pt-3">
                        <p
                          className={`text-[13px] sm:text-xs text-ink-muted leading-relaxed ${
                            expandedCerts[cert.id] ? "" : "line-clamp-2"
                          }`}
                        >
                          {cert.description}
                        </p>
                        {cert.description.length > 130 && (
                          <button
                            type="button"
                            onClick={() => toggleCertDescription(cert.id)}
                            aria-expanded={Boolean(expandedCerts[cert.id])}
                            className="mt-1.5 text-[11px] font-medium text-sky-300 hover:text-sky-200 transition-colors cursor-pointer"
                          >
                            {expandedCerts[cert.id] ? "Show less" : "Read more"}
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Certificate Preview Modal */}
        <Modal
          open={previewCert !== null}
          onClose={() => setPreviewCert(null)}
          title={previewCert?.title ?? "Verified Certificate Document"}
          headerLabel="Verified Certificate Document"
          footer={
            previewCert && (
              <>
                <span className="text-xs text-ink-muted">
                  {previewCert.issuer} · {previewCert.title}
                </span>
                <a
                  href={previewCert.image}
                  target="_blank"
                  rel="noreferrer"
                  className="min-h-[40px] sm:min-h-0 px-1 -mx-1 text-xs font-medium text-sky-300 hover:text-sky-200 transition-colors inline-flex items-center gap-1.5"
                >
                  <span>Open raw image</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </>
            )
          }
        >
          {previewCert && (
            <div className="relative w-full aspect-[701/494] max-h-[65dvh] overflow-hidden rounded-xl border border-white/[0.08] bg-white">
              <Image
                src={previewCert.image}
                alt={previewCert.title}
                fill
                loading="eager"
                sizes="(max-width: 768px) 94vw, 736px"
                className="object-contain"
              />
            </div>
          )}
        </Modal>
      </div>
    </section>
  );
}
