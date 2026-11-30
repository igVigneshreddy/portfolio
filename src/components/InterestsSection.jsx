import { motion } from "framer-motion";
import { BarChart3, Gamepad2, Box, Layers } from "lucide-react";
import { INTERESTS } from "../data/portfolioData";

const ICON_MAP = {
  chart: BarChart3,
  gamepad: Gamepad2,
  cube: Box,
  layers: Layers,
};

const COLOR_MAP = {
  cyan: "text-cyan-300 bg-cyan-400/10 border-cyan-400/25",
  violet: "text-violet-300 bg-violet-400/10 border-violet-400/25",
  blue: "text-blue-300 bg-blue-400/10 border-blue-400/25",
  emerald: "text-emerald-300 bg-emerald-400/10 border-emerald-400/25",
};

export default function InterestsSection() {
  return (
    <section id="interests" className="py-20 sm:py-24 scroll-mt-24">
      <div className="space-y-10">
        <div className="space-y-3 max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-violet-400 block">
            06 / Creative &amp; Technical Focus
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Where Curiosity Meets <span className="text-gradient-accent">Engineering</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-400">
            Areas I actively explore beyond coursework to sharpen both analytical precision and real-time 3D craft.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {INTERESTS.map((item, idx) => {
            const Icon = ICON_MAP[item.icon] || Box;
            const style = COLOR_MAP[item.accent] || COLOR_MAP.cyan;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.07 }}
                whileHover={{ y: -5 }}
                className="glass-card rounded-3xl p-6 space-y-4 relative overflow-hidden group"
              >
                <div className={`w-11 h-11 rounded-2xl border flex items-center justify-center ${style}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-base font-bold text-white group-hover:text-cyan-200 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
