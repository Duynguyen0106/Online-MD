"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { sanitizeStudentMarkdown } from "@/lib/copy/sanitize-student-content";

/**
 * Renders lesson markdown with accessible figures.
 * Uses existing alt text when present; otherwise a non-invented placeholder caption.
 */
export function LessonMarkdown({
  markdown,
  fallbackTitle,
}: {
  markdown: string;
  fallbackTitle?: string;
}) {
  return (
    <article className="prose-lesson max-w-none min-w-0 overflow-x-auto text-[15px] leading-7 text-[var(--foreground)]">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          img: ({ src, alt }) => {
            const source = typeof src === "string" ? src : undefined;
            if (!source) return null;
            const label =
              (alt && alt.trim()) ||
              (fallbackTitle
                ? `Diagram for ${fallbackTitle}`
                : "Educational diagram");
            return (
              <figure className="my-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={source} alt={label} loading="lazy" />
                <figcaption className="mt-1 text-sm text-[var(--muted)]">
                  {alt && alt.trim()
                    ? alt
                    : "Figure: educational diagram (alt text not provided in source)."}
                </figcaption>
              </figure>
            );
          },
        }}
      >
        {sanitizeStudentMarkdown(markdown)}
      </ReactMarkdown>
    </article>
  );
}
