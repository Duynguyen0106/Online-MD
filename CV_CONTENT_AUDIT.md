# Cardiovascular System Content Audit

**Date:** 2026-12-03 (Europe/London) · **Passes 2–4:** same day  
**Scope:** `mod-cv` (seed `les-cv-1…8` + `y2-cv-*` catalog + remapped heart/vascular pathology) **plus** linked IM/presentation pathways (ACS ED/ICU, HF admit, shock, syncope, VTE/PE).  
**Method:** `npm run audit:medical` inventory + targeted CV pathway review.  
**Status:** Structural / educational remediation. **Not medical approval.**

---

## Inventory

| Layer | Count / notes |
| --- | --- |
| Module | `mod-cv` — Cardiovascular System (Years 1–2 foundations) |
| Seed + wave spine | `les-cv-1…8` (EP → ACS → HF → shock → arrhythmia safety → valves → atherosclerosis → tamponade) |
| Catalog `y2-cv-*` | 25 pathophysiology chapters (was stamped 300 min each) |
| Remapped pathology | `y2-path-heart-path`, `y2-path-vascular-path` → `mod-cv` (prior cell-mol rehome) |
| Linked pathways | `y3-im-acs-ed`, `y3-im-hf-admit`, `y3-im-syncope`, `y3-im-vte-ward`, `y3-im-pe-workup`, `y4-im-acs-icu`, `y4-im-icu-shock`, `y4-im-shock-types`, `y4-im-septic-shock` |
| Cases | `case-cv-1` (HFrEF dyspnea), `case-cv-2` (warm/distributive shock), **`case-cv-3` (tamponade / obstructive)** added this pass; syncope `case-im-2`; PE `case-pulm-1` |
| Global concept flags | Tamponade / HF GDMT / MONA / PH scans remain **0** after prior passes |

---

## Findings → actions

### P0 — applied (safe)

| Finding | Action |
| --- | --- |
| All `y2-cv-*` topics stamped **300 min** | Cap to honest **60 min** default via `remediateCatalogTopic` |
| Absurd quiz distractors on `y2-cv-revascular`, `y3-im-vte-ward`, `y4-im-icu-shock` | Rebuild from topic teaching points; rotate correct index; enrich flashcards |
| No see-also across CV ↔ IM pathways | Add bidirectional see-also for ACS / HF / shock / syncope / VTE / pericardium / pathology remaps + seed spine |
| Missing figures on HF admit + syncope topics | Add `hf-admission-profiles` and `syncope-triage` teaching figures |
| Thin HF phenotype naming (HFmrEF) | Surface HFmrEF label in enrichment (already in topic points); GDMT details stay medical-gate |
| No dedicated tamponade reasoning case | Add `case-cv-3` from `les-cv-8` framing only; wire into `/presentations/shock` |
| Syncope / VTE enrichment gaps | Add physiology/pretest framing blocks grounded in existing lesson points |

### P0 — second pass (2026-12-03)

| Finding | Action |
| --- | --- |
| Most `y2-cv-*` quizzes still used **alternate boilerplate** distractors (`Feedback regulation never applies`, `Only surgical removal…`, `findings are unrelated…`) that the first absurd regex missed | Expand `ABSURD_DISTRACTOR` and rebuild distractors for all CV-scope topics |
| 16 native CV chapters still lacked see-also | Complete intra-module see-also graph (hemodynamics ↔ cycle ↔ valves ↔ EP ↔ arrhythmia ↔ lipids/vascular ↔ PH ↔ devices/sports/aging/pregnancy/endocardium) |
| Seed `les-cv-5/6/7` lacked see-also | Link arrhythmia / valves / atherosclerosis seeds to catalog companions |
| Generic “care hinges on {title}” vignettes on pathway topics | Rewrite from the topic’s own teaching-point anchors (`remediateVignette`) |
| Missing review metadata on seed spine + pathway companions | Add `NEEDS_REVIEW` / `MEDICAL_REVIEW` overrides for `les-cv-4…7` and ACS/HF/shock/syncope/VTE companions |

### P0 — third pass (2026-12-03)

| Finding | Action |
| --- | --- |
| Cryptic one-word teaching points (`RAAS`, `Gallops`, `↑CO`, `Goals`, …) | Expand to readable noun phrases via `expandCrypticPoints` (labels only) |
| Ultra-short pathway quiz explains (`Phenotype-first resuscitation.`) | Wrap with Correct/Why framing from existing correct choice + point anchors |
| 18 remaining `y2-cv-*` / remapped path lessons lacked explicit metadata | Fill `NEEDS_REVIEW` / `MEDICAL_REVIEW` catalog overrides |
| Soft Jaccard title overlaps (pathology High-Yield pairs, ACS stacks) | Keep complementary; do not mass-delete (P2) |

### P0 — fourth pass (2026-12-03)

| Finding | Action |
| --- | --- |
| Structural inventory clean (minutes, absurd, see-also, figures, vignettes, meta, sources, cases, presentations, concept flags) | No further structural gaps |
| 14 CV-scope quizzes still used weak “offered as the primary explanation for this stem” near-misses after absurd rebuild | Improve predicate grafting + contrastive fallbacks; treat weak near-misses as rebuild triggers |
| Soft title overlaps (7 pairs) | Still recommend-only / educator judgment |

### P1 — medical gate (flag only)

| Item | Status |
| --- | --- |
| PH mPAP definition (`les-cat-y2-cv-pulmonary-htn`) | Remains `MEDICAL_REVIEW` |
| ACS antiplatelet / anticoagulation / reperfusion (`les-cv-2`, pathway stack) | Remains HIGH on `MEDICAL_REVIEW_REQUIRED.md` |
| HF GDMT completeness / wording (`les-cv-3`, `les-cat-y2-cv-hf-mechanisms`) | Remains MEDIUM; HFmrEF label only |
| MONA historical framing (`les-cv-2`) | Remains MEDIUM |
| Tamponade diastolic-filling wording (`les-cv-8`) + new case | Remains HIGH confirm |
| VTE / PERC / Wells clinical validation | Remains HIGH |
| Guideline-flagged quizzes (`qq-cv-2`, `qq-cv-3`, ACS stems) | Disclaimer footers only — do not invent answers |

### P2 — instructional design (recommend)

| Item | Note |
| --- | --- |
| Soft title overlaps (ACS / HF stacks) | Keep complementary pairs; do not mass-delete |
| Level badges | EP gradients / ICU ACS already metadata-tagged; surface more clearly in UI later |
| MI histology timeline depth | Pathology chapter still thin morphologically — deepen only from faculty-approved sources |
| Split STEMI vs NSTE-ACS lessons | Only after reviewer-approved content exists |

---

## Files touched

- [`lib/curriculum/catalog/remediate-topics.ts`](lib/curriculum/catalog/remediate-topics.ts) — CV foundations minutes + quiz/card remediation for CV + pathway keys  
- [`lib/curriculum/catalog/see-also.ts`](lib/curriculum/catalog/see-also.ts) — pathway and seed see-also graph  
- [`lib/curriculum/catalog/chapter-figures.ts`](lib/curriculum/catalog/chapter-figures.ts) — HF admit + syncope figures  
- [`lib/curriculum/catalog/factual-enrichment.ts`](lib/curriculum/catalog/factual-enrichment.ts) — HFmrEF, syncope, VTE framing  
- [`lib/curriculum/expansions-depth.ts`](lib/curriculum/expansions-depth.ts) — `case-cv-3`  
- [`lib/curriculum/clinical-problem-tags.ts`](lib/curriculum/clinical-problem-tags.ts) — shock presentation index  
- [`lib/curriculum/content-metadata.ts`](lib/curriculum/content-metadata.ts) — version history for tamponade / HF  
- [`lib/curriculum/catalog/remediate-topics.test.ts`](lib/curriculum/catalog/remediate-topics.test.ts) — CV audit regression tests  

---

## How to re-verify

```bash
npm run audit:medical
npx tsx --test lib/curriculum/catalog/remediate-topics.test.ts
```

Do **not** set any CV lesson to `APPROVED` / `PUBLISHED` (medical sense) without a human reviewer.
