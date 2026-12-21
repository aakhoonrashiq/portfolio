"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Brain, Database, Cpu, Code2, Sparkles, Terminal } from "lucide-react";

const FLOATING_BADGES = [
  {
    label: "Python",
    icon: Code2,
    position: "top-6 left-4 sm:left-2",
    color: "text-[#DAF1DE] border-[#8EB69B]/40 bg-[#0B2B26]/85",
    delay: 0,
  },
  {
    label: "LLMs & AI",
    icon: Sparkles,
    position: "top-14 right-2 sm:right-0",
    color: "text-[#DAF1DE] border-[#8EB69B]/40 bg-[#163832]/85",
    delay: 0.6,
  },
  {
    label: "Scikit-learn",
    icon: Brain,
    position: "bottom-20 left-0 sm:-left-2",
    color: "text-[#DAF1DE] border-[#8EB69B]/35 bg-[#235347]/80",
    delay: 1.1,
  },
  {
    label: "SQL & MongoDB",
    icon: Database,
    position: "bottom-8 right-2 sm:right-4",
    color: "text-[#DAF1DE] border-[#8EB69B]/40 bg-[#0B2B26]/85",
    delay: 1.6,
  },
  {
    label: "FastAPI",
    icon: Terminal,
    position: "top-1/2 -left-2 sm:-left-5 -translate-y-1/2",
    color: "text-[#DAF1DE] border-[#8EB69B]/35 bg-[#163832]/85",
    delay: 2.0,
  },
  {
    label: "ML Pipelines",
    icon: Cpu,
    position: "top-1/2 -right-2 sm:-right-4 -translate-y-1/2",
    color: "text-[#DAF1DE] border-[#8EB69B]/35 bg-[#235347]/80",
    delay: 2.4,
  },
];

interface NodePoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  layer: number;
}

export function NeuralCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let animationId = 0;
    let width = 0;
    let height = 0;
    const nodes: NodePoint[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      nodes.length = 0;
      const count = 34;
      for (let i = 0; i < count; i++) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.45,
          vy: (Math.random() - 0.5) * 0.45,
          r: 2 + Math.random() * 2.4,
          layer: i % 3,
        });
      }
    };

    resize();
    window.addEventListener("resize", resize);

    let tick = 0;
    const render = () => {
      tick += 0.015;
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const maxR = Math.min(width, height) * 0.42;

      for (let i = 1; i <= 3; i++) {
        ctx.beginPath();
        ctx.arc(cx, cy, (maxR / 3) * i, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(142, 182, 155, ${0.18 - i * 0.035})`;
        ctx.lineWidth = 1;
        ctx.setLineDash(i === 2 ? [4, 6] : []);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      for (const n of nodes) {
        if (!prefersReduced) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 16 || n.x > width - 16) n.vx *= -1;
          if (n.y < 16 || n.y > height - 16) n.vy *= -1;
        }
      }

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 105) {
            const alpha = (1 - dist / 105) * 0.42;
            const grad = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
            grad.addColorStop(0, `rgba(142, 182, 155, ${alpha})`);
            grad.addColorStop(1, `rgba(218, 241, 222, ${alpha})`);
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = grad;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      const colors = ["#DAF1DE", "#8EB69B", "#4E8A74"];
      for (const n of nodes) {
        const pulse = prefersReduced ? 1 : 0.85 + Math.sin(tick * 2 + n.x * 0.05) * 0.2;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r * pulse * 2.2, 0, Math.PI * 2);
        ctx.fillStyle =
          n.layer === 0
            ? "rgba(218, 241, 222, 0.14)"
            : n.layer === 1
            ? "rgba(142, 182, 155, 0.18)"
            : "rgba(35, 83, 71, 0.28)";
        ctx.fill();

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r * pulse, 0, Math.PI * 2);
        ctx.fillStyle = colors[n.layer];
        ctx.fill();
      }

      if (!prefersReduced) {
        animationId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className="relative mx-auto w-full max-w-[490px] aspect-square flex items-center justify-center">
      {/* Glow core */}
      <div className="absolute inset-8 rounded-full bg-gradient-to-tr from-[#235347]/40 via-[#8EB69B]/20 to-[#DAF1DE]/15 blur-3xl" />

      {/* Outer glass frame */}
      <div className="relative h-full w-full rounded-[2rem] border border-[#8EB69B]/25 bg-[#0B2B26]/65 backdrop-blur-xl p-3 shadow-2xl shadow-black/45">
        <div className="relative h-full w-full overflow-hidden rounded-[1.5rem] border border-[#235347]/80 bg-[#051F20]/95">
          <canvas
            ref={canvasRef}
            className="h-full w-full block"
            aria-label="Animated neural network visualization"
          />

          {/* Center AI core indicator */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="relative flex flex-col items-center justify-center rounded-2xl border border-[#8EB69B]/45 bg-[#0B2B26]/90 px-5 py-3.5 backdrop-blur-md shadow-[0_0_40px_rgba(142,182,155,0.22)]">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#DAF1DE] animate-pulse" />
                <span className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] uppercase tracking-widest text-[#8EB69B]">
                  AI Engine
                </span>
              </div>
              <span className="mt-1 font-[family-name:var(--font-space-grotesk)] text-base font-bold text-[#DAF1DE] tracking-tight">
                Data → Insight
              </span>
            </div>
          </div>

          {/* Bottom live status strip */}
          <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-xl border border-[#235347]/80 bg-[#0B2B26]/85 px-3 py-2 text-[11px] font-[family-name:var(--font-jetbrains-mono)] text-[#8EB69B]">
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#DAF1DE]" />
              neural_pipeline.py
            </span>
            <span className="text-[#DAF1DE]">Active</span>
          </div>
        </div>
      </div>

      {/* Floating Tech Badges */}
      {FLOATING_BADGES.map((badge) => {
        const Icon = badge.icon;
        return (
          <motion.div
            key={badge.label}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: [0, -6, 0],
            }}
            transition={{
              opacity: { duration: 0.5, delay: 0.25 + badge.delay * 0.15 },
              scale: { duration: 0.5, delay: 0.25 + badge.delay * 0.15 },
              y: {
                duration: 4.5 + badge.delay * 0.4,
                repeat: Infinity,
                ease: "easeInOut",
              },
            }}
            className={`absolute hidden sm:flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium backdrop-blur-md shadow-lg shadow-black/40 ${badge.color} ${badge.position}`}
          >
            <Icon className="h-3.5 w-3.5 text-[#8EB69B]" />
            <span>{badge.label}</span>
          </motion.div>
        );
      })}
    </div>
  );
}
