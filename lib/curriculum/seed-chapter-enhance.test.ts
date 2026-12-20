import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { program } from "@/lib/curriculum/seed";
import {
  enhanceProgramSeedLessons,
  enhanceThinSeedLesson,
} from "@/lib/curriculum/seed-chapter-enhance";

function readingChars(lesson: {
  concepts: { blocks: { blockType: string; bodyMd?: string }[] }[];
}): number {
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

describe("seed-chapter-enhance", () => {
  it("expands thin seed lessons to textbook-length readings", () => {
    const mod = program.phases[0].modules[0];
    const lesson = mod.lessons.find((l) => l.id === "les-cell-1");
    assert.ok(lesson);
    assert.ok(readingChars(lesson) < 4000);

    const enhanced = enhanceThinSeedLesson(structuredClone(lesson), mod);
    assert.ok(
      enhanced.concepts[0].blocks.some((b) =>
        b.title?.includes("How it works"),
      ),
    );
    const body = enhanced.concepts
      .flatMap((c) => c.blocks)
      .map((b) => b.bodyMd || "")
      .join("\n");
    assert.match(body, /confirm doses, thresholds, and regimens/i);
    assert.match(body, /polyubiquitin and degraded by the proteasome/i);
    assert.doesNotMatch(body, /Cell and molecular biology deep frame/i);
    assert.doesNotMatch(body, /Multisystem organ frame/i);
    assert.doesNotMatch(body, /How to use this lesson/i);
    assert.doesNotMatch(body, /By the end of this lesson/i);
    assert.match(body, /Phenotype follows the molecule/);
  });

  it("leaves catalog lessons untouched", () => {
    const fakeMod = program.phases[0].modules[0];
    const catalogish = {
      ...fakeMod.lessons[0],
      id: "les-cat-example",
      concepts: [
        {
          id: "c1",
          lessonId: "les-cat-example",
          title: "Short",
          sequence: 1,
          summary: "x",
          blocks: [
            {
              id: "b1",
              conceptId: "c1",
              blockType: "reading" as const,
              title: "Tiny",
              sequence: 1,
              bodyMd: "short",
            },
          ],
        },
      ],
    };
    const out = enhanceThinSeedLesson(catalogish, fakeMod);
    assert.equal(out.concepts[0].blocks[0].bodyMd, "short");
  });

  it("enhances all non-catalog seed lessons in the program", () => {
    const enhanced = enhanceProgramSeedLessons(structuredClone(program));
    let n = 0;
    for (const phase of enhanced.phases) {
      for (const mod of phase.modules) {
        for (const lesson of mod.lessons) {
          if (lesson.id.startsWith("les-cat-")) continue;
          n++;
          if (mod.id === "mod-cell-mol" || mod.id === "mod-cv" || mod.id === "mod-pulm") {
            const body = lesson.concepts
              .flatMap((c) => c.blocks)
              .map((b) => b.bodyMd || "")
              .join("\n");
            assert.doesNotMatch(body, /Cell and molecular biology deep frame/i);
            assert.doesNotMatch(body, /Acute stroke syndromes/i);
            assert.doesNotMatch(body, /Pathophysiology deep frame/i);
            assert.ok(readingChars(lesson) > 400, `${lesson.id} lost its teaching notes`);
            if (
              lesson.id === "les-cell-7" ||
              lesson.id === "les-cv-6" ||
              lesson.id === "les-cv-7" ||
              lesson.id === "les-cv-5" ||
              lesson.id === "les-pulm-1" ||
              lesson.id === "les-pulm-2"
            ) {
              assert.ok(
                readingChars(lesson) >= 2500,
                `${lesson.id} is still a short bridge (${readingChars(lesson)})`,
              );
            }
            continue;
          }
          assert.ok(
            readingChars(lesson) >= 4000,
            `${lesson.id} still thin (${readingChars(lesson)})`,
          );
        }
      }
    }
    assert.ok(n >= 20);
  });
});
