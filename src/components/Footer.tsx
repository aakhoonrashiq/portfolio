"use client";

import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { SITE_CONFIG } from "@/lib/data";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-[#F2F0EC]/10 px-5 sm:px-8 lg:px-12 py-8">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.18em] text-[#777777]">
        <div className="flex items-center gap-2.5 text-[#F2F0EC]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#C83E37]" />
          <span>© {new Date().getFullYear()} {SITE_CONFIG.name}</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6">
          <Link href="/resume-builder" className="hover:text-[#F2F0EC] transition-colors">
            Build Resume
          </Link>
          <Link href="/admin/resumes" className="hover:text-[#F2F0EC] transition-colors">
            Admin
          </Link>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-[#F2F0EC] hover:text-[#C83E37] transition-colors cursor-pointer"
          >
            Top
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
