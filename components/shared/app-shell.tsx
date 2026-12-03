import Link from "next/link";
import { getSessionUser } from "@/lib/demo/store";
import { AppNav, type AppNavLink } from "@/components/shared/app-nav";
import { RoleSwitcher } from "@/components/shared/role-switcher";
import { SiteFooter } from "@/components/shared/site-footer";
import { Button } from "@/components/ui/button";
import { LEGAL_COPY } from "@/lib/copy/legal";

const adminLinks: AppNavLink[] = [
  { href: "/admin/analytics", label: "Analytics" },
  { href: "/admin/invites", label: "Invites" },
  { href: "/admin/unlock-rules", label: "Access rules" },
  { href: "/admin/users", label: "Users" },
  { href: "/faculty", label: "Curriculum" },
  { href: "/faculty/medical-review", label: "Medical review" },
  { href: "/dashboard", label: "Student view" },
];

const facultyLinks: AppNavLink[] = [
  { href: "/faculty", label: "Curriculum" },
  { href: "/faculty/flashcards", label: "Flashcards" },
  { href: "/faculty/questions", label: "Questions" },
  { href: "/faculty/medical-review", label: "Medical review" },
  { href: "/dashboard", label: "Student view" },
];

const studentLinks: AppNavLink[] = [
  { href: "/dashboard", label: "Dashboard", group: "Learn" },
  { href: "/modules", label: "Modules", group: "Learn" },
  { href: "/competency", label: "Competency", group: "Learn" },
  { href: "/presentations", label: "Presentations", group: "Learn" },
  { href: "/flashcards", label: "Flashcards", group: "Practice" },
  { href: "/qbank", label: "Question bank", group: "Practice" },
  { href: "/tutor", label: "Ask a question", group: "Practice" },
  { href: "/cases", label: "Clinical cases", group: "Practice" },
];

export async function AppShell({
  children,
  title,
  /**
   * `preview` — public learner preview: hide role-switcher demo chrome.
   * `demo` (default) — internal product exploration with Demo controls.
   */
  framing = "demo",
}: {
  children: React.ReactNode;
  title?: string;
  framing?: "demo" | "preview";
}) {
  const user = await getSessionUser();
  const links =
    user.role === "admin"
      ? adminLinks
      : user.role === "faculty"
        ? facultyLinks
        : studentLinks;
  const isPreview = framing === "preview";

  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main-content" className="skip-to-content">
        Skip to content
      </a>
      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[color-mix(in_oklab,var(--background)_88%,transparent)] backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <div className="flex min-w-0 flex-1 items-center gap-4 md:gap-6">
            <Link
              href="/"
              className="shrink-0 font-[family-name:var(--font-display)] text-xl tracking-tight text-[var(--brand-strong)]"
            >
              Online MD
            </Link>
            <AppNav links={links} />
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {isPreview ? (
              <>
                <span className="hidden rounded-md border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-1 text-sm font-medium uppercase tracking-wide text-[var(--brand-strong)] sm:inline">
                  {LEGAL_COPY.previewModeLabel}
                </span>
                <Link
                  href="/login"
                  className="inline-flex min-h-11 items-center px-2 text-sm text-[var(--foreground)] underline-offset-2 hover:underline"
                >
                  Log in
                </Link>
                <Button asChild size="sm" className="min-h-11 px-4">
                  <Link href="/signup">{LEGAL_COPY.previewModeCta}</Link>
                </Button>
              </>
            ) : (
              <>
                <span className="hidden text-xs text-[var(--muted)] sm:inline">
                  {user.fullName} · {user.role}
                </span>
                <details className="relative">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 text-xs font-medium uppercase tracking-wide text-[var(--foreground)] hover:bg-[var(--surface-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]">
                    Demo
                  </summary>
                  <div className="absolute right-0 z-50 mt-2 w-56 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 shadow-sm">
                    <p className="mb-2 text-[11px] leading-4 text-[var(--muted)]">
                      {LEGAL_COPY.demoChromeNote}
                    </p>
                    <RoleSwitcher currentUserId={user.id} />
                    <Link
                      href="/login"
                      className="mt-2 inline-flex min-h-11 items-center text-sm text-[var(--foreground)] underline hover:opacity-80"
                    >
                      Switch account
                    </Link>
                  </div>
                </details>
              </>
            )}
          </div>
        </div>
      </header>
      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 outline-none"
      >
        {title ? (
          <h1 className="mb-6 font-[family-name:var(--font-display)] text-3xl tracking-tight">
            {title}
          </h1>
        ) : null}
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
