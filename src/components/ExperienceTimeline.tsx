"use client";

import { useState } from "react";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import Modal from "./Modal";

interface PreviewCertificate {
  image: string;
  title: string;
  issuer: string;
}

export default function ExperienceTimeline() {
  const [previewCert, setPreviewCert] = useState<PreviewCertificate | null>(null);

  return (
    <section id="experience" className="py-16 md:py-24 border-t border-border bg-bg">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
        <p className="font-mono text-xs uppercase tracking-widest text-muted mb-3">
          04 / Experience
        </p>
        <h2 className="border-t-2 border-text pt-6 text-3xl md:text-5xl font-semibold text-text tracking-tight leading-[1.05] mb-10">
          Work Experience
        </h2>

        {/* Roles List */}
        <div className="divide-y divide-border">
          {PORTFOLIO_DATA.experience.map((exp) => (
            <div
              key={`${exp.company}-${exp.period}`}
              className="py-6 first:pt-0 last:pb-0 grid grid-cols-1 md:grid-cols-4 gap-3 md:gap-8"
            >
              <div className="md:col-span-1 font-mono text-xs md:text-sm tracking-wide text-muted space-y-1">
                <div>{exp.period}</div>
                <div>{exp.location}</div>
              </div>

              <div className="md:col-span-3">
                <h3 className="text-lg font-semibold tracking-tight text-text">
                  {exp.role}
                </h3>
                <p className="text-sm font-medium text-text mt-0.5 mb-3">
                  {exp.company}
                </p>

                {exp.description && (
                  <p className="text-base text-text leading-relaxed mb-3">
                    {exp.description}
                  </p>
                )}

                <ul className="space-y-1.5 mb-4">
                  {exp.achievements.map((ach, aIdx) => (
                    <li
                      key={aIdx}
                      className="flex items-start gap-3 text-base text-text leading-relaxed"
                    >
                      <span
                        className="w-3 h-[2px] bg-accent mt-[12px] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{ach}</span>
                    </li>
                  ))}
                </ul>

                <p className="font-mono text-xs md:text-sm tracking-wide text-muted">
                  {exp.techStack.join(", ")}
                </p>
              </div>
            </div>
          ))}

          {/* Education Row */}
          <div className="py-6 last:pb-0 grid grid-cols-1 md:grid-cols-4 gap-3 md:gap-8">
            <div className="md:col-span-1 font-mono text-xs md:text-sm tracking-wide text-muted">
              Education · BSc IT Degree
            </div>

            <div className="md:col-span-3">
              <h3 className="text-lg font-semibold tracking-tight text-text">
                {PORTFOLIO_DATA.education.degree}
              </h3>
              <p className="text-sm font-medium text-text mt-0.5 mb-2">
                {PORTFOLIO_DATA.education.school}
                {PORTFOLIO_DATA.education.period ? ` · ${PORTFOLIO_DATA.education.period}` : ""}
              </p>
              {PORTFOLIO_DATA.education.description && (
                <p className="text-base text-text leading-relaxed">
                  {PORTFOLIO_DATA.education.description}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Licenses & Certifications */}
        {PORTFOLIO_DATA.certifications && PORTFOLIO_DATA.certifications.length > 0 && (
          <div className="mt-16 md:mt-20">
            <p className="font-mono text-xs uppercase tracking-widest text-muted mb-3">
              05 / Credentials
            </p>
            <h3 className="border-t-2 border-text pt-6 text-3xl md:text-5xl font-semibold text-text tracking-tight leading-[1.05] mb-10">
              Licenses &amp; Certifications
            </h3>

            <div className="divide-y divide-border">
              {PORTFOLIO_DATA.certifications.map((cert) => (
                <div
                  key={cert.id}
                  className="py-6 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-6"
                >
                  <div className="min-w-0">
                    <div className="text-lg font-semibold tracking-tight text-text">
                      {cert.title}
                    </div>
                    <div className="font-mono text-xs md:text-sm tracking-wide text-muted mt-0.5">
                      {cert.issuer}
                      {cert.issueDate ? ` · ${cert.issueDate}` : ""}
                    </div>
                  </div>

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
                      className="font-mono text-xs md:text-sm tracking-wide text-text underline underline-offset-4 hover:text-accent transition-colors duration-150 shrink-0 w-fit cursor-pointer focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-md"
                    >
                      View ↗
                    </button>
                  ) : cert.url && cert.url.trim() !== "" ? (
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono text-xs md:text-sm tracking-wide text-text underline underline-offset-4 hover:text-accent transition-colors duration-150 shrink-0 w-fit focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-md"
                    >
                      View ↗
                    </a>
                  ) : null}
                </div>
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
                <span className="text-xs font-mono text-muted">
                  {previewCert.issuer} · {previewCert.title}
                </span>
                <a
                  href={previewCert.image}
                  target="_blank"
                  rel="noreferrer"
                  className="min-h-[40px] sm:min-h-0 px-1 -mx-1 text-xs font-mono text-text underline underline-offset-4 hover:text-accent transition-colors duration-150 inline-flex items-center gap-1.5 focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-md"
                >
                  <span>Open raw image</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </>
            )
          }
        >
          {previewCert && (
            <div className="relative w-full aspect-[701/494] max-h-[65dvh] overflow-hidden rounded-md border border-border bg-surface">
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
