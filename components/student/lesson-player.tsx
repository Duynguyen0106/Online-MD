"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { markBlockViewed } from "@/actions/learning";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { LessonMarkdown } from "@/components/student/lesson-markdown";
import { MascotCompanion } from "@/components/shared/mascot";
import { formatBlockType } from "@/lib/copy/student";
import type { ContentBlock, Lesson, LessonProgress } from "@/lib/types/domain";
import { cn } from "@/lib/utils";

export function LessonPlayer({
  lesson,
  blocks,
  progress,
  moduleId,
  previousLesson,
  nextLesson,
}: {
  lesson: Lesson;
  blocks: ContentBlock[];
  progress?: LessonProgress;
  moduleId: string;
  previousLesson?: { id: string; title: string } | null;
  nextLesson?: { id: string; title: string } | null;
}) {
  const viewed = new Set(progress?.viewedBlockIds ?? []);
  const firstUnseen = blocks.findIndex((b) => !viewed.has(b.id));
  const [activeId, setActiveId] = useState(
    blocks[firstUnseen >= 0 ? firstUnseen : 0]?.id ?? blocks[0]?.id,
  );
  const [pending, startTransition] = useTransition();
  const [companionReaction, setCompanionReaction] = useState<"idle" | "bounce">(
    "idle",
  );
  const [companionKey, setCompanionKey] = useState(0);
  const [companionStatus, setCompanionStatus] = useState<string | null>(null);
  const active = blocks.find((b) => b.id === activeId) ?? blocks[0];
  const isVideo = active?.blockType === "video";
  const isDiagram = active?.blockType === "diagram";
  const activeIndex = blocks.findIndex((b) => b.id === active?.id);
  const hasNextSection = activeIndex >= 0 && activeIndex < blocks.length - 1;
  const hasPrevSection = activeIndex > 0;
  const reviewedCount = blocks.filter((b) => viewed.has(b.id)).length;
  const progressPct =
    blocks.length === 0 ? 0 : Math.round((reviewedCount / blocks.length) * 100);

  if (blocks.length === 0) {
    return (
      <div
        role="status"
        className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6"
      >
        <h2 className="font-[family-name:var(--font-display)] text-xl">
          No lesson sections yet
        </h2>
        <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
          This lesson does not have readable sections in the current catalog
          build.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Button asChild className="min-h-11" variant="secondary">
            <Link href={`/modules/${moduleId}`}>Back to module</Link>
          </Button>
          {nextLesson ? (
            <Button asChild className="min-h-11">
              <Link href={`/lessons/${nextLesson.id}`}>Next lesson</Link>
            </Button>
          ) : null}
        </div>
      </div>
    );
  }

  return (
    <div className="grid min-w-0 gap-6 lg:grid-cols-[260px_1fr]">
      <aside className="h-fit min-w-0 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 lg:sticky lg:top-20">
        <nav aria-labelledby="lesson-sections-heading">
        <h2
          id="lesson-sections-heading"
          className="mb-2 text-xs font-medium uppercase tracking-wide text-[var(--muted)]"
        >
          Lesson sections
        </h2>
        <div className="mb-3 px-1">
          <div className="mb-1 flex items-center justify-between text-xs text-[var(--muted)]">
            <span>
              {reviewedCount} of {blocks.length} reviewed
            </span>
            <span>{progressPct}%</span>
          </div>
          <div
            className="h-1.5 overflow-hidden rounded-full bg-[var(--surface-2)]"
            role="progressbar"
            aria-valuenow={progressPct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Lesson section progress"
          >
            <div
              className="h-full rounded-full bg-[var(--brand)] transition-all"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
        <ul className="max-h-[50vh] space-y-1 overflow-y-auto lg:max-h-[calc(100vh-14rem)]">
          {lesson.concepts.map((concept) => (
            <li key={concept.id}>
              <h3 className="px-2 pb-1 text-xs font-medium uppercase tracking-wide text-[var(--muted)]">
                {concept.title}
              </h3>
              <ul className="mb-2 space-y-1">
                {concept.blocks.map((block) => (
                  <li key={block.id}>
                    <button
                      type="button"
                      onClick={() => setActiveId(block.id)}
                      aria-current={activeId === block.id ? "true" : undefined}
                      className={cn(
                        "min-h-11 w-full rounded-md px-2 py-2 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]",
                        activeId === block.id
                          ? "bg-[var(--brand-soft)] text-[var(--brand-strong)]"
                          : "hover:bg-[var(--surface-2)]",
                      )}
                    >
                      <span className="flex items-start gap-1.5">
                        <span
                          className={cn(
                            "mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full",
                            viewed.has(block.id)
                              ? "bg-emerald-600"
                              : "bg-[var(--border)]",
                          )}
                          aria-hidden
                        />
                        <span className="min-w-0">
                          <span className="block break-words">{block.title}</span>
                          <span className="text-xs text-[var(--muted)]">
                            {formatBlockType(block.blockType)}
                            {viewed.has(block.id) ? " · reviewed" : ""}
                          </span>
                        </span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        </nav>
        <div className="mt-4 space-y-2 border-t border-[var(--border)] pt-3">
          <p className="px-1 text-xs text-[var(--muted)]">Check your understanding</p>
          <Button asChild variant="secondary" className="min-h-11 w-full">
            <Link href={`/lessons/${lesson.id}/quiz`}>Take the quiz</Link>
          </Button>
          <Button asChild variant="outline" className="min-h-11 w-full">
            <Link href={`/modules/${moduleId}`}>Back to module</Link>
          </Button>
        </div>
      </aside>

      <section className="min-w-0 animate-fade-up rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <Badge>{formatBlockType(active?.blockType ?? "reading")}</Badge>
          {progress?.state === "mastered" ? (
            <Badge className="border-emerald-300 bg-emerald-50 text-emerald-800">
              Lesson complete
            </Badge>
          ) : null}
        </div>
        <h2 className="mb-2 break-words font-[family-name:var(--font-display)] text-2xl">
          {active?.title}
        </h2>
        {isVideo ? (
          <p className="mb-4 text-sm text-[var(--muted)]">
            A short external video that reviews the key concept for this lesson.
          </p>
        ) : null}
        {active?.mediaUrl ? (
          <figure className="mb-4 overflow-hidden rounded-lg border border-[var(--border)] bg-black/5">
            <div className="aspect-video w-full">
              <iframe
                title={active.title}
                src={toEmbedUrl(active.mediaUrl)}
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <figcaption className="border-t border-[var(--border)] bg-[var(--surface-2)] px-3 py-2 text-xs text-[var(--muted)]">
              {isDiagram
                ? `Figure: ${active.title}`
                : `Media: ${active.title}`}
            </figcaption>
          </figure>
        ) : null}
        {active?.bodyMd ? (
          <LessonMarkdown
            markdown={active.bodyMd}
            fallbackTitle={active.title}
          />
        ) : !active?.mediaUrl ? (
          <p className="text-sm text-[var(--muted)]" role="status">
            This section has no readable body in the current catalog build.
          </p>
        ) : null}
        <div className="mt-6">
          <MascotCompanion
            reaction={companionReaction}
            reactionKey={companionKey}
            status={companionStatus}
          />
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          {hasPrevSection ? (
            <Button
              variant="outline"
              className="min-h-11"
              onClick={() => {
                const idx = blocks.findIndex((b) => b.id === active?.id);
                if (idx > 0) setActiveId(blocks[idx - 1]!.id);
              }}
            >
              Previous section
            </Button>
          ) : null}
          <Button
            className="min-h-11"
            disabled={pending || !active}
            onClick={() => {
              if (!active) return;
              const alreadyReviewed = viewed.has(active.id);
              const watched = active.blockType === "video";
              startTransition(async () => {
                await markBlockViewed({
                  lessonId: lesson.id,
                  blockId: active.id,
                });
                if (!alreadyReviewed) {
                  setCompanionReaction("bounce");
                  setCompanionKey((key) => key + 1);
                  setCompanionStatus(
                    watched ? "Section marked as watched." : "Section reviewed.",
                  );
                }
              });
            }}
          >
            {viewed.has(active?.id ?? "")
              ? isVideo
                ? "Watched"
                : "Reviewed"
              : isVideo
                ? "Mark as watched"
                : "Mark as viewed"}
          </Button>
          {hasNextSection ? (
            <Button
              variant="secondary"
              className="min-h-11"
              disabled={!active}
              onClick={() => {
                const idx = blocks.findIndex((b) => b.id === active?.id);
                if (idx >= 0 && idx < blocks.length - 1) {
                  setActiveId(blocks[idx + 1]!.id);
                }
              }}
            >
              Next section
            </Button>
          ) : (
            <Button asChild variant="secondary" className="min-h-11">
              <Link href={`/lessons/${lesson.id}/quiz`}>Take the quiz</Link>
            </Button>
          )}
        </div>

        <nav
          aria-label="Adjacent lessons"
          className="mt-8 flex flex-col gap-3 border-t border-[var(--border)] pt-4 sm:flex-row sm:justify-between"
        >
          {previousLesson ? (
            <Button asChild variant="outline" className="min-h-11 justify-start">
              <Link href={`/lessons/${previousLesson.id}`}>
                Previous lesson
                <span className="sr-only">: {previousLesson.title}</span>
                <span className="ml-2 hidden max-w-[14rem] truncate font-normal text-[var(--muted)] sm:inline">
                  {previousLesson.title}
                </span>
              </Link>
            </Button>
          ) : (
            <span />
          )}
          {nextLesson ? (
            <Button asChild className="min-h-11 justify-end sm:ml-auto">
              <Link href={`/lessons/${nextLesson.id}`}>
                Next lesson
                <span className="sr-only">: {nextLesson.title}</span>
                <span className="ml-2 hidden max-w-[14rem] truncate font-normal opacity-90 sm:inline">
                  {nextLesson.title}
                </span>
              </Link>
            </Button>
          ) : (
            <Button asChild variant="secondary" className="min-h-11 sm:ml-auto">
              <Link href={`/modules/${moduleId}`}>Back to module</Link>
            </Button>
          )}
        </nav>
      </section>
    </div>
  );
}

function toEmbedUrl(url: string) {
  try {
    const u = new URL(url);
    if (u.hostname.includes("youtube.com")) {
      const id = u.searchParams.get("v");
      if (id) return `https://www.youtube.com/embed/${id}`;
    }
    if (u.hostname === "youtu.be") {
      return `https://www.youtube.com/embed${u.pathname}`;
    }
  } catch {
    /* ignore */
  }
  return url;
}
