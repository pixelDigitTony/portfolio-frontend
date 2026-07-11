import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function SpaceBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const saveData = Boolean(
      (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
    );
    if (reducedMotion || saveData) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const starCount = 1200;
    const positions = new Float32Array(starCount * 3);
    const colors = new Float32Array(starCount * 3);

    const violet = new THREE.Color('#9d4edd');
    const cyan = new THREE.Color('#00d4ff');
    const white = new THREE.Color('#f0f0f5');

    for (let i = 0; i < starCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20;

      const colorChoice = Math.random();
      const color =
        colorChoice > 0.85 ? violet : colorChoice > 0.7 ? cyan : white;
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 0.02,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
    });

    const stars = new THREE.Points(geometry, material);
    scene.add(stars);

    const ringGeometry = new THREE.TorusGeometry(1.8, 0.02, 16, 100);
    const ringMaterial = new THREE.MeshBasicMaterial({
      color: '#6b2fd6',
      transparent: true,
      opacity: 0.35,
    });
    const ring = new THREE.Mesh(ringGeometry, ringMaterial);
    ring.rotation.x = Math.PI / 2.5;
    scene.add(ring);

    const innerRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.2, 0.015, 16, 80),
      new THREE.MeshBasicMaterial({
        color: '#00d4ff',
        transparent: true,
        opacity: 0.2,
      })
    );
    innerRing.rotation.x = Math.PI / 3;
    innerRing.rotation.y = Math.PI / 6;
    scene.add(innerRing);

    let animationId = 0;
    const animateScene = () => {
      if (document.hidden) return;
      stars.rotation.y += 0.0004;
      stars.rotation.x += 0.0001;
      ring.rotation.z += 0.002;
      innerRing.rotation.z -= 0.003;
      renderer.render(scene, camera);
      animationId = requestAnimationFrame(animateScene);
    };
    animateScene();

    const handleVisibility = () => {
      cancelAnimationFrame(animationId);
      if (!document.hidden) animateScene();
    };

    const handleResize = () => {
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', handleResize);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibility);
      geometry.dispose();
      material.dispose();
      ringGeometry.dispose();
      ringMaterial.dispose();
      innerRing.geometry.dispose();
      (innerRing.material as THREE.Material).dispose();
      renderer.dispose();
      container.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 -z-10 opacity-70"
      aria-hidden="true"
    />
  );
}
