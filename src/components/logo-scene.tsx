'use client';

import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import { GTAviceLogo } from './logo-wordmark';
import { RimLights, Floor, Stars, CameraSetup } from './logo-scene-meshes';

/** Full 3D canvas scene for the GTAvice logo */
export function LogoScene() {
  return (
    <div className="relative w-full" style={{ height: 'clamp(340px, 55vh, 580px)' }}>
      <span className="sr-only">
        Interactive 3D model of the GTAvice logo. Drag to orbit, scroll to zoom, right-click to pan.
      </span>

      <Canvas shadows dpr={[1, 2]} gl={{ antialias: true, alpha: false }} className="bg-background">
        <CameraSetup />
        <RimLights />
        <Stars />
        <Suspense fallback={null}>
          <Floor />
          <GTAviceLogo />
          <Environment preset="night" />
        </Suspense>
        <OrbitControls
          enableDamping
          dampingFactor={0.08}
          minPolarAngle={0.3}
          maxPolarAngle={Math.PI * 0.65}
          minDistance={3}
          maxDistance={14}
        />
      </Canvas>
    </div>
  );
}
