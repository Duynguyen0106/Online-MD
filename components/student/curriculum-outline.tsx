import Link from "next/link";
import { Badge, ProgressBar } from "@/components/ui/badge";
import { formatProgressState, moduleDescription } from "@/lib/copy/student";
import { percent } from "@/lib/utils";

export type CurriculumOutlineModule = {
  id: string;
  title: string;
  description?: string;
  isCoreClerkship?: boolean;
  progressState?: string;
  percentComplete?: number;
};

export type CurriculumOutlinePhase = {
  id: string;
  name: string;
  description?: string;
  modules: CurriculumOutlineModule[];
};

export function CurriculumOutline({
  phases,
}: {
  phases: CurriculumOutlinePhase[];
}) {
  if (phases.length === 0) {
    return (
      <p className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 text-sm text-[var(--muted)]">
        No curriculum modules are available in this build yet.
      </p>
    );
  }

  return (
    <div className="space-y-10">
      {phases.map((phase) => (
        <section key={phase.id}>
          <h2 className="font-[family-name:var(--font-display)] text-2xl">
            {phase.name}
          </h2>
          {phase.description ? (
            <p className="mb-4 max-w-3xl text-sm leading-6 text-[var(--muted)]">
              {phase.description}
            </p>
          ) : (
            <div className="mb-4" />
          )}
          <div className="grid gap-3 md:grid-cols-2">
            {phase.modules.map((mod) => (
              <Link
                key={mod.id}
                href={`/modules/${mod.id}`}
                className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 transition hover:-translate-y-0.5 hover:border-[var(--brand)]"
              >
                <div className="mb-2 flex items-center justify-between gap-2">
                  <h3 className="font-medium">{mod.title}</h3>
                  <Badge>{formatProgressState(mod.progressState)}</Badge>
                </div>
                <p className="mb-3 text-sm text-[var(--muted)]">
                  {moduleDescription(mod.id, mod.description)}
                </p>
                <ProgressBar value={mod.percentComplete ?? 0} />
                <p className="mt-2 text-xs text-[var(--muted)]">
                  {percent(mod.percentComplete ?? 0)} complete
                  {mod.isCoreClerkship ? " · clinical rotation" : ""}
                </p>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
