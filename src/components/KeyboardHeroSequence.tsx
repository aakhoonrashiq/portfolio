"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { Pause, Play, RotateCcw } from "lucide-react";

interface SequenceFrame {
  id: string;
  num: string;
  label: string;
  caption: string;
  src: string;
  alt: string;
  /** Subtle framing per photo */
  imgClass: string;
  /** Ken Burns motion endpoints */
  from: { scale: number; x: number; y: number; rotate: number };
  to: { scale: number; x: number; y: number; rotate: number };
  glowColor: string;
}

const FRAMES: SequenceFrame[] = [
  {
    id: "exploded",
    num: "01",
    label: "Exploded",
    caption: "Architecture — Every Layer Separated",
    src: "/keyboard/keyboard-exploded.jpg",
    alt: "Exploded mechanical keyboard architecture showing switches, brass plate, PCB, and crimson side rails",
    imgClass: "object-cover object-center",
    from: { scale: 1.08, x: -12, y: 10, rotate: -0.6 },
    to: { scale: 1.0, x: 8, y: -6, rotate: 0.4 },
    glowColor: "rgba(200, 62, 55, 0.22)",
  },
  {
    id: "float",
    num: "02",
    label: "Assembled",
    caption: "Precision Build — Balanced In Space",
    src: "/keyboard/keyboard-float.jpg",
    alt: "Floating white and silver mechanical keyboard with red escape key over dark charcoal studio background",
    imgClass: "object-cover object-center",
    from: { scale: 1.02, x: 10, y: 8, rotate: 0.5 },
    to: { scale: 1.1, x: -8, y: -8, rotate: -0.4 },
    glowColor: "rgba(242, 240, 236, 0.14)",
  },
  {
    id: "dark",
    num: "03",
    label: "Dark Studio",
    caption: "Low-Key Focus — Restrained Red Glow",
    src: "/keyboard/keyboard-dark.jpg",
    alt: "Dark charcoal mechanical keyboard with subtle crimson underglow",
    imgClass: "object-cover object-[52%_68%] scale-[1.28]",
    from: { scale: 1.32, x: -8, y: 12, rotate: -0.4 },
    to: { scale: 1.42, x: 6, y: 4, rotate: 0.4 },
    glowColor: "rgba(200, 62, 55, 0.34)",
  },
  {
    id: "crimson",
    num: "04",
    label: "Crimson Stage",
    caption: "High Contrast — Cinematic Close-Up",
    src: "/keyboard/keyboard-crimson.jpg",
    alt: "Dramatic crimson-lit custom mechanical keyboard with eclipse ring backdrop",
    imgClass: "object-cover object-center",
    from: { scale: 1.03, x: 0, y: 10, rotate: -0.8 },
    to: { scale: 1.12, x: 0, y: -8, rotate: 0.5 },
    glowColor: "rgba(200, 62, 55, 0.42)",
  },
];

const FRAME_DURATION_MS = 4600;

export function KeyboardHeroSequence() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 45, damping: 18, mass: 0.9 });
  const springY = useSpring(rawY, { stiffness: 45, damping: 18, mass: 0.9 });

  const rotateY = useTransform(springX, [-1, 1], [-7, 7]);
  const rotateX = useTransform(springY, [-1, 1], [5, -5]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    if (mq.matches) {
      setIsPlaying(false);
      return;
    }

    const onMove = (e: MouseEvent) => {
      rawX.set((e.clientX / window.innerWidth) * 2 - 1);
      rawY.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [rawX, rawY]);

  useEffect(() => {
    if (!isPlaying || reducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % FRAMES.length);
    }, FRAME_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [isPlaying, reducedMotion]);

  const active = FRAMES[activeIdx];

  const handleSelect = (idx: number) => {
    setActiveIdx(idx);
  };

  const handleReplay = () => {
    setActiveIdx(0);
    setIsPlaying(true);
  };

  return (
    <div className="flex flex-col gap-3" style={{ perspective: 1300 }}>
      {/* Interactive 3D Floating Photo Stage */}
      <motion.div
        style={
          reducedMotion
            ? undefined
            : { rotateY, rotateX, transformStyle: "preserve-3d" }
        }
        className="relative aspect-[16/11] w-full overflow-hidden border border-[#F2F0EC]/12 bg-[#0B0B0B] shadow-[0_30px_70px_-24px_rgba(0,0,0,0.85)]"
      >
        {/* Dynamic ambient crimson/graphite backlight per stage */}
        <motion.div
          key={`glow-${active.id}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9 }}
          aria-hidden="true"
          className="pointer-events-none absolute -inset-4 z-0 blur-2xl"
          style={{
            background: `radial-gradient(circle at 50% 60%, ${active.glowColor}, transparent 68%)`,
          }}
        />

        {/* Animated keyboard photography sequence */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, filter: reducedMotion ? "none" : "blur(6px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, filter: reducedMotion ? "none" : "blur(4px)" }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 z-10 overflow-hidden"
          >
            <motion.img
              src={active.src}
              alt={active.alt}
              draggable={false}
              initial={reducedMotion ? false : active.from}
              animate={
                reducedMotion
                  ? undefined
                  : {
                      scale: active.to.scale,
                      x: active.to.x,
                      y: active.to.y,
                      rotate: active.to.rotate,
                    }
              }
              transition={{
                duration: FRAME_DURATION_MS / 1000 + 0.4,
                ease: "easeOut",
              }}
              className={`h-full w-full ${active.imgClass}`}
            />

            {/* Vignette edge framing to blend every photo seamlessly */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/85 via-transparent to-[#0B0B0B]/35"
            />
            {active.id === "dark" && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#0B0B0B] to-transparent"
              />
            )}
          </motion.div>
        </AnimatePresence>

        {/* Top Frame Metadata */}
        <div className="pointer-events-none absolute top-3.5 left-4 right-4 z-20 flex items-center justify-between text-[10px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.2em]">
          <span className="inline-flex items-center gap-2 text-[#F2F0EC]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C83E37]" />
            {active.num} — {active.label}
          </span>
          <span className="text-[#A5A5A5]">{active.num} / 0{FRAMES.length}</span>
        </div>

        {/* Bottom Caption & Progress Line */}
        <div className="pointer-events-none absolute bottom-0 inset-x-0 z-20 px-4 pb-3.5 pt-8 bg-gradient-to-t from-[#0B0B0B]/95 to-transparent">
          <p className="text-[11px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.18em] text-[#F2F0EC]/90">
            {active.caption}
          </p>
          <div className="mt-2.5 h-[2px] w-full bg-[#F2F0EC]/15 overflow-hidden">
            {isPlaying && !reducedMotion ? (
              <motion.div
                key={`prog-${active.id}`}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: FRAME_DURATION_MS / 1000,
                  ease: "linear",
                }}
                style={{ transformOrigin: "0% 50%" }}
                className="h-full w-full bg-[#C83E37]"
              />
            ) : (
              <div className="h-full w-full bg-[#C83E37]/60" />
            )}
          </div>
        </div>
      </motion.div>

      {/* Interactive Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
        <div className="flex flex-wrap items-center gap-1.5">
          {FRAMES.map((frame, i) => (
            <button
              key={frame.id}
              type="button"
              onClick={() => handleSelect(i)}
              className={`px-2.5 py-1 text-[10px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                i === activeIdx
                  ? "border-[#C83E37] bg-[#C83E37]/15 text-[#F2F0EC]"
                  : "border-[#F2F0EC]/12 text-[#777777] hover:text-[#F2F0EC]"
              }`}
            >
              {frame.num} {frame.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 text-[10px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.16em]">
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            aria-label={isPlaying ? "Pause animation" : "Play animation"}
            className="inline-flex items-center gap-1 text-[#A5A5A5] hover:text-[#F2F0EC] cursor-pointer"
          >
            {isPlaying ? (
              <>
                <Pause className="h-3 w-3 text-[#C83E37]" /> Pause
              </>
            ) : (
              <>
                <Play className="h-3 w-3 text-[#C83E37]" /> Play
              </>
            )}
          </button>
          <button
            type="button"
            onClick={handleReplay}
            aria-label="Replay animation from start"
            className="inline-flex items-center gap-1 text-[#A5A5A5] hover:text-[#F2F0EC] cursor-pointer"
          >
            <RotateCcw className="h-3 w-3 text-[#C83E37]" /> Replay
          </button>
        </div>
      </div>
    </div>
  );
}
