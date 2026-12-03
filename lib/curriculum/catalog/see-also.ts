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

  // ——— Cardiovascular System audit (mod-cv + linked pathways) ———
  "y2-cv-acs-path": [
    {
      lessonId: "les-cv-2",
      title: "Ischemic Heart Disease & ACS",
      note: "Cardiovascular seed — ACS foundations",
    },
    {
      lessonId: "les-cat-y3-im-acs-ed",
      title: "ACS Pathway in the ED",
      note: "Internal Medicine — ED pathway companion",
    },
    {
      lessonId: "les-cat-y4-im-acs-icu",
      title: "Complicated ACS ICU Care",
      note: "Advanced clinical — ICU ACS complications",
    },
  ],
  "y2-cv-hf-mechanisms": [
    {
      lessonId: "les-cv-3",
      title: "Heart Failure & Foundational Therapy",
      note: "Cardiovascular seed — HF phenotype + GDMT framing",
    },
    {
      lessonId: "les-cat-y3-im-hf-admit",
      title: "Acute Heart Failure Admission Decisions",
      note: "Internal Medicine — ward admission companion",
    },
  ],
  "y2-cv-shock-micro": [
    {
      lessonId: "les-cv-4",
      title: "Shock Classification by Mechanism",
      note: "Cardiovascular seed — shock phenotype map",
    },
    {
      lessonId: "les-cat-y4-im-shock-types",
      title: "Shock Differentiation at the Bedside",
      note: "Advanced clinical — bedside differentiation",
    },
    {
      lessonId: "les-cat-y4-im-icu-shock",
      title: "ICU Shock Teams & Monitoring",
      note: "Advanced clinical — monitoring concepts",
    },
  ],
  "y2-cv-syncope-phys": [
    {
      lessonId: "les-cat-y3-im-syncope",
      title: "Syncope Risk Stratification",
      note: "Internal Medicine — disposition framing",
    },
  ],
  "y2-cv-venous": [
    {
      lessonId: "les-cat-y3-im-vte-ward",
      title: "VTE Diagnosis & Treatment Principles",
      note: "Internal Medicine — ward VTE companion",
    },
    {
      lessonId: "les-cat-y3-im-pe-workup",
      title: "Pulmonary Embolism Workup",
      note: "Internal Medicine — PE pretest / imaging logic",
    },
  ],
  "y2-cv-pericardium": [
    {
      lessonId: "les-cv-8",
      title: "Cardiac Tamponade Physiology",
      note: "Cardiovascular seed — obstructive filling failure",
    },
    {
      lessonId: "les-cat-y2-cv-pericarditis-path",
      title: "Pericarditis Etiologies & Constraints",
      note: "Same module — pericarditis spectrum",
    },
  ],
  "y2-cv-pericarditis-path": [
    {
      lessonId: "les-cv-8",
      title: "Cardiac Tamponade Physiology",
      note: "Cardiovascular seed — tamponade physiology",
    },
    {
      lessonId: "les-cat-y2-cv-pericardium",
      title: "Pericardial Disease Spectrum",
      note: "Same module — pericardial spectrum",
    },
  ],
  "y2-cv-revascular": [
    {
      lessonId: "les-cat-y2-cv-acs-path",
      title: "ACS Pathophysiology Deep Dive",
      note: "Same module — ACS mechanisms",
    },
    {
      lessonId: "les-cat-y3-im-acs-ed",
      title: "ACS Pathway in the ED",
      note: "Internal Medicine — reperfusion pathway context",
    },
  ],
  "y2-cv-excitation": [
    {
      lessonId: "les-cv-1",
      title: "Cardiac Electrophysiology & Mechanics",
      note: "Cardiovascular seed — EP foundations",
    },
  ],
  "y2-cv-hemodynamics": [
    {
      lessonId: "les-cv-1",
      title: "Cardiac Electrophysiology & Mechanics",
      note: "Cardiovascular seed — mechanics companion",
    },
    {
      lessonId: "les-cat-y2-cv-cardiac-cycle",
      title: "Cardiac Cycle Wiggers Correlation",
      note: "Same module — cycle / pressure-volume companion",
    },
  ],
  "y2-cv-cardiac-cycle": [
    {
      lessonId: "les-cat-y2-cv-hemodynamics",
      title: "CV Hemodynamics — Pressure, Flow, Resistance",
      note: "Same module — pressure/flow/resistance",
    },
    {
      lessonId: "les-cat-y2-cv-valves-path",
      title: "Valvular Stenosis & Regurgitation Physics",
      note: "Same module — valvular timing applications",
    },
  ],
  "y2-cv-ecg-intervals": [
    {
      lessonId: "les-cv-1",
      title: "Cardiac Electrophysiology & Mechanics",
      note: "Cardiovascular seed — EP foundations",
    },
    {
      lessonId: "les-cat-y2-cv-arrhythmia-mech",
      title: "Arrhythmogenesis Mechanisms",
      note: "Same module — arrhythmia mechanisms",
    },
  ],
  "y2-cv-coronary": [
    {
      lessonId: "les-cv-2",
      title: "Ischemic Heart Disease & ACS",
      note: "Cardiovascular seed — ischemia clinical spine",
    },
    {
      lessonId: "les-cat-y2-cv-acs-path",
      title: "ACS Pathophysiology Deep Dive",
      note: "Same module — ACS mechanisms",
    },
  ],
  "y2-cv-valves-path": [
    {
      lessonId: "les-cv-6",
      title: "Valvular Heart Disease Hemodynamics",
      note: "Cardiovascular seed — valvular hemodynamics",
    },
    {
      lessonId: "les-cat-y2-cv-cardiac-cycle",
      title: "Cardiac Cycle Wiggers Correlation",
      note: "Same module — cycle timing companion",
    },
  ],
  "y2-cv-htn-path": [
    {
      lessonId: "les-cat-y2-cv-hemodynamics",
      title: "CV Hemodynamics — Pressure, Flow, Resistance",
      note: "Same module — pressure/resistance framing",
    },
    {
      lessonId: "les-cat-y2-cv-vascular",
      title: "Aortic Aneurysm & Dissection Mechanisms",
      note: "Same module — hypertensive vascular injury context",
    },
  ],
  "y2-cv-congenital-leftouts": [
    {
      lessonId: "les-cat-y2-cv-cardiac-cycle",
      title: "Cardiac Cycle Wiggers Correlation",
      note: "Same module — shunt/timing physiology context",
    },
  ],
  "y2-cv-lipids-ath": [
    {
      lessonId: "les-cv-7",
      title: "Atherosclerosis to Plaque Rupture",
      note: "Cardiovascular seed — plaque natural history",
    },
    {
      lessonId: "les-cat-y2-path-vascular-path",
      title: "Blood Vessel Pathology",
      note: "Same module — vascular pathology companion",
    },
  ],
  "y2-cv-vascular": [
    {
      lessonId: "les-cat-y2-path-vascular-path",
      title: "Blood Vessel Pathology",
      note: "Same module — vessel pathology companion",
    },
    {
      lessonId: "les-cat-y2-cv-htn-path",
      title: "Hypertension Mechanisms",
      note: "Same module — pressure injury context",
    },
  ],
  "y2-cv-pulmonary-htn": [
    {
      lessonId: "les-cat-y2-cv-hemodynamics",
      title: "CV Hemodynamics — Pressure, Flow, Resistance",
      note: "Same module — pressure/flow framing",
    },
    {
      lessonId: "les-cat-y2-cv-syncope-phys",
      title: "Syncope Physiology Deep Dive",
      note: "Same module — exertional syncope danger context",
    },
  ],
  "y2-cv-arrhythmia-mech": [
    {
      lessonId: "les-cv-5",
      title: "Tachyarrhythmia Safety Framework",
      note: "Cardiovascular seed — tachyarrhythmia safety",
    },
    {
      lessonId: "les-cat-y2-cv-ecg-intervals",
      title: "ECG Intervals & Blocks",
      note: "Same module — ECG interval companion",
    },
  ],
  "y2-cv-pregnancy": [
    {
      lessonId: "les-cat-y2-cv-hemodynamics",
      title: "CV Hemodynamics — Pressure, Flow, Resistance",
      note: "Same module — CO / SVR adaptation context",
    },
  ],
  "y2-cv-aging": [
    {
      lessonId: "les-cat-y2-cv-hf-mechanisms",
      title: "Heart Failure Mechanisms — HFrEF, HFmrEF, and HFpEF",
      note: "Same module — age-related HF phenotype context",
    },
  ],
  "y2-cv-sports": [
    {
      lessonId: "les-cat-y2-cv-syncope-phys",
      title: "Syncope Physiology Deep Dive",
      note: "Same module — exertional syncope red flags",
    },
    {
      lessonId: "les-cat-y2-cv-hf-mechanisms",
      title: "Heart Failure Mechanisms — HFrEF, HFmrEF, and HFpEF",
      note: "Same module — physiologic vs pathologic remodeling",
    },
  ],
  "y2-cv-devices": [
    {
      lessonId: "les-cat-y2-cv-arrhythmia-mech",
      title: "Arrhythmogenesis Mechanisms",
      note: "Same module — arrhythmia mechanism companion",
    },
    {
      lessonId: "les-cat-y2-cv-shock-micro",
      title: "Shock Microcirculation & Lactate",
      note: "Same module — support / perfusion context",
    },
  ],
  "y2-cv-endocardium": [
    {
      lessonId: "les-cv-6",
      title: "Valvular Heart Disease Hemodynamics",
      note: "Cardiovascular seed — valvular hemodynamics",
    },
    {
      lessonId: "les-cat-y2-cv-valves-path",
      title: "Valvular Stenosis & Regurgitation Physics",
      note: "Same module — valvular physics companion",
    },
  ],
  "y2-path-heart-path": [
    {
      lessonId: "les-cv-2",
      title: "Ischemic Heart Disease & ACS",
      note: "Cardiovascular — clinical ACS companion",
    },
    {
      lessonId: "les-cat-y2-cv-acs-path",
      title: "ACS Pathophysiology Deep Dive",
      note: "Cardiovascular — ACS mechanism depth",
    },
  ],
  "y2-path-vascular-path": [
    {
      lessonId: "les-cat-y2-cv-lipids-ath",
      title: "Lipoprotein Metabolism & Atherogenesis",
      note: "Cardiovascular — atherogenesis companion",
    },
    {
      lessonId: "les-cat-y2-cv-vascular",
      title: "Aortic Aneurysm & Dissection Mechanisms",
      note: "Cardiovascular — large-vessel mechanisms",
    },
  ],
  "y3-im-acs-ed": [
    {
      lessonId: "les-cv-2",
      title: "Ischemic Heart Disease & ACS",
      note: "Cardiovascular foundations — ACS seed",
    },
    {
      lessonId: "les-cat-y2-cv-acs-path",
      title: "ACS Pathophysiology Deep Dive",
      note: "Cardiovascular — mechanism companion",
    },
  ],
  "y3-im-hf-admit": [
    {
      lessonId: "les-cv-3",
      title: "Heart Failure & Foundational Therapy",
      note: "Cardiovascular foundations — HF seed",
    },
    {
      lessonId: "les-cat-y2-cv-hf-mechanisms",
      title: "Heart Failure Mechanisms — HFrEF, HFmrEF, and HFpEF",
      note: "Cardiovascular — phenotype mechanisms",
    },
  ],
  "y3-im-syncope": [
    {
      lessonId: "les-cat-y2-cv-syncope-phys",
      title: "Syncope Physiology Deep Dive",
      note: "Cardiovascular — syncope physiology",
    },
  ],
  "y3-im-vte-ward": [
    {
      lessonId: "les-cat-y2-cv-venous",
      title: "Venous Thrombosis Pathophysiology",
      note: "Cardiovascular — venous thrombosis mechanisms",
    },
    {
      lessonId: "les-cat-y3-im-pe-workup",
      title: "Pulmonary Embolism Workup",
      note: "Same module — PE workup companion",
    },
  ],
  "y3-im-pe-workup": [
    {
      lessonId: "les-cat-y3-im-vte-ward",
      title: "VTE Diagnosis & Treatment Principles",
      note: "Same module — VTE ward companion",
    },
    {
      lessonId: "les-cat-y2-cv-venous",
      title: "Venous Thrombosis Pathophysiology",
      note: "Cardiovascular — thrombosis mechanisms",
    },
  ],
  "y4-im-acs-icu": [
    {
      lessonId: "les-cat-y3-im-acs-ed",
      title: "ACS Pathway in the ED",
      note: "Internal Medicine — ED ACS pathway",
    },
    {
      lessonId: "les-cat-y2-cv-acs-path",
      title: "ACS Pathophysiology Deep Dive",
      note: "Cardiovascular — ACS mechanisms",
    },
  ],
  "y4-im-icu-shock": [
    {
      lessonId: "les-cv-4",
      title: "Shock Classification by Mechanism",
      note: "Cardiovascular foundations — shock map",
    },
    {
      lessonId: "les-cat-y2-cv-shock-micro",
      title: "Shock Microcirculation & Lactate",
      note: "Cardiovascular — microcirculation companion",
    },
  ],
  "y4-im-shock-types": [
    {
      lessonId: "les-cv-4",
      title: "Shock Classification by Mechanism",
      note: "Cardiovascular foundations — shock map",
    },
    {
      lessonId: "les-cat-y2-cv-shock-micro",
      title: "Shock Microcirculation & Lactate",
      note: "Cardiovascular — microcirculation companion",
    },
  ],
  "y4-im-septic-shock": [
    {
      lessonId: "les-cv-4",
      title: "Shock Classification by Mechanism",
      note: "Cardiovascular foundations — distributive context",
    },
    {
      lessonId: "les-cat-y4-im-icu-shock",
      title: "ICU Shock Teams & Monitoring",
      note: "Same module — ICU monitoring companion",
    },
  ],
};

/** Seed lessons that continue into sister catalog chapters. */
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
  "les-cv-1": [
    {
      lessonId: "les-cat-y2-cv-excitation",
      title: "Cardiac Electrophysiology Gradients — Pacemaker Currents & Antiarrhythmic Map",
      note: "Same module — advanced EP companion",
    },
    {
      lessonId: "les-cat-y2-cv-cardiac-cycle",
      title: "Cardiac Cycle Wiggers Correlation",
      note: "Same module — Wiggers / cycle companion",
    },
  ],
  "les-cv-2": [
    {
      lessonId: "les-cat-y2-cv-acs-path",
      title: "ACS Pathophysiology Deep Dive",
      note: "Same module — ACS mechanism depth",
    },
    {
      lessonId: "les-cat-y3-im-acs-ed",
      title: "ACS Pathway in the ED",
      note: "Internal Medicine — ED pathway",
    },
  ],
  "les-cv-3": [
    {
      lessonId: "les-cat-y2-cv-hf-mechanisms",
      title: "Heart Failure Mechanisms — HFrEF, HFmrEF, and HFpEF",
      note: "Same module — phenotype mechanisms",
    },
    {
      lessonId: "les-cat-y3-im-hf-admit",
      title: "Acute Heart Failure Admission Decisions",
      note: "Internal Medicine — admission companion",
    },
  ],
  "les-cv-4": [
    {
      lessonId: "les-cat-y2-cv-shock-micro",
      title: "Shock Microcirculation & Lactate",
      note: "Same module — microcirculation companion",
    },
    {
      lessonId: "les-cat-y4-im-shock-types",
      title: "Shock Differentiation at the Bedside",
      note: "Advanced clinical — bedside differentiation",
    },
  ],
  "les-cv-8": [
    {
      lessonId: "les-cat-y2-cv-pericardium",
      title: "Pericardial Disease Spectrum",
      note: "Same module — pericardial spectrum",
    },
    {
      lessonId: "les-cat-y2-cv-shock-micro",
      title: "Shock Microcirculation & Lactate",
      note: "Same module — obstructive shock context",
    },
  ],
  "les-cv-5": [
    {
      lessonId: "les-cat-y2-cv-arrhythmia-mech",
      title: "Arrhythmogenesis Mechanisms",
      note: "Same module — arrhythmia mechanisms",
    },
    {
      lessonId: "les-cat-y2-cv-ecg-intervals",
      title: "ECG Intervals & Blocks",
      note: "Same module — ECG interval companion",
    },
  ],
  "les-cv-6": [
    {
      lessonId: "les-cat-y2-cv-valves-path",
      title: "Valvular Stenosis & Regurgitation Physics",
      note: "Same module — valvular physics",
    },
    {
      lessonId: "les-cat-y2-cv-cardiac-cycle",
      title: "Cardiac Cycle Wiggers Correlation",
      note: "Same module — cycle timing companion",
    },
  ],
  "les-cv-7": [
    {
      lessonId: "les-cat-y2-cv-lipids-ath",
      title: "Lipoprotein Metabolism & Atherogenesis",
      note: "Same module — atherogenesis companion",
    },
    {
      lessonId: "les-cat-y2-cv-acs-path",
      title: "ACS Pathophysiology Deep Dive",
      note: "Same module — plaque rupture → ACS",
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
