import type { Program } from "@/lib/types/domain";
import { IDS } from "@/lib/curriculum/seed";

/**
 * Teaching order for Cardiovascular System.
 * Pressure, flow, cycle, and conduction come before ischemic and pump disease.
 */
export const CV_LESSON_ORDER = [
  "les-cat-y2-cv-hemodynamics",
  "les-cat-y2-cv-cardiac-cycle",
  "les-cv-1",
  "les-cat-y2-cv-excitation",
  "les-cat-y2-cv-ecg-intervals",
  "les-cat-y2-cv-arrhythmia-mech",
  "les-cv-5",
  "les-cat-y2-cv-coronary",
  "les-cat-y2-cv-lipids-ath",
  "les-cv-7",
  "les-cat-y2-path-vascular-path",
  "les-cv-2",
  "les-cat-y2-cv-acs-path",
  "les-cat-y2-path-heart-path",
  "les-cat-y2-cv-revascular",
  "les-cat-y2-cv-hf-mechanisms",
  "les-cv-3",
  "les-cv-6",
  "les-cat-y2-cv-valves-path",
  "les-cat-y2-cv-endocardium",
  "les-cat-y2-cv-pericardium",
  "les-cat-y2-cv-pericarditis-path",
  "les-cv-8",
  "les-cv-4",
  "les-cat-y2-cv-shock-micro",
  "les-cat-y2-cv-htn-path",
  "les-cat-y2-cv-vascular",
  "les-cat-y2-cv-venous",
  "les-cat-y2-cv-pulmonary-htn",
  "les-cat-y2-cv-congenital-leftouts",
  "les-cat-y2-cv-syncope-phys",
  "les-cat-y2-cv-devices",
  "les-cat-y2-cv-pregnancy",
  "les-cat-y2-cv-aging",
  "les-cat-y2-cv-sports",
] as const;

/** Exam items sampled across the teaching sequence, after those topics are taught. */
export const CV_EXAM_QUESTION_IDS = [
  "qq-cat-y2-cv-hemodynamics",
  "qq-cat-y2-cv-cardiac-cycle",
  "qq-cv-1",
  "eq-cv-1",
  "qq-cat-y2-cv-coronary",
  "qq-cat-y2-cv-lipids-ath",
  "qq-cv-2",
  "qq-cat-y2-cv-acs-path",
  "qq-cv-7",
  "eq-cv-2",
  "qq-cat-y2-cv-hf-mechanisms",
  "eq-cv-3",
  "qq-cv-6",
  "qq-cv-8",
  "qq-cv-4",
  "qq-cat-y2-cv-htn-path",
  "qq-cat-y2-cv-vascular",
  "qq-cat-y2-cv-pulmonary-htn",
  "qq-cat-y2-cv-congenital-leftouts",
  "qq-cv-5",
  "qq-cat-y2-cv-endocardium",
  "qq-cat-y2-cv-devices",
  "qq-cat-y2-cv-pregnancy",
] as const;

/** Sort the cardiovascular module into teaching order and sample the exam across it. */
export function finalizeCardiovascularCurriculum(program: Program): Program {
  const cv = program.phases
    .flatMap((phase) => phase.modules)
    .find((mod) => mod.id === IDS.modCvb);
  if (!cv) return program;

  const rank = new Map<string, number>(
    CV_LESSON_ORDER.map((id, index) => [id, index]),
  );
  cv.lessons.sort((a, b) => {
    const ai = rank.get(a.id) ?? 1000 + a.sequence;
    const bi = rank.get(b.id) ?? 1000 + b.sequence;
    return ai - bi || a.id.localeCompare(b.id);
  });
  cv.lessons.forEach((lesson, index) => {
    lesson.sequence = index + 1;
  });

  if (cv.exam) {
    cv.exam.questionIds = [...CV_EXAM_QUESTION_IDS];
  }

  return program;
}
