"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import * as THREE from "three";

function Particles({ count = 5000 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const t = Math.random();
      const angle = t * Math.PI * 10 + Math.random() * 0.5;
      const radius = 0.3 + Math.pow(t, 0.8) * 4.5;
      const y = (Math.random() - 0.5) * (4 * (1 - t * 0.6));
      arr[i * 3] = Math.cos(angle) * radius + (Math.random() - 0.5) * 0.4;
      arr[i * 3 + 1] = y;
      arr[i * 3 + 2] = Math.sin(angle) * radius + (Math.random() - 0.5) * 0.4;
    }
    return arr;
  }, [count]);

  const colors = useMemo(() => {
    const arr = new Float32Array(count * 3);
    const cyan = new THREE.Color("#00E5FF");
    const violet = new THREE.Color("#7C4DFF");
    const magenta = new THREE.Color("#FF2EA6");
    for (let i = 0; i < count; i++) {
      const pick = Math.random();
      const c = pick > 0.72 ? magenta : pick > 0.4 ? violet : cyan;
      arr[i * 3] = c.r;
      arr[i * 3 + 1] = c.g;
      arr[i * 3 + 2] = c.b;
    }
    return arr;
  }, [count]);

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.08;
    ref.current.rotation.z = Math.sin(performance.now() * 0.0002) * 0.05;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.018}
        vertexColors
        transparent
        opacity={0.85}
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
      <icosahedronGeometry args={[0.8, 2]} />
      <meshBasicMaterial
        color="#00E5FF"
        wireframe
        transparent
        opacity={0.15}
      />
    </mesh>
  );
}

function ScrollCamera() {
  useFrame((state) => {
    if (typeof window === "undefined") return;
    const h = window.innerHeight;
    const p = Math.min(window.scrollY / h, 1);

    const targetZ = 5 - p * 2.2; // zoom IN as you scroll
    const targetY = p * 0.6;
    const targetRotX = p * 0.15;

    const px = state.pointer.x * 0.4; // mouse parallax
    const py = state.pointer.y * 0.3;

    state.camera.position.x += (px - state.camera.position.x) * 0.06;
    state.camera.position.y += (targetY + py - state.camera.position.y) * 0.08;
    state.camera.position.z += (targetZ - state.camera.position.z) * 0.08;
    state.camera.rotation.x += (targetRotX - state.camera.rotation.x) * 0.08;
  });
  return null;
}

export default function HeroVortex() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 5], fov: 50 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <color attach="background" args={["#05060A"]} />
      <fog attach="fog" args={["#05060A", 4, 12]} />
      <ambientLight intensity={0.2} />
      <ScrollCamera />
      <Particles />
      <Core />
      <EffectComposer>
        <Bloom
          intensity={1.2}
          luminanceThreshold={0.1}
          luminanceSmoothing={0.9}
          mipmapBlur
        />
        <Vignette offset={0.2} darkness={0.9} />
      </EffectComposer>
    </Canvas>
  );
}