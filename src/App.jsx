import { lazy, Suspense, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import LoadingScreen from "./components/LoadingScreen";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import SkillsSection from "./components/SkillsSection";
import ProjectsSection from "./components/ProjectsSection";
import EducationSection from "./components/EducationSection";
import CertificationsSection from "./components/CertificationsSection";
import InterestsSection from "./components/InterestsSection";
import ContactSection from "./components/ContactSection";
import CustomCursor from "./components/CustomCursor";
import CyberBackgroundLayer from "./components/CyberBackgroundLayer";
import ResumeModal from "./components/ResumeModal";
import { PROFILE } from "./data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

const BackgroundCanvas = lazy(() => import("./components/three/BackgroundCanvas"));

export default function App() {
  const [loading, setLoading] = useState(true);
  const [resumeOpen, setResumeOpen] = useState(false);
  const mainRef = useRef(null);

  useEffect(() => {
    if (loading) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const sections = gsap.utils.toArray(".gsap-reveal-section");
      sections.forEach((sec) => {
        gsap.fromTo(
          sec,
          { opacity: 0.01, y: 26 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: sec,
              start: "top 86%",
              once: true,
            },
          }
        );
      });
    }, mainRef);

    return () => ctx.revert();
  }, [loading]);

  return (
    <>
      <CustomCursor />
      {loading && <LoadingScreen onFinished={() => setLoading(false)} />}
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />

      <div className="relative min-h-screen bg-[#03050d] text-slate-100 overflow-x-clip">
        {/* Interactive Three.js Background */}
        <Suspense fallback={null}>
          <BackgroundCanvas />
        </Suspense>

        {/* Dynamic Scrolling Code, Morse Texture & Electric Cyan Cursor Reveal Field */}
        <CyberBackgroundLayer />

        {/* Subtle ambient lighting layers */}
        <div
          aria-hidden="true"
          className="fixed top-[22%] right-[-12%] w-[420px] h-[420px] rounded-full bg-violet-600/[0.06] blur-[120px] pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="fixed bottom-[15%] left-[-12%] w-[460px] h-[460px] rounded-full bg-cyan-500/[0.06] blur-[130px] pointer-events-none"
        />

        <Navbar onOpenResume={() => setResumeOpen(true)} />

        <main
          ref={mainRef}
          className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8"
        >
          <HeroSection onOpenResume={() => setResumeOpen(true)} />

          <div className="gsap-reveal-section">
            <AboutSection />
          </div>
          <div className="gsap-reveal-section">
            <SkillsSection />
          </div>
          <div className="gsap-reveal-section">
            <ProjectsSection />
          </div>
          <div className="gsap-reveal-section">
            <EducationSection />
          </div>
          <div className="gsap-reveal-section">
            <CertificationsSection />
          </div>
          <div className="gsap-reveal-section">
            <InterestsSection />
          </div>
          <div className="gsap-reveal-section">
            <ContactSection />
          </div>
        </main>

        {/* Footer */}
        <footer className="relative z-10 mt-16 border-t border-white/[0.07] bg-[#03050d]/80 backdrop-blur-md">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-cyan-400 to-violet-500 flex items-center justify-center font-bold text-[11px] text-slate-950">
                KV
              </div>
              <span className="font-mono text-xs text-slate-300">
                {PROFILE.name} &copy; {new Date().getFullYear()}
              </span>
            </div>

            <div className="flex items-center gap-6 font-mono text-[11px] uppercase tracking-wider text-slate-400">
              <a href="#home" className="hover:text-cyan-300 transition-colors">
                Top
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-cyan-300 transition-colors"
              >
                GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-cyan-300 transition-colors"
              >
                LinkedIn
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="hover:text-cyan-300 transition-colors"
              >
                Email
              </a>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
