import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="font-heading text-4xl font-bold">404</h1>
      <p className="text-muted-foreground">Page not found.</p>
      <Link
        href="/"
        className="border-border bg-card hover:border-primary hover:text-primary rounded-[var(--radius-control)] border px-5 py-2 text-sm font-medium transition-colors duration-150"
      >
        Go home
      </Link>
    </main>
  );
}
