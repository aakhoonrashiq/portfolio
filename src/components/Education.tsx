"use client";

import { motion } from "framer-motion";
import { GraduationCap, Calendar, MapPin, BookOpen } from "lucide-react";
import { EDUCATION } from "@/lib/data";
import { SectionHeading } from "./SectionHeading";

export function Education() {
  return (
    <section id="education" className="relative py-20 md:py-28 scroll-mt-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Academic"
          highlight="Foundation"
          description="Building strong theoretical and practical fundamentals in computer science, algorithms, and intelligent systems."
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="relative glass-card glass-card-hover rounded-3xl p-6 sm:p-10 overflow-hidden"
        >
          {/* Decorative corner glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-gradient-to-br from-blue-500/20 via-cyan-400/15 to-violet-500/20 blur-3xl"
          />

          <div className="relative flex flex-col md:flex-row md:items-center gap-6 md:gap-8">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500/25 via-cyan-500/20 to-violet-500/25 border border-cyan-400/35 text-cyan-300 shadow-lg shadow-blue-950/50">
              <GraduationCap className="h-10 w-10" />
            </div>

            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2.5 mb-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-xs font-[family-name:var(--font-jetbrains-mono)] text-cyan-300">
                  <Calendar className="h-3.5 w-3.5" />
                  {EDUCATION.period}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-slate-900/70 px-3 py-1 text-xs text-slate-300">
                  <MapPin className="h-3.5 w-3.5 text-slate-400" />
                  {EDUCATION.location}
                </span>
              </div>

              <h3 className="font-[family-name:var(--font-space-grotesk)] text-2xl sm:text-3xl font-bold text-white">
                {EDUCATION.degree}
              </h3>
              <p className="mt-1.5 text-lg font-medium text-blue-300">
                {EDUCATION.institution}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {EDUCATION.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700/70 bg-slate-950/60 px-3 py-1.5 text-xs font-medium text-slate-300"
                  >
                    <BookOpen className="h-3.5 w-3.5 text-violet-400" />
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
