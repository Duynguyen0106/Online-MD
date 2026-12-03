"use client";

import { useId, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  ModuleCatalog,
  type ModuleCatalogCard,
} from "@/components/student/module-catalog";
import { moduleYearBand, slugifyTopic } from "@/lib/copy/student";

type YearFilter = "all" | "1-2" | "3-4";

export function ModuleCatalogBrowser({ cards }: { cards: ModuleCatalogCard[] }) {
  const searchId = useId();
  const yearId = useId();
  const topicId = useId();
  const [query, setQuery] = useState("");
  const [year, setYear] = useState<YearFilter>("all");
  const [topic, setTopic] = useState("all");

  const topicOptions = useMemo(() => {
    const order: string[] = [];
    for (const card of cards) {
      if (!order.includes(card.topicArea)) order.push(card.topicArea);
    }
    return order;
  }, [cards]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return cards.filter((card) => {
      if (year !== "all" && moduleYearBand(card) !== year) return false;
      if (topic !== "all" && card.topicArea !== topic) return false;
      if (!q) return true;
      return (
        card.title.toLowerCase().includes(q) ||
        card.topicArea.toLowerCase().includes(q)
      );
    });
  }, [cards, query, year, topic]);

  const jumps = useMemo(() => {
    const seen = new Set<string>();
    const out: { href: string; label: string }[] = [];
    for (const card of filtered) {
      const band = moduleYearBand(card);
      if (seen.has(band)) continue;
      seen.add(band);
      out.push({
        href: `#topic-${slugifyTopic(card.topicArea)}`,
        label: band === "1-2" ? "Years 1–2" : "Years 3–4",
      });
      if (out.length === 2) break;
    }
    return out;
  }, [filtered]);

  const filtersActive = query.trim() !== "" || year !== "all" || topic !== "all";

  function clearFilters() {
    setQuery("");
    setYear("all");
    setTopic("all");
  }

  return (
    <div className="min-w-0 space-y-6">
      <div className="min-w-0 space-y-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
        <div className="min-w-0">
          <Label htmlFor={searchId}>Search modules</Label>
          <Input
            id={searchId}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title or topic"
            className="min-h-11"
            autoComplete="off"
          />
        </div>
        <div className="grid min-w-0 gap-4 sm:grid-cols-2">
          <div className="min-w-0">
            <Label htmlFor={yearId}>Year</Label>
            <select
              id={yearId}
              value={year}
              onChange={(e) => setYear(e.target.value as YearFilter)}
              className="min-h-11 w-full min-w-0 rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 text-base text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
            >
              <option value="all">All years</option>
              <option value="1-2">Years 1–2</option>
              <option value="3-4">Years 3–4</option>
            </select>
            <p className="mt-1 text-sm text-[var(--muted)]">
              Mapped from curriculum phase (foundations vs clerkship).
            </p>
          </div>
          <div className="min-w-0">
            <Label htmlFor={topicId}>Topic</Label>
            <select
              id={topicId}
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="min-h-11 w-full min-w-0 rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 text-base text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
            >
              <option value="all">All topics</option>
              {topicOptions.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          </div>
        </div>
        {filtersActive ? (
          <Button
            type="button"
            variant="outline"
            className="min-h-11"
            onClick={clearFilters}
          >
            Clear filters
          </Button>
        ) : null}
      </div>

      {jumps.length > 0 ? (
        <nav
          aria-label="Jump to year sections"
          className="sticky top-16 z-20 -mx-1 overflow-x-auto px-1 py-2 backdrop-blur-sm"
        >
          <ul className="flex min-w-0 flex-wrap gap-2">
            {jumps.map((jump) => (
              <li key={jump.href}>
                <a
                  href={jump.href}
                  className="inline-flex min-h-11 items-center rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 text-sm font-medium text-[var(--foreground)] hover:bg-[var(--surface-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
                >
                  {jump.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}

      <p className="text-base text-[var(--muted)]" aria-live="polite">
        {filtered.length} module{filtered.length === 1 ? "" : "s"}
        {filtersActive ? " match your filters" : " in the catalog"}
      </p>

      {filtered.length === 0 ? (
        <div
          role="status"
          className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6"
        >
          <h2 className="font-[family-name:var(--font-display)] text-xl">
            No modules match
          </h2>
          <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
            No modules match your search or filters. Try a different title,
            topic, or year, or clear filters to see the full catalog.
          </p>
          <Button
            type="button"
            className="mt-4 min-h-11"
            onClick={clearFilters}
          >
            Clear filters
          </Button>
        </div>
      ) : (
        <ModuleCatalog cards={filtered} />
      )}
    </div>
  );
}
