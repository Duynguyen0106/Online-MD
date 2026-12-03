import Link from "next/link";
import { LEGAL_COPY } from "@/lib/copy/legal";

const TRUST_LINKS = [
  { href: "/about", label: "About" },
  { href: "/editorial-policy", label: "Editorial policy" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
] as const;

/**
 * Compact, honest trust strip for the modules catalog.
 * Does not invent reviewers, credentials, endorsements, or dates.
 */
export function ModuleCatalogTrustStrip() {
  return (
    <aside
      aria-labelledby="modules-trust-heading"
      className="mt-10 border-t border-[var(--border)] pt-8"
    >
      <h2
        id="modules-trust-heading"
        className="font-[family-name:var(--font-display)] text-lg tracking-tight text-[var(--foreground)]"
      >
        About this curriculum
      </h2>
      <p className="mt-2 max-w-3xl text-base leading-7 text-[var(--muted)]">
        {LEGAL_COPY.educationDisclaimer}
      </p>
      <dl className="mt-4 grid max-w-3xl gap-3 text-base leading-7 sm:grid-cols-2">
        <div>
          <dt className="font-medium text-[var(--foreground)]">Who builds it</dt>
          <dd className="text-[var(--muted)]">{LEGAL_COPY.trustCurriculumWho}</dd>
        </div>
        <div>
          <dt className="font-medium text-[var(--foreground)]">How it is reviewed</dt>
          <dd className="text-[var(--muted)]">{LEGAL_COPY.trustReviewHow}</dd>
        </div>
        <div>
          <dt className="font-medium text-[var(--foreground)]">Attribution</dt>
          <dd className="text-[var(--muted)]">
            {/* TODO: Replace TBD author/org when leadership is ready to publish. */}
            {LEGAL_COPY.trustAuthor}
            <span aria-hidden="true"> · </span>
            {LEGAL_COPY.trustOrganization}
          </dd>
        </div>
        <div>
          <dt className="font-medium text-[var(--foreground)]">Currency</dt>
          <dd className="text-[var(--muted)]">
            {/* TODO: Replace TBD with a real catalog last-updated date when available. */}
            {LEGAL_COPY.trustLastUpdated}
          </dd>
        </div>
      </dl>
      <nav aria-label="Trust and policy links" className="mt-5">
        <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
          {TRUST_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="inline-flex min-h-11 items-center text-[var(--muted)] underline-offset-2 hover:text-[var(--foreground)] hover:underline"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
