"use client";

import { MotionConfig } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { MechanicalKeyboardScroll } from "@/components/MechanicalKeyboardScroll";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Experience } from "@/components/Experience";
import { Process } from "@/components/Process";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { ScrollChoreography } from "@/components/ScrollChoreography";

export default function HomePage() {
  return (
    <MotionConfig reducedMotion="user">
      {/* Subtle atmospheric noise/grain layer */}
      <div
        aria-hidden="true"
        className="bg-grain pointer-events-none fixed inset-0 z-0 opacity-90"
      />

      <ScrollChoreography />

      <div className="relative z-10 min-h-screen w-full md:px-6 lg:px-10 md:py-6 lg:py-8">
        <div className="portfolio-canvas mx-auto max-w-[1380px] overflow-x-clip md:rounded-[28px]">
          <Navbar />
          <main>
            <MechanicalKeyboardScroll />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Process />
            <Contact />
          </main>
          <Footer />
        </div>
      </div>
    </MotionConfig>
  );
}
