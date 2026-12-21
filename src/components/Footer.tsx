"use client";

import Link from "next/link";
import { ArrowUp, Mail, Linkedin, Github, Download, FilePlus2, Lock } from "lucide-react";
import { SITE_CONFIG } from "@/lib/data";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-[#235347]/85 bg-[#051F20]/95 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-white">
              {SITE_CONFIG.name}
            </p>
            <p className="text-xs text-[#8EB69B] mt-0.5">
              {SITE_CONFIG.role} • {SITE_CONFIG.location}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={SITE_CONFIG.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#235347]/90 bg-[#163832]/80 text-[#8EB69B] hover:border-[#8EB69B]/55 hover:text-[#8EB69B] transition-colors"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              aria-label="Email"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#235347]/90 bg-[#163832]/80 text-[#8EB69B] hover:border-[#8EB69B]/65 hover:text-[#8EB69B] transition-colors"
            >
              <Mail className="h-4 w-4" />
            </a>
            {SITE_CONFIG.githubUrl && (
              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#235347]/90 bg-[#163832]/80 text-[#8EB69B] hover:border-[#8EB69B]/55 hover:text-[#DAF1DE] transition-colors"
              >
                <Github className="h-4 w-4" />
              </a>
            )}
            <a
              href={SITE_CONFIG.resumePath}
              download="Rashiq_Ashfaq_Resume.pdf"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#235347]/90 bg-[#163832]/80 px-3 h-9 text-xs font-medium text-slate-300 hover:border-[#8EB69B]/55 hover:text-[#DAF1DE] transition-colors"
            >
              <Download className="h-3.5 w-3.5" />
              Resume
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#8EB69B]/40 bg-[#163832]/75 px-3.5 h-9 text-xs font-medium text-[#DAF1DE] hover:bg-[#235347] transition-colors cursor-pointer"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              Top
            </button>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[#235347]/65 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#8EB69B]/70">
          <p>© {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link
              href="/resume-builder"
              className="inline-flex items-center gap-1 hover:text-[#8EB69B] transition-colors"
            >
              <FilePlus2 className="h-3 w-3" />
              Build Resume
            </Link>
            <Link
              href="/admin/resumes"
              className="inline-flex items-center gap-1 hover:text-[#DAF1DE] transition-colors"
            >
              <Lock className="h-3 w-3" />
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
