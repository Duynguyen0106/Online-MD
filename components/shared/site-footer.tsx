import Image from "next/image";
import Link from "next/link";

const FOOTER_LINKS = [
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/editorial-policy", label: "Editorial / Medical Review Policy" },
] as const;

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-[var(--border)] bg-[var(--surface)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="flex items-center gap-2 font-[family-name:var(--font-display)] text-sm text-[var(--brand-strong)]">
            <Image src="/mascot/owl-mark.png" alt="" width={28} height={28} className="rounded-full" />
            Online MD
          </p>
          <p className="mt-1 max-w-md text-xs leading-5 text-[var(--muted)]">
            For education, not medical advice. Not a medical device and not an
            accredited degree program.
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex max-w-md flex-wrap gap-x-4 gap-y-2 text-sm">
            {FOOTER_LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="inline-flex min-h-11 items-center text-[var(--muted)] underline-offset-2 hover:text-[var(--foreground)] hover:underline"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
