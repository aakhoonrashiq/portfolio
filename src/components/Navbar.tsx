"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDownToLine, ArrowUpRight, Menu, X } from "lucide-react";
import { SITE_CONFIG } from "@/lib/data";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.3, 0.5] }
    );

    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header
      className={`hero-nav sticky top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "bg-[#0C0C0C]/92 backdrop-blur-md border-b border-[#F2F0EC]/10"
          : "bg-[#0E0E0E]/60 border-b border-[#F2F0EC]/8"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-[1380px] items-center justify-between px-5 sm:px-8 lg:px-12"
      >
        {/* Left Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollTo("home");
          }}
          className="group inline-flex items-center gap-2.5 text-[11px] font-[family-name:var(--font-jetbrains-mono)] font-medium uppercase tracking-[0.26em] text-[#F2F0EC]"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#C83E37] transition-transform group-hover:scale-125" />
          <span>{SITE_CONFIG.name}</span>
        </a>

        {/* Center Minimal Navigation */}
        <div className="hidden lg:flex items-center gap-9">
          {NAV_ITEMS.map((item) => {
            const active = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(item.id);
                }}
                className={`relative py-1 text-[11px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.2em] transition-colors ${
                  active
                    ? "text-[#F2F0EC]"
                    : "text-[#8E8E8E] hover:text-[#F2F0EC]"
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nav-active-rule"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute left-0 right-0 -bottom-[2px] h-[1px] bg-[#C83E37]"
                  />
                )}
              </a>
            );
          })}
        </div>

        {/* Right Utilities */}
        <div className="hidden lg:flex items-center gap-5">
          <Link
            href="/resume-builder"
            className="text-[11px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.18em] text-[#8E8E8E] hover:text-[#F2F0EC] transition-colors"
          >
            Build Resume
          </Link>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("contact");
            }}
            className="group inline-flex items-center gap-1.5 border-b border-[#F2F0EC]/35 pb-0.5 text-[11px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.18em] text-[#F2F0EC] hover:border-[#C83E37] transition-colors"
          >
            Let&apos;s Talk
            <ArrowUpRight className="h-3 w-3 text-[#C83E37] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((p) => !p)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          className="lg:hidden inline-flex h-9 w-9 items-center justify-center border border-[#F2F0EC]/15 text-[#F2F0EC] hover:border-[#C83E37] transition-colors"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden overflow-hidden border-t border-[#F2F0EC]/10 bg-[#0C0C0C]"
          >
            <div className="px-5 py-5 flex flex-col gap-3">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(item.id);
                  }}
                  className="py-1.5 text-xs font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.22em] text-[#A5A5A5] hover:text-[#F2F0EC] border-b border-[#F2F0EC]/8"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("contact");
                }}
                className="py-1.5 text-xs font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.22em] text-[#F2F0EC] border-b border-[#F2F0EC]/8"
              >
                Let&apos;s Talk
              </a>
              <Link
                href="/resume-builder"
                onClick={() => setMobileOpen(false)}
                className="py-1.5 text-xs font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.22em] text-[#A5A5A5] hover:text-[#F2F0EC] border-b border-[#F2F0EC]/8"
              >
                Build Resume
              </Link>
              <a
                href={SITE_CONFIG.resumePath}
                download="Rashiq_Ashfaq_Resume.pdf"
                className="mt-1 inline-flex items-center gap-2 text-xs font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.2em] text-[#C83E37]"
              >
                <ArrowDownToLine className="h-3.5 w-3.5" />
                Download Resume PDF
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
