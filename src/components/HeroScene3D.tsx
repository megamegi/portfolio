import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface HeroScene3DProps {
  isLiteMode: boolean;
}

/**
 * Signature Moment: Monochrome Architectural 3D Wireframe Topology
 * Reacts smoothly to pointer / touch movement with a single vermilion beacon node.
 * Zero neon glows, zero heavy shadows, 60fps sustained on mobile/iOS.
 */
export function HeroScene3D({ isLiteMode }: HeroScene3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    if (isLiteMode || contextLost || !containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth || 640;
    const height = container.clientHeight || 380;
    const isMobile =
      window.innerWidth < 768 || /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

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

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.5));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost, false);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 2.35, 5.1);
    camera.lookAt(0, -0.1, 0);

    // Architectural wireframe plane (procedural wave topology)
    const segsX = isMobile ? 22 : 36;
    const segsY = isMobile ? 14 : 24;
    const planeGeo = new THREE.PlaneGeometry(7.2, 4.6, segsX, segsY);
    planeGeo.rotateX(-Math.PI / 2.15);

    const posAttr = planeGeo.attributes.position as THREE.BufferAttribute;
    const baseY = new Float32Array(posAttr.count);
    for (let i = 0; i < posAttr.count; i++) {
      baseY[i] = posAttr.getY(i);
    }

    const wireMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#c8ccd4'),
      wireframe: true,
      transparent: true,
      opacity: 0.24,
    });
    const terrainMesh = new THREE.Mesh(planeGeo, wireMat);
    scene.add(terrainMesh);

    // Subtle vertex dots for technical precision
    const pointsMat = new THREE.PointsMaterial({
      color: new THREE.Color('#e8eaef'),
      size: isMobile ? 0.038 : 0.028,
      transparent: true,
      opacity: 0.55,
      sizeAttenuation: true,
    });
    const pointsMesh = new THREE.Points(planeGeo, pointsMat);
    scene.add(pointsMesh);

    // Single Swiss Vermilion reference beacon floating on the grid
    const beaconGeo = new THREE.OctahedronGeometry(0.14, 0);
    const beaconMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#E85D3F'),
      wireframe: false,
    });
    const beacon = new THREE.Mesh(beaconGeo, beaconMat);
    beacon.position.set(0, 0.55, 0);
    scene.add(beacon);

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.targetX = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      pointer.targetY = -((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 + 1;
    };
    const onTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (!touch) return;
      const rect = container.getBoundingClientRect();
      pointer.targetX = ((touch.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      pointer.targetY = -((touch.clientY - rect.top) / Math.max(rect.height, 1)) * 2 + 1;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });

    const onResize = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth || 640;
      const h = containerRef.current.clientHeight || 380;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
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

      // Update wave vertices smoothly
      for (let i = 0; i < posAttr.count; i++) {
        const vx = posAttr.getX(i);
        const vz = posAttr.getZ(i);
        const wave =
          Math.sin(vx * 0.85 + t * 0.9) * 0.24 +
          Math.cos(vz * 0.95 - t * 0.7) * 0.18;
        posAttr.setY(i, baseY[i] + wave);
      }
      posAttr.needsUpdate = true;

      terrainMesh.rotation.y = pointer.x * 0.22;
      terrainMesh.rotation.x = pointer.y * 0.08;
      pointsMesh.rotation.copy(terrainMesh.rotation);

      beacon.position.x = pointer.x * 1.1;
      beacon.position.y = 0.55 + Math.sin(t * 1.8) * 0.12;
      beacon.rotation.y = t * 1.1;
      beacon.rotation.x = t * 0.7;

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

      planeGeo.dispose();
      wireMat.dispose();
      pointsMat.dispose();
      beaconGeo.dispose();
      beaconMat.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [isLiteMode, contextLost]);

  if (isLiteMode || contextLost) {
    // Crisp architectural SVG topographic fallback (zero WebGL, zero blur)
    return (
      <div
        aria-hidden="true"
        className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[var(--bg-elev)]"
      >
        <svg
          viewBox="0 0 600 320"
          className="h-full w-full opacity-55"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {[40, 80, 120, 160, 200, 240, 280].map((y, idx) => (
            <path
              key={y}
              d={`M 0 ${y} Q 150 ${y - 24 + idx * 4} 300 ${y} T 600 ${y}`}
              stroke="#9A9EA8"
              strokeWidth="1"
              strokeOpacity="0.4"
            />
          ))}
          <circle cx="300" cy="152" r="5" fill="#E85D3F" />
        </svg>
      </div>
    );
  }

  return <div ref={containerRef} aria-hidden="true" className="h-full w-full" />;
}
