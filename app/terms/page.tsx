import type { Metadata } from "next";
import { LegalPage } from "@/components/shared/legal-page";
import { LEGAL_COPY } from "@/lib/copy/legal";

export const metadata: Metadata = {
  title: "Terms of use · Online MD",
  description: "Terms of use for Online MD (draft placeholder).",
};

export default function TermsPage() {
  return (
    <LegalPage title={LEGAL_COPY.termsTitle}>
      <p>
        By using Online MD you agree to these draft terms. They will be replaced
        with counsel-reviewed terms before any paid or institutional launch.
      </p>
      <h2 className="font-semibold text-[var(--brand-strong)]">
        Educational use only
      </h2>
      <p>
        Content is for learning and self-assessment. It is not medical advice,
        not a substitute for supervised clinical training, and not a license to
        practice medicine. Drug doses, pathways, and guidelines must be verified
        against current primary sources in clinical settings.
      </p>
      <h2 className="font-semibold text-[var(--brand-strong)]">Accounts</h2>
      <p>
        Student self-signup is for learners exploring the curriculum. Faculty
        and admin access are invite-only. You are responsible for activity under
        your account in demo or production.
      </p>
      <h2 className="font-semibold text-[var(--brand-strong)]">
        No accreditation claim
      </h2>
      <p>
        Online MD does not claim to be an LCME-accredited school, a degree
        program, or a board-prep certifying body. Progress and competency views
        reflect in-app activity, not formal clinical competency certification.
      </p>
      <h2 className="font-semibold text-[var(--brand-strong)]">Availability</h2>
      <p>
        The service may change, break, or reset demo data without notice during
        development.
      </p>
    </LegalPage>
  );
}
