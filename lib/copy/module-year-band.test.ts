import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { moduleYearBand, slugifyTopic } from "@/lib/copy/student";

describe("module catalog findability helpers", () => {
  it("maps foundations to Years 1–2 and clerkship/advanced to Years 3–4", () => {
    assert.equal(moduleYearBand({ phaseKind: "foundations" }), "1-2");
    assert.equal(moduleYearBand({ phaseKind: "clerkship_core" }), "3-4");
    assert.equal(moduleYearBand({ phaseKind: "advanced" }), "3-4");
    assert.equal(moduleYearBand({ isCoreClerkship: true }), "3-4");
  });

  it("slugifies topic anchors without empty ends", () => {
    assert.equal(
      slugifyTopic("Phase 1 — Foundations (Organ Systems)"),
      "phase-1-foundations-organ-systems",
    );
  });
});
