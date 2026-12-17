import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface HeroScene3DProps {
  isLiteMode: boolean;
}

export function HeroScene3D({ isLiteMode }: HeroScene3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isLiteMode || !containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, width < 768 ? 7.4 : 6.2);

    // Master sculpture group (positioned slightly right on desktop)
    const rootGroup = new THREE.Group();
    const updateGroupOffset = (w: number) => {
      rootGroup.position.x = w >= 1024 ? 1.55 : 0;
      rootGroup.position.y = w >= 1024 ? 0.05 : -0.1;
      rootGroup.scale.setScalar(w < 640 ? 0.78 : 1);
    };
    updateGroupOffset(width);
    scene.add(rootGroup);

    // 1. Brushed Metallic Torus Knot Core
    const knotGeo = new THREE.TorusKnotGeometry(1.15, 0.34, 180, 32, 2, 3);
    const knotMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#18181b'),
      metalness: 0.92,
      roughness: 0.22,
      emissive: new THREE.Color('#1a1206'),
      emissiveIntensity: 0.45,
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    rootGroup.add(knotMesh);

    // 2. Wireframe Geodesic Cage
    const cageGeo = new THREE.IcosahedronGeometry(2.05, 1);
    const cageMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#D4A24E'),
      wireframe: true,
      transparent: true,
      opacity: 0.16,
    });
    const cageMesh = new THREE.Mesh(cageGeo, cageMat);
    rootGroup.add(cageMesh);

    // 3. Dual Metallic Orbital Rings
    const ring1Geo = new THREE.TorusGeometry(2.45, 0.014, 16, 120);
    const ring1Mat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#F0CA7A'),
      metalness: 0.9,
      roughness: 0.2,
      emissive: new THREE.Color('#D4A24E'),
      emissiveIntensity: 0.4,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI * 0.38;
    ring1.rotation.y = Math.PI * 0.12;
    rootGroup.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(2.75, 0.01, 16, 120);
    const ring2Mat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#38BDF8'),
      metalness: 0.8,
      roughness: 0.25,
      emissive: new THREE.Color('#38BDF8'),
      emissiveIntensity: 0.55,
      transparent: true,
      opacity: 0.65,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.x = -Math.PI * 0.32;
    ring2.rotation.z = Math.PI * 0.2;
    rootGroup.add(ring2);

    // 4. Floating Data Nodes / Particles
    const particleCount = width < 768 ? 140 : 260;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 2.6 + Math.random() * 3.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particlesMat = new THREE.PointsMaterial({
      color: new THREE.Color('#F0CA7A'),
      size: 0.032,
      transparent: true,
      opacity: 0.65,
      sizeAttenuation: true,
    });
    const particles = new THREE.Points(particlesGeo, particlesMat);
    rootGroup.add(particles);

    // 5. Studio + Rim Lighting Setup
    const ambientLight = new THREE.AmbientLight('#ffffff', 0.45);
    scene.add(ambientLight);

    // Warm metallic gold key light
    const goldKey = new THREE.PointLight('#F0CA7A', 42, 18, 1.6);
    goldKey.position.set(4.5, 3.2, 4.2);
    scene.add(goldKey);

    // Cool cyan rim light (left-back edge highlight)
    const cyanRim = new THREE.PointLight('#38BDF8', 48, 20, 1.5);
    cyanRim.position.set(-4.2, -2.5, -2.2);
    scene.add(cyanRim);

    // Sharp top-back rim light for metallic silhouette
    const topRim = new THREE.DirectionalLight('#ffffff', 2.2);
    topRim.position.set(-1.5, 5.5, -4);
    scene.add(topRim);

    // Cursor tracking state
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const onPointerMove = (e: PointerEvent) => {
      pointer.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    // Resize handler
    const onResize = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth || window.innerWidth;
      const h = containerRef.current.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.position.z = w < 768 ? 7.4 : 6.2;
      camera.updateProjectionMatrix();
      updateGroupOffset(w);
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    // Pause animation when offscreen or tab hidden to save GPU/battery
    let isVisible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible || document.hidden) return;

      const t = clock.getElapsedTime();

      // Smooth damped cursor orbit
      pointer.x += (pointer.targetX - pointer.x) * 0.055;
      pointer.y += (pointer.targetY - pointer.y) * 0.055;

      knotMesh.rotation.x = t * 0.22 + pointer.y * 0.45;
      knotMesh.rotation.y = t * 0.34 + pointer.x * 0.65;

      cageMesh.rotation.x = -t * 0.12 - pointer.y * 0.25;
      cageMesh.rotation.y = -t * 0.16 + pointer.x * 0.3;

      ring1.rotation.z = t * 0.28;
      ring2.rotation.y = -t * 0.22;

      particles.rotation.y = t * 0.06 + pointer.x * 0.18;
      particles.rotation.x = pointer.y * 0.12;

      // Subtle floating motion
      rootGroup.position.y =
        (window.innerWidth >= 1024 ? 0.05 : -0.1) + Math.sin(t * 0.9) * 0.12;

      // Subtle rim light shimmer
      goldKey.position.x = 4.5 + pointer.x * 1.4;
      goldKey.position.y = 3.2 + pointer.y * 1.2;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);

      knotGeo.dispose();
      knotMat.dispose();
      cageGeo.dispose();
      cageMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      particlesGeo.dispose();
      particlesMat.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [isLiteMode]);

  if (isLiteMode) {
    // Lightweight zero-WebGL fallback for low-end / reduced-motion devices
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden lg:justify-end lg:pr-[12%]"
      >
        <div className="relative h-72 w-72 sm:h-96 sm:w-96">
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_35%_35%,rgba(212,162,78,0.28),rgba(56,189,248,0.12)_48%,transparent_72%)] blur-2xl" />
          <div className="animate-spin-slow absolute inset-4 rounded-full border border-[#D4A24E]/30" />
          <div className="animate-pulse-ring absolute inset-10 rounded-full border border-[#38BDF8]/25 bg-gradient-to-br from-[#D4A24E]/15 via-transparent to-[#38BDF8]/10" />
          <div className="absolute inset-20 rounded-full border border-white/10 bg-[#141416]/80 shadow-[inset_0_0_40px_rgba(212,162,78,0.25)]" />
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0"
    />
  );
}
