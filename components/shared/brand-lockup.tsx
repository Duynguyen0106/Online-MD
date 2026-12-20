import Image from "next/image";
import Link from "next/link";

export function BrandLockup({
  href = "/",
  size = "md",
  wordmark = "visible",
}: {
  href?: string;
  size?: "sm" | "md";
  /** `compact` keeps the product name available to assistive tech beside the mark. */
  wordmark?: "visible" | "compact";
}) {
  const mark = size === "sm" ? 32 : 40;
  return (
    <Link
      href={href}
      className="inline-flex min-h-11 shrink-0 items-center gap-2 text-[var(--brand-strong)]"
    >
      <Image
        src="/mascot/owl-mark.png"
        alt=""
        width={mark}
        height={mark}
        className="rounded-full"
      />
      <span
        className={
          wordmark === "compact"
            ? "sr-only"
            : size === "sm"
              ? "font-[family-name:var(--font-display)] text-lg tracking-tight"
              : "font-[family-name:var(--font-display)] text-xl tracking-tight"
        }
      >
        Online MD
      </span>
    </Link>
  );
}
