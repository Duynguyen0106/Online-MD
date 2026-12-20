import { AppShell } from "@/components/shared/app-shell";
import { UnlockRulesPanel } from "@/components/admin/unlock-rules-panel";
import { listUnlockRules } from "@/lib/demo/admin-store";

export default async function AdminUnlockRulesPage() {
  const rules = await listUnlockRules();
  return (
    <AppShell title="Unlock rules">
      <UnlockRulesPanel rules={rules} />
    </AppShell>
  );
}
