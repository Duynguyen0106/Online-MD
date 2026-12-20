import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  BOARD_RELEVANCE_FIELD_LABEL,
  BOARD_RELEVANCE_LEGEND,
  formatActiveProgressState,
  formatDifficultyBand,
  markRecommendedStartingPoints,
  moduleActionLabel,
} from "@/lib/copy/student";
import { formatLearnerLevel } from "@/lib/curriculum/content-metadata";

describe("module catalog labels", () => {
  it("maps real 1–5 difficulty to bands and omits missing ratings", () => {
    assert.equal(formatDifficultyBand(null), null);
    assert.equal(formatDifficultyBand(undefined), null);
    assert.equal(formatDifficultyBand(0), null);
    assert.equal(formatDifficultyBand(1), "Introductory");
    assert.equal(formatDifficultyBand(2), "Introductory");
    assert.equal(formatDifficultyBand(3), "Intermediate");
    assert.equal(formatDifficultyBand(4), "Advanced");
    assert.equal(formatDifficultyBand(5), "Advanced");
  });

  it("omits the default not-started label and keeps later progress", () => {
    assert.equal(formatActiveProgressState(undefined), null);
    assert.equal(formatActiveProgressState("not_started"), null);
    assert.equal(formatActiveProgressState("in_progress"), "In progress");
    assert.equal(formatActiveProgressState("completed"), "Complete");
    assert.equal(formatActiveProgressState("mastered"), "Complete");
  });

  it("uses Start / Resume / Review for module CTAs", () => {
    assert.equal(moduleActionLabel(undefined), "Start module");
    assert.equal(moduleActionLabel("not_started"), "Start module");
    assert.equal(moduleActionLabel("in_progress"), "Resume");
    assert.equal(moduleActionLabel("completed"), "Review");
    assert.equal(moduleActionLabel("mastered"), "Review");
  });

  it("uses a single Board relevance legend and consistent learner-level labels", () => {
    assert.equal(BOARD_RELEVANCE_FIELD_LABEL, "Board relevance");
    assert.match(BOARD_RELEVANCE_LEGEND, /not a difficulty score/i);
    assert.equal(formatLearnerLevel("PRECLINICAL"), "Preclinical");
    assert.equal(formatLearnerLevel("STEP_1"), "Step 1");
    assert.equal(formatLearnerLevel("CLERKSHIP"), "Clerkship");
    assert.equal(formatLearnerLevel("STEP_2"), "Step 2");
    assert.equal(formatLearnerLevel("ADVANCED_CLINICAL"), "Advanced clinical");
  });

  it("marks only the first module in each year band as a recommended start", () => {
    const marked = markRecommendedStartingPoints([
      { id: "a", phaseKind: "foundations" as const },
      { id: "b", phaseKind: "foundations" as const },
      { id: "c", phaseKind: "clerkship_core" as const },
      { id: "d", phaseKind: "advanced" as const },
    ]);
    assert.deepEqual(
      marked.map((m) => [m.id, m.isRecommendedStart]),
      [
        ["a", true],
        ["b", false],
        ["c", true],
        ["d", false],
      ],
    );
  });
});
