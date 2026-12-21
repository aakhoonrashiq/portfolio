"use client";

import { motion } from "framer-motion";
import { SITE_CONFIG, VERIFIED_STATS } from "@/lib/data";

export function About() {
  return (
    <section
      id="about"
      className="px-5 sm:px-8 lg:px-12 py-20 md:py-28 border-b border-[#F2F0EC]/10 scroll-mt-16"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        {/* Left Label & Headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5"
        >
          <p className="text-[11px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.24em] text-[#777777] mb-5 flex items-center gap-2.5">
            <span className="h-px w-6 bg-[#C83E37]" />
            01 — About
          </p>
          <h2 className="font-[family-name:var(--font-space-grotesk)] text-4xl sm:text-5xl font-semibold uppercase tracking-[-0.03em] leading-[0.98] text-[#F2F0EC]">
            Behind The
            <br />
            Systems<span className="text-[#C83E37]">.</span>
          </h2>
        </motion.div>

        {/* Right Asymmetrical Editorial Bio */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="lg:col-span-7 space-y-6"
        >
          <p className="font-[family-name:var(--font-space-grotesk)] text-xl sm:text-2xl leading-snug text-[#F2F0EC] font-normal">
            I am {SITE_CONFIG.name}, a Data Scientist and AI/ML Engineer based in{" "}
            {SITE_CONFIG.location}, focused on building practical, reliable, and scalable intelligent systems.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm leading-relaxed text-[#A5A5A5]">
            <p>
              My work centers on Python-based machine learning pipelines, data cleaning, exploratory data analysis, feature engineering, and rigorous model evaluation — turning messy, real-world datasets into structured insights.
            </p>
            <p>
              Beyond modeling, I build FastAPI REST services, integrate SQL, MongoDB, and Apache Druid databases, and develop LLM-powered applications including automated voice assistants and natural-language analytics APIs.
            </p>
          </div>

          {/* Minimal specification-style verified stats */}
          <div className="pt-8 mt-4 border-t border-[#F2F0EC]/10 grid grid-cols-2 sm:grid-cols-4 gap-6">
            {VERIFIED_STATS.map((stat) => (
              <div key={stat.label}>
                <p className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl font-semibold tracking-tight text-[#F2F0EC]">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-[10px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.2em] text-[#C83E37]">
                  {stat.label}
                </p>
                <p className="mt-1 text-xs text-[#777777] leading-snug">
                  {stat.subtext}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
