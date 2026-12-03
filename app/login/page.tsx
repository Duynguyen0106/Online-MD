import Link from "next/link";
import { LoginForm } from "@/components/auth/login-form";
import { SiteFooter } from "@/components/shared/site-footer";

export default function LoginPage() {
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
            href="/signup"
            className="text-sm text-[var(--muted)] underline hover:text-[var(--foreground)]"
          >
            Create account
          </Link>
        </div>
      </header>
      <div className="flex flex-1 items-center justify-center px-4 py-12">
        <LoginForm />
      </div>
      <SiteFooter />
    </div>
  );
}
