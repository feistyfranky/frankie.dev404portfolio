import { PORTFOLIO_DATA } from "@/data/portfolio";

const PRINCIPLES = [
  {
    title: "Clear, Jargon-Free Communication",
    description:
      "You'll always know the status of your project, what's being built, and when it will be delivered.",
  },
  {
    title: "Mobile & User-First Design",
    description:
      "Every page is structured to read clearly, load quickly, and work cleanly across phones, tablets, and desktops.",
  },
  {
    title: "Dependable Code Quality",
    description:
      "Built with modern web standards, accessibility, and clean architecture from day one.",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-16 md:py-24 border-t border-border bg-bg">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
        <p className="font-mono text-xs uppercase tracking-widest text-muted mb-3">
          02 / About
        </p>
        <h2 className="border-t-2 border-text pt-6 text-3xl md:text-5xl font-semibold text-text tracking-tight leading-[1.05] mb-10">
          About
        </h2>

        <div className="max-w-3xl mb-12 space-y-5">
          <p className="text-xl md:text-2xl leading-snug text-text font-normal">
            {PORTFOLIO_DATA.developer.aboutParagraphs[0]}
          </p>
          <p className="text-base leading-relaxed text-text">
            {PORTFOLIO_DATA.developer.aboutParagraphs[1]}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-border">
          {PRINCIPLES.map((item) => (
            <div key={item.title}>
              <h3 className="text-lg font-semibold tracking-tight text-text mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-text leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
