import type { Program } from "@/lib/types/domain";
import { IDS } from "@/lib/curriculum/seed";

/**
 * Teaching order for Respiratory System.
 * Mechanics, drive, gas exchange, oxygen delivery, and acid–base come before
 * spirometry and the diseases that use those ideas.
 */
export const PULM_LESSON_ORDER = [
  "les-cat-y2-pulm-mech-ventil",
  "les-cat-y2-pulm-control-breath",
  "les-pulm-1",
  "les-cat-y2-pulm-gas-exchange",
  "les-cat-y2-pulm-oxygen-delivery",
  "les-pulm-6",
  "les-cat-y2-pulm-abg-advanced",
  "les-pulm-2",
  "les-cat-y2-pulm-obstruct-restrict",
  "les-pulm-5",
  "les-cat-y2-pulm-asthma-path",
  "les-cat-y2-pulm-copd-path",
  "les-cat-y2-pulm-pneumonia-path",
  "les-cat-y2-pulm-aspiration",
  "les-cat-y2-pulm-tb-immuno",
  "les-cat-y2-pulm-ild",
  "les-pulm-3",
  "les-cat-y2-pulm-pe-path",
  "les-pulm-4",
  "les-cat-y2-pulm-ards-path",
  "les-cat-y2-pulm-ventilator-phys",
  "les-pulm-7",
  "les-cat-y2-pulm-pleural-path",
  "les-cat-y2-pulm-sleep-resp",
  "les-cat-y2-pulm-obesity",
  "les-cat-y2-pulm-lung-cancer",
  "les-cat-y2-pulm-hemoptysis",
  "les-cat-y2-pulm-pulm-renal",
  "les-cat-y2-pulm-pregnancy",
  "les-cat-y2-pulm-alt",
  "les-cat-y2-pulm-dive",
  "les-cat-y2-pulm-rehab",
  "les-cat-y2-path-lung-path",
] as const;

/** Exam items sampled across the teaching sequence, after those topics are taught. */
export const PULM_EXAM_QUESTION_IDS = [
  "qq-cat-y2-pulm-mech-ventil",
  "qq-cat-y2-pulm-control-breath",
  "qq-pulm-1",
  "qq-cat-y2-pulm-gas-exchange",
  "qq-cat-y2-pulm-oxygen-delivery",
  "qq-pulm-6",
  "qq-cat-y2-pulm-abg-advanced",
  "qq-pulm-2",
  "qq-cat-y2-pulm-asthma-path",
  "qq-cat-y2-pulm-copd-path",
  "qq-cat-y2-pulm-pneumonia-path",
  "qq-cat-y2-pulm-tb-immuno",
  "qq-cat-y2-pulm-ild",
  "qq-pulm-3",
  "qq-pulm-4",
  "qq-cat-y2-pulm-ards-path",
  "qq-cat-y2-pulm-ventilator-phys",
  "qq-pulm-7",
  "qq-cat-y2-pulm-pleural-path",
  "qq-cat-y2-pulm-lung-cancer",
  "qq-cat-y2-pulm-hemoptysis",
  "qq-cat-y2-pulm-pregnancy",
  "qq-cat-y2-pulm-rehab",
] as const;

/** Sort the respiratory module into teaching order and sample the exam across it. */
export function finalizeRespiratoryCurriculum(program: Program): Program {
  const pulm = program.phases
    .flatMap((phase) => phase.modules)
    .find((mod) => mod.id === IDS.modPulm);
  if (!pulm) return program;

  const rank = new Map<string, number>(
    PULM_LESSON_ORDER.map((id, index) => [id, index]),
  );
  pulm.lessons.sort((a, b) => {
    const ai = rank.get(a.id) ?? 1000 + a.sequence;
    const bi = rank.get(b.id) ?? 1000 + b.sequence;
    return ai - bi || a.id.localeCompare(b.id);
  });
  pulm.lessons.forEach((lesson, index) => {
    lesson.sequence = index + 1;
  });

  if (pulm.exam) {
    pulm.exam.questionIds = [...PULM_EXAM_QUESTION_IDS];
  }

  return program;
}
