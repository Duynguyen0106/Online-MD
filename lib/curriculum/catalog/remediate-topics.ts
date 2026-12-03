import type { CatalogTopic } from "@/lib/curriculum/catalog/types";

/**
 * Catalog topic remediation for medical/curriculum audit findings.
 * Does not invent mechanisms — only reassigns modules, shortens time stamps,
 * rebuilds distractors / cards from the topic's own teaching points, and
 * rotates correct-answer index for catalog quizzes.
 */

/** Catalog boilerplate distractors — not board-quality near-misses. */
const ABSURD_DISTRACTOR =
  /no clinical correlation exists|regulation never occurs|only surgical therapy is relevant|only surgical removal is ever relevant|it occurs only (in vitro|extracellularly)|it has no (physiologic )?regulation|it is irrelevant to neoplasia|it occurs only extracellularly without cells|it has no regulatory inputs|it is clinically irrelevant|it lacks clinical relevance|no regulatory feedback exists|it occurs only after age \d+|feedback loops never participate|feedback regulation never applies|the findings are unrelated to the stated mechanism|findings are unrelated to the stated mechanism/i;

/** Prior remediation templates — still not board-quality near-misses. */
const TEMPLATE_DISTRACTOR =
  /primarily explained only by:|occurs independently of |contradicts the control-point taught/i;

/** Weak near-miss fallbacks from earlier remediation passes — rebuild. */
const WEAK_NEAR_MISS =
  /is offered as the primary explanation for this stem|Neighboring control only:|A look-alike control from .{1,80} — not the keyed mechanism/i;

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

/**
 * CV foundations catalog topics (`y2-cv-*`) plus linked IM pathway companions
 * from the Cardiovascular System content audit (mod-cv + ACS/HF/shock/syncope/VTE).
 */
const CV_PATHWAY_KEYS = new Set([
  "y3-im-acs-ed",
  "y3-im-hf-admit",
  "y3-im-vte-ward",
  "y3-im-pe-workup",
  "y3-im-syncope",
  "y4-im-acs-icu",
  "y4-im-icu-shock",
  "y4-im-shock-types",
  "y4-im-septic-shock",
]);

function isCvFoundationsCatalog(topic: CatalogTopic): boolean {
  return topic.key.startsWith("y2-cv-");
}

function isCvAuditScope(topic: CatalogTopic): boolean {
  return isCvFoundationsCatalog(topic) || CV_PATHWAY_KEYS.has(topic.key);
}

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

function pointOverlapsCorrect(point: string, correct: string): boolean {
  const pt = point.toLowerCase();
  const ct = correct.toLowerCase();
  if (ct.includes(pt.slice(0, Math.min(20, pt.length)))) return true;
  const pointTokens = pt.split(/[^a-z0-9µμ]+/).filter((t) => t.length > 3);
  const correctTokens = ct.split(/[^a-z0-9µμ]+/).filter((t) => t.length > 3);
  if (pointTokens[0] && pointTokens[0] === correctTokens[0]) return true;
  return pointTokens.filter((t) => ct.includes(t)).length >= 2;
}

function thirdPersonVerb(verb: string, subject: string): string {
  const v = verb.trim();
  const last = subject.trim().split(/\s+/).pop() || "";
  const pluralish = /s$/i.test(last) && !/sis$/i.test(last);
  if (/^(is|are)$/i.test(v)) return pluralish ? "are" : "is";
  if (/^depends? on$/i.test(v)) return pluralish ? "depend on" : "depends on";
  if (/^begins with$/i.test(v)) return pluralish ? "begin with" : "begins with";
  if (/ on$/i.test(v)) return v;
  if (/s$/i.test(v)) return pluralish ? v.replace(/s$/i, "") : v;
  return pluralish ? v : `${v}s`;
}

/**
 * Build a near-miss by grafting a neighboring teaching point into the
 * correct answer's predicate — grounded entirely in topic text.
 */
function nearMissFromPoint(point: string, correct: string): string {
  const subject = clip(point, 72);
  const pred = correct.match(
    /\b(underlie[s]?|explain[s]?|cause[s]?|require[s]?|direct[s]?|activate[s]?|release[s]?|impair[s]?|dominate[s]?|indicate[s]?|predict[s]?|show[s]?|facilitate[s]?|depend[s]? on|equals|supplies|produces|features|begins with|creates|forms?|needs?|is|are)\b(.+)$/i,
  );
  if (pred && pred[2] && pred[2].trim().length > 8) {
    const verbOut = thirdPersonVerb(pred[1]!, subject);
    const tail = pred[2].trim();
    return clip(`${subject} ${verbOut} ${tail}`, 150);
  }
  // Contrastive fallback — names the neighboring point as a distractor control,
  // without inventing a new mechanism claim.
  return clip(
    `${subject} is a neighboring control here, not the keyed relationship (${clip(correct, 55)})`,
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
      (ABSURD_DISTRACTOR.test(c) ||
        TEMPLATE_DISTRACTOR.test(c) ||
        WEAK_NEAR_MISS.test(c)),
  );
  // Also rebuild when wrong choices duplicate each other.
  const wrongs = choices.filter((_, i) => i !== correctIdx);
  const hasDupWrong = new Set(wrongs.map((w) => w.toLowerCase())).size < wrongs.length;
  if (!needsFix && !hasDupWrong) {
    return topic.quizChoices;
  }

  const pool = topic.points
    .map((p) => p.trim())
    .filter((p) => p.length > 8 && !pointOverlapsCorrect(p, correct));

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
      clip(
        `${clip(p, 70)} would be the answer only if the keyed control (${clip(correct, 45)}) were ignored`,
        150,
      ),
      correct,
    );
  }
  let n = 0;
  while (distractors.length < 3) {
    const p = pool[n % Math.max(pool.length, 1)] ?? topic.title;
    uniquePush(
      distractors,
      clip(
        `${clip(p, 70)} is adjacent teaching on ${clip(topic.title, 40)}, not the keyed mechanism`,
        150,
      ),
      correct,
    );
    n++;
    if (n > 6) break;
  }
  while (distractors.length < 3) {
    distractors.push(
      clip(
        `A neighboring anchor from ${clip(topic.title, 40)} — not the keyed mechanism (${clip(correct, 40)})`,
        150,
      ),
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

const GENERIC_VIGNETTE =
  /presentation hinges on|care hinges on|clerkship student presents a patient whose care hinges on/i;

/**
 * Expand cryptic slash-tags / one-word teaching points into readable noun phrases.
 * Labels only — no new mechanisms, doses, or guideline claims.
 */
const POINT_LABEL_EXPAND: Record<string, string> = {
  compliance: "Vascular and ventricular compliance",
  gallops: "S3/S4 gallops timing",
  "pr/qrs/qt": "PR, QRS, and QT interval patterns",
  raas: "RAAS activation axis",
  goals: "Perfusion and lactate goal reassessment",
  reentry: "Reentry circuit mechanisms",
  "↑co": "Increased cardiac output in pregnancy",
  "↓svr": "Decreased SVR in pregnancy",
  uremic: "Uremic pericarditis etiology",
  "fibrin clot": "Fibrin clot formation on ruptured plaque",
  "do2 vs vo2": "DO₂ versus VO₂ oxygen-delivery mismatch",
  effusion: "Pericardial effusion spectrum",
  eisenmenger: "Eisenmenger physiology",
  coarctation: "Aortic coarctation patterns",
  "foam cells": "Foam-cell formation in atherogenesis",
  "rv strain": "Right-ventricular strain signs",
  "cancer vte": "Cancer-associated VTE concepts",
  orthostasis: "Orthostatic syncope physiology",
  arrhythmic: "Arrhythmic syncope physiology",
  aortocaval: "Aortocaval compression in pregnancy",
  "sick sinus": "Sick-sinus aging changes",
  "ecmo idea": "ECMO support concept",
  malignant: "Malignant pericarditis etiology",
  "jet lesions": "Endocardial jet-lesion injury",
  "ctpa vs v/q": "CTPA versus V/Q imaging pathway",
  "ecg always": "ECG in every syncope evaluation",
  "map goals": "MAP perfusion goal concepts",
  aneurysms: "Aneurysm pathology patterns",
  dissection: "Arterial dissection pathology",
  "wall stress laplace": "Wall stress (Laplace relationship)",
  "afterload vs preload definitions": "Afterload versus preload definitions",
};

export function expandCrypticPoints(topic: CatalogTopic): CatalogTopic {
  let changed = false;
  const points = topic.points.map((p) => {
    const key = p.trim().toLowerCase();
    const expanded = POINT_LABEL_EXPAND[key];
    if (expanded && expanded !== p) {
      changed = true;
      return expanded;
    }
    // Ultra-short leftovers: prefix with topic title context, still no new claims.
    if (p.trim().length > 0 && p.trim().length < 8) {
      changed = true;
      return `${p.trim()} (${topic.title} anchor)`;
    }
    return p;
  });
  return changed ? { ...topic, points } : topic;
}

/**
 * Ensure quiz explains carry Correct/Why framing from existing text only.
 * Idempotent — appends a distractor footer when missing, without new claims.
 */
export function enrichShortQuizExplain(topic: CatalogTopic): CatalogTopic {
  let explain = (topic.quizExplain || "").trim();
  const correct = (topic.quizChoices[topic.quizCorrect] || explain).trim();
  if (!explain && !correct) return topic;
  const footer =
    " Why not the others: they conflict with the mechanism taught in this chapter.";
  if (explain.length < 60 || !/why|correct/i.test(explain)) {
    const body = explain || correct;
    const anchor = topic.points[0] ? ` Teaching anchor: ${topic.points[0]}.` : "";
    explain = `Correct: ${correct}. Why: ${body}.${anchor}${footer}`;
  } else if (!explain.includes("Why not the others:")) {
    explain = `${explain}${footer}`;
  } else {
    return topic;
  }
  return { ...topic, quizExplain: explain };
}

/**
 * Replace generic template vignettes with anchors from the topic's own points.
 * No new medical claims — only reorders existing teaching labels into a prompt.
 */
export function remediateVignette(topic: CatalogTopic): CatalogTopic {
  const vignette = (topic.vignette || "").trim();
  if (!GENERIC_VIGNETTE.test(vignette)) return topic;
  const anchors = topic.points
    .map((p) => p.trim())
    .filter(Boolean)
    .slice(0, 3)
    .join("; ");
  if (!anchors) return topic;
  const next =
    topic.year >= 3
      ? `A clerkship case on ${topic.title}. Using these anchors (${anchors}), state the first actions, the critical diagnosis not to miss, and one common pitfall.`
      : `On rounds, reason through ${topic.title} using these anchors: ${anchors}. State the mechanism, expected findings, and first stabilizing priority if urgent.`;
  return { ...topic, vignette: next };
}

export function remediateCatalogTopic(topic: CatalogTopic): CatalogTopic {
  let next: CatalogTopic = { ...topic };
  const wasCellMol = topic.moduleId === "mod-cell-mol";
  const cvFoundations = isCvFoundationsCatalog(topic);
  const cvScope = isCvAuditScope(topic);

  const rehome = CELL_MOL_REHOME[topic.key];
  if (rehome) {
    next = { ...next, moduleId: rehome };
  }

  // Honest default study block for placeholder multi-hour catalog stamps.
  if ((wasCellMol || cvFoundations) && next.estimatedMinutes >= 300) {
    next = { ...next, estimatedMinutes: HONEST_DEFAULT_MINUTES };
  }

  if (wasCellMol || cvScope) {
    next = expandCrypticPoints(next);
    next = { ...next, quizChoices: remediateQuizChoices(next) };
    next = rotateQuizCorrect(next);
    next = enrichFlashcardText(next);
    next = enrichShortQuizExplain(next);
    next = remediateVignette(next);
  }

  return next;
}

/** Exported for CV audit regression tests. */
export const ABSURD_DISTRACTOR_RE = ABSURD_DISTRACTOR;

/** Keys included in the Cardiovascular content-audit remediation pass. */
export const CV_AUDIT_PATHWAY_KEYS = [...CV_PATHWAY_KEYS];

/** Apply remediations before catalog lessons/quizzes are built. */
export function remediateCatalogTopics(
  topics: readonly CatalogTopic[],
): CatalogTopic[] {
  return topics.map(remediateCatalogTopic);
}

export const CELL_MOL_REHOME_KEYS = Object.keys(CELL_MOL_REHOME);
