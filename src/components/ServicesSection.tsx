import { PORTFOLIO_DATA } from "@/data/portfolio";

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 md:py-28 border-t border-border bg-bg">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
        <h2 className="text-2xl md:text-3xl font-semibold text-text tracking-tight mb-10">
          Services &amp; Expertise
        </h2>

        <div className="divide-y divide-border border-y border-border">
          {PORTFOLIO_DATA.developer.services.map((service) => (
            <div
              key={service.title}
              className="py-8 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8"
            >
              <div className="md:col-span-4">
                <h3 className="text-base sm:text-lg font-semibold tracking-tight text-text">
                  {service.title}
                </h3>
              </div>

              <div className="md:col-span-8">
                <p className="text-sm sm:text-base text-muted leading-relaxed">
                  {service.description}
                </p>
                <p className="mt-3 font-mono text-xs text-muted">
                  {service.skills.join(", ")}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
