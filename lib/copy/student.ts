/**
 * Student-facing copy helpers.
 * Keep internal ProgressState / gate logic unchanged; only translate for display.
 */
import type { ProgressState } from "@/lib/types/domain";

/**
 * Catalog study-week assumption — same value as estimateCatalogStudyHours
 * in lib/curriculum/catalog/apply.ts (do not invent a different workload).
 */
const CATALOG_WEEKLY_STUDY_HOURS = 40;

/** Round hours/weeks: prefer whole numbers when within 0.05, else one decimal. */
function roundStudyUnits(value: number): number {
  return Math.abs(value - Math.round(value)) < 0.05
    ? Math.round(value)
    : Math.round(value * 10) / 10;
}

function formatStudyUnitLabel(value: number, singular: string, plural: string) {
  const rounded = roundStudyUnits(value);
  const label = Number.isInteger(rounded)
    ? String(rounded)
    : rounded.toFixed(1);
  return { rounded, text: `${label} ${rounded === 1 ? singular : plural}` };
}

/**
 * Human-readable study-time label for catalog cards.
 * <60 min → minutes; 60–600 → hours; >600 → hours + weeks at catalog weekly load.
 * Never invents a duration.
 */
export function formatEstimatedStudyDuration(
  minutes: number | null | undefined,
): string {
  if (minutes == null || !Number.isFinite(minutes) || minutes <= 0) {
    return "Duration not set";
  }
  const wholeMinutes = Math.round(minutes);
  if (wholeMinutes < 60) {
    return `${wholeMinutes} min`;
  }

  const hours = wholeMinutes / 60;
  const { text: hoursText } = formatStudyUnitLabel(hours, "hour", "hours");
  const primary = `~${hoursText}`;

  // Long modules: also express as weeks using the existing 40 hrs/week budget.
  if (wholeMinutes > 600) {
    const weeks = hours / CATALOG_WEEKLY_STUDY_HOURS;
    const { text: weeksText } = formatStudyUnitLabel(weeks, "week", "weeks");
    return `${primary} · ~${weeksText} at ${CATALOG_WEEKLY_STUDY_HOURS} hrs/week`;
  }

  return primary;
}

/**
 * Module header total: same rules as formatEstimatedStudyDuration, with
 * "total (estimate)" after the primary unit. Never invents a duration.
 */
export function formatModuleTotalDuration(
  minutes: number | null | undefined,
): string {
  const base = formatEstimatedStudyDuration(minutes);
  if (base === "Duration not set") return base;
  // "~212 hours · ~5.3 weeks…" → "~212 hours total (estimate) · ~5.3 weeks…"
  // "~1.5 hours" / "45 min" → append " total (estimate)" after the primary unit.
  return base.replace(
    /^(\d+ min|~[\d.]+ hours?)/,
    "$1 total (estimate)",
  );
}

/**
 * True when a concept summary reads like an internal tag, not learner-facing copy.
 * Used to hide fragments on module lesson cards — do not invent replacement prose.
 */
export function isCrypticLessonSummary(
  summary: string | null | undefined,
): boolean {
  if (summary == null) return true;
  const text = summary.trim();
  if (!text) return true;
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length < 6) return true;
  // Slash-heavy tags ("Promoters/enhancers", "G1/S cyclinD-CDK4/6")
  if ((text.match(/\//g) ?? []).length >= 1 && words.length <= 8) return true;
  // No sentence-ending punctuation and no clause verb-ish length → fragment
  if (!/[.!?…]/.test(text) && words.length < 10) return true;
  return false;
}

/**
 * Learner-facing lesson blurb for module cards: full sentences only.
 * Cryptic fragments are omitted (not rewritten).
 */
export function learnerFacingLessonSummary(
  summary: string | null | undefined,
): string | null {
  if (isCrypticLessonSummary(summary)) return null;
  return summary!.trim();
}

export function formatProgressState(state: ProgressState | string | undefined): string {
  switch (state) {
    case "not_started":
    case undefined:
      return "Not started";
    case "in_progress":
      return "In progress";
    case "completed":
    case "mastered":
      return "Complete";
    default:
      return String(state).replace(/_/g, " ");
  }
}

/**
 * CTA label for a lesson based on progress state.
 * Any real progress (in progress, viewed blocks, or percent > 0) → Resume — never "Start lesson".
 */
export function lessonActionLabel(
  state: ProgressState | string | undefined,
  progressHint?: { viewedBlockIds?: string[]; percentComplete?: number },
): string {
  if (state === "completed" || state === "mastered") return "Review lesson";
  const hasProgress =
    state === "in_progress" ||
    (progressHint?.viewedBlockIds?.length ?? 0) > 0 ||
    (progressHint?.percentComplete ?? 0) > 0;
  if (hasProgress) return "Resume";
  return "Start lesson";
}

/** Primary catalog CTA for a module card. */
export function moduleActionLabel(state: ProgressState | string | undefined): string {
  switch (state) {
    case "in_progress":
      return "Resume";
    case "completed":
    case "mastered":
      return "Review";
    default:
      return "Start module";
  }
}

/**
 * Map an existing 1–5 internal difficulty tag to a student-facing band.
 * Returns null when no real rating is present — callers should omit the field.
 */
export function formatDifficultyBand(
  rating: number | null | undefined,
): "Introductory" | "Intermediate" | "Advanced" | null {
  if (rating == null || !Number.isFinite(rating)) return null;
  const n = Math.round(rating);
  if (n < 1 || n > 5) return null;
  if (n <= 2) return "Introductory";
  if (n === 3) return "Intermediate";
  return "Advanced";
}

/** Years 1–2 vs 3–4 from existing phaseKind (no invented taxonomy). */
export function moduleYearBand(card: {
  phaseKind?: "foundations" | "clerkship_core" | "advanced";
  isCoreClerkship?: boolean;
}): "1-2" | "3-4" {
  if (card.phaseKind === "foundations") return "1-2";
  return "3-4";
}

/**
 * Catalog field label for LearnerLevel values (PRECLINICAL / STEP_1 / …).
 * Semantic: board-exam relevance tagging — not curriculum year and not a difficulty score.
 */
export const BOARD_RELEVANCE_FIELD_LABEL = "Board relevance" as const;

/** Shown once above the catalog — do not repeat on every card. */
export const BOARD_RELEVANCE_LEGEND =
  "Board relevance reflects where a module typically sits relative to preclinical, Step 1, clerkship, and Step 2 study — not a difficulty score and not a curriculum year." as const;

/**
 * Mark the first module in each year band from existing catalog order.
 * Does not invent a sequence beyond phase/module order already in the curriculum.
 */
export function markRecommendedStartingPoints<
  T extends {
    id: string;
    phaseKind?: "foundations" | "clerkship_core" | "advanced";
    isCoreClerkship?: boolean;
  },
>(cards: T[]): (T & { isRecommendedStart: boolean })[] {
  const seen = new Set<"1-2" | "3-4">();
  return cards.map((card) => {
    const band = moduleYearBand(card);
    const isRecommendedStart = !seen.has(band);
    if (isRecommendedStart) seen.add(band);
    return { ...card, isRecommendedStart };
  });
}

export function slugifyTopic(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

/** Section progress line for lesson cards (never exposes “content blocks”). */
export function formatSectionProgress(viewed: number, total: number): string {
  if (total <= 0) return "No sections yet";
  if (viewed <= 0) return `0 of ${total} sections complete`;
  if (viewed >= total) return "Complete";
  return `${viewed} of ${total} sections complete`;
}

/** Quiz status line for lesson cards (never says “formative”). */
export function formatQuizProgress(score: number | undefined, passed: boolean): string {
  if (passed) return "Quiz complete";
  if (score != null) return `${Math.round(score * 100)}% · Keep reviewing`;
  return "Check your understanding";
}

/**
 * Lesson card duration line: human hours/minutes plus real section count.
 * Does not invent per-section times — ContentBlock.durationSeconds is sparse.
 * TODO: When section durationSeconds are populated, show expandable section times.
 */
export function formatLessonDurationWithSections(
  minutes: number | null | undefined,
  sectionCount: number,
): string {
  const duration = formatEstimatedStudyDuration(minutes);
  const sections =
    sectionCount === 1 ? "1 section" : `${Math.max(0, sectionCount)} sections`;
  return `${duration} · ${sections}`;
}

/**
 * Function label for the per-lesson formative quiz on module detail cards.
 * Required for lesson mastery in code; does not hard-block next-lesson URLs.
 */
export const LESSON_QUIZ_FUNCTION_LABEL =
  "Required quiz — needed for lesson mastery" as const;

/**
 * Tracked quiz state for module lesson cards — only from real score/pass data.
 * Omit calling this when you only want the function label.
 */
export function formatLessonQuizTrackedState(
  score: number | undefined,
  passed: boolean,
): "Not started" | "Passed" | "Review needed" {
  if (passed) return "Passed";
  if (score != null) return "Review needed";
  return "Not started";
}

export function formatBlockType(blockType: string): string {
  switch (blockType) {
    case "video":
    case "external_media":
      return "Recommended video";
    case "clinical_vignette":
      return "Clinical case";
    case "reading":
      return "Reading";
    case "diagram":
      return "Diagram";
    case "audio":
      return "Audio";
    case "formative_question":
      return "Practice question";
    case "interactive":
      return "Interactive";
    default:
      return blockType.replace(/_/g, " ");
  }
}

export const STUDENT_COPY = {
  productTagline: "Learn medicine from the ground up.",
  productSubhead:
    "A structured medical curriculum that takes you from basic science to organ systems and then into the core clinical rotations.",
  learnFirstPracticeSecond: "Learn first. Practice second.",
  continueLearning: "Continue learning",
  continueLesson: "Continue lesson",
  startLesson: "Start lesson",
  reviewLesson: "Review lesson",
  takeTheQuiz: "Take the quiz",
  checkUnderstanding: "Check your understanding",
  startAssessment: "Start assessment",
  moduleAssessment: "Module assessment",
  questionBank: "Question bank",
  practiceQuestions: "Practice questions",
  startQuestions: "Start questions",
  backToModule: "Back to module",
  nextLesson: "Next lesson",
  watchVideo: "Watch video",
  markAsWatched: "Mark as watched",
  markAsViewed: "Mark as viewed",
  nextSection: "Next section",
  curriculumComplete:
    "You’ve finished the available lessons. Practice with the question bank when you’re ready.",
  qbankIntro:
    "Complete the lessons and assessments before moving on to the question bank for that part of the curriculum.",
  qbankAvailable: "Questions are available for this module.",
  qbankLockedModule: "Complete the module before starting the question bank.",
  continueSupporting:
    "Complete the lesson and check your understanding before moving on.",
  assessmentComplete: "Assessment complete",
  tryAgain: "Try again",
  notCompleted: "Not completed",
  moduleProgressHint: "Complete the lessons and assessment to finish this module.",
  competencyTitle: "Competency map",
  competencyIntro:
    "Evidence updates as you complete lesson sections and quizzes. Suggested focus highlights weaker skill domains from your recent study.",
  competencyDisclaimer:
    "Study evidence from your progress — not a clinical competency certificate.",
  competencyWidgetTitle: "Focus areas",
  competencyViewMap: "View competency map",
  presentationsTitle: "Approach by presentation",
  presentationsIntro:
    "Browse high-yield clinical presentations and jump into linked lessons and cases already in the curriculum.",
  presentationsDisclaimer:
    "Educational pathways only. Exact thresholds and regimens belong to supervised clinical care and current guidelines.",
  libraryTitle: "Open textbooks",
  libraryIntro:
    "Free and openly licensed anatomy, physiology, pathology, pharmacology, and microbiology companions you can read alongside Online MD lessons.",
  libraryPolicy:
    "We link OpenStax and similar OERs for reading. We do not paste commercial textbooks or unauthorized PDF mirrors into the curriculum.",
} as const;

/** Default human descriptions for known modules (by id). Fallback to seed description. */
export const MODULE_DESCRIPTIONS: Record<string, string> = {
  "mod-cell-mol":
    "Learn the cellular and molecular processes that underlie disease.",
  "mod-cell":
    "Learn the cellular and molecular processes that underlie disease.",
  "mod-biochem":
    "Build the metabolic foundations you’ll use throughout medicine.",
  "mod-anatomy":
    "Connect anatomy and development to clinical findings and medical imaging.",
  "mod-immuno":
    "Map innate and adaptive immunity onto hypersensitivity, autoimmunity, transplantation, and vaccines.",
  "mod-pharm":
    "Learn how drugs move through the body, how they work, and how to recognize important drug effects and toxicities.",
  "mod-epi":
    "Interpret medical evidence, quantify risk, and evaluate clinical studies.",
  "mod-ethics":
    "Work through the ethical and professional issues that come up in clinical practice.",
  "mod-cv":
    "Build from cardiac electrophysiology and hemodynamics to ischemic disease, heart failure phenotypes, shock, and valvular/pericardial pathophysiology.",
  "mod-pulm":
    "Learn how ventilation and gas exchange work, then apply them to common lung diseases.",
  "mod-renal":
    "Explain kidney function, fluid balance, electrolytes, and acid–base disorders.",
  "mod-gi":
    "Learn how the GI tract and liver work and how common diseases disrupt them.",
  "mod-endo":
    "Explain hormonal regulation and the major endocrine and reproductive disorders.",
  "mod-heme":
    "Build a framework for anemia, bleeding, clotting, and cancer.",
  "mod-neuro":
    "Learn how the nervous system works and how to approach common neurologic problems.",
  "mod-msk":
    "Connect bones, joints, and muscles to the immune diseases that affect connective tissue.",
  "mod-id":
    "Learn how the immune system responds to infection and how to recognize important pathogens.",
  "mod-im":
    "Learn how to approach common adult patients, from the initial presentation through diagnosis and treatment.",
  "mod-surg":
    "Build a practical framework for common surgical presentations, perioperative care, and the initial assessment of the surgical patient.",
  "mod-peds":
    "Learn how common pediatric problems present differently from adults and how to approach the child and family in clinical practice.",
  "mod-obgyn":
    "Apply a clinical framework to common problems in pregnancy, reproductive health, and women’s health.",
  "mod-psych":
    "Approach common psychiatric presentations, build a differential, and state treatment principles.",
  "mod-fm":
    "Apply clinical reasoning across common problems seen in primary care and longitudinal medicine.",
};

export function moduleDescription(
  moduleId: string,
  fallback?: string,
): string {
  return MODULE_DESCRIPTIONS[moduleId] ?? fallback ?? "";
}
