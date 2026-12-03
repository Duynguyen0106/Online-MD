import { notFound } from "next/navigation";
import { AppShell } from "@/components/shared/app-shell";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { LessonPlayer } from "@/components/student/lesson-player";
import {
  buildLessonMeta,
  formatEducationalRole,
  formatLearnerLevel,
} from "@/lib/curriculum/content-metadata";
import {
  getAdjacentLessonsInModule,
  getLesson,
  getLessonBlocks,
  getModuleForLesson,
  getObjectivesForLesson,
  getPhaseForModule,
} from "@/lib/curriculum/accessors";
import {
  formatStudentReferenceLine,
  sanitizeStudentMarkdown,
} from "@/lib/copy/sanitize-student-content";
import { getMedicalReview } from "@/lib/demo/medical-review-store";
import { readStudentState } from "@/lib/demo/store";
import type { Lesson } from "@/lib/types/domain";

export default async function LessonPage({
  params,
}: {
  params: Promise<{ lessonId: string }>;
}) {
  const { lessonId } = await params;
  const lesson = await getLesson(lessonId);
  if (!lesson) notFound();
  const mod = await getModuleForLesson(lessonId);
  const phase = mod ? await getPhaseForModule(mod.id) : undefined;
  const objectives = getObjectivesForLesson(lessonId);
  const state = await readStudentState();
  const meta = buildLessonMeta({
    lessonId: lesson.id,
    moduleId: lesson.moduleId,
    title: lesson.title,
    phaseKind: phase?.phaseKind,
    isCoreClerkship: mod?.isCoreClerkship,
  });
  // Only show a review date when a faculty medical-review record exists — never invent.
  const review = await getMedicalReview(lessonId);
  const lastReviewed = review?.lastReviewed?.trim() || undefined;
  const references = meta.references;
  const studentLesson = sanitizeLessonForStudent(lesson);
  const blocks = getLessonBlocks(studentLesson);
  const adjacent = mod
    ? getAdjacentLessonsInModule(mod.lessons, lesson.id)
    : { previous: null, next: null };

  const topicLabel = mod?.title ?? phase?.name ?? "Topic";
  const topicHref = mod ? `/modules/${mod.id}` : "/modules";

  return (
    <AppShell title={lesson.title}>
      <Breadcrumbs
        items={[
          { href: "/modules", label: "Modules" },
          { href: topicHref, label: topicLabel },
          { label: lesson.title },
        ]}
      />

      <header className="mb-6 max-w-3xl">
        <p className="text-sm text-[var(--muted)]">
          {phase?.name ? <>Topic area: {phase.name}</> : null}
          {phase?.name && mod ? " · " : null}
          {mod ? (
            <>
              Module:{" "}
              <a
                className="underline hover:text-[var(--foreground)]"
                href={`/modules/${mod.id}`}
              >
                {mod.title}
              </a>
            </>
          ) : null}
        </p>
        <dl className="mt-3 flex flex-wrap gap-2">
          <Badge>{formatLearnerLevel(meta.learnerLevel)}</Badge>
          {meta.difficulty != null ? (
            <Badge className="border-[var(--border)] bg-transparent">
              Difficulty {meta.difficulty}/5 (internal estimate)
            </Badge>
          ) : (
            <Badge className="border-[var(--border)] bg-transparent">
              Difficulty not rated
            </Badge>
          )}
          {lesson.estimatedMinutes ? (
            <Badge className="border-[var(--border)] bg-transparent">
              About {lesson.estimatedMinutes} min
            </Badge>
          ) : (
            <Badge className="border-[var(--border)] bg-transparent">
              Time estimate unavailable
            </Badge>
          )}
          {meta.educationalRole ? (
            <Badge className="border-[var(--border)] bg-transparent">
              {formatEducationalRole(meta.educationalRole)}
            </Badge>
          ) : null}
        </dl>
        <p className="mt-2 text-xs text-[var(--muted)]">
          Study-stage and difficulty labels are for planning—not board score
          predictions or accreditation claims.
        </p>
        {lastReviewed ? (
          <p className="mt-2 text-sm text-[var(--muted)]">
            Last reviewed: {lastReviewed}
            {review?.medicalReviewer
              ? ` · Recorded by faculty workflow (${review.medicalReviewer})`
              : null}
          </p>
        ) : (
          <p className="mt-2 text-sm text-[var(--muted)]">
            Last reviewed: not yet recorded in the faculty medical-review
            workflow.
          </p>
        )}
      </header>

      {objectives.length > 0 ? (
        <section className="mb-6 max-w-3xl" aria-labelledby="lesson-objectives">
          <h2
            id="lesson-objectives"
            className="mb-2 text-sm font-semibold text-[var(--brand-strong)]"
          >
            Learning objectives
          </h2>
          <p className="mb-2 text-sm text-[var(--muted)]">
            By the end of this lesson, you should be able to:
          </p>
          <ul className="list-disc space-y-1 pl-5 text-sm leading-6 text-[var(--foreground)]">
            {objectives.map((o) => (
              <li key={o.id}>{o.statement}</li>
            ))}
          </ul>
        </section>
      ) : (
        <p className="mb-6 max-w-3xl text-sm text-[var(--muted)]">
          Learning objectives are not tagged for this lesson yet.
        </p>
      )}

      <LessonPlayer
        lesson={studentLesson}
        blocks={blocks}
        progress={state.lessonProgress[lessonId]}
        moduleId={mod?.id ?? lesson.moduleId}
        previousLesson={
          adjacent.previous
            ? { id: adjacent.previous.id, title: adjacent.previous.title }
            : null
        }
        nextLesson={
          adjacent.next
            ? { id: adjacent.next.id, title: adjacent.next.title }
            : null
        }
      />

      <section
        className="mt-8 max-w-3xl border-t border-[var(--border)] pt-4"
        aria-labelledby="lesson-sources"
      >
        <h2
          id="lesson-sources"
          className="mb-2 text-xs font-medium uppercase tracking-wide text-[var(--muted)]"
        >
          Sources
        </h2>
        <ul className="space-y-1 text-xs leading-5 text-[var(--muted)]">
          {references.map((ref) => (
            <li key={ref.label}>
              {formatStudentReferenceLine({
                label: ref.label,
                citation: ref.citation,
                status: ref.status,
              })}
            </li>
          ))}
        </ul>
      </section>
    </AppShell>
  );
}

function sanitizeLessonForStudent(lesson: Lesson): Lesson {
  return {
    ...lesson,
    concepts: lesson.concepts.map((concept) => ({
      ...concept,
      blocks: concept.blocks.map((block) => ({
        ...block,
        bodyMd: block.bodyMd
          ? sanitizeStudentMarkdown(block.bodyMd)
          : block.bodyMd,
      })),
    })),
  };
}
