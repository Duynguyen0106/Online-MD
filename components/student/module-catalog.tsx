import Link from "next/link";
import { Badge, ProgressBar } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatProgressState } from "@/lib/copy/student";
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
   * Study stage derived from existing learner-level inference / phase.
   * Not a board exam difficulty score.
   */
  studyStage: string;
  /** Optional internal 1–5 only when already present on lesson metadata */
  difficultyLabel: string | null;
  progressState?: string;
  percentComplete: number;
  lessonCount: number;
  isCoreClerkship?: boolean;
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
        <Button asChild className="mt-4 min-h-11">
          <Link href="/dashboard">Back to dashboard</Link>
        </Button>
      </div>
    );
  }

  const byTopic = groupByTopic(cards);

  return (
    <div className="space-y-10">
      {byTopic.map((group) => (
        <section key={group.topic} aria-labelledby={`topic-${slugify(group.topic)}`}>
          <h2
            id={`topic-${slugify(group.topic)}`}
            className="font-[family-name:var(--font-display)] text-2xl"
          >
            {group.topic}
          </h2>
          <ul className="mt-4 grid list-none gap-3 p-0 md:grid-cols-2">
            {group.cards.map((mod) => (
              <li key={mod.id} className="min-w-0">
                <article className="flex h-full flex-col rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
                  <div className="mb-2 flex flex-wrap items-start justify-between gap-2">
                    <h3 className="min-w-0 break-words text-base font-medium leading-snug">
                      {mod.title}
                    </h3>
                    <Badge className="shrink-0">
                      {formatProgressState(mod.progressState)}
                    </Badge>
                  </div>
                  <p className="text-sm leading-6 text-[var(--muted)]">
                    {mod.objective}
                  </p>
                  <dl className="mt-3 grid gap-1 text-sm text-[var(--muted)] sm:text-xs">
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
                        {mod.estimatedMinutes != null && mod.estimatedMinutes > 0
                          ? `About ${mod.estimatedMinutes} min · ${mod.lessonCount} lesson${mod.lessonCount === 1 ? "" : "s"}`
                          : `${mod.lessonCount} lesson${mod.lessonCount === 1 ? "" : "s"} · time estimate unavailable`}
                      </dd>
                    </div>
                    <div className="flex flex-wrap gap-x-2 gap-y-1">
                      <dt className="font-medium text-[var(--foreground)]">
                        Study stage
                      </dt>
                      <dd>
                        {mod.studyStage}
                        <span className="text-[var(--muted)]">
                          {" "}
                          (not a board difficulty score)
                        </span>
                      </dd>
                    </div>
                    {mod.difficultyLabel ? (
                      <div className="flex flex-wrap gap-x-2 gap-y-1">
                        <dt className="font-medium text-[var(--foreground)]">
                          Difficulty
                        </dt>
                        <dd>{mod.difficultyLabel}</dd>
                      </div>
                    ) : (
                      <div className="flex flex-wrap gap-x-2 gap-y-1">
                        <dt className="font-medium text-[var(--foreground)]">
                          Difficulty
                        </dt>
                        <dd className="italic">
                          Not rated in catalog data yet
                        </dd>
                      </div>
                    )}
                  </dl>
                  <div className="mt-3">
                    <ProgressBar
                      value={mod.percentComplete}
                      label={`${mod.title} progress`}
                    />
                    <p className="mt-2 text-xs text-[var(--muted)]">
                      {percent(mod.percentComplete)} complete
                      {mod.isCoreClerkship ? " · clinical rotation" : ""}
                    </p>
                  </div>
                  <div className="mt-4 pt-1">
                    <Button asChild className="min-h-11 w-full sm:w-auto">
                      <Link href={`/modules/${mod.id}`}>Open module</Link>
                    </Button>
                  </div>
                </article>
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

function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}
