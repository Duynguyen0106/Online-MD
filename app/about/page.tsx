import type { Metadata } from "next";
import { LegalPage } from "@/components/shared/legal-page";
import { Mascot } from "@/components/shared/mascot";
import { LEGAL_COPY } from "@/lib/copy/legal";

export const metadata: Metadata = {
  title: "About · Online MD",
  description: "About the Online MD learning product.",
};

export default function AboutPage() {
  return (
    <LegalPage
      title={LEGAL_COPY.aboutTitle}
      lead={<Mascot className="mx-auto h-64 w-auto" />}
    >
      <p>
        Online MD is a content-first curriculum product for medical students,
        trainees, and independent learners. It organizes study around
        foundations, organ systems, and core clinical rotations, with lessons
        first and question banks after mastery gates.
      </p>
      <h2 className="font-semibold text-[var(--brand-strong)]">What we are</h2>
      <ul className="list-disc space-y-2 pl-5">
        <li>A structured learning sequence with progress tracking</li>
        <li>Formative quizzes, module assessments, and practice banks</li>
        <li>Faculty tools for content and medical-review workflows</li>
      </ul>
      <h2 className="font-semibold text-[var(--brand-strong)]">
        What we are not
      </h2>
      <ul className="list-disc space-y-2 pl-5">
        <li>An accredited medical school or degree-granting institution</li>
        <li>A substitute for supervised clinical education</li>
        <li>
          A source of invented endorsements, partner logos, or board guarantees
        </li>
      </ul>
      <p className="text-[var(--muted)]">
        Organization details and leadership bios will appear here when they are
        ready to publish.
      </p>
    </LegalPage>
  );
}
