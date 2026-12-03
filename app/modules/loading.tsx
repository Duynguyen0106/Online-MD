export default function ModulesLoading() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-2 h-8 w-56 animate-pulse rounded-md bg-[var(--surface-2)]" />
      <div className="mb-8 h-4 max-w-xl animate-pulse rounded-md bg-[var(--surface-2)]" />
      <div className="grid gap-3 md:grid-cols-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="h-48 animate-pulse rounded-xl border border-[var(--border)] bg-[var(--surface)]"
          />
        ))}
      </div>
      <p className="mt-6 text-sm text-[var(--muted)]">Loading modules…</p>
    </div>
  );
}
