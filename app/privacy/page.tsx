import type { Metadata } from "next";
import { LegalPage } from "@/components/shared/legal-page";
import { LEGAL_COPY } from "@/lib/copy/legal";

export const metadata: Metadata = {
  title: "Privacy · Online MD",
  description: "Privacy notice for Online MD (draft placeholder).",
};

export default function PrivacyPage() {
  return (
    <LegalPage title={LEGAL_COPY.privacyTitle}>
      <p>
        Online MD is a medical education product under active development. This
        page describes how we intend to handle information in the current demo
        and a future production deployment.
      </p>
      <h2 className="font-semibold text-[var(--brand-strong)]">Demo mode</h2>
      <p>
        In demo mode, accounts and learning progress may be stored in local
        server files or in-memory storage for the running environment. Do not
        enter real patient data, passwords you use elsewhere, or sensitive
        personal information beyond a practice email and name.
      </p>
      <h2 className="font-semibold text-[var(--brand-strong)]">
        Production intent
      </h2>
      <p>
        A production build is expected to use a hosted database and auth
        provider (for example Supabase). Exact retention, subprocessors, and
        regional storage will be documented here before launch—this draft does
        not claim current HIPAA certification or institutional sponsorship.
      </p>
      <h2 className="font-semibold text-[var(--brand-strong)]">Your choices</h2>
      <p>
        You may stop using the demo at any time. For deletion or access
        requests in a future production system, use the Contact page once a
        support channel is published.
      </p>
      <p className="text-[var(--muted)]">
        Contact: see{" "}
        <a className="underline" href="/contact">
          Contact
        </a>
        .
      </p>
    </LegalPage>
  );
}
