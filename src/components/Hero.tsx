"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Download,
  Mail,
  Linkedin,
  Github,
  MapPin,
  Sparkles,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/data";
import { NeuralCanvas } from "./NeuralCanvas";

export function Hero() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-center pt-24 pb-16 md:pt-28 md:pb-24 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 text-left">
            {/* Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300 mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              Available for AI/ML &amp; Data Science Opportunities
            </motion.div>

            {/* Name & Role */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
            >
              <p className="font-[family-name:var(--font-jetbrains-mono)] text-xs sm:text-sm uppercase tracking-[0.22em] text-cyan-300 mb-2">
                {SITE_CONFIG.name}
              </p>
              <p className="text-sm sm:text-base font-medium text-slate-300 flex flex-wrap items-center gap-x-3 gap-y-1 mb-5">
                <span className="inline-flex items-center gap-1.5 text-white font-semibold">
                  <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
                  {SITE_CONFIG.role}
                </span>
                <span className="text-slate-600 hidden sm:inline">•</span>
                <span className="inline-flex items-center gap-1 text-slate-400 text-sm">
                  <MapPin className="h-3.5 w-3.5 text-slate-500" />
                  {SITE_CONFIG.location}
                </span>
              </p>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.14 }}
              className="font-[family-name:var(--font-space-grotesk)] text-4xl sm:text-5xl lg:text-[3.6rem] xl:text-[4rem] font-bold tracking-tight text-white leading-[1.08]"
            >
              Building{" "}
              <span className="text-gradient-animated">Intelligent Solutions</span>{" "}
              With Data &amp; AI.
            </motion.h1>

            {/* Supporting copy */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22 }}
              className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-slate-300/90"
            >
              {SITE_CONFIG.heroDescription}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <button
                type="button"
                onClick={() => scrollTo("projects")}
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 via-cyan-500 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-900/35 transition-all hover:shadow-cyan-500/30 hover:scale-[1.02] cursor-pointer"
              >
                Explore My Work
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo("contact")}
                className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/60 px-6 py-3 text-sm font-semibold text-slate-100 backdrop-blur-md transition-all hover:border-cyan-400/50 hover:bg-slate-800/80 cursor-pointer"
              >
                Let&apos;s Connect
              </button>

              <a
                href={SITE_CONFIG.resumePath}
                download="Rashiq_Ashfaq_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-5 py-3 text-sm font-semibold text-cyan-200 transition-all hover:border-cyan-400/60 hover:bg-cyan-500/20 hover:text-white"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.42 }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <span className="text-xs font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-widest text-slate-500 mr-1">
                Connect
              </span>
              <a
                href={SITE_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Rashiq Ashfaq on LinkedIn"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/60 px-3.5 py-2 text-xs font-medium text-slate-300 transition-all hover:border-blue-400/50 hover:text-blue-300"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                aria-label="Send email to Rashiq Ashfaq"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/60 px-3.5 py-2 text-xs font-medium text-slate-300 transition-all hover:border-cyan-400/50 hover:text-cyan-300"
              >
                <Mail className="h-4 w-4" />
                Email
              </a>
              {SITE_CONFIG.githubUrl && (
                <a
                  href={SITE_CONFIG.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Rashiq Ashfaq on GitHub"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/60 px-3.5 py-2 text-xs font-medium text-slate-300 transition-all hover:border-violet-400/50 hover:text-violet-300"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
              )}
            </motion.div>
          </div>

          {/* Right Animated Technical Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <NeuralCanvas />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
