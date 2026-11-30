import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import ProjectsSection from "@/components/ProjectsSection";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative min-h-dvh overflow-x-clip bg-canvas text-ink selection:bg-accent selection:text-canvas">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2.5 focus:rounded-[4px] focus:bg-accent focus:text-canvas focus:font-mono focus:text-xs focus:font-semibold"
      >
        Skip to main content
      </a>

      {/* Header & Navigation */}
      <Navbar />

      <main id="main-content" className="relative bg-canvas">
        {/* Hero Section */}
        <Hero />

        {/* About Me & Principles */}
        <AboutSection />

        {/* Services & Capabilities */}
        <ServicesSection />

        {/* Real-World Projects Showcase */}
        <ProjectsSection />

        {/* Career Experience & Education */}
        <ExperienceTimeline />

        {/* Contact Form & Availability */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
