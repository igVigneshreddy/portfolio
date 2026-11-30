import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen({ onFinished }) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return true;
    return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  useEffect(() => {
    if (!visible) {
      const doneTimer = setTimeout(onFinished, 0);
      return () => clearTimeout(doneTimer);
    }

    let current = 0;
    const interval = setInterval(() => {
      current = Math.min(100, current + Math.max(8, Math.ceil((100 - current) / 4)));
      setProgress(current);
      if (current >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setVisible(false);
          setTimeout(onFinished, 320);
        }, 180);
      }
    }, 35);

    return () => clearInterval(interval);
  }, [onFinished]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.32, ease: "easeOut" }}
          className="fixed inset-0 z-[200] bg-[#03050d] flex flex-col items-center justify-center px-6"
        >
          <div className="flex flex-col items-center gap-6 w-60">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-400 to-violet-500 flex items-center justify-center font-bold text-lg text-slate-950 shadow-xl shadow-cyan-500/20">
              KV
            </div>

            <div className="w-full space-y-2.5">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-slate-400">
                <span>Loading Portfolio</span>
                <span className="text-cyan-300">{progress}%</span>
              </div>
              <div className="h-1 w-full rounded-full bg-white/[0.08] overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 transition-[width] duration-100"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
