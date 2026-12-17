"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function Particles({ count = 1800 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const cyan = new THREE.Color("#00E5FF");
    const violet = new THREE.Color("#7C4DFF");
    const magenta = new THREE.Color("#FF2EA6");

    for (let i = 0; i < count; i++) {
      const t = Math.random();
      const angle = t * Math.PI * 10 + Math.random() * 0.5;
      const radius = 0.3 + Math.pow(t, 0.8) * 4.5;
      const y = (Math.random() - 0.5) * (4 * (1 - t * 0.6));
      pos[i * 3] = Math.cos(angle) * radius + (Math.random() - 0.5) * 0.4;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = Math.sin(angle) * radius + (Math.random() - 0.5) * 0.4;

      const pick = Math.random();
      const c = pick > 0.72 ? magenta : pick > 0.4 ? violet : cyan;
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return { positions: pos, colors: col };
  }, [count]);

  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.08;
    ref.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.2) * 0.05;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.025}
        vertexColors
        transparent
        opacity={0.9}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

function Core() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.x += delta * 0.1;
    ref.current.rotation.y += delta * 0.15;
  });
  return (
    <mesh ref={ref}>
      <icosahedronGeometry args={[0.8, 1]} />
      <meshBasicMaterial
        color="#00E5FF"
        wireframe
        transparent
        opacity={0.18}
      />
    </mesh>
  );
}

function ScrollCamera() {
  useFrame((state) => {
    if (typeof window === "undefined") return;
    const h = window.innerHeight || 1;
    const p = Math.min(window.scrollY / h, 1);

    const targetZ = 5 - p * 2.2;
    const targetY = p * 0.6;
    const targetRotX = p * 0.15;

    const px = state.pointer.x * 0.35;
    const py = state.pointer.y * 0.25;

    state.camera.position.x += (px - state.camera.position.x) * 0.06;
    state.camera.position.y += (targetY + py - state.camera.position.y) * 0.08;
    state.camera.position.z += (targetZ - state.camera.position.z) * 0.08;
    state.camera.rotation.x += (targetRotX - state.camera.rotation.x) * 0.08;
  });
  return null;
}

export default function HeroVortex() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="relative h-full w-full">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,229,255,0.12)_0%,rgba(124,77,255,0.08)_35%,transparent_70%)]" />
      <Canvas
        frameloop={inView ? "always" : "never"}
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5], fov: 50 }}
        gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
      >
        <color attach="background" args={["#05060A"]} />
        <fog attach="fog" args={["#05060A", 4, 12]} />
        <ScrollCamera />
        <Particles />
        <Core />
      </Canvas>
    </div>
  );
}
