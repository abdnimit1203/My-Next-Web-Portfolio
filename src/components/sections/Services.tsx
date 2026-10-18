"use client";

import { motion } from "framer-motion";
import {
  FiCode,
  FiLayers,
  FiShoppingCart,
  FiLayout,
  FiArrowRight,
  FiCheckCircle,
  FiStar,
  FiCheck,
  FiExternalLink,
} from "react-icons/fi";
import { SectionHeading } from "./About";

const SERVICES = [
  {
    id: "01",
    icon: FiCode,
    title: "Full-Stack Web Development",
    tagline: "End-to-End Modern Architecture",
    description:
      "Building fast, responsive, and scalable web applications with modern architecture using Next.js 16, React, Node.js, Express, and MongoDB.",
    features: [
      "Next.js 16 App Router & SSR",
      "Interactive Framer Motion UIs",
      "Scalable MERN Architecture",
    ],
    skills: ["React", "Next.js 16", "Node.js", "Express", "MongoDB Atlas"],
    accentGlow: "group-hover:border-cyan-400/50",
    iconColor: "text-cyan-400",
  },
  {
    id: "02",
    icon: FiLayers,
    title: "Custom Web Apps & SaaS",
    tagline: "Scalable Enterprise Platforms",
    description:
      "Crafting scalable SaaS platforms, multi-role user dashboards, real-time features, secure JWT authentication, and REST API architecture.",
    features: [
      "Role-Based Dashboards & Auth",
      "Real-time State & API Sync",
      "Secure JWT Authentication",
    ],
    skills: ["Dashboard UIs", "JWT Auth", "REST APIs", "MERN Stack"],
    accentGlow: "group-hover:border-purple-400/50",
    iconColor: "text-purple-400",
  },
  {
    id: "03",
    icon: FiShoppingCart,
    title: "E-Commerce Solutions",
    tagline: "High-Conversion Storefronts",
    description:
      "Creating seamless online storefronts with item catalogues, cart systems, Stripe checkout integrations, and role-based admin controls.",
    features: [
      "Stripe & Secure Checkout",
      "Cart & Inventory Workflows",
      "Admin Catalog Management",
    ],
    skills: ["Stripe Payments", "Cart Systems", "Inventory Workflows"],
    accentGlow: "group-hover:border-blue-400/50",
    iconColor: "text-blue-400",
  },
  {
    id: "04",
    icon: FiLayout,
    title: "API Integration & Performance",
    tagline: "Optimized Cloud Systems",
    description:
      "Designing robust RESTful API architecture, third-party service integrations, database query optimization, and Core Web Vitals performance.",
    features: [
      "Query Optimization & Caching",
      "Third-Party Service Sync",
      "Lighthouse 95+ Core Web Vitals",
    ],
    skills: ["REST APIs", "Node.js", "MongoDB Atlas", "Next.js 16"],
    accentGlow: "group-hover:border-fuchsia-400/50",
    iconColor: "text-fuchsia-400",
  },
];

export function Services() {
  const linkedinUrl = "https://www.linkedin.com/in/abdullah-ibne-ali";
  const classyticUrl = "https://classytic.com";

  return (
    <section id="services" className="relative mx-auto max-w-6xl px-6 py-24">
      {/* Cybernetic Wireframe Blueprint Background */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        {/* 40px Blueprint Wireframe Grid with Radial Fade */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(59,130,246,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(59,130,246,0.07)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_50%,#000_60%,transparent_100%)]" />

        {/* Outer Wireframe Technical Bounds */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-6xl h-full border-x border-cyan-500/10 opacity-70" />

        {/* Ambient Neon Glow Orbs */}
        <div className="absolute top-1/3 left-1/4 h-[420px] w-[420px] rounded-full bg-purple-600/15 blur-[140px]" />
        <div className="absolute bottom-1/4 right-1/4 h-[380px] w-[380px] rounded-full bg-cyan-500/12 blur-[130px]" />
      </div>

      <SectionHeading eyebrow="WHAT I DO" title="Services I Offer" />

      {/* Classytic Partnership Banner - Highlighted Cybernetic Design */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative mt-8 mb-14 overflow-hidden rounded-3xl border border-purple-500/50 bg-gradient-to-r from-purple-950/80 via-slate-950/90 to-indigo-950/80 p-6 sm:p-8 shadow-[0_0_50px_rgba(168,85,247,0.22)] backdrop-blur-2xl"
      >
        {/* Wireframe background pattern inside banner */}
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(168,85,247,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(168,85,247,0.08)_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_70%_70%_at_50%_50%,#000_60%,transparent_100%)]" />

        {/* Top glowing neon hairline */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-purple-400 to-transparent" />

        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-4 sm:gap-5">
            {/* Glowing Brand Avatar with Live Pulse (Hyperlinked to Classytic) */}
            <a
              href={classyticUrl}
              target="_blank"
              rel="noreferrer"
              title="Visit Classytic Official Website"
              className="group/avatar relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600 via-indigo-600 to-cyan-500 p-[1.5px] shadow-xl shadow-purple-950/60 hover:scale-105 transition duration-300"
            >
              <div className="flex h-full w-full items-center justify-center rounded-2xl bg-slate-950/90 font-display text-2xl font-black text-transparent bg-clip-text bg-gradient-to-br from-purple-300 via-white to-cyan-300 group-hover/avatar:from-white group-hover/avatar:to-purple-300 transition">
                C
              </div>
              <span className="absolute -top-1 -right-1 flex h-4 w-4">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-4 w-4 rounded-full bg-emerald-500 border-2 border-slate-950" />
              </span>
            </a>

            <div>
              {/* Highlight Badges */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-400/40 bg-purple-950/80 px-2.5 py-0.5 font-mono text-[0.65rem] font-bold text-purple-200 uppercase tracking-wider shadow-inner">
                  <FiStar className="text-purple-400" />
                  Featured Collaboration
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-950/50 px-2.5 py-0.5 font-mono text-[0.65rem] font-semibold text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Active Partnership
                </span>
              </div>

              <h4 className="mt-2 text-lg sm:text-xl font-bold text-white flex items-center gap-2">
                <span>
                  Working with{" "}
                  <a
                    href={classyticUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-300 to-indigo-300 font-display hover:opacity-90 transition group/brand"
                  >
                    <span className="underline decoration-purple-400/50 underline-offset-4 group-hover/brand:decoration-purple-300">
                      Classytic
                    </span>
                    <FiExternalLink className="text-purple-300 text-sm opacity-75 group-hover/brand:opacity-100 group-hover/brand:translate-x-0.5 transition" />
                  </a>
                </span>
                <FiCheckCircle className="text-emerald-400 text-base shrink-0" />
              </h4>

              <p className="mt-1 text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
                Delivering full-stack web solutions, high-performance architecture, e-commerce platforms, and creative digital engineering through{" "}
                <a
                  href={classyticUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-bold text-purple-300 hover:text-white underline decoration-purple-500/50 underline-offset-2 transition"
                >
                  Classytic
                </a>.
              </p>
            </div>
          </div>

          {/* Standout CTA Button */}
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="group relative flex items-center gap-2.5 rounded-2xl border border-purple-400/50 bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 px-6 py-3.5 text-xs sm:text-sm font-semibold text-white shadow-[0_0_30px_rgba(168,85,247,0.45)] hover:shadow-[0_0_40px_rgba(168,85,247,0.75)] hover:border-purple-300 transition duration-300 shrink-0 self-stretch sm:self-auto justify-center"
          >
            <span>Get Service via LinkedIn</span>
            <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>
      </motion.div>

      {/* Services 4-Card Grid with Elevated Wireframe Aesthetic */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {SERVICES.map((service, i) => {
          const Icon = service.icon;

          return (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-slate-950/75 p-6 backdrop-blur-xl transition duration-300 shadow-xl ${service.accentGlow} hover:shadow-2xl hover:shadow-purple-950/40`}
            >
              {/* Subtle inner wireframe blueprint grid */}
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:16px_16px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_50%,transparent_100%)] opacity-70" />

              {/* Top hover neon hairline accent */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400/0 to-transparent group-hover:via-cyan-400/70 transition duration-500" />

              {/* Card Body */}
              <div className="relative z-10">
                {/* Header: Icon + Wireframe Index Pill */}
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-gradient-to-br from-slate-900/95 to-slate-950/95 text-xl ${service.iconColor} shadow-lg shadow-black/50 group-hover:scale-110 group-hover:border-purple-400/50 transition duration-300`}
                  >
                    <Icon />
                  </div>

                  {/* Wireframe Step Index */}
                  <div className="flex items-center gap-1.5 rounded-full border border-white/10 bg-slate-900/80 px-2.5 py-0.5 font-mono text-[0.68rem] font-bold text-slate-400 group-hover:text-cyan-300 group-hover:border-cyan-500/40 transition">
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-400/80 animate-pulse" />
                    <span>{service.id}</span>
                  </div>
                </div>

                <h3 className="mt-5 font-display text-lg font-bold text-white group-hover:text-purple-300 transition leading-snug">
                  {service.title}
                </h3>

                <p className="mt-2.5 text-xs leading-relaxed text-slate-300/90">
                  {service.description}
                </p>

                {/* Key Deliverables Bullet Specs */}
                <div className="mt-4 space-y-1.5 pt-3.5 border-t border-white/5">
                  {service.features.map((feat) => (
                    <div
                      key={feat}
                      className="flex items-center gap-2 text-[0.7rem] text-slate-400 font-medium"
                    >
                      <FiCheck className="text-cyan-400 shrink-0 text-xs" />
                      <span className="truncate">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Tech Tags Section (Targeted by User Red Arrows) */}
              <div className="relative z-10 mt-6 pt-4 border-t border-white/10">
                <div className="mb-2 flex items-center justify-between text-[0.62rem] font-mono text-slate-400 uppercase tracking-wider">
                  <span>Tech Stack</span>
                  <span className="text-cyan-400/90 font-bold group-hover:translate-x-0.5 transition flex items-center gap-1">
                    <span className="h-1 w-1 rounded-full bg-cyan-400 animate-ping" />
                    READY
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {service.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-cyan-500/25 bg-cyan-950/30 px-2.5 py-1 font-mono text-[0.65rem] font-medium text-cyan-300 backdrop-blur-md group-hover:border-cyan-400/50 group-hover:bg-cyan-900/40 transition"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

