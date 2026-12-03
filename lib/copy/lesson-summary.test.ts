import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  isCrypticLessonSummary,
  learnerFacingLessonSummary,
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
