"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

/**
 * Procedural 3D industrial sculpture with realistic metallic lighting,
 * mouse-responsive parallax, continuous floating motion, scroll-linked
 * rotation, and a graceful SVG fallback when WebGL is unavailable.
 */
export function HeroMechanicalScene() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglError, setWebglError] = useState(false);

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

    const width = container.clientWidth || 460;
    const height = container.clientHeight || 460;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0, 0.25, 7.1);

    // Studio three-point + crimson rim lighting
    const ambient = new THREE.AmbientLight(0xf2f0ec, 0.45);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xf2f0ec, 2.6);
    keyLight.position.set(4.5, 5.5, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xd0d0d0, 1.55);
    rimLight.position.set(-5.2, 2.6, -3.5);
    scene.add(rimLight);

    const crimsonBounce = new THREE.PointLight(0xc83e37, 2.9, 9);
    crimsonBounce.position.set(2.3, -1.6, 2.2);
    scene.add(crimsonBounce);

    const underFill = new THREE.DirectionalLight(0x555555, 0.72);
    underFill.position.set(0, -4, 2);
    scene.add(underFill);

    // Materials
    const obsidianMat = new THREE.MeshStandardMaterial({
      color: 0x151515,
      metalness: 0.85,
      roughness: 0.24,
    });

    const graphiteMat = new THREE.MeshStandardMaterial({
      color: 0x2c2c2c,
      metalness: 0.74,
      roughness: 0.34,
    });

    const satinMetalMat = new THREE.MeshStandardMaterial({
      color: 0xb0b0b0,
      metalness: 0.94,
      roughness: 0.2,
    });

    const crimsonMat = new THREE.MeshStandardMaterial({
      color: 0xc83e37,
      metalness: 0.65,
      roughness: 0.26,
      emissive: 0x3b0c09,
      emissiveIntensity: 0.45,
    });

    const wireMat = new THREE.LineBasicMaterial({
      color: 0xf2f0ec,
      transparent: true,
      opacity: 0.14,
    });

    const assembly = new THREE.Group();
    scene.add(assembly);

    // Machined icosahedron core
    const coreGeo = new THREE.IcosahedronGeometry(0.95, 1);
    const coreMesh = new THREE.Mesh(coreGeo, obsidianMat);
    assembly.add(coreMesh);

    const coreWire = new THREE.LineSegments(
      new THREE.WireframeGeometry(coreGeo),
      wireMat
    );
    coreWire.scale.setScalar(1.018);
    assembly.add(coreWire);

    const innerCore = new THREE.Mesh(
      new THREE.SphereGeometry(0.32, 32, 32),
      crimsonMat
    );
    assembly.add(innerCore);

    // Outer precision ring
    const outerRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.05, 0.095, 24, 96),
      graphiteMat
    );
    outerRing.rotation.x = Math.PI * 0.36;
    outerRing.rotation.y = Math.PI * 0.18;
    assembly.add(outerRing);

    // Inner satin aluminum gimbal ring
    const midRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.56, 0.045, 18, 84),
      satinMetalMat
    );
    midRing.rotation.x = -Math.PI * 0.24;
    midRing.rotation.z = Math.PI * 0.12;
    assembly.add(midRing);

    // Restrained crimson accent arc
    const crimsonRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.32, 0.022, 16, 72, Math.PI * 1.15),
      crimsonMat
    );
    crimsonRing.rotation.x = Math.PI * 0.48;
    crimsonRing.rotation.y = -Math.PI * 0.3;
    assembly.add(crimsonRing);

    // Floating machined geometry plates
    const platesGroup = new THREE.Group();
    const plateSpecs = [
      { pos: [1.62, 1.05, 0.65], rot: [0.3, -0.5, 0.15], size: [0.7, 0.14, 0.46], mat: graphiteMat },
      { pos: [-1.68, -0.95, 0.55], rot: [-0.25, 0.45, -0.2], size: [0.8, 0.12, 0.5], mat: obsidianMat },
      { pos: [-1.35, 1.25, -0.55], rot: [0.4, 0.6, 0.1], size: [0.46, 0.46, 0.08], mat: satinMetalMat },
      { pos: [1.52, -1.12, -0.45], rot: [-0.35, -0.4, 0.2], size: [0.56, 0.1, 0.34], mat: crimsonMat },
    ] as const;

    plateSpecs.forEach((spec) => {
      const geo = new THREE.BoxGeometry(spec.size[0], spec.size[1], spec.size[2]);
      const mesh = new THREE.Mesh(geo, spec.mat);
      mesh.position.set(spec.pos[0], spec.pos[1], spec.pos[2]);
      mesh.rotation.set(spec.rot[0], spec.rot[1], spec.rot[2]);
      platesGroup.add(mesh);
    });
    assembly.add(platesGroup);

    // Caliper tick pins on outer ring
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2;
      const pin = new THREE.Mesh(
        new THREE.CylinderGeometry(0.018, 0.018, i % 3 === 0 ? 0.28 : 0.14, 12),
        i === 0 || i === 6 ? crimsonMat : satinMetalMat
      );
      pin.position.set(Math.cos(angle) * 2.18, Math.sin(angle) * 2.18, 0);
      pin.rotation.z = angle + Math.PI / 2;
      outerRing.add(pin);
    }

    // Soft floating floor shadow halo
    const shadowHalo = new THREE.Mesh(
      new THREE.CircleGeometry(1.75, 48),
      new THREE.MeshBasicMaterial({
        color: 0x000000,
        transparent: true,
        opacity: 0.35,
      })
    );
    shadowHalo.rotation.x = -Math.PI / 2;
    shadowHalo.position.y = -2.4;
    scene.add(shadowHalo);

    // Mouse & scroll-driven interaction state
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let scrollRatio = 0;

    const onMouseMove = (e: MouseEvent) => {
      target.x = (e.clientX / window.innerWidth) * 2 - 1;
      target.y = (e.clientY / window.innerHeight) * 2 - 1;
    };

    const onScroll = () => {
      const max = Math.max(window.innerHeight, 600);
      scrollRatio = Math.min(1, Math.max(0, window.scrollY / max));
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 460;
      const h = container.clientHeight || 460;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", onResize);

    // Smooth cinematic animation loop
    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      const t = clock.getElapsedTime();
      current.x += (target.x - current.x) * 0.045;
      current.y += (target.y - current.y) * 0.045;

      if (!prefersReduced) {
        // Gentle entrance scale settle over first 1.2s
        const ease = Math.min(1, t / 1.1);
        const s = 0.88 + (1 - Math.pow(1 - ease, 3)) * 0.12 - scrollRatio * 0.08;
        assembly.scale.setScalar(s);

        assembly.rotation.y = current.x * 0.42 + t * 0.09 + scrollRatio * 0.85;
        assembly.rotation.x = current.y * 0.24 + Math.sin(t * 0.35) * 0.06 + scrollRatio * 0.28;
        assembly.position.y = Math.sin(t * 0.68) * 0.08 - scrollRatio * 0.35;

        outerRing.rotation.z = t * 0.06;
        midRing.rotation.y = -t * 0.12;
        crimsonRing.rotation.z = t * 0.18;
        platesGroup.rotation.y = Math.sin(t * 0.25) * 0.12;
      } else {
        assembly.rotation.y = -0.35;
        assembly.rotation.x = 0.2;
      }

      renderer.render(scene, camera);
      if (!prefersReduced) {
        rafId = requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.LineSegments) {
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
      <div className="relative flex h-full w-full items-center justify-center">
        <svg viewBox="0 0 360 360" className="h-64 w-64 sm:h-80 sm:w-80">
          <circle cx="180" cy="180" r="142" fill="none" stroke="rgba(242,240,236,0.18)" strokeWidth="1" />
          <circle cx="180" cy="180" r="108" fill="none" stroke="rgba(242,240,236,0.32)" strokeWidth="1.5" strokeDasharray="10 8" />
          <path d="M 180 68 A 112 112 0 0 1 285 215" fill="none" stroke="#C83E37" strokeWidth="2.5" />
          <polygon points="180,108 242,144 242,216 180,252 118,216 118,144" fill="#171717" stroke="#A5A5A5" strokeWidth="1.2" />
          <circle cx="180" cy="180" r="22" fill="#C83E37" />
        </svg>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      aria-label="Interactive 3D industrial mechanical composition representing intelligent software systems"
      className="h-full w-full min-h-[300px] sm:min-h-[380px] lg:min-h-[460px] cursor-grab active:cursor-grabbing"
    />
  );
}
