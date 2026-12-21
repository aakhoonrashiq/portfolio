"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, ChevronRight, Download } from "lucide-react";
import { SITE_CONFIG } from "@/lib/data";

const CHAPTERS = [
  { num: "001", label: "Intelligence", target: "about", nextTitle: "About Me" },
  { num: "002", label: "Experience", target: "experience", nextTitle: "Work History" },
  { num: "003", label: "Projects", target: "projects", nextTitle: "Featured Work" },
  { num: "004", label: "Skills", target: "skills", nextTitle: "Capabilities" },
  { num: "005", label: "Education", target: "education", nextTitle: "Academic" },
  { num: "006", label: "Connect", target: "contact", nextTitle: "Contact" },
];

export function Hero() {
  const [reducedMotion, setReducedMotion] = useState(false);

  // Normalized cursor coordinates (-1 to 1)
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  // Smooth spring physics so the robot glides and looks around naturally
  const springX = useSpring(rawX, { stiffness: 38, damping: 18, mass: 1 });
  const springY = useSpring(rawY, { stiffness: 38, damping: 18, mass: 1 });

  const rotateY = useTransform(springX, [-1, 1], [-10, 10]);
  const rotateX = useTransform(springY, [-1, 1], [5, -5]);
  const shiftX = useTransform(springX, [-1, 1], [-18, 18]);
  const shiftY = useTransform(springY, [-1, 1], [-10, 10]);
  const wordShiftX = useTransform(springX, [-1, 1], [12, -12]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    setReducedMotion(prefersReduced);
    if (prefersReduced) return;

    let lastMouseMove = 0;

    const handleMouseMove = (e: MouseEvent) => {
      lastMouseMove = Date.now();
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      rawX.set(Math.max(-1, Math.min(1, nx)));
      rawY.set(Math.max(-1, Math.min(1, ny)));
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    let rafId = 0;
    const start = performance.now();
    const tick = (now: number) => {
      if (Date.now() - lastMouseMove > 1800) {
        const t = (now - start) / 1000;
        rawX.set(Math.sin(t * 0.58) * 0.65 + Math.sin(t * 0.25) * 0.2);
        rawY.set(Math.sin(t * 0.38) * 0.32 + Math.cos(t * 0.2) * 0.14);
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, [rawX, rawY]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="home"
      className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-[#051F20] flex flex-col justify-between"
      style={{ perspective: 1400 }}
    >
      {/* Full-bleed centered moving AI robot background */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
        <motion.div
          style={
            reducedMotion
              ? undefined
              : {
                  rotateY,
                  rotateX,
                  x: shiftX,
                  y: shiftY,
                  transformStyle: "preserve-3d",
                }
          }
          animate={reducedMotion ? undefined : { scale: [1.04, 1.075, 1.04] }}
          transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
          className="relative h-[108%] w-full max-w-[1100px] flex items-center justify-center"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/ai-robot.jpg"
            alt="Futuristic AI robot bust in deep forest emerald lighting"
            className="h-full w-full object-contain sm:object-cover object-center opacity-90 contrast-[1.08] brightness-[0.94]"
            style={{
              maskImage:
                "radial-gradient(ellipse 68% 82% at 50% 48%, #000 45%, transparent 100%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 68% 82% at 50% 48%, #000 45%, transparent 100%)",
            }}
            draggable={false}
          />

          {/* Subtle animated mint visor scanline */}
          {!reducedMotion && (
            <motion.div
              aria-hidden="true"
              animate={{ top: ["20%", "48%", "20%"], opacity: [0, 0.5, 0] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute left-[34%] right-[34%] h-[1.5px] bg-gradient-to-r from-transparent via-[#DAF1DE] to-transparent shadow-[0_0_20px_rgba(218,241,222,0.85)]"
            />
          )}
        </motion.div>

        {/* Cinematic dark vignette overlays so foreground type stays razor-sharp */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#051F20]/80 via-transparent to-[#051F20]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_25%,rgba(5,31,32,0.88)_92%)]"
        />
      </div>

      {/* Top spacer for fixed navbar */}
      <div className="h-20 shrink-0" />

      {/* Center cinematic composition */}
      <div className="relative z-10 flex-1 flex flex-col justify-end mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-14 pb-8 sm:pb-12">
        {/* Left-aligned minimal editorial bio (positioned just like reference) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="max-w-[270px] sm:max-w-xs mb-6 sm:mb-8"
        >
          <p className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-[#8EB69B] mb-2.5">
            {SITE_CONFIG.role}
          </p>
          <p className="text-xs sm:text-[13.5px] leading-relaxed text-[#DAF1DE]/80 font-light">
            Turning raw data into predictive models, LLM-powered APIs, and intelligent real-world systems — crafted from Kashmir, India.
          </p>
        </motion.div>

        {/* Giant edge-to-edge display typography cutting across the robot */}
        <motion.div
          style={reducedMotion ? undefined : { x: wordShiftX }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: "easeOut" }}
          className="w-full overflow-hidden py-1 mb-6 sm:mb-10 select-none"
        >
          <h1
            className="font-[family-name:var(--font-space-grotesk)] font-extrabold uppercase tracking-[0.06em] sm:tracking-[0.1em] text-center leading-[0.88] whitespace-nowrap text-[clamp(2.65rem,10.2vw,9.4rem)] bg-gradient-to-r from-[#DAF1DE]/25 via-[#DAF1DE]/95 to-[#8EB69B]/25 bg-clip-text text-transparent drop-shadow-[0_12px_40px_rgba(5,31,32,0.85)]"
          >
            {SITE_CONFIG.name}
          </h1>
        </motion.div>

        {/* Bottom minimal cinematic action bar */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="flex items-center justify-between gap-4 border-t border-[#8EB69B]/15 pt-5"
        >
          {/* Bottom-Left: Explore + Resume */}
          <div className="flex items-center gap-5 sm:gap-7">
            <button
              type="button"
              onClick={() => scrollTo("projects")}
              className="group inline-flex items-center gap-2.5 text-xs sm:text-sm font-medium tracking-wide text-[#DAF1DE] hover:text-[#8EB69B] transition-colors cursor-pointer"
            >
              <span>Explore</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#8EB69B] transition-transform group-hover:translate-x-1" />
            </button>

            <a
              href={SITE_CONFIG.resumePath}
              download="Rashiq_Ashfaq_Resume.pdf"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium tracking-wide text-[#8EB69B] hover:text-[#DAF1DE] transition-colors"
            >
              <Download className="h-3.5 w-3.5" />
              Resume
            </a>
          </div>

          {/* Bottom-Center: Minimal Chapter Counter */}
          <div className="hidden sm:flex items-center gap-2 font-[family-name:var(--font-jetbrains-mono)] text-xs tracking-widest">
            <span className="text-[#DAF1DE] font-semibold">001</span>
            <span className="text-[#8EB69B]/40">/</span>
            <span className="text-[#8EB69B]/60">00{CHAPTERS.length}</span>
          </div>

          {/* Bottom-Right: NEXT circular ring CTA */}
          <button
            type="button"
            onClick={() => scrollTo(CHAPTERS[0].target)}
            className="group inline-flex items-center gap-3 sm:gap-4 cursor-pointer"
            aria-label="Scroll to About Me section"
          >
            <div className="text-right">
              <span className="block font-[family-name:var(--font-jetbrains-mono)] text-[9px] sm:text-[10px] uppercase tracking-[0.22em] text-[#8EB69B]">
                Next
              </span>
              <span className="block text-xs sm:text-sm font-medium text-[#DAF1DE] group-hover:text-[#8EB69B] transition-colors">
                {CHAPTERS[0].nextTitle}
              </span>
            </div>

            <span className="relative flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-[#8EB69B]/25 transition-colors group-hover:border-[#DAF1DE]/70">
              {/* Partial arc ring accent like reference */}
              <svg
                viewBox="0 0 48 48"
                className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
              >
                <circle
                  cx="24"
                  cy="24"
                  r="23"
                  fill="none"
                  stroke="#DAF1DE"
                  strokeWidth="1.25"
                  strokeDasharray="72 145"
                  className="transition-all duration-500 group-hover:[stroke-dasharray:145_145]"
                />
              </svg>
              <ChevronRight className="h-4 w-4 text-[#DAF1DE] transition-transform group-hover:translate-x-0.5" />
            </span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
