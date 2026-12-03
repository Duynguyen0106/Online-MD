import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  formatDifficultyBand,
  moduleActionLabel,
} from "@/lib/copy/student";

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

  it("uses Start / Resume / Review for module CTAs", () => {
    assert.equal(moduleActionLabel(undefined), "Start module");
    assert.equal(moduleActionLabel("not_started"), "Start module");
    assert.equal(moduleActionLabel("in_progress"), "Resume");
    assert.equal(moduleActionLabel("completed"), "Review");
    assert.equal(moduleActionLabel("mastered"), "Review");
  });
});
