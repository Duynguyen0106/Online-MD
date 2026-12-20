import { AppShell } from "@/components/shared/app-shell";
import { InviteManager } from "@/components/admin/invite-manager";
import { listInvites } from "@/lib/demo/admin-store";

export default async function AdminInvitesPage() {
  const invites = await listInvites();
  return (
    <AppShell title="Faculty / admin invites">
      <InviteManager invites={invites} />
    </AppShell>
  );
}
