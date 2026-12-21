"use client";

import { motion } from "framer-motion";

const STEPS = [
  {
    num: "01",
    title: "Understand",
    desc: "Analyze the problem domain, data availability, and core requirements before writing code.",
  },
  {
    num: "02",
    title: "Architect",
    desc: "Design clean data pipelines, model selection strategy, database schemas, and API contracts.",
  },
  {
    num: "03",
    title: "Build",
    desc: "Implement modular Python workflows, ML models, FastAPI services, and user-facing interfaces.",
  },
  {
    num: "04",
    title: "Optimize",
    desc: "Evaluate rigorously with cross-validation, refine features, and strengthen reliability.",
  },
  {
    num: "05",
    title: "Deliver",
    desc: "Ship cleanly documented, version-controlled systems ready for practical real-world use.",
  },
];

export function Process() {
  return (
    <section
      id="process"
      className="px-5 sm:px-8 lg:px-12 py-20 md:py-28 border-b border-[#F2F0EC]/10"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
        <div>
          <p className="text-[11px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.24em] text-[#777777] mb-4 flex items-center gap-2.5">
            <span className="h-px w-6 bg-[#C83E37]" />
            05 — Approach
          </p>
          <h2 className="font-[family-name:var(--font-space-grotesk)] text-4xl sm:text-5xl font-semibold uppercase tracking-[-0.03em] leading-[0.98] text-[#F2F0EC]">
            From Idea To
            <br />
            Execution<span className="text-[#C83E37]">.</span>
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-[#A5A5A5]">
          My engineering philosophy for turning ambiguous problems into disciplined, maintainable software and AI systems.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 border-t border-[#F2F0EC]/12">
        {STEPS.map((step, idx) => (
          <motion.div
            key={step.num}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: idx * 0.06 }}
            className="group pt-7 pb-6 md:pr-6 md:pl-5 first:md:pl-0 border-b md:border-b-0 md:border-r last:border-r-0 border-[#F2F0EC]/10"
          >
            <div className="flex items-center justify-between mb-6">
              <span className="font-[family-name:var(--font-jetbrains-mono)] text-xs tracking-[0.2em] text-[#C83E37]">
                {step.num}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#F2F0EC]/20 group-hover:bg-[#C83E37] transition-colors" />
            </div>
            <h3 className="font-[family-name:var(--font-space-grotesk)] text-lg font-semibold uppercase tracking-wide text-[#F2F0EC] mb-2.5">
              {step.title}
            </h3>
            <p className="text-xs sm:text-[13px] leading-relaxed text-[#A5A5A5]">
              {step.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
