import type { Program } from "@/lib/types/domain";
import { IDS } from "@/lib/curriculum/seed";

/**
 * Teaching order for Cells, Molecules & Mechanisms of Disease.
 * Molecular information flow comes before phenotype, injury, and neoplasia.
 */
export const CELL_MOL_LESSON_ORDER = [
  "les-cat-y1-cell-dna-rep",
  "les-cat-y1-cell-transcribe",
  "les-cat-y1-cell-translate",
  "les-cat-y1-cell-signaling",
  "les-cell-1",
  "les-cell-7",
  "les-cat-y1-cell-chromosomes",
  "les-cat-y1-cell-epigenetics",
  "les-cat-y1-cell-mito",
  "les-cat-y2-path-genetic-path",
  "les-cat-y1-cell-lysosome",
  "les-cat-y1-cell-collagen",
  "les-cat-y1-cell-stem",
  "les-cat-y1-cell-cellcycle",
  "les-cell-2",
  "les-cat-y1-cell-apoptosis",
  "les-cat-y1-cell-apoptosis-disease",
  "les-cell-5",
  "les-cat-y1-cell-calcify",
  "les-cat-y1-cell-pigments",
  "les-cat-y1-cell-aging",
  "les-cell-4",
  "les-cell-3",
  "les-cat-y2-path-inflammation-path",
  "les-cat-y1-cell-wound",
  "les-cat-y2-path-hemodynamic",
  "les-cat-y1-cell-edema-micro",
  "les-cat-y2-path-thrombosis-path",
  "les-cat-y1-cell-oncogenes",
  "les-cat-y1-cell-tsg2",
  "les-cat-y1-cell-dna-repair2",
  "les-cat-y1-cell-oncogenes2",
  "les-cat-y2-path-neoplasia-path",
  "les-cat-y1-cell-inflam2",
  "les-cat-y1-cell-ecm",
  "les-cell-6",
  "les-cat-y1-cell-metastasis2",
] as const;

/** Exam items sampled across the teaching sequence, after those topics are taught. */
export const CELL_MOL_EXAM_QUESTION_IDS = [
  "eq-cell-1",
  "qq-cat-y1-cell-dna-rep",
  "qq-cat-y1-cell-signaling",
  "qq-cell-1",
  "qq-cell-7",
  "qq-cat-y1-cell-cellcycle",
  "qq-cell-3",
  "qq-cell-4",
  "qq-cell-inflam",
  "qq-cat-y1-cell-apoptosis",
  "qq-cat-y1-cell-wound",
  "qq-cat-y2-path-hemodynamic",
  "qq-cat-y2-path-thrombosis-path",
  "qq-cat-y1-cell-oncogenes",
  "qq-cell-6",
] as const;

const PHARM_MODULE_ID = "mod-pharm";

/** Place ADME with pharmacology and sort the cell module into teaching order. */
export function finalizeCellMolecularCurriculum(program: Program): Program {
  const modules = program.phases.flatMap((phase) => phase.modules);
  const cell = modules.find((mod) => mod.id === IDS.modCell);
  const pharm = modules.find((mod) => mod.id === PHARM_MODULE_ID);
  if (!cell) return program;

  const admeIndex = cell.lessons.findIndex((lesson) => lesson.id === "les-cell-8");
  if (admeIndex >= 0 && pharm) {
    const [adme] = cell.lessons.splice(admeIndex, 1);
    adme.moduleId = PHARM_MODULE_ID;
    adme.sequence = 1;
    pharm.lessons = [
      adme,
      ...pharm.lessons.filter((lesson) => lesson.id !== "les-cell-8"),
    ];
    if (pharm.exam && !pharm.exam.questionIds.includes("qq-cell-8")) {
      pharm.exam.questionIds = ["qq-cell-8", ...pharm.exam.questionIds];
    }
  }

  const rank = new Map<string, number>(
    CELL_MOL_LESSON_ORDER.map((id, index) => [id, index]),
  );
  cell.lessons.sort((a, b) => {
    const ai = rank.get(a.id) ?? 1000 + a.sequence;
    const bi = rank.get(b.id) ?? 1000 + b.sequence;
    return ai - bi || a.id.localeCompare(b.id);
  });
  cell.lessons.forEach((lesson, index) => {
    lesson.sequence = index + 1;
  });

  if (cell.exam) {
    cell.exam.questionIds = [...CELL_MOL_EXAM_QUESTION_IDS];
  }

  return program;
}
