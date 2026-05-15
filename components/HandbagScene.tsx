"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, useRef } from "react";
import type { Mesh, Group } from "three";
import { MathUtils } from "three";

function BagModel() {
  const group = useRef<Group>(null);
  const clasp = useRef<Mesh>(null);
  const ring = useRef<Mesh>(null);
  const orbit = useRef<Group>(null);

  useFrame((state) => {
    if (!group.current) return;
    group.current.rotation.y = MathUtils.lerp(
      group.current.rotation.y,
      Math.sin(state.clock.elapsedTime * 0.58) * 0.42,
      0.06
    );
    group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.38) * 0.08;
    group.current.position.y = Math.sin(state.clock.elapsedTime * 0.95) * 0.09;
    if (clasp.current) {
      clasp.current.rotation.z = state.clock.elapsedTime * 0.7;
    }
    if (ring.current) {
      ring.current.rotation.z = state.clock.elapsedTime * 0.9;
      ring.current.rotation.y = state.clock.elapsedTime * 0.46;
    }
    if (orbit.current) {
      orbit.current.rotation.y = state.clock.elapsedTime * 0.42;
      orbit.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.5) * 0.18;
    }
  });

  return (
    <group ref={group} position={[0, 0.72, 0]} rotation={[0.08, -0.25, 0]} scale={0.92}>
      <mesh position={[0, -0.1, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.65, 1.72, 0.72, 10, 10, 4]} />
        <meshStandardMaterial
          color="#18110f"
          roughness={0.2}
          metalness={0.34}
          envMapIntensity={2.2}
        />
      </mesh>
      <mesh position={[0, 0.82, 0.02]} castShadow>
        <torusGeometry args={[0.86, 0.055, 18, 96, Math.PI]} />
        <meshStandardMaterial color="#241613" roughness={0.18} metalness={0.42} />
      </mesh>
      <mesh position={[0, 0.1, 0.39]} castShadow>
        <boxGeometry args={[2.35, 0.08, 0.08]} />
        <meshStandardMaterial color="#d7b56d" roughness={0.2} metalness={0.86} />
      </mesh>
      <mesh ref={clasp} position={[0, -0.06, 0.45]} castShadow>
        <torusGeometry args={[0.22, 0.025, 16, 64]} />
        <meshStandardMaterial color="#d7b56d" roughness={0.18} metalness={0.95} />
      </mesh>
      <mesh position={[-1.43, -0.11, 0]} castShadow>
        <boxGeometry args={[0.08, 1.52, 0.74]} />
        <meshStandardMaterial color="#271514" roughness={0.28} metalness={0.24} />
      </mesh>
      <mesh position={[1.43, -0.11, 0]} castShadow>
        <boxGeometry args={[0.08, 1.52, 0.74]} />
        <meshStandardMaterial color="#271514" roughness={0.28} metalness={0.24} />
      </mesh>
      <mesh position={[0, -1.02, 0]} receiveShadow>
        <cylinderGeometry args={[1.18, 1.34, 0.08, 96]} />
        <meshStandardMaterial color="#070707" roughness={0.6} metalness={0.1} />
      </mesh>
      <group ref={orbit}>
        <mesh ref={ring} position={[0, -0.04, 0.02]}>
          <torusGeometry args={[1.92, 0.018, 12, 160]} />
          <meshStandardMaterial color="#f2cc77" emissive="#d7b56d" emissiveIntensity={1.9} roughness={0.12} metalness={1} />
        </mesh>
        <mesh position={[0, -0.04, 0.02]} rotation={[0.45, 0.9, 0]}>
          <torusGeometry args={[1.62, 0.012, 12, 160]} />
          <meshStandardMaterial color="#fff1bf" emissive="#f2cc77" emissiveIntensity={1.5} roughness={0.12} metalness={1} />
        </mesh>
        <mesh position={[0, -0.04, 0.02]} rotation={[0.18, -0.85, 0.3]}>
          <torusGeometry args={[2.15, 0.008, 12, 160]} />
          <meshStandardMaterial color="#8b1f33" emissive="#8b1f33" emissiveIntensity={1.15} roughness={0.18} metalness={0.8} />
        </mesh>
      </group>
    </group>
  );
}

export function HandbagScene() {
  return (
    <Canvas
      shadows
      camera={{ position: [0, 0.1, 7.2], fov: 38 }}
      gl={{ antialias: true, alpha: true }}
      className="h-full w-full"
      style={{ width: "100%", height: "100%" }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={1.35} />
        <spotLight position={[-2.8, 4.5, 3.5]} angle={0.48} penumbra={0.5} intensity={8.5} castShadow />
        <pointLight position={[2.8, 1.1, 2.1]} intensity={8.4} color="#f2cc77" />
        <pointLight position={[-2.6, -0.6, 2.4]} intensity={5.4} color="#8b1f33" />
        <pointLight position={[0, 0.4, 3.2]} intensity={3.8} color="#fff2cf" />
        <mesh position={[0, 0, -0.4]}>
          <torusKnotGeometry args={[0.42, 0.025, 120, 12]} />
          <meshStandardMaterial color="#f2cc77" emissive="#d7b56d" emissiveIntensity={1.2} metalness={1} roughness={0.18} />
        </mesh>
        <BagModel />
      </Suspense>
    </Canvas>
  );
}
