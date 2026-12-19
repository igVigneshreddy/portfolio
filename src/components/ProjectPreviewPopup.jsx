import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Play, Sparkles } from "lucide-react";
import { Github } from "./Icons";
import ProjectVisual from "./ProjectVisual";
import TechIcon from "./TechIcon";

const POPUP_WIDTH = 348;
const POPUP_ESTIMATED_HEIGHT = 385;
const CURSOR_OFFSET_X = 24;
const CURSOR_OFFSET_Y = 18;
const EDGE_PADDING = 16;

function computeClampedPosition(clientX, clientY) {
  const vw = window.innerWidth;
  const vh = window.innerHeight;

  let x = clientX + CURSOR_OFFSET_X;
  if (x + POPUP_WIDTH + EDGE_PADDING > vw) {
    x = clientX - POPUP_WIDTH - CURSOR_OFFSET_X;
  }
  x = Math.max(EDGE_PADDING, Math.min(x, vw - POPUP_WIDTH - EDGE_PADDING));

  let y = clientY + CURSOR_OFFSET_Y;
  if (y + POPUP_ESTIMATED_HEIGHT + EDGE_PADDING > vh) {
    y = clientY - POPUP_ESTIMATED_HEIGHT - CURSOR_OFFSET_Y;
  }
  y = Math.max(EDGE_PADDING, Math.min(y, vh - POPUP_ESTIMATED_HEIGHT - EDGE_PADDING));

  return { x, y };
}

export default function ProjectPreviewPopup({ project, pointerRef }) {
  const reducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const targetX = useMotionValue(-9999);
  const targetY = useMotionValue(-9999);
  const parallaxX = useMotionValue(0);
  const parallaxY = useMotionValue(0);

  const springConfig = reducedMotion
    ? { stiffness: 1000, damping: 80, mass: 0.1 }
    : { stiffness: 320, damping: 28, mass: 0.55 };

  const smoothX = useSpring(targetX, springConfig);
  const smoothY = useSpring(targetY, springConfig);
  const smoothParallaxX = useSpring(parallaxX, { stiffness: 180, damping: 24 });
  const smoothParallaxY = useSpring(parallaxY, { stiffness: 180, damping: 24 });

  const rafRef = useRef(null);

  useEffect(() => {
    if (!project) return;

    // Immediately snap on initial open so popup doesn't fly in from offscreen
    const init = computeClampedPosition(pointerRef.current.x, pointerRef.current.y);
    targetX.jump(init.x);
    targetY.jump(init.y);

    const loop = () => {
      const { x, y } = computeClampedPosition(
        pointerRef.current.x,
        pointerRef.current.y
      );
      targetX.set(x);
      targetY.set(y);

      if (!reducedMotion) {
        const nx = (pointerRef.current.x / window.innerWidth - 0.5) * 10;
        const ny = (pointerRef.current.y / window.innerHeight - 0.5) * 8;
        parallaxX.set(-nx);
        parallaxY.set(-ny);
      }

      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [project, pointerRef, reducedMotion, targetX, targetY, parallaxX, parallaxY]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          role="tooltip"
          aria-live="polite"
          style={{
            x: smoothX,
            y: smoothY,
            width: POPUP_WIDTH,
          }}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="fixed top-0 left-0 z-[90] pointer-events-none select-none hidden md:block"
        >
          {/* Animated subtle accent border */}
          <div className="p-[1px] rounded-2xl preview-shimmer-border shadow-[0_24px_70px_-15px_rgba(0,0,0,0.9),0_0_30px_-10px_rgba(34,211,238,0.28)]">
            <div className="rounded-[15px] bg-[#070b18]/92 backdrop-blur-xl overflow-hidden">
              {/* Top Preview Visual with subtle parallax */}
              <div className="relative overflow-hidden border-b border-white/10">
                <motion.div
                  key={project.id}
                  initial={{ scale: 1.05, opacity: 0.6 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.28 }}
                  style={{ x: smoothParallaxX, y: smoothParallaxY }}
                >
                  {project.gameplayGif ? (
                    <img
                      src={project.gameplayGif}
                      alt={`${project.title} gameplay preview`}
                      className="w-full h-40 object-cover block"
                    />
                  ) : (
                    <ProjectVisual type={project.visualType} compact />
                  )}
                </motion.div>

                {/* Top pill indicator */}
                <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-950/80 border border-cyan-400/30 backdrop-blur-md">
                  <Sparkles className="w-3 h-3 text-cyan-300" />
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-cyan-200">
                    Project Preview
                  </span>
                </div>

                <div className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full bg-slate-950/80 border border-white/10 font-mono text-[9px] text-slate-300">
                  {project.status}
                </div>
              </div>

              {/* Body */}
              <motion.div
                key={`body-${project.id}`}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="p-4 space-y-3"
              >
                <div>
                  <h4 className="text-sm font-bold text-white leading-snug">
                    {project.title}
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed mt-1 line-clamp-2">
                    {project.shortOverview}
                  </p>
                </div>

                {/* Tech Stack Badges */}
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-cyan-400/10 border border-cyan-400/20 font-mono text-[10px] text-cyan-200"
                    >
                      <TechIcon name={tech} className="w-3 h-3 shrink-0" />
                      <span>{tech}</span>
                    </span>
                  ))}
                </div>

                {/* Highlights */}
                <ul className="space-y-1.5 pt-1 border-t border-white/[0.07]">
                  {project.highlights.slice(0, 3).map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-1.5 text-[11px] text-slate-300 leading-snug"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                      <span className="line-clamp-1">{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Action cues */}
                <div className="pt-2 border-t border-white/[0.07] flex items-center justify-between text-[10px] font-mono">
                  <span className="inline-flex items-center gap-1 text-cyan-300">
                    Click card for full details
                    <ArrowUpRight className="w-3 h-3" />
                  </span>
                  {project.live ? (
                    <span className="inline-flex items-center gap-1 text-emerald-300">
                      <Play className="w-3 h-3 fill-current" />
                      {project.liveLabel || "Live Demo"}
                    </span>
                  ) : project.github ? (
                    <span className="inline-flex items-center gap-1 text-slate-400">
                      <Github className="w-3 h-3" />
                      GitHub Ready
                    </span>
                  ) : (
                    <span className="text-violet-300">Concept Preview</span>
                  )}
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
