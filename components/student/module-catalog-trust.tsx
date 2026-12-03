import { CurriculumTrustStrip } from "@/components/student/curriculum-trust-strip";

/**
 * Catalog trust strip — thin wrapper so existing /modules imports keep working.
 */
export function ModuleCatalogTrustStrip() {
  return (
    <CurriculumTrustStrip
      variant="detailed"
      headingId="modules-trust-heading"
    />
  );
}
