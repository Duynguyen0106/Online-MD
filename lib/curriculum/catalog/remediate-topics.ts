import type { CatalogTopic } from "@/lib/curriculum/catalog/types";

/**
 * Catalog topic remediation for medical/curriculum audit findings.
 * Does not invent mechanisms — only reassigns modules, shortens time stamps,
 * and rebuilds distractors from the topic's own teaching points.
 */

const ABSURD_DISTRACTOR =
  /no clinical correlation exists|regulation never occurs|only surgical therapy is relevant|it occurs only (in vitro|extracellularly)|it has no (physiologic )?regulation|it is irrelevant to neoplasia|it occurs only extracellularly without cells|it has no regulatory inputs/i;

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

/**
 * Build three near-miss distractors from other teaching points on the same topic.
 * Falls back to negated / misplaced-control wording derived from those points —
 * still grounded in topic text, not new medical claims.
 */
export function remediateQuizChoices(
  topic: CatalogTopic,
): CatalogTopic["quizChoices"] {
  const choices = [...topic.quizChoices] as string[];
  const correctIdx = topic.quizCorrect;
  const correct = choices[correctIdx] ?? topic.quizExplain;

  const needsFix = choices.some(
    (c, i) => i !== correctIdx && ABSURD_DISTRACTOR.test(c),
  );
  if (!needsFix) {
    return topic.quizChoices;
  }

  const pool = topic.points
    .map((p) => clip(p))
    .filter((p) => p.length > 12 && !correct.toLowerCase().includes(p.toLowerCase().slice(0, 24)));

  const distractors: string[] = [];
  for (const p of pool) {
    if (distractors.length >= 3) break;
    // Misattribute: present a real point as if it alone answered the stem.
    distractors.push(`Primarily explained only by: ${p}`);
  }
  // If still short, derive look-alike denials from remaining points (not absurd generics).
  while (distractors.length < 3 && pool.length > 0) {
    const p = pool[distractors.length % pool.length]!;
    distractors.push(`Occurs independently of ${clip(p, 70)}`);
  }
  while (distractors.length < 3) {
    distractors.push(
      `Contradicts the control-point taught for ${clip(topic.title, 60)}`,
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

export function remediateCatalogTopic(topic: CatalogTopic): CatalogTopic {
  let next: CatalogTopic = { ...topic };
  const wasCellMol = topic.moduleId === "mod-cell-mol";

  const rehome = CELL_MOL_REHOME[topic.key];
  if (rehome) {
    next = { ...next, moduleId: rehome };
  }

  // Honest default study block for former/current cell-mol catalog stamps only.
  if (wasCellMol && next.estimatedMinutes >= 300) {
    next = { ...next, estimatedMinutes: HONEST_DEFAULT_MINUTES };
  }

  if (wasCellMol) {
    next = { ...next, quizChoices: remediateQuizChoices(next) };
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
