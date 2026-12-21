"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import { SITE_CONFIG } from "@/lib/data";

const HeroMechanicalScene = dynamic(
  () => import("./HeroMechanicalScene").then((m) => m.HeroMechanicalScene),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full min-h-[300px] sm:min-h-[380px] lg:min-h-[460px] items-center justify-center">
        <span className="h-2 w-2 rounded-full bg-[#C83E37] animate-pulse" />
      </div>
    ),
  }
);

export function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from(".hero-stagger", {
          y: 22,
          opacity: 0,
          duration: 0.75,
          stagger: 0.08,
        })
        .from(
          ".hero-3d-wrap",
          {
            scale: 0.92,
            opacity: 0,
            duration: 0.95,
          },
          "-=0.55"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative px-5 sm:px-8 lg:px-12 pt-10 pb-12 md:pt-14 md:pb-16 border-b border-[#F2F0EC]/10 overflow-hidden"
    >
      {/* Top minimal technical meta strip */}
      <div className="hero-stagger flex flex-wrap items-center justify-between gap-4 pb-8 md:pb-10 border-b border-[#F2F0EC]/10">
        <div className="flex items-center gap-2.5 text-[10px] sm:text-[11px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.22em] text-[#A5A5A5]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#C83E37]" />
          <span>Data Scientist / AI &amp; ML Engineer</span>
        </div>

        <div className="flex items-center gap-5 text-[10px] sm:text-[11px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.2em] text-[#777777]">
          <span className="hidden sm:inline">{SITE_CONFIG.location}</span>
          <span className="inline-flex items-center gap-2 text-[#F2F0EC]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C83E37] animate-pulse" />
            Available
          </span>
        </div>
      </div>

      {/* 3-Column Asymmetrical Editorial Hero Composition */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center py-8 md:py-12">
        {/* LEFT COLUMN: Intro label, oversized headline, short bio */}
        <div className="lg:col-span-4 z-10 space-y-6 order-1">
          <p className="hero-stagger text-[10px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.24em] text-[#777777]">
            Portfolio — 2026
          </p>

          <h1 className="hero-stagger font-[family-name:var(--font-space-grotesk)] font-semibold uppercase tracking-[-0.035em] text-[#F2F0EC] leading-[0.95] text-[clamp(2.4rem,4.5vw,3.9rem)]">
            Building
            <br />
            Intelligent
            <br />
            Systems<span className="text-[#C83E37]">.</span>
            <br />
            <span className="text-[#8F8F8F]">What&apos;s Next</span>
            <span className="text-[#C83E37]">.</span>
          </h1>

          <p className="hero-stagger text-sm leading-relaxed text-[#A5A5A5] max-w-xs">
            Predictive modeling, machine learning pipelines, and LLM-powered FastAPI services built to solve real-world problems.
          </p>
        </div>

        {/* CENTER COLUMN: Prominent Floating 3D Industrial Centerpiece */}
        <div className="hero-3d-wrap lg:col-span-5 relative order-2">
          <div className="relative">
            {/* Soft radial halo behind 3D sculpture */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-6 rounded-full bg-[radial-gradient(circle,rgba(242,240,236,0.06)_0%,transparent_70%)]"
            />
            <HeroMechanicalScene />
          </div>
        </div>

        {/* RIGHT COLUMN: Supporting details, focus metadata, and CTAs */}
        <div className="lg:col-span-3 z-10 space-y-7 lg:pl-4 lg:border-l lg:border-[#F2F0EC]/10 order-3">
          <div className="hero-stagger space-y-1.5">
            <p className="text-[10px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.22em] text-[#C83E37]">
              Focus Areas
            </p>
            <p className="text-xs leading-relaxed text-[#F2F0EC]/90">
              Python • Machine Learning • LLMs • FastAPI • SQL • MongoDB
            </p>
          </div>

          <div className="hero-stagger space-y-1.5">
            <p className="text-[10px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.22em] text-[#777777]">
              Current Role
            </p>
            <p className="text-xs leading-relaxed text-[#A5A5A5]">
              AI/ML Intern — AI IOT Geeks
              <br />
              B.Tech CS, University of Kashmir
            </p>
          </div>

          <div className="hero-stagger flex flex-col items-start gap-4 pt-2">
            <button
              type="button"
              onClick={() => scrollTo("projects")}
              className="group inline-flex w-full sm:w-auto items-center justify-center gap-2.5 bg-[#F2F0EC] px-5 py-3 text-[11px] font-[family-name:var(--font-jetbrains-mono)] font-semibold uppercase tracking-[0.2em] text-[#0C0C0C] transition-colors hover:bg-[#C83E37] hover:text-[#F2F0EC] cursor-pointer"
            >
              Selected Work
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <a
              href={SITE_CONFIG.resumePath}
              download="Rashiq_Ashfaq_Resume.pdf"
              className="inline-flex items-center gap-2 border-b border-[#F2F0EC]/30 pb-1 text-[11px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.18em] text-[#F2F0EC] hover:border-[#C83E37] transition-colors"
            >
              <Download className="h-3 w-3 text-[#C83E37]" />
              Download Resume
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="hero-stagger flex items-center justify-between pt-6 border-t border-[#F2F0EC]/10 text-[10px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.22em] text-[#777777]">
        <button
          type="button"
          onClick={() => scrollTo("about")}
          className="group inline-flex items-center gap-2 hover:text-[#F2F0EC] transition-colors cursor-pointer"
        >
          <ArrowDown className="h-3.5 w-3.5 text-[#C83E37] transition-transform group-hover:translate-y-0.5" />
          Scroll to explore
        </button>
        <span className="hidden sm:inline">Fig. 01 — Interactive 3D System Core</span>
        <span>001 / 006</span>
      </div>
    </section>
  );
}
