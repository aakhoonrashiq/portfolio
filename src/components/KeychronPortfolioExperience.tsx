"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import * as THREE from "three";
import { SITE_CONFIG } from "@/lib/data";

interface CameraStop {
  p: number;
  rx: number;
  ry: number;
  rz: number;
  x: number;
  y: number;
  d: number;
  dark?: number;
}

const SCROLL_STOPS: CameraStop[] = [
  { p: 0.0, rx: 0.95, ry: -0.55, rz: 0.25, x: 0.0, y: 0.0, d: 34, dark: 0 },
  { p: 0.22, rx: 0.95, ry: -0.5, rz: 0.3, x: 4.5, y: -1.5, d: 30, dark: 0 },
  { p: 0.45, rx: 1.18, ry: -0.15, rz: 0.05, x: 3.0, y: -1.0, d: 26.5, dark: 0 },
  { p: 0.62, rx: 0.16, ry: 0.85, rz: 0.0, x: 0.0, y: 0.0, d: 23.5, dark: 1 },
  { p: 0.8, rx: 0.36, ry: -0.75, rz: 0.12, x: 1.8, y: -0.2, d: 29, dark: 0.28 },
  { p: 1.0, rx: 0.55, ry: -0.2, rz: -1.0, x: -3.4, y: 0.0, d: 33, dark: 0 },
];

const PANEL_RANGES: Array<{ id: string; a: number; b: number }> = [
  { id: "p0", a: 0.0, b: 0.19 },
  { id: "p1", a: 0.19, b: 0.39 },
  { id: "p2", a: 0.43, b: 0.6 },
  { id: "p3", a: 0.63, b: 0.81 },
  { id: "p4", a: 0.84, b: 1.01 },
];

const BG_LIGHT_A = [74, 74, 76]; // #4a4a4c
const BG_LIGHT_B = [169, 169, 171]; // #a9a9ab
const BG_DARK_A = [8, 8, 9]; // #080809
const BG_DARK_B = [22, 22, 24]; // #161618

const smoothstep = (t: number) => t * t * (3 - 2 * t);
const outCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mixRgb = (a: number[], b: number[], t: number) =>
  a.map((v, i) => Math.round(v + (b[i] - v) * t));

function sampleStop(p: number) {
  let i = 0;
  while (i < SCROLL_STOPS.length - 2 && p > SCROLL_STOPS[i + 1].p) i++;
  const a = SCROLL_STOPS[i];
  const b = SCROLL_STOPS[i + 1];
  const t = smoothstep(clamp((p - a.p) / (b.p - a.p)));
  const lerp = (k: keyof CameraStop) => (a[k] ?? 0) + ((b[k] ?? 0) - (a[k] ?? 0)) * t;
  return {
    rx: lerp("rx"),
    ry: lerp("ry"),
    rz: lerp("rz"),
    x: lerp("x"),
    y: lerp("y"),
    d: lerp("d"),
    dark: lerp("dark"),
  };
}

function seededRand(seed: number) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

/**
 * Full-viewport fixed Three.js 75% mechanical keyboard + hot-swappable exploded
 * switch experience driven by a 700vh scroll with 0.075 lerp damping.
 */
export function KeychronPortfolioExperience() {
  const bgRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const progRef = useRef<HTMLElement | null>(null);
  const [ready, setReady] = useState(false);
  const [copied, setCopied] = useState(false);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const bgEl = bgRef.current;
    if (!canvas || !bgEl) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglUnavailable(true);
      setReady(true);
      return;
    }

    const isMobile = window.innerWidth < 700;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 200);
    camera.position.set(0, 0, 34);

    // Track disposable resources
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    // Studio IBL environment via PMREMGenerator (softboxes)
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    const envShellGeo = new THREE.SphereGeometry(50, 32, 16);
    const envShellMat = new THREE.MeshBasicMaterial({
      color: 0x222226,
      side: THREE.BackSide,
    });
    envScene.add(new THREE.Mesh(envShellGeo, envShellMat));

    const addSoftbox = (w: number, h: number, x: number, y: number, z: number, intensity: number) => {
      const g = new THREE.PlaneGeometry(w, h);
      const m = new THREE.MeshBasicMaterial({
        color: new THREE.Color(intensity, intensity, intensity),
        side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(g, m);
      mesh.position.set(x, y, z);
      mesh.lookAt(0, 0, 0);
      envScene.add(mesh);
      geometries.push(g);
      materials.push(m);
    };
    addSoftbox(30, 12, 0, 30, 10, 6);
    addSoftbox(14, 24, -30, 5, 5, 3.5);
    addSoftbox(14, 24, 30, 0, -5, 2.5);
    addSoftbox(40, 6, 0, -20, 20, 1.5);
    const envRT = pmrem.fromScene(envScene, 0.02);
    scene.environment = envRT.texture;
    geometries.push(envShellGeo);
    materials.push(envShellMat);

    // Lighting: one shadow-casting key directional light + ambient fill
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.25);
    keyLight.position.set(6, 14, 10);
    keyLight.castShadow = true;
    const shadowSize = isMobile ? 1024 : 2048;
    keyLight.shadow.mapSize.set(shadowSize, shadowSize);
    keyLight.shadow.camera.left = -14;
    keyLight.shadow.camera.right = 14;
    keyLight.shadow.camera.top = 14;
    keyLight.shadow.camera.bottom = -14;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 52;
    keyLight.shadow.bias = -0.0004;
    keyLight.shadow.normalBias = 0.02;
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.28);
    scene.add(keyLight, ambientLight);

    // Bevelled rounded keycap geometry
    function createKeycapGeometry() {
      const w = 0.92;
      const h = 0.92;
      const r = 0.16;
      const s = new THREE.Shape();
      s.moveTo(-w / 2 + r, -h / 2);
      s.lineTo(w / 2 - r, -h / 2);
      s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
      s.lineTo(w / 2, h / 2 - r);
      s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
      s.lineTo(-w / 2 + r, h / 2);
      s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
      s.lineTo(-w / 2, -h / 2 + r);
      s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
      const g = new THREE.ExtrudeGeometry(s, {
        depth: 0.55,
        bevelEnabled: true,
        bevelThickness: 0.08,
        bevelSize: 0.07,
        bevelSegments: isMobile ? 3 : 5,
        curveSegments: isMobile ? 6 : 10,
      });
      g.rotateX(-Math.PI / 2);
      return g;
    }

    const capGeo = createKeycapGeometry();
    const matKey = new THREE.MeshPhysicalMaterial({
      color: 0x17171a,
      roughness: 0.5,
      metalness: 0,
      clearcoat: 0.35,
      clearcoatRoughness: 0.4,
    });
    const matAccent = new THREE.MeshPhysicalMaterial({
      color: 0xe8553a,
      roughness: 0.46,
      metalness: 0,
      clearcoat: 0.45,
      clearcoatRoughness: 0.32,
    });
    geometries.push(capGeo);
    materials.push(matKey, matAccent);

    // 75% mechanical keyboard (6 rows, 16 units wide)
    const kb = new THREE.Group();
    scene.add(kb);

    const rows: number[][] = [
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 1],
      [1.5, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.5, 1],
      [1.75, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.25, 1],
      [2.25, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.75, 1, 1],
      [1.25, 1.25, 1.25, 6.25, 1, 1, 1, 1, 1, 1],
    ];

    const U = 1.02;
    const W = 16 * U;

    interface KeyEntry {
      mesh: THREE.Mesh;
      home: THREE.Vector3;
      tilt: number;
      off: THREE.Vector3;
      rot: THREE.Vector3;
      delay: number;
    }
    const keys: KeyEntry[] = [];
    let seed = 1;

    rows.forEach((row, ri) => {
      const sum = row.reduce((a, b) => a + b, 0);
      let x = 0;
      row.forEach((w, ci) => {
        const isAccent = (ri === 0 && ci === 0) || (ri === 3 && ci === row.length - 2);
        const mesh = new THREE.Mesh(capGeo, isAccent ? matAccent : matKey);
        mesh.scale.set(w, 1, 1);
        mesh.castShadow = true;
        mesh.receiveShadow = true;

        const home = new THREE.Vector3(
          (x + w / 2) * U - (sum * U) / 2,
          0.75,
          (ri - 2.5) * U
        );
        const tilt = (ri - 2.5) * 0.025;
        const off = new THREE.Vector3(
          (seededRand(seed++) - 0.5) * 26,
          6 + seededRand(seed++) * 16,
          (seededRand(seed++) - 0.5) * 20
        );
        const rot = new THREE.Vector3(
          (seededRand(seed++) - 0.5) * 5,
          (seededRand(seed++) - 0.5) * 5,
          (seededRand(seed++) - 0.5) * 5
        );
        const delay = clamp((home.x / W + 0.5) * 0.7 + seededRand(seed++) * 0.3);

        kb.add(mesh);
        keys.push({ mesh, home, tilt, off, rot, delay });
        x += w;
      });
    });

    // Aluminum metallic case + black mounting plate + contact shadow plane
    const caseGeo = new THREE.BoxGeometry(W + 0.9, 0.7, 6 * U + 0.9);
    const caseMat = new THREE.MeshPhysicalMaterial({
      color: 0x0e0e10,
      metalness: 0.85,
      roughness: 0.3,
    });
    const body = new THREE.Mesh(caseGeo, caseMat);
    body.castShadow = true;
    body.receiveShadow = true;
    kb.add(body);

    const plateGeo = new THREE.BoxGeometry(W + 0.1, 0.2, 6 * U + 0.1);
    const plateMat = new THREE.MeshStandardMaterial({
      color: 0x050506,
      roughness: 0.8,
      metalness: 0.2,
    });
    const plate = new THREE.Mesh(plateGeo, plateMat);
    plate.position.y = 0.45;
    plate.receiveShadow = true;
    kb.add(plate);

    // Contact shadow plane beneath the keyboard
    const shadowPlaneGeo = new THREE.PlaneGeometry(42, 42);
    const shadowPlaneMat = new THREE.ShadowMaterial({ opacity: 0.26 });
    const shadowPlane = new THREE.Mesh(shadowPlaneGeo, shadowPlaneMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -4.2;
    shadowPlane.receiveShadow = true;
    scene.add(shadowPlane);

    geometries.push(caseGeo, plateGeo, shadowPlaneGeo);
    materials.push(caseMat, plateMat, shadowPlaneMat);

    // Hot-swappable exploded single switch (transparent housing, red stem, black base, metal pins)
    const swGroup = new THREE.Group();
    swGroup.position.set(-4.2, -0.4, 8.5);
    swGroup.visible = false;
    scene.add(swGroup);

    const swBaseGeo = new THREE.BoxGeometry(1.4, 0.6, 1.4);
    const swBaseMat = new THREE.MeshStandardMaterial({
      color: 0x101012,
      roughness: 0.65,
      metalness: 0.15,
    });
    const swBase = new THREE.Mesh(swBaseGeo, swBaseMat);
    swBase.castShadow = true;

    const swPinGeo = new THREE.CylinderGeometry(0.055, 0.055, 0.72, 12);
    const swPinMat = new THREE.MeshStandardMaterial({
      color: 0xd9c28a,
      metalness: 0.94,
      roughness: 0.18,
    });
    const swPinL = new THREE.Mesh(swPinGeo, swPinMat);
    swPinL.position.set(-0.32, -0.62, 0.18);
    const swPinR = new THREE.Mesh(swPinGeo, swPinMat);
    swPinR.position.set(0.32, -0.62, -0.18);

    const swStemGeo = new THREE.BoxGeometry(0.72, 0.68, 0.72);
    const swStemCrossHGeo = new THREE.BoxGeometry(0.56, 0.34, 0.14);
    const swStemCrossVGeo = new THREE.BoxGeometry(0.14, 0.34, 0.56);
    const swStemMat = new THREE.MeshPhysicalMaterial({
      color: 0xe8553a,
      roughness: 0.36,
      metalness: 0.05,
      clearcoat: 0.4,
    });
    const swStem = new THREE.Group();
    const swStemBody = new THREE.Mesh(swStemGeo, swStemMat);
    const swCrossH = new THREE.Mesh(swStemCrossHGeo, swStemMat);
    swCrossH.position.y = 0.48;
    const swCrossV = new THREE.Mesh(swStemCrossVGeo, swStemMat);
    swCrossV.position.y = 0.48;
    swStem.add(swStemBody, swCrossH, swCrossV);

    const swTopGeo = new THREE.BoxGeometry(1.44, 0.54, 1.44);
    const swTopMat = new THREE.MeshPhysicalMaterial({
      color: 0xf4f4f2,
      transparent: true,
      opacity: 0.34,
      roughness: 0.12,
      metalness: 0.05,
      transmission: 0.25,
    });
    const swTop = new THREE.Mesh(swTopGeo, swTopMat);

    swGroup.add(swBase, swPinL, swPinR, swStem, swTop);
    geometries.push(swBaseGeo, swPinGeo, swStemGeo, swStemCrossHGeo, swStemCrossVGeo, swTopGeo);
    materials.push(swBaseMat, swPinMat, swStemMat, swTopMat);

    // Panel refs
    const panelEls = PANEL_RANGES.map((r) => ({
      ...r,
      el: document.getElementById(r.id),
    }));

    let targetScroll = 0;
    let currentScroll = 0;
    let rafId = 0;
    let paused = false;

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      targetScroll = max > 0 ? clamp(window.scrollY / max) : 0;
    };

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };

    const onVisibility = () => {
      paused = document.hidden;
      if (!paused && rafId === 0) {
        rafId = requestAnimationFrame(render);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);

    onResize();
    onScroll();
    currentScroll = targetScroll;

    const render = () => {
      if (paused) {
        rafId = 0;
        return;
      }

      currentScroll += (targetScroll - currentScroll) * (reduceMotion ? 1 : 0.075);
      const p = currentScroll;
      const s = sampleStop(p);

      // Assemble scattered keycaps during first 40% of scroll
      const ap = clamp(p / 0.4);
      for (const k of keys) {
        const t = outCubic(clamp((ap - k.delay * 0.55) / 0.45));
        k.mesh.position.set(
          k.home.x + k.off.x * (1 - t),
          k.home.y + k.off.y * (1 - t),
          k.home.z + k.off.z * (1 - t)
        );
        k.mesh.rotation.set(
          k.tilt + k.rot.x * (1 - t),
          k.rot.y * (1 - t),
          k.rot.z * (1 - t)
        );
      }

      // Aluminum case & plate rise beneath keys
      const ct = outCubic(clamp(p / 0.32));
      body.position.y = -10 * (1 - ct);
      plate.position.y = 0.45 - 10 * (1 - ct);

      // Interpolate keyboard pose & camera distance
      kb.rotation.set(s.rx, s.ry, s.rz);
      kb.position.set(s.x, s.y, 0);
      camera.position.z = s.d;

      // Exploded single hot-swappable switch stage (around 0.62 -> 0.84)
      const swPresence = clamp((p - 0.6) / 0.05) * clamp((0.86 - p) / 0.05);
      if (swPresence > 0.01) {
        swGroup.visible = true;
        // Separates cleanly then rejoins across the stage
        const swSplit = Math.sin(clamp((p - 0.6) / 0.24) * Math.PI);
        const sScale = 0.85 + swPresence * 0.55;
        swGroup.scale.setScalar(sScale);
        swGroup.rotation.set(0.32, p * 4.2, -0.08);
        swGroup.position.set(
          isMobile ? 0 : 4.2,
          isMobile ? 1.8 : 0.4,
          10.5
        );
        swTop.position.y = 0.48 + swSplit * 1.45;
        swStem.position.y = 0.14 + swSplit * 0.58;
        swBase.position.y = -0.18 - swSplit * 0.55;
        swPinL.position.y = -0.75 - swSplit * 0.95;
        swPinR.position.y = -0.75 - swSplit * 0.95;
      } else {
        swGroup.visible = false;
      }

      // Reduce exposure slightly in the dark section for realistic highlights
      renderer.toneMappingExposure = 1.05 - s.dark * 0.35;

      // Smooth background grey <-> near-black gradient
      const colA = mixRgb(BG_LIGHT_A, BG_DARK_A, s.dark);
      const colB = mixRgb(BG_LIGHT_B, BG_DARK_B, s.dark);
      bgEl.style.background = `linear-gradient(160deg, rgb(${colA.join(",")}) 0%, rgb(${colB.join(",")}) 100%)`;

      // Panels fade & slide up 18px as they enter/leave
      for (const o of panelEls) {
        if (!o.el) continue;
        const f = clamp((p - o.a) / 0.04) * clamp((o.b - p) / 0.04);
        o.el.style.opacity = String(f);
        o.el.style.transform = `translateY(${(1 - f) * 18}px)`;
        o.el.style.pointerEvents = f > 0.35 ? "auto" : "none";
      }

      if (progRef.current) {
        progRef.current.style.width = `${p * 100}%`;
      }

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(render);
    };

    setReady(true);
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      envRT.dispose();
      pmrem.dispose();
      renderer.dispose();
    };
  }, []);

  const jumpTo = (fraction: number) => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo({ top: max * fraction, behavior: "smooth" });
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: ignore silently if clipboard blocked
    }
  };

  return (
    <div className="relative min-h-screen w-full">
      {/* Minimal Loader */}
      <div
        aria-hidden={ready}
        className={`fixed inset-0 z-50 flex items-center justify-center bg-[#4a4a4c] text-[11px] uppercase tracking-[0.22em] text-[#f4f4f2] transition-opacity duration-500 pointer-events-none ${
          ready ? "opacity-0" : "opacity-100"
        }`}
      >
        Loading Studio Scene…
      </div>

      {/* Dynamic diagonal grey <-> dark gradient background */}
      <div
        ref={bgRef}
        aria-hidden="true"
        className="fixed inset-0 z-0"
        style={{ background: "linear-gradient(160deg, #4a4a4c 0%, #a9a9ab 100%)" }}
      />

      {/* Full-viewport fixed 3D WebGL Canvas */}
      <canvas
        ref={canvasRef}
        aria-label="Scroll-animated 3D 75% mechanical keyboard with exploded hot-swappable switch"
        className="fixed inset-0 z-[1] h-full w-full block"
      />

      {webglUnavailable && (
        <div className="fixed inset-0 z-[1] flex items-center justify-center text-xs tracking-[0.14em] uppercase text-[#f4f4f2]/75">
          WebGL is unavailable on this device.
        </div>
      )}

      {/* Fixed Minimal Header */}
      <header className="fixed top-0 left-0 right-0 z-[5] flex items-start justify-between px-[4vw] py-7 text-[12px] tracking-[0.04em]">
        <button
          type="button"
          onClick={() => jumpTo(0)}
          className="text-left font-medium text-[16px] leading-[1.15] tracking-[0.02em] text-[#f4f4f2] cursor-pointer"
        >
          RASHIQ
          <br />
          / ASHFAQ
        </button>

        <nav aria-label="Primary navigation" className="kc-nav flex items-center gap-[34px]">
          <button
            type="button"
            onClick={() => jumpTo(0)}
            className="text-[#f4f4f2]/90 hover:text-[#e8553a] transition-colors cursor-pointer"
          >
            Home.
          </button>
          <button
            type="button"
            onClick={() => jumpTo(0.49)}
            className="text-[#f4f4f2]/90 hover:text-[#e8553a] transition-colors cursor-pointer"
          >
            Features.
          </button>
          <button
            type="button"
            onClick={() => jumpTo(0.92)}
            className="text-[#f4f4f2]/90 hover:text-[#e8553a] transition-colors cursor-pointer"
          >
            Overview.
          </button>
        </nav>

        <div className="flex items-center gap-5">
          <Link href="/resume-builder" className="kc-link">
            Build Resume
          </Link>
        </div>
      </header>

      {/* Scroll-driven Editorial Panels (alternating left/right) */}
      <main>
        <section className="kc-panel" id="p0" style={{ left: "4vw", top: "34vh" }}>
          <span className="kc-tag">001 / 008</span>
          <h2>
            Assembled by
            <br />
            your scroll.
          </h2>
          <p>
            Rashiq Ashfaq — Data Scientist &amp; AI/ML Engineer based in{" "}
            {SITE_CONFIG.location}. Every model, API, and layer falls into place as you scroll.
          </p>
        </section>

        <section className="kc-panel" id="p1" style={{ left: "4vw", top: "30vh" }}>
          <span className="kc-tag">002 / 008</span>
          <h2>Bringing data &amp; AI engineering together.</h2>
          <p>
            AI/ML Intern at AI IOT Geeks (Apr 2026 – Present) and formerly Data Science Intern at Techboxx (Oct 2025 – Apr 2026). B.Tech in Computer Science, University of Kashmir (2021–2026).
          </p>
        </section>

        <section className="kc-panel" id="p2" style={{ right: "4vw", top: "40vh" }}>
          <span className="kc-tag">003 / 008</span>
          <h2>
            Built for
            <br />
            real impact.
          </h2>
          <p>
            AI-Powered Voice Receptionist (FastAPI, MongoDB), Chart Generation &amp; Description APIs (LLMs, SQL, Apache Druid), Resume Screening NLP, Fake Review Classifier, Web Scraper &amp; Expense Tracker.
          </p>
        </section>

        <section className="kc-panel" id="p3" style={{ left: "4vw", top: "34vh" }}>
          <span className="kc-tag">004 / 008</span>
          <h2>Hot-swappable technical stack.</h2>
          <p>
            Python, Pandas, NumPy, Scikit-learn, Regression, Classification, Clustering, PCA, FastAPI, Streamlit, SQL, MongoDB, Docker, Power BI, Git &amp; GitHub Actions.
          </p>
        </section>

        <section className="kc-panel" id="p4" style={{ right: "5vw", top: "42vh" }}>
          <span className="kc-tag">005 / 008</span>
          <h2>Let&apos;s build something meaningful.</h2>
          <p>
            Open to Data Science, AI/ML Engineering, and software development roles.{" "}
            {SITE_CONFIG.email} · {SITE_CONFIG.phone}
          </p>
          <a
            className="kc-cta"
            href={SITE_CONFIG.resumePath}
            download="Rashiq_Ashfaq_Resume.pdf"
          >
            Download Resume
          </a>
          <div className="mt-4 flex flex-wrap gap-4">
            <a
              href={SITE_CONFIG.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="kc-link"
            >
              LinkedIn
            </a>
            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="kc-link"
            >
              GitHub
            </a>
            <a href={`mailto:${SITE_CONFIG.email}`} className="kc-link">
              Email
            </a>
            <Link href="/admin/resumes" className="kc-link">
              Admin
            </Link>
          </div>
        </section>
      </main>

      {/* Fixed Minimal Footer */}
      <footer className="fixed bottom-0 left-0 right-0 z-[5] flex items-end justify-between px-[4vw] py-7 text-[12px] tracking-[0.04em]">
        <button
          type="button"
          onClick={handleShare}
          className="text-[#f4f4f2]/90 hover:text-[#e8553a] transition-colors cursor-pointer"
        >
          {copied ? "Link copied" : "Share"}
        </button>

        <div className="flex items-center gap-2.5 text-[#f4f4f2]/90">
          <span>Scroll</span>
          <span className="relative h-[1px] w-[60px] bg-white/35 overflow-hidden">
            <i
              ref={progRef}
              className="absolute left-0 top-0 h-full w-0 bg-white block"
            />
          </span>
        </div>
      </footer>

      {/* 700vh Scroll Driver */}
      <div id="scroll" aria-hidden="true" className="h-[700vh] w-full" />
    </div>
  );
}
