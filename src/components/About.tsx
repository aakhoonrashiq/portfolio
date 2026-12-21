"use client";

import { motion } from "framer-motion";
import {
  Brain,
  Sparkles,
  BarChart3,
  Server,
  Workflow,
  Target,
} from "lucide-react";
import { ABOUT_HIGHLIGHTS, VERIFIED_STATS } from "@/lib/data";
import { SectionHeading } from "./SectionHeading";

const ICON_MAP = {
  brain: Brain,
  sparkles: Sparkles,
  chart: BarChart3,
  server: Server,
  workflow: Workflow,
};

export function About() {
  return (
    <section id="about" className="relative py-20 md:py-28 scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Turning Data Into"
          highlight="Actionable Intelligence"
          description="Focused on building practical, end-to-end AI and machine learning systems that solve meaningful engineering and business problems."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Narrative Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 glass-card rounded-3xl p-6 sm:p-8"
          >
            <div className="inline-flex items-center gap-2 rounded-lg bg-[#163832]/75 border border-[#8EB69B]/30 px-3 py-1 text-xs font-medium text-[#8EB69B] mb-5">
              <Target className="h-3.5 w-3.5" />
              Profile &amp; Career Focus
            </div>

            <div className="space-y-4 text-sm sm:text-[15px] leading-relaxed text-slate-300">
              <p>
                I am a <span className="text-white font-semibold">Data Scientist and AI/ML Engineer</span>{" "}
                with hands-on experience in predictive modeling, data analytics, machine learning pipelines,
                data preprocessing, feature engineering, and AI-powered application development.
              </p>
              <p>
                My toolkit spans <span className="text-[#8EB69B] font-medium">Python</span>, Scikit-learn,
                LLM-based applications, <span className="text-[#8EB69B] font-medium">FastAPI</span>, SQL,
                MongoDB, Apache Druid, and modern data visualization technologies.
              </p>
              <p>
                I enjoy bridging the gap between exploratory machine learning and dependable backend
                engineering—shipping APIs, automation workflows, and analytical tools that turn complex
                datasets into clear, real-world decisions.
              </p>
            </div>

            {/* Verified Resume Snapshot Stats */}
            <div className="mt-8 grid grid-cols-2 gap-3">
              {VERIFIED_STATS.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="rounded-2xl border border-[#235347]/85 bg-[#0B2B26]/70 p-4"
                >
                  <p className="font-[family-name:var(--font-space-grotesk)] text-2xl sm:text-3xl font-bold text-white">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-[#8EB69B] uppercase tracking-wide">
                    {stat.label}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#8EB69B] leading-snug">
                    {stat.subtext}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Expertise Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ABOUT_HIGHLIGHTS.map((item, idx) => {
              const Icon = ICON_MAP[item.icon as keyof typeof ICON_MAP] || Sparkles;
              const isWide = idx === ABOUT_HIGHLIGHTS.length - 1;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.07 }}
                  className={`glass-card glass-card-hover rounded-2xl p-5 sm:p-6 ${
                    isWide ? "sm:col-span-2" : ""
                  }`}
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#235347]/65 via-[#163832]/75 to-[#8EB69B]/20 border border-[#8EB69B]/35 text-[#8EB69B] mb-4">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-[family-name:var(--font-space-grotesk)] text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#8EB69B]">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
