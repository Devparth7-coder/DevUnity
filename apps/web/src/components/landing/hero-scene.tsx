"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type { Mesh } from "three";

function FloatingCore({ position, color, speed }: { position: [number, number, number]; color: string; speed: number }) {
  const mesh = useRef<Mesh>(null);

  useFrame((state) => {
    if (!mesh.current) {
      return;
    }

    mesh.current.rotation.x = state.clock.elapsedTime * speed;
    mesh.current.rotation.y = state.clock.elapsedTime * (speed * 0.8);
    mesh.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * speed) * 0.16;
  });

  return (
    <mesh ref={mesh} position={position}>
      <icosahedronGeometry args={[0.62, 1]} />
      <meshStandardMaterial color={color} metalness={0.35} roughness={0.28} />
    </mesh>
  );
}

function ParticleField() {
  const positions = useMemo(() => {
    return Array.from({ length: 92 }, (_, index) => {
      const angle = (index / 92) * Math.PI * 2;
      const radius = 2.2 + (index % 9) * 0.28;
      return [
        Math.cos(angle) * radius,
        Math.sin(index * 1.7) * 1.4,
        Math.sin(angle) * radius - 1.5,
      ] as [number, number, number];
    });
  }, []);

  return (
    <>
      {positions.map((position, index) => (
        <mesh key={`${position[0]}-${index}`} position={position}>
          <sphereGeometry args={[0.018 + (index % 3) * 0.008, 12, 12]} />
          <meshBasicMaterial color={index % 2 === 0 ? "#67e8f9" : "#a78bfa"} transparent opacity={0.72} />
        </mesh>
      ))}
    </>
  );
}

export function HeroScene() {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <Canvas camera={{ position: [0, 0, 5.5], fov: 52 }}>
        <ambientLight intensity={0.75} />
        <pointLight position={[3, 3, 4]} intensity={22} color="#67e8f9" />
        <pointLight position={[-3, -2, 3]} intensity={14} color="#a78bfa" />
        <FloatingCore position={[-1.7, 0.25, -0.4]} color="#22d3ee" speed={0.36} />
        <FloatingCore position={[1.6, -0.45, -0.9]} color="#8b5cf6" speed={0.24} />
        <FloatingCore position={[0.2, 1.05, -1.3]} color="#34d399" speed={0.18} />
        <ParticleField />
      </Canvas>
    </div>
  );
}
