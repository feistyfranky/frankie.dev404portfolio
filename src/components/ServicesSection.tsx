import { PORTFOLIO_DATA } from "@/data/portfolio";

export default function ServicesSection() {
  return (
    <section id="services" className="py-16 md:py-24 border-t border-border bg-bg">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
        <p className="font-mono text-xs uppercase tracking-widest text-muted mb-3">
          03 / Services
        </p>
        <h2 className="border-t-2 border-text pt-6 text-3xl md:text-5xl font-semibold text-text tracking-tight leading-[1.05] mb-10">
          Services &amp; Expertise
        </h2>

        <div className="divide-y divide-border">
          {PORTFOLIO_DATA.developer.services.map((service) => (
            <div
              key={service.title}
              className="py-6 first:pt-0 last:pb-0 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8"
            >
              <div className="md:col-span-4">
                <h3 className="text-lg font-semibold tracking-tight text-text">
                  {service.title}
                </h3>
              </div>

              <div className="md:col-span-8">
                <p className="text-base text-text leading-relaxed">
                  {service.description}
                </p>
                <p className="mt-2.5 font-mono text-xs md:text-sm tracking-wide text-muted">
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
