import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

/**
 * Interactive Three.js chrome-and-obsidian sculptural centerpiece.
 * Adapts pixel ratio, respects prefers-reduced-motion, responds to desktop pointer & touch,
 * and falls back cleanly to a CSS sculptural frame if WebGL is unavailable.
 */
export function HeroScene3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallback(true);
      return;
    }

    const width = container.clientWidth || 480;
    const height = container.clientHeight || 480;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);

    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0.25, 6.2);

    // Restrained studio lighting: silver key, cool blue rim, soft fill
    const ambient = new THREE.AmbientLight('#9996A2', 0.45);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight('#F4F5F7', 2.4);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight('#287BFF', 22, 18);
    rimLight.position.set(-4.2, -1.6, 3.2);
    scene.add(rimLight);

    const topRim = new THREE.DirectionalLight('#C0B9CC', 1.3);
    topRim.position.set(0, 4, -4);
    scene.add(topRim);

    const sculpture = new THREE.Group();
    scene.add(sculpture);

    // Obsidian inner core octahedron
    const coreGeo = new THREE.OctahedronGeometry(1.18, 0);
    const coreMat = new THREE.MeshStandardMaterial({
      color: '#17191E',
      metalness: 0.92,
      roughness: 0.18,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    sculpture.add(coreMesh);

    // Silver brushed wireframe cage
    const cageGeo = new THREE.IcosahedronGeometry(1.62, 0);
    const cageEdges = new THREE.EdgesGeometry(cageGeo);
    const cageMat = new THREE.LineBasicMaterial({
      color: '#C0B9CC',
      transparent: true,
      opacity: 0.55,
    });
    const cageMesh = new THREE.LineSegments(cageEdges, cageMat);
    sculpture.add(cageMesh);

    // Outer architectural chrome ring
    const ringGeo = new THREE.TorusGeometry(2.05, 0.022, 16, 120);
    const ringMat = new THREE.MeshStandardMaterial({
      color: '#D0D1D0',
      metalness: 0.95,
      roughness: 0.22,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI * 0.36;
    ringMesh.rotation.y = Math.PI * 0.12;
    sculpture.add(ringMesh);

    // Subtle electric blue precision orbit ring
    const blueRingGeo = new THREE.TorusGeometry(2.26, 0.012, 12, 120);
    const blueRingMat = new THREE.MeshBasicMaterial({
      color: '#287BFF',
      transparent: true,
      opacity: 0.72,
    });
    const blueRing = new THREE.Mesh(blueRingGeo, blueRingMat);
    blueRing.rotation.x = -Math.PI * 0.28;
    blueRing.rotation.y = Math.PI * 0.32;
    sculpture.add(blueRing);

    let pointerX = 0;
    let pointerY = 0;
    let targetRotX = 0.2;
    let targetRotY = -0.3;

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      pointerX = Math.max(-1, Math.min(1, nx));
      pointerY = Math.max(-1, Math.min(1, ny));
      targetRotY = pointerX * 0.65;
      targetRotX = pointerY * 0.42;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      const w = container.clientWidth || 480;
      const h = container.clientHeight || 480;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', onResize);

    let rafId = 0;
    let elapsed = 0;
    let lastTime = performance.now();

    const renderFrame = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      if (!prefersReduced) {
        sculpture.rotation.y += (targetRotY + elapsed * 0.14 - sculpture.rotation.y) * 0.04;
        sculpture.rotation.x += (targetRotX + Math.sin(elapsed * 0.45) * 0.08 - sculpture.rotation.x) * 0.04;
        cageMesh.rotation.y = -elapsed * 0.18;
        cageMesh.rotation.z = elapsed * 0.09;
        ringMesh.rotation.z = elapsed * 0.16;
        blueRing.rotation.z = -elapsed * 0.12;
      } else {
        sculpture.rotation.set(0.24, -0.35, 0);
      }

      renderer.render(scene, camera);
      if (!prefersReduced) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    if (prefersReduced) {
      renderFrame(performance.now());
    } else {
      rafId = requestAnimationFrame(renderFrame);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      coreGeo.dispose();
      coreMat.dispose();
      cageGeo.dispose();
      cageEdges.dispose();
      cageMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      blueRingGeo.dispose();
      blueRingMat.dispose();
      renderer.dispose();
    };
  }, []);

  if (fallback) {
    return (
      <div
        className="w-full h-full min-h-[340px] flex items-center justify-center bg-[#0F1116] border border-white/10"
        aria-label="MONTRILOGE geometric emblem"
      >
        <div className="relative w-48 h-48 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border border-[#C0B9CC]/30" />
          <div className="absolute inset-5 rotate-45 border border-[#287BFF]/50" />
          <span className="text-4xl font-semibold chrome-text tracking-[0.2em]">M</span>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="w-full h-full min-h-[340px] lg:min-h-[480px] select-none cursor-grab active:cursor-grabbing"
      aria-label="Interactive 3D chrome and obsidian sculpture"
      role="img"
    />
  );
}
