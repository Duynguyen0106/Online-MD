import Link from "next/link";
import { LoginForm } from "@/components/auth/login-form";
import { SiteFooter } from "@/components/shared/site-footer";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main-content" className="skip-to-content">
        Skip to content
      </a>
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
            className="inline-flex min-h-11 items-center text-sm text-[var(--foreground)] underline hover:opacity-80"
          >
            Create account
          </Link>
        </div>
      </header>
      <main
        id="main-content"
        tabIndex={-1}
        className="flex flex-1 items-center justify-center px-4 py-12 outline-none"
      >
        <LoginForm />
      </main>
      <SiteFooter />
    </div>
  );
}
