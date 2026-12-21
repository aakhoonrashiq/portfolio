"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Briefcase,
  Calendar,
  MapPin,
  ChevronDown,
  CheckCircle2,
} from "lucide-react";
import { EXPERIENCES } from "@/lib/data";
import { SectionHeading } from "./SectionHeading";

export function Experience() {
  const [expandedId, setExpandedId] = useState<string>(EXPERIENCES[0].id);

  const toggle = (id: string) => {
    setExpandedId((prev) => (prev === id ? "" : id));
  };

  return (
    <section id="experience" className="relative py-20 md:py-28 scroll-mt-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Work Experience"
          title="Hands-On"
          highlight="Engineering Journey"
          description="Progressive experience across AI/ML engineering, data science modeling, backend API development, and Python fundamentals."
        />

        <div className="relative">
          {/* Vertical timeline line */}
          <div
            aria-hidden="true"
            className="absolute left-5 md:left-7 top-2 bottom-2 w-px bg-gradient-to-b from-[#DAF1DE]/60 via-[#8EB69B]/45 to-[#235347]/20"
          />

          <div className="space-y-6">
            {EXPERIENCES.map((exp, idx) => {
              const isOpen = expandedId === exp.id;
              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="relative pl-14 md:pl-20"
                >
                  {/* Timeline dot */}
                  <div
                    className={`absolute left-[13px] md:left-[21px] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 ${
                      exp.current
                        ? "border-[#DAF1DE] bg-[#8EB69B] shadow-[0_0_16px_rgba(218,241,222,0.65)]"
                        : "border-[#8EB69B]/70 bg-[#051F20]"
                    }`}
                  />

                  <div
                    className={`glass-card rounded-2xl overflow-hidden transition-all duration-300 ${
                      isOpen
                        ? "border-[#8EB69B]/55 shadow-[0_20px_50px_-28px_rgba(142,182,155,0.35)]"
                        : "hover:border-[#8EB69B]/35"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggle(exp.id)}
                      aria-expanded={isOpen}
                      className="w-full text-left p-5 sm:p-6 flex items-start justify-between gap-4 cursor-pointer"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#235347] bg-[#163832]/80 px-2.5 py-0.5 text-[11px] font-[family-name:var(--font-jetbrains-mono)] text-slate-300">
                            <Calendar className="h-3 w-3 text-[#8EB69B]" />
                            {exp.period}
                          </span>
                          {exp.current && (
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                              Current
                            </span>
                          )}
                          <span className="text-[11px] font-medium text-[#8EB69B] px-2 py-0.5 rounded-full bg-[#163832]/70 border border-[#8EB69B]/25">
                            {exp.domain}
                          </span>
                        </div>

                        <h3 className="font-[family-name:var(--font-space-grotesk)] text-xl sm:text-2xl font-bold text-white">
                          {exp.role}
                        </h3>

                        <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-300">
                          <span className="inline-flex items-center gap-1.5 font-medium text-[#8EB69B]">
                            <Briefcase className="h-3.5 w-3.5" />
                            {exp.company}
                          </span>
                          {exp.location && (
                            <span className="inline-flex items-center gap-1 text-[#8EB69B]">
                              <MapPin className="h-3.5 w-3.5" />
                              {exp.location}
                            </span>
                          )}
                        </div>

                        <p className="mt-3 text-sm leading-relaxed text-[#8EB69B]">
                          {exp.summary}
                        </p>
                      </div>

                      <span
                        className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#235347] bg-[#163832]/80 text-slate-300 transition-transform duration-300 ${
                          isOpen ? "rotate-180 border-[#8EB69B]/55 text-[#8EB69B]" : ""
                        }`}
                      >
                        <ChevronDown className="h-4 w-4" />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.28, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-[#235347]/85 px-5 sm:px-6 pb-6 pt-5 bg-[#0B2B26]/45">
                            <p className="text-xs font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-widest text-[#8EB69B]/70 mb-3">
                              Key Responsibilities
                            </p>
                            <ul className="space-y-2.5">
                              {exp.highlights.map((item, i) => (
                                <li
                                  key={i}
                                  className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed"
                                >
                                  <CheckCircle2 className="h-4 w-4 text-[#8EB69B] shrink-0 mt-0.5" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>

                            <div className="mt-5 flex flex-wrap gap-2">
                              {exp.technologies.map((tech) => (
                                <span
                                  key={tech}
                                  className="rounded-lg border border-[#235347] bg-[#163832]/90 px-2.5 py-1 text-xs font-medium text-slate-200"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
