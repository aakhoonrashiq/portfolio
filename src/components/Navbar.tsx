"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Menu, X, Download, FilePlus2 } from "lucide-react";
import { SITE_CONFIG } from "@/lib/data";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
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
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#051F20]/80 backdrop-blur-xl border-b border-[#235347]/75 shadow-lg shadow-black/20"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 h-16 md:h-20"
      >
        {/* Brand */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("home");
          }}
          className="group flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8EB69B] rounded-lg"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#235347] via-[#8EB69B] to-[#DAF1DE] p-[1px]">
            <span className="flex h-full w-full items-center justify-center rounded-[11px] bg-[#0B2B26] font-[family-name:var(--font-space-grotesk)] text-sm font-bold tracking-tight text-white group-hover:bg-[#163832] transition-colors">
              {SITE_CONFIG.initials}
            </span>
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-[family-name:var(--font-space-grotesk)] text-sm sm:text-base font-semibold tracking-tight text-white group-hover:text-[#8EB69B] transition-colors">
              {SITE_CONFIG.name}
            </span>
            <span className="hidden sm:block text-[10px] font-[family-name:var(--font-jetbrains-mono)] text-[#8EB69B] tracking-wider uppercase mt-0.5">
              AI &amp; Data Science
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-1 rounded-full border border-[#235347]/75 bg-[#0B2B26]/60 px-2 py-1.5 backdrop-blur-md">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`relative px-3.5 py-1.5 text-sm font-medium rounded-full transition-colors duration-200 ${
                  isActive
                    ? "text-white"
                    : "text-[#8EB69B] hover:text-[#DAF1DE]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-nav-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#235347]/70 via-[#163832]/80 to-[#8EB69B]/20 border border-[#8EB69B]/40"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </div>

        {/* Right Actions */}
        <div className="hidden lg:flex items-center gap-2.5">
          <Link
            href="/resume-builder"
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#235347] via-[#4E8A74] to-[#8EB69B] px-4 py-2 text-xs font-semibold text-white shadow-md shadow-[#051F20]/70 transition-all hover:opacity-95 hover:scale-[1.02]"
          >
            <FilePlus2 className="h-3.5 w-3.5" />
            Build Resume
          </Link>
          <a
            href={SITE_CONFIG.resumePath}
            download="Rashiq_Ashfaq_Resume.pdf"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#8EB69B]/40 bg-[#163832]/75 px-3.5 py-2 text-xs font-semibold text-[#DAF1DE] transition-all hover:bg-[#235347] hover:border-[#DAF1DE]/60 hover:text-white"
          >
            <Download className="h-3.5 w-3.5" />
            Resume
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#235347]/90 bg-[#163832]/80 text-slate-200 hover:border-[#8EB69B]/55 hover:text-white transition-colors"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden overflow-hidden border-b border-[#235347]/85 bg-[#051F20]/95 backdrop-blur-2xl"
          >
            <div className="mx-auto max-w-7xl px-4 py-4 flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-gradient-to-r from-[#235347]/75 to-[#8EB69B]/20 text-[#DAF1DE] border border-[#8EB69B]/35"
                        : "text-slate-300 hover:bg-[#163832] hover:text-white"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <Link
                href="/resume-builder"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#235347] via-[#4E8A74] to-[#8EB69B] px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-[#051F20]/70"
              >
                <FilePlus2 className="h-4 w-4" />
                Build Your Resume
              </Link>
              <a
                href={SITE_CONFIG.resumePath}
                download="Rashiq_Ashfaq_Resume.pdf"
                className="mt-1 inline-flex items-center justify-center gap-2 rounded-xl border border-[#8EB69B]/40 bg-[#163832]/75 px-4 py-2.5 text-sm font-semibold text-[#DAF1DE]"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
