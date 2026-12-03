import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { FOUR_YEAR_TOPICS } from "@/lib/curriculum/catalog/topics-generated";
import {
  ABSURD_DISTRACTOR_RE,
  CELL_MOL_REHOME_KEYS,
  CV_AUDIT_PATHWAY_KEYS,
  remediateCatalogTopics,
  expandCrypticPoints,
  enrichShortQuizExplain,
  remediateQuizChoices,
  remediateVignette,
} from "@/lib/curriculum/catalog/remediate-topics";
import {
  buildChapterCore,
  buildChapterSynthesis,
} from "@/lib/curriculum/catalog/chapter-writer";
import { figuresForTopic } from "@/lib/curriculum/catalog/chapter-figures";
import { catalogFlashcards } from "@/lib/curriculum/catalog/apply";
import { getPhases } from "@/lib/curriculum/accessors";

const ABSURD = ABSURD_DISTRACTOR_RE;
const TEMPLATE =
  /primarily explained only by:|occurs independently of |contradicts the control-point taught/i;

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
    assert.equal(
      fixed.filter((c, i) => i !== heart.quizCorrect && TEMPLATE.test(c)).length,
      0,
    );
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
    // Overlap filter should drop unrelated ETC dumps from apoptosis related bank.
    assert.equal(etcAt, -1);
  });

  it("surfaces see-also links and richer cards for cell-mol topics", () => {
    const remediated = remediateCatalogTopics(FOUR_YEAR_TOPICS);
    const apoptosis = remediated.find((t) => t.key === "y1-cell-apoptosis");
    assert.ok(apoptosis);
    const synth = buildChapterSynthesis(apoptosis);
    assert.match(synth, /See also/);
    assert.match(synth, /Disorders of Cell Death/);
    assert.ok(apoptosis.cardBack.includes("·"));
    assert.ok(
      catalogFlashcards.filter((c) => c.lessonId === "les-cat-y1-cell-apoptosis")
        .length >= 4,
    );
    // Correct index should not be stuck at 0 for every topic.
    const cell = remediated.filter((t) => t.moduleId === "mod-cell-mol");
    assert.ok(cell.some((t) => t.quizCorrect !== 0));
    assert.ok(
      cell.every((t) => {
        const wrong = t.quizChoices.filter((_, i) => i !== t.quizCorrect);
        return new Set(wrong).size === wrong.length;
      }),
    );
  });

  it("attaches teaching figures for previously figure-less cell topics", () => {
    const remediated = remediateCatalogTopics(FOUR_YEAR_TOPICS);
    for (const key of [
      "y1-cell-ecm",
      "y1-cell-signaling",
      "y1-cell-lysosome",
      "y1-cell-mito",
      "y1-cell-stem",
      "y1-cell-aging",
      "y1-cell-pigments",
      "y1-cell-epigenetics",
      "y1-cell-chromosomes",
      "y1-cell-metastasis2",
    ]) {
      const topic = remediated.find((t) => t.key === key);
      assert.ok(topic, key);
      assert.ok(figuresForTopic(topic).length >= 1, `no figure for ${key}`);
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

describe("cardiovascular catalog remediation", () => {
  it("caps y2-cv placeholder 300-minute stamps at 60", () => {
    const remediated = remediateCatalogTopics(FOUR_YEAR_TOPICS);
    const cv = remediated.filter((t) => t.key.startsWith("y2-cv-"));
    assert.ok(cv.length >= 20);
    assert.ok(cv.every((t) => t.estimatedMinutes <= 60));
  });

  it("clears absurd distractors on CV foundations and pathway companions", () => {
    const remediated = remediateCatalogTopics(FOUR_YEAR_TOPICS);
    const keys = [
      "y2-cv-hemodynamics",
      "y2-cv-cardiac-cycle",
      "y2-cv-coronary",
      "y2-cv-revascular",
      "y3-im-vte-ward",
      "y4-im-icu-shock",
      ...CV_AUDIT_PATHWAY_KEYS,
    ];
    for (const key of keys) {
      const t = remediated.find((x) => x.key === key);
      assert.ok(t, key);
      const wrong = t.quizChoices.filter((_, i) => i !== t.quizCorrect);
      assert.equal(
        wrong.filter((c) => ABSURD.test(c)).length,
        0,
        `absurd remains on ${key}: ${wrong.join(" | ")}`,
      );
    }
    // All native y2-cv topics should be clear after second-pass pattern expansion.
    const cv = remediated.filter((t) => t.key.startsWith("y2-cv-"));
    assert.ok(
      cv.every((t) =>
        t.quizChoices
          .filter((_, i) => i !== t.quizCorrect)
          .every((c) => !ABSURD.test(c)),
      ),
    );
  });

  it("rewrites generic pathway vignettes from topic points", () => {
    const raw = FOUR_YEAR_TOPICS.find((t) => t.key === "y3-im-acs-ed");
    assert.ok(raw);
    assert.match(raw.vignette, /care hinges on/i);
    const fixed = remediateVignette(raw);
    assert.doesNotMatch(fixed.vignette, /care hinges on/i);
    assert.match(fixed.vignette, /ECG within 10 min/);
  });

  it("surfaces see-also links across ACS / HF / shock / syncope / VTE pathways", () => {
    const remediated = remediateCatalogTopics(FOUR_YEAR_TOPICS);
    for (const key of [
      "y2-cv-hemodynamics",
      "y2-cv-cardiac-cycle",
      "y2-cv-acs-path",
      "y2-cv-hf-mechanisms",
      "y2-cv-shock-micro",
      "y2-cv-syncope-phys",
      "y2-cv-venous",
      "y2-cv-valves-path",
      "y2-cv-arrhythmia-mech",
      "y2-cv-endocardium",
      "y3-im-acs-ed",
      "y3-im-hf-admit",
      "y3-im-syncope",
      "y3-im-vte-ward",
      "y4-im-icu-shock",
    ]) {
      const topic = remediated.find((t) => t.key === key);
      assert.ok(topic, key);
      const synth = buildChapterSynthesis(topic);
      assert.match(synth, /See also/, key);
    }
  });

  it("attaches teaching figures for HF admission and syncope pathway topics", () => {
    const remediated = remediateCatalogTopics(FOUR_YEAR_TOPICS);
    for (const key of ["y3-im-hf-admit", "y3-im-syncope", "y2-cv-syncope-phys"]) {
      const topic = remediated.find((t) => t.key === key);
      assert.ok(topic, key);
      assert.ok(figuresForTopic(topic).length >= 1, `no figure for ${key}`);
    }
  });

  it("runtime mod-cv hosts remapped pathology and honest catalog minutes", async () => {
    const phases = await getPhases();
    const cv = phases.flatMap((p) => p.modules).find((m) => m.id === "mod-cv");
    assert.ok(cv);
    assert.ok(cv.lessons.some((l) => l.title === "Cardiac Pathology High-Yield"));
    assert.ok(cv.lessons.some((l) => l.title === "Blood Vessel Pathology"));
    const longCatalog = cv.lessons.filter((l) => l.id.startsWith("les-cat-y2-cv-"));
    assert.ok(longCatalog.length >= 20);
    assert.ok(longCatalog.every((l) => (l.estimatedMinutes ?? 0) <= 60));
  });

  it("expands cryptic CV teaching-point labels without inventing mechanisms", () => {
    const raw = FOUR_YEAR_TOPICS.find((t) => t.key === "y2-cv-htn-path");
    assert.ok(raw);
    assert.ok(raw.points.includes("RAAS"));
    const fixed = expandCrypticPoints(raw);
    assert.ok(fixed.points.some((p) => /RAAS activation/i.test(p)));
    assert.equal(
      fixed.points.includes("RAAS"),
      false,
    );
  });

  it("enriches ultra-short pathway quiz explains from existing correct text", () => {
    const raw = FOUR_YEAR_TOPICS.find((t) => t.key === "y4-im-shock-types");
    assert.ok(raw);
    assert.ok((raw.quizExplain || "").length < 40);
    const fixed = enrichShortQuizExplain(raw);
    assert.match(fixed.quizExplain, /Correct:/);
    assert.match(fixed.quizExplain, /Why not the others/);
    assert.ok(fixed.quizExplain.length >= 60);
  });

  it("rebuilds weak and late-boilerplate near-miss distractors", () => {
    const remediated = remediateCatalogTopics(FOUR_YEAR_TOPICS);
    const weakOrBoiler =
      /is offered as the primary explanation for this stem|it lacks clinical relevance|no regulatory feedback exists|it occurs only after age \d+/i;
    const cv = remediated.filter((t) => t.key.startsWith("y2-cv-"));
    assert.ok(cv.length >= 20);
    for (const t of cv) {
      const wrong = t.quizChoices.filter((_, i) => i !== t.quizCorrect);
      assert.equal(
        wrong.filter((c) => weakOrBoiler.test(c) || ABSURD.test(c)).length,
        0,
        `weak/boilerplate remains on ${t.key}: ${wrong.join(" | ")}`,
      );
    }
  });
});
