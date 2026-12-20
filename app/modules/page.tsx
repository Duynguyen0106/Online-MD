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
      <ModuleCatalogBrowser cards={cards} />
      <ModuleCatalogTrustStrip />
    </AppShell>
  );
}
