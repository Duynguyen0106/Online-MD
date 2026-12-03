import Link from "next/link";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/shared/app-shell";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Badge, ProgressBar } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  STUDENT_COPY,
  formatEstimatedStudyDuration,
  formatModuleTotalDuration,
  formatProgressState,
  formatQuizProgress,
  formatSectionProgress,
  lessonActionLabel,
  moduleDescription,
} from "@/lib/copy/student";
import {
  buildLessonMeta,
  formatLearnerLevel,
} from "@/lib/curriculum/content-metadata";
import {
  getClinicalCases,
  getLessonBlocks,
  getModule,
  getObjectivesForModule,
  getPhaseForModule,
} from "@/lib/curriculum/accessors";
import { findLastAccessedLesson } from "@/lib/curriculum/dashboard-resume";
import { readStudentState } from "@/lib/demo/store";
import {
  canAccessModuleQbank,
  evaluateLessonMastery,
  evaluateModuleMastery,
} from "@/lib/mastery/gates";
import { percent } from "@/lib/utils";

const OBJECTIVE_PREVIEW = 8;

export default async function ModulePage({
  params,
}: {
  params: Promise<{ moduleId: string }>;
}) {
  const { moduleId } = await params;
  const mod = await getModule(moduleId);
  if (!mod) notFound();
  const phase = await getPhaseForModule(moduleId);
  const state = await readStudentState();
  const moduleStatus = await evaluateModuleMastery(moduleId, state);
  const qbank = await canAccessModuleQbank(state, moduleId);
  const mp = state.moduleProgress[moduleId];
  const relatedCases = getClinicalCases(moduleId);
  const progressPct = mp?.percentComplete ?? 0;
  const moduleObjectives = getObjectivesForModule(moduleId);
  const estimatedMinutes = mod.lessons.reduce(
    (sum, l) => sum + (l.estimatedMinutes || 0),
    0,
  );
  const moduleDurationLabel = formatModuleTotalDuration(estimatedMinutes);
  const nextIncomplete = mod.lessons.find(
    (l) => state.lessonProgress[l.id]?.state !== "mastered",
  );
  const firstLesson = mod.lessons[0];
  const progressPercentPoints = Math.round((progressPct ?? 0) * 100);
  const lastAccessedInModule = findLastAccessedLesson(mod.lessons, state);
  const headerCta = (() => {
    if (!firstLesson) {
      return null;
    }
    if (progressPercentPoints <= 0) {
      return {
        label: "Start Lesson 1",
        href: `/lessons/${firstLesson.id}`,
      };
    }
    if (progressPercentPoints >= 100) {
      return {
        label: "Review module",
        href: `/lessons/${firstLesson.id}`,
      };
    }
    if (lastAccessedInModule) {
      const lessonNumber =
        mod.lessons.findIndex((l) => l.id === lastAccessedInModule.lesson.id) +
        1;
      return {
        label: `Resume Lesson ${lessonNumber}`,
        href: `/lessons/${lastAccessedInModule.lesson.id}`,
      };
    }
    return {
      label: "Start Lesson 1",
      href: `/lessons/${firstLesson.id}`,
    };
  })();

  const lessons = await Promise.all(
    mod.lessons.map(async (lesson, index) => {
      const lp = state.lessonProgress[lesson.id];
      const blocks = getLessonBlocks(lesson);
      const viewed = new Set(lp?.viewedBlockIds ?? []);
      const evalLesson = await evaluateLessonMastery(lesson.id, lp);
      const meta = buildLessonMeta({
        lessonId: lesson.id,
        moduleId: mod.id,
        title: lesson.title,
        phaseKind: phase?.phaseKind,
        isCoreClerkship: mod.isCoreClerkship,
      });
      return {
        index: index + 1,
        lesson,
        lp,
        blocksTotal: blocks.length,
        blocksViewed: blocks.filter((b) => viewed.has(b.id)).length,
        quizScore: lp?.lastFormativeScore,
        mastery: evalLesson,
        learnerLevel: meta.learnerLevel,
        educationalRole: meta.educationalRole,
        summary:
          lesson.concepts[0]?.summary ??
          "Core concepts, clinical connections, and a short check of your understanding.",
      };
    }),
  );

  return (
    <AppShell title={mod.title}>
      <Breadcrumbs
        items={[
          { href: "/modules", label: "Modules" },
          {
            href: "/modules",
            label: phase?.name ?? "Topic",
          },
          { label: mod.title },
        ]}
      />

      <p className="-mt-2 mb-4 max-w-3xl text-[var(--muted)]">
        {moduleDescription(mod.id, mod.description)}
      </p>

      <div className="mb-6 flex min-w-0 flex-col gap-4 sm:flex-row sm:items-end sm:gap-6">
        {headerCta ? (
          <Button asChild className="min-h-11 w-full shrink-0 px-5 sm:w-auto">
            <Link href={headerCta.href}>{headerCta.label}</Link>
          </Button>
        ) : null}
        <div className="min-w-0 flex-1">
          <p className="text-xs text-[var(--muted)]">Module progress</p>
          <p className="mt-1 font-[family-name:var(--font-display)] text-2xl text-[var(--foreground)]">
            {percent(progressPct)} complete
          </p>
          <div className="mt-2 max-w-md">
            <ProgressBar value={progressPct} label={`${mod.title} progress`} />
          </div>
          <p className="mt-3 text-sm text-[var(--muted)]">
            {mod.lessons.length} lesson
            {mod.lessons.length === 1 ? "" : "s"}
            {" · "}
            {moduleDurationLabel}
          </p>
        </div>
      </div>

      {moduleObjectives.length > 0 ? (
        <section className="mb-8 max-w-3xl rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
          <h2 className="mb-2 text-sm font-semibold text-[var(--brand-strong)]">
            What you’ll learn in this module
          </h2>
          <ul className="list-disc space-y-1 pl-5 text-sm leading-6">
            {moduleObjectives.slice(0, OBJECTIVE_PREVIEW).map((o) => (
              <li key={o.id}>{o.statement}</li>
            ))}
          </ul>
          {moduleObjectives.length > OBJECTIVE_PREVIEW ? (
            <p className="mt-2 text-xs text-[var(--muted)]">
              Showing {OBJECTIVE_PREVIEW} of {moduleObjectives.length}{" "}
              objectives tagged to this module.
            </p>
          ) : null}
        </section>
      ) : null}

      <div className="mb-8 grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
          <p className="text-xs text-[var(--muted)]">Module progress</p>
          <p className="mt-2 text-2xl font-[family-name:var(--font-display)]">
            {percent(progressPct)} complete
          </p>
          <div className="mt-3">
            <ProgressBar value={progressPct} label={`${mod.title} progress`} />
          </div>
          <Badge className="mt-3">{formatProgressState(mp?.state)}</Badge>
          <p className="mt-3 text-xs text-[var(--muted)]">
            {STUDENT_COPY.moduleProgressHint}
          </p>
        </div>
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
          <p className="text-xs text-[var(--muted)]">Module assessment</p>
          <p className="mt-2 text-sm leading-6">{moduleStatus.reason}</p>
          {moduleStatus.lessonsMastered || moduleStatus.examPassed ? (
            <Button asChild size="sm" className="mt-3" variant="secondary">
              <Link href={`/modules/${mod.id}/exam`}>
                {moduleStatus.examPassed ? "View results" : "Start assessment"}
              </Link>
            </Button>
          ) : (
            <div className="mt-3 space-y-2">
              <Button size="sm" disabled>
                Assessment locked
              </Button>
              {nextIncomplete ? (
                <p className="text-xs text-[var(--muted)]">
                  Next:{" "}
                  <Link
                    className="underline text-[var(--brand-strong)]"
                    href={`/lessons/${nextIncomplete.id}`}
                  >
                    {nextIncomplete.title}
                  </Link>
                </p>
              ) : null}
            </div>
          )}
        </div>
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
          <p className="text-xs text-[var(--muted)]">{STUDENT_COPY.questionBank}</p>
          <p className="mt-2 text-sm leading-6">
            {qbank.unlocked ? STUDENT_COPY.qbankAvailable : qbank.reason}
          </p>
          {qbank.unlocked ? (
            <Button asChild size="sm" className="mt-3">
              <Link href="/qbank">{STUDENT_COPY.practiceQuestions}</Link>
            </Button>
          ) : (
            <div className="mt-3 space-y-2">
              <Button size="sm" disabled>
                Question bank locked
              </Button>
              <p className="text-xs text-[var(--muted)]">
                Finish lessons and the module assessment first, then return here
                or open the{" "}
                <Link href="/qbank" className="underline text-[var(--brand-strong)]">
                  question bank
                </Link>
                .
              </p>
            </div>
          )}
        </div>
      </div>

      <h2 className="mb-1 font-[family-name:var(--font-display)] text-xl">Lessons</h2>
      <p className="mb-4 max-w-3xl text-sm text-[var(--muted)]">
        Work through the lessons in order. Each lesson covers the core concepts, clinical
        connections, and a short check of your understanding.
      </p>
      <div className="space-y-3">
        {lessons.map((row) => (
          <div
            key={row.lesson.id}
            className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-4"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <p className="text-xs text-[var(--muted)]">
                  Lesson {row.index}
                  {" · "}
                  {formatEstimatedStudyDuration(row.lesson.estimatedMinutes)}
                </p>
                <Link
                  href={`/lessons/${row.lesson.id}`}
                  className="font-medium text-[var(--brand-strong)] hover:underline"
                >
                  {row.lesson.title}
                </Link>
                <p className="mt-1 text-sm text-[var(--muted)]">{row.summary}</p>
                <ul className="mt-2 space-y-1 text-xs text-[var(--muted)]">
                  <li>
                    {row.mastery.allBlocksViewed ? "✓" : "○"}{" "}
                    {formatSectionProgress(row.blocksViewed, row.blocksTotal)}
                  </li>
                  <li>
                    {row.mastery.quizPass ? "✓" : "○"}{" "}
                    {formatQuizProgress(row.quizScore, row.mastery.quizPass)}
                  </li>
                </ul>
              </div>
              <div className="flex flex-col items-end gap-2">
                <Badge>{formatProgressState(row.lp?.state)}</Badge>
                <Badge className="border-[var(--border)] bg-transparent">
                  {formatLearnerLevel(row.learnerLevel)}
                </Badge>
                {row.educationalRole === "ADVANCED" ? (
                  <Badge className="border-amber-300 bg-amber-50 text-amber-900">
                    Advanced
                  </Badge>
                ) : null}
                <Button asChild size="sm">
                  <Link href={`/lessons/${row.lesson.id}`}>
                    {lessonActionLabel(row.lp?.state, {
                      viewedBlockIds: row.lp?.viewedBlockIds,
                      percentComplete:
                        row.blocksTotal > 0
                          ? row.blocksViewed / row.blocksTotal
                          : 0,
                    })}
                  </Link>
                </Button>
                <Link
                  className="text-xs underline text-[var(--muted)]"
                  href={`/lessons/${row.lesson.id}/quiz`}
                >
                  Take the quiz
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {relatedCases.length > 0 ? (
        <section className="mt-8">
          <h2 className="mb-3 font-[family-name:var(--font-display)] text-xl">
            Clinical cases
          </h2>
          <ul className="space-y-2 text-sm">
            {relatedCases.map((c) => (
              <li key={c.id}>
                <Link
                  className="text-[var(--brand-strong)] underline"
                  href={`/cases/${c.id}`}
                >
                  {c.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : (
        <p className="mt-8 text-sm text-[var(--muted)]">
          No clinical cases are linked to this module yet.
        </p>
      )}

      <div className="mt-8 flex flex-wrap items-center gap-3">
        {moduleStatus.lessonsMastered || moduleStatus.examPassed ? (
          <Button asChild>
            <Link href={`/modules/${mod.id}/exam`}>
              {moduleStatus.examPassed ? "View results" : "Start assessment"}
            </Link>
          </Button>
        ) : (
          <Button disabled>Assessment locked</Button>
        )}
        <p className="text-sm text-[var(--muted)]">
          {moduleStatus.examPassed
            ? STUDENT_COPY.assessmentComplete
            : STUDENT_COPY.moduleProgressHint}
        </p>
      </div>
    </AppShell>
  );
}
