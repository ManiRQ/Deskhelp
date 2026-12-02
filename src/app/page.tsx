import { ViewerShell } from '@/components/viewer-shell';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-0 px-4 py-8">
      {/* Header */}
      <header className="mb-6 flex flex-col items-center gap-2 text-center">
        <div className="mb-1 flex items-center gap-2">
          <span
            aria-hidden="true"
            className="text-neon-cyan text-xs font-semibold tracking-widest uppercase"
          >
            3D Logo
          </span>
        </div>
        <h1 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl">
          <span className="text-primary">GTA</span>
          <span className="text-neon-magenta">vice</span>
        </h1>
        <p className="text-muted-foreground max-w-xs text-sm">
          Interactive 3D model — drag, zoom, and explore the logo from every angle.
        </p>
      </header>

      {/* 3D Viewer card */}
      <section
        aria-label="GTAvice 3D logo viewer"
        className="border-border bg-card w-full max-w-3xl overflow-hidden rounded-[var(--radius-container)] border shadow-lg"
      >
        {/* Neon top accent bar — colours from theme tokens via CSS utility */}
        <div aria-hidden="true" className="neon-gradient-bar h-1 w-full" />
        <ViewerShell />
      </section>

      {/* Footer tag */}
      <footer className="text-muted-foreground mt-8 text-xs">
        Built with React Three Fiber · Three.js r <span className="tabular-nums">187</span>
      </footer>
    </main>
  );
}
