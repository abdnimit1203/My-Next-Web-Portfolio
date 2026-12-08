"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { createPortal } from "react-dom";
import { FiX, FiGithub, FiExternalLink, FiKey, FiMail, FiLayers, FiPlay, FiArrowLeft, FiChevronLeft, FiChevronRight, FiZoomIn, FiZoomOut, FiMaximize2 } from "react-icons/fi";
import type { Project } from "@/lib/types";
import { setModalOpen } from "@/lib/modalBus";

function getYouTubeEmbedUrl(url?: string): string | null {
  if (!url) return null;
  const regExp = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/|youtube\.com\/shorts\/)([^"&?\/\s]{11})/;
  const match = url.match(regExp);
  if (match && match[1]) {
    return `https://www.youtube.com/embed/${match[1]}?autoplay=1&rel=0`;
  }
  return null;
}

function getYouTubeThumbnail(url?: string): string | null {
  if (!url) return null;
  const regExp = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/|youtube\.com\/shorts\/)([^"&?\/\s]{11})/;
  const match = url.match(regExp);
  if (match && match[1]) {
    return `https://img.youtube.com/vi/${match[1]}/mqdefault.jpg`;
  }
  return null;
}

/** Hover auto-scroll speed for tall screenshots, in pixels per second. Lower = slower. */
const SCROLL_SPEED_PX_PER_SEC = 110;

/**
 * Preview box for one image. A landscape cover fills the box; a tall
 * full-page screenshot scrolls top to bottom on hover at a steady,
 * readable speed (duration scales with the image height). Click opens
 * the full-size viewer.
 */
function ScrollShot({ src, alt, onOpen }: { src: string; alt: string; onOpen: () => void }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [tall, setTall] = useState(false);
  const [dist, setDist] = useState(0);

  const measure = useCallback(() => {
    const box = boxRef.current;
    const img = imgRef.current;
    if (!box || !img || !img.naturalWidth) return;
    const renderedH = (img.naturalHeight / img.naturalWidth) * box.clientWidth;
    const isTall = renderedH > box.clientHeight + 8;
    setTall(isTall);
    setDist(isTall ? renderedH - box.clientHeight : 0);
  }, []);

  useEffect(() => {
    if (imgRef.current?.complete) measure();
  }, [src, measure]);

  const seconds = Math.min(40, Math.max(2, dist / SCROLL_SPEED_PX_PER_SEC));
  const boxStyle = { "--shot-d": `-${dist}px`, "--shot-t": `${seconds}s` } as React.CSSProperties;

  return (
    <div
      ref={boxRef}
      onClick={onOpen}
      onMouseEnter={measure}
      style={boxStyle}
      className="shot-scroll aspect-video w-full rounded-xl sm:rounded-2xl border border-white/15 bg-slate-900 shadow-inner overflow-hidden cursor-zoom-in group relative"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onLoad={measure}
        className={tall ? "shot-tall block w-full h-auto" : "block w-full h-full object-cover object-top"}
      />
      <div className="absolute bottom-2 left-2 flex items-center gap-1.5 rounded-md bg-slate-950/85 px-2 py-0.5 text-[0.6rem] sm:text-[0.65rem] font-medium text-cyan-400 backdrop-blur-md">
        <FiMaximize2 />
        {tall ? "Hover to scroll · Click for full view" : "Click for full view"}
      </div>
    </div>
  );
}

/**
 * Full-screen image viewer. It is a "view mode" of the project modal, not a
 * second stacked modal: one Back button / Esc returns to the project details.
 * Tall screenshots open fitted to width and scroll naturally; zoom with the
 * buttons, +/- keys, Ctrl+wheel or double-click, and drag to pan when zoomed.
 */
function ImageViewer({
  images,
  index,
  title,
  onIndex,
  onBack,
}: {
  images: string[];
  index: number;
  title: string;
  onIndex: (i: number) => void;
  onBack: () => void;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(1);
  const drag = useRef<{ x: number; y: number; left: number; top: number } | null>(null);

  const clamp = (z: number) => Math.min(4, Math.max(0.5, Math.round(z * 100) / 100));
  const go = useCallback(
    (d: number) => {
      if (images.length < 2) return;
      setZoom(1);
      scrollRef.current?.scrollTo({ top: 0, left: 0 });
      onIndex((index + d + images.length) % images.length);
    },
    [images.length, index, onIndex]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onBack();
      } else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "+" || e.key === "=") setZoom((z) => clamp(z + 0.25));
      else if (e.key === "-") setZoom((z) => clamp(z - 0.25));
      else if (e.key === "0") setZoom(1);
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [go, onBack]);

  const onWheel = (e: React.WheelEvent) => {
    if (!e.ctrlKey) return;
    e.preventDefault();
    setZoom((z) => clamp(z - e.deltaY * 0.002));
  };

  const iconBtn = "h-7 w-7 flex items-center justify-center rounded-full text-slate-300 hover:bg-white/15 hover:text-white";
  const navBtn = "absolute top-1/2 -translate-y-1/2 h-10 w-10 flex items-center justify-center rounded-full bg-slate-900/80 border border-white/15 text-white hover:bg-purple-600 transition";

  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.15 }}
      className="fixed inset-0 z-[1000] flex flex-col bg-slate-950/95 backdrop-blur-md"
    >
      {/* Toolbar */}
      <div className="flex items-center gap-2 border-b border-white/10 px-3 py-2.5 sm:px-5">
        <button
          onClick={onBack}
          className="flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 px-4 py-2 text-sm font-bold text-white shadow-lg shadow-purple-900/40 border border-purple-300/40 hover:brightness-110 transition"
        >
          <FiArrowLeft className="text-base" /> Back to project
        </button>
        <p className="hidden sm:block truncate text-xs text-slate-400 ml-2">{title}</p>
        <span className="ml-auto font-mono text-[0.7rem] text-slate-400">
          {index + 1} / {images.length}
        </span>
        <div className="flex items-center gap-1 rounded-full bg-white/5 p-1">
          <button onClick={() => setZoom((z) => clamp(z - 0.25))} className={iconBtn} aria-label="Zoom out">
            <FiZoomOut />
          </button>
          <button onClick={() => setZoom(1)} className="min-w-12 rounded-full px-1 font-mono text-[0.7rem] text-slate-300 hover:bg-white/15 hover:text-white" aria-label="Reset zoom">
            {Math.round(zoom * 100)}%
          </button>
          <button onClick={() => setZoom((z) => clamp(z + 0.25))} className={iconBtn} aria-label="Zoom in">
            <FiZoomIn />
          </button>
        </div>
      </div>

      {/* Image area */}
      <div className="relative flex-1 min-h-0">
        <div
          ref={scrollRef}
          onWheel={onWheel}
          onDoubleClick={() => setZoom((z) => (z > 1 ? 1 : 2))}
          onPointerDown={(e) => {
            if (e.pointerType !== "mouse" || zoom <= 1 || !scrollRef.current) return;
            const el = scrollRef.current;
            drag.current = { x: e.clientX, y: e.clientY, left: el.scrollLeft, top: el.scrollTop };
          }}
          onPointerMove={(e) => {
            if (!drag.current || !scrollRef.current) return;
            const el = scrollRef.current;
            el.scrollLeft = drag.current.left - (e.clientX - drag.current.x);
            el.scrollTop = drag.current.top - (e.clientY - drag.current.y);
          }}
          onPointerUp={() => (drag.current = null)}
          onPointerLeave={() => (drag.current = null)}
          className={`h-full w-full overflow-auto overscroll-contain ${zoom > 1 ? "cursor-grab active:cursor-grabbing" : "cursor-zoom-in"}`}
        >
          {/* min-h-full + items-center: a short image sits in the middle of the screen; a tall one scrolls from the top */}
          <div className="flex min-h-full items-center py-4 px-2 sm:px-16">
          <div className="mx-auto" style={{ width: `${zoom * 100}%`, maxWidth: `${zoom * 1200}px` }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={images[index]}
              alt={`${title} screenshot ${index + 1}`}
              referrerPolicy="no-referrer"
              draggable={false}
              className="block w-full h-auto rounded-lg shadow-2xl select-none"
            />
          </div>
          </div>
        </div>

        {images.length > 1 && (
          <>
            <button onClick={() => go(-1)} className={`${navBtn} left-2`} aria-label="Previous image">
              <FiChevronLeft className="text-xl" />
            </button>
            <button onClick={() => go(1)} className={`${navBtn} right-2`} aria-label="Next image">
              <FiChevronRight className="text-xl" />
            </button>
          </>
        )}
      </div>

      <p className="hidden sm:block border-t border-white/10 py-1.5 text-center text-[0.65rem] text-slate-500">
        Scroll to read · Double-click or Ctrl + wheel to zoom · Drag to move when zoomed · Arrow keys for next image · Esc to go back
      </p>
    </motion.div>,
    document.body
  );
}

export function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const [activeMedia, setActiveMedia] = useState<"video" | number>("video");
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);

  // Reset active media when project changes: first picture first; the video stays one tap away
  // (first thumbnail). Only a project with no pictures opens straight on the video.
  useEffect(() => {
    if (project?.images?.length || !project?.videoUrl) {
      setActiveMedia(0);
    } else {
      setActiveMedia("video");
    }
    setViewerIndex(null);
  }, [project]);

  // Esc closes the modal (the image viewer handles its own Esc first).
  useEffect(() => {
    if (!project || viewerIndex !== null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [project, viewerIndex, onClose]);

  // Lock body scroll when open, and tell the nav to drop its sticky/fixed
  // positioning for the duration — toggling `overflow: hidden` on body
  // removes the scrollbar and can leave `position: sticky` elements stuck
  // in a broken state in Chromium; explicitly re-mounting the nav's sticky
  // class after close sidesteps that instead of fighting the browser bug.
  useEffect(() => {
    if (!project) return;

    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    document.body.style.paddingRight = `${scrollbarWidth}px`;
    setModalOpen(true);

    return () => {
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
      setModalOpen(false);
    };
  }, [project]);

  if (!project) return null;

  const images = project.images && project.images.length > 0 ? project.images : [];
  const currentImageIndex = typeof activeMedia === "number" ? activeMedia : 0;
  const currentImage = images[currentImageIndex] || "";
  const isVideoActive = activeMedia === "video" && Boolean(project.videoUrl);

  return (
    <AnimatePresence>
      {/* Fixed Outer Container with Single Clean Scroll Container for Mobile & Desktop */}
      <div className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-2 sm:p-6 overflow-y-auto bg-slate-950/85 backdrop-blur-md">
        {/* Backdrop overlay listener */}
        <div
          onClick={onClose}
          className="fixed inset-0 z-0 bg-transparent"
        />

        {/* Modal Window Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          transition={{ duration: 0.15, ease: "easeOut" }}
          className="glass-card relative z-10 w-full max-w-4xl rounded-2xl sm:rounded-3xl border border-white/20 bg-slate-950 p-4 sm:p-8 shadow-2xl shadow-purple-950/60 my-auto"
        >
          {/* Top Close Bar for Mobile & Desktop */}
          <div className="flex items-center justify-between pb-3 mb-2 border-b border-white/10 sm:border-0 sm:pb-0 sm:mb-0">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/30 bg-purple-950/40 px-2.5 py-0.5 text-[0.7rem] font-semibold text-purple-300 sm:hidden">
              <FiLayers className="text-purple-400" />
              <span>Project Details</span>
            </div>

            <button
              onClick={onClose}
              className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-white/10 text-slate-300 hover:bg-white/20 hover:text-white transition duration-200 ml-auto"
              aria-label="Close modal"
            >
              <FiX className="text-lg sm:text-xl" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Left side: Video / Main Image Preview + Gallery Thumbnails */}
            <div className="lg:col-span-7 flex flex-col gap-3">
              {/* Media Preview Container */}
              {isVideoActive ? (
                <div className="relative aspect-video w-full rounded-xl sm:rounded-2xl border border-red-500/30 bg-black shadow-2xl overflow-hidden">
                  {getYouTubeEmbedUrl(project.videoUrl) ? (
                    <iframe
                      src={getYouTubeEmbedUrl(project.videoUrl)!}
                      title={`${project.title} Video Demo`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="h-full w-full border-0"
                    />
                  ) : (
                    <video
                      src={project.videoUrl}
                      controls
                      autoPlay
                      className="h-full w-full object-cover"
                    />
                  )}
                </div>
              ) : (
                currentImage ? (
                  <ScrollShot
                    key={currentImage}
                    src={currentImage}
                    alt={project.title}
                    onOpen={() => setViewerIndex(currentImageIndex)}
                  />
                ) : (
                  <div className="aspect-video w-full rounded-xl sm:rounded-2xl border border-white/15 bg-slate-900 flex items-center justify-center text-slate-500 text-xs sm:text-sm">
                    No preview image available
                  </div>
                )
              )}

              {/* Gallery Thumbnails (Video thumbnail placed FIRST before images) */}
              {(project.videoUrl || images.length > 1) && (
                <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto pb-1 scrollbar-none">
                  {/* First Item: Video Demo Thumbnail if available */}
                  {project.videoUrl && (
                    <button
                      type="button"
                      onClick={() => setActiveMedia("video")}
                      className={`relative aspect-video w-16 sm:w-20 shrink-0 overflow-hidden rounded-lg sm:rounded-xl border-2 transition duration-150 group/thumb ${
                        isVideoActive
                          ? "border-red-500 ring-2 ring-red-500/50 scale-105"
                          : "border-white/10 opacity-70 hover:opacity-100"
                      }`}
                      title="Play Video Demo"
                    >
                      {getYouTubeThumbnail(project.videoUrl) ? (
                        /* eslint-disable-next-html-element-suppress */
                        <img
                          src={getYouTubeThumbnail(project.videoUrl)!}
                          alt="Video Thumbnail"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="h-full w-full bg-slate-900 flex items-center justify-center" />
                      )}
                      <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover/thumb:bg-black/20 transition">
                        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-red-600 text-white shadow-md">
                          <FiPlay className="text-xs fill-white ml-0.5" />
                        </div>
                      </div>
                      <span className="absolute bottom-0 inset-x-0 text-center font-mono text-[0.55rem] font-bold text-white bg-red-950/85 py-0.5">
                        VIDEO
                      </span>
                    </button>
                  )}

                  {/* Image Thumbnails */}
                  {images.map((img, idx) => (
                    <button
                      type="button"
                      key={idx}
                      onClick={() => setActiveMedia(idx)}
                      className={`relative aspect-video w-16 sm:w-20 shrink-0 overflow-hidden rounded-lg sm:rounded-xl border-2 transition duration-150 ${
                        !isVideoActive && currentImageIndex === idx
                          ? "border-purple-500 ring-2 ring-purple-500/50 scale-105"
                          : "border-white/10 opacity-60 hover:opacity-100"
                      }`}
                    >
                      {/* eslint-disable-next-html-element-suppress */}
                      <img
                        src={img}
                        alt={`Thumbnail ${idx + 1}`}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right side: Details, Tech Stack, Demo Credentials, Links */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
              <div>
                <div className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-purple-500/30 bg-purple-950/40 px-2.5 py-0.5 text-[0.7rem] font-semibold text-purple-300 mb-2">
                  <FiLayers className="text-purple-400" />
                  <span>Featured Project</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">{project.title}</h2>
                <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed whitespace-pre-line">
                  {project.description}
                </p>
              </div>

              {/* Tech Icons */}
              {project.techIcons && project.techIcons.length > 0 && (
                <div>
                  <h4 className="text-[0.65rem] sm:text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">Technologies Used</h4>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {project.techIcons.map((icon, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-center h-7 w-7 sm:h-8 sm:w-8 rounded-lg border border-white/10 bg-slate-900/80 p-1"
                      >
                        {/* eslint-disable-next-html-element-suppress */}
                        <img
                          src={icon}
                          alt="tech"
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-contain"
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Demo Credentials Notice */}
              {(project.demoEmail || project.demoPassword) && (
                <div className="rounded-xl border border-cyan-500/30 bg-cyan-950/30 p-2.5 sm:p-3 text-[0.7rem] sm:text-xs text-slate-300 backdrop-blur-md">
                  <p className="font-bold text-cyan-400 flex items-center gap-1 mb-0.5">
                    <FiKey /> Demo Account Credentials:
                  </p>
                  {project.demoEmail && (
                    <p className="flex items-center gap-1 mt-0.5">
                      <FiMail className="text-slate-400" /> Email: <span className="font-mono text-cyan-300">{project.demoEmail}</span>
                    </p>
                  )}
                  {project.demoPassword && (
                    <p className="flex items-center gap-1 mt-0.5">
                      <FiKey className="text-slate-400" /> Password: <span className="font-mono text-cyan-300">{project.demoPassword}</span>
                    </p>
                  )}
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3 pt-2">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="glass-button-primary flex flex-1 items-center justify-center gap-2 rounded-xl py-3 text-xs font-bold text-white shadow-lg"
                  >
                    <span>Live Demo</span>
                    <FiExternalLink />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="glass-button flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-semibold text-slate-200 hover:text-white"
                  >
                    <FiGithub className="text-base" />
                    <span>Code</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {viewerIndex !== null && images.length > 0 && (
        <ImageViewer
          key="viewer"
          images={images}
          index={viewerIndex}
          title={project.title}
          onIndex={(i) => {
            setViewerIndex(i);
            setActiveMedia(i);
          }}
          onBack={() => setViewerIndex(null)}
        />
      )}
    </AnimatePresence>
  );
}
