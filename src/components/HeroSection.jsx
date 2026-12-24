import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, FileText, Mail, ArrowDown, Sparkles } from "lucide-react";
import { Github, Linkedin } from "./Icons";
import { PROFILE, SHOWCASE_MEDIA } from "../data/portfolioData";
import { soundEngine } from "../utils/soundEngine";

const ParticleBustScene = lazy(() => import("./three/ParticleBustScene"));

// Independent staggered multidirectional parallax config for the 4 flanking artworks
const FRAME_LAYOUTS = [
  {
    posClass: "top-6 left-1 sm:left-2 xl:left-3",
    sizeClass: "w-32 sm:w-36 xl:w-40 aspect-[16/10]",
    baseRotate: -4.2,
    depthX: -18,
    depthY: -14,
    rotFactor: 4.5,
    lerp: 0.065,
    floatDelay: 0,
  },
  {
    posClass: "top-4 right-0 sm:-right-2 xl:-right-4",
    sizeClass: "w-32 sm:w-36 xl:w-40 aspect-[16/10]",
    baseRotate: 4.0,
    depthX: 22,
    depthY: -17,
    rotFactor: -4.0,
    lerp: 0.05,
    floatDelay: 0.8,
  },
  {
    posClass: "bottom-12 left-1 sm:left-3 xl:left-4",
    sizeClass: "w-32 sm:w-36 xl:w-40 aspect-[16/10]",
    baseRotate: 3.2,
    depthX: -16,
    depthY: 18,
    rotFactor: -3.5,
    lerp: 0.045,
    floatDelay: 1.5,
  },
  {
    posClass: "bottom-10 right-0 sm:-right-2 xl:-right-4",
    sizeClass: "w-32 sm:w-36 xl:w-40 aspect-[16/10]",
    baseRotate: -3.6,
    depthX: 18,
    depthY: 15,
    rotFactor: 4.2,
    lerp: 0.058,
    floatDelay: 2.1,
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20, filter: "blur(6px)" },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.72,
      delay: 0.08 * i,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

export default function HeroSection({ onOpenResume }) {
  const [hoveredAccent, setHoveredAccent] = useState(null);
  const frameRefs = useRef([]);
  const targetMouse = useRef({ x: 0, y: 0 });
  const frameStates = useRef(FRAME_LAYOUTS.map(() => ({ x: 0, y: 0, rx: 0, ry: 0 })));

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const onMouseMove = (e) => {
      targetMouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouse.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };

    let rafId = 0;
    const start = performance.now();

    const animate = (now) => {
      const elapsed = (now - start) * 0.001;
      const mx = targetMouse.current.x;
      const my = targetMouse.current.y;

      FRAME_LAYOUTS.forEach((cfg, idx) => {
        const el = frameRefs.current[idx];
        if (!el) return;
        const st = frameStates.current[idx];

        const floatY = Math.sin(elapsed * 1.05 + cfg.floatDelay) * 5.5;
        const floatX = Math.cos(elapsed * 0.8 + cfg.floatDelay) * 3.0;

        const goalX = mx * cfg.depthX + floatX;
        const goalY = my * cfg.depthY + floatY;
        const goalRx = -my * cfg.rotFactor;
        const goalRy = mx * cfg.rotFactor;

        st.x += (goalX - st.x) * cfg.lerp;
        st.y += (goalY - st.y) * cfg.lerp;
        st.rx += (goalRx - st.rx) * cfg.lerp;
        st.ry += (goalRy - st.ry) * cfg.lerp;

        el.style.transform = `translate3d(${st.x.toFixed(2)}px, ${st.y.toFixed(
          2
        )}px, 0) rotate(${cfg.baseRotate}deg) perspective(700px) rotateX(${st.rx.toFixed(
          2
        )}deg) rotateY(${st.ry.toFixed(2)}deg)`;
      });

      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    rafId = requestAnimationFrame(animate);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-[94vh] flex flex-col justify-center pt-28 pb-12 sm:pt-32 sm:pb-14"
    >
      {/* Diffused upper-right gallery atmospheric light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(244,244,245,0.07)_0%,rgba(56,189,248,0.035)_38%,transparent_70%)] blur-3xl"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
        {/* LEFT COLUMN — Editorial Typography & Actions */}
        <div className="lg:col-span-6 space-y-6 text-center lg:text-left z-20">
          <motion.div
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08]"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.75)]" />
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-300">
              {PROFILE.status}
            </span>
          </motion.div>

          <motion.div
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="space-y-3"
          >
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-zinc-400">
              {PROFILE.name} — {PROFILE.designation}
            </p>
            <h1 className="text-4xl sm:text-5xl xl:text-[3.7rem] font-semibold tracking-[-0.032em] leading-[1.05] text-white">
              Build worlds people feel,{" "}
              <span className="text-zinc-400">
                backed by data that makes sense.
              </span>
            </h1>
          </motion.div>

          <motion.p
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-xl mx-auto lg:mx-0"
          >
            {PROFILE.intro}
          </motion.p>

          {/* Primary Actions */}
          <motion.div
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1"
          >
            <a
              href="#projects"
              onMouseEnter={() => soundEngine.playHover()}
              onClick={() => soundEngine.playClick()}
              className="btn-studio group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-zinc-100 hover:bg-white text-zinc-950 font-semibold text-sm shadow-[0_12px_32px_-12px_rgba(255,255,255,0.35)]"
            >
              Enter Gallery
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </a>

            <button
              type="button"
              onMouseEnter={() => soundEngine.playHover()}
              onClick={() => {
                soundEngine.playClick();
                onOpenResume();
              }}
              className="btn-studio inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.1] hover:border-white/[0.2] text-zinc-100 font-medium text-sm"
            >
              <FileText className="w-4 h-4 text-zinc-400" />
              View Resume
            </button>
          </motion.div>

          {/* Secondary Links */}
          <motion.div
            custom={4}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="flex items-center justify-center lg:justify-start gap-2.5 pt-2"
          >
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              onMouseEnter={() => soundEngine.playHover()}
              className="btn-studio inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-transparent hover:bg-white/[0.05] border border-white/[0.08] hover:border-white/[0.16] text-xs font-medium text-zinc-400 hover:text-white"
            >
              <Github className="w-3.5 h-3.5" />
              GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              onMouseEnter={() => soundEngine.playHover()}
              className="btn-studio inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-transparent hover:bg-white/[0.05] border border-white/[0.08] hover:border-white/[0.16] text-xs font-medium text-zinc-400 hover:text-white"
            >
              <Linkedin className="w-3.5 h-3.5" />
              LinkedIn
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Send Email to Karna Vignesh"
              onMouseEnter={() => soundEngine.playHover()}
              className="btn-studio inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-transparent hover:bg-white/[0.05] border border-white/[0.08] hover:border-white/[0.16] text-xs font-medium text-zinc-400 hover:text-white"
            >
              <Mail className="w-3.5 h-3.5" />
              Email
            </a>
          </motion.div>
        </div>

        {/* RIGHT COLUMN — GPU Particle Bust + 4 Floating Parallax Artworks */}
        <motion.div
          className="lg:col-span-6 relative z-10"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="relative mx-auto max-w-[540px] lg:max-w-none">
            {/* 4 Flanking Gallery Frames with Staggered Multidirectional Parallax */}
            <div className="hidden sm:block pointer-events-none absolute inset-0 z-30">
              {SHOWCASE_MEDIA.heroFrames.map((frame, idx) => {
                const layout = FRAME_LAYOUTS[idx];
                return (
                  <a
                    key={frame.id}
                    href="#projects"
                    ref={(el) => {
                      frameRefs.current[idx] = el;
                    }}
                    onMouseEnter={() => {
                      soundEngine.playHover();
                      setHoveredAccent(frame.accent);
                    }}
                    onMouseLeave={() => setHoveredAccent(null)}
                    onClick={() => soundEngine.playClick()}
                    aria-label={`Explore ${frame.title}`}
                    style={{ transform: `rotate(${layout.baseRotate}deg)` }}
                    className={`pointer-events-auto group absolute ${layout.posClass} ${layout.sizeClass} rounded-xl p-[3px] bg-gradient-to-br from-white/[0.22] via-white/[0.06] to-transparent shadow-[0_24px_48px_-16px_rgba(0,0,0,0.95)] transition-opacity duration-500 opacity-75 hover:opacity-100 hover:z-30 will-change-transform`}
                  >
                    <div className="relative w-full h-full rounded-[9px] overflow-hidden bg-[#09090b]">
                      <img
                        src={frame.image}
                        alt={frame.title}
                        loading="eager"
                        className="w-full h-full object-cover object-center scale-[1.04] group-hover:scale-[1.12] transition-transform duration-700 ease-out"
                      />
                      {/* Peripheral vignette blending edges softly into darkness */}
                      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_38%,rgba(9,9,11,0.78)_100%)]" />
                      <div className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-[#09090b]/95 via-[#09090b]/60 to-transparent">
                        <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-200 truncate">
                          {frame.title}
                        </p>
                        <p className="text-[9px] text-zinc-400 truncate opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          {frame.subtitle}
                        </p>
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>

            {/* Central GPU Particle Sculpture Bust */}
            <div className="relative z-20">
              <Suspense
                fallback={
                  <div className="w-full h-[400px] sm:h-[480px] lg:h-[560px] flex items-center justify-center">
                    <div className="w-8 h-8 rounded-full border border-white/15 border-t-zinc-200 animate-spin" />
                  </div>
                }
              >
                <ParticleBustScene activeAccent={hoveredAccent} />
              </Suspense>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Minimal Scroll Cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.75, duration: 0.6 }}
        className="mt-8 lg:mt-4 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-500 border-t border-white/[0.05] pt-5"
      >
        <span className="hidden sm:inline-flex items-center gap-2">
          <Sparkles className="w-3 h-3 text-zinc-400" />
          Interactive 3D Archive
        </span>
        <a
          href="#projects"
          onMouseEnter={() => soundEngine.playHover()}
          aria-label="Scroll to Selected Work"
          className="mx-auto sm:mx-0 inline-flex items-center gap-2 hover:text-zinc-200 transition-colors"
        >
          <span>Scroll to explore</span>
          <ArrowDown className="w-3.5 h-3.5" />
        </a>
        <span className="hidden sm:inline text-zinc-600">01 / 06</span>
      </motion.div>
    </section>
  );
}
