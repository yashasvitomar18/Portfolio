"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

// Formations: faceless silhouette, sphere, ring, wave
function formations(n: number) {
  const out = Array.from({ length: 4 }, () => new Float32Array(n * 3));
  for (let i = 0; i < n; i++) {
    const t = Math.random() * Math.PI * 2, u = Math.random() * 2 - 1, s = Math.sqrt(1 - u * u);
    const x = s * Math.cos(t), z = s * Math.sin(t);
    const body = i % 5 < 2
      ? [x * 0.7, u * 0.9 + 0.9, z * 0.7]
      : [x * 2 * (0.95 + Math.random() * 0.05), Math.abs(u) * 1.3 - 1.6, z * 0.8];
    out[0].set(body, i * 3);
    out[1].set([x * 1.9, u * 1.9, z * 1.9], i * 3);
    const r = 2.2 + Math.cos(u * Math.PI) * 0.4;
    out[2].set([r * Math.cos(t), r * Math.sin(t) * 0.55, Math.sin(u * Math.PI) * 0.6], i * 3);
    const wx = (Math.random() - 0.5) * 8, wz = (Math.random() - 0.5) * 3;
    out[3].set([wx, Math.sin(wx * 1.4 + wz) * 0.5 - 0.6, wz], i * 3);
  }
  return out;
}

function Cloud({ count, still }: { count: number; still: boolean }) {
  const ref = useRef<THREE.Points>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const shapes = useMemo(() => formations(count), [count]);
  const start = useMemo(() => shapes[0].slice(), [shapes]);
  useEffect(() => {
    const move = (e: PointerEvent) => {
      mouse.current = { x: e.clientX / innerWidth - 0.5, y: e.clientY / innerHeight - 0.5 };
    };
    addEventListener("pointermove", move);
    return () => removeEventListener("pointermove", move);
  }, []);
  useFrame(({ clock }) => {
    const p = ref.current;
    if (!p || still) return;
    const k = Math.min(scrollY / innerHeight, 2.999), i = Math.floor(k), f = k - i;
    const a = shapes[i], b = shapes[i + 1], pos = p.geometry.attributes.position;
    const arr = pos.array as Float32Array;
    for (let j = 0; j < arr.length; j++) arr[j] += (a[j] + (b[j] - a[j]) * f - arr[j]) * 0.06;
    pos.needsUpdate = true;
    p.rotation.y += (Math.sin(clock.elapsedTime * 0.2) * 0.3 + mouse.current.x * 0.6 - p.rotation.y) * 0.05;
    p.rotation.x += (mouse.current.y * 0.3 - p.rotation.x) * 0.05;
  });
  return (
    <points ref={ref}>
      <bufferGeometry><bufferAttribute attach="attributes-position" args={[start, 3]} /></bufferGeometry>
      <pointsMaterial color="#C5C6CA" size={0.018} transparent opacity={0.8} depthWrite={false} />
    </points>
  );
}

export default function Particles() {
  const small = innerWidth < 768;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 50 }} dpr={[1, 1.5]} frameloop={still ? "demand" : "always"}>
      <Cloud count={small ? 2500 : 7000} still={still} />
    </Canvas>
  );
}
