"use client";

import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import { FiArrowRight, FiFileText, FiBriefcase } from "react-icons/fi";
import type { HeroContent, SocialLink } from "@/lib/types";
import { SocialIcon } from "../SocialIcon";
import { HeroCanvas, HAS_HERO_FRAMES } from "./HeroCanvas";
import { HeroPhoto } from "./HeroPhoto";

export function Hero({ hero, socials }: { hero: HeroContent | null; socials: SocialLink[] }) {
  const headline = hero?.headline ?? "Abdullah Ibne Ali";
  const subheadline =
    hero?.subheadline ??
    "I'm a Full Stack Web Developer crafting high-performance digital web applications, interactive UIs, and robust backend systems.";
  const roles = hero?.typewriterRoles?.length
    ? hero.typewriterRoles
    : ["Full Stack Developer @ Classytic", "MERN Stack Specialist", "Next.js & React Engineer"];

  // Entrance is plain CSS (see .hero-enter in globals.css) so the hero shows
  // as soon as the HTML arrives, even on slow machines before JS hydrates.
  const enter = (i: number) => ({ className: "hero-enter", style: { animationDelay: `${0.1 + i * 0.1}s` } });

  return (
    <section id="hero" className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 py-16 md:py-24 md:grid-cols-2 overflow-hidden">
      {/* Background Subtle Ambient Glow Orbs */}
      <div className="pointer-events-none absolute -top-20 -left-20 h-96 w-96 rounded-full bg-purple-600/20 blur-[120px]" />
      <div className="pointer-events-none absolute top-1/2 right-0 h-96 w-96 rounded-full bg-blue-600/20 blur-[120px]" />

      <div className="max-w-xl">
        {/* Classytic Work Badge */}
        <div style={enter(0).style} className="hero-enter mb-4 inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-950/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-purple-300 backdrop-blur-md">
          <FiBriefcase className="text-purple-400" />
          <span>Full-Stack Dev & Business Development @ <strong className="text-white font-bold underline decoration-purple-400">Classytic</strong></span>
        </div>

        {/* Reference Headline styling */}
        <h1 style={enter(1).style} className="hero-enter text-4xl font-extrabold tracking-tight md:text-6xl text-white">
          Abdullah <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">Ibne Ali</span>
        </h1>

        {/* Typewriter role */}
        <h2 style={enter(2).style} className="hero-enter mt-3 min-h-8 text-lg font-semibold text-cyan-400 md:text-xl flex items-center gap-2">
          <span>Role:</span>
          <span className="text-purple-300">
            <Typewriter words={roles} loop={0} cursor cursorStyle="|" typeSpeed={70} deleteSpeed={40} delaySpeed={1500} />
          </span>
        </h2>

        {/* Slogan & Subheadline */}
        <p style={enter(3).style} className="hero-enter mt-5 text-base leading-relaxed text-slate-300 md:text-lg">
          I Design & Build Experiences That Make an <span className="font-semibold text-purple-400 underline decoration-purple-500/50 underline-offset-4">Impact.</span>
          <br />
          <span className="mt-2 block text-sm text-slate-400">{subheadline}</span>
        </p>

        {/* Action Buttons */}
        <div style={enter(4).style} className="hero-enter mt-8 flex flex-wrap items-center gap-4">
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#contact"
            className="glass-button-primary flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold text-white shadow-xl shadow-purple-900/30"
          >
            <span>Start a Project</span>
            <FiArrowRight className="text-lg" />
          </motion.a>

          {hero?.cvUrl && (
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href={hero.cvUrl}
              target="_blank"
              rel="noreferrer"
              className="glass-button flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-slate-200 hover:text-white"
            >
              <FiFileText className="text-lg text-purple-400" />
              <span>View Resume</span>
            </motion.a>
          )}
        </div>

        {/* Social Icons Strip */}
        <div style={enter(5).style} className="hero-enter mt-8 flex items-center gap-4 border-t border-white/10 pt-6">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Follow Me:</span>
          <div className="flex gap-4 text-xl text-purple-400">
            {socials.map((social, i) => (
              <a
                key={social._id}
                style={{ animationDelay: `${0.65 + i * 0.08}s` }}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                aria-label={social.platform}
                className="hero-enter group relative block"
              >
                <span className="block transition duration-200 group-hover:scale-125 group-hover:text-sky-400 group-focus-visible:scale-125 group-focus-visible:text-sky-400">
                  <SocialIcon iconKey={social.iconKey} />
                </span>
                {/* Small name tooltip above the icon */}
                <span
                  role="tooltip"
                  className="pointer-events-none absolute bottom-full left-1/2 mb-2.5 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-md border border-purple-400/40 bg-slate-950/95 px-2 py-1 text-[0.7rem] font-semibold text-white opacity-0 shadow-lg shadow-purple-950/40 transition duration-150 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
                >
                  {social.platform}
                  <span className="absolute left-1/2 top-full -translate-x-1/2 border-4 border-transparent border-t-slate-950/95" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Hero Photo / Avatar Side */}
      <div className="hero-enter-right relative">
        {HAS_HERO_FRAMES ? <HeroCanvas /> : <HeroPhoto />}
      </div>
    </section>
  );
}
