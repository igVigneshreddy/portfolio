import { useState } from "react";
import { motion } from "framer-motion";
import { BarChart3, Database, Code2, Box } from "lucide-react";
import { SKILL_CATEGORIES } from "../data/portfolioData";
import TechIcon from "./TechIcon";

const ICONS = {
  analytics: BarChart3,
  database: Database,
  programming: Code2,
  creative: Box,
};

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState("all");

  const visibleCategories =
    activeCategory === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === activeCategory);

  return (
    <section id="skills" className="py-20 sm:py-24 scroll-mt-24">
      <div className="space-y-10">
        {/* Header + Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-zinc-500 block">
              03 / Technical Stack
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold text-white tracking-[-0.025em]">
              Tools, languages &amp; capabilities.
            </h2>
            <p className="text-sm sm:text-base text-zinc-400">
              Technologies used directly across my SQL database builds, Python EDA notebooks, and Unity/Blender projects.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 p-1 rounded-2xl bg-[#111114] border border-white/[0.08]">
            <button
              type="button"
              onClick={() => setActiveCategory("all")}
              className={`btn-studio px-3.5 py-2 rounded-xl text-xs font-medium ${
                activeCategory === "all"
                  ? "bg-zinc-100 text-zinc-950 font-semibold"
                  : "text-zinc-400 hover:text-white hover:bg-white/[0.04]"
              }`}
            >
              All Domains
            </button>
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`btn-studio px-3.5 py-2 rounded-xl text-xs font-medium ${
                  activeCategory === cat.id
                    ? "bg-zinc-100 text-zinc-950 font-semibold"
                    : "text-zinc-400 hover:text-white hover:bg-white/[0.04]"
                }`}
              >
                {cat.title.split(" ")[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Skill Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {visibleCategories.map((category, idx) => {
            const Icon = ICONS[category.id] || Code2;

            return (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="studio-card rounded-3xl p-6 sm:p-7 space-y-5"
              >
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-2xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-zinc-200 shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      {category.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                      {category.subtitle}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-medium text-zinc-200 bg-white/[0.03] border border-white/[0.08] hover:border-white/[0.2] hover:bg-white/[0.06] transition-colors"
                    >
                      <TechIcon name={skill} className="w-3.5 h-3.5 shrink-0" />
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
