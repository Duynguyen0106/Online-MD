import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  formatEstimatedStudyDuration,
  formatModuleTotalDuration,
} from "@/lib/copy/student";

describe("formatEstimatedStudyDuration", () => {
  it("shows Duration not set for missing or non-positive values", () => {
    assert.equal(formatEstimatedStudyDuration(null), "Duration not set");
    assert.equal(formatEstimatedStudyDuration(undefined), "Duration not set");
    assert.equal(formatEstimatedStudyDuration(0), "Duration not set");
    assert.equal(formatEstimatedStudyDuration(-5), "Duration not set");
    assert.equal(formatEstimatedStudyDuration(Number.NaN), "Duration not set");
  });

  it("keeps sub-hour estimates in minutes without a tilde", () => {
    assert.equal(formatEstimatedStudyDuration(45), "45 min");
    assert.equal(formatEstimatedStudyDuration(1), "1 min");
    assert.equal(formatEstimatedStudyDuration(59), "59 min");
  });

  it("formats 60–600 minutes as hours only", () => {
    assert.equal(formatEstimatedStudyDuration(60), "~1 hour");
    assert.equal(formatEstimatedStudyDuration(90), "~1.5 hours");
    assert.equal(formatEstimatedStudyDuration(120), "~2 hours");
    assert.equal(formatEstimatedStudyDuration(600), "~10 hours");
  });

  it("adds weeks at 40 hrs/week when over 600 minutes", () => {
    assert.equal(
      formatEstimatedStudyDuration(601),
      "~10 hours · ~0.3 weeks at 40 hrs/week",
    );
    assert.equal(
      formatEstimatedStudyDuration(12720),
      "~212 hours · ~5.3 weeks at 40 hrs/week",
    );
    assert.equal(
      formatEstimatedStudyDuration(2520),
      "~42 hours · ~1.1 weeks at 40 hrs/week",
    );
  });
});

describe("formatModuleTotalDuration", () => {
  it("returns Duration not set for missing totals", () => {
    assert.equal(formatModuleTotalDuration(0), "Duration not set");
    assert.equal(formatModuleTotalDuration(null), "Duration not set");
  });

  it("adds total (estimate) after the primary unit and keeps weeks", () => {
    assert.equal(
      formatModuleTotalDuration(90),
      "~1.5 hours total (estimate)",
    );
    assert.equal(
      formatModuleTotalDuration(12720),
      "~212 hours total (estimate) · ~5.3 weeks at 40 hrs/week",
    );
    assert.equal(
      formatModuleTotalDuration(2520),
      "~42 hours total (estimate) · ~1.1 weeks at 40 hrs/week",
    );
  });
});
