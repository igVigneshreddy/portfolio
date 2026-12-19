import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, FileText } from "lucide-react";
import { NAV_ITEMS } from "../data/portfolioData";
import Magnetic from "./Magnetic";

export default function Navbar({ onOpenResume }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 32);
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(total > 0 ? Math.min(100, (window.scrollY / total) * 100) : 0);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Subtle top scroll progress bar */}
      <div className="fixed top-0 left-0 right-0 h-[2px] bg-white/[0.04] z-[60] pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 transition-[width] duration-100"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <header className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-6 pointer-events-none">
        <nav
          aria-label="Primary Navigation"
          className={`pointer-events-auto mx-auto max-w-6xl rounded-2xl transition-all duration-300 ${
            scrolled
              ? "glass-panel py-2.5 px-4 sm:px-6"
              : "bg-slate-950/35 backdrop-blur-md border border-white/[0.06] py-3 px-4 sm:px-6"
          }`}
        >
          <div className="flex items-center justify-between gap-4">
            {/* Brand */}
            <a
              href="#home"
              className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-lg"
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-violet-500 flex items-center justify-center font-bold text-xs text-slate-950 shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform">
                KV
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-mono text-xs font-semibold tracking-[0.2em] text-white group-hover:text-cyan-300 transition-colors">
                  KARNA VIGNESH
                </span>
                <span className="text-[10px] text-slate-400 hidden sm:block mt-0.5">
                  Data · Code · 3D
                </span>
              </div>
            </a>

            {/* Desktop Nav */}
            <ul className="hidden lg:flex items-center gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className={`relative px-3.5 py-2 rounded-xl text-xs font-medium tracking-wide transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                        isActive ? "text-cyan-300" : "text-slate-300 hover:text-white"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="navActivePill"
                          className="absolute inset-0 rounded-xl bg-white/[0.07] border border-cyan-400/25"
                          transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        />
                      )}
                      <span className="relative z-10">{item.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <Magnetic strength={0.28} maxOffset={8}>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="btn-fluid inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium text-cyan-200 bg-cyan-400/10 border border-cyan-400/35 hover:bg-cyan-400/20 hover:border-[#00e5ff]/75 hover:shadow-[0_0_20px_rgba(0,229,255,0.22)] transition-all"
                >
                  <FileText className="w-3.5 h-3.5" />
                  Resume
                </button>
              </Magnetic>
            </div>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setIsOpen((v) => !v)}
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isOpen}
              className="lg:hidden p-2 rounded-xl bg-white/[0.05] border border-white/10 text-slate-200 hover:text-cyan-300 hover:border-cyan-400/40 transition-colors"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          {/* Mobile Drawer */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.22 }}
                className="lg:hidden overflow-hidden"
              >
                <div className="pt-4 pb-2 mt-3 border-t border-white/10 flex flex-col gap-1.5">
                  {NAV_ITEMS.map((item) => {
                    const isActive = activeId === item.id;
                    return (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        onClick={() => setIsOpen(false)}
                        className={`px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                          isActive
                            ? "bg-cyan-400/12 text-cyan-300 border border-cyan-400/25"
                            : "text-slate-300 hover:text-white hover:bg-white/[0.04]"
                        }`}
                      >
                        {item.label}
                      </a>
                    );
                  })}
                  <button
                    type="button"
                    onClick={() => {
                      setIsOpen(false);
                      onOpenResume();
                    }}
                    className="mt-2 inline-flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium text-slate-950 bg-cyan-400 hover:bg-cyan-300 transition-colors"
                  >
                    <FileText className="w-4 h-4" />
                    Preview Resume
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      </header>
    </>
  );
}
