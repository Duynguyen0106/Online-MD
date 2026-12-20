import type { CatalogTopic } from "@/lib/curriculum/catalog/types";
import { cellMolTeaching } from "@/lib/curriculum/catalog/cell-mol-teaching";
import { cvTeaching } from "@/lib/curriculum/catalog/cv-teaching";
import { pulmTeaching } from "@/lib/curriculum/catalog/pulm-teaching";

/**
 * Catalog topic remediation for medical/curriculum audit findings.
 * Does not invent mechanisms — only reassigns modules, shortens time stamps,
 * rebuilds distractors / cards from the topic's own teaching points, and
 * rotates correct-answer index for catalog quizzes.
 */

const ABSURD_DISTRACTOR =
  /no clinical correlation exists|regulation never occurs|only surgical therapy is relevant|it occurs only (in vitro|extracellularly)|it has no (physiologic )?regulation|it is irrelevant to neoplasia|it occurs only extracellularly without cells|it has no regulatory inputs/i;

/** Prior remediation templates — still not board-quality near-misses. */
const TEMPLATE_DISTRACTOR =
  /primarily explained only by:|occurs independently of |contradicts the control-point taught/i;

/** Organ / sister-module topics wrongly parked under mod-cell-mol. */
const CELL_MOL_REHOME: Record<string, string> = {
  "y2-path-heart-path": "mod-cv",
  "y2-path-lung-path": "mod-pulm",
  "y2-path-gi-path": "mod-gi",
  "y2-path-vascular-path": "mod-cv",
  "y2-path-infectious-path": "mod-id",
  "y2-path-environment-path": "mod-id",
  "y1-cell-environ2": "mod-id",
  "y2-path-immuno-path": "mod-immuno",
  "y1-cell-immunopath2": "mod-immuno",
  "y1-cell-hemostasis-path": "mod-heme",
};

/** Default first-pass block when catalog stamped 300 min without a real estimate. */
const HONEST_DEFAULT_MINUTES = 60;

function clip(text: string, max = 110): string {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  return `${t.slice(0, max - 1).trim()}…`;
}

function stableSlot(key: string): 0 | 1 | 2 | 3 {
  let h = 2166136261;
  for (let i = 0; i < key.length; i++) {
    h ^= key.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return ((h >>> 0) % 4) as 0 | 1 | 2 | 3;
}

/**
 * Build a near-miss by grafting a neighboring teaching point into the
 * correct answer's predicate — grounded entirely in topic text.
 */
function nearMissFromPoint(point: string, correct: string): string {
  const subject = clip(point, 72);
  const pred = correct.match(
    /\b(underlie[s]?|explain[s]?|cause[s]?|require[s]?|direct[s]?|activate[s]?|release[s]?|impair[s]?|dominate[s]?|indicate[s]?|predict[s]?|show[s]?|facilitate[s]?|depend[s]? on|forms?|needs?|is|are)\b(.+)$/i,
  );
  if (pred && pred[2] && pred[2].trim().length > 10) {
    const verb = pred[1];
    const tail = pred[2].trim();
    // Prefer singular "underlies" style when subject is a short label.
    const verbOut =
      /underlie/i.test(verb) && !/s$/i.test(verb) ? "underlies" : verb;
    return clip(`${subject} ${verbOut} ${tail}`, 150);
  }
  return clip(
    `${subject} is offered as the primary explanation for this stem`,
    150,
  );
}

function uniquePush(list: string[], value: string, correct: string) {
  const v = value.trim();
  if (!v) return;
  if (v.toLowerCase() === correct.toLowerCase()) return;
  if (list.some((x) => x.toLowerCase() === v.toLowerCase())) return;
  list.push(v);
}

/**
 * Build three near-miss distractors from other teaching points on the same topic.
 * Falls back to contrastive wording derived from those points —
 * still grounded in topic text, not new medical claims.
 */
export function remediateQuizChoices(
  topic: CatalogTopic,
): CatalogTopic["quizChoices"] {
  const choices = [...topic.quizChoices] as string[];
  const correctIdx = topic.quizCorrect;
  const correct = choices[correctIdx] ?? topic.quizExplain;

  const needsFix = choices.some(
    (c, i) =>
      i !== correctIdx &&
      (ABSURD_DISTRACTOR.test(c) || TEMPLATE_DISTRACTOR.test(c)),
  );
  // Also rebuild when wrong choices duplicate each other.
  const wrongs = choices.filter((_, i) => i !== correctIdx);
  const hasDupWrong = new Set(wrongs.map((w) => w.toLowerCase())).size < wrongs.length;
  if (!needsFix && !hasDupWrong) {
    return topic.quizChoices;
  }

  const pool = topic.points
    .map((p) => p.trim())
    .filter(
      (p) =>
        p.length > 8 &&
        !correct.toLowerCase().includes(p.toLowerCase().slice(0, 20)),
    );

  const distractors: string[] = [];
  for (const p of pool) {
    if (distractors.length >= 3) break;
    uniquePush(distractors, nearMissFromPoint(p, correct), correct);
  }
  // Extra pool pass with lighter clipping if still short.
  for (const p of pool) {
    if (distractors.length >= 3) break;
    uniquePush(
      distractors,
      clip(`${clip(p, 80)} accounts for the finding without the key control in the correct choice`, 150),
      correct,
    );
  }
  let n = 0;
  while (distractors.length < 3) {
    const p = pool[n % Math.max(pool.length, 1)] ?? topic.title;
    uniquePush(
      distractors,
      clip(`Neighboring control only: ${clip(p, 90)}`, 150),
      correct,
    );
    n++;
    if (n > 6) break;
  }
  while (distractors.length < 3) {
    distractors.push(
      clip(`A look-alike control from ${clip(topic.title, 50)} — not the keyed mechanism`, 150),
    );
  }

  const next = [...choices] as [string, string, string, string];
  let d = 0;
  for (let i = 0; i < 4; i++) {
    if (i === correctIdx) continue;
    next[i] = distractors[d++]!;
  }
  return next;
}

/** Move the correct choice to a stable non-zero-biased slot from the topic key. */
export function rotateQuizCorrect(topic: CatalogTopic): CatalogTopic {
  const choices = [...topic.quizChoices];
  if (choices.length !== 4) return topic;
  const from = topic.quizCorrect;
  if (from < 0 || from > 3) return topic;
  const to = stableSlot(topic.key);
  if (to === from) return topic;
  const correct = choices[from]!;
  const wrongs = choices.filter((_, i) => i !== from);
  const next: string[] = [];
  let w = 0;
  for (let i = 0; i < 4; i++) {
    next.push(i === to ? correct : wrongs[w++]!);
  }
  return {
    ...topic,
    quizChoices: next as CatalogTopic["quizChoices"],
    quizCorrect: to,
  };
}

/** Expand pocket-card back from unused teaching points (no new claims). */
export function enrichFlashcardText(topic: CatalogTopic): CatalogTopic {
  const parts = topic.points.map((p) => clip(p, 60)).filter(Boolean);
  if (parts.length === 0) return topic;
  const back = parts.slice(0, 4).join(" · ");
  const front =
    topic.cardFront?.trim() && topic.cardFront.trim() !== topic.title
      ? topic.cardFront
      : `${topic.title} — key controls`;
  return { ...topic, cardFront: front, cardBack: back };
}

export function remediateCatalogTopic(topic: CatalogTopic): CatalogTopic {
  let next: CatalogTopic = { ...topic };
  const wasCellMol = topic.moduleId === "mod-cell-mol";

  const rehome = CELL_MOL_REHOME[topic.key];
  if (rehome) {
    next = { ...next, moduleId: rehome };
  }

  // Honest default study block for placeholder multi-hour catalog stamps.
  if (
    (wasCellMol || next.moduleId === "mod-cv" || next.moduleId === "mod-pulm") &&
    next.estimatedMinutes >= 300
  ) {
    next = { ...next, estimatedMinutes: HONEST_DEFAULT_MINUTES };
  }

  if (next.key === "y2-cv-pulmonary-htn") {
    next = {
      ...next,
      points: next.points.map((point) =>
        point.startsWith("Current mPAP definition")
          ? "Mean pulmonary artery pressure definition"
          : point,
      ),
    };
  }

  if (wasCellMol) {
    if (next.key === "y1-cell-apoptosis") {
      next = {
        ...next,
        points: next.points.map((point) =>
          point.startsWith("Too little apoptosis")
            ? "Too little apoptosis favors cancer and autoimmunity; excess cell death contributes to tissue loss"
            : point,
        ),
      };
    }
    const teaching = cellMolTeaching(next.key);
    if (teaching) {
      next = {
        ...next,
        quizStem: teaching.quiz.stem,
        quizChoices: teaching.quiz.choices,
        quizCorrect: teaching.quiz.correct,
        quizExplain: teaching.quiz.explain,
        vignette: teaching.vignette,
      };
    } else {
      next = { ...next, quizChoices: remediateQuizChoices(next) };
    }
    next = rotateQuizCorrect(next);
    next = enrichFlashcardText(next);
  }

  if (next.moduleId === "mod-cv") {
    const teaching = cvTeaching(next.key);
    if (teaching) {
      next = {
        ...next,
        quizStem: teaching.quiz.stem,
        quizChoices: teaching.quiz.choices,
        quizCorrect: teaching.quiz.correct,
        quizExplain: teaching.quiz.explain,
        vignette: teaching.vignette,
      };
    } else {
      next = { ...next, quizChoices: remediateQuizChoices(next) };
    }
    next = rotateQuizCorrect(next);
    next = enrichFlashcardText(next);
  }

  if (next.moduleId === "mod-pulm") {
    const teaching = pulmTeaching(next.key);
    if (teaching) {
      next = {
        ...next,
        quizStem: teaching.quiz.stem,
        quizChoices: [...teaching.quiz.choices],
        quizCorrect: teaching.quiz.correct,
        quizExplain: teaching.quiz.explain,
        vignette: teaching.vignette,
      };
    } else {
      next = { ...next, quizChoices: remediateQuizChoices(next) };
    }
    next = rotateQuizCorrect(next);
    next = enrichFlashcardText(next);
  }

  return next;
}

/** Apply remediations before catalog lessons/quizzes are built. */
export function remediateCatalogTopics(
  topics: readonly CatalogTopic[],
): CatalogTopic[] {
  return topics.map(remediateCatalogTopic);
}

export const CELL_MOL_REHOME_KEYS = Object.keys(CELL_MOL_REHOME);
