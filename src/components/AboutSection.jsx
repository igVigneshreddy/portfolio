import { lazy, Suspense } from "react";
import { motion } from "framer-motion";
import { GraduationCap, Compass, BarChart3, Gamepad2, Box, Layers } from "lucide-react";
import { ABOUT_STATS, INTERESTS, PROFILE } from "../data/portfolioData";

const LiquidPortrait = lazy(() => import("./three/LiquidPortrait"));

const INTEREST_ICONS = {
  chart: BarChart3,
  gamepad: Gamepad2,
  cube: Box,
  layers: Layers,
};

export default function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-24 scroll-mt-24">
      <div className="space-y-12">
        {/* Section Header */}
        <div className="space-y-3 max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-zinc-500 block">
            02 / About
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold text-white tracking-[-0.025em]">
            Bridging analytical rigor &amp; interactive 3D craft.
          </h2>
        </div>

        {/* Main Bio + Interactive Liquid Portrait Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Interactive Liquid-Ripple Portrait Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5"
          >
            <div className="studio-card rounded-3xl p-3.5 sm:p-4 relative overflow-hidden">
              <div className="relative">
                <Suspense
                  fallback={
                    <div className="aspect-[4/4.3] rounded-2xl overflow-hidden bg-zinc-900 border border-white/[0.08]">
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

                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 rounded-b-2xl bg-gradient-to-t from-[#09090b]/95 via-[#09090b]/45 to-transparent z-20" />
                <div className="pointer-events-none absolute bottom-3.5 left-3.5 right-3.5 z-20 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold text-white">{PROFILE.name}</p>
                    <p className="text-[11px] font-mono text-zinc-400">
                      B.Tech CSE · Lovely Professional University
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Bio Narrative & Focus Areas */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="space-y-4 text-zinc-400 text-sm sm:text-base leading-relaxed">
              <p>
                I&apos;m a <strong className="text-zinc-100 font-medium">B.Tech Computer Science &amp; Engineering</strong> student at{" "}
                <strong className="text-zinc-100 font-medium">Lovely Professional University</strong>, focused on turning structured datasets into clear decisions and building atmospheric 3D experiences.
              </p>
              <p>
                On the data side, I work with{" "}
                <strong className="text-zinc-200 font-medium">Python, MySQL, MongoDB, Pandas, PySpark, and Power BI</strong> to design normalized schemas, clean noisy datasets, and build visual reports. I hold a{" "}
                <strong className="text-zinc-100 font-medium">5-Star Gold Badge in MySQL on HackerRank</strong> along with certifications from freeCodeCamp, E-Box, and DataCamp.
              </p>
              <p>
                Outside analytics, I build interactive worlds in{" "}
                <strong className="text-zinc-200 font-medium">Unity, C#, and Blender</strong>—inspired by games like Minecraft and compact, high-atmosphere indie experiences—and I&apos;m currently exploring agentic automation with{" "}
                <strong className="text-zinc-200 font-medium">n8n and ADK</strong>.
              </p>
            </div>

            {/* Compact Focus Pillars (merged from InterestsSection) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {INTERESTS.map((item) => {
                const Icon = INTEREST_ICONS[item.icon] || Box;
                return (
                  <div
                    key={item.title}
                    className="studio-card rounded-2xl p-4 flex items-start gap-3"
                  >
                    <div className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-zinc-300 shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold text-zinc-100">
                        {item.title}
                      </h3>
                      <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-1 text-xs font-mono text-zinc-500">
              <span className="inline-flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-zinc-400" />
                Lovely Professional University · B.Tech CSE
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Compass className="w-4 h-4 text-zinc-400" />
                {PROFILE.location}
              </span>
            </div>
          </motion.div>
        </div>

        {/* Verified Proof-Point Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {ABOUT_STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="studio-card rounded-2xl p-5 sm:p-6"
            >
              <div className="text-2xl sm:text-3xl font-semibold tracking-tight text-white tabular-nums">
                {stat.value}
              </div>
              <div className="text-sm font-medium text-zinc-200 mt-1.5">
                {stat.label}
              </div>
              <div className="text-xs text-zinc-500 mt-1">{stat.detail}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
