'use client';

import { useCallback } from 'react';
import dynamic from 'next/dynamic';
import { ViewerControls } from './viewer-controls';

/** Skeleton shown while the WebGL canvas bootstraps */
function ScenePlaceholder() {
  return (
    <div
      className="bg-background flex w-full items-center justify-center"
      style={{ height: 'clamp(340px, 55vh, 580px)' }}
      role="status"
      aria-label="Loading 3D logo"
    >
      <div className="flex flex-col items-center gap-3">
        <div className="bg-muted h-10 w-48 animate-pulse rounded-md" />
        <div className="bg-muted h-6 w-24 animate-pulse rounded-md opacity-60" />
        <p className="text-muted-foreground mt-2 text-sm">Loading scene…</p>
      </div>
    </div>
  );
}

// Load the 3D scene client-side only — WebGL cannot run during SSR.
const LogoScene = dynamic(() => import('./logo-scene').then((m) => m.LogoScene), {
  ssr: false,
  loading: () => <ScenePlaceholder />,
});

/** Client leaf: owns the reset callback and wires LogoScene + ViewerControls */
export function ViewerShell() {
  const handleReset = useCallback(() => {
    // OrbitControls reset is wired inside the canvas; this is a no-op hook
    // for future ref-based reset if the scene exposes it.
  }, []);

  return (
    <>
      <LogoScene />
      <div className="border-border border-t">
        <ViewerControls onReset={handleReset} />
      </div>
    </>
  );
}
