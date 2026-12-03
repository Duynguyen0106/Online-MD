import { notFound } from "next/navigation";
import { AppShell } from "@/components/shared/app-shell";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { QuizRunner } from "@/components/student/quiz-runner";
import { sanitizeStudentMarkdown } from "@/lib/copy/sanitize-student-content";
import {
  getFormativeQuestionsLive,
  getLesson,
  getModuleForLesson,
} from "@/lib/curriculum/accessors";

export default async function LessonQuizPage({
  params,
}: {
  params: Promise<{ lessonId: string }>;
}) {
  const { lessonId } = await params;
  const lesson = await getLesson(lessonId);
  if (!lesson) notFound();
  const mod = await getModuleForLesson(lessonId);
  const questions = (await getFormativeQuestionsLive(lessonId)).map((q) => ({
    ...q,
    explanation: sanitizeStudentMarkdown(q.explanation),
  }));

  return (
    <AppShell title="Check your understanding">
      <Breadcrumbs
        items={[
          { href: "/modules", label: "Modules" },
          {
            href: mod ? `/modules/${mod.id}` : "/modules",
            label: mod?.title ?? "Topic",
          },
          { href: `/lessons/${lesson.id}`, label: lesson.title },
          { label: "Quiz" },
        ]}
      />
      <h2 className="mb-2 text-sm font-medium text-[var(--foreground)]">
        {lesson.title}
      </h2>
      <p className="mb-6 max-w-3xl text-sm leading-6 text-[var(--muted)]">
        Take this short quiz before moving on. Pass threshold:{" "}
        {Math.round(lesson.quizPassThreshold * 100)}%. Review the lesson sections first if you
        haven’t already.
      </p>
      <QuizRunner
        lessonId={lessonId}
        questions={questions}
        passThreshold={lesson.quizPassThreshold}
      />
    </AppShell>
  );
}
