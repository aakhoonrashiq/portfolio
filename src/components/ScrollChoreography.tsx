"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Coordinates subtle GSAP ScrollTrigger depth parallax on project showcases
 * and cleans up cleanly on unmount. Respects prefers-reduced-motion.
 */
export function ScrollChoreography() {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Subtle vertical parallax on every project preview panel
      const panels = gsap.utils.toArray<HTMLElement>("#projects article .surface-panel");
      panels.forEach((panel) => {
        gsap.fromTo(
          panel,
          { y: 24 },
          {
            y: -18,
            ease: "none",
            scrollTrigger: {
              trigger: panel,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          }
        );
      });
    });

    return () => ctx.revert();
  }, []);

  return null;
}
