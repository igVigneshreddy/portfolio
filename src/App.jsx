import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "./components/Navbar";
import LoadingScreen from "./components/LoadingScreen";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import SkillsSection from "./components/SkillsSection";
import ProjectsSection from "./components/ProjectsSection";
import EducationSection from "./components/EducationSection";
import CertificationsSection from "./components/CertificationsSection";
import ContactSection from "./components/ContactSection";
import ResumeModal from "./components/ResumeModal";
import { PROFILE } from "./data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const mainRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const sections = gsap.utils.toArray(".gsap-reveal-section");
      sections.forEach((sec) => {
        gsap.fromTo(
          sec,
          { opacity: 0.01, y: 24, filter: "blur(4px)" },
          {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 0.75,
            ease: "power3.out",
            clearProps: "transform,filter",
            scrollTrigger: {
              trigger: sec,
              start: "top 88%",
              once: true,
            },
          }
        );

        const divider = sec.querySelector(".gsap-hairline");
        if (divider) {
          gsap.fromTo(
            divider,
            { scaleX: 0, transformOrigin: "left center" },
            {
              scaleX: 1,
              duration: 0.9,
              ease: "power3.out",
              scrollTrigger: {
                trigger: sec,
                start: "top 90%",
                once: true,
              },
            }
          );
        }
      });
    }, mainRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <LoadingScreen />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />

      <div className="relative min-h-screen bg-[#09090b] text-zinc-100 overflow-x-clip">
        {/* Clean architectural hairline grid (top-faded, zero GPU overhead) */}
        <div
          aria-hidden="true"
          className="fixed inset-0 pointer-events-none z-0 bg-studio-grid"
        />

        <Navbar onOpenResume={() => setResumeOpen(true)} />

        <main
          ref={mainRef}
          className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8"
        >
          <HeroSection onOpenResume={() => setResumeOpen(true)} />

          <div className="gsap-reveal-section relative">
            <div className="gsap-hairline h-px w-full bg-gradient-to-r from-white/[0.14] via-white/[0.06] to-transparent" />
            <ProjectsSection />
          </div>
          <div className="gsap-reveal-section relative">
            <div className="gsap-hairline h-px w-full bg-gradient-to-r from-white/[0.14] via-white/[0.06] to-transparent" />
            <AboutSection />
          </div>
          <div className="gsap-reveal-section relative">
            <div className="gsap-hairline h-px w-full bg-gradient-to-r from-white/[0.14] via-white/[0.06] to-transparent" />
            <SkillsSection />
          </div>
          <div className="gsap-reveal-section relative">
            <div className="gsap-hairline h-px w-full bg-gradient-to-r from-white/[0.14] via-white/[0.06] to-transparent" />
            <EducationSection />
          </div>
          <div className="gsap-reveal-section relative">
            <div className="gsap-hairline h-px w-full bg-gradient-to-r from-white/[0.14] via-white/[0.06] to-transparent" />
            <CertificationsSection />
          </div>
          <div className="gsap-reveal-section relative">
            <div className="gsap-hairline h-px w-full bg-gradient-to-r from-white/[0.14] via-white/[0.06] to-transparent" />
            <ContactSection />
          </div>
        </main>

        {/* Footer */}
        <footer className="relative z-10 mt-12 border-t border-white/[0.06] bg-[#09090b]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-lg bg-zinc-100 flex items-center justify-center font-bold text-[11px] text-zinc-950">
                KV
              </div>
              <span className="font-mono text-xs text-zinc-400">
                {PROFILE.name} &copy; {new Date().getFullYear()}
              </span>
            </div>

            <div className="flex items-center gap-6 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
              <a href="#home" className="hover:text-zinc-100 transition-colors">
                Top
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-zinc-100 transition-colors"
              >
                GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-zinc-100 transition-colors"
              >
                LinkedIn
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="hover:text-zinc-100 transition-colors"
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
