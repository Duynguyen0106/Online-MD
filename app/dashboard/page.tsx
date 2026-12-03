import Link from "next/link";
import { AppShell } from "@/components/shared/app-shell";
import { Button } from "@/components/ui/button";
import { CurriculumTrustStrip } from "@/components/student/curriculum-trust-strip";
import { DashboardCurriculum } from "@/components/student/dashboard-curriculum";
import { PreviewModeBanner } from "@/components/student/preview-mode-banner";
import { ResetProgressButton } from "@/components/student/reset-progress-button";
import { LEGAL_COPY } from "@/lib/copy/legal";
import { STUDENT_COPY } from "@/lib/copy/student";
import {
  buildCompetencyMatrix,
  competencyModuleActivity,
  topCompetencyGaps,
} from "@/lib/competency/aggregate";
import {
  resolveDashboardResumeTarget,
  formatLastAccessedDate,
  lessonActivityIso,
} from "@/lib/curriculum/dashboard-resume";
import { buildDashboardProgressStats } from "@/lib/curriculum/dashboard-progress";
import {
  buildModuleCatalogCards,
  selectDashboardCurriculumByYear,
} from "@/lib/curriculum/module-catalog-cards";
import {
  getAllLessons,
  getAllModules,
  getPhases,
} from "@/lib/curriculum/accessors";
import { readStudentState } from "@/lib/demo/store";
import {
  canAccessStep1Qbank,
  canAccessStep2CkQbank,
} from "@/lib/mastery/gates";

export default async function DashboardPage() {
  const state = await readStudentState();
  const lessons = await getAllLessons();
  const phases = await getPhases();
  const modules = await getAllModules();
  const progress = buildDashboardProgressStats(state, modules);
  const step1 = await canAccessStep1Qbank(state);
  const step2 = await canAccessStep2CkQbank(state);
  const resume = resolveDashboardResumeTarget(lessons, modules, phases, state);
  const curriculumCards = buildModuleCatalogCards(phases, state);
  const curriculumGroups = selectDashboardCurriculumByYear(
    curriculumCards,
    phases,
    3,
  );
  const competencyRows = await buildCompetencyMatrix(state);
  const activity = await competencyModuleActivity(state);
  const gaps = topCompetencyGaps(competencyRows, 3, {
    moduleActivityMs: activity,
  });
  const lessonById = new Map(lessons.map((l) => [l.id, l]));

  const primaryLabel =
    resume?.mode === "resume"
      ? `Resume: ${resume.lesson.title}`
      : resume
        ? "Start Lesson 1"
        : STUDENT_COPY.practiceQuestions;
  const primaryHref = resume?.href ?? "/qbank";
  const primarySecondary =
    resume?.mode === "resume"
      ? [
          resume.moduleTitle,
          resume.lastAccessedAt
            ? `Last opened ${formatLastAccessedDate(resume.lastAccessedAt)}`
            : null,
        ]
          .filter(Boolean)
          .join(" · ")
      : resume
        ? resume.moduleTitle
        : STUDENT_COPY.curriculumComplete;

  return (
    <AppShell title="Your learning dashboard" framing="preview">
      <PreviewModeBanner />

      {/* Above the fold: exactly one primary CTA */}
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <section
          aria-labelledby="continue-learning-heading"
          className="animate-fade-up rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6"
        >
          <p className="text-sm text-[var(--muted)]">
            {STUDENT_COPY.continueLearning}
          </p>
          <h2
            id="continue-learning-heading"
            className="mt-1 font-[family-name:var(--font-display)] text-2xl"
          >
            {resume ? resume.lesson.title : "Curriculum complete"}
          </h2>
          {primarySecondary ? (
            <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
              {primarySecondary}
            </p>
          ) : null}
          <p
            role="note"
            className="mt-3 max-w-xl text-sm leading-6 text-[var(--muted)]"
          >
            {LEGAL_COPY.previewResumeNote}
          </p>
          <Button asChild className="mt-5 min-h-11">
            <Link href={primaryHref}>{primaryLabel}</Link>
          </Button>
        </section>
        <section
          aria-labelledby="your-progress-heading"
          className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6"
        >
          <h2
            id="your-progress-heading"
            className="text-sm font-medium text-[var(--muted)]"
          >
            Your progress
          </h2>
          <p className="mt-1 text-xs leading-5 text-[var(--muted)]">
            Counts below reflect activity in this preview environment only —
            not a durable saved account.
          </p>
          {progress.hasProgress ? (
            <dl className="mt-3 grid gap-3 text-sm">
              <div>
                <dt className="text-[var(--muted)]">Lessons completed</dt>
                <dd className="font-[family-name:var(--font-display)] text-2xl text-[var(--foreground)]">
                  {progress.lessonsCompleted} of {progress.lessonsTotal}
                </dd>
              </div>
              <div>
                <dt className="text-[var(--muted)]">Modules completed</dt>
                <dd className="font-[family-name:var(--font-display)] text-2xl text-[var(--foreground)]">
                  {progress.modulesCompleted} of {progress.modulesTotal}
                </dd>
              </div>
              <div>
                <dt className="text-[var(--muted)]">Assessments passed</dt>
                <dd className="font-[family-name:var(--font-display)] text-2xl text-[var(--foreground)]">
                  {progress.assessmentsPassed} of {progress.assessmentsTotal}
                </dd>
              </div>
              {progress.nextMilestone ? (
                <div>
                  <dt className="text-[var(--muted)]">Next milestone</dt>
                  <dd className="mt-0.5 text-base text-[var(--foreground)]">
                    {progress.nextMilestone}
                  </dd>
                </div>
              ) : null}
            </dl>
          ) : (
            <p
              role="status"
              className="mt-3 text-sm leading-6 text-[var(--muted)]"
            >
              No preview activity yet — start a lesson to begin tracking here.
            </p>
          )}
          <ul className="mt-4 flex list-none flex-col gap-2 p-0">
            <li className="min-w-0">
              <Link
                href="/qbank"
                className={`inline-flex min-h-11 w-full max-w-full items-center justify-between gap-2 rounded-md border px-3 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 ${
                  step1.unlocked
                    ? "border-emerald-200 bg-emerald-50 text-emerald-900 hover:bg-emerald-100"
                    : "border-[var(--border)] bg-[var(--surface-2)] text-[var(--foreground)] hover:border-[var(--brand)]/40"
                }`}
              >
                <span className="min-w-0 break-words text-left">
                  Step 1 question bank
                  {step1.unlocked ? " · Available" : " · Locked"}
                </span>
                <span aria-hidden="true" className="shrink-0">
                  ›
                </span>
              </Link>
              {!step1.unlocked && step1.reason ? (
                <p className="mt-1 text-xs leading-5 text-[var(--muted)]">
                  {step1.reason}
                </p>
              ) : null}
            </li>
            <li className="min-w-0">
              <Link
                href="/qbank"
                className={`inline-flex min-h-11 w-full max-w-full items-center justify-between gap-2 rounded-md border px-3 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 ${
                  step2.unlocked
                    ? "border-emerald-200 bg-emerald-50 text-emerald-900 hover:bg-emerald-100"
                    : "border-[var(--border)] bg-[var(--surface-2)] text-[var(--foreground)] hover:border-[var(--brand)]/40"
                }`}
              >
                <span className="min-w-0 break-words text-left">
                  Step 2 CK question bank
                  {step2.unlocked ? " · Available" : " · Locked"}
                </span>
                <span aria-hidden="true" className="shrink-0">
                  ›
                </span>
              </Link>
              {!step2.unlocked && step2.reason ? (
                <p className="mt-1 text-xs leading-5 text-[var(--muted)]">
                  {step2.reason}
                </p>
              ) : null}
            </li>
          </ul>
          <aside
            aria-label="Study evidence disclaimer"
            className="mt-4 rounded-lg border border-[var(--border)] bg-[var(--surface-2)] px-3 py-2 text-xs leading-5 text-[var(--muted)]"
          >
            {STUDENT_COPY.competencyDisclaimer}
          </aside>
        </section>
      </div>

      {/* Below the fold */}
      <section className="mt-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
        <h2 className="font-[family-name:var(--font-display)] text-lg">
          {STUDENT_COPY.presentationsTitle}
        </h2>
        <p className="mb-4 mt-2 text-sm leading-6 text-[var(--muted)]">
          Jump into clerkship reasoning by clinical presentation — chest pain,
          shock, AKI, and more — using lessons and cases already in the
          curriculum.
        </p>
        <Button asChild variant="secondary" size="sm" className="min-h-11">
          <Link href="/presentations">Browse presentations</Link>
        </Button>
      </section>

      <section
        aria-labelledby="recently-opened-heading"
        className="mt-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"
      >
        <div className="mb-3 flex items-center justify-between gap-2">
          <h2
            id="recently-opened-heading"
            className="font-[family-name:var(--font-display)] text-lg"
          >
            Recently opened
          </h2>
          <Link
            href="/competency"
            className="inline-flex min-h-11 items-center text-xs text-[var(--brand-strong)] underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2"
          >
            {STUDENT_COPY.competencyViewMap}
          </Link>
        </div>
        {gaps.length === 0 ? (
          <p className="text-sm text-[var(--muted)]">
            Complete a few lessons to see recently opened modules here.
          </p>
        ) : (
          <ul className="space-y-3 text-sm">
            {gaps.map((g) => {
              const lesson = g.nextLessonId
                ? lessonById.get(g.nextLessonId)
                : undefined;
              const accessedIso = g.nextLessonId
                ? lessonActivityIso(state, g.nextLessonId)
                : null;
              const accessedLabel = accessedIso
                ? formatLastAccessedDate(accessedIso)
                : null;
              return (
                <li
                  key={`${g.moduleId}-${g.domain}`}
                  className="rounded-lg border border-[var(--border)] bg-[var(--surface-2)] px-3 py-3"
                >
                  <p className="font-medium text-[var(--foreground)]">
                    {g.moduleTitle}
                  </p>
                  <p className="text-[var(--muted)]">
                    {lesson?.title ?? "Open module"}
                    {accessedLabel ? ` · Last opened ${accessedLabel}` : ""}
                  </p>
                  {g.nextHref ? (
                    <Link
                      className="mt-2 inline-flex min-h-11 items-center text-sm text-[var(--brand-strong)] underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2"
                      href={g.nextHref}
                    >
                      {accessedIso
                        ? g.nextKind === "quiz"
                          ? `Resume quiz: ${lesson?.title ?? g.moduleTitle}`
                          : `Resume: ${lesson?.title ?? g.moduleTitle}`
                        : `Open: ${lesson?.title ?? g.moduleTitle}`}
                    </Link>
                  ) : null}
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section aria-labelledby="your-curriculum-heading" className="mt-10 min-w-0">
        <h2
          id="your-curriculum-heading"
          className="mb-4 font-[family-name:var(--font-display)] text-2xl"
        >
          Your curriculum
        </h2>
        <DashboardCurriculum groups={curriculumGroups} />
      </section>

      <div className="mt-8 flex justify-end">
        <ResetProgressButton />
      </div>

      <CurriculumTrustStrip
        variant="compact"
        headingId="dashboard-trust-heading"
      />
    </AppShell>
  );
}
