"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

export function RobotHeroVisual() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Normalized cursor target (-1 to 1)
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  // Smooth spring physics so the robot glides naturally instead of snapping
  const springX = useSpring(rawX, { stiffness: 45, damping: 18, mass: 0.9 });
  const springY = useSpring(rawY, { stiffness: 45, damping: 18, mass: 0.9 });

  // 3D rotation & subtle translation (looking "here and there")
  const rotateY = useTransform(springX, [-1, 1], [-14, 10]);
  const rotateX = useTransform(springY, [-1, 1], [6, -6]);
  const shiftX = useTransform(springX, [-1, 1], [-14, 14]);
  const shiftY = useTransform(springY, [-1, 1], [-8, 8]);

  // Subtle counter-parallax for callout labels
  const labelShiftX = useTransform(springX, [-1, 1], [8, -8]);
  const labelShiftY = useTransform(springY, [-1, 1], [4, -4]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    setReducedMotion(prefersReduced);
    if (prefersReduced) return;

    let lastMouseMove = 0;

    const handleMouseMove = (e: MouseEvent) => {
      lastMouseMove = Date.now();
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      rawX.set(Math.max(-1, Math.min(1, nx)));
      rawY.set(Math.max(-1, Math.min(1, ny)));
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    // Autonomous "look around" motion when cursor is idle
    let rafId = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const idleMs = Date.now() - lastMouseMove;
      if (idleMs > 1800) {
        const t = (now - start) / 1000;
        // Organic dual-frequency look-around sweep
        rawX.set(Math.sin(t * 0.65) * 0.62 + Math.sin(t * 0.27) * 0.22);
        rawY.set(Math.sin(t * 0.42) * 0.35 + Math.cos(t * 0.23) * 0.15);
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, [rawX, rawY]);

  return (
    <div
      ref={containerRef}
      className="relative mx-auto w-full max-w-[620px] aspect-[4/4.3] select-none flex items-center justify-center"
      style={{ perspective: 1200 }}
    >
      {/* Deep ambient forest glow behind the robot */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 rounded-full bg-[radial-gradient(circle,rgba(142,182,155,0.22)_0%,rgba(35,83,71,0.28)_38%,transparent_72%)] blur-2xl"
      />

      {/* Interactive 3D Robot Bust Container */}
      <motion.div
        style={
          reducedMotion
            ? undefined
            : {
                rotateY,
                rotateX,
                x: shiftX,
                y: shiftY,
                transformStyle: "preserve-3d",
              }
        }
        animate={
          reducedMotion
            ? undefined
            : {
                scale: [1, 1.022, 1],
              }
        }
        transition={{
          duration: 6.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="relative h-full w-full flex items-center justify-center"
      >
        {/* Robot Image with seamless #051F20 edge fade */}
        <div
          className="relative h-full w-full overflow-hidden rounded-[2rem]"
          style={{
            maskImage:
              "radial-gradient(ellipse 78% 82% at 52% 48%, #000 58%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 78% 82% at 52% 48%, #000 58%, transparent 100%)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/ai-robot.jpg"
            alt="Futuristic AI robot symbolizing Machine Learning and Artificial Intelligence"
            className="h-full w-full object-cover object-top brightness-[1.05] contrast-[1.06]"
            draggable={false}
          />

          {/* Subtle animated mint visor scanline sweep */}
          {!reducedMotion && (
            <motion.div
              aria-hidden="true"
              animate={{ top: ["16%", "46%", "16%"], opacity: [0, 0.55, 0] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute left-[24%] right-[24%] h-[2px] bg-gradient-to-r from-transparent via-[#DAF1DE] to-transparent shadow-[0_0_16px_rgba(218,241,222,0.85)]"
            />
          )}

          {/* Soft forest tint overlay so image unifies seamlessly with #051F20 */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#051F20] via-transparent to-[#051F20]/45"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#051F20]/65 via-transparent to-[#051F20]/45"
          />
        </div>

        {/* Subtle animated energy pulse aligned with the ear sensor ring */}
        {!reducedMotion && (
          <motion.span
            aria-hidden="true"
            animate={{ scale: [1, 1.8, 1], opacity: [0.85, 0.15, 0.85] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute top-[32%] right-[34%] h-2.5 w-2.5 rounded-full bg-[#DAF1DE] shadow-[0_0_18px_rgba(218,241,222,0.95)]"
          />
        )}
      </motion.div>

      {/* Editorial Callout: Top-Right (Modern Technology) */}
      <motion.div
        style={reducedMotion ? undefined : { x: labelShiftX, y: labelShiftY }}
        initial={{ opacity: 0, x: 16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.4 }}
        className="pointer-events-none hidden sm:flex items-end flex-col absolute top-[12%] right-0 lg:-right-2 z-20"
      >
        <span className="text-[11px] font-[family-name:var(--font-jetbrains-mono)] tracking-[0.12em] uppercase text-[#DAF1DE] border-b border-[#8EB69B]/70 pb-1 pl-2">
          Modern Technology
        </span>
        <div className="relative h-12 w-24">
          <svg viewBox="0 0 96 48" className="h-full w-full overflow-visible">
            <line
              x1="96"
              y1="0"
              x2="22"
              y2="38"
              stroke="#8EB69B"
              strokeWidth="1"
              strokeOpacity="0.85"
            />
            <circle cx="22" cy="38" r="3" fill="#DAF1DE" />
            <circle cx="22" cy="38" r="6" fill="rgba(218,241,222,0.22)" />
          </svg>
        </div>
      </motion.div>

      {/* Editorial Callout: Lower-Left (Artificial Intelligence) */}
      <motion.div
        style={reducedMotion ? undefined : { x: labelShiftX, y: labelShiftY }}
        initial={{ opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.55 }}
        className="pointer-events-none hidden sm:flex items-start flex-col absolute bottom-[26%] left-0 lg:-left-4 z-20"
      >
        <span className="text-[11px] font-[family-name:var(--font-jetbrains-mono)] tracking-[0.12em] uppercase text-[#DAF1DE] border-b border-[#8EB69B]/70 pb-1 pr-2">
          Artificial Intelligence
        </span>
        <div className="relative h-12 w-24">
          <svg viewBox="0 0 96 48" className="h-full w-full overflow-visible">
            <line
              x1="0"
              y1="0"
              x2="78"
              y2="38"
              stroke="#8EB69B"
              strokeWidth="1"
              strokeOpacity="0.85"
            />
            <circle cx="78" cy="38" r="3" fill="#DAF1DE" />
            <circle cx="78" cy="38" r="6" fill="rgba(218,241,222,0.22)" />
          </svg>
        </div>
      </motion.div>
    </div>
  );
}
