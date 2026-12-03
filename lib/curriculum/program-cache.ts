import type { Program } from "@/lib/types/domain";
import { program as seedProgram } from "@/lib/curriculum/seed";
import { applyCurriculumExpansions } from "@/lib/curriculum/expansions";
import { enhanceProgramSeedLessons } from "@/lib/curriculum/seed-chapter-enhance";

/**
 * Single isolate-wide expanded curriculum instance.
 * Workers are ~128MB; cloning+expanding the ~20MB catalog more than once
 * per isolate is what triggers Cloudflare error 1102.
 */
let expandedBase: Program | null = null;

export function getExpandedBaseProgram(): Program {
  if (!expandedBase) {
    expandedBase = enhanceProgramSeedLessons(
      applyCurriculumExpansions(structuredClone(seedProgram) as Program),
    );
  }
  return expandedBase;
}

/** Test helper — drop the singleton between unit tests if needed. */
export function resetExpandedBaseProgramCache() {
  expandedBase = null;
}
