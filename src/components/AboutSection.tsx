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
    <section id="about" className="py-20 md:py-28 border-t border-border bg-bg">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
        <h2 className="text-2xl md:text-3xl font-semibold text-text tracking-tight mb-10">
          About
        </h2>

        <div className="p-6 sm:p-8 rounded-md border border-border bg-surface mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm sm:text-base text-text leading-relaxed">
            <p>{PORTFOLIO_DATA.developer.aboutParagraphs[0]}</p>
            <p>{PORTFOLIO_DATA.developer.aboutParagraphs[1]}</p>
          </div>
        </div>

        <div className="divide-y divide-border border-y border-border">
          {PRINCIPLES.map((item) => (
            <div
              key={item.title}
              className="py-6 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-8"
            >
              <div className="md:col-span-4">
                <h3 className="text-base font-semibold tracking-tight text-text">
                  {item.title}
                </h3>
              </div>
              <div className="md:col-span-8">
                <p className="text-sm sm:text-base text-muted leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
