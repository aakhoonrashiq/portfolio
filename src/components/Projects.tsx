"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  ExternalLink,
  Github,
  Layers,
  CheckCircle2,
} from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/lib/data";
import { SectionHeading } from "./SectionHeading";
import {
  VoiceReceptionistPreview,
  ChartApisPreview,
  ResumeScreeningPreview,
  FakeReviewPreview,
  WebScraperPreview,
  ExpenseTrackerPreview,
} from "./ProjectPreviews";

const CATEGORIES = ["All", "AI & LLMs", "NLP & ML", "Data & Python"] as const;

function renderPreview(type: ProjectItem["previewType"]) {
  switch (type) {
    case "voice-receptionist":
      return <VoiceReceptionistPreview />;
    case "chart-apis":
      return <ChartApisPreview />;
    case "resume-screening":
      return <ResumeScreeningPreview />;
    case "fake-review":
      return <FakeReviewPreview />;
    case "web-scraper":
      return <WebScraperPreview />;
    case "expense-tracker":
      return <ExpenseTrackerPreview />;
  }
}

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [expandedId, setExpandedId] = useState<string>("");

  const filtered =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="relative py-20 md:py-28 scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Intelligent Systems &"
          highlight="Applied AI"
          description="Explore selected projects spanning LLM-powered APIs, voice automation, NLP screening pipelines, classification models, and data tooling. Interactive previews use clearly labeled illustrative demo data."
        />

        {/* Filter tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`relative rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? "text-white"
                    : "text-slate-400 border border-slate-800 bg-slate-950/50 hover:text-slate-200 hover:border-slate-700"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-project-filter"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-600/35 via-cyan-500/30 to-violet-600/35 border border-cyan-400/40"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => {
              const isExpanded = expandedId === project.id;
              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4, delay: idx * 0.04 }}
                  className="glass-card glass-card-hover rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-4">
                    {/* Top row */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/25 bg-blue-500/10 px-2.5 py-0.5 text-[11px] font-[family-name:var(--font-jetbrains-mono)] text-blue-300">
                        <Layers className="h-3 w-3" />
                        {project.category}
                      </span>
                      {project.featured && (
                        <span className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-cyan-200">
                          Featured
                        </span>
                      )}
                    </div>

                    {/* Title & description */}
                    <div>
                      <h3 className="font-[family-name:var(--font-space-grotesk)] text-xl sm:text-2xl font-bold text-white leading-snug">
                        {project.title}
                      </h3>
                      <p className="text-xs font-medium text-cyan-300/90 mt-1">
                        {project.subtitle}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-slate-300/90">
                        {project.description}
                      </p>
                    </div>

                    {/* Interactive Preview */}
                    {renderPreview(project.previewType)}

                    {/* Tech badges */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-slate-700/70 bg-slate-900/75 px-2.5 py-1 text-xs font-medium text-slate-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions & expandable details */}
                  <div className="pt-2 border-t border-slate-800/70">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedId((prev) => (prev === project.id ? "" : project.id))
                        }
                        aria-expanded={isExpanded}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 hover:text-cyan-200 transition-colors cursor-pointer"
                      >
                        {isExpanded ? "Hide Details" : "View Architecture Details"}
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-200 ${
                            isExpanded ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      <div className="flex items-center gap-2">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-cyan-400/50 hover:text-white transition-colors"
                          >
                            <Github className="h-3.5 w-3.5" />
                            Code
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-500/15 border border-cyan-400/35 px-3 py-1.5 text-xs font-medium text-cyan-200 hover:bg-cyan-500/25 transition-colors"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            Live Demo
                          </a>
                        )}
                      </div>
                    </div>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.ul
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.24 }}
                          className="overflow-hidden mt-3 space-y-2 pt-2 border-t border-slate-800/60"
                        >
                          {project.details.map((detail, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-2 text-xs sm:text-sm text-slate-300 leading-relaxed"
                            >
                              <CheckCircle2 className="h-3.5 w-3.5 text-cyan-400 shrink-0 mt-0.5" />
                              <span>{detail}</span>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
