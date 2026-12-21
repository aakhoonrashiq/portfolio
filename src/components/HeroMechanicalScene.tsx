"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { RotateCcw } from "lucide-react";

type SceneStage = "exploded" | "assembled" | "closeup" | "dark";

const STAGE_LIST: { id: SceneStage; num: string; label: string }[] = [
  { id: "exploded", num: "01", label: "Exploded" },
  { id: "assembled", num: "02", label: "Assembled" },
  { id: "closeup", num: "03", label: "Close-Up" },
  { id: "dark", num: "04", label: "Dark Stage" },
];

interface ExplodablePart {
  mesh: THREE.Object3D;
  restPos: THREE.Vector3;
  restRot: THREE.Euler;
  explodedPos: THREE.Vector3;
  explodedRot: THREE.Euler;
  delay: number;
}

/**
 * Procedural 3D Modular AI Compute Deck — real PBR metallic geometry with
 * a coordinated GSAP timeline:
 *   A. Initial exploded composition
 *   B. Staggered physical component assembly
 *   C. Main object reveal
 *   D. Cinematic camera close-up
 *   E. Dark crimson-lit cinematic stage
 *   F. Smooth return to resting presentation
 */
export function HeroMechanicalScene() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglError, setWebglError] = useState(false);
  const [stage, setStage] = useState<SceneStage>("exploded");
  const goToStageRef = useRef<(target: SceneStage) => void>(() => {});
  const replayRef = useRef<() => void>(() => {});

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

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

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const width = container.clientWidth || 480;
    const height = container.clientHeight || 440;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 100);
    camera.position.set(0.4, 3.6, 8.6);

    // Lights (animated smoothly between normal and dark cinematic stage)
    const ambient = new THREE.AmbientLight(0xf2f0ec, 0.52);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xf2f0ec, 2.5);
    keyLight.position.set(5.2, 6.5, 4.5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xd4d4d4, 1.45);
    rimLight.position.set(-5, 3, -4);
    scene.add(rimLight);

    const crimsonSpot = new THREE.PointLight(0xc83e37, 2.6, 11);
    crimsonSpot.position.set(2.2, 1.8, 2.4);
    scene.add(crimsonSpot);

    // Physically based industrial materials
    const chassisMat = new THREE.MeshStandardMaterial({
      color: 0x161616,
      metalness: 0.84,
      roughness: 0.28,
    });

    const frameMat = new THREE.MeshStandardMaterial({
      color: 0x2c2c2c,
      metalness: 0.82,
      roughness: 0.26,
    });

    const satinMat = new THREE.MeshStandardMaterial({
      color: 0xb0b0b0,
      metalness: 0.92,
      roughness: 0.22,
    });

    const keycapDarkMat = new THREE.MeshStandardMaterial({
      color: 0x222222,
      metalness: 0.62,
      roughness: 0.34,
    });

    const keycapLightMat = new THREE.MeshStandardMaterial({
      color: 0x3b3b3b,
      metalness: 0.58,
      roughness: 0.36,
    });

    const crimsonMat = new THREE.MeshStandardMaterial({
      color: 0xc83e37,
      metalness: 0.6,
      roughness: 0.24,
      emissive: 0x450d0a,
      emissiveIntensity: 0.5,
    });

    const assembly = new THREE.Group();
    assembly.rotation.set(0.28, -0.45, 0.04);
    scene.add(assembly);

    const parts: ExplodablePart[] = [];

    const registerPart = (
      mesh: THREE.Object3D,
      restPos: [number, number, number],
      explodedPos: [number, number, number],
      explodedRot: [number, number, number],
      delay: number
    ) => {
      const restP = new THREE.Vector3(...restPos);
      const expP = new THREE.Vector3(...explodedPos);
      const restR = new THREE.Euler(0, 0, 0);
      const expR = new THREE.Euler(...explodedRot);
      mesh.position.copy(prefersReduced ? restP : expP);
      mesh.rotation.copy(prefersReduced ? restR : expR);
      assembly.add(mesh);
      parts.push({ mesh, restPos: restP, restRot: restR, explodedPos: expP, explodedRot: expR, delay });
    };

    // 1. Base chassis plate
    const basePlate = new THREE.Mesh(
      new THREE.BoxGeometry(3.55, 0.22, 3.15),
      chassisMat
    );
    registerPart(basePlate, [0, -0.42, 0], [0, -1.55, 0], [0.05, 0.08, -0.04], 0.0);

    // 2. Internal satin-metal structural mid-plate
    const midPlate = new THREE.Mesh(
      new THREE.BoxGeometry(3.25, 0.08, 2.85),
      satinMat
    );
    registerPart(midPlate, [0, -0.22, 0], [0, -0.85, 0.2], [-0.04, -0.06, 0.03], 0.08);

    // 3. Outer machined bezel bars (4 independent rails)
    const railTop = new THREE.Mesh(new THREE.BoxGeometry(3.62, 0.28, 0.22), frameMat);
    registerPart(railTop, [0, -0.04, -1.5], [0, 0.65, -2.55], [-0.14, 0, 0.06], 0.14);

    const railBottom = new THREE.Mesh(new THREE.BoxGeometry(3.62, 0.28, 0.22), frameMat);
    registerPart(railBottom, [0, -0.04, 1.5], [0, 0.4, 2.55], [0.16, 0, -0.05], 0.16);

    const railLeft = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.28, 2.82), frameMat);
    registerPart(railLeft, [-1.7, -0.04, 0], [-2.7, 0.52, 0], [0, 0.1, 0.18], 0.18);

    const railRight = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.28, 2.82), frameMat);
    registerPart(railRight, [1.7, -0.04, 0], [2.7, 0.52, 0], [0, -0.1, -0.18], 0.2);

    // 4. 4x4 Modular Compute Nodes / Sculpted Keycaps
    const cols = 4;
    const rows = 4;
    const spacingX = 0.72;
    const spacingZ = 0.64;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const isCrimson = r === 1 && c === 2;
        const isLight = (r + c) % 3 === 0;
        const geo = new THREE.BoxGeometry(0.58, isCrimson ? 0.34 : 0.24, 0.52);
        const mat = isCrimson
          ? crimsonMat
          : isLight
          ? keycapLightMat
          : keycapDarkMat;
        const cap = new THREE.Mesh(geo, mat);

        const rx = (c - (cols - 1) / 2) * spacingX;
        const rz = (r - (rows - 1) / 2) * spacingZ;
        const ry = isCrimson ? 0.06 : 0.0;

        // Deterministic radial explosion vector
        const dx = rx * 1.15;
        const dz = rz * 1.25;
        const dy = 0.95 + ((r * 3 + c * 5) % 4) * 0.26;
        const delay = 0.24 + (r * cols + c) * 0.025;

        registerPart(
          cap,
          [rx, ry, rz],
          [rx + dx * 0.55, ry + dy, rz + dz * 0.55],
          [
            ((r % 2 === 0 ? 1 : -1) * 0.18),
            ((c % 2 === 0 ? -1 : 1) * 0.22),
            ((r + c) % 2 === 0 ? 0.14 : -0.14),
          ],
          delay
        );
      }
    }

    // 5. Restrained crimson rotary encoder dial on top-right corner
    const dial = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.24, 0.28, 32),
      crimsonMat
    );
    registerPart(dial, [1.26, 0.08, -1.04], [2.15, 1.8, -1.75], [0.22, 0.1, -0.2], 0.55);

    // Master GSAP timeline controller
    let activeTl: gsap.core.Timeline | null = null;

    const killActive = () => {
      if (activeTl) {
        activeTl.kill();
        activeTl = null;
      }
    };

    const animateToStage = (target: SceneStage) => {
      killActive();
      setStage(target);

      const tl = gsap.timeline({ defaults: { ease: "power3.inOut" } });
      activeTl = tl;

      const explode = target === "exploded";

      parts.forEach((p) => {
        const destPos = explode ? p.explodedPos : p.restPos;
        const destRot = explode ? p.explodedRot : p.restRot;
        tl.to(
          p.mesh.position,
          { x: destPos.x, y: destPos.y, z: destPos.z, duration: 0.95 },
          p.delay * 0.65
        );
        tl.to(
          p.mesh.rotation,
          { x: destRot.x, y: destRot.y, z: destRot.z, duration: 0.95 },
          p.delay * 0.65
        );
      });

      if (target === "exploded") {
        tl.to(camera.position, { x: 0.4, y: 3.6, z: 8.8, duration: 1.1 }, 0);
        tl.to(assembly.rotation, { x: 0.28, y: -0.45, z: 0.04, duration: 1.1 }, 0);
        tl.to(ambient, { intensity: 0.52, duration: 0.9 }, 0);
        tl.to(keyLight, { intensity: 2.5, duration: 0.9 }, 0);
        tl.to(crimsonSpot, { intensity: 2.6, duration: 0.9 }, 0);
      } else if (target === "assembled") {
        tl.to(camera.position, { x: 0.2, y: 3.0, z: 6.9, duration: 1.15 }, 0.1);
        tl.to(assembly.rotation, { x: 0.34, y: -0.52, z: 0.02, duration: 1.15 }, 0.1);
        tl.to(ambient, { intensity: 0.55, duration: 0.9 }, 0);
        tl.to(keyLight, { intensity: 2.6, duration: 0.9 }, 0);
        tl.to(crimsonSpot, { intensity: 2.8, duration: 0.9 }, 0);
      } else if (target === "closeup") {
        tl.to(camera.position, { x: 0.95, y: 1.65, z: 3.85, duration: 1.2 }, 0);
        tl.to(assembly.rotation, { x: 0.22, y: -0.32, z: -0.02, duration: 1.2 }, 0);
        tl.to(ambient, { intensity: 0.48, duration: 0.9 }, 0);
        tl.to(keyLight, { intensity: 2.75, duration: 0.9 }, 0);
        tl.to(crimsonSpot, { intensity: 3.8, duration: 0.9 }, 0);
      } else if (target === "dark") {
        tl.to(camera.position, { x: -0.4, y: 2.15, z: 5.2, duration: 1.2 }, 0);
        tl.to(assembly.rotation, { x: 0.4, y: 0.38, z: 0.04, duration: 1.2 }, 0);
        tl.to(ambient, { intensity: 0.14, duration: 0.9 }, 0);
        tl.to(keyLight, { intensity: 0.9, duration: 0.9 }, 0);
        tl.to(crimsonSpot, { intensity: 6.2, duration: 0.9 }, 0);
      }
    };

    goToStageRef.current = animateToStage;

    // Automatic opening choreography: Exploded -> Assemble -> Reveal
    let introTimer: number | null = null;
    const startAutoSequence = () => {
      killActive();
      if (prefersReduced) {
        animateToStage("assembled");
        return;
      }
      setStage("exploded");
      parts.forEach((p) => {
        p.mesh.position.copy(p.explodedPos);
        p.mesh.rotation.copy(p.explodedRot);
      });
      camera.position.set(0.4, 3.6, 8.8);
      introTimer = window.setTimeout(() => {
        animateToStage("assembled");
      }, 950);
    };

    replayRef.current = startAutoSequence;
    startAutoSequence();

    // Subtle bounded mouse parallax
    const pointer = { x: 0, y: 0 };
    const smoothPointer = { x: 0, y: 0 };
    const onMouseMove = (e: MouseEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("mousemove", onMouseMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 480;
      const h = container.clientHeight || 440;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    // Single controlled render loop
    let rafId = 0;
    const clock = new THREE.Clock();
    const render = () => {
      const t = clock.getElapsedTime();
      smoothPointer.x += (pointer.x - smoothPointer.x) * 0.04;
      smoothPointer.y += (pointer.y - smoothPointer.y) * 0.04;

      if (!prefersReduced) {
        assembly.position.y = Math.sin(t * 0.72) * 0.08;
        camera.lookAt(smoothPointer.x * 0.25, -smoothPointer.y * 0.14 - 0.1, 0);
      } else {
        camera.lookAt(0, -0.1, 0);
      }

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(render);
    };
    render();

    return () => {
      if (introTimer !== null) window.clearTimeout(introTimer);
      killActive();
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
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
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglError) {
    return (
      <div className="flex h-full min-h-[300px] items-center justify-center">
        <svg viewBox="0 0 360 320" className="h-64 w-72">
          <rect x="70" y="90" width="220" height="140" rx="8" fill="#161616" stroke="#A5A5A5" strokeWidth="1.2" />
          <rect x="190" y="130" width="38" height="32" rx="4" fill="#C83E37" />
        </svg>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <div
        ref={mountRef}
        aria-label="Interactive 3D modular compute deck demonstrating exploded-to-assembled animation"
        className="h-full w-full min-h-[320px] sm:min-h-[390px] lg:min-h-[450px] cursor-grab active:cursor-grabbing"
      />

      {/* Interactive Sequence Stage Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#F2F0EC]/10 pt-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {STAGE_LIST.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => goToStageRef.current(s.id)}
              className={`px-2 py-1 text-[10px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                stage === s.id
                  ? "border-[#C83E37] bg-[#C83E37]/15 text-[#F2F0EC]"
                  : "border-[#F2F0EC]/10 text-[#777777] hover:text-[#F2F0EC]"
              }`}
            >
              {s.num} {s.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => replayRef.current()}
          title="Replay exploded-to-assembled sequence"
          className="inline-flex items-center gap-1.5 text-[10px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.16em] text-[#A5A5A5] hover:text-[#F2F0EC] cursor-pointer"
        >
          <RotateCcw className="h-3 w-3 text-[#C83E37]" />
          Replay
        </button>
      </div>
    </div>
  );
}
