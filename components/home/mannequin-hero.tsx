"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function Mannequin() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.22;
  });

  return (
    <Float speed={1.2} rotationIntensity={0.08} floatIntensity={0.35}>
      <group ref={groupRef}>
        <mesh position={[0, -0.2, 0]} castShadow>
          <cylinderGeometry args={[0.5, 0.65, 1.6, 32]} />
          <meshStandardMaterial color="#1f1f1f" metalness={0.85} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0.9, 0]} castShadow>
          <sphereGeometry args={[0.28, 32, 32]} />
          <meshStandardMaterial color="#2b2b2b" metalness={0.75} roughness={0.25} />
        </mesh>
        <mesh position={[0, -0.55, 0]} rotation={[0.3, 0, 0]}>
          <torusGeometry args={[0.7, 0.13, 24, 90]} />
          <meshStandardMaterial color="#C9A84C" emissive="#8a7233" emissiveIntensity={0.35} />
        </mesh>
      </group>
    </Float>
  );
}

export function MannequinHero() {
  return (
    <section className="relative h-[58vh] min-h-[420px] w-full rounded-[2rem] border border-white/10 bg-black/35">
      <Canvas camera={{ position: [0, 0.25, 3.2], fov: 45 }} shadows>
        <ambientLight intensity={0.3} />
        <spotLight position={[2, 4, 2]} intensity={2.2} angle={0.4} penumbra={0.7} color="#f7f4ee" />
        <pointLight position={[-2, 1, -1]} intensity={0.6} color="#C9A84C" />
        <Mannequin />
        <Environment preset="city" />
      </Canvas>
      <div className="pointer-events-none absolute inset-0 rounded-[2rem] bg-[radial-gradient(circle_at_center,rgba(201,168,76,0.15),transparent_56%)]" />
    </section>
  );
}
