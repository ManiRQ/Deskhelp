export default function Loading() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-4">
      <div className="flex flex-col items-center gap-3">
        <div className="bg-muted h-10 w-48 animate-pulse rounded-md" />
        <div className="bg-muted h-6 w-24 animate-pulse rounded-md opacity-60" />
      </div>
      <p className="text-muted-foreground text-sm" role="status">
        Loading GTAvice 3D logo…
      </p>
    </main>
  );
}
