import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Award, Eye, X, Calendar, ShieldCheck, Star } from "lucide-react";
import { CERTIFICATIONS, ACHIEVEMENTS } from "../data/portfolioData";

export default function CertificationsSection() {
  const [selectedCert, setSelectedCert] = useState(null);

  useEffect(() => {
    if (!selectedCert) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedCert(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedCert]);

  return (
    <section id="certifications" className="py-24 sm:py-28 scroll-mt-24">
      <div className="space-y-12">
        {/* Section Header */}
        <div className="space-y-3 max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-400 block">
            05 / Certifications &amp; Credentials
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Verified <span className="text-gradient-accent">Certifications</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-400">
            Click any certificate to inspect the full credential document.
          </p>
        </div>

        {/* Certificate Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="glass-card rounded-3xl overflow-hidden flex flex-col group"
            >
              {/* Certificate Thumbnail or Clean Credential Banner */}
              {cert.image ? (
                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  aria-label={`View ${cert.title} certificate`}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900 border-b border-white/[0.08] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <img
                    src={cert.image}
                    alt={`${cert.title} certificate from ${cert.provider}`}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-slate-950/35 group-hover:bg-slate-950/15 transition-colors flex items-center justify-center">
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-slate-950/80 border border-white/15 text-xs font-medium text-white backdrop-blur-md opacity-90 group-hover:opacity-100 group-hover:border-cyan-400/50 transition-all">
                      <Eye className="w-3.5 h-3.5 text-cyan-300" />
                      View Certificate
                    </span>
                  </div>
                </button>
              ) : (
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-slate-900 via-[#0a1328] to-cyan-950/40 border-b border-white/[0.08] p-6 flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-1 rounded-full bg-cyan-400/12 border border-cyan-400/30 font-mono text-[10px] uppercase tracking-wider text-cyan-200">
                      {cert.badge}
                    </span>
                    <Award className="w-6 h-6 text-cyan-300/80" />
                  </div>
                  <div className="space-y-1">
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">
                      {cert.provider}
                    </p>
                    <p className="text-xl font-bold text-white leading-snug">
                      {cert.title}
                    </p>
                  </div>
                </div>
              )}

              {/* Details */}
              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                    <span className="text-cyan-300 uppercase tracking-wider">
                      {cert.provider}
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-400">
                      <Calendar className="w-3 h-3" />
                      {cert.date}
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-white leading-snug group-hover:text-cyan-200 transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                    {cert.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-slate-400">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    {cert.credentialId}
                  </span>
                  {cert.image ? (
                    <button
                      type="button"
                      onClick={() => setSelectedCert(cert)}
                      className="text-xs font-medium text-cyan-300 hover:text-cyan-200 transition-colors"
                    >
                      Inspect →
                    </button>
                  ) : (
                    <span className="font-mono text-[11px] text-cyan-300/80">
                      Verified on CV
                    </span>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Verified Achievements Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {ACHIEVEMENTS.map((ach) => (
            <div
              key={ach.title}
              className="glass-card rounded-2xl p-5 flex items-start gap-4"
            >
              <div className="w-11 h-11 rounded-xl bg-amber-400/10 border border-amber-400/25 flex items-center justify-center text-amber-300 shrink-0">
                {ach.title.includes("5-Star") ? (
                  <Star className="w-5 h-5" />
                ) : (
                  <Award className="w-5 h-5" />
                )}
              </div>
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-sm font-bold text-white">{ach.title}</h3>
                  <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-white/[0.05] text-slate-300">
                    {ach.provider} · {ach.date}
                  </span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {ach.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Certificate Lightbox Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedCert.title} certificate viewer`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
          >
            <div
              className="absolute inset-0 bg-slate-950/85 backdrop-blur-md"
              onClick={() => setSelectedCert(null)}
            />
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 12 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 10 }}
              transition={{ duration: 0.25 }}
              className="relative z-10 w-full max-w-4xl glass-panel rounded-3xl overflow-hidden"
            >
              <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-white/10">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-cyan-300">
                    {selectedCert.provider} · {selectedCert.date}
                  </p>
                  <h3 className="text-base sm:text-lg font-bold text-white">
                    {selectedCert.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  aria-label="Close certificate viewer"
                  className="p-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-slate-200 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-4 sm:p-6 bg-slate-950/70 max-h-[75vh] overflow-auto flex items-center justify-center">
                <img
                  src={selectedCert.image}
                  alt={selectedCert.title}
                  className="max-w-full max-h-[65vh] rounded-xl object-contain shadow-2xl border border-white/10"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
