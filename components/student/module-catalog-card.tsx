import Link from "next/link";
import { Badge, ProgressBar } from "@/components/ui/badge";
import {
  BOARD_RELEVANCE_FIELD_LABEL,
  formatActiveProgressState,
  formatEstimatedStudyDuration,
  moduleActionLabel,
} from "@/lib/copy/student";
import { percent } from "@/lib/utils";
import type { ModuleCatalogCard } from "@/components/student/module-catalog";

/**
 * Single module card shared by /modules catalog and /dashboard curriculum preview.
 */
export function ModuleCatalogCardView({
  mod,
  boardRelevanceLegendId,
}: {
  mod: ModuleCatalogCard;
  /** When set, board-relevance value is described by the catalog legend. */
  boardRelevanceLegendId?: string;
}) {
  const href = `/modules/${mod.id}`;
  const action = moduleActionLabel(mod.progressState);
  const titleId = `module-title-${mod.id}`;
  const started =
    mod.progressState === "in_progress" ||
    mod.progressState === "completed" ||
    mod.progressState === "mastered" ||
    mod.percentComplete > 0;
  const progressLabel = formatActiveProgressState(mod.progressState);
  const prereqs = mod.prerequisiteIds?.filter(Boolean) ?? [];

  return (
    <article className="relative flex h-full min-w-0 flex-col rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 transition-colors hover:border-[var(--brand)]/40">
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
          {mod.isRecommendedStart || progressLabel ? (
            <div className="flex shrink-0 flex-wrap items-center justify-end gap-1.5">
              {mod.isRecommendedStart ? (
                <Badge className="bg-[var(--surface-2)] text-[var(--brand-strong)]">
                  Recommended starting point
                </Badge>
              ) : null}
              {progressLabel ? <Badge>{progressLabel}</Badge> : null}
            </div>
          ) : null}
        </div>
        <p className="text-base leading-7 text-[var(--muted)]">{mod.objective}</p>
        <dl className="mt-3 grid gap-1.5 text-sm leading-6 text-[var(--muted)]">
          <div className="flex min-h-0 flex-wrap gap-x-2 gap-y-1">
            <dt className="font-medium text-[var(--foreground)]">Topic</dt>
            <dd className="min-w-0 break-words">{mod.topicArea}</dd>
          </div>
          <div className="flex flex-wrap gap-x-2 gap-y-1">
            <dt className="font-medium text-[var(--foreground)]">Time</dt>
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
            <dd
              {...(boardRelevanceLegendId
                ? { "aria-describedby": boardRelevanceLegendId }
                : {})}
            >
              {mod.boardRelevance}
            </dd>
          </div>
          {mod.difficultyLabel ? (
            <div className="flex flex-wrap gap-x-2 gap-y-1">
              <dt className="font-medium text-[var(--foreground)]">Difficulty</dt>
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
        {started || mod.isCoreClerkship ? (
          <div className="mt-3">
            {started ? (
              <>
                <ProgressBar
                  value={mod.percentComplete}
                  label={`${mod.title} module progress`}
                />
                <p className="mt-2 text-sm text-[var(--muted)]">
                  {percent(mod.percentComplete)} complete
                  {mod.isCoreClerkship ? " · clinical rotation" : ""}
                </p>
              </>
            ) : (
              <p className="text-sm text-[var(--muted)]">Clinical rotation</p>
            )}
          </div>
        ) : null}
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
  );
}
