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
              <p className="font-[family-name:var(--font-jetbrains-mono)] text-xs sm:text-sm uppercase tracking-[0.22em] text-[#8EB69B] mb-2">
                {SITE_CONFIG.name}
              </p>
              <p className="text-sm sm:text-base font-medium text-slate-300 flex flex-wrap items-center gap-x-3 gap-y-1 mb-5">
                <span className="inline-flex items-center gap-1.5 text-white font-semibold">
                  <Sparkles className="h-3.5 w-3.5 text-[#8EB69B]" />
                  {SITE_CONFIG.role}
                </span>
                <span className="text-[#235347] hidden sm:inline">•</span>
                <span className="inline-flex items-center gap-1 text-[#8EB69B] text-sm">
                  <MapPin className="h-3.5 w-3.5 text-[#8EB69B]/70" />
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
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#235347] via-[#4E8A74] to-[#8EB69B] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#051F20]/70 transition-all hover:shadow-[#8EB69B]/25 hover:scale-[1.02] cursor-pointer"
              >
                Explore My Work
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo("contact")}
                className="inline-flex items-center gap-2 rounded-full border border-[#8EB69B]/35 bg-[#163832]/70 px-6 py-3 text-sm font-semibold text-slate-100 backdrop-blur-md transition-all hover:border-[#8EB69B]/65 hover:bg-[#235347] cursor-pointer"
              >
                Let&apos;s Connect
              </button>

              <a
                href={SITE_CONFIG.resumePath}
                download="Rashiq_Ashfaq_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-[#8EB69B]/40 bg-[#163832]/75 px-5 py-3 text-sm font-semibold text-[#DAF1DE] transition-all hover:border-[#DAF1DE]/60 hover:bg-[#235347] hover:text-white"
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
              <span className="text-xs font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-widest text-[#8EB69B]/70 mr-1">
                Connect
              </span>
              <a
                href={SITE_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Rashiq Ashfaq on LinkedIn"
                className="inline-flex items-center gap-2 rounded-xl border border-[#235347]/90 bg-[#163832]/70 px-3.5 py-2 text-xs font-medium text-slate-300 transition-all hover:border-[#8EB69B]/55 hover:text-[#8EB69B]"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                aria-label="Send email to Rashiq Ashfaq"
                className="inline-flex items-center gap-2 rounded-xl border border-[#235347]/90 bg-[#163832]/70 px-3.5 py-2 text-xs font-medium text-slate-300 transition-all hover:border-[#8EB69B]/65 hover:text-[#8EB69B]"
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
                  className="inline-flex items-center gap-2 rounded-xl border border-[#235347]/90 bg-[#163832]/70 px-3.5 py-2 text-xs font-medium text-slate-300 transition-all hover:border-[#8EB69B]/55 hover:text-[#DAF1DE]"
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
