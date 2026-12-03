import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { FOUR_YEAR_TOPICS } from "@/lib/curriculum/catalog/topics-generated";
import {
  CELL_MOL_REHOME_KEYS,
  remediateCatalogTopics,
  remediateQuizChoices,
} from "@/lib/curriculum/catalog/remediate-topics";
import { buildChapterCore } from "@/lib/curriculum/catalog/chapter-writer";
import { getPhases } from "@/lib/curriculum/accessors";

const ABSURD =
  /no clinical correlation exists|regulation never occurs|only surgical therapy is relevant|it occurs only extracellularly|it has no regulatory inputs|it is irrelevant to neoplasia/i;

describe("cell-mol catalog remediation", () => {
  it("rehomes organ pathology topics out of mod-cell-mol", () => {
    const remediated = remediateCatalogTopics(FOUR_YEAR_TOPICS);
    for (const key of CELL_MOL_REHOME_KEYS) {
      const raw = FOUR_YEAR_TOPICS.find((t) => t.key === key);
      const next = remediated.find((t) => t.key === key);
      assert.ok(raw && next);
      assert.equal(raw.moduleId, "mod-cell-mol");
      assert.notEqual(next.moduleId, "mod-cell-mol");
    }
  });

  it("replaces absurd distractors using topic points", () => {
    const heart = FOUR_YEAR_TOPICS.find((t) => t.key === "y2-path-heart-path");
    assert.ok(heart);
    assert.ok(heart.quizChoices.some((c) => ABSURD.test(c)));
    const fixed = remediateQuizChoices(heart);
    assert.equal(fixed[heart.quizCorrect], heart.quizChoices[heart.quizCorrect]);
    assert.equal(fixed.filter((c, i) => i !== heart.quizCorrect && ABSURD.test(c)).length, 0);
  });

  it("caps multi-hour placeholder minutes at 60", () => {
    const remediated = remediateCatalogTopics(FOUR_YEAR_TOPICS);
    const cell = remediated.filter((t) => t.moduleId === "mod-cell-mol");
    assert.ok(cell.every((t) => t.estimatedMinutes <= 60));
  });

  it("keeps apoptosis chapter core on apoptosis, not ETC-first", async () => {
    const remediated = remediateCatalogTopics(FOUR_YEAR_TOPICS);
    const apoptosis = remediated.find((t) => t.key === "y1-cell-apoptosis");
    assert.ok(apoptosis);
    const core = buildChapterCore(apoptosis);
    const apoAt = core.indexOf("Apoptosis");
    const etcAt = core.indexOf("ETC / OXPHOS");
    assert.ok(apoAt >= 0);
    // ETC must not appear, or only after chapter sections / related block.
    if (etcAt >= 0) {
      assert.ok(etcAt > core.indexOf("### Chapter sections"));
    }
  });

  it("runtime module no longer hosts relocated organ pathology lessons", async () => {
    const phases = await getPhases();
    const cell = phases.flatMap((p) => p.modules).find((m) => m.id === "mod-cell-mol");
    assert.ok(cell);
    const titles = cell.lessons.map((l) => l.title);
    for (const bad of [
      "Cardiac Pathology High-Yield",
      "Pulmonary Pathology High-Yield",
      "GI Pathology High-Yield",
      "Blood Vessel Pathology",
      "Infectious Disease Pathology Patterns",
    ]) {
      assert.equal(titles.includes(bad), false, `still in cell module: ${bad}`);
    }
    const cv = phases.flatMap((p) => p.modules).find((m) => m.id === "mod-cv");
    assert.ok(cv?.lessons.some((l) => l.title === "Cardiac Pathology High-Yield"));
  });
});
