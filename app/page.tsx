import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ExperienceSection from "@/components/ExperienceSection";
import ProjectsSection from "@/components/ProjectsSection";
import SkillsSection from "@/components/SkillsSection";
import ContactSection from "@/components/ContactSection";

const Separator = () => (
  <div className="max-w-7xl mx-auto px-6">
    <div className="section-separator" />
  </div>
);

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <Separator />
        <ExperienceSection />
        <Separator />
        <ProjectsSection />
        <Separator />
        <SkillsSection />
        <Separator />
        <ContactSection />
      </main>
      <footer className="border-t border-white/[0.06] py-8 px-6 mt-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono text-xs text-text-muted">
            © {new Date().getFullYear()} Sai Kolla — Built with Next.js &amp; Framer Motion
          </p>
          <p className="font-mono text-xs text-text-muted">
            <span className="text-gradient-violet">SK</span> / portfolio
          </p>
        </div>
      </footer>
    </>
  );
}
