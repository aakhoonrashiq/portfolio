"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = "center",
}: SectionHeadingProps) {
  const isCenter = align === "center";
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className={`mb-12 md:mb-16 ${
        isCenter ? "text-center mx-auto max-w-2xl" : "max-w-2xl"
      }`}
    >
      <div
        className={`inline-flex items-center gap-2 rounded-full border border-[#8EB69B]/35 bg-[#163832]/75 px-3.5 py-1 text-[11px] font-[family-name:var(--font-jetbrains-mono)] font-medium uppercase tracking-[0.18em] text-[#8EB69B] mb-4 ${
          isCenter ? "mx-auto" : ""
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#8EB69B]" />
        {eyebrow}
      </div>
      <h2 className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-white leading-[1.12]">
        {title}{" "}
        {highlight && <span className="text-gradient-animated">{highlight}</span>}
      </h2>
      {description && (
        <p className="mt-4 text-base sm:text-[17px] leading-relaxed text-[#8EB69B]">
          {description}
        </p>
      )}
    </motion.div>
  );
}
