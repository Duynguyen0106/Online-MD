import Link from "next/link";
import { AppShell } from "@/components/shared/app-shell";
import { getClinicalCases } from "@/lib/curriculum/accessors";

export default function CasesIndexPage() {
  const cases = getClinicalCases();
  return (
    <AppShell title="Clinical cases">
      {cases.length === 0 ? (
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <h2 className="mb-2 font-[family-name:var(--font-display)] text-xl">
            No clinical cases yet
          </h2>
          <p className="text-sm text-[var(--muted)]">
            No cases are published yet.
          </p>
        </div>
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          {cases.map((c) => (
            <Link
              key={c.id}
              href={`/cases/${c.id}`}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 transition hover:-translate-y-0.5 hover:border-[var(--brand)]"
            >
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <h2 className="font-medium">{c.title}</h2>
                {c.format === "progressive" ? (
                  <span className="rounded-md border border-[var(--border)] px-2 py-0.5 text-xs uppercase tracking-wide text-[var(--muted)]">
                    Progressive
                  </span>
                ) : null}
              </div>
              <p className="line-clamp-3 text-sm text-[var(--muted)]">
                {c.summary ?? c.presentationMd}
              </p>
            </Link>
          ))}
        </div>
      )}
    </AppShell>
  );
}
