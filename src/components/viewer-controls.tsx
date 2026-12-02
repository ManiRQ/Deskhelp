'use client';

import { useState, useCallback } from 'react';

interface ViewerControlsProps {
  onReset: () => void;
}

export function ViewerControls({ onReset }: ViewerControlsProps) {
  const [resetting, setResetting] = useState(false);

  const handleReset = useCallback(() => {
    setResetting(true);
    onReset();
    setTimeout(() => setResetting(false), 400);
  }, [onReset]);

  return (
    <div className="flex items-center justify-between gap-4 px-4 py-3">
      {/* Interaction hint */}
      <p className="text-muted-foreground text-sm">
        <span className="hidden sm:inline">Drag to orbit · Scroll to zoom · Right-drag to pan</span>
        <span className="sm:hidden">Drag to orbit · Pinch to zoom</span>
      </p>

      {/* Controls */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={handleReset}
          disabled={resetting}
          aria-label="Reset camera to default view"
          className="border-border bg-card text-foreground hover:border-primary hover:text-primary rounded-[var(--radius-control)] border px-4 py-2 text-sm font-medium transition-colors duration-150 active:scale-[0.98] disabled:opacity-50"
        >
          {resetting ? 'Resetting…' : 'Reset view'}
        </button>
      </div>
    </div>
  );
}
