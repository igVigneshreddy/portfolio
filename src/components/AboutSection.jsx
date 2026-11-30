import { lazy, Suspense } from "react";
import { motion } from "framer-motion";
import { Star, GraduationCap, Compass, Layers } from "lucide-react";
import { ABOUT_STATS, PROFILE } from "../data/portfolioData";

const LiquidPortrait = lazy(() => import("./three/LiquidPortrait"));

export default function AboutSection() {
  return (
    <section id="about" className="py-24 sm:py-28 scroll-mt-24">
      <div className="space-y-14">
        {/* Section Header */}
        <div className="space-y-3 max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-400 block">
            01 / About Me
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Bridging <span className="text-gradient-accent">Analytical Rigor</span> &amp; Interactive 3D Craft
          </h2>
        </div>

        {/* Main Bio + Interactive Liquid Portrait Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Interactive Liquid-Ripple Portrait Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-5"
          >
            <div className="glass-card rounded-3xl p-4 sm:p-5 relative overflow-hidden group">
              <div className="relative">
                <Suspense
                  fallback={
                    <div className="aspect-[4/4.3] rounded-2xl overflow-hidden bg-slate-900 border border-white/10">
                      <img
                        src={PROFILE.photoUrl}
                        alt="Portrait of Karna Vignesh"
                        loading="lazy"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  }
                >
                  <LiquidPortrait
                    imageUrl={PROFILE.photoUrl}
                    alt="Portrait of Karna Vignesh"
                  />
                </Suspense>

                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 rounded-b-2xl bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent z-20" />
                <div className="pointer-events-none absolute bottom-3.5 left-3.5 right-3.5 z-20 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold text-white">{PROFILE.name}</p>
                    <p className="text-[11px] font-mono text-cyan-300">
                      B.Tech CSE · Lovely Professional University
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Bio Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
              <p>
                I am a <strong className="text-white font-semibold">B.Tech Computer Science and Engineering</strong> student at{" "}
                <strong className="text-white font-semibold">Lovely Professional University, Punjab</strong>, focused on turning structured datasets into actionable insights and building interactive technical experiences.
              </p>
              <p>
                On the analytical side, I work with <strong className="text-cyan-200 font-medium">Python, MySQL, MongoDB, Pandas, NumPy, Matplotlib, PySpark, and Power BI</strong> to design normalized schemas, clean real-world datasets, and deliver clear visual insights. I hold a{" "}
                <strong className="text-white font-semibold">5-Star Gold Badge in MySQL on HackerRank</strong> along with certifications from freeCodeCamp, E-Box, and DataCamp.
              </p>
              <p>
                Alongside analytics and database engineering, I build interactive 3D worlds using{" "}
                <strong className="text-violet-200 font-medium">Unity, C#, C++, and Blender</strong>—configuring low-poly environments, baked lighting, occlusion culling, and first-person gameplay mechanics.
              </p>
            </div>

            {/* Focus Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="glass-card rounded-2xl p-4 flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-cyan-400/10 border border-cyan-400/25 flex items-center justify-center text-cyan-300 shrink-0">
                  <Star className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white">5★ MySQL Gold Badge</h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Verified SQL problem-solving rating on HackerRank (Jun 2025).
                  </p>
                </div>
              </div>

              <div className="glass-card rounded-2xl p-4 flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-violet-400/10 border border-violet-400/25 flex items-center justify-center text-violet-300 shrink-0">
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white">Analytical + Creative</h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Combining SQL/PySpark analytics with Unity &amp; Blender 3D systems.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-mono text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-cyan-400" />
                Pursuing B.Tech CSE (CGPA: 6.62)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Compass className="w-4 h-4 text-violet-400" />
                {PROFILE.location}
              </span>
            </div>
          </motion.div>
        </div>

        {/* Verified Stats Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {ABOUT_STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              whileHover={{ y: -4 }}
              className="glass-card rounded-2xl p-5 sm:p-6 text-center sm:text-left"
            >
              <div className="text-3xl sm:text-4xl font-bold text-gradient-accent">
                {stat.value}
              </div>
              <div className="text-sm font-semibold text-white mt-1.5">{stat.label}</div>
              <div className="text-xs text-slate-400 mt-1">{stat.detail}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
