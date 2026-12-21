"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import * as THREE from "three";
import { Menu, X } from "lucide-react";
import { DEFAULT_RESUME, exportResumeToPdf } from "@/lib/resume-export";

// === KEYCAP LEGENDS (added) ===
const ENABLE_LEGENDS = true;
const LEGEND_LINE_1 = "RASHIQ ASHFAQ";
const LEGEND_LINE_2 = "DATA SCIENTIST AIML ENGINEER";
// === END KEYCAP LEGENDS ===

interface CameraStop {
  p: number;
  rx: number;
  ry: number;
  rz: number;
  x: number;
  y: number;
  d: number;
  dark: number;
}

const SCROLL_STOPS: CameraStop[] = [
  { p: 0.0, rx: 0.95, ry: -0.55, rz: 0.25, x: 0.0, y: 0.0, d: 34, dark: 0 },
  { p: 0.14, rx: 0.92, ry: -0.45, rz: 0.22, x: 3.8, y: -1.1, d: 30, dark: 0 },
  { p: 0.28, rx: 1.08, ry: -0.18, rz: 0.06, x: 5.6, y: -0.9, d: 29, dark: 0 },
  { p: 0.43, rx: 1.22, ry: -0.08, rz: 0.02, x: -2.2, y: -0.6, d: 25, dark: 0.65 },
  { p: 0.56, rx: 0.18, ry: 0.88, rz: 0.0, x: 0.0, y: 0.0, d: 23.5, dark: 1 },
  { p: 0.72, rx: 0.38, ry: -0.78, rz: 0.14, x: 2.0, y: -0.2, d: 28.5, dark: 0.45 },
  { p: 0.86, rx: 0.46, ry: -0.35, rz: -0.45, x: -2.4, y: 0.2, d: 31, dark: 0.1 },
  { p: 1.0, rx: 0.55, ry: -0.2, rz: -0.92, x: -3.2, y: 0.0, d: 33.5, dark: 0 },
];

const PANEL_RANGES: Array<{ id: string; a: number; b: number }> = [
  { id: "p0", a: 0.0, b: 0.125 },
  { id: "p1", a: 0.125, b: 0.25 },
  { id: "p2", a: 0.25, b: 0.4 },
  { id: "p3", a: 0.4, b: 0.55 },
  { id: "p4", a: 0.55, b: 0.68 },
  { id: "p5", a: 0.68, b: 0.78 },
  { id: "p6", a: 0.78, b: 0.89 },
  { id: "p7", a: 0.89, b: 1.02 },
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
  const lerp = (k: keyof CameraStop) => a[k] + (b[k] - a[k]) * t;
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

export function KeychronPortfolioExperience() {
  const bgRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const progRef = useRef<HTMLElement | null>(null);
  const pctTextRef = useRef<HTMLSpanElement | null>(null);
  const [ready, setReady] = useState(false);
  const [copied, setCopied] = useState(false);
  const [expIdx, setExpIdx] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const data = DEFAULT_RESUME;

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

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    // Studio IBL softboxes via PMREMGenerator
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    const envShellGeo = new THREE.SphereGeometry(50, 32, 16);
    const envShellMat = new THREE.MeshBasicMaterial({
      color: 0x222226,
      side: THREE.BackSide,
    });
    envScene.add(new THREE.Mesh(envShellGeo, envShellMat));

    const addSoftbox = (
      w: number,
      h: number,
      x: number,
      y: number,
      z: number,
      intensity: number
    ) => {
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

    // Lighting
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
    scene.add(keyLight, new THREE.AmbientLight(0xffffff, 0.28));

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

    // 75% mechanical keyboard (6 rows, 16u wide)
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
      // === KEYCAP LEGENDS (added) ===
      legendMat?: THREE.MeshBasicMaterial;
      legendOrder?: number;
      // === END KEYCAP LEGENDS ===
    }
    const keys: KeyEntry[] = [];
    let seed = 1;

    // === KEYCAP LEGENDS (added) ===
    const legendTextures: THREE.CanvasTexture[] = [];
    const legendCache = new Map<string, THREE.CanvasTexture>();
    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
    const legendPlaneGeo = new THREE.PlaneGeometry(0.66, 0.66);
    if (ENABLE_LEGENDS) {
      geometries.push(legendPlaneGeo);
    }

    const getLegendTexture = (char: string, isPipeAccent: boolean) => {
      const cacheKey = `${char}_${isPipeAccent ? "accent" : "base"}`;
      const hit = legendCache.get(cacheKey);
      if (hit) return hit;

      const c = document.createElement("canvas");
      c.width = 512;
      c.height = 512;
      const ctx = c.getContext("2d");
      if (ctx) {
        ctx.clearRect(0, 0, 512, 512);
        ctx.font = "600 285px Manrope, Inter, system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        // Subtle 1px inner depth shadow for crisp legibility
        ctx.shadowColor = "rgba(0, 0, 0, 0.55)";
        ctx.shadowBlur = 4;
        ctx.shadowOffsetY = 2;
        ctx.fillStyle = isPipeAccent ? "#e8553a" : "#f4f4f2";
        ctx.fillText(char, 256, 268);
      }

      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = maxAnisotropy;
      tex.generateMipmaps = true;
      tex.minFilter = THREE.LinearMipmapLinearFilter;
      tex.needsUpdate = true;

      legendCache.set(cacheKey, tex);
      legendTextures.push(tex);
      return tex;
    };

    // Word-wrap helper so line 2 wraps cleanly across rows 3-4 (indices 2, 3, and 4 if needed)
    const wrapIntoRows = (text: string, rowWidths: number[]): string[] => {
      const words = text.trim().split(/\s+/);
      const out: string[] = [];
      let rowIdx = 0;
      let current = "";
      for (const word of words) {
        const cap = rowWidths[rowIdx] ?? 14;
        const candidate = current ? `${current} ${word}` : word;
        if (candidate.length <= cap) {
          current = candidate;
        } else {
          out.push(current);
          rowIdx++;
          if (rowIdx >= rowWidths.length) {
            console.warn(
              `[Keycap Legends] Text "${text}" exceeded available key row capacity.`
            );
            current = word.slice(0, cap);
            break;
          }
          current = word;
        }
      }
      if (current) out.push(current);
      return out;
    };

    interface LegendAssignment {
      char: string;
      line: number;
      order: number;
    }
    const legendMap = new Map<string, LegendAssignment>();
    if (ENABLE_LEGENDS) {
      let order = 0;
      // Line 1 centered on row index 1 (second row from back)
      const r1Len = rows[1].length;
      const line1Str = LEGEND_LINE_1.slice(0, r1Len);
      const start1 = Math.max(0, Math.floor((r1Len - line1Str.length) / 2));
      for (let i = 0; i < line1Str.length; i++) {
        const ch = line1Str[i];
        if (ch !== " ") {
          legendMap.set(`1-${start1 + i}`, { char: ch, line: 1, order: order++ });
        }
      }

      // Line 2 wrapped cleanly across rows 2, 3, (and 4 if needed)
      // Reserve the last 2 keys of row 3 (accent Enter-area key) so letters never collide
      const wrapped = wrapIntoRows(LEGEND_LINE_2, [
        rows[2].length,
        rows[3].length - 2,
        rows[4].length,
      ]);
      wrapped.forEach((lineStr, offset) => {
        const ri = 2 + offset;
        if (ri >= rows.length - 1) return; // keep bottom spacebar row blank
        const rLen = rows[ri].length;
        const startC = Math.max(0, Math.floor((rLen - lineStr.length) / 2));
        for (let i = 0; i < lineStr.length; i++) {
          const ch = lineStr[i];
          if (ch !== " ") {
            legendMap.set(`${ri}-${startC + i}`, {
              char: ch,
              line: 2,
              order: order++,
            });
          }
        }
      });
    }
    const totalLegendChars = Math.max(1, legendMap.size);
    // === END KEYCAP LEGENDS ===

    rows.forEach((row, ri) => {
      const sum = row.reduce((a, b) => a + b, 0);
      let x = 0;
      row.forEach((w, ci) => {
        const isAccent =
          (ri === 0 && ci === 0) || (ri === 3 && ci === row.length - 2);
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

        // === KEYCAP LEGENDS (added) ===
        let legendMat: THREE.MeshBasicMaterial | undefined;
        let legendOrder: number | undefined;
        let effectiveDelay = delay;
        const assigned = ENABLE_LEGENDS ? legendMap.get(`${ri}-${ci}`) : undefined;
        if (assigned) {
          const isPipe = assigned.char === "|";
          const tex = getLegendTexture(assigned.char, isPipe);
          legendMat = new THREE.MeshBasicMaterial({
            map: tex,
            transparent: true,
            opacity: reduceMotion ? 1 : 0.35,
            depthWrite: false,
            toneMapped: false,
          });
          materials.push(legendMat);
          const plane = new THREE.Mesh(legendPlaneGeo, legendMat);
          // Keycap ExtrudeGeometry depth (0.55) + bevelThickness (0.08) = top face at y = 0.63
          plane.position.set(0, 0.636, 0);
          plane.rotation.x = -Math.PI / 2;
          // Compensate for non-uniform keycap width scaling so letters never stretch
          plane.scale.set(1 / w, 1, 1);
          mesh.add(plane);

          legendOrder = assigned.order;
          // Reading-order stagger (Line 1 first, then Line 2)
          effectiveDelay = clamp(assigned.order / totalLegendChars) * 0.85;
        }
        // === END KEYCAP LEGENDS ===

        kb.add(mesh);
        keys.push({ mesh, home, tilt, off, rot, delay: effectiveDelay, legendMat, legendOrder });
        x += w;
      });
    });

    // Aluminum case + black plate + contact shadow plane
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
    });
    const plate = new THREE.Mesh(plateGeo, plateMat);
    plate.position.y = 0.45;
    plate.receiveShadow = true;
    kb.add(plate);

    const shadowGeo = new THREE.PlaneGeometry(42, 42);
    const shadowMat = new THREE.ShadowMaterial({ opacity: 0.25 });
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -4.2;
    shadowPlane.receiveShadow = true;
    scene.add(shadowPlane);

    geometries.push(caseGeo, plateGeo, shadowGeo);
    materials.push(caseMat, plateMat, shadowMat);

    // Hot-swappable exploded single switch
    const swGroup = new THREE.Group();
    swGroup.visible = false;
    scene.add(swGroup);

    const swBaseGeo = new THREE.BoxGeometry(1.4, 0.6, 1.4);
    const swBaseMat = new THREE.MeshStandardMaterial({
      color: 0x101012,
      roughness: 0.65,
      metalness: 0.15,
    });
    const swBase = new THREE.Mesh(swBaseGeo, swBaseMat);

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
    const swStemHGeo = new THREE.BoxGeometry(0.56, 0.34, 0.14);
    const swStemVGeo = new THREE.BoxGeometry(0.14, 0.34, 0.56);
    const swStemMat = new THREE.MeshPhysicalMaterial({
      color: 0xe8553a,
      roughness: 0.36,
      clearcoat: 0.4,
    });
    const swStem = new THREE.Group();
    const sBody = new THREE.Mesh(swStemGeo, swStemMat);
    const sH = new THREE.Mesh(swStemHGeo, swStemMat);
    sH.position.y = 0.48;
    const sV = new THREE.Mesh(swStemVGeo, swStemMat);
    sV.position.y = 0.48;
    swStem.add(sBody, sH, sV);

    const swTopGeo = new THREE.BoxGeometry(1.44, 0.54, 1.44);
    const swTopMat = new THREE.MeshPhysicalMaterial({
      color: 0xf4f4f2,
      transparent: true,
      opacity: 0.34,
      roughness: 0.12,
    });
    const swTop = new THREE.Mesh(swTopGeo, swTopMat);

    swGroup.add(swBase, swPinL, swPinR, swStem, swTop);
    geometries.push(swBaseGeo, swPinGeo, swStemGeo, swStemHGeo, swStemVGeo, swTopGeo);
    materials.push(swBaseMat, swPinMat, swStemMat, swTopMat);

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

    let kbScale = 1;
    let camDistScale = 1;

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const aspect = w / Math.max(h, 1);
      renderer.setSize(w, h, false);
      camera.aspect = aspect;
      camera.updateProjectionMatrix();

      // Adaptive framing across phones, tablets, laptops, desktops & ultrawides
      if (w < 400) {
        kbScale = 0.48;
        camDistScale = 1.18;
      } else if (w < 560) {
        kbScale = 0.56;
        camDistScale = 1.12;
      } else if (w < 700) {
        kbScale = 0.64;
        camDistScale = 1.06;
      } else if (w < 1024) {
        kbScale = 0.78;
        camDistScale = 1.04;
      } else if (w > 1800) {
        kbScale = 1.08;
        camDistScale = 0.96;
      } else {
        kbScale = 1;
        camDistScale = 1;
      }
      kb.scale.setScalar(kbScale);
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

    // Always start at the very top on page refresh
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);

    onResize();
    targetScroll = 0;
    currentScroll = 0;

    const render = () => {
      if (paused) {
        rafId = 0;
        return;
      }

      currentScroll += (targetScroll - currentScroll) * (reduceMotion ? 1 : 0.075);
      const p = currentScroll;
      const s = sampleStop(p);

      // Assemble scattered keycaps by ~40% scroll
      const ap = clamp(p / 0.4);
      for (const k of keys) {
        const rawT = clamp((ap - k.delay * 0.55) / 0.45);
        const t = outCubic(rawT);

        // === KEYCAP LEGENDS (added) ===
        let pressDip = 0;
        if (ENABLE_LEGENDS && k.legendMat !== undefined) {
          // Scroll-driven opacity 0.35 (flying) -> 1.0 (landed)
          const landed = clamp((rawT - 0.72) / 0.28);
          k.legendMat.opacity = reduceMotion ? 1 : 0.35 + landed * 0.65;
          // Short scroll-driven key press micro-dip after landing (reversible)
          if (!reduceMotion && rawT >= 0.98) {
            const orderOffset = (k.legendOrder ?? 0) * 0.0022;
            const pressPhase = clamp((p - 0.36 - orderOffset) / 0.025);
            pressDip = Math.sin(pressPhase * Math.PI) * 0.08;
          }
        }
        // === END KEYCAP LEGENDS ===

        k.mesh.position.set(
          k.home.x + k.off.x * (1 - t),
          k.home.y + k.off.y * (1 - t) - pressDip,
          k.home.z + k.off.z * (1 - t)
        );
        k.mesh.rotation.set(
          k.tilt + k.rot.x * (1 - t),
          k.rot.y * (1 - t),
          k.rot.z * (1 - t)
        );
      }

      const ct = outCubic(clamp(p / 0.32));
      body.position.y = -10 * (1 - ct);
      plate.position.y = 0.45 - 10 * (1 - ct);

      kb.rotation.set(s.rx, s.ry, s.rz);
      const isCompact = window.innerWidth < 700;
      kb.position.set(
        isCompact ? s.x * 0.22 : s.x,
        isCompact ? 1.9 + s.y * 0.25 : s.y,
        0
      );
      camera.position.z = s.d * camDistScale;

      // Exploded single switch during Skills stage (0.55 -> 0.72)
      const swPresence = clamp((p - 0.53) / 0.04) * clamp((0.74 - p) / 0.04);
      if (swPresence > 0.01) {
        swGroup.visible = true;
        const swSplit = Math.sin(clamp((p - 0.53) / 0.21) * Math.PI);
        const swResponsive = window.innerWidth < 560 ? 0.68 : window.innerWidth < 700 ? 0.8 : 1;
        swGroup.scale.setScalar((0.85 + swPresence * 0.5) * swResponsive);
        swGroup.rotation.set(0.32, p * 4.5, -0.08);
        swGroup.position.set(
          isCompact ? 0 : 4.4,
          isCompact ? 2.4 : 0.3,
          10.5
        );
        swTop.position.y = 0.48 + swSplit * 1.4;
        swStem.position.y = 0.14 + swSplit * 0.56;
        swBase.position.y = -0.18 - swSplit * 0.52;
        swPinL.position.y = -0.75 - swSplit * 0.9;
        swPinR.position.y = -0.75 - swSplit * 0.9;
      } else {
        swGroup.visible = false;
      }

      renderer.toneMappingExposure = 1.05 - s.dark * 0.35;

      const colA = mixRgb(BG_LIGHT_A, BG_DARK_A, s.dark);
      const colB = mixRgb(BG_LIGHT_B, BG_DARK_B, s.dark);
      bgEl.style.background = `linear-gradient(160deg, rgb(${colA.join(",")}) 0%, rgb(${colB.join(",")}) 100%)`;

      for (const o of panelEls) {
        if (!o.el) continue;
        const f = clamp((p - o.a) / 0.028) * clamp((o.b - p) / 0.028);
        o.el.style.opacity = String(f);
        o.el.style.transform = `translateY(${(1 - f) * 18}px)`;
        const active = f > 0.2;
        o.el.style.pointerEvents = active ? "auto" : "none";
        o.el.style.zIndex = active ? "6" : "3";
      }

      if (progRef.current) {
        progRef.current.style.height = `${p * 100}%`;
      }
      if (pctTextRef.current) {
        pctTextRef.current.textContent = `${Math.round(p * 100)}%`;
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
      // === KEYCAP LEGENDS (added) ===
      legendTextures.forEach((t) => t.dispose());
      // === END KEYCAP LEGENDS ===
      envRT.dispose();
      pmrem.dispose();
      renderer.dispose();
    };
  }, []);

  const jumpTo = (fraction: number) => {
    setMobileMenuOpen(false);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo({ top: max * fraction, behavior: "smooth" });
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore if clipboard unavailable
    }
  };

  const activeExp = data.experience[expIdx] ?? data.experience[0];

  return (
    <div className="relative min-h-screen w-full">
      {/* Minimal Loader */}
      <div
        aria-hidden={ready}
        className={`fixed inset-0 z-50 flex items-center justify-center bg-[#4a4a4c] text-[11px] uppercase tracking-[0.22em] text-[#f4f4f2] transition-opacity duration-500 pointer-events-none ${
          ready ? "opacity-0" : "opacity-100"
        }`}
      >
        Loading Studio…
      </div>

      {/* Dynamic Background */}
      <div
        ref={bgRef}
        aria-hidden="true"
        className="fixed inset-0 z-0"
        style={{ background: "linear-gradient(160deg, #4a4a4c 0%, #a9a9ab 100%)" }}
      />

      {/* Fixed Full-Viewport 3D Canvas */}
      <canvas
        ref={canvasRef}
        aria-label="Scroll-assembled 3D 75% mechanical keyboard"
        className="fixed inset-0 z-[1] h-[100dvh] w-full block touch-pan-y"
      />

      {webglUnavailable && (
        <div className="fixed inset-0 z-[1] flex items-center justify-center text-xs uppercase tracking-[0.14em] text-[#f4f4f2]/80">
          WebGL is unavailable on this browser.
        </div>
      )}

      {/* Fixed Header: logo left; nav + mobile menu right */}
      <header
        className="fixed top-0 left-0 right-0 z-[10] flex items-start justify-between px-[4vw] py-5 sm:py-6 text-[12px] tracking-[0.04em]"
        style={{ paddingTop: "max(20px, env(safe-area-inset-top))" }}
      >
        <button
          type="button"
          onClick={() => jumpTo(0)}
          className="text-left leading-[1.2] text-[#f4f4f2] cursor-pointer"
        >
          <span className="block font-medium text-[14px] sm:text-[15px] tracking-[0.02em]">
            Rashiq Ashfaq
          </span>
          <span className="block text-[9.5px] sm:text-[10px] font-light tracking-[0.08em] text-[#f4f4f2]/75">
            Data Scientist | AI ML Engineer
          </span>
        </button>

        <div className="flex items-center gap-3 sm:gap-5">
          <nav aria-label="Primary navigation" className="kc-nav flex items-center gap-4 lg:gap-6">
            <button type="button" onClick={() => jumpTo(0)} className="text-[#f4f4f2]/90 hover:text-[#e8553a] cursor-pointer">
              Home.
            </button>
            <button type="button" onClick={() => jumpTo(0.18)} className="text-[#f4f4f2]/90 hover:text-[#e8553a] cursor-pointer">
              About.
            </button>
            <button type="button" onClick={() => jumpTo(0.32)} className="text-[#f4f4f2]/90 hover:text-[#e8553a] cursor-pointer">
              Experience.
            </button>
            <button type="button" onClick={() => jumpTo(0.47)} className="text-[#f4f4f2]/90 hover:text-[#e8553a] cursor-pointer">
              Projects.
            </button>
            <button type="button" onClick={() => jumpTo(0.61)} className="text-[#f4f4f2]/90 hover:text-[#e8553a] cursor-pointer">
              Skills.
            </button>
            <button type="button" onClick={() => jumpTo(0.84)} className="text-[#f4f4f2]/90 hover:text-[#e8553a] cursor-pointer">
              Contact.
            </button>
          </nav>

          <Link
            href="/resume-builder"
            className="hidden sm:inline-block bg-[#e8553a] px-3.5 py-2 text-[11px] font-medium tracking-[0.06em] text-white hover:opacity-90 transition-opacity"
          >
            Build Resume
          </Link>

          {/* Compact Mobile Menu Toggle (<= 700px) */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            className="sm:hidden inline-flex h-9 w-9 items-center justify-center border border-white/25 bg-black/35 backdrop-blur-md text-white cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="sm:hidden fixed top-[68px] left-4 right-4 z-[12] border border-white/15 bg-[#0e0e10]/95 backdrop-blur-xl p-4 shadow-2xl">
          <div className="flex flex-col gap-2 text-[13px]">
            {[
              { label: "Home.", frac: 0 },
              { label: "About.", frac: 0.18 },
              { label: "Experience.", frac: 0.32 },
              { label: "Projects.", frac: 0.47 },
              { label: "Skills.", frac: 0.61 },
              { label: "Education.", frac: 0.73 },
              { label: "Contact.", frac: 0.84 },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => jumpTo(item.frac)}
                className="text-left py-2 border-b border-white/10 text-[#f4f4f2] hover:text-[#e8553a] cursor-pointer"
              >
                {item.label}
              </button>
            ))}
            <Link
              href="/resume-builder"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 bg-[#e8553a] px-4 py-2.5 text-center text-[12px] font-medium text-white"
            >
              Build Resume
            </Link>
          </div>
        </div>
      )}

      {/* 8 Alternating Scroll Stages */}
      <main>
        {/* === KEYCAP LEGENDS (added) === */}
        <span
          className="sr-only"
          aria-label="Rashiq Ashfaq, Data Scientist | AI ML Engineer"
        >
          Rashiq Ashfaq, Data Scientist | AI ML Engineer
        </span>
        {/* === END KEYCAP LEGENDS === */}
        {/* 001 Hero */}
        <section className="kc-panel" id="p0" style={{ left: "4vw", top: "34vh" }}>
          <span className="kc-tag">001 / 008</span>
          <h2>{data.name}</h2>
          <p>{data.title}</p>
          <p className="text-[11px] uppercase tracking-[0.14em] opacity-70">
            Scroll to assemble
          </p>
        </section>

        {/* 002 About */}
        <section className="kc-panel" id="p1" style={{ right: "4vw", top: "30vh", maxWidth: "390px" }}>
          <span className="kc-tag">002 / 008</span>
          <h2>About Me.</h2>
          <p>{data.about}</p>
        </section>

        {/* 003 Experience (4 roles interactive switcher) */}
        <section className="kc-panel" id="p2" style={{ left: "4vw", top: "20vh", maxWidth: "430px" }}>
          <span className="kc-tag">003 / 008</span>
          <h2>Experience.</h2>
          <div className="mt-3 flex flex-wrap gap-1.5 relative z-10">
            {data.experience.map((e, idx) => {
              const shortLabel =
                e.company.toLowerCase().includes("cetpa")
                  ? e.role.toLowerCase().includes("web")
                    ? "CETPA · Web (2025)"
                    : "CETPA · Python (2024)"
                  : e.company.split(",")[0];
              return (
                <button
                  key={`${e.company}-${e.period}`}
                  type="button"
                  onClick={() => setExpIdx(idx)}
                  aria-pressed={idx === expIdx}
                  className={`px-2.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.08em] border cursor-pointer transition-colors ${
                    idx === expIdx
                      ? "border-[#e8553a] bg-[#e8553a] text-white"
                      : "border-white/30 bg-black/35 text-white/85 hover:border-white hover:bg-black/55"
                  }`}
                >
                  {shortLabel}
                </button>
              );
            })}
          </div>
          <div className="mt-3 border border-white/15 bg-[#0e0e10]/82 backdrop-blur-md p-4 text-[12px] leading-relaxed text-[#f4f4f2]/95 shadow-xl">
            <p className="font-medium text-white !mt-0 text-[13px]">
              {activeExp.role} — {activeExp.company}
            </p>
            <span className="block text-[11px] text-[#e8553a] mt-0.5 font-medium">
              {activeExp.period}
            </span>
            <ul className="mt-2.5 space-y-1.5 text-[11.5px] font-light text-white/88 list-disc list-inside">
              {activeExp.bullets.map((b, bi) => (
                <li key={bi} className="leading-snug">{b}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* 004 Projects (6 cards stacked) */}
        <section className="kc-panel" id="p3" style={{ right: "4vw", top: "18vh", maxWidth: "440px" }}>
          <span className="kc-tag">004 / 008</span>
          <h2>Projects.</h2>
          <div className="mt-3 grid grid-cols-1 gap-2 max-h-[46vh] overflow-y-auto pr-1 pointer-events-auto">
            {data.projects.map((proj) => (
              <div
                key={proj.title}
                className="border border-white/15 bg-black/35 backdrop-blur-sm p-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-[11.5px] font-medium text-white leading-snug">
                    {proj.title}
                  </h3>
                </div>
                <p className="!mt-1 !text-[11px] leading-snug opacity-80">
                  {proj.description}
                </p>
                <div className="mt-1.5 flex flex-wrap gap-1">
                  {proj.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[9.5px] uppercase tracking-[0.06em] border border-white/20 px-1.5 py-0.5 text-white/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 005 Skills (grouped chips) */}
        <section className="kc-panel" id="p4" style={{ left: "4vw", top: "22vh", maxWidth: "420px" }}>
          <span className="kc-tag">005 / 008</span>
          <h2>Skills.</h2>
          <div className="mt-3 space-y-2.5 max-h-[44vh] overflow-y-auto pr-1 pointer-events-auto">
            {data.skills.map((grp) => (
              <div key={grp.group}>
                <span className="block text-[10px] uppercase tracking-[0.12em] text-white/65 mb-1">
                  {grp.group}
                </span>
                <div className="flex flex-wrap gap-1">
                  {grp.items.map((item) => (
                    <span
                      key={item}
                      className="text-[10.5px] border border-white/20 bg-black/25 px-2 py-0.5 text-white/90"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 006 Education */}
        <section className="kc-panel" id="p5" style={{ right: "4vw", top: "36vh", maxWidth: "360px" }}>
          <span className="kc-tag">006 / 008</span>
          <h2>Education.</h2>
          <p className="!text-[15px] !font-medium !opacity-100">
            {data.education.degree}
          </p>
          <p>
            {data.education.institution}
            <br />
            {data.education.period}
          </p>
        </section>

        {/* 007 Contact */}
        <section className="kc-panel" id="p6" style={{ left: "4vw", top: "32vh", maxWidth: "380px" }}>
          <span className="kc-tag">007 / 008</span>
          <h2>Contact.</h2>
          <div className="mt-3 flex flex-col gap-2 items-start pointer-events-auto">
            <a href={`mailto:${data.email}`} className="kc-link">
              {data.email}
            </a>
            <a href={`tel:${data.phone}`} className="kc-link">
              {data.phone}
            </a>
            <div className="flex flex-wrap gap-4 pt-1">
              <a
                href={data.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="kc-link"
              >
                LinkedIn
              </a>
              <a
                href={data.github}
                target="_blank"
                rel="noopener noreferrer"
                className="kc-link"
              >
                GitHub
              </a>
            </div>
          </div>
          <Link href="/resume-builder" className="kc-cta">
            Build My Resume
          </Link>
        </section>

        {/* 008 Final CTA */}
        <section className="kc-panel" id="p7" style={{ right: "5vw", top: "38vh", maxWidth: "360px" }}>
          <span className="kc-tag">008 / 008</span>
          <h2>Let&apos;s build something meaningful.</h2>
          <p>
            Download my resume instantly as a text-selectable PDF, or customize your own with the Resume Builder.
          </p>
          <div className="flex flex-wrap gap-3 items-center pointer-events-auto">
            <button
              type="button"
              onClick={() => exportResumeToPdf(data, { template: "classic" })}
              className="kc-cta cursor-pointer border-0"
            >
              Download Resume
            </button>
            <Link href="/resume-builder" className="kc-link mt-5">
              Build Resume
            </Link>
            <Link href="/admin/resumes" className="kc-link mt-5 opacity-60">
              Admin
            </Link>
          </div>
        </section>
      </main>

      {/* Fixed Right-Edge Vertical Scroll Indicator */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed right-2 sm:right-5 top-1/2 -translate-y-1/2 z-[6] flex flex-col items-center gap-2 sm:gap-2.5 rounded-full border border-white/15 bg-black/30 backdrop-blur-md px-1.5 sm:px-2 py-2.5 sm:py-3 shadow-lg"
      >
        <span className="text-[8px] sm:text-[9px] font-medium uppercase tracking-[0.18em] text-[#f4f4f2]/85 [writing-mode:vertical-rl]">
          Scroll
        </span>
        <span className="relative h-[78px] sm:h-[112px] w-[3px] rounded-full bg-white/25 overflow-hidden block">
          <i
            ref={progRef}
            className="absolute left-0 top-0 w-full h-0 rounded-full bg-[#e8553a] block"
          />
        </span>
        <span
          ref={pctTextRef}
          className="text-[9px] sm:text-[10px] font-medium tabular-nums text-[#f4f4f2]"
        >
          0%
        </span>
      </div>

      {/* Fixed Footer */}
      <footer
        className="fixed bottom-0 left-0 right-0 z-[5] flex items-end justify-between px-[4vw] py-4 sm:py-6 text-[12px] tracking-[0.04em] pointer-events-none"
        style={{ paddingBottom: "max(16px, env(safe-area-inset-bottom))" }}
      >
        <button
          type="button"
          onClick={handleShare}
          className="pointer-events-auto text-[#f4f4f2]/90 hover:text-[#e8553a] transition-colors cursor-pointer"
        >
          {copied ? "Link copied" : "Share"}
        </button>
      </footer>

      {/* 700vh Scroll Driver */}
      <div id="scroll" aria-hidden="true" className="h-[700vh] w-full" />
    </div>
  );
}
