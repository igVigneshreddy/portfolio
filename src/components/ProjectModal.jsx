import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, CheckCircle2, Calendar, Layers, Play, Download } from "lucide-react";
import { Github } from "./Icons";
import ProjectVisual from "./ProjectVisual";
import Magnetic from "./Magnetic";
import TechIcon from "./TechIcon";

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} details`}
          className="fixed inset-0 z-[110] flex items-end sm:items-center justify-center p-0 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-slate-950/85 backdrop-blur-md"
            onClick={onClose}
          />

          {/* Modal / Mobile Bottom Sheet */}
          <motion.div
            initial={{ y: 36, opacity: 0, scale: 0.97 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 24, opacity: 0, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 280, damping: 28 }}
            className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-[#080d1c] border border-white/12 shadow-2xl"
          >
            {/* Visual Header */}
            <div className="relative border-b border-white/10">
              {project.previewGif ? (
                <img
                  src={project.previewGif}
                  alt={`${project.title} live preview`}
                  className="w-full h-56 sm:h-64 object-cover block"
                />
              ) : (
                <ProjectVisual type={project.visualType} />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#080d1c] via-[#080d1c]/35 to-transparent" />

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="absolute top-4 right-4 p-2 rounded-xl bg-slate-950/80 hover:bg-slate-900 border border-white/15 text-slate-200 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="absolute bottom-4 left-6 right-6 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-cyan-300">
                      {project.category}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-white/[0.08] border border-white/12 font-mono text-[10px] text-slate-200">
                      {project.status}
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-white leading-tight">
                    {project.title}
                  </h2>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 sm:p-8 space-y-6">
              {/* Overview */}
              <div className="space-y-2">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400">
                  Overview
                </h3>
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                  {project.fullDescription}
                </p>
              </div>

              {/* Problem Statement */}
              {project.problemStatement && (
                <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.08] space-y-1.5">
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-300">
                    Problem Statement
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {project.problemStatement}
                  </p>
                </div>
              )}

              {/* Tech Stack */}
              <div className="space-y-2.5">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-violet-400" />
                  Technologies Used
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-cyan-400/10 border border-cyan-400/25 font-mono text-xs text-cyan-200"
                    >
                      <TechIcon name={tech} className="w-3.5 h-3.5 shrink-0" />
                      <span>{tech}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Key Features */}
              <div className="space-y-2.5">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400">
                  Key Features &amp; Scope
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {project.features.map((feat, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300"
                    >
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Footer Actions */}
              <div className="pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
                  <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                  {project.date}
                </span>

                <div className="flex flex-wrap items-center gap-3">
                  {project.github && (
                    <Magnetic strength={0.25} maxOffset={8}>
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-fluid inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/12 hover:border-[#00e5ff]/45 text-sm font-medium text-white transition-all"
                      >
                        <Github className="w-4 h-4" />
                        GitHub Repository
                      </a>
                    </Magnetic>
                  )}
                  {project.downloadUrl && (
                    <Magnetic strength={0.25} maxOffset={8}>
                      <a
                        href={project.downloadUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-fluid inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-violet-500/20 hover:bg-violet-400 text-violet-100 hover:text-slate-950 border border-violet-400/45 font-semibold text-sm hover:shadow-[0_0_24px_rgba(139,92,246,0.4)] transition-all"
                      >
                        <Download className="w-4 h-4" />
                        Download Game (itch.io)
                      </a>
                    </Magnetic>
                  )}
                  {project.live && (
                    <Magnetic strength={0.25} maxOffset={8}>
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-fluid inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#00e5ff] hover:bg-cyan-300 text-slate-950 font-semibold text-sm hover:shadow-[0_0_24px_rgba(0,229,255,0.4)] transition-all"
                      >
                        {project.liveLabel?.toLowerCase().includes("play") ? (
                          <Play className="w-4 h-4 fill-current" />
                        ) : (
                          <ExternalLink className="w-4 h-4" />
                        )}
                        {project.liveLabel || "Live Demo"}
                      </a>
                    </Magnetic>
                  )}
                  {!project.github && !project.live && (
                    <span className="font-mono text-xs text-violet-300 px-3 py-1.5 rounded-lg bg-violet-400/10 border border-violet-400/25">
                      Prototype in active development
                    </span>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
