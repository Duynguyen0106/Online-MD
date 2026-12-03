import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  findLastAccessedLesson,
  resolveDashboardResumeTarget,
  recommendedStartLesson,
} from "@/lib/curriculum/dashboard-resume";
import { getAllLessons, getAllModules, getPhases } from "@/lib/curriculum/accessors";
import type { StudentState } from "@/lib/types/domain";
import { lessonActionLabel } from "@/lib/copy/student";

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

describe("dashboard resume target", () => {
  it("cold-starts at Lesson 1 of the recommended module", async () => {
    const [lessons, modules, phases] = await Promise.all([
      getAllLessons(),
      getAllModules(),
      getPhases(),
    ]);
    const target = resolveDashboardResumeTarget(
      lessons,
      modules,
      phases,
      emptyState(),
    );
    const expected = recommendedStartLesson(phases);
    assert.ok(target && expected);
    assert.equal(target.mode, "start");
    assert.equal(target.lesson.id, expected.lesson.id);
    assert.equal(target.moduleTitle, expected.moduleTitle);
    assert.equal(target.lastAccessedAt, null);
  });

  it("resumes the most recently updated lesson when progress exists", async () => {
    const lessons = await getAllLessons();
    const modules = await getAllModules();
    const phases = await getPhases();
    const a = lessons.find((l) => l.status === "published");
    const b = lessons.find((l) => l.status === "published" && l.id !== a?.id);
    assert.ok(a && b);
    const state = emptyState();
    state.lessonProgress[a.id] = {
      lessonId: a.id,
      state: "in_progress",
      viewedBlockIds: ["x"],
      startedAt: "2026-01-01T10:00:00.000Z",
      updatedAt: "2026-01-01T10:00:00.000Z",
    };
    state.lessonProgress[b.id] = {
      lessonId: b.id,
      state: "in_progress",
      viewedBlockIds: ["y"],
      startedAt: "2026-01-02T10:00:00.000Z",
      updatedAt: "2026-01-03T12:00:00.000Z",
    };
    const last = findLastAccessedLesson(lessons, state);
    assert.equal(last?.lesson.id, b.id);
    const target = resolveDashboardResumeTarget(lessons, modules, phases, state);
    assert.equal(target?.mode, "resume");
    assert.equal(target?.lesson.id, b.id);
    assert.equal(target?.lastAccessedAt, "2026-01-03T12:00:00.000Z");
  });
});

describe("lessonActionLabel progress consistency", () => {
  it("uses Resume whenever progress is greater than zero", () => {
    assert.equal(lessonActionLabel("in_progress"), "Resume");
    assert.equal(
      lessonActionLabel("not_started", { viewedBlockIds: ["b1"] }),
      "Resume",
    );
    assert.equal(
      lessonActionLabel(undefined, { percentComplete: 0.2 }),
      "Resume",
    );
    assert.equal(lessonActionLabel(undefined), "Start lesson");
    assert.equal(lessonActionLabel("mastered"), "Review lesson");
  });
});
