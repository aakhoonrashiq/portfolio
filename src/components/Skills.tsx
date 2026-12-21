"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Database,
  Brain,
  Terminal,
  Users,
  Sparkles,
} from "lucide-react";
import { SKILL_CATEGORIES, type SkillCategory } from "@/lib/data";
import { SectionHeading } from "./SectionHeading";

const CATEGORY_ICONS: Record<SkillCategory["id"], typeof Database> = {
  programming: Database,
  ml: Brain,
  engineering: Terminal,
  soft: Users,
};

export function Skills() {
  const [selectedId, setSelectedId] = useState<"all" | SkillCategory["id"]>("all");

  const visibleCategories =
    selectedId === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === selectedId);

  return (
    <section id="skills" className="relative py-20 md:py-28 scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Tools, Frameworks &"
          highlight="Core Capabilities"
          description="Grouped by domain across programming & data analytics, machine learning, development & engineering, and collaboration."
        />

        {/* Category Filter */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          <button
            type="button"
            onClick={() => setSelectedId("all")}
            className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all cursor-pointer ${
              selectedId === "all"
                ? "bg-gradient-to-r from-[#235347]/80 via-[#163832]/85 to-[#235347]/80 border border-[#8EB69B]/55 text-white"
                : "border border-[#235347]/90 bg-[#0B2B26]/60 text-[#8EB69B] hover:text-[#DAF1DE] hover:border-[#8EB69B]/35"
            }`}
          >
            All Skills
          </button>
          {SKILL_CATEGORIES.map((cat) => {
            const Icon = CATEGORY_ICONS[cat.id];
            const isActive = selectedId === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedId(cat.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                  isActive
                    ? "bg-gradient-to-r from-[#235347]/80 via-[#163832]/85 to-[#235347]/80 border border-[#8EB69B]/55 text-white"
                    : "border border-[#235347]/90 bg-[#0B2B26]/60 text-[#8EB69B] hover:text-[#DAF1DE] hover:border-[#8EB69B]/35"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((cat) => {
              const Icon = CATEGORY_ICONS[cat.id];
              return (
                <motion.div
                  key={cat.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35 }}
                  className={`glass-card rounded-3xl p-6 sm:p-7 ${
                    selectedId !== "all" ? "md:col-span-2" : ""
                  }`}
                >
                  <div className="flex items-start gap-3.5 mb-5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#235347]/65 via-[#163832]/75 to-[#8EB69B]/20 border border-[#8EB69B]/35 text-[#8EB69B]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-white">
                        {cat.label}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#8EB69B] mt-0.5">
                        {cat.description}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {cat.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="group rounded-xl border border-[#235347]/85 bg-[#0B2B26]/70 px-3 py-2.5 transition-all hover:border-[#8EB69B]/55 hover:bg-[#163832]/90"
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-xs sm:text-[13px] font-semibold text-slate-100 group-hover:text-[#DAF1DE] transition-colors">
                            {skill.name}
                          </span>
                          <Sparkles className="h-3 w-3 text-[#8EB69B]/50 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                        </div>
                        <p className="text-[10px] font-[family-name:var(--font-jetbrains-mono)] text-[#8EB69B]/70 mt-0.5">
                          {skill.note}
                        </p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
