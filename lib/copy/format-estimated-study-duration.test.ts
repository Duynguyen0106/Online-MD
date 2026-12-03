import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { formatEstimatedStudyDuration } from "@/lib/copy/student";

describe("formatEstimatedStudyDuration", () => {
  it("shows Duration not set for missing or non-positive values", () => {
    assert.equal(formatEstimatedStudyDuration(null), "Duration not set");
    assert.equal(formatEstimatedStudyDuration(undefined), "Duration not set");
    assert.equal(formatEstimatedStudyDuration(0), "Duration not set");
    assert.equal(formatEstimatedStudyDuration(-5), "Duration not set");
    assert.equal(formatEstimatedStudyDuration(Number.NaN), "Duration not set");
  });

  it("keeps sub-hour estimates in minutes", () => {
    assert.equal(formatEstimatedStudyDuration(45), "~45 min");
    assert.equal(formatEstimatedStudyDuration(1), "~1 min");
    assert.equal(formatEstimatedStudyDuration(59), "~59 min");
  });

  it("formats exact and multi-hour durations", () => {
    assert.equal(formatEstimatedStudyDuration(60), "~1 hour");
    assert.equal(formatEstimatedStudyDuration(90), "~1.5 hours");
    assert.equal(formatEstimatedStudyDuration(120), "~2 hours");
    assert.equal(formatEstimatedStudyDuration(12720), "~212 hours");
  });
});
