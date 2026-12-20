"use client";

import Link from "next/link";
import { useId, useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  LESSON_QUIZ_FUNCTION_LABEL,
  formatLessonDurationWithSections,
  formatActiveProgressState,
  formatLessonQuizTrackedState,
  formatSectionProgress,
  lessonActionLabel,
} from "@/lib/copy/student";

export type ModuleLessonListItem = {
  id: string;
  /** 1-based display number — also used for #lesson-N anchors */
  index: number;
  title: string;
  /** Optional short description for search + card body; omit when empty */
  description: string | null;
  estimatedMinutes: number;
  progressState?: string;
  blocksTotal: number;
  blocksViewed: number;
  quizScore?: number;
  quizPass: boolean;
  allBlocksViewed: boolean;
  viewedBlockIds?: string[];
  educationalRole?: string;
};

/**
 * Lesson list with sticky TOC, search, and #lesson-N anchors.
 * Flat list only — Lesson has no topic/section field to group on.
 */
export function ModuleLessonsSection({
  lessons,
  highlightLessonId,
}: {
  lessons: ModuleLessonListItem[];
  /** Current/next lesson to emphasize (last-accessed or next incomplete). */
  highlightLessonId: string | null;
}) {
  const searchId = useId();
  const tocId = useId();
  const [query, setQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return lessons;
    return lessons.filter((lesson) => {
      const hay = [
        `lesson ${lesson.index}`,
        String(lesson.index),
        lesson.title,
        lesson.description ?? "",
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [lessons, query]);

  const filteredIds = useMemo(
    () => new Set(filtered.map((l) => l.id)),
    [filtered],
  );

  return (
    <div className="min-w-0 lg:grid lg:grid-cols-[minmax(14rem,17rem)_minmax(0,1fr)] lg:items-start lg:gap-6">
      <div className="mb-4 min-w-0 lg:mb-0">
        <div className="lg:hidden">
          <Button
            type="button"
            variant="secondary"
            className="min-h-11 w-full justify-between"
            aria-expanded={mobileOpen}
            aria-controls={tocId}
            onClick={() => setMobileOpen((v) => !v)}
          >
            <span>Lessons</span>
            <span aria-hidden="true">{mobileOpen ? "−" : "+"}</span>
          </Button>
        </div>

        <nav
          id={tocId}
          aria-label="Lesson table of contents"
          className={`mt-3 min-w-0 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 lg:sticky lg:top-20 lg:mt-0 lg:block lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto ${
            mobileOpen ? "block" : "hidden"
          }`}
        >
          <div className="min-w-0">
            <Label htmlFor={searchId}>Search lessons</Label>
            <Input
              id={searchId}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Title or lesson number"
              className="min-h-11"
              autoComplete="off"
            />
          </div>

          {filtered.length === 0 ? (
            <div className="mt-3 space-y-2" role="status">
              <p className="text-sm leading-6 text-[var(--muted)]">
                No lessons match &lsquo;{query.trim()}&rsquo;
              </p>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                className="min-h-11"
                onClick={() => setQuery("")}
              >
                Clear search
              </Button>
            </div>
          ) : (
            <ol className="mt-3 list-none space-y-0.5 p-0">
              {filtered.map((lesson) => {
                const anchor = `lesson-${lesson.index}`;
                const highlighted = lesson.id === highlightLessonId;
                return (
                  <li key={lesson.id} className="min-w-0">
                    <a
                      href={`#${anchor}`}
                      className={`flex min-h-11 min-w-0 items-start gap-2 rounded-md px-2 py-2 text-sm leading-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 ${
                        highlighted
                          ? "bg-[var(--surface-2)] font-medium text-[var(--foreground)]"
                          : "text-[var(--muted)] hover:bg-[var(--surface-2)] hover:text-[var(--foreground)]"
                      }`}
                      onClick={() => setMobileOpen(false)}
                    >
                      <span className="w-6 shrink-0 tabular-nums">
                        {lesson.index}
                      </span>
                      <span className="min-w-0 flex-1 break-words">
                        {lesson.title}
                      </span>
                      {formatActiveProgressState(lesson.progressState) ? (
                        <span className="shrink-0 text-xs">
                          {formatActiveProgressState(lesson.progressState)}
                        </span>
                      ) : null}
                    </a>
                  </li>
                );
              })}
            </ol>
          )}
        </nav>
      </div>

      <div className="min-w-0">
        <h2 className="mb-1 font-[family-name:var(--font-display)] text-xl">
          Lessons
        </h2>
        {/* TODO: No topic/section field on Lesson — keep flat list until curriculum data adds one. */}
        <p className="mb-4 max-w-3xl text-sm text-[var(--muted)]">
          Work through the lessons in order. Each lesson covers the core
          concepts, clinical connections, and a short check of your
          understanding. Jump via the lesson list, or open a dedicated lesson
          page.
        </p>

        {query.trim() && filtered.length === 0 ? (
          <div
            className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4"
            role="status"
          >
            <p className="text-sm leading-6 text-[var(--muted)]">
              No lessons match &lsquo;{query.trim()}&rsquo;
            </p>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              className="mt-3 min-h-11"
              onClick={() => setQuery("")}
            >
              Clear search
            </Button>
          </div>
        ) : (
          <div className="space-y-3">
            {lessons.map((row) => {
              if (!filteredIds.has(row.id)) return null;
              const highlighted = row.id === highlightLessonId;
              const progressLabel = formatActiveProgressState(row.progressState);
              const quizState = formatLessonQuizTrackedState(
                row.quizScore,
                row.quizPass,
              );
              return (
                <article
                  key={row.id}
                  id={`lesson-${row.index}`}
                  className={`scroll-mt-24 rounded-xl border bg-[var(--surface)] px-4 py-4 ${
                    highlighted
                      ? "border-[var(--brand)]"
                      : "border-[var(--border)]"
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-[var(--muted)]">
                        Lesson {row.index}
                        {" · "}
                        {/* TODO: Per-section durationSeconds not populated — do not invent splits. */}
                        {formatLessonDurationWithSections(
                          row.estimatedMinutes,
                          row.blocksTotal,
                        )}
                      </p>
                      <Link
                        href={`/lessons/${row.id}`}
                        className="font-medium text-[var(--brand-strong)] underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2"
                      >
                        {row.title}
                      </Link>
                      {row.description ? (
                        <p className="mt-1 text-sm text-[var(--muted)]">
                          {row.description}
                        </p>
                      ) : null}
                      <ul className="mt-2 space-y-1 text-xs text-[var(--muted)]">
                        <li>
                          {row.allBlocksViewed ? "✓" : "○"}{" "}
                          {formatSectionProgress(
                            row.blocksViewed,
                            row.blocksTotal,
                          )}
                        </li>
                        <li>
                          {row.quizPass ? "✓" : "○"}{" "}
                          {LESSON_QUIZ_FUNCTION_LABEL}
                          {quizState ? ` · ${quizState}` : null}
                        </li>
                      </ul>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      {progressLabel || row.educationalRole === "ADVANCED" ? (
                        <div className="flex flex-wrap justify-end gap-1.5">
                          {progressLabel ? <Badge>{progressLabel}</Badge> : null}
                          {row.educationalRole === "ADVANCED" ? (
                            <Badge className="border-amber-300 bg-amber-50 text-amber-900">
                              Advanced
                            </Badge>
                          ) : null}
                        </div>
                      ) : null}
                      <Button asChild size="sm" className="min-h-11">
                        <Link href={`/lessons/${row.id}`}>
                          {lessonActionLabel(row.progressState, {
                            viewedBlockIds: row.viewedBlockIds,
                            percentComplete:
                              row.blocksTotal > 0
                                ? row.blocksViewed / row.blocksTotal
                                : 0,
                          })}
                        </Link>
                      </Button>
                      <Link
                        className="inline-flex min-h-11 items-center text-xs text-[var(--muted)] underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2"
                        href={`/lessons/${row.id}/quiz`}
                      >
                        Take the quiz
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
