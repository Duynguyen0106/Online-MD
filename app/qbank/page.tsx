import { AppShell } from "@/components/shared/app-shell";
import { QbankPanel } from "@/components/student/qbank-panel";
import { STUDENT_COPY } from "@/lib/copy/student";
import { getAllModules } from "@/lib/curriculum/accessors";
import { listUnlockRules } from "@/lib/demo/admin-store";
import { readStudentState } from "@/lib/demo/store";
import {
  canAccessStep1Qbank,
  canAccessStep2CkQbank,
  moduleQbankGate,
} from "@/lib/mastery/gates";

export default async function QbankPage() {
  const [state, modules, rules] = await Promise.all([
    readStudentState(),
    getAllModules(),
    listUnlockRules(),
  ]);
  const moduleGates: Record<string, string | undefined> = {};
  for (const mod of modules) {
    const gate = moduleQbankGate(state, mod.id, mod, rules);
    moduleGates[mod.id] = gate.unlocked ? undefined : gate.reason;
  }
  const step1 = await canAccessStep1Qbank(state);
  const step2 = await canAccessStep2CkQbank(state);

  return (
    <AppShell title={STUDENT_COPY.questionBank}>
      <p className="mb-6 max-w-3xl text-sm leading-6 text-[var(--muted)]">
        {STUDENT_COPY.learnFirstPracticeSecond} {STUDENT_COPY.qbankIntro}
      </p>
      <QbankPanel
        modules={modules.map((m) => ({ id: m.id, title: m.title }))}
        moduleGates={moduleGates}
        step1Reason={step1.unlocked ? undefined : step1.reason}
        step2Reason={step2.unlocked ? undefined : step2.reason}
      />
    </AppShell>
  );
}
