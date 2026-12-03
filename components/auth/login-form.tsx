"use client";

import { useId, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { loginDemoStudent } from "@/actions/admin";
import { Button } from "@/components/ui/button";
import { Field, FieldError } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";

export function LoginForm() {
  const [email, setEmail] = useState("student@online-md.local");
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
            await loginDemoStudent(email);
            router.push("/dashboard");
            router.refresh();
          } catch (err) {
            setError(
              err instanceof Error
                ? err.message
                : "We couldn’t sign you in. Please try again.",
            );
          }
        });
      }}
    >
      <h1 className="font-[family-name:var(--font-display)] text-2xl">
        Welcome back
      </h1>
      <p className="text-sm text-[var(--muted)]">Continue where you left off.</p>
      <Field>
        <Label htmlFor="login-email">Email</Label>
        <Input
          id="login-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="username"
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={error ? errorId : undefined}
        />
      </Field>
      <p className="text-xs leading-5 text-[var(--muted)]">
        Demo sign-in may use local practice accounts. See{" "}
        <Link href="/privacy" className="underline">
          Privacy
        </Link>{" "}
        and{" "}
        <Link href="/terms" className="underline">
          Terms
        </Link>
        .
      </p>
      <Button
        disabled={pending}
        type="submit"
        className="min-h-11 w-full"
        aria-describedby={error ? errorId : undefined}
      >
        Continue
      </Button>
      <FieldError id={errorId}>{error}</FieldError>
      <p className="text-xs text-[var(--muted)]">
        New here?{" "}
        <Link href="/signup" className="underline">
          Create a student account
        </Link>
      </p>
    </form>
  );
}
