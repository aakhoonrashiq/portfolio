"use client";

import { motion } from "framer-motion";
import { EDUCATION, EXPERIENCES } from "@/lib/data";

export function Experience() {
  return (
    <section
      id="experience"
      className="px-5 sm:px-8 lg:px-12 py-20 md:py-28 border-b border-[#F2F0EC]/10 scroll-mt-16"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
        <div>
          <p className="text-[11px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.24em] text-[#777777] mb-4 flex items-center gap-2.5">
            <span className="h-px w-6 bg-[#C83E37]" />
            04 — Experience &amp; Education
          </p>
          <h2 className="font-[family-name:var(--font-space-grotesk)] text-4xl sm:text-5xl font-semibold uppercase tracking-[-0.03em] leading-[0.98] text-[#F2F0EC]">
            The Journey
            <br />
            So Far<span className="text-[#C83E37]">.</span>
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-[#A5A5A5]">
          Documented internships and academic foundation extracted directly from my resume.
        </p>
      </div>

      <div className="border-t border-[#F2F0EC]/14">
        {EXPERIENCES.map((exp, idx) => {
          const yearLabel = exp.period.match(/\d{4}/)?.[0] || "";
          return (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 py-9 md:py-11 border-b border-[#F2F0EC]/10"
            >
              {/* Year / Period */}
              <div className="lg:col-span-3 flex lg:flex-col items-baseline lg:items-start justify-between gap-2">
                <span className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl font-semibold tracking-tight text-[#F2F0EC]">
                  {yearLabel}
                </span>
                <span className="text-[11px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.16em] text-[#777777]">
                  {exp.period}
                </span>
                {exp.current && (
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.2em] text-[#C83E37] mt-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#C83E37] animate-pulse" />
                    Current
                  </span>
                )}
              </div>

              {/* Details */}
              <div className="lg:col-span-9 space-y-4">
                <div>
                  <h3 className="font-[family-name:var(--font-space-grotesk)] text-xl sm:text-2xl font-semibold uppercase tracking-[-0.01em] text-[#F2F0EC]">
                    {exp.role}
                  </h3>
                  <p className="mt-1 text-xs font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.18em] text-[#A5A5A5]">
                    {exp.company}
                    {exp.location ? ` — ${exp.location}` : ""}
                    <span className="text-[#777777]"> / {exp.domain}</span>
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-[#A5A5A5] max-w-2xl">
                  {exp.summary}
                </p>

                <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 text-xs sm:text-[13px] text-[#777777]">
                  {exp.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2.5 leading-relaxed">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#C83E37]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          );
        })}

        {/* Education Milestone */}
        <motion.div
          id="education"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 py-9 md:py-11 border-b border-[#F2F0EC]/10 scroll-mt-16"
        >
          <div className="lg:col-span-3 flex lg:flex-col items-baseline lg:items-start justify-between gap-2">
            <span className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl font-semibold tracking-tight text-[#F2F0EC]">
              2021
            </span>
            <span className="text-[11px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.16em] text-[#777777]">
              {EDUCATION.period}
            </span>
            <span className="text-[10px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.2em] text-[#A5A5A5]">
              Education
            </span>
          </div>

          <div className="lg:col-span-9 space-y-2">
            <h3 className="font-[family-name:var(--font-space-grotesk)] text-xl sm:text-2xl font-semibold uppercase tracking-[-0.01em] text-[#F2F0EC]">
              {EDUCATION.degree}
            </h3>
            <p className="text-xs font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.18em] text-[#C83E37]">
              {EDUCATION.institution} — {EDUCATION.location}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
