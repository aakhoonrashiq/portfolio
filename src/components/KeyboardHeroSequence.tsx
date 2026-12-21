"use client";

import { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

interface FilmShot {
  id: string;
  src: string;
  alt: string;
  imgClass: string;
  from: { scale: number; x: string; y: string; rotate: number };
  to: { scale: number; x: string; y: string; rotate: number };
  tint: string;
  isDarkCrop?: boolean;
}

const SHOTS: FilmShot[] = [
  {
    id: "exploded",
    src: "/keyboard/keyboard-exploded.jpg",
    alt: "Exploded mechanical keyboard architecture",
    imgClass: "object-cover object-center",
    from: { scale: 1.12, x: "-3%", y: "3%", rotate: -1.1 },
    to: { scale: 1.02, x: "2%", y: "-2%", rotate: 0.7 },
    tint: "rgba(200, 62, 55, 0.16)",
  },
  {
    id: "float",
    src: "/keyboard/keyboard-float.jpg",
    alt: "Floating mechanical keyboard",
    imgClass: "object-cover object-center",
    from: { scale: 1.03, x: "2.5%", y: "2.5%", rotate: 0.9 },
    to: { scale: 1.14, x: "-2%", y: "-2.5%", rotate: -0.6 },
    tint: "rgba(242, 240, 236, 0.10)",
  },
  {
    id: "dark",
    src: "/keyboard/keyboard-dark.jpg",
    alt: "Dark studio mechanical keyboard with red underglow",
    imgClass: "object-cover object-[52%_68%]",
    from: { scale: 1.36, x: "-2%", y: "4%", rotate: -0.6 },
    to: { scale: 1.48, x: "2%", y: "1%", rotate: 0.6 },
    tint: "rgba(200, 62, 55, 0.28)",
    isDarkCrop: true,
  },
  {
    id: "crimson",
    src: "/keyboard/keyboard-crimson.jpg",
    alt: "Crimson-lit mechanical keyboard",
    imgClass: "object-cover object-center",
    from: { scale: 1.04, x: "1.5%", y: "3%", rotate: -1.2 },
    to: { scale: 1.15, x: "-1.5%", y: "-2%", rotate: 0.8 },
    tint: "rgba(200, 62, 55, 0.36)",
  },
];

// Continuous overlapping transition timing (no gaps, no black flashes)
const SHOT_INTERVAL_MS = 3800;

/**
 * Borderless, continuous cinematic motion loop built from the 4 keyboard
 * photographs — overlapping cross-dissolves, slow Ken Burns camera glides,
 * subtle light sweep, and mouse-driven 3D tilt parallax. Zero slideshow chrome.
 */
export function KeyboardHeroSequence() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 36, damping: 18, mass: 1 });
  const springY = useSpring(rawY, { stiffness: 36, damping: 18, mass: 1 });

  const rotateY = useTransform(springX, [-1, 1], [-8, 8]);
  const rotateX = useTransform(springY, [-1, 1], [6, -6]);
  const shiftX = useTransform(springX, [-1, 1], [-10, 10]);
  const shiftY = useTransform(springY, [-1, 1], [-8, 8]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    if (mq.matches) return;

    const onMove = (e: MouseEvent) => {
      rawX.set((e.clientX / window.innerWidth) * 2 - 1);
      rawY.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [rawX, rawY]);

  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % SHOTS.length);
    }, SHOT_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  const active = SHOTS[activeIdx];

  return (
    <div
      className="relative w-full aspect-[16/11] sm:aspect-[16/10.5] select-none"
      style={{ perspective: 1400 }}
    >
      {/* Dynamic soft ambient backlight blending into page canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-8 rounded-full blur-3xl transition-colors duration-1000"
        style={{
          background: `radial-gradient(circle at 50% 52%, ${active.tint}, transparent 68%)`,
        }}
      />

      {/* Borderless 3D floating viewport with radial edge feather */}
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
        animate={reducedMotion ? undefined : { y: [0, -6, 0] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
        className="relative h-full w-full overflow-hidden rounded-2xl"
      >
        {/* All 4 shots mounted simultaneously so cross-dissolves overlap seamlessly with ZERO gaps */}
        <div
          className="relative h-full w-full"
          style={{
            maskImage:
              "radial-gradient(ellipse 84% 84% at 50% 50%, #000 58%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 84% 84% at 50% 50%, #000 58%, transparent 100%)",
          }}
        >
          {SHOTS.map((shot, i) => {
            const isActive = i === activeIdx;
            return (
              <motion.div
                key={shot.id}
                aria-hidden={!isActive}
                initial={false}
                animate={{
                  opacity: isActive ? 1 : 0,
                  scale: isActive ? 1 : 1.03,
                }}
                transition={{
                  opacity: { duration: 1.35, ease: [0.4, 0, 0.2, 1] },
                  scale: { duration: 1.5, ease: [0.22, 1, 0.36, 1] },
                }}
                className="absolute inset-0 will-change-transform"
              >
                <motion.img
                  src={shot.src}
                  alt={shot.alt}
                  draggable={false}
                  initial={false}
                  animate={
                    reducedMotion
                      ? undefined
                      : isActive
                      ? shot.to
                      : shot.from
                  }
                  transition={{
                    duration: SHOT_INTERVAL_MS / 1000 + 1.4,
                    ease: "linear",
                  }}
                  className={`h-full w-full will-change-transform ${shot.imgClass}`}
                />

                {shot.isDarkCrop && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#0C0C0C] to-transparent"
                  />
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Continuous subtle cinematic light sweep across the frame */}
        {!reducedMotion && (
          <motion.div
            aria-hidden="true"
            animate={{ x: ["-130%", "230%"] }}
            transition={{
              duration: 5.5,
              repeat: Infinity,
              repeatDelay: 2.2,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-[#F2F0EC]/[0.07] to-transparent"
          />
        )}

        {/* Soft edge fade unifying seamlessly into #0C0C0C canvas */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0C0C0C]/70 via-transparent to-[#0C0C0C]/35"
        />
      </motion.div>
    </div>
  );
}
