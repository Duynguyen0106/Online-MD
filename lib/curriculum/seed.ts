import type {
  Choice,
  ClinicalCase,
  Flashcard,
  Objective,
  Program,
  QbankQuestion,
  QuizQuestion,
} from "@/lib/types/domain";

/** Stable IDs for curriculum graph */
export const IDS = {
  program: "prog-md-online",
  phase1: "phase-foundations",
  phase2: "phase-clerkships",
  // Phase 1 modules
  modCell: "mod-cell-mol",
  modCvb: "mod-cv",
  modPulm: "mod-pulm",
  modRenal: "mod-renal",
  modGi: "mod-gi",
  modEndo: "mod-endo",
  modHeme: "mod-heme",
  modNeuro: "mod-neuro",
  modMsk: "mod-msk",
  modId: "mod-id",
  // Phase 2 clerkships
  modIm: "mod-im",
  modSurg: "mod-surg",
  modPeds: "mod-peds",
  modObgyn: "mod-obgyn",
  modPsych: "mod-psych",
  modFm: "mod-fm",
} as const;

function q(
  id: string,
  stem: string,
  choices: [string, string, string, string],
  correctIndex: 0 | 1 | 2 | 3,
  explanation: string,
  extras: Partial<QuizQuestion> = {},
): QuizQuestion {
  const choiceObjs: Choice[] = choices.map((text, i) => ({
    id: `${id}-c${i}`,
    text,
  }));
  return {
    id,
    stem,
    choices: choiceObjs,
    correctChoiceId: choiceObjs[correctIndex].id,
    explanation,
    sequence: extras.sequence ?? 1,
    ...extras,
  };
}

/**
 * Curriculum structure mirrors common US MD patterns
 * (organ-system preclinical blocks + core clerkships).
 * Content is original educational writing aligned to public USMLE Content
 * Outline domains — not copied from any school LMS, First Aid, UWorld, or
 * other copyrighted banks.
 */
export const quizQuestions: QuizQuestion[] = [
  q(
    "qq-cell-1",
    "A missense mutation replaces a charged residue with a hydrophobic residue in a transmembrane helix. Which immediate biophysical consequence is most likely?",
    [
      "Impaired protein folding or membrane insertion",
      "Increased transcription of the mutant allele only",
      "Complete loss of DNA replication fidelity",
      "Selective destruction of mitochondrial DNA",
    ],
    0,
    "Changing polarity within a transmembrane domain commonly destabilizes folding or insertion into the lipid bilayer, altering trafficking or function.",
    { lessonId: "les-cell-1", sequence: 1, objectiveId: "obj-cell-1" },
  ),
  q(
    "qq-cell-2",
    "Which process best explains how a G-protein–coupled receptor amplifies an extracellular signal inside the cell?",
    [
      "One ligand-bound receptor activates many G-protein cycles and downstream enzymes",
      "The ligand directly phosphorylates DNA polymerase",
      "The receptor covalently binds ATP to create a new gene",
      "Endocytosis permanently destroys all second messengers",
    ],
    0,
    "Signal amplification occurs because activated receptors catalyze multiple G-protein turnovers and effectors generate many second-messenger molecules.",
    { lessonId: "les-cell-1", sequence: 2, objectiveId: "obj-cell-2" },
  ),
  q(
    "qq-cell-3",
    "In apoptosis, cytochrome c release from mitochondria primarily activates which cascade?",
    [
      "Caspase-9 apoptosome pathway",
      "Classic complement C5–C9 MAC only",
      "JAK-STAT transcription without proteases",
      "Necroptosis via MLKL pores exclusively",
    ],
    0,
    "Cytochrome c with Apaf-1 and procaspase-9 forms the apoptosome, activating effector caspases.",
    { lessonId: "les-cell-2", sequence: 1, objectiveId: "obj-cell-3" },
  ),
  q(
    "qq-cv-1",
    "During phase 0 of the ventricular myocyte action potential, the dominant ion movement is:",
    [
      "Rapid Na+ influx through voltage-gated sodium channels",
      "Ca2+ efflux through the sodium–calcium exchanger only",
      "K+ influx through inward rectifier channels",
      "Cl− influx through CFTR",
    ],
    0,
    "Phase 0 depolarization in ventricular myocytes is driven by fast voltage-gated Na+ current (INa).",
    { lessonId: "les-cv-1", sequence: 1, objectiveId: "obj-cv-1" },
  ),
  q(
    "qq-cv-2",
    "A patient with ST-elevation in leads II, III, and aVF most likely has occlusion in which artery territory?",
    [
      "Inferior wall — typically right coronary artery (or dominant circumflex)",
      "Anterior wall — left anterior descending only",
      "High lateral wall — diagonal branches only",
      "Posterior wall — always left main stem",
    ],
    0,
    "II, III, aVF view the inferior wall, usually supplied by the RCA (or LCx in left-dominant systems).",
    { lessonId: "les-cv-2", sequence: 1, objectiveId: "obj-cv-3" },
  ),
  q(
    "qq-cv-3",
    "ACE inhibitors reduce afterload and remodeling partly by decreasing levels of:",
    [
      "Angiotensin II and aldosterone",
      "Bradykinin only, with no effect on angiotensin",
      "Atrial natriuretic peptide exclusively",
      "Thyroid hormone binding globulin",
    ],
    0,
    "ACE inhibition lowers angiotensin II (and downstream aldosterone) and also increases bradykinin; the angiotensin/aldosterone axis is central to remodeling.",
    { lessonId: "les-cv-3", sequence: 1, objectiveId: "obj-cv-4" },
  ),
  q(
    "qq-pulm-1",
    "In West zone 3 of the upright lung, blood flow is greatest primarily because:",
    [
      "Arterial and venous pressures both exceed alveolar pressure",
      "Alveolar pressure always exceeds arterial pressure",
      "There is no capillary recruitment possible",
      "Pulmonary vascular resistance is infinite",
    ],
    0,
    "Zone 3 has continuous perfusion because Pa > Pv > PA, maximizing capillary recruitment and flow.",
    { lessonId: "les-pulm-1", sequence: 1, objectiveId: "obj-pulm-1" },
  ),
  q(
    "qq-pulm-2",
    "An acute asthma exacerbation classically shows which spirometric pattern?",
    [
      "Obstructive: ↓FEV1, ↓FEV1/FVC, concavity of expiratory loop",
      "Restrictive: ↑FEV1/FVC with proportionally reduced volumes only",
      "Normal spirometry with isolated DLCO rise",
      "Fixed extrathoracic obstruction only",
    ],
    0,
    "Asthma is an obstructive disease; FEV1 falls more than FVC, reducing the ratio, with scooped expiratory flow-volume loop.",
    { lessonId: "les-pulm-2", sequence: 1, objectiveId: "obj-pulm-2" },
  ),
  q(
    "qq-renal-1",
    "The primary driving force for glomerular filtration is:",
    [
      "Glomerular capillary hydrostatic pressure",
      "Bowman space oncotic pressure alone",
      "Ureteral peristalsis",
      "Medullary interstitial urea only",
    ],
    0,
    "Net filtration pressure is dominated by glomerular hydrostatic pressure opposing Bowman hydrostatic and capillary oncotic pressures.",
    { lessonId: "les-renal-1", sequence: 1, objectiveId: "obj-renal-1" },
  ),
  q(
    "qq-renal-2",
    "Loop diuretics inhibit which transporter in the thick ascending limb?",
    [
      "NKCC2 (Na-K-2Cl cotransporter)",
      "ENaC only",
      "NHE3 exclusively in collecting duct",
      "Na/Ca exchanger in proximal tubule",
    ],
    0,
    "Furosemide-class agents block NKCC2 in the thick ascending limb, impairing the concentrating mechanism.",
    { lessonId: "les-renal-2", sequence: 1, objectiveId: "obj-renal-2" },
  ),
  q(
    "qq-gi-1",
    "Portal hypertension with esophageal varices reflects increased pressure in the:",
    [
      "Portal venous system with portosystemic collateral flow",
      "Hepatic artery only",
      "Thoracic duct exclusively",
      "Inferior vena cava valvular system",
    ],
    0,
    "Portal hypertension drives flow through portosystemic anastomoses (e.g., left gastric → esophageal veins).",
    { lessonId: "les-gi-2", sequence: 1, objectiveId: "obj-gi-2" },
  ),
  q(
    "qq-endo-1",
    "In primary hypothyroidism, expected laboratory pattern is:",
    [
      "High TSH, low free T4",
      "Low TSH, high free T4",
      "High TSH, high free T4",
      "Low TSH, low free T4 with high free T3 only",
    ],
    0,
    "Primary thyroid failure lowers free T4; loss of negative feedback raises TSH.",
    { lessonId: "les-endo-1", sequence: 1, objectiveId: "obj-endo-1" },
  ),
  q(
    "qq-heme-1",
    "Iron-deficiency anemia typically shows which red-cell indices?",
    [
      "Microcytic, hypochromic anemia with low ferritin",
      "Macrocytic anemia with high B12",
      "Normocytic anemia with high haptoglobin consumption only",
      "Spherocytes with positive osmotic fragility as the first finding",
    ],
    0,
    "Iron deficiency impairs hemoglobin synthesis → small, pale RBCs; ferritin is low (unless inflammation confounds).",
    { lessonId: "les-heme-1", sequence: 1, objectiveId: "obj-heme-1" },
  ),
  q(
    "qq-neuro-1",
    "A lesion of the left primary motor cortex face area most likely causes:",
    [
      "Right lower facial weakness with forehead relatively spared (UMN pattern)",
      "Complete left facial paralysis including forehead (LMN)",
      "Bilateral ptosis only",
      "Isolated tongue fasciculations without limb findings",
    ],
    0,
    "Corticobulbar UMN lesions to the face preferentially affect the contralateral lower face; forehead has bilateral UMN innervation.",
    { lessonId: "les-neuro-2", sequence: 1, objectiveId: "obj-neuro-2" },
  ),
  q(
    "qq-id-1",
    "Gram-positive cocci in clusters that are catalase-positive and coagulase-positive are most consistent with:",
    [
      "Staphylococcus aureus",
      "Streptococcus pyogenes",
      "Enterococcus faecalis",
      "Streptococcus pneumoniae",
    ],
    0,
    "S. aureus: GPCs in clusters, catalase+, coagulase+.",
    { lessonId: "les-id-1", sequence: 1, objectiveId: "obj-id-1" },
  ),
  // Module exam questions (CV example + shared pattern)
  q(
    "eq-cv-1",
    "Frank–Starling mechanism primarily describes the relationship between:",
    [
      "Preload (sarcomere stretch) and stroke volume",
      "Afterload and coronary perfusion pressure only",
      "Heart rate and PR interval exclusively",
      "Blood viscosity and Reynolds number only",
    ],
    0,
    "Increased venous return stretches myocytes and, within limits, increases stroke volume.",
    { moduleExamId: "exam-cv", sequence: 1, objectiveId: "obj-cv-2" },
  ),
  q(
    "eq-cv-2",
    "Unstable angina differs from NSTEMI primarily by:",
    [
      "Absence of biomarker evidence of myocyte necrosis",
      "Presence of Q waves in all cases",
      "Requirement for thrombolysis as first-line in all patients",
      "Normal ECG by definition",
    ],
    0,
    "Unstable angina is ischemia without troponin elevation; NSTEMI has necrosis biomarkers.",
    { moduleExamId: "exam-cv", sequence: 2, objectiveId: "obj-cv-3" },
  ),
  q(
    "eq-cv-3",
    "Beta-blockers in chronic HFrEF are beneficial mainly because they:",
    [
      "Reduce deleterious chronic sympathetic activation and improve remodeling",
      "Acutely increase contractility like digoxin in all patients",
      "Block ACE in the pulmonary endothelium",
      "Dissolve coronary thrombi",
    ],
    0,
    "Evidence-based beta-blockers blunt harmful catecholamine signaling and reverse remodeling over time.",
    { moduleExamId: "exam-cv", sequence: 3, objectiveId: "obj-cv-4" },
  ),
  q(
    "eq-cell-1",
    "Ubiquitin–proteasome mediated degradation primarily targets:",
    [
      "Polyubiquitinated proteins for proteolysis",
      "Intact genomic DNA strands",
      "Stored glycogen granules only",
      "Ribosomal RNA exclusively in the nucleolus",
    ],
    0,
    "Polyubiquitin chains mark proteins for proteasomal degradation.",
    { moduleExamId: "exam-cell", sequence: 1, objectiveId: "obj-cell-2" },
  ),
  q(
    "eq-cell-2",
    "p53 activation after DNA damage most directly promotes:",
    [
      "Cell-cycle arrest and/or apoptosis via transcriptional targets",
      "Unregulated VEGF secretion only",
      "Immediate antibody class switching",
      "Ribosome biogenesis acceleration alone",
    ],
    0,
    "p53 induces CDK inhibitors (e.g., p21) and pro-apoptotic genes depending on context.",
    { moduleExamId: "exam-cell", sequence: 2, objectiveId: "obj-cell-3" },
  ),
  // Clerkship-style formative
  q(
    "qq-im-1",
    "Initial outpatient therapy for a hemodynamically stable adult with CAP and no comorbidities often includes:",
    [
      "Amoxicillin or doxycycline (per local resistance patterns/guidelines)",
      "IV vancomycin plus cefepime for all outpatients",
      "Oseltamivir alone without antibacterial coverage",
      "Therapeutic hypothermia",
    ],
    0,
    "Guideline-directed outpatient CAP regimens typically cover typical/atypical pathogens with agents such as amoxicillin or doxycycline when appropriate.",
    { lessonId: "les-im-1", sequence: 1, objectiveId: "obj-im-1" },
  ),
  q(
    "qq-surg-1",
    "The earliest physiologic response to acute hypovolemic hemorrhage includes:",
    [
      "Sympathetic activation with tachycardia and vasoconstriction",
      "Immediate ANP-mediated massive diuresis",
      "Primary respiratory alkalosis from renal compensation first",
      "Cessation of catecholamine release",
    ],
    0,
    "Baroreceptor-mediated sympathetic surge raises HR and SVR to defend blood pressure.",
    { lessonId: "les-surg-1", sequence: 1, objectiveId: "obj-surg-1" },
  ),
];

export const objectives: Objective[] = [
  {
    id: "obj-cell-1",
    code: "OBJ-P1-CELL-001",
    statement:
      "Explain how DNA mutations alter protein structure and cellular phenotype.",
    usmleStep: "step1",
    organSystem: "General Principles",
    physicianTask: "Medical Knowledge / Scientific Concepts",
    contentCategory: "Biochemistry & Genetics",
    moduleId: IDS.modCell,
    lessonIds: ["les-cell-1"],
  },
  {
    id: "obj-cell-2",
    code: "OBJ-P1-CELL-002",
    statement:
      "Map major signal-transduction pathways from receptor to cellular response.",
    usmleStep: "step1",
    organSystem: "General Principles",
    physicianTask: "Medical Knowledge / Scientific Concepts",
    contentCategory: "Cell Biology",
    moduleId: IDS.modCell,
    lessonIds: ["les-cell-1"],
  },
  {
    id: "obj-cell-3",
    code: "OBJ-P1-CELL-003",
    statement:
      "Differentiate necrosis, apoptosis, and autophagy in tissue injury.",
    usmleStep: "step1",
    organSystem: "General Principles",
    physicianTask: "Medical Knowledge / Scientific Concepts",
    contentCategory: "Pathology",
    moduleId: IDS.modCell,
    lessonIds: ["les-cell-2"],
  },
  {
    id: "obj-cv-1",
    code: "OBJ-P1-CV-001",
    statement:
      "Describe cardiac ion channels and phases of the myocyte action potential.",
    usmleStep: "step1",
    organSystem: "Cardiovascular",
    physicianTask: "Medical Knowledge / Scientific Concepts",
    contentCategory: "Physiology",
    moduleId: IDS.modCvb,
    lessonIds: ["les-cv-1"],
  },
  {
    id: "obj-cv-2",
    code: "OBJ-P1-CV-002",
    statement:
      "Apply Frank–Starling and pressure–volume concepts to heart failure phenotypes.",
    usmleStep: "step1",
    organSystem: "Cardiovascular",
    physicianTask: "Medical Knowledge / Scientific Concepts",
    contentCategory: "Physiology",
    moduleId: IDS.modCvb,
    lessonIds: ["les-cv-1", "les-cv-3"],
  },
  {
    id: "obj-cv-3",
    code: "OBJ-P1-CV-003",
    statement:
      "Localize coronary territories and classify acute coronary syndromes.",
    usmleStep: "step1",
    organSystem: "Cardiovascular",
    physicianTask: "Diagnosis",
    contentCategory: "Pathophysiology",
    moduleId: IDS.modCvb,
    lessonIds: ["les-cv-2"],
  },
  {
    id: "obj-cv-4",
    code: "OBJ-P1-CV-004",
    statement:
      "Select foundational pharmacologic strategies for HFrEF and ischemic heart disease.",
    usmleStep: "step1",
    organSystem: "Cardiovascular",
    physicianTask: "Management",
    contentCategory: "Pharmacology",
    moduleId: IDS.modCvb,
    lessonIds: ["les-cv-3"],
  },
  {
    id: "obj-pulm-1",
    code: "OBJ-P1-PULM-001",
    statement: "Interpret V/Q relationships and West zones of pulmonary blood flow.",
    usmleStep: "step1",
    organSystem: "Respiratory",
    physicianTask: "Medical Knowledge / Scientific Concepts",
    contentCategory: "Physiology",
    moduleId: IDS.modPulm,
    lessonIds: ["les-pulm-1"],
  },
  {
    id: "obj-pulm-2",
    code: "OBJ-P1-PULM-002",
    statement: "Distinguish obstructive vs restrictive spirometry patterns.",
    usmleStep: "step1",
    organSystem: "Respiratory",
    physicianTask: "Diagnosis",
    contentCategory: "Pathophysiology",
    moduleId: IDS.modPulm,
    lessonIds: ["les-pulm-2"],
  },
  {
    id: "obj-renal-1",
    code: "OBJ-P1-REN-001",
    statement: "Quantify forces governing glomerular filtration rate.",
    usmleStep: "step1",
    organSystem: "Renal / Urinary",
    physicianTask: "Medical Knowledge / Scientific Concepts",
    contentCategory: "Physiology",
    moduleId: IDS.modRenal,
    lessonIds: ["les-renal-1"],
  },
  {
    id: "obj-renal-2",
    code: "OBJ-P1-REN-002",
    statement: "Locate nephron transporter targets of major diuretic classes.",
    usmleStep: "step1",
    organSystem: "Renal / Urinary",
    physicianTask: "Management",
    contentCategory: "Pharmacology",
    moduleId: IDS.modRenal,
    lessonIds: ["les-renal-2"],
  },
  {
    id: "obj-gi-2",
    code: "OBJ-P1-GI-002",
    statement: "Explain portal hypertension and clinically important collaterals.",
    usmleStep: "step1",
    organSystem: "Gastrointestinal",
    physicianTask: "Medical Knowledge / Scientific Concepts",
    contentCategory: "Pathophysiology",
    moduleId: IDS.modGi,
    lessonIds: ["les-gi-2"],
  },
  {
    id: "obj-endo-1",
    code: "OBJ-P1-ENDO-001",
    statement: "Interpret TSH/free T4 patterns in primary vs central thyroid disease.",
    usmleStep: "step1",
    organSystem: "Endocrine",
    physicianTask: "Diagnosis",
    contentCategory: "Pathophysiology",
    moduleId: IDS.modEndo,
    lessonIds: ["les-endo-1"],
  },
  {
    id: "obj-heme-1",
    code: "OBJ-P1-HEME-001",
    statement: "Classify anemias using kinetics and red-cell indices.",
    usmleStep: "step1",
    organSystem: "Hematopoietic / Lymphoreticular",
    physicianTask: "Diagnosis",
    contentCategory: "Pathophysiology",
    moduleId: IDS.modHeme,
    lessonIds: ["les-heme-1"],
  },
  {
    id: "obj-neuro-2",
    code: "OBJ-P1-NEURO-002",
    statement: "Localize upper vs lower motor neuron facial weakness.",
    usmleStep: "step1",
    organSystem: "Nervous System",
    physicianTask: "Diagnosis",
    contentCategory: "Neuroscience",
    moduleId: IDS.modNeuro,
    lessonIds: ["les-neuro-2"],
  },
  {
    id: "obj-id-1",
    code: "OBJ-P1-ID-001",
    statement: "Use Gram stain morphology and basic biochemical tests to identify common pathogens.",
    usmleStep: "step1",
    organSystem: "Multisystem",
    physicianTask: "Medical Knowledge / Scientific Concepts",
    contentCategory: "Microbiology",
    moduleId: IDS.modId,
    lessonIds: ["les-id-1"],
  },
  {
    id: "obj-im-1",
    code: "OBJ-P2-IM-001",
    statement: "Initiate evidence-aligned empiric therapy for community-acquired pneumonia.",
    usmleStep: "step2ck",
    organSystem: "Respiratory",
    physicianTask: "Management",
    contentCategory: "Internal Medicine",
    moduleId: IDS.modIm,
    lessonIds: ["les-im-1"],
  },
    {
    id: "obj-surg-1",
    code: "OBJ-P2-SURG-001",
    statement: "Recognize compensatory responses to hypovolemic shock and prioritize resuscitation.",
    usmleStep: "step2ck",
    organSystem: "Multisystem",
    physicianTask: "Management",
    contentCategory: "Surgery",
    moduleId: IDS.modSurg,
    lessonIds: ["les-surg-1"],
  },
  {
    id: "obj-msk-1",
    code: "OBJ-P1-MSK-001",
    statement:
      "Differentiate inflammatory from mechanical joint pain using stiffness pattern, systemic features, and urgency of monoarthritis.",
    usmleStep: "step1",
    organSystem: "Musculoskeletal",
    physicianTask: "Diagnosis",
    contentCategory: "Rheumatology",
    moduleId: IDS.modMsk,
    lessonIds: ["les-msk-1"],
  },
  {
    id: "obj-msk-1b",
    code: "OBJ-P1-MSK-001B",
    statement:
      "Recognize why acute monoarthritis requires exclusion of septic arthritis before attributing symptoms to crystal or mechanical disease.",
    usmleStep: "step1",
    organSystem: "Musculoskeletal",
    physicianTask: "Diagnosis",
    contentCategory: "Rheumatology",
    moduleId: IDS.modMsk,
    lessonIds: ["les-msk-1"],
  },
  {
    id: "obj-peds-1",
    code: "OBJ-P2-PEDS-001",
    statement:
      "Risk-stratify fever in young infants using age, appearance, immunization status, and need for escalation rather than a single memorized protocol.",
    usmleStep: "step2ck",
    organSystem: "Pediatric",
    physicianTask: "Diagnosis",
    contentCategory: "Pediatrics",
    moduleId: IDS.modPeds,
    lessonIds: ["les-peds-1"],
  },
  {
    id: "obj-peds-1b",
    code: "OBJ-P2-PEDS-001B",
    statement:
      "Explain why neonates and young infants warrant a lower threshold for serious bacterial infection evaluation than older children.",
    usmleStep: "step2ck",
    organSystem: "Pediatric",
    physicianTask: "Medical Knowledge / Scientific Concepts",
    contentCategory: "Pediatrics",
    moduleId: IDS.modPeds,
    lessonIds: ["les-peds-1"],
  },
  {
    id: "obj-obgyn-1",
    code: "OBJ-P2-OB-001",
    statement:
      "Outline prenatal dating, routine gestational-age–specific screens, and red-flag symptoms that require escalation.",
    usmleStep: "step2ck",
    organSystem: "Reproductive",
    physicianTask: "Patient Care",
    contentCategory: "Obstetrics & Gynecology",
    moduleId: IDS.modObgyn,
    lessonIds: ["les-obgyn-1"],
  },
  {
    id: "obj-obgyn-1b",
    code: "OBJ-P2-OB-001B",
    statement:
      "Recognize warning symptoms in pregnancy (bleeding, severe headache/visual change, decreased fetal movement, preterm contractions, fever) that change urgency.",
    usmleStep: "step2ck",
    organSystem: "Reproductive",
    physicianTask: "Diagnosis",
    contentCategory: "Obstetrics & Gynecology",
    moduleId: IDS.modObgyn,
    lessonIds: ["les-obgyn-1"],
  },
  {
    id: "obj-psych-1",
    code: "OBJ-P2-PSY-001",
    statement:
      "Perform a structured suicide-risk assessment covering ideation, plan, intent, means, and protective factors.",
    usmleStep: "step2ck",
    organSystem: "Behavioral Health",
    physicianTask: "Patient Care",
    contentCategory: "Psychiatry",
    moduleId: IDS.modPsych,
    lessonIds: ["les-psych-1"],
  },
  {
    id: "obj-psych-1b",
    code: "OBJ-P2-PSY-001B",
    statement:
      "Describe syndromic features of major depressive disorder that indicate functional impairment beyond isolated low mood.",
    usmleStep: "step2ck",
    organSystem: "Behavioral Health",
    physicianTask: "Diagnosis",
    contentCategory: "Psychiatry",
    moduleId: IDS.modPsych,
    lessonIds: ["les-psych-1"],
  },
  {
    id: "obj-fm-1",
    code: "OBJ-P2-FM-001",
    statement:
      "Apply screening principles (prevalence, test performance, net benefit, shared decision-making) to preventive care counseling.",
    usmleStep: "step2ck",
    organSystem: "Multisystem",
    physicianTask: "Patient Care",
    contentCategory: "Family Medicine",
    moduleId: IDS.modFm,
    lessonIds: ["les-fm-1"],
  },
  {
    id: "obj-fm-1b",
    code: "OBJ-P2-FM-001B",
    statement:
      "Approach undifferentiated primary-care symptoms by excluding red flags before probabilistic workup.",
    usmleStep: "step2ck",
    organSystem: "Multisystem",
    physicianTask: "Diagnosis",
    contentCategory: "Family Medicine",
    moduleId: IDS.modFm,
    lessonIds: ["les-fm-1"],
  },
  {
    id: "obj-cv-3b",
    code: "OBJ-P1-CV-003B",
    statement:
      "Differentiate STEMI, NSTEMI, and unstable angina using ECG and troponin concepts without inventing numeric cutoffs.",
    usmleStep: "step1",
    organSystem: "Cardiovascular",
    physicianTask: "Diagnosis",
    contentCategory: "Pathophysiology",
    moduleId: IDS.modCvb,
    lessonIds: ["les-cv-2"],
  },
  {
    id: "obj-cv-4b",
    code: "OBJ-P1-CV-004B",
    statement:
      "Differentiate HFrEF, HFmrEF, and HFpEF as ejection-fraction phenotypes and name the major disease-modifying drug classes used in HFrEF teaching frameworks.",
    usmleStep: "step1",
    organSystem: "Cardiovascular",
    physicianTask: "Management",
    contentCategory: "Pharmacology",
    moduleId: IDS.modCvb,
    lessonIds: ["les-cv-3"],
  },
  {
    id: "obj-pulm-1b",
    code: "OBJ-P1-PULM-001B",
    statement:
      "Separate the five causes of hypoxemia using the A-a gradient and the response to inspired oxygen.",
    usmleStep: "step1",
    organSystem: "Respiratory",
    physicianTask: "Diagnosis",
    contentCategory: "Physiology",
    moduleId: IDS.modPulm,
    lessonIds: ["les-pulm-1"],
  },
  {
    id: "obj-pulm-1c",
    code: "OBJ-P1-PULM-001C",
    statement:
      "Predict whether postoperative hypoxemia that improves with oxygen is low V/Q rather than true shunt.",
    usmleStep: "step1",
    organSystem: "Respiratory",
    physicianTask: "Diagnosis",
    contentCategory: "Physiology",
    moduleId: IDS.modPulm,
    lessonIds: ["les-pulm-1"],
  },
  {
    id: "obj-pulm-2b",
    code: "OBJ-P1-PULM-002B",
    statement:
      "Explain why a low FVC with a preserved FEV1/FVC ratio still needs lung volumes before restriction is confirmed.",
    usmleStep: "step1",
    organSystem: "Respiratory",
    physicianTask: "Diagnosis",
    contentCategory: "Pathophysiology",
    moduleId: IDS.modPulm,
    lessonIds: ["les-pulm-2"],
  },
  {
    id: "obj-pulm-2c",
    code: "OBJ-P1-PULM-002C",
    statement:
      "Use DLCO to separate emphysema and interstitial disease from extrapulmonary restriction.",
    usmleStep: "step1",
    organSystem: "Respiratory",
    physicianTask: "Diagnosis",
    contentCategory: "Pathophysiology",
    moduleId: IDS.modPulm,
    lessonIds: ["les-pulm-2"],
  },
];

function reading(
  id: string,
  conceptId: string,
  title: string,
  sequence: number,
  bodyMd: string,
) {
  return {
    id,
    conceptId,
    blockType: "reading" as const,
    title,
    sequence,
    bodyMd,
  };
}

function video(
  id: string,
  conceptId: string,
  title: string,
  sequence: number,
  mediaUrl: string,
) {
  return {
    id,
    conceptId,
    blockType: "video" as const,
    title,
    sequence,
    mediaUrl,
    mediaProvider: "youtube" as const,
    durationSeconds: 600,
  };
}

function vignette(
  id: string,
  conceptId: string,
  title: string,
  sequence: number,
  bodyMd: string,
) {
  return {
    id,
    conceptId,
    blockType: "clinical_vignette" as const,
    title,
    sequence,
    bodyMd,
  };
}

function diagram(
  id: string,
  conceptId: string,
  title: string,
  sequence: number,
  bodyMd: string,
) {
  return {
    id,
    conceptId,
    blockType: "diagram" as const,
    title,
    sequence,
    bodyMd,
  };
}

export const program: Program = {
  id: IDS.program,
  name: "Online MD — Integrated Curriculum",
  slug: "online-md",
  description:
    "A structured medical curriculum from basic science to organ systems and the core clinical rotations.",
  phases: [
    {
      id: IDS.phase1,
      programId: IDS.program,
      name: "Phase 1 — Foundations (Organ Systems)",
      slug: "foundations",
      sequence: 1,
      phaseKind: "foundations",
      usmleFocus: "step1",
      description:
        "Build your preclinical foundation through the core sciences and organ systems.",
      modules: [
        {
          id: IDS.modCell,
          phaseId: IDS.phase1,
          title: "Cells, Molecules & Mechanisms of Disease",
          slug: "cell-molecular",
          sequence: 1,
          description:
            "Learn the cellular and molecular processes that underlie disease.",
          isCoreClerkship: false,
          status: "published",
          examPassThreshold: 0.7,
          exam: {
            id: "exam-cell",
            moduleId: IDS.modCell,
            title: "Cell & Molecular Mechanisms Exam",
            passThreshold: 0.7,
            questionIds: ["eq-cell-1", "eq-cell-2"],
          },
          lessons: [
            {
              id: "les-cell-1",
              moduleId: IDS.modCell,
              title: "From Gene to Protein to Phenotype",
              slug: "gene-to-phenotype",
              sequence: 1,
              estimatedMinutes: 45,
              status: "published",
              quizPassThreshold: 0.8,
              quizQuestionIds: ["qq-cell-1", "qq-cell-2"],
              concepts: [
                {
                  id: "con-cell-1a",
                  lessonId: "les-cell-1",
                  title: "Mutation classes and protein consequences",
                  sequence: 1,
                  summary:
                    "Silent, missense, nonsense, frameshift, and splice mutations change proteins differently; location (catalytic site, transmembrane domain, trafficking motif) predicts phenotype.",
                  blocks: [
                    reading(
                      "blk-cell-1a-r",
                      "con-cell-1a",
                      "Core reading: mutation → structure → function",
                      1,
                      `The clinical finding follows the molecule and the step that failed.

A silent change alters a codon but keeps the same amino acid. It can still change splicing or expression, so “silent” does not always mean harmless. A missense change substitutes one amino acid. Severity depends on the chemical change and on where that residue sits: a catalytic site, a transmembrane helix, or a trafficking motif. A nonsense change creates a stop codon, and a frameshift changes every later codon. Either often triggers nonsense-mediated decay, or it leaves a truncated protein. A splice-site change can skip an exon or retain an intron, so the protein is the wrong length even when the coding exons look intact.

Cystic fibrosis is a trafficking failure of CFTR. Sickle cell disease is polymerization of hemoglobin S after a missense change. Osteogenesis imperfecta is often a collagen glycine substitution that weakens the triple helix. Each disease names a failed step, not only a gene.

After translation, chaperones help a new protein fold. A protein that remains misfolded is tagged with polyubiquitin and degraded by the proteasome. When clearance fails, the abnormal protein accumulates and injures the cell.`,
                    ),
                    video(
                      "blk-cell-1a-v",
                      "con-cell-1a",
                      "Recommended video: gene expression overview (public)",
                      2,
                      "https://www.youtube.com/watch?v=gG7uCskUOrA",
                    ),
                    diagram(
                      "blk-cell-1a-d",
                      "con-cell-1a",
                      "Diagram notes: central dogma checkpoints",
                      3,
                      `\`\`\`
DNA --(transcription)--> RNA --(splicing/export)--> mRNA --(translation)--> polypeptide --(folding/PTM)--> functional protein
         ^ mutations can hit any arrow
\`\`\`

NMD removes transcripts with a premature stop. Chaperones fold the new chain. Misfolded proteins are tagged and degraded by the proteasome.`,
                    ),
                  ],
                },
                {
                  id: "con-cell-1b",
                  lessonId: "les-cell-1",
                  title: "Receptors and signal amplification",
                  sequence: 2,
                  summary:
                    "A mutation in a receptor, G protein, or kinase can silence a signaling pathway or leave it constitutively active.",
                  blocks: [
                    reading(
                      "blk-cell-1b-r",
                      "con-cell-1b",
                      "Signal transduction essentials",
                      1,
                      `## Apply the signaling lesson to a mutant protein

The preceding signaling lesson named the three receptor classes and the steps that amplify and terminate a signal. This lesson asks what a mutation does to that machinery.

A change in a receptor, a G protein, or a downstream kinase can leave the pathway silent or constitutively active. Amplification still matters: one ligand-bound GPCR can activate many G proteins, and each effector can generate many second messengers. A mutation that blocks termination, or that locks a kinase on, produces a large response from a small molecular change.

Beta-blockers act on β-adrenergic GPCRs. Tyrosine-kinase inhibitors act on RTK signaling nodes. Those drugs make sense only after the receptor class is known. The clinical question in this lesson remains: which step from gene to protein failed, and is the failed protein a receptor, an enzyme, a channel, or a structural molecule?`,
                    ),
                  ],
                },
              ],
            },
            {
              id: "les-cell-2",
              moduleId: IDS.modCell,
              title: "Cell Injury, Death & Adaptation",
              slug: "cell-injury",
              sequence: 2,
              estimatedMinutes: 40,
              status: "published",
              quizPassThreshold: 0.8,
              quizQuestionIds: ["qq-cell-3"],
              concepts: [
                {
                  id: "con-cell-2a",
                  lessonId: "les-cell-2",
                  title: "Necrosis vs apoptosis vs autophagy",
                  sequence: 1,
                  summary:
                    "Pattern of death determines inflammation, histology, and therapeutic implications.",
                  blocks: [
                    reading(
                      "blk-cell-2a-r",
                      "con-cell-2a",
                      "Modes of cell death",
                      1,
                      `Hypoxia first injures the cell in ways that can reverse. The cell swells and may accumulate fat because ATP-dependent pumps and metabolism fail. Irreversible injury begins when membranes are damaged, mitochondria undergo permeability transition, calcium floods the cytosol, and enzymes leak. Those leaked enzymes are the laboratory sign that the cell has died.

Necrosis is unregulated death after severe injury such as ischemia or a toxin. The membrane ruptures, cell contents spill, and inflammation follows. The histologic pattern follows the tissue. Coagulative necrosis is the pattern of infarcts in solid organs, including myocardium. Liquefactive necrosis is the pattern in brain and abscess. Caseous necrosis is the pattern of tuberculosis. Fat necrosis follows pancreatic enzyme release. Fibrinoid necrosis is the pattern in injured vessel walls.

Apoptosis is programmed and energy-dependent. The intrinsic path releases cytochrome c from mitochondria, forms the apoptosome, and activates caspase-9. The extrinsic path uses death receptors such as Fas or TNF signaling and activates caspase-8. Apoptotic bodies are cleared by macrophages, so inflammation is minimal.

Autophagy is lysosomal recycling of organelles and proteins under nutrient stress. It is usually adaptive. Failed autophagy contributes to storage and degenerative phenotypes.

The next apoptosis lesson separates the intrinsic and extrinsic paths in more detail. This lesson is the map: name the death pathway, then name the tissue pattern and the laboratory finding.`,
                    ),
                    vignette(
                      "blk-cell-2a-v",
                      "con-cell-2a",
                      "Vignette: chest pain and troponin",
                      2,
                      `A 58-year-old has crushing chest pain and an elevated troponin I. In the completed infarct core, myocytes die by coagulative necrosis. Membrane rupture releases structural proteins, including troponin, into the blood. That rise marks irreversible membrane injury. Apoptosis does not produce this enzyme leak.`,
                    ),
                  ],
                },
              ],
            },
          ],
        },
        {
          id: IDS.modCvb,
          phaseId: IDS.phase1,
          title: "Cardiovascular System",
          slug: "cardiovascular",
          sequence: 2,
          description:
            "Build from cardiac electrophysiology and hemodynamics to ischemic disease, heart failure phenotypes, shock, and valvular/pericardial pathophysiology.",
          isCoreClerkship: false,
          status: "published",
          examPassThreshold: 0.7,
          exam: {
            id: "exam-cv",
            moduleId: IDS.modCvb,
            title: "Cardiovascular Module Exam",
            passThreshold: 0.7,
            questionIds: ["eq-cv-1", "eq-cv-2", "eq-cv-3"],
          },
          lessons: [
            {
              id: "les-cv-1",
              moduleId: IDS.modCvb,
              title: "Cardiac Electrophysiology & Mechanics",
              slug: "cv-ep-mechanics",
              sequence: 1,
              estimatedMinutes: 50,
              status: "published",
              quizPassThreshold: 0.8,
              quizQuestionIds: ["qq-cv-1"],
              concepts: [
                {
                  id: "con-cv-1a",
                  lessonId: "les-cv-1",
                  title: "Action potentials and the ECG link",
                  sequence: 1,
                  summary:
                    "Ventricular myocyte phases 0–4 map to ion currents; SA/AV nodal tissue differs (Ca2+-dependent upstrokes).",
                  blocks: [
                    reading(
                      "blk-cv-1a-r",
                      "con-cv-1a",
                      "Myocyte action potential",
                      1,
                      `## Ventricular myocyte
| Phase | Event | Key current |
| --- | --- | --- |
| 0 | Rapid depolarization | INa |
| 1 | Early repolarization | Ito |
| 2 | Plateau | ICa,L balanced by IK |
| 3 | Repolarization | IK (delayed rectifiers) |
| 4 | Resting potential | IK1 |

Nodal cells lack robust INa upstrokes; phase 0 is Ca2+-dependent — explaining why nondihydropyridine calcium-channel blockers slow AV conduction.

### ECG bridge
Atrial depolarization → P wave; ventricular depolarization → QRS; ventricular repolarization → T wave. Conduction delays prolong PR or widen QRS depending on site.`,
                    ),
                    video(
                      "blk-cv-1a-v",
                      "con-cv-1a",
                      "Recommended video: cardiac AP (public anatomy/physiology)",
                      2,
                      "https://www.youtube.com/watch?v=UTAIas9bEwk",
                    ),
                  ],
                },
                {
                  id: "con-cv-1b",
                  lessonId: "les-cv-1",
                  title: "Preload, afterload, Frank–Starling",
                  sequence: 2,
                  summary:
                    "Stroke volume rises with sarcomere stretch within physiologic limits; afterload opposes ejection.",
                  blocks: [
                    reading(
                      "blk-cv-1b-r",
                      "con-cv-1b",
                      "Pump mechanics",
                      1,
                      `Preload and afterload were defined in the hemodynamics lesson. Use those definitions here.

Raising venous return increases end-diastolic stretch and, within physiologic limits, raises stroke volume. This is the Frank–Starling relation. Raising aortic pressure raises the wall stress the ventricle must overcome to eject, so stroke volume falls unless contractility rises. Contractility is the inotropic state, set by sympathetic tone and by drugs that change calcium handling.

A pressure–volume loop shows the same facts. End-diastolic volume reflects preload. The loop width is stroke volume. Afterload and contractility determine how completely the ventricle empties. In decompensated heart failure with reduced ejection fraction, the Starling curve is flat: extra volume raises filling pressure and congestion more than it raises stroke volume. Later valve and cardiomyopathy lessons use this loop rather than a new definition of preload.`,
                    ),
                  ],
                },
              ],
            },
            {
              id: "les-cv-2",
              moduleId: IDS.modCvb,
              title: "Ischemic Heart Disease & ACS",
              slug: "cv-acs",
              sequence: 2,
              estimatedMinutes: 45,
              status: "published",
              quizPassThreshold: 0.8,
              quizQuestionIds: ["qq-cv-2"],
              concepts: [
                {
                  id: "con-cv-2a",
                  lessonId: "les-cv-2",
                  title: "Coronary territories and ACS classification",
                  sequence: 1,
                  summary:
                    "LAD/LCx/RCA territories; STEMI vs NSTE-ACS defined by ECG and biomarkers.",
                  blocks: [
                    reading(
                      "blk-cv-2a-r",
                      "con-cv-2a",
                      "Coronary anatomy & ACS",
                      1,
                      `The coronary lesson already mapped arteries to walls. Use that map on the acute syndrome.

Anterior ST elevation, often in V1–V4, points to the left anterior descending artery. Lateral changes point to the circumflex. Inferior ST elevation in II, III, and aVF points first to the right coronary artery, or to a dominant circumflex. The right coronary artery often supplies the sinus and AV nodes, so inferior infarction can cause bradycardia or AV block.

Plaque disruption and thrombosis separate the acute syndromes. Unstable angina is ischemia without a troponin rise. NSTEMI has a troponin rise without ST elevation that meets STEMI criteria. STEMI is occlusion with ST elevation or an equivalent, and reperfusion cannot wait for a later biomarker.

Demand ischemia, or type 2 infarction, occurs when supply cannot meet a rise in oxygen need. A fixed stenosis, anemia, or tachycardia can cause it without acute plaque thrombosis as the primary event.`,
                    ),
                    vignette(
                      "blk-cv-2a-x",
                      "con-cv-2a",
                      "Vignette: inferior STEMI",
                      2,
                      `A 62-year-old man has crushing chest pain and diaphoresis. The ECG shows ST elevation in leads II, III, and aVF, with reciprocal ST depression in aVL.

Name the ventricular wall. Name the artery that usually supplies it, and the artery that can do so when it is dominant. List the immediate goals: recognize occlusion, support the patient, and restore flow. Inferior infarction can also slow the sinus or AV node, so watch the rhythm. Exact drugs and time windows follow current pathways and supervised care.`,
                    ),
                  ],
                },
              ],
            },
            {
              id: "les-cv-3",
              moduleId: IDS.modCvb,
              title: "Heart Failure & Foundational Therapy",
              slug: "cv-hf",
              sequence: 3,
              estimatedMinutes: 45,
              status: "published",
              quizPassThreshold: 0.8,
              quizQuestionIds: ["qq-cv-3"],
              concepts: [
                {
                  id: "con-cv-3a",
                  lessonId: "les-cv-3",
                  title: "HFrEF vs HFpEF and GDMT pillars",
                  sequence: 1,
                  summary:
                    "Ejection fraction phenotypes; neurohormonal blockade as disease-modifying therapy.",
                  blocks: [
                    reading(
                      "blk-cv-3a-r",
                      "con-cv-3a",
                      "Heart failure frameworks",
                      1,
                      `## Phenotypes

Ejection fraction is the fraction of end-diastolic volume ejected in one beat. It describes the pump. Symptoms and filling pressure are separate facts.

Heart failure with reduced ejection fraction is an ejection fraction of 40% or less. The ventricle is often dilated, from ischemic or nonischemic cardiomyopathy. Stroke volume falls because contractility is weak.

Heart failure with mildly reduced ejection fraction is an ejection fraction of 41% to 49%. Teaching frameworks often overlap this band with reduced ejection fraction. Confirm current society guidance before applying a regimen.

Heart failure with preserved ejection fraction is an ejection fraction of 50% or more. The ventricle fills poorly. Aging, hypertension, obesity, and diabetes are common associations. The ejection fraction can look normal while filling pressure and pulmonary congestion are high.

These bands are teaching thresholds. Confirm the current cutoffs before using a band to choose therapy. A later rise from a previously reduced ejection fraction is improved ejection fraction; the earlier phenotype still guides follow-up.

## Why the neurohormonal response becomes harmful

A fall in output activates the sympathetic system and the renin–angiotensin–aldosterone system. At first this supports pressure and volume. Over time the same signals drive fibrosis, ventricular remodeling, sodium retention, and arrhythmia.

## What foundational therapy is for

In reduced ejection fraction, disease-modifying classes interrupt that remodeling: an angiotensin-receptor–neprilysin inhibitor, an ACE inhibitor, or an angiotensin-receptor blocker; an evidence-based beta-blocker; a mineralocorticoid-receptor antagonist; and an SGLT2 inhibitor. Diuretics treat congestion. They do not replace the remodeling drugs. This is not an older frame of an ACE inhibitor, a beta-blocker, and a diuretic alone.

Regimens for preserved ejection fraction, and the sequence of these classes, change with guidelines. Learn why remodeling and congestion control matter. Do not memorize a dose from this lesson.

### Sources
- Heart failure guideline-directed medical therapy — confirm current AHA/ACC/HFSA or equivalent guidance.
- Educational material — confirm doses, thresholds, and regimens with current guidelines and supervised clinical care.`,
                    ),
                  ],
                },
              ],
            },
          ],
        },
        // Additional Phase 1 modules (compact but real content)
        {
          id: IDS.modPulm,
          phaseId: IDS.phase1,
          title: "Respiratory System",
          slug: "respiratory",
          sequence: 3,
          description: "Learn how ventilation and gas exchange work, then apply them to common lung diseases.",
          isCoreClerkship: false,
          status: "published",
          examPassThreshold: 0.7,
          exam: {
            id: "exam-pulm",
            moduleId: IDS.modPulm,
            title: "Respiratory Module Exam",
            passThreshold: 0.7,
            questionIds: ["qq-pulm-1", "qq-pulm-2"],
          },
          lessons: [
            {
              id: "les-pulm-1",
              moduleId: IDS.modPulm,
              title: "Ventilation–Perfusion & Gas Exchange",
              slug: "pulm-vq",
              sequence: 1,
              estimatedMinutes: 35,
              status: "published",
              quizPassThreshold: 0.8,
              quizQuestionIds: ["qq-pulm-1"],
              concepts: [
                {
                  id: "con-pulm-1a",
                  lessonId: "les-pulm-1",
                  title: "West zones and hypoxemia mechanisms",
                  sequence: 1,
                  summary: "Hypoxemia comes from low inspired oxygen, hypoventilation, diffusion limitation, shunt, or V/Q mismatch.",
                  blocks: [
                    reading(
                      "blk-pulm-1a-r",
                      "con-pulm-1a",
                      "Hypoxemia framework",
                      1,
                      `Hypoxemia means a low arterial oxygen tension. Five mechanisms produce it, and they are separated by the alveolar-arterial gradient and by the response to oxygen.

Low inspired oxygen lowers alveolar oxygen. Hypoventilation raises PaCO2 and therefore lowers alveolar oxygen. In both, the lung itself can still transfer oxygen, so the A-a gradient stays normal. Diffusion limitation, shunt, and V/Q mismatch widen the A-a gradient because arterial blood leaves the lung less oxygenated than alveolar gas.

V/Q mismatch is the commonest lung mechanism. Units with too little ventilation relative to perfusion add poorly oxygenated blood to the arterial stream. Raising inspired oxygen usually improves PaO2, because those units still receive some ventilation. Shunt is perfusion with no ventilation. That blood never meets alveolar gas, so 100% oxygen does not fully correct the hypoxemia. Diffusion limitation matters when the membrane is thick or capillary transit is short, as in fibrosis during exercise.

The A-a gradient is PAO2 minus PaO2. On room air at sea level, PAO2 is approximately 150 mm Hg minus PaCO2 divided by 0.8. A young adult often has a gradient under about 15 mm Hg; the expected gradient rises with age. Use the gradient to name the mechanism before naming the disease.

In the upright lung, gravity makes blood flow greatest at the base. West zone 1, at the apex, has alveolar pressure higher than arterial pressure, so flow is minimal and those units behave like dead space. Zone 2 has arterial pressure above alveolar pressure, but venous pressure below it, so flow is intermittent. Zone 3, at the base, has both arterial and venous pressures above alveolar pressure, so flow is continuous and greatest. These zones explain why perfusion and ventilation are not uniform even in a healthy lung.

Hypoxic pulmonary vasoconstriction is the lung’s local response to low alveolar oxygen. Poorly ventilated units constrict their arterioles and divert blood toward better ventilated units. That reflex reduces, but does not abolish, the hypoxemia of V/Q mismatch. It is also the reflex that raises pulmonary vascular resistance when hypoxia is widespread.

A postoperative patient with atelectasis has low V/Q units. Saturation often improves when inspired oxygen is raised and the patient sits upright. A patient whose saturation barely moves on high oxygen has shunt physiology, as in dense consolidation or alveolar flooding. PE is the opposite pattern: ventilated units with little perfusion, which increases dead space. Dead space wastes ventilation and often lowers PaCO2; the hypoxemia of PE is mainly V/Q mismatch after blood is redistributed.`,
                    ),
                    vignette(
                      "blk-pulm-1a-x",
                      "con-pulm-1a",
                      "Vignette: postoperative hypoxemia",
                      2,
                      `After abdominal surgery, a patient has SpO2 88% on room air. The blood gas shows a low PaO2, a PaCO2 that is not elevated, and a widened A-a gradient. Saturation rises to 97% when the inspired oxygen fraction is increased. The normal-range PaCO2 argues against hypoventilation as the main cause. The rise on oxygen fits low V/Q units from atelectasis better than true shunt, which would correct incompletely. Sitting the patient upright and treating the cause of shallow breathing address the low-V/Q units. If saturation had barely moved on high oxygen, shunt would be the better explanation.`,
                    ),
                  ],
                },
              ],
            },
            {
              id: "les-pulm-2",
              moduleId: IDS.modPulm,
              title: "Obstructive & Restrictive Patterns",
              slug: "pulm-patterns",
              sequence: 2,
              estimatedMinutes: 35,
              status: "published",
              quizPassThreshold: 0.8,
              quizQuestionIds: ["qq-pulm-2"],
              concepts: [
                {
                  id: "con-pulm-2a",
                  lessonId: "les-pulm-2",
                  title: "Spirometry interpretation",
                  sequence: 1,
                  summary: "Obstruction lowers FEV1/FVC. Restriction is confirmed by a low total lung capacity.",
                  blocks: [
                    reading(
                      "blk-pulm-2a-r",
                      "con-pulm-2a",
                      "Spirometry essentials",
                      1,
                      `Spirometry measures how much air leaves the lung and how fast. FEV1 is the volume exhaled in the first second. FVC is the total volume exhaled with a full effort. Obstruction slows emptying, so FEV1 falls more than FVC and the FEV1/FVC ratio falls. Asthma during an attack and COPD both obstruct. The flow-volume loop of obstruction shows a scooped expiratory limb.

Restriction limits how much the lung or chest wall can expand. Total lung capacity falls. Spirometry may show a low FVC with a normal or high FEV1/FVC ratio, because both FEV1 and FVC fall together. That pattern suggests restriction. It does not prove it. Poor effort, and obstruction with incomplete exhalation, can also lower FVC. Lung volumes are required to confirm a low TLC.

DLCO measures transfer of carbon monoxide across the gas-exchange surface. It falls when surface area is lost, as in emphysema; when the membrane is thick, as in interstitial fibrosis; and when pulmonary vessels are lost or hemoglobin is low. DLCO is often preserved when restriction comes from the chest wall or respiratory muscles, because the lung itself can still transfer gas. DLCO can rise when blood in the alveoli binds carbon monoxide, as in alveolar hemorrhage.

A mixed disorder has both a low FEV1/FVC ratio and a low TLC. Combined emphysema and fibrosis can look like this. Do not force the patient into a single label if the ratio and the volumes disagree.

The flow-volume loop adds shape to those numbers. Obstruction scoops the expiratory limb because flow falls as the lung empties. Restriction shrinks the loop but keeps a relatively preserved peak. A flattened inspiratory limb suggests variable extrathoracic obstruction. Flattening of both limbs suggests a fixed upper-airway lesion. The loop does not replace volumes when restriction is in question.

A bronchodilator trial asks whether the obstruction is reversible. A rise in FEV1 supports asthma physiology. Little change supports fixed obstruction, as in COPD, but a single trial does not name the disease by itself. Effort, leak, and a short exhalation can fake a low FVC. Accept the test only when the effort is adequate and the curves are repeatable.

Read the pattern before naming the disease. A low ratio is obstruction. A low TLC is restriction. DLCO then separates emphysema and interstitial disease from isolated extrapulmonary restriction. The disease chapters that follow use this pattern; they do not replace it.`,
                    ),
                    vignette(
                      "blk-pulm-2a-x",
                      "con-pulm-2a",
                      "Vignette: low FVC with a preserved ratio",
                      2,
                      `A patient with progressive dyspnea has FEV1 1.6 L, FVC 2.0 L, and FEV1/FVC 0.80. The ratio is preserved and FVC is low, so restriction is possible. That pattern is not yet a diagnosis. Poor effort can lower FVC the same way. Lung volumes show TLC 68% of predicted, which confirms restriction. DLCO is 42% of predicted, so the restriction is in the lung itself rather than isolated chest-wall weakness. If TLC had been normal, restriction would have been the wrong label.`,
                    ),
                  ],
                },
              ],
            },
          ],
        },
        {
          id: IDS.modRenal,
          phaseId: IDS.phase1,
          title: "Renal & Acid–Base",
          slug: "renal",
          sequence: 4,
          description: "Explain kidney function, fluid balance, electrolytes, and acid–base disorders.",
          isCoreClerkship: false,
          status: "published",
          examPassThreshold: 0.7,
          exam: {
            id: "exam-renal",
            moduleId: IDS.modRenal,
            title: "Renal Module Exam",
            passThreshold: 0.7,
            questionIds: ["qq-renal-1", "qq-renal-2"],
          },
          lessons: [
            {
              id: "les-renal-1",
              moduleId: IDS.modRenal,
              title: "GFR & Filtration Barrier",
              slug: "renal-gfr",
              sequence: 1,
              estimatedMinutes: 30,
              status: "published",
              quizPassThreshold: 0.8,
              quizQuestionIds: ["qq-renal-1"],
              concepts: [
                {
                  id: "con-renal-1a",
                  lessonId: "les-renal-1",
                  title: "Starling forces in the glomerulus",
                  sequence: 1,
                  summary: "Hydrostatic vs oncotic pressures; filtration fraction.",
                  blocks: [
                    reading(
                      "blk-renal-1a-r",
                      "con-renal-1a",
                      "GFR determinants",
                      1,
                      `GFR depends on net filtration pressure and Kf. Afferent constriction ↓GFR; moderate efferent constriction ↑GFR (as with angiotensin II).  
Clearance of inulin ≈ GFR; PAH ≈ RPF (with assumptions). Filtration fraction = GFR/RPF.`,
                    ),
                  ],
                },
              ],
            },
            {
              id: "les-renal-2",
              moduleId: IDS.modRenal,
              title: "Tubular Transport & Diuretics",
              slug: "renal-diuretics",
              sequence: 2,
              estimatedMinutes: 35,
              status: "published",
              quizPassThreshold: 0.8,
              quizQuestionIds: ["qq-renal-2"],
              concepts: [
                {
                  id: "con-renal-2a",
                  lessonId: "les-renal-2",
                  title: "Nephron map of diuretic targets",
                  sequence: 1,
                  summary: "PCT CA inhibitors, loop NKCC2, DCT NCC, CD ENaC.",
                  blocks: [
                    reading(
                      "blk-renal-2a-r",
                      "con-renal-2a",
                      "Diuretic sites",
                      1,
                      `Acetazolamide → PCT carbonic anhydrase. Loop diuretics → TAL NKCC2. Thiazides → DCT NCC. K+-sparing → principal cell ENaC or aldosterone receptor.  
Loops are most potent; thiazides preferred in HTN; spironolactone disease-modifying in HFrEF.`,
                    ),
                  ],
                },
              ],
            },
          ],
        },
        {
          id: IDS.modGi,
          phaseId: IDS.phase1,
          title: "Gastrointestinal & Hepatology",
          slug: "gi-hepatology",
          sequence: 5,
          description: "Learn how the GI tract and liver work and how common diseases disrupt them.",
          isCoreClerkship: false,
          status: "published",
          examPassThreshold: 0.7,
          exam: {
            id: "exam-gi",
            moduleId: IDS.modGi,
            title: "GI Module Exam",
            passThreshold: 0.7,
            questionIds: ["qq-gi-1"],
          },
          lessons: [
            {
              id: "les-gi-2",
              moduleId: IDS.modGi,
              title: "Portal Hypertension & Liver Failure",
              slug: "gi-portal",
              sequence: 1,
              estimatedMinutes: 35,
              status: "published",
              quizPassThreshold: 0.8,
              quizQuestionIds: ["qq-gi-1"],
              concepts: [
                {
                  id: "con-gi-2a",
                  lessonId: "les-gi-2",
                  title: "Portal hypertension sequelae",
                  sequence: 1,
                  summary: "Varices, ascites, splenomegaly, encephalopathy mechanisms.",
                  blocks: [
                    reading(
                      "blk-gi-2a-r",
                      "con-gi-2a",
                      "Portal HTN clinical map",
                      1,
                      `Increased portal pressure → portosystemic shunts (esophageal varices, caput medusae, hemorrhoids), congestive splenomegaly, ascites (underfill + overflow + hypoalbuminemia).  
Hepatic encephalopathy: ammonia and other neurotoxins bypass detoxification. Synthetic dysfunction → ↑INR, ↓albumin.

### Mechanism checklist
1. Increased resistance (cirrhotic architecture, sinusoidal)
2. Increased portal inflow (splanchnic vasodilation)
3. Collateral formation and variceal risk
4. Volume dysregulation → ascites

Study habit: for each complication, name the vessel/path and the bedside finding.`,
                    ),
                    diagram(
                      "blk-gi-2a-d",
                      "con-gi-2a",
                      "Diagram: portosystemic anastomoses",
                      2,
                      `\`\`\`
Portal vein hypertension
  ├─ left gastric ↔ esophageal veins → varices / hematemesis risk
  ├─ paraumbilical ↔ abdominal wall veins → caput medusae
  └─ superior rectal ↔ middle/inferior rectal → hemorrhoids

Splenic congestion → splenomegaly ± thrombocytopenia
\`\`\``,
                    ),
                  ],
                },
              ],
            },
          ],
        },
        {
          id: IDS.modEndo,
          phaseId: IDS.phase1,
          title: "Endocrine & Reproductive",
          slug: "endocrine",
          sequence: 6,
          description: "Explain hormonal regulation and the major endocrine and reproductive disorders.",
          isCoreClerkship: false,
          status: "published",
          examPassThreshold: 0.7,
          exam: {
            id: "exam-endo",
            moduleId: IDS.modEndo,
            title: "Endocrine Module Exam",
            passThreshold: 0.7,
            questionIds: ["qq-endo-1"],
          },
          lessons: [
            {
              id: "les-endo-1",
              moduleId: IDS.modEndo,
              title: "Thyroid Axis & Clinical Patterns",
              slug: "endo-thyroid",
              sequence: 1,
              estimatedMinutes: 30,
              status: "published",
              quizPassThreshold: 0.8,
              quizQuestionIds: ["qq-endo-1"],
              concepts: [
                {
                  id: "con-endo-1a",
                  lessonId: "les-endo-1",
                  title: "TSH-centered interpretation",
                  sequence: 1,
                  summary: "Primary vs central disease; antibody associations conceptually.",
                  blocks: [
                    reading(
                      "blk-endo-1a-r",
                      "con-endo-1a",
                      "Thyroid labs",
                      1,
                      `Primary hypo: ↑TSH ↓FT4. Primary hyper: ↓TSH ↑FT4/T3. Central disease: inappropriately normal/low TSH with low FT4.  
Hashimoto vs Graves are autoimmune prototypes; learn mechanism before memorizing assay panels.`,
                    ),
                  ],
                },
              ],
            },
          ],
        },
        {
          id: IDS.modHeme,
          phaseId: IDS.phase1,
          title: "Hematology & Oncology Foundations",
          slug: "hematology",
          sequence: 7,
          description: "Build a framework for anemia, bleeding, clotting, and cancer.",
          isCoreClerkship: false,
          status: "published",
          examPassThreshold: 0.7,
          exam: {
            id: "exam-heme",
            moduleId: IDS.modHeme,
            title: "Heme Module Exam",
            passThreshold: 0.7,
            questionIds: ["qq-heme-1"],
          },
          lessons: [
            {
              id: "les-heme-1",
              moduleId: IDS.modHeme,
              title: "Approach to Anemia",
              slug: "heme-anemia",
              sequence: 1,
              estimatedMinutes: 35,
              status: "published",
              quizPassThreshold: 0.8,
              quizQuestionIds: ["qq-heme-1"],
              concepts: [
                {
                  id: "con-heme-1a",
                  lessonId: "les-heme-1",
                  title: "Kinetic and morphologic classification",
                  sequence: 1,
                  summary: "Production vs destruction/loss; micro/normo/macrocytic algorithms.",
                  blocks: [
                    reading(
                      "blk-heme-1a-r",
                      "con-heme-1a",
                      "Anemia algorithm",
                      1,
                      `Start with CBC + indices + reticulocyte count.  
Low retic → underproduction (iron, B12/folate, marrow failure, chronic disease). High retic → blood loss or hemolysis (check LDH, haptoglobin, bilirubin, smear).  
Microcytic: iron deficiency, thalassemia, anemia of chronic disease, sideroblastic.`,
                    ),
                  ],
                },
              ],
            },
          ],
        },
        {
          id: IDS.modNeuro,
          phaseId: IDS.phase1,
          title: "Neurosciences & Behavior",
          slug: "neurosciences",
          sequence: 8,
          description: "Learn how the nervous system works and how to approach common neurologic problems.",
          isCoreClerkship: false,
          status: "published",
          examPassThreshold: 0.7,
          exam: {
            id: "exam-neuro",
            moduleId: IDS.modNeuro,
            title: "Neuroscience Module Exam",
            passThreshold: 0.7,
            questionIds: ["qq-neuro-1"],
          },
          lessons: [
            {
              id: "les-neuro-2",
              moduleId: IDS.modNeuro,
              title: "Motor Systems & Localization",
              slug: "neuro-motor",
              sequence: 1,
              estimatedMinutes: 35,
              status: "published",
              quizPassThreshold: 0.8,
              quizQuestionIds: ["qq-neuro-1"],
              concepts: [
                {
                  id: "con-neuro-2a",
                  lessonId: "les-neuro-2",
                  title: "UMN vs LMN",
                  sequence: 1,
                  summary: "Pattern recognition for cortex, internal capsule, cord, root, nerve, NMJ, muscle.",
                  blocks: [
                    reading(
                      "blk-neuro-2a-r",
                      "con-neuro-2a",
                      "Localization rules",
                      1,
                      `UMN: pyramidal weakness, hyperreflexia, Babinski, spasticity (after spinal shock). LMN: flaccid weakness, hyporeflexia, fasciculations, atrophy.  
Facial weakness: UMN spares forehead; LMN (CN VII) involves forehead — classic Step 1 localization pearl.`,
                    ),
                  ],
                },
              ],
            },
          ],
        },
        {
          id: IDS.modMsk,
          phaseId: IDS.phase1,
          title: "Musculoskeletal & Rheumatology",
          slug: "msk",
          sequence: 9,
          description: "Connect bones, joints, and muscles to the immune diseases that affect connective tissue.",
          isCoreClerkship: false,
          status: "published",
          examPassThreshold: 0.7,
          exam: {
            id: "exam-msk",
            moduleId: IDS.modMsk,
            title: "MSK Module Exam",
            passThreshold: 0.7,
            questionIds: ["qq-heme-1"],
          },
          lessons: [
            {
              id: "les-msk-1",
              moduleId: IDS.modMsk,
              title: "Approach to Joint Pain",
              slug: "msk-joints",
              sequence: 1,
              estimatedMinutes: 30,
              status: "published",
              quizPassThreshold: 0.8,
              quizQuestionIds: ["qq-heme-1"],
              concepts: [
                {
                  id: "con-msk-1a",
                  lessonId: "les-msk-1",
                  title: "Inflammatory vs mechanical arthritis",
                  sequence: 1,
                  summary: "Morning stiffness, systemic features, synovial pattern recognition.",
                  blocks: [
                    reading(
                      "blk-msk-1a-r",
                      "con-msk-1a",
                      "Arthritis approach",
                      1,
                      `Inflammatory: prolonged morning stiffness, warmth, elevated ESR/CRP, systemic symptoms. Mechanical/OA: activity-related pain, brief stiffness.  
Monoarthritis → always consider septic arthritis until proven otherwise in acute presentations.`,
                    ),
                  ],
                },
              ],
            },
          ],
        },
        {
          id: IDS.modId,
          phaseId: IDS.phase1,
          title: "Host Defense, Microbiology & Infectious Disease",
          slug: "infectious-disease",
          sequence: 10,
          description: "Learn how the immune system responds to infection and how to recognize important pathogens.",
          isCoreClerkship: false,
          status: "published",
          examPassThreshold: 0.7,
          exam: {
            id: "exam-id",
            moduleId: IDS.modId,
            title: "ID Module Exam",
            passThreshold: 0.7,
            questionIds: ["qq-id-1"],
          },
          lessons: [
            {
              id: "les-id-1",
              moduleId: IDS.modId,
              title: "Bacteriology Laboratory Logic",
              slug: "id-bacteriology",
              sequence: 1,
              estimatedMinutes: 30,
              status: "published",
              quizPassThreshold: 0.8,
              quizQuestionIds: ["qq-id-1"],
              concepts: [
                {
                  id: "con-id-1a",
                  lessonId: "les-id-1",
                  title: "Gram stain algorithms",
                  sequence: 1,
                  summary: "Morphology + catalase/coagulase/hemolysis decision trees.",
                  blocks: [
                    reading(
                      "blk-id-1a-r",
                      "con-id-1a",
                      "Bug desk reference habits",
                      1,
                      `Build branching algorithms rather than isolated flashcards: Gram → shape → arrangement → catalase → coagulase/hemolysis → specialty tests.  
S. aureus vs strep vs enterococcus distinctions clarify dozens of clinical vignettes.`,
                    ),
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: IDS.phase2,
      programId: IDS.program,
      name: "Phase 2 — Core Clerkships",
      slug: "clerkships",
      sequence: 2,
      phaseKind: "clerkship_core",
      usmleFocus: "step2ck",
      description:
        "Put the science into practice through the core clinical rotations.",
      modules: [
        {
          id: IDS.modIm,
          phaseId: IDS.phase2,
          title: "Internal Medicine Clerkship",
          slug: "internal-medicine",
          sequence: 1,
          description: "Learn how to approach common adult patients, from the initial presentation through diagnosis and treatment.",
          isCoreClerkship: true,
          status: "published",
          examPassThreshold: 0.7,
          exam: {
            id: "exam-im",
            moduleId: IDS.modIm,
            title: "IM Clerkship Exam",
            passThreshold: 0.7,
            questionIds: ["qq-im-1"],
          },
          lessons: [
            {
              id: "les-im-1",
              moduleId: IDS.modIm,
              title: "Community-Acquired Pneumonia",
              slug: "im-cap",
              sequence: 1,
              estimatedMinutes: 40,
              status: "published",
              quizPassThreshold: 0.8,
              quizQuestionIds: ["qq-im-1"],
              concepts: [
                {
                  id: "con-im-1a",
                  lessonId: "les-im-1",
                  title: "Diagnosis, severity, empiric therapy",
                  sequence: 1,
                  summary: "Clinical + radiographic diagnosis; site-of-care; guideline-directed empiric Rx.",
                  blocks: [
                    reading(
                      "blk-im-1a-r",
                      "con-im-1a",
                      "CAP clinical pathway",
                      1,
                      `## Step 2 CK posture
Assess airway/oxygenation, sepsis, and site of care (outpatient vs ward vs ICU) using clinical judgment frameworks (e.g., severity indices as adjuncts).  
Cover typical (pneumococcus, H. influenzae) and atypical (Mycoplasma, Chlamydia, Legionella) pathogens when indicated.  
Always reconsider TB, influenza, COVID-19, aspiration, and immunocompromised hosts when history demands.`,
                    ),
                    vignette(
                      "blk-im-1a-x",
                      "con-im-1a",
                      "Vignette: febrile cough",
                      2,
                      `45Y otherwise healthy outpatient with fever, productive cough, focal crackles, and lobar infiltrate. Mentally choose empiric outpatient therapy and list red flags for admission.`,
                    ),
                  ],
                },
              ],
            },
          ],
        },
        {
          id: IDS.modSurg,
          phaseId: IDS.phase2,
          title: "Surgery Clerkship",
          slug: "surgery",
          sequence: 2,
          description: "Build a practical framework for common surgical presentations, perioperative care, and the initial assessment of the surgical patient.",
          isCoreClerkship: true,
          status: "published",
          examPassThreshold: 0.7,
          exam: {
            id: "exam-surg",
            moduleId: IDS.modSurg,
            title: "Surgery Clerkship Exam",
            passThreshold: 0.7,
            questionIds: ["qq-surg-1"],
          },
          lessons: [
            {
              id: "les-surg-1",
              moduleId: IDS.modSurg,
              title: "Shock & Resuscitation Priorities",
              slug: "surg-shock",
              sequence: 1,
              estimatedMinutes: 35,
              status: "published",
              quizPassThreshold: 0.8,
              quizQuestionIds: ["qq-surg-1"],
              concepts: [
                {
                  id: "con-surg-1a",
                  lessonId: "les-surg-1",
                  title: "Hypovolemic and distributive shock",
                  sequence: 1,
                  summary: "ABCs, hemorrhage control, differentiating shock physiology.",
                  blocks: [
                    reading(
                      "blk-surg-1a-r",
                      "con-surg-1a",
                      "Shock physiology for clerks",
                      1,
                      `Hypovolemic/hemorrhagic: ↓preload → ↓CO; compensatory tachycardia/vasoconstriction.  
Distributive (septic): vasodilation, relative hypovolemia. Cardiogenic: pump failure. Obstructive: tamponade/PE/tension pneumothorax.  
Surgical priority: stop bleeding, restore volume/oxygen delivery, treat cause.`,
                    ),
                  ],
                },
              ],
            },
          ],
        },
        {
          id: IDS.modPeds,
          phaseId: IDS.phase2,
          title: "Pediatrics Clerkship",
          slug: "pediatrics",
          sequence: 3,
          description: "Learn how common pediatric problems present differently from adults and how to approach the child and family in clinical practice.",
          isCoreClerkship: true,
          status: "published",
          examPassThreshold: 0.7,
          exam: {
            id: "exam-peds",
            moduleId: IDS.modPeds,
            title: "Pediatrics Clerkship Exam",
            passThreshold: 0.7,
            questionIds: ["qq-im-1"],
          },
          lessons: [
            {
              id: "les-peds-1",
              moduleId: IDS.modPeds,
              title: "Fever in the Young Infant — Reasoning Frame",
              slug: "peds-fever",
              sequence: 1,
              estimatedMinutes: 30,
              status: "published",
              quizPassThreshold: 0.8,
              quizQuestionIds: ["qq-im-1"],
              concepts: [
                {
                  id: "con-peds-1a",
                  lessonId: "les-peds-1",
                  title: "Age-based risk stratification",
                  sequence: 1,
                  summary: "Neonates vs older infants; serious bacterial infection consideration.",
                  blocks: [
                    reading(
                      "blk-peds-1a-r",
                      "con-peds-1a",
                      "Pediatric fever principles",
                      1,
                      `Younger infants have higher risk of serious bacterial infection and atypical presentations. Clinical pathways depend on age, immunization status, appearance, and local guidelines.  
Online clerkship goal: practice *risk stratification reasoning*, not memorize a single hospital protocol.`,
                    ),
                  ],
                },
              ],
            },
          ],
        },
        {
          id: IDS.modObgyn,
          phaseId: IDS.phase2,
          title: "Obstetrics & Gynecology Clerkship",
          slug: "obgyn",
          sequence: 4,
          description: "Apply a clinical framework to common problems in pregnancy, reproductive health, and women’s health.",
          isCoreClerkship: true,
          status: "published",
          examPassThreshold: 0.7,
          exam: {
            id: "exam-obgyn",
            moduleId: IDS.modObgyn,
            title: "OB/GYN Clerkship Exam",
            passThreshold: 0.7,
            questionIds: ["qq-endo-1"],
          },
          lessons: [
            {
              id: "les-obgyn-1",
              moduleId: IDS.modObgyn,
              title: "Prenatal Care Foundations",
              slug: "obgyn-prenatal",
              sequence: 1,
              estimatedMinutes: 30,
              status: "published",
              quizPassThreshold: 0.8,
              quizQuestionIds: ["qq-endo-1"],
              concepts: [
                {
                  id: "con-obgyn-1a",
                  lessonId: "les-obgyn-1",
                  title: "Dating, screening, warning signs",
                  sequence: 1,
                  summary: "Gestational dating, routine labs/screens, when to escalate.",
                  blocks: [
                    reading(
                      "blk-obgyn-1a-r",
                      "con-obgyn-1a",
                      "Prenatal care map",
                      1,
                      `Confirm dating (LMP + ultrasound), review teratogen/exposure history, initiate routine prenatal labs and gestational-age–specific screens.  
Teach red flags: bleeding, severe headache/visual changes, decreased fetal movement, preterm contractions, fever.`,
                    ),
                  ],
                },
              ],
            },
          ],
        },
        {
          id: IDS.modPsych,
          phaseId: IDS.phase2,
          title: "Psychiatry Clerkship",
          slug: "psychiatry",
          sequence: 5,
          description: "Learn how to approach common psychiatric presentations, establish a differential diagnosis, and understand the principles of treatment.",
          isCoreClerkship: true,
          status: "published",
          examPassThreshold: 0.7,
          exam: {
            id: "exam-psych",
            moduleId: IDS.modPsych,
            title: "Psychiatry Clerkship Exam",
            passThreshold: 0.7,
            questionIds: ["qq-neuro-1"],
          },
          lessons: [
            {
              id: "les-psych-1",
              moduleId: IDS.modPsych,
              title: "Safety Assessment & Mood Disorders Intro",
              slug: "psych-safety",
              sequence: 1,
              estimatedMinutes: 30,
              status: "published",
              quizPassThreshold: 0.8,
              quizQuestionIds: ["qq-neuro-1"],
              concepts: [
                {
                  id: "con-psych-1a",
                  lessonId: "les-psych-1",
                  title: "Suicide risk and MSE",
                  sequence: 1,
                  summary: "Structured safety assessment; depression diagnostic criteria overview.",
                  blocks: [
                    reading(
                      "blk-psych-1a-r",
                      "con-psych-1a",
                      "Clinical safety first",
                      1,
                      `Always assess ideation, plan, intent, means, protective factors. Document clearly.  
Major depressive disorder requires persistent syndromic features with functional impairment — learn criterion clusters rather than single symptoms.`,
                    ),
                  ],
                },
              ],
            },
          ],
        },
        {
          id: IDS.modFm,
          phaseId: IDS.phase2,
          title: "Family Medicine Clerkship",
          slug: "family-medicine",
          sequence: 6,
          description: "Apply clinical reasoning across common problems seen in primary care and longitudinal medicine.",
          isCoreClerkship: true,
          status: "published",
          examPassThreshold: 0.7,
          exam: {
            id: "exam-fm",
            moduleId: IDS.modFm,
            title: "Family Medicine Clerkship Exam",
            passThreshold: 0.7,
            questionIds: ["qq-im-1"],
          },
          lessons: [
            {
              id: "les-fm-1",
              moduleId: IDS.modFm,
              title: "Preventive Care & Undifferentiated Symptoms",
              slug: "fm-prevention",
              sequence: 1,
              estimatedMinutes: 30,
              status: "published",
              quizPassThreshold: 0.8,
              quizQuestionIds: ["qq-im-1"],
              concepts: [
                {
                  id: "con-fm-1a",
                  lessonId: "les-fm-1",
                  title: "Screening principles",
                  sequence: 1,
                  summary: "USPSTF-style reasoning: benefits, harms, shared decisions.",
                  blocks: [
                    reading(
                      "blk-fm-1a-r",
                      "con-fm-1a",
                      "Prevention reasoning",
                      1,
                      `Screening tests require sufficient prevalence, acceptable sensitivity/specificity, and net benefit. Anchor counseling in patient values.  
Undifferentiated symptoms (fatigue, dizziness): rule out red flags, then probabilistic workups.`,
                    ),
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  ],
};

export const flashcards: Flashcard[] = [
  {
    id: "fc-1",
    lessonId: "les-cv-1",
    front: "Dominant ion current in ventricular phase 0?",
    back: "Fast Na+ influx (INa).",
    objectiveId: "obj-cv-1",
  },
  {
    id: "fc-2",
    lessonId: "les-cv-2",
    front: "ST elevation in II, III, aVF suggests which wall?",
    back: "Inferior wall — usually RCA (or dominant LCx).",
    objectiveId: "obj-cv-3",
  },
  {
    id: "fc-3",
    lessonId: "les-cell-2",
    front: "Cytochrome c activates which caspase pathway?",
    back: "Intrinsic apoptosis via apoptosome → caspase-9.",
    objectiveId: "obj-cell-3",
  },
  {
    id: "fc-4",
    lessonId: "les-renal-2",
    front: "Loop diuretic transporter target?",
    back: "NKCC2 in thick ascending limb.",
    objectiveId: "obj-renal-2",
  },
  {
    id: "fc-5",
    lessonId: "les-pulm-2",
    front: "Spirometry hallmark of obstruction?",
    back: "Reduced FEV1/FVC ratio.",
    objectiveId: "obj-pulm-2",
  },
  {
    id: "fc-6",
    lessonId: "les-endo-1",
    front: "Primary hypothyroidism labs?",
    back: "High TSH, low free T4.",
    objectiveId: "obj-endo-1",
  },
  {
    id: "fc-7",
    lessonId: "les-id-1",
    front: "Catalase+, coagulase+ GPC in clusters?",
    back: "Staphylococcus aureus.",
    objectiveId: "obj-id-1",
  },
  {
    id: "fc-8",
    lessonId: "les-im-1",
    front: "Outpatient CAP coverage goal?",
    back: "Cover typical ± atypical pathogens per guidelines/host factors.",
    objectiveId: "obj-im-1",
  },
];

export const qbankQuestions: QbankQuestion[] = [
  {
    id: "qb-1",
    usmleStep: "step1",
    moduleId: IDS.modCvb,
    stem: "A 67-year-old man has pulmonary edema and an EF of 30%. Chronic therapy with an ACE inhibitor is most likely to improve survival by which mechanism?",
    choices: [
      { id: "qb-1-c0", text: "Reducing angiotensin II–mediated remodeling" },
      { id: "qb-1-c1", text: "Directly dissolving coronary thrombus" },
      { id: "qb-1-c2", text: "Blocking late sodium current like ranolazine" },
      { id: "qb-1-c3", text: "Inhibiting NKCC2 in the loop of Henle" },
    ],
    correctChoiceId: "qb-1-c0",
    explanation:
      "ACE inhibitors reduce angiotensin II (and aldosterone), limiting maladaptive remodeling — a disease-modifying effect in HFrEF.",
    organSystem: "Cardiovascular",
    physicianTask: "Management",
    contentCategory: "Pharmacology",
    objectiveId: "obj-cv-4",
    difficulty: 2,
  },
  {
    id: "qb-2",
    usmleStep: "step1",
    moduleId: IDS.modCell,
    stem: "A protein is tagged with a Lys48-linked polyubiquitin chain. What is the most likely fate?",
    choices: [
      { id: "qb-2-c0", text: "Proteasomal degradation" },
      { id: "qb-2-c1", text: "Export to the extracellular matrix unchanged" },
      { id: "qb-2-c2", text: "Permanent insertion into mitochondrial DNA" },
      { id: "qb-2-c3", text: "Conversion into a tRNA molecule" },
    ],
    correctChoiceId: "qb-2-c0",
    explanation: "K48-linked polyubiquitin is the classic proteasome degradation signal.",
    organSystem: "General Principles",
    physicianTask: "Medical Knowledge / Scientific Concepts",
    contentCategory: "Cell Biology",
    objectiveId: "obj-cell-2",
    difficulty: 1,
  },
  {
    id: "qb-3",
    usmleStep: "step2ck",
    moduleId: IDS.modIm,
    stem: "A previously healthy 50-year-old has fever, dyspnea, and a lobar infiltrate. Oxygen saturation is 96% on room air; she is ambulatory and taking oral fluids. Next best management step?",
    choices: [
      {
        id: "qb-3-c0",
        text: "Outpatient antibiotics with follow-up precautions",
      },
      { id: "qb-3-c1", text: "Immediate surgical lung biopsy" },
      { id: "qb-3-c2", text: "Empiric antifungal therapy only" },
      { id: "qb-3-c3", text: "Therapeutic anticoagulation without antibiotics" },
    ],
    correctChoiceId: "qb-3-c0",
    explanation:
      "Low-risk CAP without hypoxia or instability is typically managed with outpatient antibiotics and return precautions.",
    organSystem: "Respiratory",
    physicianTask: "Management",
    contentCategory: "Internal Medicine",
    objectiveId: "obj-im-1",
    difficulty: 2,
  },
];

export const clinicalCases: ClinicalCase[] = [
  {
    id: "case-cv-1",
    moduleId: IDS.modCvb,
    title: "Progressive Dyspnea and Orthophnea",
    presentationMd:
      "A 64-year-old with prior anterior MI presents with 2 weeks of progressive dyspnea, orthopnea, and ankle swelling. BP 100/70, HR 98, SpO2 93% on room air. JVP elevated; bilateral crackles; S3; 2+ pitting edema. CXR: pulmonary edema. Troponin mildly up; ECG: old Q waves, no acute STE.",
    stages: [
      {
        id: "stage-1",
        prompt: "List your leading diagnosis and the physiologic mechanism of the crackles/edema.",
        expectedFocus: "Acute decompensated HFrEF / elevated left-sided filling pressures",
      },
      {
        id: "stage-2",
        prompt: "Name immediate threats to rule out before attributing everything to chronic HF congestion.",
        expectedFocus: "ACS trigger, arrhythmia, infection, medication non-adherence, anemia — threat filter before disposition",
      },
      {
        id: "stage-3",
        prompt: "Outline initial management priorities and which drug classes modify disease long-term.",
        expectedFocus: "Oxygen/diuresis/hemodynamic support as needed; GDMT pillars for HFrEF",
      },
      {
        id: "stage-4",
        prompt: "After initial diuresis, what reassessment findings tell you the congestion plan is working or failing?",
        expectedFocus: "Symptoms, oxygenation, urine output, renal trend, perfusion — reassess rather than stack therapies blindly",
      },
    ],
    teachingPoints:
      "Congestion reflects elevated filling pressures. Stabilize volume/oxygenation, then optimize disease-modifying therapy for HFrEF.",
    objectiveIds: ["obj-cv-2", "obj-cv-4"],
    status: "published",
  },
];

export function getQuestionMap() {
  return Object.fromEntries(quizQuestions.map((q) => [q.id, q]));
}
