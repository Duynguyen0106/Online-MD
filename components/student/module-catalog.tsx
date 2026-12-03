import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ModuleCatalogCardView } from "@/components/student/module-catalog-card";
import { BOARD_RELEVANCE_LEGEND, slugifyTopic } from "@/lib/copy/student";

export type ModuleCatalogCard = {
  id: string;
  title: string;
  /** Short objective / description from existing curriculum copy */
  objective: string;
  /** Topic area — phase name from curriculum */
  topicArea: string;
  /** Sum of lesson estimatedMinutes; null when no data */
  estimatedMinutes: number | null;
  /**
   * Board relevance from existing LearnerLevel inference / overrides.
   * Not curriculum year and not a difficulty score.
   */
  boardRelevance: string;
  /**
   * Student-facing difficulty band when a real rating exists.
   * Omit from the card when null — do not invent placeholders.
   */
  difficultyLabel: string | null;
  progressState?: string;
  percentComplete: number;
  lessonCount: number;
  isCoreClerkship?: boolean;
  /** Existing curriculum phaseKind — used for Years 1–2 / 3–4 findability */
  phaseKind?: "foundations" | "clerkship_core" | "advanced";
  /** First module in each year band from catalog order (not an invented path). */
  isRecommendedStart?: boolean;
  /**
   * TODO: When module prerequisite IDs exist in curriculum data, pass them here
   * as links/tags. Do not invent sequencing until that data exists.
   */
  prerequisiteIds?: string[];
};

export function ModuleCatalog({
  cards,
  emptyMessage = "No curriculum modules are available in this build yet.",
}: {
  cards: ModuleCatalogCard[];
  emptyMessage?: string;
}) {
  if (cards.length === 0) {
    return (
      <div
        role="status"
        className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6"
      >
        <h2 className="font-[family-name:var(--font-display)] text-xl">
          No modules yet
        </h2>
        <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
          {emptyMessage}
        </p>
        <Button asChild className="min-h-11">
          <Link href="/dashboard">Back to dashboard</Link>
        </Button>
      </div>
    );
  }

  const byTopic = groupByTopic(cards);

  const legendId = "board-relevance-legend";

  return (
    <div className="space-y-10">
      <p
        id={legendId}
        className="max-w-3xl text-base leading-7 text-[var(--muted)]"
        role="note"
      >
        {BOARD_RELEVANCE_LEGEND}
      </p>
      {byTopic.map((group) => (
        <section
          key={group.topic}
          id={`topic-${slugifyTopic(group.topic)}`}
          aria-labelledby={`topic-heading-${slugifyTopic(group.topic)}`}
        >
          <h2
            id={`topic-heading-${slugifyTopic(group.topic)}`}
            className="font-[family-name:var(--font-display)] text-2xl"
          >
            {group.topic}
          </h2>
          <ul className="mt-4 grid list-none gap-3 p-0 md:grid-cols-2">
            {group.cards.map((mod) => (
              <li key={mod.id} className="min-w-0">
                <ModuleCatalogCardView
                  mod={mod}
                  boardRelevanceLegendId={legendId}
                />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

function groupByTopic(cards: ModuleCatalogCard[]) {
  const order: string[] = [];
  const map = new Map<string, ModuleCatalogCard[]>();
  for (const card of cards) {
    if (!map.has(card.topicArea)) {
      map.set(card.topicArea, []);
      order.push(card.topicArea);
    }
    map.get(card.topicArea)!.push(card);
  }
  return order.map((topic) => ({ topic, cards: map.get(topic)! }));
}
