import type { SocialLink } from "@/lib/types";
import { SocialIcon } from "./SocialIcon";

// Plain footer: CSS gradients only, no images or scroll animation, so it adds
// nothing to page weight and renders straight from the HTML.
export function Footer({ socials }: { socials: SocialLink[] }) {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-purple-900/40 bg-[#020617] px-4 py-12 sm:px-8">
      {/* Soft accent glow rising from the bottom edge */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_120%_at_50%_120%,rgba(168,85,247,0.22),rgba(99,102,241,0.10)_45%,transparent_75%)]" />
      {/* Thin gradient line on top */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-fuchsia-500/60 to-cyan-400/50" />

      <div className="relative mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 md:flex-row">
        <div className="text-center md:text-left">
          <p className="font-display text-lg font-semibold text-white">
            Abdullah Ibne Ali<span className="text-purple-400">.</span>
          </p>
          <p className="text-sm text-slate-400">&copy; {year} · All rights reserved</p>
        </div>

        <div className="flex items-center gap-5 text-xl text-slate-300">
          {socials.map((social) => (
            <a
              key={social._id}
              href={social.url}
              target="_blank"
              rel="noreferrer"
              aria-label={social.platform}
              title={social.platform}
              className="transition duration-200 hover:-translate-y-0.5 hover:text-fuchsia-400"
            >
              <SocialIcon iconKey={social.iconKey} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
