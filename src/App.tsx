import { AnimatePresence } from "framer-motion";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
// import { CustomCursor } from "@/components/CustomCursor";
import { Navbar } from "@/components/Navbar";
import { PageTransition } from "@/components/PageTransition";
import { HeroSection } from "@/sections/HeroSection";
import { AboutSection } from "@/sections/AboutSection";
import { ProjectsSection } from "@/sections/ProjectsSection";
import { SkillsSection } from "@/sections/SkillsSection";
import { TimelineSection } from "@/sections/TimelineSection";
import { ContactSection } from "@/sections/ContactSection";
import { Footer } from "@/sections/Footer";

export default function App() {
  return (
    <SmoothScrollProvider>
      <div className="relative min-h-screen bg-slate-950 text-slate-50 overflow-hidden">
        <div className="pointer-events-none fixed inset-0 bg-radial-glow opacity-70" />
        <div className="pointer-events-none fixed inset-0 bg-gradient-to-b from-sky-500/5 via-transparent to-fuchsia-500/5 animate-gradient-x bg-[length:200%_200%]" />
        {/* <CustomCursor /> */}
        <Navbar />
        <AnimatePresence mode="wait">
          <PageTransition key="home">
            <main className="relative z-10">
              <HeroSection />
              <AboutSection />
              <ProjectsSection />
              <SkillsSection />
              <TimelineSection />
              <ContactSection />
              <Footer />
            </main>
          </PageTransition>
        </AnimatePresence>
      </div>
    </SmoothScrollProvider>
  );
}

