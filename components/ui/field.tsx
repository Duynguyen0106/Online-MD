import { cn } from "@/lib/utils";

export function Field({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={cn("block text-sm", className)}>{children}</div>;
}

export function FieldError({
  id,
  children,
}: {
  id?: string;
  children?: React.ReactNode;
}) {
  if (!children) return null;
  return (
    <p
      id={id}
      role="alert"
      aria-live="assertive"
      className="text-sm text-[var(--danger)]"
    >
      {children}
    </p>
  );
}
