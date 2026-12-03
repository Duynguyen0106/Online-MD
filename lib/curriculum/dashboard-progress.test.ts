import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { buildDashboardProgressStats } from "@/lib/curriculum/dashboard-progress";
import { getAllModules } from "@/lib/curriculum/accessors";
import type { StudentState } from "@/lib/types/domain";

function emptyState(): StudentState {
  return {
    userId: "user-student-1",
    lessonProgress: {},
    moduleProgress: {},
    quizAttempts: [],
    examAttempts: [],
    cardReviews: {},
    qbankAttempts: [],
    caseAttempts: [],
    tutorThreads: [],
  };
}

describe("buildDashboardProgressStats", () => {
  it("returns honest empty state when no progress exists", async () => {
    const modules = await getAllModules();
    const stats = buildDashboardProgressStats(emptyState(), modules);
    assert.equal(stats.hasProgress, false);
    assert.equal(stats.lessonsCompleted, 0);
    assert.equal(stats.modulesCompleted, 0);
    assert.equal(stats.assessmentsPassed, 0);
    assert.equal(stats.nextMilestone, null);
    assert.ok(stats.lessonsTotal > 0);
    assert.ok(stats.modulesTotal > 0);
  });

  it("counts mastered lessons/modules and builds a milestone", async () => {
    const modules = await getAllModules();
    const published = modules.filter((m) => m.status === "published");
    const first = published[0];
    assert.ok(first);
    const lessons = first.lessons.filter((l) => l.status === "published");
    assert.ok(lessons.length >= 2);

    const state = emptyState();
    state.lessonProgress[lessons[0]!.id] = {
      lessonId: lessons[0]!.id,
      state: "mastered",
      viewedBlockIds: ["a"],
      lastFormativeScore: 1,
      updatedAt: "2026-01-01T00:00:00.000Z",
      masteredAt: "2026-01-01T00:00:00.000Z",
    };
    state.moduleProgress[first.id] = {
      moduleId: first.id,
      state: "in_progress",
      percentComplete: 0.1,
    };

    const stats = buildDashboardProgressStats(state, modules);
    assert.equal(stats.hasProgress, true);
    assert.equal(stats.lessonsCompleted, 1);
    assert.equal(stats.modulesCompleted, 0);
    assert.equal(stats.assessmentsPassed, 1);
    assert.match(
      stats.nextMilestone ?? "",
      new RegExp(`${lessons.length - 1} lessons? to finish ${first.title}`),
    );
  });
});
