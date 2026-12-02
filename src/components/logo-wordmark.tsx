'use client';

import { useRef, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text3D } from '@react-three/drei';
import * as THREE from 'three';

// Three.js material colours mapped from design tokens
// (CSS vars can't be passed to WebGL — these are the token values)
const GTA_COLOR = '#a855f7'; // --color-primary
const GTA_EMISSIVE = '#6d28d9'; // --color-primary (darker)
const VICE_COLOR = '#e879f9'; // --neon-magenta
const VICE_EMISSIVE = '#be185d'; // --neon-magenta (darker)

const FONT_PATH = '/fonts/helvetiker_bold.typeface.json';

/** Animated 3D wordmark for GTAvice */
export function GTAviceLogo() {
  const groupRef = useRef<THREE.Group>(null);
  const [prefersReduced, setPrefersReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (e: MediaQueryListEvent) => setPrefersReduced(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useFrame(({ clock }) => {
    if (!groupRef.current || prefersReduced) return;
    const t = clock.getElapsedTime();
    groupRef.current.rotation.y = Math.sin(t * 0.25) * 0.15;
    groupRef.current.position.y = Math.sin(t * 0.4) * 0.04;
  });

  return (
    <group ref={groupRef}>
      {/* GTA part – bright purple/violet */}
      <Text3D
        font={FONT_PATH}
        size={1}
        height={0.32}
        bevelEnabled
        bevelThickness={0.04}
        bevelSize={0.02}
        bevelSegments={6}
        curveSegments={12}
        position={[-3.8, 0, 0]}
        letterSpacing={0.05}
      >
        GTA
        <meshStandardMaterial
          color={GTA_COLOR}
          metalness={0.6}
          roughness={0.2}
          emissive={GTA_EMISSIVE}
          emissiveIntensity={0.4}
        />
      </Text3D>

      {/* vice part – lower, neon magenta */}
      <Text3D
        font={FONT_PATH}
        size={0.68}
        height={0.24}
        bevelEnabled
        bevelThickness={0.03}
        bevelSize={0.015}
        bevelSegments={6}
        curveSegments={12}
        position={[0.1, -0.52, 0.08]}
        letterSpacing={0.04}
      >
        vice
        <meshStandardMaterial
          color={VICE_COLOR}
          metalness={0.5}
          roughness={0.25}
          emissive={VICE_EMISSIVE}
          emissiveIntensity={0.5}
        />
      </Text3D>
    </group>
  );
}
