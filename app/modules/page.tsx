import { AppShell } from "@/components/shared/app-shell";
import { CurriculumOutline } from "@/components/student/curriculum-outline";
import { getPhases } from "@/lib/curriculum/accessors";
import { readStudentState } from "@/lib/demo/store";

export default async function ModulesIndexPage() {
  const [phases, state] = await Promise.all([getPhases(), readStudentState()]);
  const outline = phases.map((phase) => ({
    id: phase.id,
    name: phase.name,
    description: phase.description,
    modules: phase.modules.map((mod) => {
      const mp = state.moduleProgress[mod.id];
      return {
        id: mod.id,
        title: mod.title,
        description: mod.description,
        isCoreClerkship: mod.isCoreClerkship,
        progressState: mp?.state,
        percentComplete: mp?.percentComplete ?? 0,
      };
    }),
  }));

  return (
    <AppShell title="Curriculum modules">
      <p className="-mt-4 mb-8 max-w-3xl text-sm leading-6 text-[var(--muted)]">
        Browse the full program by phase—foundations, organ systems, and core
        clinical rotations. Open a module to see lessons, progress, and
        assessments.
      </p>
      <CurriculumOutline phases={outline} />
    </AppShell>
  );
}
