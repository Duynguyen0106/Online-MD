import Link from "next/link";
import { AppShell } from "@/components/shared/app-shell";
import { FacultyLibrary } from "@/components/faculty/faculty-library";
import { ObjectivesTable } from "@/components/faculty/objectives-table";
import {
  getCurriculumOutline,
  getObjectives,
} from "@/lib/curriculum/accessors";

export default async function FacultyPage() {
  const outline = await getCurriculumOutline();
  const objectives = getObjectives();
  const library = outline.map((phase) => ({
    id: phase.id,
    name: phase.name,
    modules: phase.modules.map((mod) => ({
      id: mod.id,
      title: mod.title,
      status: mod.status,
      isCoreClerkship: mod.isCoreClerkship,
      lessons: mod.lessons.map((lesson) => ({
        id: lesson.id,
        title: lesson.title,
        sequence: lesson.sequence,
        conceptCount: lesson.conceptCount,
        blockCount: lesson.blockCount,
      })),
    })),
  }));

  return (
    <AppShell title="Faculty content library">
      <p className="mb-6 flex flex-wrap gap-x-4 gap-y-2 text-sm">
        <Link
          className="text-[var(--brand-strong)] underline"
          href="/faculty/flashcards"
        >
          Flashcards
        </Link>
        <Link
          className="text-[var(--brand-strong)] underline"
          href="/faculty/questions"
        >
          Questions
        </Link>
        <Link
          className="text-[var(--brand-strong)] underline"
          href="/faculty/medical-review"
        >
          Medical content review
        </Link>
      </p>
      <FacultyLibrary phases={library} />

      <section className="mt-10">
        <h2 className="mb-3 font-[family-name:var(--font-display)] text-xl">
          Objectives ({objectives.length})
        </h2>
        <p className="mb-3 text-sm text-[var(--muted)]">
          Showing a sample of tagged objectives (full bank is {objectives.length}
          ).
        </p>
        <ObjectivesTable
          rows={objectives.slice(0, 80).map((o) => ({
            id: o.id,
            code: o.code,
            statement: o.statement,
            usmleStep: o.usmleStep,
            organSystem: o.organSystem,
            physicianTask: o.physicianTask,
            contentCategory: o.contentCategory,
            moduleId: o.moduleId,
          }))}
        />
      </section>
    </AppShell>
  );
}
