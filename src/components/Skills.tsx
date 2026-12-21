"use client";

import { motion } from "framer-motion";
import { SKILL_CATEGORIES } from "@/lib/data";

export function Skills() {
  return (
    <section
      id="expertise"
      className="px-5 sm:px-8 lg:px-12 py-20 md:py-28 border-b border-[#F2F0EC]/10 scroll-mt-16"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
        <div>
          <p className="text-[11px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.24em] text-[#777777] mb-4 flex items-center gap-2.5">
            <span className="h-px w-6 bg-[#C83E37]" />
            02 — Expertise
          </p>
          <h2 className="font-[family-name:var(--font-space-grotesk)] text-4xl sm:text-5xl font-semibold uppercase tracking-[-0.03em] leading-[0.98] text-[#F2F0EC]">
            Tools Of The
            <br />
            Trade<span className="text-[#C83E37]">.</span>
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-[#A5A5A5]">
          Technical specification across data science, machine learning, backend engineering, and collaborative problem solving.
        </p>
      </div>

      {/* Specification rows */}
      <div className="border-t border-[#F2F0EC]/14">
        {SKILL_CATEGORIES.map((cat, idx) => (
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: idx * 0.05 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 py-8 md:py-10 border-b border-[#F2F0EC]/10"
          >
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3 mb-2">
                <span className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] text-[#C83E37] tracking-[0.18em]">
                  0{idx + 1}
                </span>
                <h3 className="font-[family-name:var(--font-space-grotesk)] text-lg font-semibold uppercase tracking-wide text-[#F2F0EC]">
                  {cat.label}
                </h3>
              </div>
              <p className="text-xs leading-relaxed text-[#777777] max-w-xs pl-7">
                {cat.description}
              </p>
            </div>

            <div className="lg:col-span-8 flex flex-wrap items-start gap-x-5 gap-y-3">
              {cat.skills.map((skill) => (
                <div
                  key={skill.name}
                  className="group inline-flex items-center gap-2 py-1 text-sm text-[#A5A5A5] transition-colors hover:text-[#F2F0EC]"
                >
                  <span className="h-1 w-1 rounded-full bg-[#F2F0EC]/25 transition-colors group-hover:bg-[#C83E37]" />
                  <span className="font-medium tracking-tight">{skill.name}</span>
                  <span className="text-[10px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-wider text-[#5A5A5A] group-hover:text-[#A5A5A5] transition-colors">
                    {skill.note}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
