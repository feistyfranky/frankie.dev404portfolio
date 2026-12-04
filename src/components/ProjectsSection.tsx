import Image from "next/image";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-16 md:py-24 bg-bg">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="font-mono text-xs uppercase tracking-widest text-muted mb-3">
          01 / Work
        </p>
        <h2 className="border-t-2 border-text pt-6 text-3xl md:text-5xl font-semibold text-text tracking-tight leading-[1.05] mb-10 text-left">
          Featured Projects
        </h2>

        <div className="divide-y divide-border">
          {PORTFOLIO_DATA.projects.map((project, idx) => (
            <article
              key={project.id}
              className="py-6 md:py-8 first:pt-0 last:pb-0 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-center"
            >
              {project.image && (
                <div
                  className={`md:col-span-6 ${
                    idx % 2 === 1 ? "md:order-2" : ""
                  }`}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-md border border-border bg-surface">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 767px) calc(100vw - 2rem), 480px"
                      className="object-cover"
                    />
                  </div>
                </div>
              )}

              <div
                className={`text-left ${
                  project.image ? "md:col-span-6" : "md:col-span-12"
                } ${idx % 2 === 1 && project.image ? "md:order-1" : ""}`}
              >
                <h3 className="text-lg font-semibold tracking-tight text-text mb-2">
                  {project.title}
                </h3>

                <p className="text-base text-text leading-relaxed mb-4">
                  {project.description}
                </p>

                <p className="font-mono text-xs md:text-sm tracking-wide text-muted mb-5">
                  {project.tags.join(", ")}
                </p>

                <div className="flex flex-wrap items-center gap-5 font-mono text-xs md:text-sm tracking-wide">
                  {project.links.demo && (
                    <a
                      href={project.links.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="text-text underline underline-offset-4 hover:text-accent transition-colors duration-150 focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-md"
                    >
                      Live ↗
                    </a>
                  )}
                  {project.links.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noreferrer"
                      className="text-text underline underline-offset-4 hover:text-accent transition-colors duration-150 focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-md"
                    >
                      Code ↗
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
