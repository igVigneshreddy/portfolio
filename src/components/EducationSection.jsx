import { motion } from "framer-motion";
import { GraduationCap, MapPin, Calendar } from "lucide-react";
import { EDUCATION } from "../data/portfolioData";

export default function EducationSection() {
  return (
    <section id="education" className="py-24 sm:py-28 scroll-mt-24">
      <div className="space-y-12">
        {/* Header */}
        <div className="space-y-3 max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-400 block">
            04 / Education
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Academic <span className="text-gradient-accent">Foundation</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-400">
            Formal computer science coursework supporting my hands-on work in databases, analytics, and interactive software.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative pl-6 sm:pl-10 space-y-6 before:content-[''] before:absolute before:left-[9px] sm:before:left-[15px] before:top-3 before:bottom-3 before:w-[2px] before:bg-gradient-to-b before:from-cyan-400/70 before:via-violet-500/40 before:to-white/5">
          {EDUCATION.map((item, idx) => (
            <motion.article
              key={item.degree}
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: idx * 0.1 }}
              className="relative"
            >
              {/* Timeline node */}
              <div
                className={`absolute -left-[22px] sm:-left-[32px] top-6 w-4 h-4 rounded-full border-2 ${
                  item.current
                    ? "bg-cyan-400 border-cyan-200 shadow-[0_0_14px_rgba(34,211,238,0.75)]"
                    : "bg-slate-950 border-violet-400/70"
                }`}
              />

              <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="inline-flex items-center gap-2 text-xs font-mono text-cyan-300">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{item.period}</span>
                      {item.current && (
                        <span className="px-2 py-0.5 rounded-full bg-cyan-400/15 border border-cyan-400/30 text-[10px] uppercase tracking-wider text-cyan-200">
                          Pursuing
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-white">
                      {item.degree}
                    </h3>
                    <div className="flex flex-wrap items-center gap-3 text-sm text-slate-300">
                      <span className="inline-flex items-center gap-1.5 font-medium text-white">
                        <GraduationCap className="w-4 h-4 text-violet-400" />
                        {item.institution}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                        <MapPin className="w-3.5 h-3.5" />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  <span className="px-3.5 py-1.5 rounded-xl bg-white/[0.05] border border-white/10 font-mono text-xs font-semibold text-cyan-200 shrink-0">
                    {item.metric}
                  </span>
                </div>

                <p className="text-sm text-slate-400 leading-relaxed">
                  {item.details}
                </p>

                {item.coursework?.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-2 border-t border-white/[0.06]">
                    {item.coursework.map((course) => (
                      <span
                        key={course}
                        className="px-3 py-1 rounded-lg bg-white/[0.03] border border-white/[0.07] text-xs text-slate-300"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
