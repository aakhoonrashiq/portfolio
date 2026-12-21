"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/lib/data";
import {
  VoiceReceptionistPreview,
  ChartApisPreview,
  ResumeScreeningPreview,
  FakeReviewPreview,
  WebScraperPreview,
  ExpenseTrackerPreview,
} from "./ProjectPreviews";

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
  const [expandedId, setExpandedId] = useState<string>("");

  return (
    <section
      id="projects"
      className="px-5 sm:px-8 lg:px-12 py-20 md:py-28 border-b border-[#F2F0EC]/10 scroll-mt-16"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
        <div>
          <p className="text-[11px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.24em] text-[#777777] mb-4 flex items-center gap-2.5">
            <span className="h-px w-6 bg-[#C83E37]" />
            03 — Selected Work
          </p>
          <h2 className="font-[family-name:var(--font-space-grotesk)] text-4xl sm:text-5xl font-semibold uppercase tracking-[-0.03em] leading-[0.98] text-[#F2F0EC]">
            Selected
            <br />
            Work<span className="text-[#C83E37]">.</span>
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-[#A5A5A5]">
          Editorial showcases of AI, NLP, backend API, and data projects documented in my resume. Visual previews use clearly labeled illustrative demo data.
        </p>
      </div>

      {/* Alternating standalone product-launch showcases */}
      <div className="divide-y divide-[#F2F0EC]/12 border-t border-b border-[#F2F0EC]/12">
        {PROJECTS.map((project, idx) => {
          const isReversed = idx % 2 === 1;
          const isOpen = expandedId === project.id;
          const indexNum = `0${idx + 1}`;

          return (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65 }}
              className={`relative py-14 md:py-20 px-4 sm:px-6 -mx-4 sm:-mx-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center transition-colors duration-700 ${
                idx === 0
                  ? "bg-[radial-gradient(ellipse_at_70%_50%,rgba(200,62,55,0.10),rgba(5,5,5,0.96)_62%)]"
                  : ""
              }`}
            >
              {/* Text Column */}
              <div
                className={`lg:col-span-5 space-y-6 ${
                  isReversed ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.22em]">
                  <span className="text-[#C83E37]">Project {indexNum}</span>
                  <span className="text-[#777777]">{project.category}</span>
                </div>

                <div>
                  <h3 className="font-[family-name:var(--font-space-grotesk)] text-2xl sm:text-3xl lg:text-[2.1rem] font-semibold uppercase tracking-[-0.02em] leading-[1.06] text-[#F2F0EC]">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-xs font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.16em] text-[#777777]">
                    {project.subtitle}
                  </p>
                </div>

                <p className="text-sm sm:text-[15px] leading-relaxed text-[#A5A5A5]">
                  {project.description}
                </p>

                {/* Tech stack tags */}
                <div className="flex flex-wrap gap-x-4 gap-y-2 pt-2 border-t border-[#F2F0EC]/10">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-[11px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-wider text-[#F2F0EC]/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-6 pt-2">
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? "" : project.id)}
                    aria-expanded={isOpen}
                    className="inline-flex items-center gap-2 text-xs font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.18em] text-[#F2F0EC] border-b border-[#F2F0EC]/30 pb-1 hover:border-[#C83E37] transition-colors cursor-pointer"
                  >
                    {isOpen ? "Hide Specs" : "Technical Details"}
                    <ChevronDown
                      className={`h-3.5 w-3.5 text-[#C83E37] transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.18em] text-[#A5A5A5] hover:text-[#F2F0EC]"
                    >
                      GitHub <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.18em] text-[#C83E37] hover:text-[#F2F0EC]"
                    >
                      Live Demo <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.ul
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden space-y-2.5 border-l-2 border-[#C83E37] pl-4 text-xs sm:text-sm text-[#A5A5A5]"
                    >
                      {project.details.map((d, di) => (
                        <li key={di} className="leading-relaxed">
                          {d}
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </div>

              {/* Visual Showcase Column */}
              <div
                className={`lg:col-span-7 ${
                  isReversed ? "lg:order-1" : "lg:order-2"
                }`}
              >
                {renderPreview(project.previewType)}
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
