"use client";

import { useId, useState } from "react";
import { Button } from "@/components/ui/button";

const PREVIEW_COUNT = 8;

/**
 * Module learning objectives: 8-item preview with expand to the full
 * already-loaded list. Does not invent objectives.
 */
export function ModuleObjectivesPreview({
  objectives,
}: {
  objectives: { id: string; statement: string }[];
}) {
  const headingId = useId();
  const listId = useId();
  const [expanded, setExpanded] = useState(false);
  const canExpand = objectives.length > PREVIEW_COUNT;
  const visible =
    expanded || !canExpand
      ? objectives
      : objectives.slice(0, PREVIEW_COUNT);

  return (
    <section
      className="mb-8 max-w-3xl rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4"
      aria-labelledby={headingId}
    >
      <h2
        id={headingId}
        className="mb-1 text-sm font-semibold text-[var(--brand-strong)]"
      >
        What you’ll learn in this module
      </h2>
      <p className="mb-3 text-xs leading-5 text-[var(--muted)]">
        Curriculum objectives tagged to this module (study targets from the
        existing objective bank).
      </p>
      <ul id={listId} className="list-disc space-y-1 pl-5 text-sm leading-6">
        {visible.map((o) => (
          <li key={o.id}>{o.statement}</li>
        ))}
      </ul>
      {canExpand ? (
        <Button
          type="button"
          variant="secondary"
          size="sm"
          className="mt-3 min-h-11"
          aria-expanded={expanded}
          aria-controls={listId}
          onClick={() => setExpanded((v) => !v)}
        >
          {expanded
            ? "Show fewer objectives"
            : `View all ${objectives.length} objectives`}
        </Button>
      ) : null}
    </section>
  );
}
