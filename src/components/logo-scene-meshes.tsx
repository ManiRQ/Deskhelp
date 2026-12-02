'use client';

import { useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

// Three.js colours mapped from design tokens (CSS vars can't reach WebGL)
const CYAN_LIGHT = '#22d3ee'; // --neon-cyan
const MAGENTA_LIGHT = '#e879f9'; // --neon-magenta
const PURPLE_LIGHT = '#7c3aed'; // --color-primary
const FLOOR_COLOR = '#0b0b1a'; // --background
const SHADOW_COLOR = '#6d28d9'; // --color-primary (mid)
const STAR_COLOR = '#a78bfa'; // --color-secondary

/** Neon accent rim lights */
export function RimLights() {
  return (
    <>
      <pointLight position={[-5, 3, 2]} color={CYAN_LIGHT} intensity={18} distance={14} />
      <pointLight position={[5, 2, 2]} color={MAGENTA_LIGHT} intensity={16} distance={14} />
      <pointLight position={[0, -1, -4]} color={PURPLE_LIGHT} intensity={12} distance={10} />
      <directionalLight position={[0, 6, 6]} intensity={1.4} />
      <ambientLight intensity={0.15} />
    </>
  );
}

/** Subtle reflective floor */
export function Floor() {
  return (
    <>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.5, 0]} receiveShadow>
        <planeGeometry args={[24, 24]} />
        <meshStandardMaterial
          color={FLOOR_COLOR}
          metalness={0.8}
          roughness={0.3}
          envMapIntensity={0.6}
        />
      </mesh>
      <ContactShadows
        position={[0, -1.5, 0]}
        opacity={0.6}
        scale={12}
        blur={2.5}
        far={3}
        color={SHADOW_COLOR}
      />
    </>
  );
}

// Star positions: static, computed once at module load.
const STAR_COUNT = 400;
const STAR_POSITIONS = (() => {
  const arr = new Float32Array(STAR_COUNT * 3);
  for (let i = 0; i < STAR_COUNT; i++) {
    arr[i * 3 + 0] = (Math.random() - 0.5) * 40;
    arr[i * 3 + 1] = (Math.random() - 0.5) * 20;
    arr[i * 3 + 2] = -8 - Math.random() * 10;
  }
  return arr;
})();

/** Particle starfield */
export function Stars() {
  const pointsRef = useRef<THREE.Points>(null);
  useFrame(({ clock }) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.z = clock.getElapsedTime() * 0.015;
  });
  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[STAR_POSITIONS, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.04} color={STAR_COLOR} sizeAttenuation transparent opacity={0.7} />
    </points>
  );
}

/** Camera initial position */
export function CameraSetup() {
  const { camera } = useThree();
  useEffect(() => {
    camera.position.set(0, 0.8, 7);
    camera.lookAt(0, 0, 0);
  }, [camera]);
  return null;
}
