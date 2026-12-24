import { motion } from "framer-motion";
import { GraduationCap, MapPin, Calendar } from "lucide-react";
import { EDUCATION } from "../data/portfolioData";

export default function EducationSection() {
  return (
    <section id="education" className="py-20 sm:py-24 scroll-mt-24">
      <div className="space-y-10">
        {/* Header */}
        <div className="space-y-3 max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-zinc-500 block">
            04 / Education
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold text-white tracking-[-0.025em]">
            Academic foundation.
          </h2>
          <p className="text-sm sm:text-base text-zinc-400">
            Formal computer science coursework supporting my work in databases, analytics, and interactive software.
          </p>
        </div>

        {/* Clean Hairline Timeline */}
        <div className="relative pl-6 sm:pl-10 space-y-5 before:content-[''] before:absolute before:left-[9px] sm:before:left-[15px] before:top-3 before:bottom-3 before:w-[1px] before:bg-white/[0.12]">
          {EDUCATION.map((item, idx) => (
            <motion.article
              key={item.degree}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="relative"
            >
              {/* Timeline node */}
              <div
                className={`absolute -left-[20.5px] sm:-left-[30.5px] top-7 w-3 h-3 rounded-full border-2 ${
                  item.current
                    ? "bg-emerald-400 border-[#09090b] ring-4 ring-emerald-400/15"
                    : "bg-[#09090b] border-zinc-500"
                }`}
              />

              <div className="studio-card rounded-3xl p-6 sm:p-7 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400">
                      <Calendar className="w-3.5 h-3.5 text-zinc-500" />
                      <span>{item.period}</span>
                      {item.current && (
                        <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-[10px] uppercase tracking-wider text-emerald-300">
                          Pursuing
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg sm:text-xl font-semibold text-white">
                      {item.degree}
                    </h3>
                    <div className="flex flex-wrap items-center gap-3 text-sm text-zinc-300">
                      <span className="inline-flex items-center gap-1.5 font-medium text-zinc-200">
                        <GraduationCap className="w-4 h-4 text-zinc-400" />
                        {item.institution}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-zinc-500">
                        <MapPin className="w-3.5 h-3.5" />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  <span className="px-3.5 py-1.5 rounded-xl bg-[#09090b] border border-white/[0.08] font-mono text-xs font-medium text-zinc-200 shrink-0">
                    {item.metric}
                  </span>
                </div>

                <p className="text-sm text-zinc-400 leading-relaxed">
                  {item.details}
                </p>

                {item.coursework?.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-3 border-t border-white/[0.06]">
                    {item.coursework.map((course) => (
                      <span
                        key={course}
                        className="px-3 py-1 rounded-lg bg-[#09090b] border border-white/[0.07] text-xs text-zinc-400"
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
