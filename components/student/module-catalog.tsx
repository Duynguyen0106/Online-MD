import Link from "next/link";
import { Badge, ProgressBar } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  BOARD_RELEVANCE_FIELD_LABEL,
  BOARD_RELEVANCE_LEGEND,
  formatEstimatedStudyDuration,
  formatProgressState,
  moduleActionLabel,
  slugifyTopic,
} from "@/lib/copy/student";
import { percent } from "@/lib/utils";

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
            {group.cards.map((mod) => {
              const href = `/modules/${mod.id}`;
              const action = moduleActionLabel(mod.progressState);
              const titleId = `module-title-${mod.id}`;
              const started =
                mod.progressState === "in_progress" ||
                mod.progressState === "completed" ||
                mod.progressState === "mastered" ||
                mod.percentComplete > 0;
              const prereqs = mod.prerequisiteIds?.filter(Boolean) ?? [];

              return (
                <li key={mod.id} className="min-w-0">
                  <article className="relative flex h-full flex-col rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 transition-colors hover:border-[var(--brand)]/40">
                    <Link
                      href={href}
                      className="absolute inset-0 z-10 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2"
                      aria-labelledby={titleId}
                    >
                      <span className="sr-only">{action}</span>
                    </Link>
                    <div className="relative z-0 flex min-h-0 flex-1 flex-col">
                      <div className="mb-2 flex flex-wrap items-start justify-between gap-2">
                        <h3
                          id={titleId}
                          className="min-w-0 break-words text-lg font-medium leading-snug"
                        >
                          {mod.title}
                        </h3>
                        <div className="flex shrink-0 flex-wrap items-center justify-end gap-1.5">
                          {mod.isRecommendedStart ? (
                            <Badge className="bg-[var(--surface-2)] text-[var(--brand-strong)]">
                              Recommended starting point
                            </Badge>
                          ) : null}
                          <Badge>
                            {formatProgressState(mod.progressState)}
                          </Badge>
                        </div>
                      </div>
                      <p className="text-base leading-7 text-[var(--muted)]">
                        {mod.objective}
                      </p>
                      <dl className="mt-3 grid gap-1.5 text-sm leading-6 text-[var(--muted)]">
                        <div className="flex min-h-0 flex-wrap gap-x-2 gap-y-1">
                          <dt className="font-medium text-[var(--foreground)]">
                            Topic
                          </dt>
                          <dd className="min-w-0 break-words">{mod.topicArea}</dd>
                        </div>
                        <div className="flex flex-wrap gap-x-2 gap-y-1">
                          <dt className="font-medium text-[var(--foreground)]">
                            Time
                          </dt>
                          <dd>
                            {formatEstimatedStudyDuration(mod.estimatedMinutes)}
                            {" · "}
                            {mod.lessonCount} lesson
                            {mod.lessonCount === 1 ? "" : "s"}
                          </dd>
                        </div>
                        <div className="flex flex-wrap gap-x-2 gap-y-1">
                          <dt className="font-medium text-[var(--foreground)]">
                            {BOARD_RELEVANCE_FIELD_LABEL}
                          </dt>
                          <dd aria-describedby={legendId}>
                            {mod.boardRelevance}
                          </dd>
                        </div>
                        {mod.difficultyLabel ? (
                          <div className="flex flex-wrap gap-x-2 gap-y-1">
                            <dt className="font-medium text-[var(--foreground)]">
                              Difficulty
                            </dt>
                            <dd>{mod.difficultyLabel}</dd>
                          </div>
                        ) : null}
                        {prereqs.length > 0 ? (
                          <div className="flex flex-wrap gap-x-2 gap-y-1">
                            <dt className="font-medium text-[var(--foreground)]">
                              Prerequisites
                            </dt>
                            <dd className="relative z-20 flex flex-wrap gap-1.5">
                              {prereqs.map((id) => (
                                <Link
                                  key={id}
                                  href={`/modules/${id}`}
                                  className="rounded-md border border-[var(--border)] bg-[var(--surface-2)] px-2 py-0.5 text-[var(--foreground)] underline-offset-2 hover:underline"
                                >
                                  {id}
                                </Link>
                              ))}
                            </dd>
                          </div>
                        ) : null}
                      </dl>
                      <div className="mt-3">
                        {started ? (
                          <>
                            <ProgressBar
                              value={mod.percentComplete}
                              label={`${mod.title} module progress`}
                            />
                            <p className="mt-2 text-sm text-[var(--muted)]">
                              {percent(mod.percentComplete)} complete
                              {mod.isCoreClerkship
                                ? " · clinical rotation"
                                : ""}
                            </p>
                          </>
                        ) : (
                          <p className="text-sm text-[var(--muted)]">
                            Not started
                            {mod.isCoreClerkship
                              ? " · clinical rotation"
                              : ""}
                          </p>
                        )}
                      </div>
                      <div className="mt-4 pt-1">
                        <span
                          aria-hidden
                          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md bg-[var(--brand)] px-4 text-base font-medium text-white"
                        >
                          {action}
                        </span>
                      </div>
                    </div>
                  </article>
                </li>
              );
            })}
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

