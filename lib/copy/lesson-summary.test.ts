import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  formatLessonDurationWithSections,
  formatLessonQuizTrackedState,
  isCrypticLessonSummary,
  learnerFacingLessonSummary,
  LESSON_QUIZ_FUNCTION_LABEL,
} from "@/lib/copy/student";

describe("isCrypticLessonSummary", () => {
  it("treats empty and short fragments as cryptic", () => {
    assert.equal(isCrypticLessonSummary(null), true);
    assert.equal(isCrypticLessonSummary(""), true);
    assert.equal(isCrypticLessonSummary("Promoters/enhancers"), true);
    assert.equal(isCrypticLessonSummary("Helicase/pol/ligase coordination"), true);
    assert.equal(isCrypticLessonSummary("G1/S cyclinD-CDK4/6"), true);
    assert.equal(isCrypticLessonSummary("Initiation factors"), true);
  });

  it("keeps full-sentence learner copy", () => {
    assert.equal(
      isCrypticLessonSummary(
        "Silent, missense, nonsense, frameshift, and splice mutations change proteins differently; location matters.",
      ),
      false,
    );
    assert.equal(
      isCrypticLessonSummary(
        "Pattern of death determines inflammation, histology, and therapeutic implications.",
      ),
      false,
    );
  });
});

describe("learnerFacingLessonSummary", () => {
  it("hides fragments and returns full sentences", () => {
    assert.equal(learnerFacingLessonSummary("Promoters/enhancers"), null);
    assert.equal(
      learnerFacingLessonSummary(
        "ADME explains why route and liver/kidney function change effect.",
      ),
      "ADME explains why route and liver/kidney function change effect.",
    );
  });
});

describe("formatLessonQuizTrackedState", () => {
  it("maps real score/pass data only", () => {
    assert.equal(formatLessonQuizTrackedState(undefined, false), "Not started");
    assert.equal(formatLessonQuizTrackedState(0.5, false), "Review needed");
    assert.equal(formatLessonQuizTrackedState(0.9, true), "Passed");
    assert.equal(
      LESSON_QUIZ_FUNCTION_LABEL,
      "Required quiz — needed for lesson mastery",
    );
  });
});

describe("formatLessonDurationWithSections", () => {
  it("pairs human duration with real section counts", () => {
    assert.equal(
      formatLessonDurationWithSections(300, 5),
      "~5 hours · 5 sections",
    );
    assert.equal(
      formatLessonDurationWithSections(90, 5),
      "~1.5 hours · 5 sections",
    );
    assert.equal(
      formatLessonDurationWithSections(0, 3),
      "Duration not set · 3 sections",
    );
    assert.equal(
      formatLessonDurationWithSections(60, 1),
      "~1 hour · 1 section",
    );
  });
});
