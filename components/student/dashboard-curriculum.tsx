import Link from "next/link";
import { ModuleCatalogCardView } from "@/components/student/module-catalog-card";
import type { DashboardCurriculumYearGroup } from "@/lib/curriculum/module-catalog-cards";

/**
 * Dashboard "Your curriculum" preview: 2–3 catalog cards per year band.
 */
export function DashboardCurriculum({
  groups,
}: {
  groups: DashboardCurriculumYearGroup[];
}) {
  if (groups.length === 0) {
    return (
      <p className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 text-sm text-[var(--muted)]">
        No curriculum modules are available in this build yet.
      </p>
    );
  }

  return (
    <div className="min-w-0 space-y-10">
      {groups.map((group) => (
        <section
          key={group.band}
          aria-labelledby={`dashboard-year-${group.band}`}
          className="min-w-0"
        >
          <h3
            id={`dashboard-year-${group.band}`}
            className="font-[family-name:var(--font-display)] text-xl tracking-tight text-[var(--foreground)]"
          >
            {group.label}
          </h3>
          {group.description ? (
            <p className="mb-4 mt-1 max-w-3xl text-sm leading-6 text-[var(--muted)]">
              {group.description}
            </p>
          ) : (
            <div className="mb-4" />
          )}
          <ul className="grid list-none gap-3 p-0 md:grid-cols-2">
            {group.cards.map((mod) => (
              <li key={mod.id} className="min-w-0">
                <ModuleCatalogCardView mod={mod} />
              </li>
            ))}
          </ul>
        </section>
      ))}
      <p className="pt-1">
        <Link
          href="/modules"
          className="inline-flex min-h-11 items-center text-sm text-[var(--brand-strong)] underline underline-offset-2"
        >
          Browse all modules
        </Link>
      </p>
    </div>
  );
}
