import { lazy, Suspense } from "react";
import { motion } from "framer-motion";
import { ArrowRight, FileText, Mail, ChevronDown } from "lucide-react";
import { Github, Linkedin } from "./Icons";
import { PROFILE } from "../data/portfolioData";
import Magnetic from "./Magnetic";

const HeroScene = lazy(() => import("./three/HeroScene"));

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      delay: 0.08 * i,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

export default function HeroSection({ onOpenResume }) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center pt-28 pb-16 sm:pt-32 sm:pb-20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
        {/* LEFT COLUMN — Typography & Actions */}
        <div className="lg:col-span-6 xl:col-span-6 space-y-6 text-center lg:text-left z-10">
          <motion.div
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md"
          >
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-200">
              {PROFILE.status}
            </span>
          </motion.div>

          <motion.div custom={1} variants={fadeUp} initial="hidden" animate="visible" className="space-y-2.5">
            <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.3em] text-cyan-400">
              {PROFILE.greeting}
            </p>
            <h1 className="text-4xl sm:text-6xl xl:text-[4.25rem] font-bold tracking-tight leading-[1.04] text-gradient-primary">
              KARNA VIGNESH
            </h1>
          </motion.div>

          <motion.p
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-base sm:text-lg font-medium text-slate-200 tracking-wide"
          >
            {PROFILE.designation}
          </motion.p>

          <motion.p
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-xl mx-auto lg:mx-0"
          >
            {PROFILE.intro}
          </motion.p>

          {/* Primary Actions */}
          <motion.div
            custom={4}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2"
          >
            <Magnetic strength={0.26} maxOffset={10}>
              <a
                href="#projects"
                className="btn-fluid group inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#00e5ff] to-blue-500 text-slate-950 font-semibold text-sm shadow-lg shadow-cyan-500/25 hover:shadow-[0_0_28px_rgba(0,229,255,0.45)] hover:scale-[1.03] active:scale-[0.98] transition-all"
              >
                Explore My Work
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </Magnetic>

            <Magnetic strength={0.26} maxOffset={10}>
              <button
                type="button"
                onClick={onOpenResume}
                className="btn-fluid inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/[0.04] border border-white/12 text-slate-100 font-medium text-sm hover:bg-cyan-400/10 hover:border-[#00e5ff]/55 hover:shadow-[0_0_24px_rgba(0,229,255,0.2)] active:scale-[0.98] transition-all"
              >
                <FileText className="w-4 h-4 text-cyan-300" />
                View / Download Resume
              </button>
            </Magnetic>
          </motion.div>

          {/* Secondary Links */}
          <motion.div
            custom={5}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="flex items-center justify-center lg:justify-start gap-3 pt-3"
          >
            <Magnetic strength={0.3} maxOffset={8}>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="btn-fluid inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-xs font-medium text-slate-300 hover:text-white hover:border-[#00e5ff]/50 hover:bg-cyan-400/10 hover:shadow-[0_0_18px_rgba(0,229,255,0.18)] transition-all"
              >
                <Github className="w-4 h-4" />
                GitHub
              </a>
            </Magnetic>
            <Magnetic strength={0.3} maxOffset={8}>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="btn-fluid inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-xs font-medium text-slate-300 hover:text-white hover:border-violet-400/50 hover:bg-violet-400/10 hover:shadow-[0_0_18px_rgba(139,92,246,0.2)] transition-all"
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </a>
            </Magnetic>
            <Magnetic strength={0.3} maxOffset={8}>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Send Email to Karna Vignesh"
                className="btn-fluid inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-xs font-medium text-slate-300 hover:text-white hover:border-[#00e5ff]/50 hover:bg-blue-400/10 hover:shadow-[0_0_18px_rgba(0,229,255,0.18)] transition-all"
              >
                <Mail className="w-4 h-4" />
                Email
              </a>
            </Magnetic>
          </motion.div>
        </div>

        {/* RIGHT COLUMN — Interactive 3D Centerpiece */}
        <motion.div
          className="lg:col-span-6 xl:col-span-6 relative z-10"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        >
          <Suspense
            fallback={
              <div className="w-full h-[360px] sm:h-[440px] lg:h-[520px] flex items-center justify-center">
                <div className="w-12 h-12 rounded-full border-2 border-cyan-400/30 border-t-cyan-400 animate-spin" />
              </div>
            }
          >
            <HeroScene />
          </Suspense>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        aria-label="Scroll to About section"
        className="mt-10 lg:mt-4 mx-auto inline-flex flex-col items-center gap-1.5 text-slate-400 hover:text-cyan-300 transition-colors"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.28em]">
          Scroll to explore
        </span>
        <ChevronDown className="w-4 h-4 animate-bounce text-cyan-400" />
      </motion.a>
    </section>
  );
}
