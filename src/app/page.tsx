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
    <div className="relative min-h-dvh overflow-x-clip bg-bg text-text selection:bg-accent selection:text-surface">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2.5 focus:rounded-md focus:bg-accent focus:text-surface focus:font-mono focus:text-xs focus:font-medium focus-visible:outline-2 focus-visible:outline-accent"
      >
        Skip to main content
      </a>

      {/* Header & Navigation */}
      <Navbar />

      <main id="main-content" className="relative bg-bg">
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
