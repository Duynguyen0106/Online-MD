import Link from "next/link";
import { SignupForm } from "@/components/auth/signup-form";
import { SiteFooter } from "@/components/shared/site-footer";

export default function SignupPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-[var(--border)] bg-[var(--surface)]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <Link
            href="/"
            className="font-[family-name:var(--font-display)] text-lg text-[var(--brand-strong)]"
          >
            Online MD
          </Link>
          <Link
            href="/login"
            className="text-sm text-[var(--muted)] underline hover:text-[var(--foreground)]"
          >
            Log in
          </Link>
        </div>
      </header>
      <div className="flex flex-1 items-center justify-center px-4 py-12">
        <SignupForm />
      </div>
      <SiteFooter />
    </div>
  );
}
