import type { ContentBlock, Lesson, Module } from "@/lib/types/domain";
import { factualEnrichmentForTopic } from "@/lib/curriculum/catalog/factual-enrichment";
import {
  SEED_SEE_ALSO,
  seeAlsoMarkdown,
} from "@/lib/curriculum/catalog/see-also";
import { STUDENT_SOURCES_FOOTER } from "@/lib/copy/sanitize-student-content";
import { SEED_LESSON_TEACHING } from "@/lib/curriculum/seed-lesson-teaching";

const MIN_READING_CHARS = 4000;

function readingChars(lesson: Lesson): number {
  let n = 0;
  for (const c of lesson.concepts) {
    for (const b of c.blocks) {
      if (b.blockType === "reading" || b.blockType === "clinical_vignette") {
        n += b.bodyMd?.length ?? 0;
      }
    }
  }
  return n;
}

function collectPoints(lesson: Lesson): string[] {
  const points: string[] = [];
  for (const c of lesson.concepts) {
    if (c.summary) points.push(c.summary);
    for (const b of c.blocks) {
      if (b.blockType === "reading" && b.title) points.push(b.title);
    }
  }
  return [...new Set(points)].slice(0, 6);
}

function existingReadingMarkdown(lesson: Lesson): string {
  const parts: string[] = [];
  for (const c of lesson.concepts) {
    for (const b of c.blocks) {
      if (b.blockType === "reading" && b.bodyMd?.trim()) {
        parts.push(`### ${b.title}\n\n${b.bodyMd.trim()}`);
      }
    }
  }
  return parts.join("\n\n");
}

function nonReadingBlocks(lesson: Lesson): ContentBlock[] {
  const out: ContentBlock[] = [];
  for (const c of lesson.concepts) {
    for (const b of c.blocks) {
      if (b.blockType !== "reading") out.push(b);
    }
  }
  return out;
}

/** Map seed modules to catalog enrichment category/organ labels. */
function enrichmentContext(module: Module): {
  contentCategory: string;
  organSystem: string;
} {
  const id = module.id;
  if (id === "mod-cell-mol")
    return { contentCategory: "Cell Biology", organSystem: "Multisystem" };
  if (id === "mod-cv")
    return { contentCategory: "Pathophysiology", organSystem: "Cardiovascular" };
  if (id === "mod-pulm")
    return { contentCategory: "Pathophysiology", organSystem: "Respiratory" };
  if (id === "mod-renal")
    return { contentCategory: "Pathophysiology", organSystem: "Renal / Urinary" };
  if (id === "mod-gi")
    return {
      contentCategory: "Pathophysiology",
      organSystem: "Gastrointestinal",
    };
  if (id === "mod-endo")
    return { contentCategory: "Pathophysiology", organSystem: "Endocrine" };
  if (id === "mod-heme")
    return {
      contentCategory: "Pathophysiology",
      organSystem: "Hematopoietic / Lymphoreticular",
    };
  if (id === "mod-neuro")
    return { contentCategory: "Pathophysiology", organSystem: "Nervous System" };
  if (id === "mod-msk")
    return {
      contentCategory: "Pathophysiology",
      organSystem: "Musculoskeletal",
    };
  if (id === "mod-id")
    return { contentCategory: "Microbiology", organSystem: "Multisystem" };
  if (id === "mod-im")
    return { contentCategory: "Internal Medicine", organSystem: "Multisystem" };
  if (id === "mod-surg")
    return { contentCategory: "Surgery", organSystem: "Multisystem" };
  if (id === "mod-peds")
    return { contentCategory: "Pediatrics", organSystem: "Pediatric" };
  if (id === "mod-obgyn")
    return {
      contentCategory: "Obstetrics & Gynecology",
      organSystem: "Reproductive",
    };
  if (id === "mod-psych")
    return { contentCategory: "Psychiatry", organSystem: "Behavioral Health" };
  if (id === "mod-fm")
    return { contentCategory: "Family Medicine", organSystem: "Multisystem" };
  return { contentCategory: "Pathophysiology", organSystem: "Multisystem" };
}

const SOURCES_FOOTER = STUDENT_SOURCES_FOOTER;

const HAS_SOURCES_RE =
  /##?\s*sources\b|##?\s*references\b|guideline \/ reference|REFERENCE_REVIEW_REQUIRED|confirm doses, thresholds/i;

/** Append a REFERENCE_REVIEW_REQUIRED Sources block when missing (no invented citations). */
export function ensureSourcesFooter(lesson: Lesson): Lesson {
  const body = lesson.concepts
    .flatMap((c) => c.blocks)
    .map((b) => b.bodyMd || "")
    .join("\n");
  if (HAS_SOURCES_RE.test(body)) return lesson;

  let appended = false;
  const concepts = lesson.concepts.map((c) => {
    if (appended) return c;
    const readingBlocks = c.blocks.filter((b) => b.blockType === "reading");
    const target = readingBlocks[readingBlocks.length - 1];
    if (!target?.bodyMd?.trim()) return c;
    appended = true;
    return {
      ...c,
      blocks: c.blocks.map((b) =>
        b.id === target.id
          ? { ...b, bodyMd: `${(b.bodyMd ?? "").trimEnd()}\n${SOURCES_FOOTER}` }
          : b,
      ),
    };
  });

  if (!appended) {
    // No reading block — add a short sources-only reading on the first concept.
    const first = concepts[0];
    if (!first) return lesson;
    const conceptId = first.id;
    concepts[0] = {
      ...first,
      blocks: [
        ...first.blocks,
        {
          id: `blk-src-${lesson.id}`,
          conceptId,
          blockType: "reading",
          title: "Sources",
          sequence: first.blocks.length + 1,
          bodyMd: `# Sources\n${SOURCES_FOOTER}`,
        },
      ],
    };
  }

  return { ...lesson, concepts };
}

/** Keep taught seed lessons on their own mechanism, in reading order. */
function enhanceCellMolSeedLesson(lesson: Lesson): Lesson {
  const points = collectPoints(lesson);
  const prior = existingReadingMarkdown(lesson);
  const extras = nonReadingBlocks(lesson).map((b, i) => ({
    ...b,
    sequence: 5 + i,
  }));
  const conceptId = `con-enh-${lesson.id}`;
  const summaries = lesson.concepts
    .map((concept) => concept.summary)
    .filter(Boolean);
  const teaching = SEED_LESSON_TEACHING[lesson.id];
  const clinicalBody = teaching?.clinical
    ?? `${summaries.map((summary) => `- ${summary}`).join("\n")}

${prior}`;
  const synthesisBody = teaching?.synthesis ?? summaries.join(" ");
  const chapterBlocks: ContentBlock[] = [
    {
      id: `blk-enh-${lesson.id}-ch1`,
      conceptId,
      blockType: "reading",
      title: "1. The basics",
      sequence: 1,
      bodyMd: `# ${lesson.title}

${(summaries.length ? summaries : [lesson.title]).join("\n\n")}
`,
    },
    {
      id: `blk-enh-${lesson.id}-ch2`,
      conceptId,
      blockType: "reading",
      title: "2. How it works",
      sequence: 2,
      bodyMd: `## ${lesson.title}

${prior || lesson.title}
`,
    },
    {
      id: `blk-enh-${lesson.id}-ch3`,
      conceptId,
      blockType: "reading",
      title: "3. Why it matters clinically",
      sequence: 3,
      bodyMd: `## Why it matters clinically — ${lesson.title}

${clinicalBody}
`,
    },
    {
      id: `blk-enh-${lesson.id}-ch4`,
      conceptId,
      blockType: "reading",
      title: "4. Put it together",
      sequence: 4,
      bodyMd: `## Put it together — ${lesson.title}

${synthesisBody}

${seeAlsoMarkdown(SEED_SEE_ALSO[lesson.id] ?? [])}
${SOURCES_FOOTER}
`,
    },
    ...extras,
  ];

  return ensureSourcesFooter({
    ...lesson,
    concepts: [
      {
        id: conceptId,
        lessonId: lesson.id,
        title: lesson.title,
        sequence: 1,
        summary: points[0] ?? lesson.title,
        blocks: chapterBlocks,
      },
    ],
  });
}

/**
 * Expand thin seed/expansion lessons into textbook-style chapter blocks
 * while preserving diagrams, videos, and vignettes.
 */
export function enhanceThinSeedLesson(
  lesson: Lesson,
  module: Module,
): Lesson {
  if (lesson.id.startsWith("les-cat-")) return lesson;
  if (
    lesson.id === "les-cell-8" ||
    module.id === "mod-cell-mol" ||
    lesson.moduleId === "mod-cell-mol" ||
    module.id === "mod-cv" ||
    lesson.moduleId === "mod-cv" ||
    module.id === "mod-pulm" ||
    lesson.moduleId === "mod-pulm"
  ) {
    return enhanceCellMolSeedLesson(lesson);
  }
  if (readingChars(lesson) >= MIN_READING_CHARS) {
    return ensureSourcesFooter(lesson);
  }

  const points = collectPoints(lesson);
  const ctx = enrichmentContext(module);
  const enrichment = factualEnrichmentForTopic({
    title: lesson.title,
    points: points.length ? points : [lesson.title],
    quizExplain: points[0] ?? lesson.title,
    cardBack: module.title,
    contentCategory: ctx.contentCategory,
    organSystem: ctx.organSystem,
  });

  const prior = existingReadingMarkdown(lesson);
  const extras = nonReadingBlocks(lesson).map((b, i) => ({
    ...b,
    sequence: 5 + i,
  }));

  const conceptId = `con-enh-${lesson.id}`;
  const chapterBlocks: ContentBlock[] = [
    {
      id: `blk-enh-${lesson.id}-ch1`,
      conceptId,
      blockType: "reading",
      title: "1. The basics",
      sequence: 1,
      bodyMd: `# ${lesson.title}

**Module:** ${module.title}

${(points.length ? points : [lesson.title]).map((p, i) => `${i + 1}. ${p}`).join("\n")}
`,
    },
    {
      id: `blk-enh-${lesson.id}-ch2`,
      conceptId,
      blockType: "reading",
      title: "2. How it works",
      sequence: 2,
      bodyMd: `## ${lesson.title} — how it works

### Key points

${enrichment || `${lesson.title} in ${module.title}.`}

### Teaching notes from this lesson

${prior || lesson.title}

${(points.length ? points : [lesson.title]).map((p, i) => `### ${i + 1}. ${p}

**${p}.** Control point in **${lesson.title}** (${module.title}).
`).join("\n")}
`,
    },
    {
      id: `blk-enh-${lesson.id}-ch3`,
      conceptId,
      blockType: "reading",
      title: "3. Why it matters clinically",
      sequence: 3,
      bodyMd: `## Why it matters clinically — ${lesson.title}

### Clinical threads

1. **Loss of function** — What syndrome appears when the pathway cannot meet demand?  
2. **Gain of function** — What appears when a brake is lost?  
3. **Toxic/pharmacologic hit** — Which agents act here?  
4. **Look-alike** — What is the most important mimic, and what discriminates it?

### Bridge table

| # | Anchor | Clinical prediction |
| --- | --- | --- |
${(points.length ? points : [lesson.title]).map((p, i) => `| ${i + 1} | ${p} | Phenotype, lab, imaging, or drug effect when this node fails |`).join("\n")}
`,
    },
    {
      id: `blk-enh-${lesson.id}-ch4`,
      conceptId,
      blockType: "reading",
      title: "4. Put it together",
      sequence: 4,
      bodyMd: `## Put it together — ${lesson.title}

### Summary

**${lesson.title}** (module: ${module.title}): ${(points.length ? points : [lesson.title]).join("; ")}.

### Common mistakes

1. Stopping at isolated facts without regulation or phenotype  
2. Missing the look-alike diagnosis  
3. Stating a mechanism without a clinical consequence  

### Self-check

${(points.length ? points : [lesson.title]).map((p, i) => `- [ ] ${i + 1}. I can teach: *${p}*`).join("\n")}
- [ ] I can state one clinical consequence and one common misconception.

${seeAlsoMarkdown(SEED_SEE_ALSO[lesson.id] ?? [])}
Pass threshold ≥80%.
${SOURCES_FOOTER}
`,
    },
    ...extras,
  ];

  return ensureSourcesFooter({
    ...lesson,
    estimatedMinutes: Math.max(lesson.estimatedMinutes, 90),
    concepts: [
      {
        id: conceptId,
        lessonId: lesson.id,
        title: lesson.title,
        sequence: 1,
        summary: points[0] ?? lesson.title,
        blocks: chapterBlocks,
      },
    ],
  });
}

export function enhanceProgramSeedLessons<
  T extends { phases: { modules: Module[] }[] },
>(program: T): T {
  for (const phase of program.phases) {
    for (const mod of phase.modules) {
      mod.lessons = mod.lessons.map((lesson) =>
        ensureSourcesFooter(enhanceThinSeedLesson(lesson, mod)),
      );
    }
  }
  return program;
}
