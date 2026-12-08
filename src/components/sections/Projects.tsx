"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import { FiGithub, FiExternalLink, FiMaximize2, FiKey, FiStar, FiPlay } from "react-icons/fi";
import type { Project, Category } from "@/lib/types";
import { SectionHeading } from "./About";

// The modal (image viewer, video, gallery) is only needed after a click, so
// keep it out of the first JavaScript the page has to load.
const ProjectModal = dynamic(() => import("../ProjectModal").then((m) => m.ProjectModal), { ssr: false });

export function Projects({ projects, categories }: { projects: Project[]; categories: Category[] }) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [filter, setFilter] = useState<string>("all");

  const activeProjects = projects.filter((p) => p.active !== false);
  const featuredCount = activeProjects.filter((p) => Boolean(p.featured)).length;
  // Only show category tabs that actually have projects in them.
  const categoryTabs = categories.map((c) => ({
    ...c,
    count: activeProjects.filter((p) => p.category === c.value).length,
  })).filter((c) => c.count > 0);

  const visibleProjects =
    filter === "all"
      ? activeProjects
      : filter === "featured"
        ? activeProjects.filter((p) => Boolean(p.featured))
        : activeProjects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="relative mx-auto max-w-6xl px-6 py-24">
      {/* Cybernetic Wireframe Blueprint Background */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        {/* 40px Blueprint Wireframe Grid with Radial Fade */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(59,130,246,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(59,130,246,0.06)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_50%,#000_60%,transparent_100%)]" />

        {/* Outer Wireframe Technical Bounds */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-6xl h-full border-x border-cyan-500/10 opacity-70" />

        {/* Ambient Neon Glow Orbs */}
        <div className="absolute top-1/4 right-1/4 h-[440px] w-[440px] rounded-full bg-purple-600/15 blur-[140px]" />
        <div className="absolute bottom-1/3 left-1/4 h-[400px] w-[400px] rounded-full bg-cyan-500/12 blur-[130px]" />
      </div>

      <SectionHeading eyebrow="My Recent Work" title="Portfolio & Case Studies" />

      {/* Filter Tabs with High-Tech Wireframe Styling */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <button
          onClick={() => setFilter("all")}
          className={`group flex items-center gap-2 rounded-full px-5 py-2 text-xs font-mono font-bold transition duration-150 ${
            filter === "all"
              ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-[0_0_20px_rgba(168,85,247,0.4)] border border-purple-400/40"
              : "bg-slate-900/80 text-slate-200 border border-purple-400/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_6px_18px_-8px_rgba(168,85,247,0.55)] hover:text-white hover:border-purple-300/70 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_0_18px_rgba(168,85,247,0.35)] backdrop-blur-md"
          }`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${filter === "all" ? "bg-cyan-300 animate-pulse" : "bg-purple-400/70"}`} />
          <span>All Work</span>
          <span className="rounded-md bg-purple-500/25 px-1.5 py-0.5 text-[0.65rem] text-purple-50 ring-1 ring-purple-300/25">{activeProjects.length}</span>
        </button>

        {categoryTabs.map((c) => (
          <button
            key={c.value}
            onClick={() => setFilter(c.value)}
            title={c.label}
            className={`group flex items-center gap-2 rounded-full px-5 py-2 text-xs font-mono font-bold transition duration-150 ${
              filter === c.value
                ? "bg-gradient-to-r from-cyan-600 to-indigo-600 text-white shadow-[0_0_20px_rgba(6,182,212,0.35)] border border-cyan-400/40"
                : "bg-slate-900/80 text-slate-200 border border-purple-400/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_6px_18px_-8px_rgba(168,85,247,0.55)] hover:text-white hover:border-purple-300/70 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_0_18px_rgba(168,85,247,0.35)] backdrop-blur-md"
            }`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${filter === c.value ? "bg-cyan-300 animate-pulse" : "bg-purple-400/70"}`} />
            <span>{c.short || c.label}</span>
            <span className="rounded-md bg-purple-500/25 px-1.5 py-0.5 text-[0.65rem] text-purple-50 ring-1 ring-purple-300/25">{c.count}</span>
          </button>
        ))}

        <button
          onClick={() => setFilter("featured")}
          className={`group flex items-center gap-2 rounded-full px-5 py-2 text-xs font-mono font-bold transition duration-150 ${
            filter === "featured"
              ? "bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 text-white shadow-[0_0_25px_rgba(236,72,153,0.4)] border border-pink-400/40"
              : "bg-slate-900/80 text-slate-200 border border-purple-400/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_6px_18px_-8px_rgba(168,85,247,0.55)] hover:text-white hover:border-purple-300/70 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_0_18px_rgba(168,85,247,0.35)] backdrop-blur-md"
          }`}
        >
          <FiStar className={filter === "featured" ? "text-amber-300 fill-amber-300" : "text-amber-400/80"} />
          <span>Featured Only</span>
          <span className="rounded-md bg-purple-500/25 px-1.5 py-0.5 text-[0.65rem] text-purple-50 ring-1 ring-purple-300/25">{featuredCount}</span>
        </button>
      </div>

      <motion.div layout className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {/* initial={false}: cards render visible in the HTML; the fade only
            plays when switching filter tabs, not on page load. */}
        <AnimatePresence mode="popLayout" initial={false}>
          {visibleProjects.map((project, i) => {
            const mainImage = project.images && project.images[0] ? project.images[0] : "";
            const projectIndex = String(i + 1).padStart(2, "0");

            return (
              <motion.article
                key={project._id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.15, ease: "easeOut" }}
                whileHover={{ y: -6, transition: { duration: 0.15 } }}
                className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-slate-950/75 backdrop-blur-xl transition-all duration-150 shadow-xl hover:border-purple-500/50 hover:shadow-[0_0_35px_rgba(168,85,247,0.3)]"
              >
                {/* Subtle inner wireframe blueprint grid */}
                <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:16px_16px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_50%,transparent_100%)] opacity-70" />

                {/* Top hover neon hairline accent */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400/0 to-transparent group-hover:via-cyan-400/70 transition duration-300 z-30" />

                {/* Wireframe Card Top Meta Bar */}
                <div className="relative z-20 flex items-center justify-between border-b border-white/10 bg-slate-950/90 px-4 py-2 font-mono text-[0.65rem] text-slate-400">
                  <div className="flex items-center gap-2">
                    <span className="flex gap-1">
                      <span className="h-2 w-2 rounded-full bg-red-500/70" />
                      <span className="h-2 w-2 rounded-full bg-amber-500/70" />
                      <span className="h-2 w-2 rounded-full bg-emerald-500/70" />
                    </span>
                    <span className="font-semibold text-slate-300">CASE_{projectIndex}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    {project.videoUrl && (
                      <span className="flex items-center gap-1 rounded-full border border-red-500/40 bg-red-950/70 px-2 py-0.5 text-[0.6rem] font-bold text-red-300 uppercase tracking-wider">
                        <FiPlay className="text-red-400 fill-red-400 text-[0.55rem]" />
                        Video
                      </span>
                    )}
                    {project.featured && (
                      <span className="flex items-center gap-1 rounded-full border border-pink-400/40 bg-pink-950/70 px-2 py-0.5 text-[0.6rem] font-bold text-pink-300 uppercase tracking-wider">
                        <FiStar className="text-amber-300 fill-amber-300 text-[0.65rem]" />
                        Featured
                      </span>
                    )}
                    <span className="text-[0.6rem] text-cyan-400/80 font-semibold tracking-wider">DEPLOYED</span>
                  </div>
                </div>

                {/* Project Card Image Container with Hover Scroll */}
                <div
                  onClick={() => setSelectedProject(project)}
                  className="screen-scroll-container relative aspect-video w-full cursor-pointer bg-slate-950 overflow-hidden"
                >
                  {/* Floating Video Indicator if project has video */}
                  {project.videoUrl && (
                    <div className="absolute top-2 left-2 z-20 flex items-center gap-1 rounded-full bg-slate-950/85 border border-red-500/40 px-2.5 py-0.5 text-[0.62rem] font-mono font-bold text-red-300 shadow-[0_0_12px_rgba(239,68,68,0.4)] backdrop-blur-md">
                      <FiPlay className="text-red-400 fill-red-400 text-[0.6rem]" />
                      <span>DEMO VIDEO</span>
                    </div>
                  )}

                  {mainImage ? (
                    /* eslint-disable-next-html-element-suppress */
                    <img
                      src={mainImage}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-slate-500 text-xs font-mono">
                      // NO_PREVIEW_ASSET
                    </div>
                  )}

                  {/* Overlay hover badge */}
                  <div className="absolute inset-0 flex items-center justify-center bg-slate-950/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                    <span className="flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 px-4 py-2 text-xs font-bold text-white shadow-lg backdrop-blur-md border border-white/20">
                      {project.videoUrl ? <FiPlay className="text-red-300 fill-red-300" /> : <FiMaximize2 />}
                      <span>{project.videoUrl ? "Watch Video & Case Study" : "View Case Study"}</span>
                    </span>
                  </div>
                </div>

              {/* Card Body */}
              <div className="relative z-10 flex flex-1 flex-col gap-3 p-6">
                <div className="flex items-start justify-between gap-2">
                  <h3
                    onClick={() => setSelectedProject(project)}
                    className="font-display text-lg font-bold text-white group-hover:text-purple-300 cursor-pointer transition leading-snug"
                  >
                    {project.title}
                  </h3>
                </div>

                <p className="line-clamp-3 text-xs text-slate-300/90 leading-relaxed">
                  {project.description}
                </p>

                {/* Tech Stack Icons with Wireframe Badges */}
                {project.techIcons && project.techIcons.length > 0 && (
                  <div className="flex items-center gap-2 pt-1 flex-wrap">
                    {project.techIcons.map((icon, idx) => (
                      <div
                        key={idx}
                        className="h-7 w-7 rounded-lg bg-slate-900/90 p-1.5 border border-cyan-500/20 shadow-inner flex items-center justify-center group-hover:border-cyan-400/40 transition"
                      >
                        {/* eslint-disable-next-html-element-suppress */}
                        <img
                          src={icon}
                          alt="tech icon"
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-contain"
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                          }}
                        />
                      </div>
                    ))}
                  </div>
                )}

                {/* Demo email chip */}
                {project.demoEmail && (
                  <div className="mt-1 flex items-center gap-1.5 rounded-lg border border-cyan-500/20 bg-cyan-950/30 px-2.5 py-1 text-[0.7rem] text-slate-300 font-mono">
                    <FiKey className="text-cyan-400 text-xs" />
                    <span>Demo: <span className="text-cyan-300 font-semibold">{project.demoEmail}</span></span>
                  </div>
                )}

                {/* Card Action Buttons */}
                <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-4 text-xs font-semibold">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="text-purple-400 hover:text-purple-300 flex items-center gap-1 transition font-mono"
                  >
                    <span>Details & Gallery</span>
                    <span>&rarr;</span>
                  </button>

                  <div className="flex items-center gap-2.5">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-slate-900/80 px-2.5 py-1 text-slate-300 hover:text-white hover:border-white/30 transition text-[0.7rem]"
                        title="GitHub Code"
                      >
                        <FiGithub className="text-xs" />
                        <span>Code</span>
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1.5 rounded-lg border border-cyan-500/30 bg-cyan-950/40 px-2.5 py-1 text-cyan-300 hover:text-white hover:border-cyan-400 hover:bg-cyan-900/50 transition text-[0.7rem] font-bold shadow-[0_0_10px_rgba(6,182,212,0.2)]"
                        title="Live Demo"
                      >
                        <FiExternalLink className="text-xs" />
                        <span>Live</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          );
        })}
        </AnimatePresence>
      </motion.div>

      {/* Interactive Project Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
