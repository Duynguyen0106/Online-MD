import Link from "next/link";
import { BrandLockup } from "@/components/shared/brand-lockup";
import { SiteFooter } from "@/components/shared/site-footer";
import { LEGAL_COPY } from "@/lib/copy/legal";

export function LegalPage({
  title,
  lead,
  children,
}: {
  title: string;
  lead?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main-content" className="skip-to-content">
        Skip to content
      </a>
      <header className="border-b border-[var(--border)] bg-[var(--surface)]">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4">
          <BrandLockup size="sm" />
          <Link
            href="/dashboard"
            className="inline-flex min-h-11 items-center text-sm text-[var(--foreground)] underline hover:opacity-80"
          >
            Back to app
          </Link>
        </div>
      </header>
      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto w-full max-w-3xl flex-1 px-4 py-10 outline-none"
      >
        <p className="mb-4 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs leading-5 text-amber-950">
          {LEGAL_COPY.placeholderBanner}
        </p>
        <h1 className="font-[family-name:var(--font-display)] text-3xl tracking-tight">
          {title}
        </h1>
        {lead ? <div className="mt-6">{lead}</div> : null}
        <div className="prose-lesson mt-6 space-y-4 text-sm leading-7 text-[var(--foreground)]">
          {children}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
