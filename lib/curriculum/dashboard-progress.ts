import type { Lesson, Module, StudentState } from "@/lib/types/domain";

export type DashboardProgressStats = {
  hasProgress: boolean;
  lessonsCompleted: number;
  lessonsTotal: number;
  modulesCompleted: number;
  modulesTotal: number;
  assessmentsPassed: number;
  assessmentsTotal: number;
  /** Honest next milestone from catalog order + real progress; null if complete/empty. */
  nextMilestone: string | null;
};

function publishedLessons(modules: Module[]): Lesson[] {
  return modules.flatMap((m) =>
    m.lessons.filter((l) => l.status === "published"),
  );
}

function hasAnyProgress(state: StudentState): boolean {
  return (
    Object.keys(state.lessonProgress).length > 0 ||
    Object.keys(state.moduleProgress).length > 0 ||
    state.quizAttempts.length > 0 ||
    state.examAttempts.length > 0
  );
}

/**
 * Operational dashboard stats from existing StudentState only.
 * Does not invent streaks, hours, or deadlines.
 */
export function buildDashboardProgressStats(
  state: StudentState,
  modules: Module[],
): DashboardProgressStats {
  const publishedModules = modules.filter((m) => m.status === "published");
  const lessons = publishedLessons(publishedModules);

  const lessonsCompleted = lessons.filter(
    (l) => state.lessonProgress[l.id]?.state === "mastered",
  ).length;

  const modulesCompleted = publishedModules.filter(
    (m) => state.moduleProgress[m.id]?.state === "mastered",
  ).length;

  // Assessments = lesson formative quizzes (score meets threshold) + module exams passed.
  const quizableLessons = lessons.filter((l) => l.quizQuestionIds.length > 0);
  const formativePassed = quizableLessons.filter((l) => {
    const score = state.lessonProgress[l.id]?.lastFormativeScore;
    return typeof score === "number" && score >= l.quizPassThreshold;
  }).length;

  const examModules = publishedModules.filter((m) => Boolean(m.exam));
  const examsPassed = examModules.filter((m) =>
    state.examAttempts.some(
      (a) =>
        a.moduleId === m.id && a.status === "submitted" && a.passed === true,
    ),
  ).length;

  const assessmentsPassed = formativePassed + examsPassed;
  const assessmentsTotal = quizableLessons.length + examModules.length;

  let nextMilestone: string | null = null;
  if (hasAnyProgress(state)) {
    const nextMod = publishedModules.find(
      (m) => state.moduleProgress[m.id]?.state !== "mastered",
    );
    if (nextMod) {
      const remaining = nextMod.lessons.filter(
        (l) =>
          l.status === "published" &&
          state.lessonProgress[l.id]?.state !== "mastered",
      ).length;
      const examNeeded =
        Boolean(nextMod.exam) &&
        !state.examAttempts.some(
          (a) =>
            a.moduleId === nextMod.id &&
            a.status === "submitted" &&
            a.passed === true,
        );
      if (remaining > 0) {
        nextMilestone = `${remaining} lesson${remaining === 1 ? "" : "s"} to finish ${nextMod.title}`;
      } else if (examNeeded) {
        nextMilestone = `Pass the module assessment to finish ${nextMod.title}`;
      }
    }
  }

  return {
    hasProgress: hasAnyProgress(state),
    lessonsCompleted,
    lessonsTotal: lessons.length,
    modulesCompleted,
    modulesTotal: publishedModules.length,
    assessmentsPassed,
    assessmentsTotal,
    nextMilestone,
  };
}
