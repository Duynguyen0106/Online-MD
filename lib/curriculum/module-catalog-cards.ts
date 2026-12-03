import type { ModuleCatalogCard } from "@/components/student/module-catalog";
import {
  formatDifficultyBand,
  markRecommendedStartingPoints,
  moduleDescription,
  moduleYearBand,
} from "@/lib/copy/student";
import {
  buildLessonMeta,
  formatLearnerLevel,
} from "@/lib/curriculum/content-metadata";
import type { Phase, StudentState } from "@/lib/types/domain";

/**
 * Build catalog cards in curriculum phase → module order.
 * Recommended starts use that order only (no invented sequencing).
 */
export function buildModuleCatalogCards(
  phases: Phase[],
  state: StudentState,
): ModuleCatalogCard[] {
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
  return markRecommendedStartingPoints(unorderedCards);
}

export type DashboardCurriculumYearGroup = {
  band: "1-2" | "3-4";
  label: string;
  /** Phase blurb when it adds information beyond the year heading. */
  description: string | null;
  cards: ModuleCatalogCard[];
};

const YEAR_LABELS: Record<"1-2" | "3-4", string> = {
  "1-2": "Years 1–2",
  "3-4": "Years 3–4",
};

/**
 * Pick 2–3 modules per year band from existing catalog order.
 * Does not invent sequencing beyond phase/module order + recommended starts.
 */
export function selectDashboardCurriculumByYear(
  cards: ModuleCatalogCard[],
  phases: Phase[],
  limitPerBand = 3,
): DashboardCurriculumYearGroup[] {
  const capped = Math.max(2, Math.min(3, limitPerBand));
  const descriptionByBand = new Map<"1-2" | "3-4", string>();
  for (const phase of phases) {
    const band = moduleYearBand({
      phaseKind: phase.phaseKind,
      isCoreClerkship: phase.modules.some((m) => m.isCoreClerkship),
    });
    if (!descriptionByBand.has(band) && phase.description?.trim()) {
      descriptionByBand.set(band, phase.description.trim());
    }
  }

  const bands: Array<"1-2" | "3-4"> = ["1-2", "3-4"];
  const groups: DashboardCurriculumYearGroup[] = [];

  for (const band of bands) {
    const inBand = cards.filter((card) => moduleYearBand(card) === band);
    if (inBand.length === 0) continue;
    const label = YEAR_LABELS[band];
    const rawDescription = descriptionByBand.get(band) ?? null;
    // Drop blurbs that only restate the year heading.
    const description =
      rawDescription && !isRedundantYearDescription(rawDescription, label)
        ? rawDescription
        : null;
    groups.push({
      band,
      label,
      description,
      cards: inBand.slice(0, Math.min(capped, inBand.length)),
    });
  }

  return groups;
}

function isRedundantYearDescription(description: string, label: string): boolean {
  const normalized = description.trim().toLowerCase();
  const heading = label.trim().toLowerCase();
  return normalized === heading || normalized === `${heading}.`;
}

function median(values: number[]): number {
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  if (sorted.length % 2 === 0) {
    return Math.round((sorted[mid - 1]! + sorted[mid]!) / 2);
  }
  return sorted[mid]!;
}
