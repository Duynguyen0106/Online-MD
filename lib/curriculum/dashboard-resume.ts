import type { Lesson, Module, Phase, StudentState } from "@/lib/types/domain";
import { markRecommendedStartingPoints } from "@/lib/copy/student";

export type DashboardResumeTarget = {
  lesson: Lesson;
  moduleTitle: string;
  href: string;
  /** Present when resolved from real progress timestamps. */
  lastAccessedAt: string | null;
  mode: "resume" | "start";
};

function activityStamp(progress: StudentState["lessonProgress"][string]): string | null {
  const candidates = [progress.updatedAt, progress.startedAt].filter(
    (s): s is string => typeof s === "string" && s.length > 0,
  );
  let best: { iso: string; ms: number } | null = null;
  for (const iso of candidates) {
    const ms = Date.parse(iso);
    if (Number.isNaN(ms)) continue;
    if (!best || ms > best.ms) best = { iso, ms };
  }
  return best?.iso ?? null;
}

/**
 * Most recently touched lesson from existing StudentState timestamps.
 * Does not invent access history.
 */
export function findLastAccessedLesson(
  lessons: Lesson[],
  state: StudentState,
): { lesson: Lesson; accessedAt: string } | null {
  const byId = new Map(lessons.map((l) => [l.id, l]));
  let best: { lesson: Lesson; accessedAt: string; ms: number } | null = null;

  for (const [lessonId, progress] of Object.entries(state.lessonProgress)) {
    const lesson = byId.get(lessonId);
    if (!lesson || lesson.status !== "published") continue;
    const accessedAt = activityStamp(progress);
    if (!accessedAt) continue;
    const ms = Date.parse(accessedAt);
    if (Number.isNaN(ms)) continue;
    if (!best || ms > best.ms) best = { lesson, accessedAt, ms };
  }
  return best ? { lesson: best.lesson, accessedAt: best.accessedAt } : null;
}

/** First published lesson in catalog sequence for a module. */
export function firstPublishedLesson(mod: Module): Lesson | null {
  const published = mod.lessons
    .filter((l) => l.status === "published")
    .slice()
    .sort((a, b) => a.sequence - b.sequence);
  return published[0] ?? null;
}

/**
 * Cold-start target: Lesson 1 of the recommended starting module
 * (same year-band rule as /modules catalog).
 */
export function recommendedStartLesson(phases: Phase[]): {
  lesson: Lesson;
  moduleTitle: string;
} | null {
  const cards = phases.flatMap((phase) =>
    phase.modules
      .filter((m) => m.status === "published")
      .map((mod) => ({
        id: mod.id,
        phaseKind: phase.phaseKind,
        isCoreClerkship: mod.isCoreClerkship,
        mod,
      })),
  );
  const marked = markRecommendedStartingPoints(cards);
  const recommended = marked.find((c) => c.isRecommendedStart);
  if (!recommended) return null;
  const lesson = firstPublishedLesson(recommended.mod);
  if (!lesson) return null;
  return { lesson, moduleTitle: recommended.mod.title };
}

export function resolveDashboardResumeTarget(
  lessons: Lesson[],
  modules: Module[],
  phases: Phase[],
  state: StudentState,
): DashboardResumeTarget | null {
  const moduleByLesson = new Map<string, Module>();
  for (const mod of modules) {
    for (const lesson of mod.lessons) {
      moduleByLesson.set(lesson.id, mod);
    }
  }

  const last = findLastAccessedLesson(lessons, state);
  if (last) {
    const mod = moduleByLesson.get(last.lesson.id);
    return {
      lesson: last.lesson,
      moduleTitle: mod?.title ?? "",
      href: `/lessons/${last.lesson.id}`,
      lastAccessedAt: last.accessedAt,
      mode: "resume",
    };
  }

  const start = recommendedStartLesson(phases);
  if (!start) return null;
  return {
    lesson: start.lesson,
    moduleTitle: start.moduleTitle,
    href: `/lessons/${start.lesson.id}`,
    lastAccessedAt: null,
    mode: "start",
  };
}

/** Student-facing date for real ISO timestamps only. */
export function formatLastAccessedDate(iso: string): string | null {
  const ms = Date.parse(iso);
  if (Number.isNaN(ms)) return null;
  return new Date(ms).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function lessonActivityIso(
  state: StudentState,
  lessonId: string,
): string | null {
  const progress = state.lessonProgress[lessonId];
  if (!progress) return null;
  return activityStamp(progress);
}
