import assert from "node:assert/strict";
import { describe, it } from "node:test";
import type { ModuleCatalogCard } from "@/components/student/module-catalog";
import { selectDashboardCurriculumByYear } from "@/lib/curriculum/module-catalog-cards";
import type { Phase } from "@/lib/types/domain";

function card(
  partial: Partial<ModuleCatalogCard> & Pick<ModuleCatalogCard, "id" | "title">,
): ModuleCatalogCard {
  return {
    objective: "Objective",
    topicArea: "Topic",
    estimatedMinutes: 60,
    boardRelevance: "Preclinical",
    difficultyLabel: null,
    percentComplete: 0,
    lessonCount: 1,
    ...partial,
  };
}

describe("selectDashboardCurriculumByYear", () => {
  const phases = [
    {
      id: "phase-1",
      name: "Years 1–2 · Preclinical medicine",
      description:
        "Build your preclinical foundation through the core sciences and organ systems.",
      phaseKind: "foundations",
      sequence: 1,
      modules: [],
    },
    {
      id: "phase-2",
      name: "Years 3–4 · Clinical medicine",
      description:
        "Put the science into practice through the core clinical rotations.",
      phaseKind: "clerkship_core",
      sequence: 2,
      modules: [],
    },
  ] as unknown as Phase[];

  it("takes the first 3 modules per year band in catalog order", () => {
    const cards = [
      card({ id: "a", title: "A", phaseKind: "foundations", isRecommendedStart: true }),
      card({ id: "b", title: "B", phaseKind: "foundations" }),
      card({ id: "c", title: "C", phaseKind: "foundations" }),
      card({ id: "d", title: "D", phaseKind: "foundations" }),
      card({
        id: "e",
        title: "E",
        phaseKind: "clerkship_core",
        isRecommendedStart: true,
      }),
      card({ id: "f", title: "F", phaseKind: "clerkship_core" }),
    ];

    const groups = selectDashboardCurriculumByYear(cards, phases, 3);
    assert.equal(groups.length, 2);
    assert.deepEqual(
      groups[0]!.cards.map((c) => c.id),
      ["a", "b", "c"],
    );
    assert.deepEqual(
      groups[1]!.cards.map((c) => c.id),
      ["e", "f"],
    );
    assert.equal(groups[0]!.label, "Years 1–2");
    assert.equal(groups[1]!.label, "Years 3–4");
  });

  it("keeps phase descriptions that add information beyond the year heading", () => {
    const cards = [
      card({ id: "a", title: "A", phaseKind: "foundations" }),
      card({ id: "e", title: "E", phaseKind: "clerkship_core" }),
    ];
    const groups = selectDashboardCurriculumByYear(cards, phases, 3);
    assert.match(groups[0]!.description ?? "", /preclinical foundation/i);
    assert.match(groups[1]!.description ?? "", /clinical rotations/i);
  });

  it("drops descriptions that only restate the year heading", () => {
    const redundantPhases = [
      {
        id: "phase-1",
        name: "Years 1–2",
        description: "Years 1–2",
        phaseKind: "foundations",
        sequence: 1,
        modules: [],
      },
    ] as unknown as Phase[];
    const cards = [card({ id: "a", title: "A", phaseKind: "foundations" })];
    const groups = selectDashboardCurriculumByYear(cards, redundantPhases, 3);
    assert.equal(groups[0]!.description, null);
  });
});
