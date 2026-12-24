import { lazy, Suspense, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Download, Play } from "lucide-react";
import { Github } from "./Icons";
import { PROJECTS } from "../data/portfolioData";
import ProjectVisual from "./ProjectVisual";
import ProjectModal from "./ProjectModal";
import TechIcon from "./TechIcon";
import { soundEngine } from "../utils/soundEngine";

const CrystalShowcase = lazy(() => import("./three/CrystalShowcase"));

const CATEGORIES = ["All", "Game Dev & 3D", "Database & SQL", "Data Analytics"];

export default function ProjectsSection() {
  const [filter, setFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const orderedProjects = useMemo(() => {
    const list =
      filter === "All"
        ? [...PROJECTS]
        : PROJECTS.filter((project) => project.category === filter);

    // Put featured project first so "All" forms a balanced 1 Featured + 2x2 Bento layout
    return list.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  }, [filter]);

  return (
    <section id="projects" className="py-20 sm:py-24 scroll-mt-24">
      <div className="space-y-10">
        {/* Header + Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-zinc-500 block">
              01 / Selected Work
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold text-white tracking-[-0.025em]">
              Featured engineering &amp; 3D builds.
            </h2>
            <p className="text-sm sm:text-base text-zinc-400">
              Hover any card for a live preview, or click to inspect full architecture, outcomes, and source repositories.
            </p>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap shrink-0 gap-1.5 p-1 rounded-2xl bg-[#111114] border border-white/[0.08]">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setFilter(cat);
                }}
                className={`btn-studio whitespace-nowrap px-3.5 py-2 rounded-xl text-xs font-medium ${
                  filter === cat
                    ? "bg-zinc-100 text-zinc-950 font-semibold"
                    : "text-zinc-400 hover:text-white hover:bg-white/[0.04]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive 3D Refractive Glass Crystal & Cursor Particle-Reveal Stage */}
        <Suspense
          fallback={
            <div className="h-[430px] sm:h-[490px] lg:h-[520px] rounded-3xl border border-white/[0.08] bg-[#111114]/60 flex items-center justify-center">
              <div className="w-8 h-8 rounded-full border border-white/15 border-t-zinc-200 animate-spin" />
            </div>
          }
        >
          <CrystalShowcase
            onSelectProjectById={(projectId) => {
              const found = PROJECTS.find((p) => p.id === projectId);
              if (found) setSelectedProject(found);
            }}
          />
        </Suspense>

        {/* 1 Featured + 2x2 Balanced Bento Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {orderedProjects.map((project, idx) => {
              const isFeatured = filter === "All" && project.featured;

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.45, delay: idx * 0.04 }}
                  tabIndex={0}
                  role="button"
                  aria-label={`View details for ${project.title}`}
                  onClick={() => setSelectedProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedProject(project);
                    }
                  }}
                  className={`studio-card rounded-3xl overflow-hidden group relative cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 ${
                    isFeatured
                      ? "md:col-span-2 grid grid-cols-1 lg:grid-cols-12"
                      : "flex flex-col justify-between"
                  }`}
                >
                  {/* Visual Header / Left Media Column */}
                  <div
                    className={`relative overflow-hidden bg-[#09090b] ${
                      isFeatured
                        ? "lg:col-span-6 border-b lg:border-b-0 lg:border-r border-white/[0.08] min-h-[240px] lg:min-h-full"
                        : "border-b border-white/[0.08]"
                    }`}
                  >
                    <div
                      className={`w-full h-full group-hover:scale-[1.02] transition-transform duration-500 ${
                        isFeatured ? "flex items-stretch [&>div]:h-full" : ""
                      }`}
                    >
                      <ProjectVisual type={project.visualType} />
                    </div>

                    {/* Clean inline hover preview */}
                    {project.previewGif && (
                      <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[#09090b] z-[5]">
                        <img
                          src={project.previewGif}
                          alt={`${project.title} live preview`}
                          loading="lazy"
                          className="w-full h-full object-cover block"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#09090b]/60 via-transparent to-[#09090b]/25" />
                        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#09090b]/85 border border-white/15 backdrop-blur-md font-mono text-[10px] uppercase tracking-wider text-zinc-200">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                          {project.previewBadge || "Live Preview"}
                        </span>
                      </div>
                    )}

                    {/* Top badges */}
                    <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 z-10">
                      <span className="px-2.5 py-1 rounded-full bg-[#09090b]/85 border border-white/[0.12] backdrop-blur-md font-mono text-[10px] uppercase tracking-wider text-zinc-200">
                        {isFeatured ? `Featured · ${project.category}` : project.category}
                      </span>
                      <span
                        className={`px-2.5 py-1 rounded-full backdrop-blur-md font-mono text-[10px] border ${
                          project.status.includes("Playable")
                            ? "bg-emerald-500/15 border-emerald-400/35 text-emerald-300"
                            : "bg-[#09090b]/85 border-white/[0.1] text-zinc-400"
                        }`}
                      >
                        {project.status}
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div
                    className={`p-6 sm:p-7 flex flex-col justify-between gap-5 ${
                      isFeatured ? "lg:col-span-6 lg:p-8" : "flex-1"
                    }`}
                  >
                    <div className="space-y-3">
                      <span className="font-mono text-[11px] text-zinc-500 block">
                        {project.date}
                      </span>

                      <h3
                        className={`font-semibold text-white group-hover:text-zinc-200 transition-colors leading-snug ${
                          isFeatured ? "text-2xl sm:text-3xl tracking-[-0.02em]" : "text-xl"
                        }`}
                      >
                        {project.title}
                      </h3>

                      <p className="text-sm text-zinc-400 leading-relaxed">
                        {isFeatured ? project.fullDescription : project.shortOverview}
                      </p>

                      {/* Scannable Impact Metrics */}
                      {project.metrics?.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {project.metrics.map((metric) => (
                            <span
                              key={metric}
                              className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] font-mono text-[10px] font-medium text-zinc-300"
                            >
                              {metric}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="space-y-4 pt-4 border-t border-white/[0.06]">
                      {/* Tech Stack */}
                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#09090b] border border-white/[0.07] font-mono text-[11px] text-zinc-400"
                          >
                            <TechIcon name={tech} className="w-3.5 h-3.5 shrink-0" />
                            <span>{tech}</span>
                          </span>
                        ))}
                      </div>

                      {/* Footer Actions */}
                      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-300 group-hover:text-white transition-colors">
                          Inspect Details
                          <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </span>

                        <div
                          className="flex flex-wrap items-center gap-2"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {project.live && (
                            <a
                              href={project.live}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${project.liveLabel || "Launch"} ${project.title}`}
                              className="btn-studio inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-zinc-100 hover:bg-white text-zinc-950 text-xs font-semibold"
                            >
                              <Play className="w-3.5 h-3.5 fill-current" />
                              {project.liveLabel || "Live Demo"}
                            </a>
                          )}
                          {project.downloadUrl && (
                            <a
                              href={project.downloadUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Download ${project.title} on itch.io`}
                              className="btn-studio inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] text-xs font-medium text-zinc-200 hover:text-white"
                            >
                              <Download className="w-3.5 h-3.5" />
                              {project.downloadLabel || "Download"}
                            </a>
                          )}
                          {project.github && (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`View ${project.title} on GitHub`}
                              className="btn-studio inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.08] text-xs font-medium text-zinc-300 hover:text-white"
                            >
                              <Github className="w-3.5 h-3.5" />
                              GitHub
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Detailed Project Presentation Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
