import { describe, it } from "node:test";
import assert from "node:assert/strict";

/** WCAG relative luminance helpers for token regression checks. */
function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  return [
    Number.parseInt(h.slice(0, 2), 16) / 255,
    Number.parseInt(h.slice(2, 4), 16) / 255,
    Number.parseInt(h.slice(4, 6), 16) / 255,
  ];
}

function linearize(c: number): number {
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

function relativeLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex);
  return (
    0.2126 * linearize(r) + 0.7152 * linearize(g) + 0.0722 * linearize(b)
  );
}

function contrastRatio(fg: string, bg: string): number {
  const L1 = relativeLuminance(fg);
  const L2 = relativeLuminance(bg);
  const lighter = Math.max(L1, L2);
  const darker = Math.min(L1, L2);
  return (lighter + 0.05) / (darker + 0.05);
}

/** Keep in sync with app/globals.css :root tokens. */
const TOKENS = {
  muted: "#4a5c64",
  border: "#7e8b91",
  brandStrong: "#115e59",
  surface: "#ffffff",
  surface2: "#e8f0f2",
  surface3: "#d5e3e8",
  background: "#f3f7f8",
} as const;

describe("contrast tokens", () => {
  it("keeps muted ≥4.5:1 on page and surface fills", () => {
    for (const bg of [
      TOKENS.background,
      TOKENS.surface,
      TOKENS.surface2,
      TOKENS.surface3,
    ]) {
      assert.ok(
        contrastRatio(TOKENS.muted, bg) >= 4.5,
        `muted on ${bg} was ${contrastRatio(TOKENS.muted, bg).toFixed(2)}`,
      );
    }
  });

  it("keeps border ≥3:1 vs surface and surface-2", () => {
    assert.ok(contrastRatio(TOKENS.border, TOKENS.surface) >= 3);
    assert.ok(contrastRatio(TOKENS.border, TOKENS.surface2) >= 3);
  });

  it("keeps badge text (brand-strong) comfortable on surface-2", () => {
    assert.ok(contrastRatio(TOKENS.brandStrong, TOKENS.surface2) >= 4.5);
  });
});
