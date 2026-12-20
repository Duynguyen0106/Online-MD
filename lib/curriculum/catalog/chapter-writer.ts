import type { CatalogTopic } from "@/lib/curriculum/catalog/types";
import {
  factualEnrichmentAligned,
  factualEnrichmentForTopic,
} from "@/lib/curriculum/catalog/factual-enrichment";
import { figuresMarkdownForTopic } from "@/lib/curriculum/catalog/chapter-figures";
import {
  seeAlsoForTopic,
  seeAlsoMarkdown,
} from "@/lib/curriculum/catalog/see-also";
import { cellMolTeaching } from "@/lib/curriculum/catalog/cell-mol-teaching";
import { cvTeaching } from "@/lib/curriculum/catalog/cv-teaching";
import { pulmTeaching } from "@/lib/curriculum/catalog/pulm-teaching";

function topicTeaching(topicKey: string) {
  return cellMolTeaching(topicKey) ?? cvTeaching(topicKey) ?? pulmTeaching(topicKey);
}

function sentencesOf(text: string): string[] {
  return text
    .trim()
    .split(/(?<=[.!?])\s+/)
    .map((sentence) => sentence.trim())
    .filter(Boolean);
}

function contentWords(text: string): Set<string> {
  const words = text.toLowerCase().match(/[a-z0-9]+/g) ?? [];
  return new Set(
    words
      .filter((word) => word.length > 3)
      .map((word) => (word.endsWith("s") && word.length > 4 ? word.slice(0, -1) : word)),
  );
}

/** Prefer the mechanism sentence that actually explains the clinical finding. */
function mechanismForFinding(mechanism: string, finding: string): string {
  const sentences = sentencesOf(mechanism);
  if (sentences.length === 0) return mechanism.trim();
  const findingWords = contentWords(finding);
  let best = sentences[sentences.length - 1] ?? mechanism.trim();
  let bestScore = -1;
  sentences.forEach((sentence, index) => {
    if (/^(that|they|this|these|those)\b/i.test(sentence) && contentWords(sentence).size < 4) return;
    const words = contentWords(sentence);
    let score = 0;
    for (const word of words) {
      if (findingWords.has(word)) score += 1;
    }
    if (score > bestScore || (score === bestScore && index > 0)) {
      best = sentence;
      bestScore = score;
    }
  });
  return best;
}

/** Measurable objective for a taught catalog point, using the mechanism sentence and the clinical finding. */
export function objectiveForTaughtPoint(topic: CatalogTopic, point: string): string {
  const teaching = topicTeaching(topic.key);
  const mechanism = teaching?.points[point];
  const finding = teaching?.clinical[point];
  if (mechanism && finding) {
    return `Predict this finding: ${finding} The mechanism is: ${mechanismForFinding(mechanism, finding)}`;
  }
  if (finding) return `Predict this finding: ${finding}`;
  if (mechanism) return sentencesOf(mechanism)[0] ?? mechanism.trim();
  return `Explain ${point} and the finding that follows when it fails.`;
}

function yearLabel(year: 1 | 2 | 3 | 4): string {
  if (year === 1) return "Year 1 — Mechanisms & Foundations";
  if (year === 2) return "Year 2 — Organ-System Pathophysiology";
  if (year === 3) return "Year 3 — Core Clerkship";
  return "Year 4 — Advanced / Sub-Internship";
}

function isClinical(year: 1 | 2 | 3 | 4): boolean {
  return year >= 3;
}

/**
 * Turn a compact teaching bullet into textbook-style prose.
 * Declarative content only — no “fill in the blank” study prompts.
 * Each section leads with point-specific enrichment; scaffolding is short and varied.
 */
function proseForPoint(
  point: string,
  topic: CatalogTopic,
  index: number,
): string {
  const n = index + 1;
  const title = topic.title;
  const organ = topic.organSystem;
  const cat = topic.contentCategory;
  const clinical = isClinical(topic.year);
  const taught = topicTeaching(topic.key)?.points[point];
  if (taught) {
    return `### ${n}. ${point}

${taught}
`;
  }
  const localFacts = factualEnrichmentAligned(`${point} ${title}`, topic, 1);
  const factsBlock = localFacts
    ? `${localFacts}\n\n`
    : `**${point}** is a control point in **${title}**. Regulators change its activity; loss or excess produces a bedside or laboratory finding.\n\n`;

  if (clinical) {
    return `### ${n}. ${point}

**${point}.** In ${cat} care focused on **${organ}**, this rule changes orders for **${title}**.

${factsBlock}Stabilize what is unstable, obtain the results that change the branch, start disease-directed therapy when delay harms, and name the finding that would force escalation. Exact doses belong to current guidelines.
`;
  }

  return `### ${n}. ${point}

**${point}.** Control point in **${title}** (${cat}; **${organ}**). Rate, direction, structure, or signaling can increase, decrease, block, or run constitutively at this node.

${factsBlock}Failure at this node should predict a phenotype in **${organ}** care: a clinical finding, lab pattern, imaging clue, or drug effect.
`;
}

function chapterObjectives(topic: CatalogTopic): string {
  const teaching = topicTeaching(topic.key);
  if (teaching) {
    return topic.points
      .slice(0, 4)
      .map((point, index) => `${index + 1}. ${objectiveForTaughtPoint(topic, point)}`)
      .join("\n");
  }
  if (isClinical(topic.year)) {
    return `1. Recognize presentations of **${topic.title}** and triage acuity.\n2. Explain the physiologic basis for the first diagnostic and therapeutic moves.\n3. Sequence initial management and name can’t-miss alternatives.\n4. Anticipate complications and reassessment checkpoints.`;
  }
  return `1. Explain the core mechanism of **${topic.title}** without notes.\n2. Identify regulators and failure modes at each major control point.\n3. Predict clinical or laboratory consequences of pathway disruption.\n4. Discriminate this mechanism from its most important look-alike.`;
}

export function buildChapterFraming(topic: CatalogTopic): string {
  const pointList = topic.points.map((p, i) => `${i + 1}. ${p}`).join("\n");

  return `# ${topic.title}

**${yearLabel(topic.year)}** · ${topic.contentCategory} · ${topic.organSystem}${
    topic.physicianTask ? ` · ${topic.physicianTask}` : ""
  }

## Key points

${pointList}

## Learning objectives

${chapterObjectives(topic)}

> Original Online MD teaching aligned to USMLE Content Outline domains. Verify doses and guidelines with primary sources in clinical care.
`;
}

export function buildChapterCore(topic: CatalogTopic): string {
  const clinical = isClinical(topic.year);
  const bank = topicTeaching(topic.key)
    ? ""
    : factualEnrichmentForTopic(topic, {
        keywordFirst: true,
        maxHits: 2,
      });
  const figures = figuresMarkdownForTopic(topic);
  const figuresBlock = figures ? `\n${figures}\n` : "";
  const sections = topic.points
    .map((p, i) => proseForPoint(p, topic, i))
    .join("\n");

  if (clinical) {
    const relatedClinical = bank
      ? `\n### Related pathways\n\n${bank}\n`
      : "";
    return `## ${topic.title} — clinical approach
${figuresBlock}
### Decision spine

1. **Syndrome** — What is failing?  
2. **Time** — Minutes versus hours?  
3. **Discriminating data** — Which tests change the branch point?  
4. **Initial therapy** — What starts before perfect certainty when delay harms?  
5. **Reassessment** — What finding says the pathway is working or wrong?

${sections}
${relatedClinical}
`;
  }

  const related = bank
    ? `\n### Related pathways\n\n${bank}\n`
    : "";

  return `## ${topic.title} — core mechanisms
${figuresBlock}
${sections}
${related}
`;
}

export function buildChapterClinical(topic: CatalogTopic): string {
  const clinical = isClinical(topic.year);
  const teaching = topicTeaching(topic.key);
  const rows = topic.points
    .map(
      (p, i) =>
        `| ${i + 1} | ${p} | ${
          teaching?.clinical[p] ??
          (clinical
            ? "Decision-changing finding or next timed action"
            : "Expected phenotype, lab, or drug effect")
        } |`,
    )
    .join("\n");

  if (teaching) {
    const findings = topic.points
      .slice(0, 3)
      .map((point) => teaching.clinical[point])
      .filter(Boolean)
      .map((finding) => `- ${finding}`)
      .join("\n");
    return `## Why it matters clinically — ${topic.title}

${teaching.summary}

### Findings this chapter should predict

${findings}

### Correlation table

| # | Mechanism anchor | Clinical prediction |
| --- | --- | --- |
${rows}
`;
  }

  if (clinical) {
    return `## Applied care — ${topic.title}

### Recognition

Build the history around onset, severity, associated features, medications, prior episodes, and red-flag symptoms for **${topic.organSystem}** disease. The exam should be hypothesis-driven: every maneuver should support or weaken **${topic.title}** or a can’t-miss alternative.

### Differential

Carry three lines on the board:

1. Most likely explanation given base rate and the story  
2. Most dangerous explanation you cannot miss  
3. Common mimic that shares early features with **${topic.title}**

### Data and therapy

Choose tests that change management. For each major result, know the branch: *if A, do X; if B, do Y*. Start disease-directed therapy when waiting for certainty causes harm, then reassess on a short clock. Exact drug doses and institutional pathways belong to current guidelines.

### Working table

| # | Chapter rule | Clinical prediction |
| --- | --- | --- |
${rows}

### Disposition thinking

Before leaving the case, state level of care, pending results, precautions, and what would force immediate return to the bedside.

**Remember:** ${topic.quizExplain}
`;
  }

  return `## Why it matters clinically — ${topic.title}

### Clinical threads

1. **Loss of function** — What syndrome appears when the pathway cannot meet demand?  
2. **Gain of function / constitutive activity** — What phenotype appears when the brake is lost?  
3. **Toxic or pharmacologic hit** — Which drugs or toxins act here, and what clue follows?  
4. **Developmental or genetic variant** — How might a congenital defect present across the lifespan?

### Correlation table

| # | Mechanism anchor | Clinical prediction |
| --- | --- | --- |
${rows}

**${topic.quizExplain}**
`;
}

export function buildChapterSynthesis(topic: CatalogTopic): string {
  const checklist = topic.points
    .map((p, i) => `- [ ] ${i + 1}. I can teach: *${p}*`)
    .join("\n");
  const seeAlso = seeAlsoMarkdown(seeAlsoForTopic(topic));

  const teaching = topicTeaching(topic.key);
  const pitfalls = teaching
    ? topic.points
        .slice(0, 3)
        .map((point, index) => {
          const finding = teaching.clinical[point];
          return `${index + 1}. Naming **${point}** without this finding: ${finding}`;
        })
        .join("\n")
    : `1. Stopping at buzzwords without regulation or phenotype  
2. Treating each bullet as unrelated trivia instead of one pathway  
3. Missing the look-alike diagnosis or mechanism  
4. ${
    isClinical(topic.year)
      ? "Starting therapy without a reassessment clock"
      : "Stating a mechanism without a clinical consequence"
  }  
5. Confusing recognition of the title with the ability to teach the chapter aloud`;

  return `## Put it together

### Summary

${teaching?.summary ?? `**${topic.title}** (${yearLabel(topic.year)}; ${topic.contentCategory}; ${topic.organSystem}): ${topic.points.join("; ")}. ${topic.quizExplain}`}

### Common pitfalls

${pitfalls}

### Self-check

${checklist}
- [ ] I can name the finding that appears when this mechanism fails.

${seeAlso}
Pass threshold ≥80%.

### Sources

Exact doses, thresholds, and trial statistics for **${topic.title}** belong to primary sources and current society guidelines. Confirm details in supervised clinical care.

Educational material — confirm doses, thresholds, and regimens with current guidelines and supervised clinical care.
`;
}

/** True when the stored vignette is a meta study-prompt rather than a case stem. */
function isThinVignette(vignette: string | undefined): boolean {
  const v = vignette?.trim() ?? "";
  if (v.length < 200) return true;
  return (
    /Teach .+ using mechanism/i.test(v) ||
    /A learner is asked to explain/i.test(v) ||
    /Outline the mechanism, one clinical consequence/i.test(v) ||
    /On rounds, a patient presentation hinges on/i.test(v) ||
    /State the mechanism, expected findings/i.test(v)
  );
}

/**
 * Synthesize a declarative case/board stem from topic metadata when the
 * catalog vignette is only a study prompt.
 */
function synthesizeVignetteStem(topic: CatalogTopic): string {
  const clinical = isClinical(topic.year);
  const p0 = topic.points[0] ?? topic.title;
  const p1 = topic.points[1] ?? topic.cardFront;
  const p2 = topic.points[2] ?? topic.cardBack;
  const anchors = [p0, p1, p2].filter(Boolean);

  if (clinical) {
    return `A patient presents for care in the **${topic.organSystem}** domain with a problem that centers on **${topic.title}** (${topic.contentCategory}).

Early clues align with: *${anchors[0]}*. A second decision point appears: *${anchors[1]}*.${
      anchors[2] ? ` A third checkpoint—*${anchors[2]}*—separates the leading diagnosis from a can’t-miss alternative.` : ""
    }

Name the syndrome, the most dangerous mimic, the data that change the branch, and the first timed actions, consistent with: ${topic.quizExplain}`;
  }

  return `**${topic.title}** (${topic.contentCategory}; **${topic.organSystem}**).

Control points: *${anchors[0]}*; *${anchors[1]}*${
    anchors[2] ? `; *${anchors[2]}*` : ""
  }.

${topic.quizExplain}`;
}

export function buildChapterVignette(topic: CatalogTopic): string {
  const clinical = isClinical(topic.year);
  const raw = topic.vignette?.trim() ?? "";
  const taughtVignette = topicTeaching(topic.key)?.vignette;
  const stem = taughtVignette
    ? taughtVignette
    : isThinVignette(raw)
      ? synthesizeVignetteStem(topic)
      : raw;

  if (clinical) {
    return `## Case conference — ${topic.title}

### Stem

${stem}

1. Immediate priorities (ABCs / time-critical actions)  
2. Working diagnosis and can’t-miss alternative  
3. Two or three decision-changing data points  
4. Initial management in order  
5. One pitfall that commonly worsens care  

${topic.points.map((p) => `- ${p}`).join("\n")}

${topic.quizExplain}

### Pocket card

**${topic.cardFront}** — ${topic.cardBack}
`;
  }

  return `## Board vignette — ${topic.title}

### Stem

${stem}

### Pocket card

**${topic.cardFront}** — ${topic.cardBack}
`;
}
