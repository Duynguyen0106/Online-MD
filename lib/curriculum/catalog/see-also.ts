import type { CatalogTopic } from "@/lib/curriculum/catalog/types";

export type SeeAlsoLink = {
  lessonId: string;
  title: string;
  /** Navigation hint only — no new medical claims. */
  note: string;
};

/**
 * Neighbor lessons already in the curriculum graph.
 * Used to surface cross-links without inventing mechanisms.
 */
const BY_TOPIC_KEY: Record<string, SeeAlsoLink[]> = {
  "y1-cell-apoptosis": [
    {
      lessonId: "les-cat-y1-cell-apoptosis-disease",
      title: "Disorders of Cell Death",
      note: "Same module — disease patterns of cell death",
    },
    {
      lessonId: "les-cat-y1-bc-etc",
      title: "ETC, OXPHOS & Uncouplers",
      note: "Biochemistry — mitochondrial context for the intrinsic arm",
    },
  ],
  "y1-cell-apoptosis-disease": [
    {
      lessonId: "les-cat-y1-cell-apoptosis",
      title: "Apoptosis Pathways",
      note: "Same module — pathway basics",
    },
  ],
  "y1-cell-cellcycle": [
    {
      lessonId: "les-cat-y1-cell-tsg2",
      title: "Tumor Suppressor Networks",
      note: "Same module — checkpoint enforcers",
    },
    {
      lessonId: "les-cat-y1-cell-oncogenes",
      title: "Oncogenes vs Tumor Suppressors",
      note: "Same module — gas vs brake framing",
    },
  ],
  "y1-cell-oncogenes": [
    {
      lessonId: "les-cat-y1-cell-oncogenes2",
      title: "Oncogene Addiction Concepts",
      note: "Same module — driver dependence",
    },
    {
      lessonId: "les-cat-y1-cell-tsg2",
      title: "Tumor Suppressor Networks",
      note: "Same module — paired suppressor map",
    },
  ],
  "y1-cell-oncogenes2": [
    {
      lessonId: "les-cat-y1-cell-oncogenes",
      title: "Oncogenes vs Tumor Suppressors",
      note: "Same module — foundational pair",
    },
  ],
  "y1-cell-tsg2": [
    {
      lessonId: "les-cat-y1-cell-cellcycle",
      title: "Cell Cycle Checkpoints",
      note: "Same module — gates these networks enforce",
    },
  ],
  "y1-cell-ecm": [
    {
      lessonId: "les-cat-y1-cell-metastasis2",
      title: "Metastatic Cascade Details",
      note: "Same module — invasion steps after ECM breach",
    },
    {
      lessonId: "les-cell-6",
      title: "Invasion & Metastasis Steps",
      note: "Seed lesson — cascade overview",
    },
  ],
  "y1-cell-metastasis2": [
    {
      lessonId: "les-cat-y1-cell-ecm",
      title: "ECM, Integrins & Metastasis",
      note: "Same module — matrix remodeling",
    },
  ],
  "y1-cell-mito": [
    {
      lessonId: "les-cat-y1-bc-etc",
      title: "ETC, OXPHOS & Uncouplers",
      note: "Biochemistry — OXPHOS complexes named here",
    },
  ],
  "y1-cell-dna-rep": [
    {
      lessonId: "les-cat-y1-cell-dna-repair2",
      title: "DNA Repair Syndrome Clinics",
      note: "Same module — clinic patterns for repair failures",
    },
  ],
  "y1-cell-dna-repair2": [
    {
      lessonId: "les-cat-y1-cell-dna-rep",
      title: "DNA Replication Fidelity & Repair",
      note: "Same module — pathway map",
    },
  ],
  "y1-cell-collagen": [
    {
      lessonId: "les-cat-y1-bc-aa",
      title: "Amino Acid Metabolism & Urea Cycle",
      note: "Biochemistry — related metabolic context only",
    },
  ],
  "y2-path-hemodynamic": [
    {
      lessonId: "les-cv-4",
      title: "Shock Classification by Mechanism",
      note: "Cardiovascular — shock mechanisms in clinical form",
    },
    {
      lessonId: "les-cat-y2-cv-shock-micro",
      title: "Shock Microcirculation & Lactate",
      note: "Cardiovascular — microcirculatory view",
    },
    {
      lessonId: "les-cat-y1-cell-edema-micro",
      title: "Microscopic Correlates of Hemodynamic Injury",
      note: "Same module — histology correlates",
    },
  ],
  "y2-path-thrombosis-path": [
    {
      lessonId: "les-cat-y2-cv-venous",
      title: "Venous Thrombosis Pathophysiology",
      note: "Cardiovascular — venous thrombosis focus",
    },
    {
      lessonId: "les-cat-y1-cell-hemostasis-path",
      title: "Hemostasis Pathology Overview",
      note: "Hematology — hemostasis pathology home",
    },
  ],
  "y1-cell-edema-micro": [
    {
      lessonId: "les-cat-y2-path-hemodynamic",
      title: "Edema, Congestion, Shock Pathology",
      note: "Same module — companion hemodynamic chapter",
    },
  ],
  "y2-path-inflammation-path": [
    {
      lessonId: "les-cell-3",
      title: "Acute Inflammation Mediator Sequence",
      note: "Seed lesson — mediator sequence",
    },
    {
      lessonId: "les-cat-y1-imm-inflam-resolve",
      title: "Resolution of Inflammation & Chronicity",
      note: "Immunology — resolution and chronicity",
    },
  ],
  "y1-cell-inflam2": [
    {
      lessonId: "les-cat-y2-path-inflammation-path",
      title: "Acute & Chronic Inflammation Pathology",
      note: "Same module — inflammation pathology base",
    },
    {
      lessonId: "les-cat-y1-imm-inflam-resolve",
      title: "Resolution of Inflammation & Chronicity",
      note: "Immunology — chronicity framing",
    },
  ],
};

/** Seed lessons that sit in cell-mol but continue in sister modules. */
export const SEED_SEE_ALSO: Record<string, SeeAlsoLink[]> = {
  "les-cell-4": [
    {
      lessonId: "les-cat-y1-imm-innate",
      title: "Innate Immune Sensors & Effectors",
      note: "Immunology module — deeper innate map",
    },
    {
      lessonId: "les-cat-y1-imm-hypersense",
      title: "Hypersensitivity Types I–IV",
      note: "Immunology module — hypersensitivity types",
    },
  ],
  "les-cell-8": [
    {
      lessonId: "les-cat-y1-ph-adme",
      title: "ADME Deep Dive for Year 1",
      note: "Pharmacology module — ADME expansion",
    },
    {
      lessonId: "les-cat-y1-ph-pk-advanced",
      title: "Clinical Pharmacokinetics Problem Solving",
      note: "Pharmacology module — PK problem solving",
    },
  ],
};

export function seeAlsoForTopic(topic: CatalogTopic): SeeAlsoLink[] {
  return BY_TOPIC_KEY[topic.key] ?? [];
}

export function seeAlsoMarkdown(links: SeeAlsoLink[]): string {
  if (!links.length) return "";
  const lines = links
    .map(
      (l) =>
        `- **${l.title}** (\`${l.lessonId}\`) — ${l.note}`,
    )
    .join("\n");
  return `### See also

${lines}
`;
}
