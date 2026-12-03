import { AppShell } from "@/components/shared/app-shell";
import { ModuleCatalogBrowser } from "@/components/student/module-catalog-browser";
import { ModuleCatalogTrustStrip } from "@/components/student/module-catalog-trust";
import { PreviewModeBanner } from "@/components/student/preview-mode-banner";
import { buildModuleCatalogCards } from "@/lib/curriculum/module-catalog-cards";
import { getPhases } from "@/lib/curriculum/accessors";
import { readStudentState } from "@/lib/demo/store";

export default async function ModulesIndexPage() {
  const [phases, state] = await Promise.all([getPhases(), readStudentState()]);
  const cards = buildModuleCatalogCards(phases, state);

  return (
    <AppShell title="Curriculum modules" framing="preview">
      <PreviewModeBanner />
      <p className="mb-8 max-w-3xl text-base leading-7 text-[var(--muted)]">
        Browse every module in the program. Open a module for lessons,
        assessments, and detailed progress. Direct links to{" "}
        <code className="rounded bg-[var(--surface-2)] px-1 py-0.5 text-xs">
          /modules
        </code>{" "}
        and{" "}
        <code className="rounded bg-[var(--surface-2)] px-1 py-0.5 text-xs">
          /modules/[id]
        </code>{" "}
        are supported.
      </p>
      <ModuleCatalogBrowser cards={cards} />
      <ModuleCatalogTrustStrip />
    </AppShell>
  );
}
