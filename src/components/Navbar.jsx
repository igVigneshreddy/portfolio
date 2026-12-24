import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, FileText, Volume2, VolumeX } from "lucide-react";
import { NAV_ITEMS } from "../data/portfolioData";
import { soundEngine } from "../utils/soundEngine";

export default function Navbar({ onOpenResume }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [soundOn, setSoundOn] = useState(() => soundEngine.enabled);

  useEffect(() => {
    return soundEngine.subscribe(setSoundOn);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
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
      {/* Minimal hairline scroll progress */}
      <div className="fixed top-0 left-0 right-0 h-[1.5px] bg-white/[0.04] z-[60] pointer-events-none">
        <div
          className="h-full bg-zinc-100/80 transition-[width] duration-100"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <header className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-6 pointer-events-none">
        <nav
          aria-label="Primary Navigation"
          className={`pointer-events-auto mx-auto max-w-6xl rounded-2xl transition-all duration-300 ${
            scrolled
              ? "studio-panel py-2.5 px-4 sm:px-5"
              : "bg-[#09090b]/60 backdrop-blur-md border border-white/[0.06] py-3 px-4 sm:px-5"
          }`}
        >
          <div className="flex items-center justify-between gap-4">
            {/* Brand */}
            <a
              href="#home"
              className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 rounded-lg"
            >
              <div className="w-7 h-7 rounded-lg bg-zinc-100 flex items-center justify-center font-bold text-[11px] text-zinc-950 group-hover:bg-white transition-colors">
                KV
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-mono text-xs font-semibold tracking-[0.18em] text-zinc-100">
                  KARNA VIGNESH
                </span>
                <span className="text-[10px] text-zinc-500 hidden sm:block mt-0.5">
                  Data · Engineering · 3D
                </span>
              </div>
            </a>

            {/* Desktop Nav */}
            <ul className="hidden lg:flex items-center gap-0.5">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className={`relative px-3.5 py-2 rounded-xl text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 ${
                        isActive ? "text-white" : "text-zinc-400 hover:text-zinc-100"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="navActivePill"
                          className="absolute inset-0 rounded-xl bg-white/[0.07] border border-white/[0.08]"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        />
                      )}
                      <span className="relative z-10">{item.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>

            {/* Desktop CTA + Subtle Sound Toggle */}
            <div className="hidden lg:flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => soundEngine.toggle()}
                aria-label={soundOn ? "Mute ambient sound" : "Enable ambient sound"}
                aria-pressed={soundOn}
                className={`btn-studio inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-[11px] font-mono uppercase tracking-[0.14em] border transition-colors ${
                  soundOn
                    ? "bg-white/[0.08] border-white/[0.18] text-zinc-100"
                    : "bg-white/[0.03] border-white/[0.08] text-zinc-400 hover:text-zinc-200 hover:border-white/[0.14]"
                }`}
              >
                {soundOn ? (
                  <Volume2 className="w-3.5 h-3.5 text-sky-300" />
                ) : (
                  <VolumeX className="w-3.5 h-3.5" />
                )}
                <span>{soundOn ? "Sound" : "Muted"}</span>
              </button>

              <button
                type="button"
                onMouseEnter={() => soundEngine.playHover()}
                onClick={() => {
                  soundEngine.playClick();
                  onOpenResume();
                }}
                className="btn-studio inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-zinc-950 bg-zinc-100 hover:bg-white transition-colors"
              >
                <FileText className="w-3.5 h-3.5" />
                Resume
              </button>
            </div>

            {/* Mobile Sound + Menu Controls */}
            <div className="lg:hidden flex items-center gap-2">
              <button
                type="button"
                onClick={() => soundEngine.toggle()}
                aria-label={soundOn ? "Mute ambient sound" : "Enable ambient sound"}
                aria-pressed={soundOn}
                className={`p-2 rounded-xl border transition-colors ${
                  soundOn
                    ? "bg-white/[0.1] border-white/[0.18] text-sky-300"
                    : "bg-white/[0.05] border-white/[0.08] text-zinc-400 hover:text-white"
                }`}
              >
                {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              </button>

              <button
                type="button"
                onClick={() => setIsOpen((v) => !v)}
                aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={isOpen}
                className="p-2 rounded-xl bg-white/[0.05] border border-white/[0.08] text-zinc-200 hover:text-white transition-colors"
              >
                {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Drawer */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="lg:hidden overflow-hidden"
              >
                <div className="pt-4 pb-2 mt-3 border-t border-white/[0.08] flex flex-col gap-1">
                  {NAV_ITEMS.map((item) => {
                    const isActive = activeId === item.id;
                    return (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        onClick={() => setIsOpen(false)}
                        className={`px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                          isActive
                            ? "bg-white/[0.08] text-white border border-white/[0.1]"
                            : "text-zinc-400 hover:text-white hover:bg-white/[0.04]"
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
                    className="mt-2 inline-flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold text-zinc-950 bg-zinc-100 hover:bg-white transition-colors"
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
