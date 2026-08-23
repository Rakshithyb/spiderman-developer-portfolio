import Hero from "@/components/Hero";
import BehindTheMaskSection from "@/components/BehindTheMaskSection";
import ProjectsSection from "@/components/ProjectsSection";
import HowIBuildSection from "@/components/HowIBuildSection";
import LetsBuildSection from "@/components/LetsBuildSection";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-between bg-[#030a16] text-[#F5F5F5] selection:bg-[#FF3B30] selection:text-white overflow-x-hidden">
      {/* Global Seamless Continuous Backdrop (Zero Lines, 100% Seamless Top-to-Bottom Canvas) */}
      <div className="fixed inset-0 bg-[#030a16] pointer-events-none -z-20" />
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_center,rgba(14,165,233,0.25)_0%,rgba(255,59,48,0.12)_55%,transparent_90%)] pointer-events-none -z-10" />

      {/* Cinematic Spider-Man Canvas Hero */}
      <Hero />

      {/* "BEHIND THE MASK" Professional Introduction Section */}
      <BehindTheMaskSection />

      {/* 01 / WHAT I BUILD — Real Projects, Certificates & Tech Stack Showcase */}
      <ProjectsSection />

      {/* 02 / HOW I BUILD — Technical Capabilities Grid */}
      <HowIBuildSection />

      {/* 03 / LET'S BUILD SOMETHING — Transition Section */}
      <LetsBuildSection />

      {/* Encrypted Channel Contact Section */}
      <ContactSection />
    </main>
  );
}
