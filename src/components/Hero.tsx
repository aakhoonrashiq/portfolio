"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Download,
  Mail,
  Linkedin,
  Github,
  MapPin,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/data";
import { RobotHeroVisual } from "./RobotHeroVisual";

export function Hero() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex flex-col justify-center pt-24 pb-10 md:pt-28 md:pb-12 overflow-hidden"
    >
      {/* Subtle architectural vertical guide lines (inspired by reference editorial layout) */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute inset-y-0 left-[14%] w-px bg-[#8EB69B]/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute inset-y-0 left-[48%] w-px bg-[#8EB69B]/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute inset-y-0 right-[10%] w-px bg-[#8EB69B]/10"
      />

      <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Left Editorial Content */}
          <div className="lg:col-span-6 text-left">
            {/* Eyebrow badge */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 rounded-full border border-[#8EB69B]/35 bg-[#0B2B26]/80 px-3.5 py-1.5 text-[11px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.16em] text-[#DAF1DE] mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#DAF1DE] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#8EB69B]" />
              </span>
              {SITE_CONFIG.role}
            </motion.div>

            {/* Statement Headline with left vertical bar accent */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="relative pl-5 sm:pl-6"
            >
              <span
                aria-hidden="true"
                className="absolute left-0 top-1 bottom-1 w-[4px] sm:w-[5px] rounded-full bg-gradient-to-b from-[#DAF1DE] via-[#8EB69B] to-[#235347]"
              />
              <p className="font-[family-name:var(--font-space-grotesk)] text-sm sm:text-base uppercase tracking-[0.26em] text-[#8EB69B] font-medium mb-2">
                Here and Now • {SITE_CONFIG.name}
              </p>
              <h1 className="font-[family-name:var(--font-space-grotesk)] text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-[4rem] font-bold tracking-tight text-[#DAF1DE] leading-[1.06]">
                FUTURE OF{" "}
                <span className="text-gradient-animated block sm:inline">
                  DATA &amp; AI
                </span>
              </h1>
            </motion.div>

            {/* Supporting description with thin vertical accent line */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2 }}
              className="mt-6 flex items-start gap-3.5 max-w-lg"
            >
              <span className="mt-1.5 h-10 w-[2px] shrink-0 bg-[#8EB69B]/55" />
              <p className="text-sm sm:text-base leading-relaxed text-[#CBE4D2]/85">
                {SITE_CONFIG.heroDescription}
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <button
                type="button"
                onClick={() => scrollTo("projects")}
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#235347] via-[#4E8A74] to-[#8EB69B] px-6 py-3 text-sm font-semibold text-[#051F20] shadow-lg shadow-black/35 transition-all hover:brightness-110 hover:scale-[1.02] cursor-pointer"
              >
                Explore My Work
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo("contact")}
                className="inline-flex items-center gap-2 rounded-full border border-[#8EB69B]/45 bg-[#0B2B26]/70 px-6 py-3 text-sm font-semibold text-[#DAF1DE] backdrop-blur-md transition-all hover:border-[#DAF1DE] hover:bg-[#163832] cursor-pointer"
              >
                Let&apos;s Connect
              </button>

              <a
                href={SITE_CONFIG.resumePath}
                download="Rashiq_Ashfaq_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-[#235347] bg-[#163832]/75 px-5 py-3 text-sm font-semibold text-[#DAF1DE] transition-all hover:border-[#8EB69B] hover:bg-[#235347]"
              >
                <Download className="h-4 w-4 text-[#8EB69B]" />
                Resume
              </a>
            </motion.div>

            {/* Socials & Location */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.38 }}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <span className="inline-flex items-center gap-1.5 text-xs text-[#8EB69B] mr-1">
                <MapPin className="h-3.5 w-3.5" />
                {SITE_CONFIG.location}
              </span>
              <span className="text-[#235347]">•</span>
              <a
                href={SITE_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Rashiq Ashfaq on LinkedIn"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#235347] bg-[#0B2B26]/70 px-3 py-1.5 text-xs font-medium text-[#DAF1DE] transition-all hover:border-[#8EB69B]"
              >
                <Linkedin className="h-3.5 w-3.5 text-[#8EB69B]" />
                LinkedIn
              </a>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                aria-label="Send email to Rashiq Ashfaq"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#235347] bg-[#0B2B26]/70 px-3 py-1.5 text-xs font-medium text-[#DAF1DE] transition-all hover:border-[#8EB69B]"
              >
                <Mail className="h-3.5 w-3.5 text-[#8EB69B]" />
                Email
              </a>
              {SITE_CONFIG.githubUrl && (
                <a
                  href={SITE_CONFIG.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Rashiq Ashfaq on GitHub"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#235347] bg-[#0B2B26]/70 px-3 py-1.5 text-xs font-medium text-[#DAF1DE] transition-all hover:border-[#8EB69B]"
                >
                  <Github className="h-3.5 w-3.5 text-[#8EB69B]" />
                  GitHub
                </a>
              )}
            </motion.div>
          </div>

          {/* Right Animated Futuristic Robot Bust */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.16 }}
            className="lg:col-span-6 relative"
          >
            <RobotHeroVisual />

            {/* Bottom Frosted Feature Strip (matching editorial reference) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.45 }}
              className="relative -mt-12 sm:-mt-16 z-30 mx-auto max-w-xl grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-2xl border border-[#8EB69B]/25 bg-[#0B2B26]/65 p-5 backdrop-blur-xl shadow-2xl shadow-black/45"
            >
              <div>
                <p className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] font-semibold uppercase tracking-[0.18em] text-[#DAF1DE]">
                  Technology
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#CBE4D2]/80">
                  Machine learning pipelines, FastAPI backends, and scalable data architectures built for real-world impact.
                </p>
              </div>
              <div className="sm:border-l sm:border-[#8EB69B]/20 sm:pl-4">
                <p className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] font-semibold uppercase tracking-[0.18em] text-[#DAF1DE]">
                  Innovation
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#CBE4D2]/80">
                  LLM-powered APIs, intelligent automation, and natural-language analytics transforming complex problems.
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
