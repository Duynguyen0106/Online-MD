"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function LessonError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto flex min-h-[40vh] max-w-xl flex-col justify-center px-4 py-16">
      <h1 className="font-[family-name:var(--font-display)] text-3xl tracking-tight">
        Couldn’t load this lesson
      </h1>
      <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
        The lesson content failed to load. Try again, or return to the module
        catalog.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button type="button" className="min-h-11" onClick={reset}>
          Try again
        </Button>
        <Button asChild variant="secondary" className="min-h-11">
          <Link href="/modules">Browse modules</Link>
        </Button>
      </div>
    </div>
  );
}
