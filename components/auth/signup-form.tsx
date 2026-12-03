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
  const [fieldErrors, setFieldErrors] = useState<{
    fullName?: string;
    email?: string;
  }>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const router = useRouter();
  const nameErrorId = useId();
  const emailErrorId = useId();
  const formErrorId = useId();

  function validate() {
    const next: { fullName?: string; email?: string } = {};
    if (!fullName.trim()) next.fullName = "Enter your full name.";
    if (!email.trim()) next.email = "Enter an email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Enter a valid email address.";
    }
    setFieldErrors(next);
    return Object.keys(next).length === 0;
  }

  return (
    <form
      className="mx-auto max-w-md space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        setFormError(null);
        if (!validate()) return;
        startTransition(async () => {
          try {
            await signupStudent({ email, fullName });
            router.push("/dashboard");
            router.refresh();
          } catch (err) {
            setFormError(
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
        Create an account to track lesson and assessment progress. You can still{" "}
        <Link href="/modules" className="underline">
          preview modules
        </Link>{" "}
        without signing up.
      </p>
      <Field>
        <Label htmlFor="signup-name">Full name</Label>
        <Input
          id="signup-name"
          value={fullName}
          onChange={(e) => {
            setFullName(e.target.value);
            if (fieldErrors.fullName) {
              setFieldErrors((f) => ({ ...f, fullName: undefined }));
            }
          }}
          required
          autoComplete="name"
          aria-invalid={Boolean(fieldErrors.fullName) || undefined}
          aria-describedby={
            fieldErrors.fullName ? nameErrorId : undefined
          }
        />
        <FieldError id={nameErrorId}>{fieldErrors.fullName}</FieldError>
      </Field>
      <Field>
        <Label htmlFor="signup-email">Email</Label>
        <Input
          id="signup-email"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (fieldErrors.email) {
              setFieldErrors((f) => ({ ...f, email: undefined }));
            }
          }}
          required
          autoComplete="email"
          aria-invalid={Boolean(fieldErrors.email) || undefined}
          aria-describedby={fieldErrors.email ? emailErrorId : undefined}
        />
        <FieldError id={emailErrorId}>{fieldErrors.email}</FieldError>
      </Field>
      <p className="text-xs leading-5 text-[var(--muted)]">
        {LEGAL_COPY.signupDisclosure}{" "}
        <Link href="/privacy" className="underline">
          Privacy
        </Link>{" "}
        ·{" "}
        <Link href="/terms" className="underline">
          Terms
        </Link>
        .
      </p>
      <Button
        disabled={pending}
        type="submit"
        className="min-h-11 w-full"
        aria-describedby={formError ? formErrorId : undefined}
      >
        Create account to track progress
      </Button>
      <FieldError id={formErrorId}>{formError}</FieldError>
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
