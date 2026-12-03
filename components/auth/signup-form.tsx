"use client";

import { useId, useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signupStudent } from "@/actions/auth";
import { Button } from "@/components/ui/button";
import { Field, FieldError } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LEGAL_COPY } from "@/lib/copy/legal";

export function SignupForm() {
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const router = useRouter();
  const errorId = useId();

  return (
    <form
      className="mx-auto max-w-md space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6"
      onSubmit={(e) => {
        e.preventDefault();
        setError(null);
        startTransition(async () => {
          try {
            await signupStudent({ email, fullName });
            router.push("/dashboard");
            router.refresh();
          } catch (err) {
            setError(
              err instanceof Error
                ? err.message
                : "We couldn’t create your account. Please try again.",
            );
          }
        });
      }}
    >
      <h1 className="font-[family-name:var(--font-display)] text-2xl">
        Create your student account
      </h1>
      <p className="text-sm text-[var(--muted)]">
        Start working through the Online MD curriculum at your own pace.
      </p>
      <Field>
        <Label htmlFor="signup-name">Full name</Label>
        <Input
          id="signup-name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          required
          autoComplete="name"
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={error ? errorId : undefined}
        />
      </Field>
      <Field>
        <Label htmlFor="signup-email">Email</Label>
        <Input
          id="signup-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          autoComplete="email"
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={error ? errorId : undefined}
        />
      </Field>
      <p className="text-xs leading-5 text-[var(--muted)]">
        {LEGAL_COPY.signupDisclosure}{" "}
        <Link href="/terms" className="underline">
          Terms
        </Link>{" "}
        ·{" "}
        <Link href="/privacy" className="underline">
          Privacy
        </Link>
        .
      </p>
      <Button disabled={pending} type="submit" className="w-full">
        Create account
      </Button>
      <FieldError id={errorId}>{error}</FieldError>
      <p className="text-xs text-[var(--muted)]">
        Already have an account?{" "}
        <Link href="/login" className="underline">
          Log in
        </Link>
      </p>
      <p className="text-xs text-[var(--muted)]">
        Faculty and administrator accounts require an invitation.
      </p>
    </form>
  );
}
