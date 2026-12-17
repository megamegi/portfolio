import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface HeroScene3DProps {
  isLiteMode: boolean;
}

export function HeroScene3D({ isLiteMode }: HeroScene3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    if (isLiteMode || contextLost || !containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const isMobile =
      width < 768 || /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isMobile,
        alpha: true,
        powerPreference: isMobile ? 'default' : 'high-performance',
      });
    } catch {
      setContextLost(true);
      return;
    }

    const maxDpr = isMobile ? 1.25 : 1.5;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost, false);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, width < 768 ? 7.6 : 6.2);

    const rootGroup = new THREE.Group();
    const updateGroupOffset = (w: number) => {
      rootGroup.position.x = w >= 1024 ? 1.55 : 0;
      rootGroup.position.y = w >= 1024 ? 0.05 : -0.15;
      rootGroup.scale.setScalar(w < 640 ? 0.72 : 1);
    };
    updateGroupOffset(width);
    scene.add(rootGroup);

    // Adaptive polygon budget: lightweight on iOS/mobile for 60fps
    const knotGeo = new THREE.TorusKnotGeometry(
      1.12,
      0.33,
      isMobile ? 76 : 150,
      isMobile ? 14 : 26,
      2,
      3
    );
    const knotMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#18181b'),
      metalness: 0.9,
      roughness: 0.24,
      emissive: new THREE.Color('#1a1206'),
      emissiveIntensity: 0.45,
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    rootGroup.add(knotMesh);

    const cageGeo = new THREE.IcosahedronGeometry(2.02, isMobile ? 0 : 1);
    const cageMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#D4A24E'),
      wireframe: true,
      transparent: true,
      opacity: 0.18,
    });
    const cageMesh = new THREE.Mesh(cageGeo, cageMat);
    rootGroup.add(cageMesh);

    const ring1Geo = new THREE.TorusGeometry(2.42, 0.015, 8, isMobile ? 64 : 110);
    const ring1Mat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#F0CA7A'),
      metalness: 0.88,
      roughness: 0.22,
      emissive: new THREE.Color('#D4A24E'),
      emissiveIntensity: 0.45,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI * 0.38;
    ring1.rotation.y = Math.PI * 0.12;
    rootGroup.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(2.72, 0.011, 8, isMobile ? 64 : 110);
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

    const particleCount = isMobile ? 75 : 220;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 2.6 + Math.random() * 3.5;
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
      size: isMobile ? 0.042 : 0.032,
      transparent: true,
      opacity: 0.68,
      sizeAttenuation: true,
    });
    const particles = new THREE.Points(particlesGeo, particlesMat);
    rootGroup.add(particles);

    // Lightweight studio + rim lights
    scene.add(new THREE.AmbientLight('#ffffff', 0.5));

    const goldKey = new THREE.PointLight('#F0CA7A', 40, 18, 1.6);
    goldKey.position.set(4.5, 3.2, 4.2);
    scene.add(goldKey);

    const cyanRim = new THREE.PointLight('#38BDF8', 46, 20, 1.5);
    cyanRim.position.set(-4.2, -2.5, -2.2);
    scene.add(cyanRim);

    const topRim = new THREE.DirectionalLight('#ffffff', 2.0);
    topRim.position.set(-1.5, 5.5, -4);
    scene.add(topRim);

    // Mouse + Touch interactive tracking
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const onPointerMove = (e: PointerEvent) => {
      pointer.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    const onTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (!touch) return;
      pointer.targetX = (touch.clientX / window.innerWidth) * 2 - 1;
      pointer.targetY = -(touch.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });

    const onResize = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth || window.innerWidth;
      const h = containerRef.current.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.position.z = w < 768 ? 7.6 : 6.2;
      camera.updateProjectionMatrix();
      updateGroupOffset(w);
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let isVisible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    observer.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible || document.hidden) return;

      const t = clock.getElapsedTime();

      pointer.x += (pointer.targetX - pointer.x) * 0.06;
      pointer.y += (pointer.targetY - pointer.y) * 0.06;

      // Smooth visible autonomous rotation + cursor/touch orbit
      knotMesh.rotation.x = t * 0.3 + pointer.y * 0.45;
      knotMesh.rotation.y = t * 0.44 + pointer.x * 0.65;

      cageMesh.rotation.x = -t * 0.16 - pointer.y * 0.25;
      cageMesh.rotation.y = -t * 0.22 + pointer.x * 0.3;

      ring1.rotation.z = t * 0.38;
      ring1.rotation.y = Math.PI * 0.12 + Math.sin(t * 0.5) * 0.15;
      ring2.rotation.y = -t * 0.3;

      particles.rotation.y = t * 0.09 + pointer.x * 0.18;
      particles.rotation.x = pointer.y * 0.12;

      rootGroup.position.y =
        (window.innerWidth >= 1024 ? 0.05 : -0.15) + Math.sin(t * 1.1) * 0.14;

      if (!isMobile) {
        goldKey.position.x = 4.5 + pointer.x * 1.4;
        goldKey.position.y = 3.2 + pointer.y * 1.2;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('touchmove', onTouchMove);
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
  }, [isLiteMode, contextLost]);

  if (isLiteMode || contextLost) {
    // Ultra-lightweight GPU-composited orbital animation (zero blur filter overhead)
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden lg:justify-end lg:pr-[12%]"
      >
        <div className="relative h-64 w-64 sm:h-96 sm:w-96">
          <div
            className="absolute -inset-8 rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(212,162,78,0.22) 0%, rgba(56,189,248,0.09) 42%, transparent 70%)',
            }}
          />
          <div className="animate-spin-slow will-change-transform absolute inset-3 rounded-full border border-dashed border-[#D4A24E]/45" />
          <div className="animate-spin-reverse will-change-transform absolute inset-9 rounded-full border border-[#38BDF8]/35" />
          <div className="animate-pulse-ring will-change-transform absolute inset-16 rounded-full border border-[#F0CA7A]/35 bg-gradient-to-br from-[#D4A24E]/20 via-[#141416] to-[#38BDF8]/15" />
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
