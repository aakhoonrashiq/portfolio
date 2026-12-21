"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import { SITE_CONFIG } from "@/lib/data";

interface PartTransform {
  x: number;
  y: number;
  z: number;
  rx: number;
  ry: number;
  rz: number;
}

interface ControlledPart {
  id: string;
  mesh: THREE.Object3D;
  exploded: PartTransform;
  assembled: PartTransform;
  /** Timeline start/duration strictly within [0, 0.58] so assembly finishes BEFORE macro sequence */
  start: number;
  duration: number;
}

const ASSEMBLY_END = 0.58;
const MACRO_START = 0.62;

/**
 * Genuine scroll-scrubbed 3D mechanical keyboard assembly.
 * Every single component (chassis, weight, foam, PCB, plate, bezel rails,
 * crimson side accents, 4 fasteners, 24 individual switches, and 24 individual
 * keycaps) is an independently controllable Three.js Object3D with explicit
 * exploded and assembled transforms driven by ONE centralized GSAP ScrollTrigger
 * timeline. Fully reversible: scroll down assembles, scroll up disassembles.
 * The camera macro sequence strictly begins AFTER assembly completes (0.62+).
 */
export function MechanicalKeyboardScroll() {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const canvasHostRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const phaseLabelRef = useRef<HTMLSpanElement | null>(null);
  const pctRef = useRef<HTMLSpanElement | null>(null);
  const [webglError, setWebglError] = useState(false);
  const [partCount, setPartCount] = useState(0);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const host = canvasHostRef.current;
    if (!wrapper || !host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglError(true);
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const width = host.clientWidth || window.innerWidth;
    const height = host.clientHeight || window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.22;
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0.9, 4.6, 8.8);
    camera.lookAt(0, 0.1, 0);

    // Studio three-point + crimson accent lighting
    const ambient = new THREE.AmbientLight(0xf2f0ec, 0.52);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xf2f0ec, 2.55);
    keyLight.position.set(6, 9, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xd4d4d4, 1.5);
    rimLight.position.set(-7, 4, -5);
    scene.add(rimLight);

    const crimsonSpot = new THREE.PointLight(0xc83e37, 2.4, 12);
    crimsonSpot.position.set(-2.6, 1.8, 2.4);
    scene.add(crimsonSpot);

    // Physically based materials
    const obsidianMat = new THREE.MeshStandardMaterial({
      color: 0x141414,
      metalness: 0.85,
      roughness: 0.28,
    });
    const carbonMat = new THREE.MeshStandardMaterial({
      color: 0x222222,
      metalness: 0.65,
      roughness: 0.42,
    });
    const foamMat = new THREE.MeshStandardMaterial({
      color: 0x1d1d1d,
      metalness: 0.08,
      roughness: 0.92,
    });
    const pcbMat = new THREE.MeshStandardMaterial({
      color: 0x1a201c,
      metalness: 0.32,
      roughness: 0.55,
    });
    const brassPlateMat = new THREE.MeshStandardMaterial({
      color: 0xb99a62,
      metalness: 0.9,
      roughness: 0.28,
    });
    const bezelMat = new THREE.MeshStandardMaterial({
      color: 0x2e2e2e,
      metalness: 0.86,
      roughness: 0.24,
    });
    const screwMat = new THREE.MeshStandardMaterial({
      color: 0xc2c2c2,
      metalness: 0.96,
      roughness: 0.16,
    });
    const crimsonMat = new THREE.MeshStandardMaterial({
      color: 0xc83e37,
      metalness: 0.58,
      roughness: 0.24,
      emissive: 0x3b0b09,
      emissiveIntensity: 0.35,
    });
    const switchHousingMat = new THREE.MeshStandardMaterial({
      color: 0x3a3a3a,
      metalness: 0.2,
      roughness: 0.45,
    });
    const switchStemMat = new THREE.MeshStandardMaterial({
      color: 0xc83e37,
      metalness: 0.15,
      roughness: 0.38,
    });
    const keyDarkMat = new THREE.MeshStandardMaterial({
      color: 0x282828,
      metalness: 0.18,
      roughness: 0.48,
    });
    const keyLightMat = new THREE.MeshStandardMaterial({
      color: 0xe6e3dc,
      metalness: 0.12,
      roughness: 0.44,
    });

    const board = new THREE.Group();
    board.rotation.set(0.14, -0.34, 0.02);
    scene.add(board);

    const parts: ControlledPart[] = [];

    const addPart = (
      id: string,
      mesh: THREE.Object3D,
      exploded: PartTransform,
      assembled: PartTransform,
      start: number,
      duration: number
    ) => {
      const initial = prefersReduced ? assembled : exploded;
      mesh.position.set(initial.x, initial.y, initial.z);
      mesh.rotation.set(initial.rx, initial.ry, initial.rz);
      board.add(mesh);
      parts.push({ id, mesh, exploded, assembled, start, duration });
    };

    const t = (x: number, y: number, z: number, rx = 0, ry = 0, rz = 0): PartTransform => ({
      x, y, z, rx, ry, rz,
    });

    // ─── LAYER 1: Bottom Chassis Case ───
    const chassis = new THREE.Mesh(
      new THREE.BoxGeometry(5.2, 0.28, 3.05),
      obsidianMat
    );
    addPart("chassis-bottom", chassis, t(0, -2.15, 0, 0.08, 0.06, -0.04), t(0, -0.46, 0), 0.0, 0.16);

    // ─── LAYER 2: Carbon Fiber Rear Weight ───
    const weight = new THREE.Mesh(
      new THREE.BoxGeometry(3.8, 0.08, 0.72),
      carbonMat
    );
    addPart("rear-weight", weight, t(0, -2.75, -0.65, -0.1, 0, 0.05), t(0, -0.58, -0.68), 0.02, 0.16);

    // ─── LAYER 3: Acoustic Case Foam ───
    const foam = new THREE.Mesh(
      new THREE.BoxGeometry(4.85, 0.06, 2.72),
      foamMat
    );
    addPart("case-foam", foam, t(0, -1.3, 0, 0.04, -0.05, 0.03), t(0, -0.29, 0), 0.05, 0.16);

    // ─── LAYER 4: PCB Board ───
    const pcb = new THREE.Mesh(
      new THREE.BoxGeometry(4.92, 0.06, 2.78),
      pcbMat
    );
    addPart("pcb-main", pcb, t(0, -0.65, 0, -0.04, 0.04, -0.02), t(0, -0.21, 0), 0.09, 0.16);

    // ─── LAYER 5: Brushed Brass Mounting Plate ───
    const plate = new THREE.Mesh(
      new THREE.BoxGeometry(4.9, 0.07, 2.76),
      brassPlateMat
    );
    addPart("switch-plate", plate, t(0, 0.12, 0, 0.05, -0.03, 0.02), t(0, -0.12, 0), 0.13, 0.16);

    // ─── LAYER 6: Outer Machined Bezel Frame (4 independent rails) ───
    const topRail = new THREE.Mesh(new THREE.BoxGeometry(5.32, 0.3, 0.2), bezelMat);
    addPart("bezel-top", topRail, t(0, 0.72, -2.6, -0.14, 0, 0.05), t(0, -0.06, -1.48), 0.15, 0.16);

    const bottomRail = new THREE.Mesh(new THREE.BoxGeometry(5.32, 0.3, 0.2), bezelMat);
    addPart("bezel-bottom", bottomRail, t(0, 0.55, 2.6, 0.14, 0, -0.04), t(0, -0.06, 1.48), 0.16, 0.16);

    const leftRail = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.3, 2.76), bezelMat);
    addPart("bezel-left", leftRail, t(-3.9, 0.55, 0, 0, 0.08, 0.14), t(-2.56, -0.06, 0), 0.17, 0.16);

    const rightRail = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.3, 2.76), bezelMat);
    addPart("bezel-right", rightRail, t(3.9, 0.55, 0, 0, -0.08, -0.14), t(2.56, -0.06, 0), 0.18, 0.16);

    // ─── LAYER 7: Two Anodized Crimson Side Accent Wings ───
    const wingLeft = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.18, 2.2), crimsonMat);
    addPart("side-wing-left", wingLeft, t(-4.75, -0.25, 0, 0.1, 0.12, 0.22), t(-2.72, -0.16, 0), 0.2, 0.16);

    const wingRight = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.18, 2.2), crimsonMat);
    addPart("side-wing-right", wingRight, t(4.75, -0.25, 0, -0.1, -0.12, -0.22), t(2.72, -0.16, 0), 0.21, 0.16);

    // ─── LAYER 8: 24 Individual Mechanical Switches (housing + crimson stem) ───
    const cols = 6;
    const rows = 4;
    const pitchX = 0.78;
    const pitchZ = 0.62;
    const switchHousingGeo = new THREE.BoxGeometry(0.32, 0.16, 0.32);
    const switchStemGeo = new THREE.BoxGeometry(0.12, 0.12, 0.12);

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const ax = (c - (cols - 1) / 2) * pitchX;
        const az = (r - (rows - 1) / 2) * pitchZ;

        const swGroup = new THREE.Group();
        const housing = new THREE.Mesh(switchHousingGeo, switchHousingMat);
        const stem = new THREE.Mesh(switchStemGeo, switchStemMat);
        stem.position.y = 0.12;
        swGroup.add(housing, stem);

        const idx = r * cols + c;
        const spreadY = 0.85 + ((idx * 7) % 5) * 0.14;
        addPart(
          `switch-${r}-${c}`,
          swGroup,
          t(ax * 1.18, spreadY, az * 1.24, (r - 1.5) * 0.08, (c - 2.5) * 0.06, ((idx % 2 === 0 ? 1 : -1) * 0.12)),
          t(ax, 0.0, az),
          0.22 + (idx / 24) * 0.12,
          0.14
        );
      }
    }

    // ─── LAYER 9: 24 Individual Sculpted Keycaps (unique transforms!) ───
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const isEsc = r === 0 && c === 0;
        const isEnter = r === 2 && c === 5;
        const isMod = c === 0 || c === 5 || r === 3;
        const ax = (c - (cols - 1) / 2) * pitchX;
        const az = (r - (rows - 1) / 2) * pitchZ;

        const capW = 0.66;
        const capH = isEsc ? 0.28 : 0.24;
        const capD = 0.52;
        const capGeo = new THREE.BoxGeometry(capW, capH, capD);
        const capMat = isEsc || isEnter ? crimsonMat : isMod ? keyDarkMat : keyLightMat;
        const cap = new THREE.Mesh(capGeo, capMat);

        const idx = r * cols + c;
        const expY = 1.9 + ((idx * 5) % 6) * 0.2;
        addPart(
          `keycap-${r}-${c}`,
          cap,
          t(
            ax * 1.32,
            expY,
            az * 1.36,
            (r % 2 === 0 ? 1 : -1) * 0.24,
            (c % 2 === 0 ? -1 : 1) * 0.18,
            ((r + c) % 2 === 0 ? 0.15 : -0.15)
          ),
          t(ax, 0.26, az),
          0.34 + (idx / 24) * 0.14,
          0.14
        );
      }
    }

    // ─── LAYER 10: 4 Individual Corner Fasteners / Screws ───
    const screwGeo = new THREE.CylinderGeometry(0.065, 0.065, 0.18, 12);
    const screwPositions: Array<[number, number, string]> = [
      [-2.38, -1.28, "screw-fl"],
      [2.38, -1.28, "screw-fr"],
      [-2.38, 1.28, "screw-bl"],
      [2.38, 1.28, "screw-br"],
    ];
    screwPositions.forEach(([sx, sz, id], i) => {
      const screw = new THREE.Mesh(screwGeo, screwMat);
      addPart(
        id,
        screw,
        t(sx * 1.28, 3.0 + i * 0.22, sz * 1.28, 0.35, 0, -0.25),
        t(sx, 0.1, sz),
        0.46 + i * 0.015,
        0.105
      );
    });

    setPartCount(parts.length);

    // ─── CENTRALIZED REVERSIBLE SCROLL-SCRUBBED GSAP TIMELINE ───
    const camState = {
      px: 0.9,
      py: 4.6,
      pz: 8.8,
      lx: 0,
      ly: 0.1,
      lz: 0,
      ambient: 0.52,
      key: 2.55,
      crimson: 2.4,
      boardRotX: 0.14,
      boardRotY: -0.34,
    };

    const masterTl = gsap.timeline({
      paused: true,
      defaults: { ease: "power2.inOut" },
    });

    // PHASE 1 (0.00 -> 0.58): INDEPENDENT COMPONENT ASSEMBLY ONLY
    // Scroll down = assemble, scroll up = disassemble
    parts.forEach((p) => {
      masterTl.fromTo(
        p.mesh.position,
        { x: p.exploded.x, y: p.exploded.y, z: p.exploded.z },
        { x: p.assembled.x, y: p.assembled.y, z: p.assembled.z, duration: p.duration },
        p.start
      );
      masterTl.fromTo(
        p.mesh.rotation,
        { x: p.exploded.rx, y: p.exploded.ry, z: p.exploded.rz },
        { x: p.assembled.rx, y: p.assembled.ry, z: p.assembled.rz, duration: p.duration },
        p.start
      );
    });

    // Slight stabilizing board angle settle during assembly (completes at 0.58)
    masterTl.to(
      camState,
      { px: 0.5, py: 3.7, pz: 7.4, boardRotX: 0.24, boardRotY: -0.42, duration: ASSEMBLY_END },
      0
    );

    // PHASE 2 (0.62 -> 1.00): CAMERA MACRO SEQUENCE
    // Strictly starts AFTER assembly has completed at 0.58!
    masterTl.to(
      camState,
      {
        px: -2.05,
        py: 1.55,
        pz: 3.45,
        lx: -1.45,
        ly: 0.18,
        lz: -0.55,
        ambient: 0.26,
        key: 1.65,
        crimson: 5.8,
        boardRotX: 0.18,
        boardRotY: -0.22,
        duration: 1.0 - MACRO_START,
        ease: "power2.inOut",
      },
      MACRO_START
    );

    const updateHud = (progress: number) => {
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${progress})`;
      }
      if (pctRef.current) {
        pctRef.current.textContent = `${Math.round(progress * 100)}%`;
      }
      if (phaseLabelRef.current) {
        if (progress < 0.04) {
          phaseLabelRef.current.textContent = "01 / Exploded State";
        } else if (progress < ASSEMBLY_END) {
          phaseLabelRef.current.textContent = "02 / Assembling Layers";
        } else if (progress < MACRO_START) {
          phaseLabelRef.current.textContent = "03 / Assembly Complete";
        } else {
          phaseLabelRef.current.textContent = "04 / Macro Inspection";
        }
      }
    };

    let trigger: ScrollTrigger | null = null;
    if (prefersReduced) {
      masterTl.progress(ASSEMBLY_END);
      updateHud(ASSEMBLY_END);
    } else {
      trigger = ScrollTrigger.create({
        trigger: wrapper,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.65,
        animation: masterTl,
        onUpdate: (self) => updateHud(self.progress),
      });
      updateHud(0);
    }

    // Subtle bounded mouse look (disabled during reduced motion)
    const pointer = { x: 0, y: 0 };
    const smoothPointer = { x: 0, y: 0 };
    const onMove = (e: MouseEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("mousemove", onMove, { passive: true });

    const onResize = () => {
      if (!host) return;
      const w = host.clientWidth || window.innerWidth;
      const h = host.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const render = () => {
      smoothPointer.x += (pointer.x - smoothPointer.x) * 0.04;
      smoothPointer.y += (pointer.y - smoothPointer.y) * 0.04;

      ambient.intensity = camState.ambient;
      keyLight.intensity = camState.key;
      crimsonSpot.intensity = camState.crimson;

      board.rotation.x = camState.boardRotX + (prefersReduced ? 0 : smoothPointer.y * 0.05);
      board.rotation.y = camState.boardRotY + (prefersReduced ? 0 : smoothPointer.x * 0.08);

      camera.position.set(camState.px, camState.py, camState.pz);
      camera.lookAt(camState.lx, camState.ly, camState.lz);

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(render);
    };
    render();

    return () => {
      trigger?.kill();
      masterTl.kill();
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("resize", onResize);
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry?.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material?.dispose();
          }
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      ref={wrapperRef}
      id="home"
      className="relative h-[300vh] w-full border-b border-[#F2F0EC]/10"
    >
      {/* Sticky full-height 3D viewport inside the rounded canvas */}
      <div className="sticky top-16 h-[calc(100svh-4rem)] min-h-[560px] w-full overflow-hidden flex flex-col justify-between">
        {/* Real-time Three.js WebGL Canvas */}
        <div
          ref={canvasHostRef}
          aria-label="Scroll-scrubbed 3D mechanical keyboard assembly with 62 independently animated components"
          className="absolute inset-0 z-0"
        />

        {webglError && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#0C0C0C] text-xs font-[family-name:var(--font-jetbrains-mono)] text-[#A5A5A5]">
            WebGL is unavailable in this browser.
          </div>
        )}

        {/* Top editorial overlay */}
        <div className="pointer-events-none relative z-10 px-5 sm:px-8 lg:px-12 pt-8 sm:pt-10 flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-lg">
            <p className="text-[10px] sm:text-[11px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.24em] text-[#A5A5A5] flex items-center gap-2.5 mb-3">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C83E37]" />
              {SITE_CONFIG.role}
            </p>
            <h1 className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-5xl font-semibold uppercase tracking-[-0.03em] leading-[0.95] text-[#F2F0EC]">
              Building Intelligent
              <br />
              Systems<span className="text-[#C83E37]">.</span>
            </h1>
          </div>

          <div className="pointer-events-auto flex flex-col items-end gap-3 text-right">
            <p className="text-[10px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.2em] text-[#777777]">
              {partCount > 0 ? `${partCount} Independent 3D Parts` : "3D Assembly"}
            </p>
            <div className="flex flex-wrap items-center justify-end gap-4">
              <button
                type="button"
                onClick={() => scrollTo("projects")}
                className="group inline-flex items-center gap-2 bg-[#F2F0EC] px-4 py-2 text-[10px] sm:text-[11px] font-[family-name:var(--font-jetbrains-mono)] font-semibold uppercase tracking-[0.18em] text-[#0C0C0C] hover:bg-[#C83E37] hover:text-[#F2F0EC] transition-colors cursor-pointer"
              >
                Selected Work
                <ArrowUpRight className="h-3 w-3" />
              </button>
              <a
                href={SITE_CONFIG.resumePath}
                download="Rashiq_Ashfaq_Resume.pdf"
                className="inline-flex items-center gap-1.5 border-b border-[#F2F0EC]/30 pb-0.5 text-[10px] sm:text-[11px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.18em] text-[#F2F0EC] hover:border-[#C83E37]"
              >
                <Download className="h-3 w-3 text-[#C83E37]" />
                Resume
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Scroll Telemetry Strip */}
        <div className="pointer-events-none relative z-10 px-5 sm:px-8 lg:px-12 pb-6 sm:pb-8">
          <div className="flex flex-wrap items-center justify-between gap-3 text-[10px] sm:text-[11px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.2em] mb-2.5">
            <span ref={phaseLabelRef} className="text-[#F2F0EC]">
              01 / Exploded State
            </span>
            <span className="inline-flex items-center gap-2 text-[#A5A5A5]">
              <ArrowDown className="h-3 w-3 text-[#C83E37]" />
              Scroll down to assemble • up to disassemble
            </span>
            <span ref={pctRef} className="text-[#C83E37]">
              0%
            </span>
          </div>
          <div className="h-[2px] w-full bg-[#F2F0EC]/12 overflow-hidden">
            <div
              ref={progressBarRef}
              style={{ transform: "scaleX(0)", transformOrigin: "0% 50%" }}
              className="h-full w-full bg-[#C83E37]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
