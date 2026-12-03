import type { Metadata } from "next";
import { LegalPage } from "@/components/shared/legal-page";
import { LEGAL_COPY } from "@/lib/copy/legal";

export const metadata: Metadata = {
  title: "Contact · Online MD",
  description: "Contact Online MD (placeholder channels).",
};

export default function ContactPage() {
  return (
    <LegalPage title={LEGAL_COPY.contactTitle}>
      <p>
        Support channels for production are not finalized. Use the placeholders
        below until a monitored inbox is published—do not assume immediate
        response.
      </p>
      <h2 className="font-semibold text-[var(--brand-strong)]">
        Intended channels (placeholders)
      </h2>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          General product questions:{" "}
          <span className="text-[var(--muted)]">
            support@online-md.example (placeholder — not monitored)
          </span>
        </li>
        <li>
          Content / medical review concerns:{" "}
          <span className="text-[var(--muted)]">
            content@online-md.example (placeholder — not monitored)
          </span>
        </li>
        <li>
          Accessibility requests:{" "}
          <span className="text-[var(--muted)]">
            accessibility@online-md.example (placeholder — not monitored)
          </span>
        </li>
      </ul>
      <p>
        If you are experiencing a medical emergency, contact local emergency
        services. Online MD cannot provide clinical care.
      </p>
    </LegalPage>
  );
}
