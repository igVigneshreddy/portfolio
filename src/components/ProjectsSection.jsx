import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Download, Play, Sparkles } from "lucide-react";
import { Github } from "./Icons";
import { PROJECTS } from "../data/portfolioData";
import ProjectVisual from "./ProjectVisual";
import ProjectPreviewPopup from "./ProjectPreviewPopup";
import ProjectModal from "./ProjectModal";
import Magnetic from "./Magnetic";
import TechIcon from "./TechIcon";

const CATEGORIES = ["All", "Database & SQL", "Data Analytics", "Game Dev & 3D"];

export default function ProjectsSection() {
  const [filter, setFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);
  const [hoveredProject, setHoveredProject] = useState(null);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  const pointerRef = useRef({ x: 0, y: 0 });
  const hoverTimerRef = useRef(null);

  useEffect(() => {
    const checkTouch = () => {
      setIsTouchDevice(
        window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 768
      );
    };
    checkTouch();
    window.addEventListener("resize", checkTouch);
    return () => {
      window.removeEventListener("resize", checkTouch);
      if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    };
  }, []);

  const filteredProjects =
    filter === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter);

  const handleCardEnter = (project, e) => {
    if (isTouchDevice) return;
    pointerRef.current = { x: e.clientX, y: e.clientY };

    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);

    // If switching directly between project cards, transition immediately; otherwise wait 120ms
    if (hoveredProject) {
      setHoveredProject(project);
    } else {
      hoverTimerRef.current = setTimeout(() => {
        setHoveredProject(project);
      }, 120);
    }
  };

  const handleCardMove = (e) => {
    pointerRef.current = { x: e.clientX, y: e.clientY };

    if (
      isTouchDevice ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    const relY = (e.clientY - rect.top) / rect.height;
    const rotX = -(relY - 0.5) * 7.5;
    const rotY = (relX - 0.5) * 7.5;
    const magX = (relX - 0.5) * 10;
    const magY = (relY - 0.5) * 10;

    card.style.transform = `perspective(1000px) translate3d(${magX.toFixed(2)}px, ${(magY - 5).toFixed(2)}px, 0) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
    card.style.setProperty("--mx", `${(relX * 100).toFixed(1)}%`);
    card.style.setProperty("--my", `${(relY * 100).toFixed(1)}%`);
  };

  const handleCardLeave = (e) => {
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
    e.currentTarget.style.transform =
      "perspective(1000px) translate3d(0px, 0px, 0) rotateX(0deg) rotateY(0deg)";
    setHoveredProject(null);
  };

  const handleCardFocus = (project, e) => {
    if (isTouchDevice) return;
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current = {
      x: rect.right - 20,
      y: rect.top + 32,
    };
    setHoveredProject(project);
  };

  const handleCardBlur = () => {
    setHoveredProject(null);
  };

  return (
    <section id="projects" className="py-24 sm:py-28 scroll-mt-24">
      <div className="space-y-12">
        {/* Header + Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-400 block">
              03 / Selected Projects
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
              Featured <span className="text-gradient-accent">Engineering Work</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-400">
              Hover over any project card for a live floating preview, or click to inspect full architecture, highlights, and repository links.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-white/[0.03] border border-white/[0.08]">
            {CATEGORIES.map((cat) => (
              <Magnetic key={cat} strength={0.24} maxOffset={6}>
                <button
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`btn-fluid px-3.5 py-2 rounded-xl text-xs font-medium transition-all ${
                    filter === cat
                      ? "bg-[#00e5ff] text-slate-950 font-semibold shadow-[0_0_18px_rgba(0,229,255,0.35)]"
                      : "text-slate-300 hover:text-white hover:bg-white/[0.05]"
                  }`}
                >
                  {cat}
                </button>
              </Magnetic>
            ))}
          </div>
        </div>

        {/* Large Visual Project Cards Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-7">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                tabIndex={0}
                role="button"
                aria-label={`View details for ${project.title}`}
                onMouseEnter={(e) => handleCardEnter(project, e)}
                onMouseMove={handleCardMove}
                onMouseLeave={handleCardLeave}
                onFocus={(e) => handleCardFocus(project, e)}
                onBlur={handleCardBlur}
                onClick={() => {
                  setHoveredProject(null);
                  setSelectedProject(project);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setHoveredProject(null);
                    setSelectedProject(project);
                  }
                }}
                style={{
                  transformStyle: "preserve-3d",
                  transition: "transform 0.22s ease-out, border-color 0.3s ease",
                }}
                className="glass-card rounded-3xl overflow-hidden flex flex-col justify-between group relative cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                {/* Cursor-tracked subtle radial sheen */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20"
                  style={{
                    background:
                      "radial-gradient(360px circle at var(--mx, 50%) var(--my, 50%), rgba(34,211,238,0.12), transparent 60%)",
                  }}
                />

                {/* Visual Header */}
                <div className="relative overflow-hidden border-b border-white/[0.08]">
                  <div className="group-hover:scale-[1.03] transition-transform duration-500">
                    <ProjectVisual type={project.visualType} />
                  </div>
                  {/* Hover-only looping animated preview overlay (keeps all card sizes identical) */}
                  {project.previewGif && (
                    <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-slate-950 z-[5]">
                      <img
                        src={project.previewGif}
                        alt={`${project.title} live hover preview`}
                        loading="lazy"
                        className="w-full h-full object-cover block"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-slate-950/25" />
                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-950/85 border border-cyan-400/35 backdrop-blur-md font-mono text-[9px] uppercase tracking-wider text-cyan-200">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#00e5ff] animate-pulse" />
                        {project.previewBadge || "Live Preview"}
                      </span>
                    </div>
                  )}
                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 z-10">
                    <span className="px-2.5 py-1 rounded-full bg-slate-950/80 border border-white/12 backdrop-blur-md font-mono text-[10px] uppercase tracking-wider text-cyan-200">
                      {project.category}
                    </span>
                    <span
                      className={`px-2.5 py-1 rounded-full backdrop-blur-md font-mono text-[10px] border ${
                        project.status.includes("Playable")
                          ? "bg-emerald-500/20 border-emerald-400/40 text-emerald-200"
                          : project.status.includes("Prototype")
                          ? "bg-violet-500/20 border-violet-400/35 text-violet-200"
                          : "bg-slate-950/80 border-white/12 text-slate-300"
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5 relative z-10">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] text-slate-400">
                        {project.date}
                      </span>
                      <span className="hidden sm:inline-flex items-center gap-1 font-mono text-[10px] text-cyan-300/80 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Sparkles className="w-3 h-3" />
                        Hover Preview Active
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-cyan-200 transition-colors leading-snug">
                      {project.title}
                    </h3>

                    <p className="text-sm text-slate-300 leading-relaxed">
                      {project.shortOverview}
                    </p>

                    {/* Scannable Impact Metric Pills */}
                    {project.metrics?.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {project.metrics.map((metric) => (
                          <span
                            key={metric}
                            className="px-2.5 py-1 rounded-md bg-cyan-400/10 border border-cyan-400/25 font-mono text-[10px] font-medium text-cyan-200"
                          >
                            {metric}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="space-y-4 pt-4 border-t border-white/[0.07]">
                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/[0.08] font-mono text-[11px] text-slate-300"
                        >
                          <TechIcon name={tech} className="w-3.5 h-3.5 shrink-0" />
                          <span>{tech}</span>
                        </span>
                      ))}
                    </div>

                    {/* Footer Actions */}
                    <div className="flex items-center justify-between gap-3 pt-1">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 group-hover:text-cyan-200 transition-colors">
                        View Project
                        <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </span>

                      <div
                        className="flex flex-wrap items-center gap-2"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {project.live && (
                          <Magnetic strength={0.28} maxOffset={7}>
                            <a
                              href={project.live}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${project.liveLabel || "Launch"} ${project.title}`}
                              className="btn-fluid inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-400/15 hover:bg-[#00e5ff] hover:text-slate-950 border border-[#00e5ff]/45 hover:shadow-[0_0_20px_rgba(0,229,255,0.38)] text-xs font-semibold text-cyan-200 transition-all"
                            >
                              <Play className="w-3.5 h-3.5 fill-current" />
                              {project.liveLabel || "Live Demo"}
                            </a>
                          </Magnetic>
                        )}
                        {project.downloadUrl && (
                          <Magnetic strength={0.28} maxOffset={7}>
                            <a
                              href={project.downloadUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Download ${project.title} on itch.io`}
                              className="btn-fluid inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-violet-500/15 hover:bg-violet-400 hover:text-slate-950 border border-violet-400/45 hover:shadow-[0_0_20px_rgba(139,92,246,0.38)] text-xs font-semibold text-violet-200 transition-all"
                            >
                              <Download className="w-3.5 h-3.5" />
                              {project.downloadLabel || "Download"}
                            </a>
                          </Magnetic>
                        )}
                        {project.github && (
                          <Magnetic strength={0.28} maxOffset={7}>
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`View ${project.title} on GitHub`}
                              className="btn-fluid inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.12] border border-white/10 hover:border-[#00e5ff]/45 text-xs font-medium text-slate-200 hover:text-white transition-all"
                            >
                              <Github className="w-3.5 h-3.5" />
                              GitHub
                            </a>
                          </Magnetic>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Desktop Cursor-Following Floating Preview Popup */}
      {!isTouchDevice && !selectedProject && (
        <ProjectPreviewPopup project={hoveredProject} pointerRef={pointerRef} />
      )}

      {/* Detailed Project Presentation Modal (also serves mobile tap preview) */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
