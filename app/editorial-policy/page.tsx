import type { Metadata } from "next";
import { LegalPage } from "@/components/shared/legal-page";

export const metadata: Metadata = {
  title: "Editorial & medical review policy · Online MD",
  description:
    "How Online MD handles educational content review (honest draft).",
};

export default function EditorialPolicyPage() {
  return (
    <LegalPage title="Editorial & medical review policy">
      <p>
        Online MD is educational software under active development. This page
        describes the review workflow that exists in the product today. It does{" "}
        <strong>not</strong> claim that every lesson has been approved by a
        named physician reviewer or that the product is accredited.
      </p>
      <h2 className="font-semibold text-[var(--brand-strong)]">
        What exists today
      </h2>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          Faculty and admin tools include a{" "}
          <em>medical content review</em> queue for guideline-sensitive and
          flagged lessons.
        </li>
        <li>
          Student-facing lessons may show a Sources section. Citations that are
          not yet verified are labeled{" "}
          <code className="rounded bg-[var(--surface-2)] px-1 text-xs">
            REFERENCE_REVIEW_REQUIRED
          </code>
          .
        </li>
        <li>
          Automated curriculum audits and agent remediations can flag or soften
          wording; those changes are{" "}
          <strong>not</strong> the same as medical approval.
        </li>
      </ul>
      <h2 className="font-semibold text-[var(--brand-strong)]">
        What is not claimed
      </h2>
      <ul className="list-disc space-y-2 pl-5">
        <li>No public list of medical reviewers is published yet.</li>
        <li>No board, society, or school endorsement is claimed.</li>
        <li>
          Drug doses, absolute cutoffs, and protocols must be verified against
          current primary sources in clinical settings.
        </li>
      </ul>
      <h2 className="font-semibold text-[var(--brand-strong)]">Who runs this</h2>
      <p>
        Organization leadership and medical editor names are{" "}
        <strong>not published yet</strong>. Until they are, treat Online MD as
        an independent educational prototype. Contact placeholders are listed on
        the Contact page.
      </p>
      <p className="text-[var(--muted)]">
        Related:{" "}
        <a className="underline" href="/about">
          About
        </a>{" "}
        ·{" "}
        <a className="underline" href="/contact">
          Contact
        </a>{" "}
        ·{" "}
        <a className="underline" href="/terms">
          Terms
        </a>
        .
      </p>
    </LegalPage>
  );
}
