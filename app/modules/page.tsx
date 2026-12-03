import { AppShell } from "@/components/shared/app-shell";
import { ModuleCatalogBrowser } from "@/components/student/module-catalog-browser";
import type { ModuleCatalogCard } from "@/components/student/module-catalog";
import { ModuleCatalogTrustStrip } from "@/components/student/module-catalog-trust";
import { PreviewModeBanner } from "@/components/student/preview-mode-banner";
import {
  buildLessonMeta,
  formatLearnerLevel,
} from "@/lib/curriculum/content-metadata";
import { getPhases } from "@/lib/curriculum/accessors";
import {
  formatDifficultyBand,
  markRecommendedStartingPoints,
  moduleDescription,
} from "@/lib/copy/student";
import { readStudentState } from "@/lib/demo/store";

export default async function ModulesIndexPage() {
  const [phases, state] = await Promise.all([getPhases(), readStudentState()]);

  // Preserve curriculum phase → module order; recommended starts use that order only.
  const unorderedCards: ModuleCatalogCard[] = phases.flatMap((phase) =>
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
      // Only surface difficulty when a real 1–5 tag exists on lesson metadata.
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
        rated.length > 0 ? formatDifficultyBand(median(rated)) : null;

      return {
        id: mod.id,
        title: mod.title,
        objective: moduleDescription(mod.id, mod.description),
        topicArea: phase.name,
        estimatedMinutes: estimatedMinutes > 0 ? estimatedMinutes : null,
        boardRelevance: formatLearnerLevel(meta.learnerLevel),
        difficultyLabel,
        progressState: mp?.state,
        percentComplete: mp?.percentComplete ?? 0,
        lessonCount: mod.lessons.length,
        isCoreClerkship: mod.isCoreClerkship,
        phaseKind: phase.phaseKind,
        // TODO: Wire prerequisiteIds when module prerequisite data exists in the curriculum.
      };
    }),
  );
  const cards = markRecommendedStartingPoints(unorderedCards);

  return (
    <AppShell title="Curriculum modules" framing="preview">
      <PreviewModeBanner />
      <p className="mb-8 max-w-3xl text-base leading-7 text-[var(--muted)]">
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
      <ModuleCatalogBrowser cards={cards} />
      <ModuleCatalogTrustStrip />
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
