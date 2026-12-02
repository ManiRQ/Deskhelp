'use client';

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="font-heading text-destructive text-2xl font-bold">Something went wrong</h1>
      <p className="text-muted-foreground max-w-sm text-sm">
        {error.message || 'The 3D scene could not be loaded. Please try again.'}
      </p>
      <button
        type="button"
        onClick={reset}
        className="border-border bg-card hover:border-primary hover:text-primary rounded-[var(--radius-control)] border px-5 py-2 text-sm font-medium transition-colors duration-150"
      >
        Try again
      </button>
    </main>
  );
}
