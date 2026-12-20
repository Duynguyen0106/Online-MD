"use client";

import { useEffect, useId, useRef, useState, useTransition } from "react";
import Link from "next/link";
import { submitFormativeQuiz } from "@/actions/learning";
import { MascotCompanion } from "@/components/shared/mascot";
import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field";
import { sanitizeStudentMarkdown } from "@/lib/copy/sanitize-student-content";
import type { QuizQuestion } from "@/lib/types/domain";
import { cn, percent } from "@/lib/utils";

export function QuizRunner({
  lessonId,
  questions,
  passThreshold,
}: {
  lessonId: string;
  questions: QuizQuestion[];
  passThreshold: number;
}) {
  const [responses, setResponses] = useState<Record<string, string>>({});
  const [result, setResult] = useState<{ score: number; passed: boolean } | null>(
    null,
  );
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const [mascotReaction, setMascotReaction] = useState<
    "idle" | "bounce" | "settle"
  >("idle");
  const [mascotKey, setMascotKey] = useState(0);
  const errorId = useId();
  const resultRef = useRef<HTMLParagraphElement>(null);
  const errorRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (result) resultRef.current?.focus();
  }, [result]);

  useEffect(() => {
    if (error) errorRef.current?.focus();
  }, [error]);

  if (questions.length === 0) {
    return (
      <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
        <h2 className="mb-2 font-[family-name:var(--font-display)] text-xl">
          Quiz not ready yet
        </h2>
        <p className="mb-4 text-sm text-[var(--muted)]">
          This lesson does not have quiz questions yet. Continue with the
          reading, then check back after the next content update.
        </p>
        <Button asChild variant="secondary" className="min-h-11">
          <Link href={`/lessons/${lessonId}`}>Back to lesson</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {questions.map((q, i) => {
        const groupLabel = `Question ${i + 1}`;
        return (
          <fieldset
            key={q.id}
            className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5"
          >
            <legend className="px-1 text-sm font-medium text-[var(--foreground)]">
              {groupLabel}
            </legend>
            <p className="mb-4 text-[15px] leading-7" id={`${q.id}-stem`}>
              {q.stem}
            </p>
            <div
              className="space-y-2"
              role="radiogroup"
              aria-labelledby={`${q.id}-stem`}
            >
              {q.choices.map((c) => (
                <label
                  key={c.id}
                  className={cn(
                    "flex min-h-11 cursor-pointer gap-3 rounded-lg border border-[var(--border)] px-3 py-2 text-sm hover:bg-[var(--surface-2)] focus-within:ring-2 focus-within:ring-[var(--ring)]",
                    responses[q.id] === c.id &&
                      "border-[var(--brand)] bg-[var(--brand-soft)]",
                  )}
                >
                  <input
                    type="radio"
                    className="mt-1"
                    name={q.id}
                    value={c.id}
                    checked={responses[q.id] === c.id}
                    onChange={() =>
                      setResponses((r) => ({ ...r, [q.id]: c.id }))
                    }
                  />
                  <span>{c.text}</span>
                </label>
              ))}
            </div>
            {result ? (
              <p className="mt-3 text-sm text-[var(--muted)]">
                {sanitizeStudentMarkdown(q.explanation)}
              </p>
            ) : null}
          </fieldset>
        );
      })}
      <MascotCompanion reaction={mascotReaction} reactionKey={mascotKey} />
      <div className="flex flex-wrap items-center gap-4">
        <Button
          className="min-h-11"
          disabled={pending || Object.keys(responses).length < questions.length}
          onClick={() => {
            startTransition(async () => {
              setError(null);
              try {
                const res = await submitFormativeQuiz({ lessonId, responses });
                setResult({ score: res.score, passed: res.passed });
                setMascotReaction(res.passed ? "bounce" : "settle");
                setMascotKey((key) => key + 1);
              } catch (e) {
                setMascotReaction("idle");
                setError(
                  e instanceof Error
                    ? e.message
                    : "Could not submit the quiz. Try again.",
                );
              }
            });
          }}
        >
          Submit answers
        </Button>
        {Object.keys(responses).length < questions.length ? (
          <p className="text-sm text-[var(--muted)]">
            Answer every question before submitting.
          </p>
        ) : null}
        <FieldError id={errorId}>
          {error ? (
            <span ref={errorRef} tabIndex={-1}>
              {error}
            </span>
          ) : null}
        </FieldError>
        {result ? (
          <p
            ref={resultRef}
            tabIndex={-1}
            className="text-sm outline-none"
            role="status"
          >
            {Math.round(result.score * questions.length)}/{questions.length}{" "}
            correct
            {result.passed
              ? ` · Passed`
              : ` · Need ≥${percent(passThreshold)} to continue`}
          </p>
        ) : null}
      </div>
      <Button asChild variant="outline" className="min-h-11">
        <Link href={`/lessons/${lessonId}`}>Back to lesson</Link>
      </Button>
    </div>
  );
}
