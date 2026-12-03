import Link from "next/link";
import { LEGAL_COPY } from "@/lib/copy/legal";

const TRUST_LINKS = [
  { href: "/editorial-policy", label: "Medical disclaimer" },
  { href: "/about", label: "About" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
] as const;

function Tbd({ children }: { children: string }) {
  return (
    <span className="rounded border border-dashed border-[var(--border)] bg-[var(--surface-2)] px-1.5 py-0.5 font-medium text-[var(--foreground)]">
      {children}
    </span>
  );
}

/**
 * Honest curriculum trust strip — detailed (catalog) or compact (dashboard).
 * Does not invent credentials, institutions, or review bodies.
 */
export function CurriculumTrustStrip({
  variant = "detailed",
  headingId = "curriculum-trust-heading",
}: {
  variant?: "detailed" | "compact";
  headingId?: string;
}) {
  if (variant === "compact") {
    return (
      <aside
        aria-labelledby={headingId}
        className="mt-10 border-t border-[var(--border)] pt-6"
      >
        <h2
          id={headingId}
          className="font-[family-name:var(--font-display)] text-base tracking-tight text-[var(--foreground)]"
        >
          Curriculum trust
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-[var(--muted)]">
          {/* TODO: Replace Operator / Last reviewed TBD when leadership publishes real values. */}
          <Tbd>{LEGAL_COPY.trustOperator}</Tbd>
          <span aria-hidden="true"> · </span>
          <span>{LEGAL_COPY.trustReviewHow}</span>
          <span aria-hidden="true"> · </span>
          <Tbd>{LEGAL_COPY.trustLastReviewed}</Tbd>
        </p>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-[var(--muted)]">
          {LEGAL_COPY.educationDisclaimer}
        </p>
        <nav aria-label="Trust and policy links" className="mt-3">
          <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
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

  return (
    <aside
      aria-labelledby={headingId}
      className="mt-10 border-t border-[var(--border)] pt-8"
    >
      <h2
        id={headingId}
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
            <Tbd>{LEGAL_COPY.trustAuthor}</Tbd>
            <span aria-hidden="true"> · </span>
            <Tbd>{LEGAL_COPY.trustOrganization}</Tbd>
          </dd>
        </div>
        <div>
          <dt className="font-medium text-[var(--foreground)]">Currency</dt>
          <dd className="text-[var(--muted)]">
            {/* TODO: Replace TBD with a real catalog last-updated date when available. */}
            <Tbd>{LEGAL_COPY.trustLastUpdated}</Tbd>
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
