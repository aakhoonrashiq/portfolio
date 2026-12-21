"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/data";

const HeroMechanicalScene = dynamic(
  () =>
    import("./HeroMechanicalScene").then((m) => m.HeroMechanicalScene),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full min-h-[340px] sm:min-h-[430px] lg:min-h-[500px] items-center justify-center">
        <span className="h-2 w-2 rounded-full bg-[#C83E37] animate-pulse" />
      </div>
    ),
  }
);

export function Hero() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="home"
      className="relative px-5 sm:px-8 lg:px-12 pt-10 pb-14 md:pt-14 md:pb-20 border-b border-[#F2F0EC]/10 overflow-hidden"
    >
      {/* Top technical metadata strip */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        className="flex flex-wrap items-center justify-between gap-4 pb-8 md:pb-12 border-b border-[#F2F0EC]/10"
      >
        <div className="flex items-center gap-3 text-[11px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.22em] text-[#A5A5A5]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#C83E37]" />
          <span>Software Developer / AI Engineer</span>
        </div>

        <div className="flex items-center gap-6 text-[11px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.2em] text-[#777777]">
          <span className="hidden sm:inline">{SITE_CONFIG.location}</span>
          <span className="inline-flex items-center gap-2 text-[#F2F0EC]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C83E37] animate-pulse" />
            Available for Roles
          </span>
        </div>
      </motion.div>

      {/* Main Hero Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center pt-10 md:pt-14">
        {/* Left Editorial Typography */}
        <div className="lg:col-span-7 z-10">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="font-[family-name:var(--font-space-grotesk)] font-semibold uppercase tracking-[-0.03em] text-[#F2F0EC] leading-[0.95] text-[clamp(2.65rem,6.4vw,5.4rem)]"
          >
            Building Intelligent
            <br />
            Systems<span className="text-[#C83E37]">.</span>
            <br />
            <span className="text-[#A5A5A5]">Designing What&apos;s</span>
            <br />
            Next<span className="text-[#C83E37]">.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18 }}
            className="mt-8 max-w-xl text-sm sm:text-base leading-relaxed text-[#A5A5A5]"
          >
            I build predictive machine learning pipelines, LLM-powered FastAPI services, and thoughtful data-driven applications that transform complex ideas into practical, real-world products.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10 flex flex-wrap items-center gap-6"
          >
            <button
              type="button"
              onClick={() => scrollTo("projects")}
              className="group inline-flex items-center gap-2.5 bg-[#F2F0EC] px-6 py-3 text-xs font-[family-name:var(--font-jetbrains-mono)] font-semibold uppercase tracking-[0.18em] text-[#0B0B0B] transition-colors hover:bg-[#C83E37] hover:text-[#F2F0EC] cursor-pointer"
            >
              Selected Work
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <a
              href={SITE_CONFIG.resumePath}
              download="Rashiq_Ashfaq_Resume.pdf"
              className="inline-flex items-center gap-2 border-b border-[#F2F0EC]/30 pb-1 text-xs font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.18em] text-[#F2F0EC] hover:border-[#C83E37] transition-colors"
            >
              Download Resume
            </a>
          </motion.div>
        </div>

        {/* Right Procedural 3D Industrial Centerpiece */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.12 }}
          className="lg:col-span-5 relative"
        >
          <div className="relative">
            <HeroMechanicalScene />
            <div className="pointer-events-none flex items-center justify-between text-[10px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.22em] text-[#777777] pt-2 border-t border-[#F2F0EC]/10">
              <span>Fig. 01 — System Core</span>
              <span className="text-[#A5A5A5]">Interactive 3D</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.55 }}
        className="mt-12 md:mt-16 flex items-center justify-between text-[10px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.22em] text-[#777777]"
      >
        <button
          type="button"
          onClick={() => scrollTo("about")}
          className="group inline-flex items-center gap-2 hover:text-[#F2F0EC] transition-colors cursor-pointer"
        >
          <ArrowDown className="h-3.5 w-3.5 text-[#C83E37] transition-transform group-hover:translate-y-0.5" />
          Scroll to explore
        </button>
        <span>Edition 2026</span>
      </motion.div>
    </section>
  );
}
