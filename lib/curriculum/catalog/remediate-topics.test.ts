import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { FOUR_YEAR_TOPICS } from "@/lib/curriculum/catalog/topics-generated";
import {
  CELL_MOL_REHOME_KEYS,
  remediateCatalogTopics,
  remediateQuizChoices,
} from "@/lib/curriculum/catalog/remediate-topics";
import {
  buildChapterCore,
  buildChapterFraming,
  buildChapterSynthesis,
} from "@/lib/curriculum/catalog/chapter-writer";
import { figuresForTopic } from "@/lib/curriculum/catalog/chapter-figures";
import { catalogFlashcards } from "@/lib/curriculum/catalog/apply";
import { getObjectivesForLesson, getPhases } from "@/lib/curriculum/accessors";

const ABSURD =
  /no clinical correlation exists|regulation never occurs|only surgical therapy is relevant|it occurs only extracellularly|it has no regulatory inputs|it is irrelevant to neoplasia/i;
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
    const framing = buildChapterFraming(apoptosis);
    const apoAt = core.indexOf("Apoptosis");
    const etcAt = core.indexOf("ETC / OXPHOS");
    assert.ok(apoAt >= 0);
    assert.doesNotMatch(framing, /How the chapter is organized/);
    assert.doesNotMatch(framing, /Chapter overview/);
    assert.doesNotMatch(core, /A regulated process in/);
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

  it("teaches cell-mol topics in mechanism order and keeps ADME in pharmacology", async () => {
    const phases = await getPhases();
    const cell = phases.flatMap((p) => p.modules).find((m) => m.id === "mod-cell-mol");
    const pharm = phases.flatMap((p) => p.modules).find((m) => m.id === "mod-pharm");
    assert.ok(cell && pharm);
    assert.equal(cell.lessons[0]?.id, "les-cat-y1-cell-dna-rep");
    assert.ok(
      cell.lessons.findIndex((l) => l.id === "les-cat-y1-cell-translate") <
        cell.lessons.findIndex((l) => l.id === "les-cat-y1-cell-signaling"),
    );
    assert.ok(
      cell.lessons.findIndex((l) => l.id === "les-cat-y1-cell-signaling") <
        cell.lessons.findIndex((l) => l.id === "les-cell-1"),
    );
    assert.ok(
      cell.lessons.findIndex((l) => l.id === "les-cell-1") <
        cell.lessons.findIndex((l) => l.id === "les-cat-y2-path-genetic-path"),
    );
    assert.ok(
      cell.lessons.findIndex((l) => l.id === "les-cat-y1-cell-cellcycle") <
        cell.lessons.findIndex((l) => l.id === "les-cell-6"),
    );
    assert.equal(
      cell.lessons.some((l) => l.id === "les-cell-8"),
      false,
    );
    assert.equal(pharm.lessons[0]?.id, "les-cell-8");
    assert.ok(cell.exam?.questionIds.includes("qq-cell-3"));
    assert.ok(cell.exam?.questionIds.includes("qq-cell-inflam"));
    assert.ok(cell.exam?.questionIds.includes("qq-cat-y1-cell-signaling"));
    assert.ok(cell.exam?.questionIds.includes("qq-cat-y1-cell-cellcycle"));
    assert.ok(cell.exam?.questionIds.includes("qq-cat-y1-cell-wound"));
    assert.ok(
      cell.lessons.findIndex((l) => l.id === "les-cell-4") <
        cell.lessons.findIndex((l) => l.id === "les-cell-3"),
    );
    assert.ok(
      cell.lessons.findIndex((l) => l.id === "les-cat-y1-cell-wound") <
        cell.lessons.findIndex((l) => l.id === "les-cat-y2-path-hemodynamic"),
    );
    assert.ok(
      cell.lessons.findIndex((l) => l.id === "les-cat-y2-path-thrombosis-path") <
        cell.lessons.findIndex((l) => l.id === "les-cat-y1-cell-oncogenes"),
    );
    assert.ok(
      cell.lessons.findIndex((l) => l.id === "les-cat-y1-cell-oncogenes") <
        cell.lessons.findIndex((l) => l.id === "les-cat-y1-cell-ecm"),
    );
    assert.ok(
      cell.lessons.findIndex((l) => l.id === "les-cat-y2-path-neoplasia-path") <
        cell.lessons.findIndex((l) => l.id === "les-cell-6"),
    );
    assert.equal(cell.exam?.questionIds.includes("qq-cell-8"), false);

    const dna = cell.lessons.find((l) => l.id === "les-cat-y1-cell-dna-rep");
    const dnaBody = dna?.concepts.flatMap((c) => c.blocks).map((b) => b.bodyMd || "").join("\n") ?? "";
    assert.match(dnaBody, /Helicase unwinds the duplex/);
    assert.doesNotMatch(dnaBody, /DNA replication & repair — textbook chapter\.\*\*\n\nFailure/);
    assert.doesNotMatch(dnaBody, /major control point/);
    assert.match(dnaBody, /Helicase unwinds the duplex/);
    assert.doesNotMatch(dnaBody, /Explain Chromosomal/);
    assert.doesNotMatch(dnaBody, /Why not the others: they contradict the pathway/);
    const dnaObjectives = getObjectivesForLesson("les-cat-y1-cell-dna-rep");
    assert.ok(dnaObjectives.length >= 1);
    assert.match(dnaObjectives[0].statement, /fork stalls|fork stalls or the new strand/);
    const suppressorObjectives = getObjectivesForLesson("les-cat-y1-cell-tsg2");
    assert.match(
      suppressorObjectives.map((objective) => objective.statement).join("\n"),
      /PTEN loss removes that brake/,
    );
    const signalingObjectives = getObjectivesForLesson("les-cat-y1-cell-signaling");
    assert.match(
      signalingObjectives.map((objective) => objective.statement).join("\n"),
      /constitutive growth signaling/,
    );
    assert.match(dnaObjectives[0].statement, /Predict this finding/);
    assert.doesNotMatch(dnaObjectives[0].statement, /^Explain Helicase/);
    assert.doesNotMatch(
      dnaObjectives.map((o) => o.statement).join("\n"),
      /control point/,
    );

    const neoplasia = cell.lessons.find((l) => l.id === "les-cat-y2-path-neoplasia-path");
    const neoplasiaBody =
      neoplasia?.concepts.flatMap((c) => c.blocks).map((b) => b.bodyMd || "").join("\n") ?? "";
    assert.match(neoplasiaBody, /Grade describes histologic differentiation/);
    assert.match(neoplasiaBody, /Stage describes anatomic extent/);

    const injury = cell.lessons.find((l) => l.id === "les-cell-2");
    const injuryBody = injury?.concepts.flatMap((c) => c.blocks).map((b) => b.bodyMd || "").join("\n") ?? "";
    assert.match(injuryBody, /Failed autophagy contributes to storage/);
    assert.doesNotMatch(injuryBody, /Multisystem organ frame/);

    const mendelian = cell.lessons.find((l) => l.id === "les-cell-7");
    const mendelianBody =
      mendelian?.concepts.flatMap((c) => c.blocks).map((b) => b.bodyMd || "").join("\n") ?? "";
    assert.match(mendelianBody, /X-linked dominant/);
    assert.match(mendelianBody, /25 percent chance/);
    assert.doesNotMatch(
      mendelianBody,
      /Why it matters clinically — Mendelian Inheritance Patterns\n\n- Pattern recognition/,
    );

    const genetic = cell.lessons.find((l) => l.id === "les-cat-y2-path-genetic-path");
    const geneticBody =
      genetic?.concepts.flatMap((c) => c.blocks).map((b) => b.bodyMd || "").join("\n") ?? "";
    assert.doesNotMatch(geneticBody, /pathophys-insult|Insult → adaptation|Clinical threads/);
    assert.match(geneticBody, /chromosomal disorders|Chromosomal disorders change chromosome number/i);

    const repairClinic = cell.lessons.find((l) => l.id === "les-cat-y1-cell-dna-repair2");
    const repairBody =
      repairClinic?.concepts.flatMap((c) => c.blocks).map((b) => b.bodyMd || "").join("\n") ?? "";
    assert.match(repairBody, /first repair lesson mapped Lynch syndrome/);
    assert.doesNotMatch(
      repairBody,
      /Lynch syndrome is defective mismatch repair\. Microsatellites are unstable/,
    );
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
