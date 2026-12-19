import { useState } from "react";
import { motion } from "framer-motion";
import { BarChart3, Database, Code2, Box } from "lucide-react";
import { SKILL_CATEGORIES } from "../data/portfolioData";
import Magnetic from "./Magnetic";
import TechIcon from "./TechIcon";

const ICONS = {
  analytics: BarChart3,
  database: Database,
  programming: Code2,
  creative: Box,
};

const ACCENT_STYLES = {
  cyan: {
    iconBox: "bg-cyan-400/10 border-cyan-400/25 text-cyan-300",
    pill: "hover:border-cyan-400/45 hover:bg-cyan-400/10 hover:text-cyan-200",
    glow: "from-cyan-400/20 to-transparent",
  },
  blue: {
    iconBox: "bg-blue-400/10 border-blue-400/25 text-blue-300",
    pill: "hover:border-blue-400/45 hover:bg-blue-400/10 hover:text-blue-200",
    glow: "from-blue-400/20 to-transparent",
  },
  violet: {
    iconBox: "bg-violet-400/10 border-violet-400/25 text-violet-300",
    pill: "hover:border-violet-400/45 hover:bg-violet-400/10 hover:text-violet-200",
    glow: "from-violet-400/20 to-transparent",
  },
  emerald: {
    iconBox: "bg-emerald-400/10 border-emerald-400/25 text-emerald-300",
    pill: "hover:border-emerald-400/45 hover:bg-emerald-400/10 hover:text-emerald-200",
    glow: "from-emerald-400/20 to-transparent",
  },
};

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState("all");

  const visibleCategories =
    activeCategory === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === activeCategory);

  const handleCardMove = (e) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(900px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-3px)`;
  };

  const handleCardLeave = (e) => {
    e.currentTarget.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)";
  };

  return (
    <section id="skills" className="py-24 sm:py-28 scroll-mt-24">
      <div className="space-y-12">
        {/* Header + Interactive Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-400 block">
              02 / Technical Skills
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
              Tools, Languages &amp; <span className="text-gradient-accent">Capabilities</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-400">
              Technologies used directly across my coursework, SQL database builds, Python EDA notebooks, and Unity/Blender projects.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-white/[0.03] border border-white/[0.08]">
            <Magnetic strength={0.24} maxOffset={6}>
              <button
                type="button"
                onClick={() => setActiveCategory("all")}
                className={`btn-fluid px-3.5 py-2 rounded-xl text-xs font-medium transition-all ${
                  activeCategory === "all"
                    ? "bg-[#00e5ff] text-slate-950 font-semibold shadow-[0_0_18px_rgba(0,229,255,0.35)]"
                    : "text-slate-300 hover:text-white hover:bg-white/[0.05]"
                }`}
              >
                All Domains
              </button>
            </Magnetic>
            {SKILL_CATEGORIES.map((cat) => (
              <Magnetic key={cat.id} strength={0.24} maxOffset={6}>
                <button
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`btn-fluid px-3.5 py-2 rounded-xl text-xs font-medium transition-all ${
                    activeCategory === cat.id
                      ? "bg-[#00e5ff] text-slate-950 font-semibold shadow-[0_0_18px_rgba(0,229,255,0.35)]"
                      : "text-slate-300 hover:text-white hover:bg-white/[0.05]"
                  }`}
                >
                  {cat.title.split(" ")[0]}
                </button>
              </Magnetic>
            ))}
          </div>
        </div>

        {/* Skill Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleCategories.map((category, idx) => {
            const Icon = ICONS[category.id] || Code2;
            const style = ACCENT_STYLES[category.accent] || ACCENT_STYLES.cyan;

            return (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: idx * 0.07 }}
                onMouseMove={handleCardMove}
                onMouseLeave={handleCardLeave}
                style={{ transformStyle: "preserve-3d", transition: "transform 0.22s ease-out, border-color 0.3s ease" }}
                className="glass-card rounded-3xl p-6 sm:p-8 relative overflow-hidden group"
              >
                <div
                  className={`pointer-events-none absolute -top-20 -right-20 w-52 h-52 rounded-full bg-gradient-to-br ${style.glow} blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />

                <div className="flex items-start gap-4 mb-6">
                  <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center shrink-0 ${style.iconBox}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-white">
                      {category.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-400 mt-1">
                      {category.subtitle}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-[13px] font-medium text-slate-200 bg-white/[0.04] border border-white/[0.08] transition-all duration-200 ${style.pill}`}
                    >
                      <TechIcon name={skill} className="w-4 h-4 shrink-0" />
                      <span>{skill}</span>
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
