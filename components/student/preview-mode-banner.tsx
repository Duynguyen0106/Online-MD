import Link from "next/link";
import { Button } from "@/components/ui/button";
import { LEGAL_COPY } from "@/lib/copy/legal";

/**
 * Public-preview framing for learner-facing catalog surfaces.
 * Replaces demo-role chrome messaging with unambiguous preview copy.
 */
export function PreviewModeBanner() {
  return (
    <section
      aria-labelledby="preview-mode-heading"
      className="mb-6 rounded-lg border border-[var(--border)] bg-[var(--surface-2)] px-4 py-4 sm:px-5"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--brand-strong)]">
            {LEGAL_COPY.previewModeLabel}
          </p>
          <h2
            id="preview-mode-heading"
            className="mt-1 font-[family-name:var(--font-display)] text-xl tracking-tight text-[var(--foreground)]"
          >
            {LEGAL_COPY.previewModeTitle}
          </h2>
          <p className="mt-1 max-w-2xl text-base leading-7 text-[var(--muted)]">
            {LEGAL_COPY.previewModeBody}
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <Button asChild className="min-h-11 px-4">
            <Link href="/signup">{LEGAL_COPY.previewModeCta}</Link>
          </Button>
          <Link
            href="/login"
            className="inline-flex min-h-11 items-center px-2 text-sm text-[var(--foreground)] underline-offset-2 hover:underline"
          >
            Log in
          </Link>
        </div>
      </div>
    </section>
  );
}
