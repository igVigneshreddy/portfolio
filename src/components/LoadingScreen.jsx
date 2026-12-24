import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const SESSION_KEY = "kv_portfolio_intro_seen";

function shouldPlayIntro() {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  try {
    return !window.sessionStorage.getItem(SESSION_KEY);
  } catch {
    return false;
  }
}

export default function LoadingScreen({ onFinished }) {
  const [visible, setVisible] = useState(() => shouldPlayIntro());
  const [progress, setProgress] = useState(0);
  const canvasRef = useRef(null);
  const doneCalledRef = useRef(false);

  const finishIntro = () => {
    if (doneCalledRef.current) return;
    doneCalledRef.current = true;
    try {
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // ignore
    }
    setVisible(false);
    setTimeout(() => onFinished?.(), 340);
  };

  useEffect(() => {
    if (!visible) {
      onFinished?.();
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = 280;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    // 220 fine obsidian/silver grains assembling into concentric astronomical rings
    const grains = Array.from({ length: 220 }, (_, i) => {
      const ring = i % 3;
      const baseR = ring === 0 ? 64 : ring === 1 ? 92 : 114;
      const angle = (i / 220) * Math.PI * 2 * (ring + 1);
      const scatterR = baseR + 40 + ((i * 37) % 65);
      return {
        angle,
        baseR,
        scatterR,
        speed: ring === 1 ? -0.45 : 0.35 + ring * 0.12,
        r: 0.7 + ((i * 19) % 10) * 0.11,
        alpha: 0.35 + ((i * 13) % 10) * 0.06,
      };
    });

    const start = performance.now();
    const duration = 1150;
    let rafId = 0;

    const render = (now) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // Smooth easeOutCubic assembly, then gentle outward dissolve past 82%
      const pct = Math.round(t * 100);
      setProgress(pct);

      const assemble = Math.min(1, t / 0.72);
      const easeAssemble = 1 - Math.pow(1 - assemble, 3);
      const dissolve = t > 0.8 ? (t - 0.8) / 0.2 : 0;

      ctx.clearRect(0, 0, size, size);
      const cx = size / 2;
      const cy = size / 2;

      // Subtle engraved concentric hairlines
      ctx.save();
      ctx.strokeStyle = `rgba(228, 228, 231, ${0.14 * easeAssemble * (1 - dissolve)})`;
      ctx.lineWidth = 0.75;
      [64, 92, 114].forEach((radius, idx) => {
        ctx.beginPath();
        ctx.setLineDash(idx === 1 ? [3, 6] : []);
        ctx.arc(cx, cy, radius + dissolve * 24, 0, Math.PI * 2);
        ctx.stroke();
      });
      ctx.restore();

      // Obsidian grains spiraling into rings then dissolving outward
      grains.forEach((g) => {
        const curAngle = g.angle + elapsed * 0.001 * g.speed;
        const radius =
          g.scatterR + (g.baseR - g.scatterR) * easeAssemble + dissolve * 58;
        const x = cx + Math.cos(curAngle) * radius;
        const y = cy + Math.sin(curAngle) * radius;

        ctx.fillStyle = `rgba(228, 232, 240, ${g.alpha * (1 - dissolve)})`;
        ctx.beginPath();
        ctx.arc(x, y, g.r, 0, Math.PI * 2);
        ctx.fill();
      });

      if (t < 1) {
        rafId = requestAnimationFrame(render);
      } else {
        finishIntro();
      }
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: "blur(6px)" }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[200] bg-[#09090b] flex flex-col items-center justify-center px-6"
        >
          {/* Upper-right diffused light matching hero atmosphere */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[radial-gradient(circle,rgba(244,244,245,0.08)_0%,transparent_70%)] blur-3xl"
          />

          <div className="relative flex items-center justify-center">
            <canvas
              ref={canvasRef}
              className="w-[280px] h-[280px]"
              aria-hidden="true"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
              <span className="font-display text-lg font-semibold tracking-[0.26em] text-zinc-100">
                KV
              </span>
              <span className="font-mono text-[10px] tracking-[0.22em] text-zinc-500 mt-1 tabular-nums">
                {String(progress).padStart(2, "0")}%
              </span>
            </div>
          </div>

          <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.28em] text-zinc-500">
            Karna Vignesh · Interactive Archive
          </p>

          <button
            type="button"
            onClick={finishIntro}
            className="mt-6 font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-500 hover:text-zinc-200 transition-colors"
          >
            Skip
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
