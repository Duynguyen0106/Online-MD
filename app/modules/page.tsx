import { AppShell } from "@/components/shared/app-shell";
import {
  ModuleCatalog,
  type ModuleCatalogCard,
} from "@/components/student/module-catalog";
import {
  buildLessonMeta,
  formatLearnerLevel,
} from "@/lib/curriculum/content-metadata";
import { getPhases } from "@/lib/curriculum/accessors";
import { moduleDescription } from "@/lib/copy/student";
import { readStudentState } from "@/lib/demo/store";

export default async function ModulesIndexPage() {
  const [phases, state] = await Promise.all([getPhases(), readStudentState()]);

  const cards: ModuleCatalogCard[] = phases.flatMap((phase) =>
    phase.modules.map((mod) => {
      const mp = state.moduleProgress[mod.id];
      const estimatedMinutes = mod.lessons.reduce(
        (sum, l) => sum + (l.estimatedMinutes || 0),
        0,
      );
      const sampleLesson = mod.lessons[0];
      const meta = buildLessonMeta({
        lessonId: sampleLesson?.id ?? mod.id,
        moduleId: mod.id,
        title: sampleLesson?.title ?? mod.title,
        phaseKind: phase.phaseKind,
        isCoreClerkship: mod.isCoreClerkship,
      });
      // Only surface numeric difficulty when already present on metadata overrides.
      const rated = mod.lessons
        .map((l) =>
          buildLessonMeta({
            lessonId: l.id,
            moduleId: mod.id,
            title: l.title,
            phaseKind: phase.phaseKind,
            isCoreClerkship: mod.isCoreClerkship,
          }).difficulty,
        )
        .filter((d): d is 1 | 2 | 3 | 4 | 5 => typeof d === "number");
      const difficultyLabel =
        rated.length > 0
          ? `Internal estimate ${median(rated)}/5 (from tagged lessons)`
          : null;

      return {
        id: mod.id,
        title: mod.title,
        objective: moduleDescription(mod.id, mod.description),
        topicArea: phase.name,
        estimatedMinutes: estimatedMinutes > 0 ? estimatedMinutes : null,
        studyStage: formatLearnerLevel(meta.learnerLevel),
        difficultyLabel,
        progressState: mp?.state,
        percentComplete: mp?.percentComplete ?? 0,
        lessonCount: mod.lessons.length,
        isCoreClerkship: mod.isCoreClerkship,
      };
    }),
  );

  return (
    <AppShell title="Curriculum modules">
      <p className="-mt-4 mb-8 max-w-3xl text-sm leading-6 text-[var(--muted)]">
        Browse every module in the program. Open a module for lessons,
        assessments, and detailed progress. Direct links to{" "}
        <code className="rounded bg-[var(--surface-2)] px-1 py-0.5 text-xs">
          /modules
        </code>{" "}
        and{" "}
        <code className="rounded bg-[var(--surface-2)] px-1 py-0.5 text-xs">
          /modules/[id]
        </code>{" "}
        are supported.
      </p>
      <ModuleCatalog cards={cards} />
    </AppShell>
  );
}

function median(values: number[]): number {
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  if (sorted.length % 2 === 0) {
    return Math.round((sorted[mid - 1]! + sorted[mid]!) / 2);
  }
  return sorted[mid]!;
}
