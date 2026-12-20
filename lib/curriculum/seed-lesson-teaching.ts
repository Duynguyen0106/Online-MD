/** Clinical and synthesis teaching for cell-molecular and cardiovascular seed lessons. */

export type SeedLessonTeaching = {
  clinical: string;
  synthesis: string;
};

export const SEED_LESSON_TEACHING: Record<string, SeedLessonTeaching> = {
  "les-cell-1": {
    clinical: `A missense change is harmful when the new amino acid cannot fold, insert into a membrane, or sit in a catalytic site. Cystic fibrosis is a trafficking failure of CFTR. Sickle cell disease is polymerization of hemoglobin S. Osteogenesis imperfecta is a collagen glycine substitution that weakens the triple helix.

A nonsense or frameshift allele often never becomes a full protein, because nonsense-mediated decay removes the transcript or the truncated chain cannot function. A splice-site change can skip an exon or retain an intron, so the protein is the wrong length even though the coding exons look intact.

After translation, chaperones help the chain fold. A protein that stays misfolded is tagged with polyubiquitin and degraded by the proteasome. When that clearance fails, the abnormal protein accumulates and injures the cell.

Receptor signaling was taught before this lesson. Use that map here: a mutation in a receptor, G protein, or kinase can silence the pathway or leave it on. One ligand-bound GPCR can still activate many G proteins, which is why a small receptor change can alter a large cellular response.`,
    synthesis: `Phenotype follows the molecule and the step that failed: synthesis, splicing, folding, trafficking, function, or clearance. Name the mutation class, then name the protein consequence, then name the clinical finding. Receptor class matters only after the protein change is known.`,
  },
  "les-cell-2": {
    clinical: `Coagulative necrosis in a completed myocardial infarct kills myocytes and ruptures their membranes. Structural proteins such as troponin enter the blood. That rise is a laboratory sign of irreversible injury, not of apoptosis.

Apoptosis is energy-dependent and quiet. Intrinsic apoptosis releases cytochrome c and activates caspase-9. Extrinsic apoptosis uses death receptors and caspase-8. Macrophages clear apoptotic bodies, so inflammation is minimal.

Autophagy recycles organelles under nutrient stress and is usually protective. Failed autophagy leaves material that should have been cleared and contributes to storage and degenerative disease.

Reversible hypoxic injury produces cell swelling and fatty change. Irreversible injury means membrane damage, mitochondrial permeability transition, calcium influx, and enzyme leak.`,
    synthesis: `Name the death pathway before naming the disease. Necrosis inflames and leaks enzymes. Apoptosis is programmed and cleared quietly. Autophagy is a survival recycle until it fails. Membrane rupture, not swelling alone, marks irreversible injury.`,
  },
  "les-cell-3": {
    clinical: `A warm, red, swollen, painful shin after a skin break is acute inflammation. Redness and warmth follow arteriolar dilation from histamine, nitric oxide, and prostaglandins. Swelling follows plasma leak through endothelial gaps. Pain follows bradykinin and prostaglandins acting on nerves.

Neutrophils leave the vessel in order: margination, selectin rolling, integrin adhesion, then transmigration. Chemokines, C5a, and leukotriene B4 guide them. After the first day, macrophages clear debris and start repair if the stimulus is gone.

If the cause remains, the result is an abscess, a scar, or chronic inflammation with lymphocytes and macrophages.`,
    synthesis: `Each cardinal sign maps to a mediator. Each leukocyte step maps to an adhesion molecule or chemoattractant. Resolution requires removal of the stimulus and intact tissue architecture. Persistence of the stimulus changes the cell type and the outcome.`,
  },
  "les-cell-4": {
    clinical: `Neutropenia removes the early cellular response, so bacterial and fungal infection risk rises within hours. Antibody deficiency leaves extracellular bacteria and some toxins poorly controlled. T-cell deficiency impairs control of viruses and opportunistic organisms.

Innate defense is immediate and does not make antigen-specific memory. Adaptive defense takes days on first exposure, then memory makes the next encounter faster. Vaccines create that adaptive memory and usually need an innate signal to start the response.`,
    synthesis: `Innate speed and adaptive specificity work together. The missing arm predicts the infection: neutrophils for early bacteria and fungi, antibody for extracellular organisms, T cells for viruses and opportunistic pathogens.`,
  },
  "les-cell-5": {
    clinical: `Pressure overload enlarges cardiac myocytes: that is hypertrophy. Estrogen drive increases endometrial gland number: that is hyperplasia. Disuse, denervation, ischemia, or malnutrition shrink tissue: that is atrophy, largely by less protein synthesis and more ubiquitin–proteasome breakdown.

Bronchial squamous metaplasia in a smoker replaces one differentiated epithelium with another. It can reverse if smoking stops, and it can precede dysplasia. Barrett esophagus is intestinal metaplasia after long reflux. Dysplasia is disordered growth with atypia and is not yet invasion. Neoplasia is clonal and no longer under physiologic control.`,
    synthesis: `Use the precise word. Hypertrophy is larger cells. Hyperplasia is more cells. Atrophy is shrinkage. Metaplasia is a change of differentiated type. Dysplasia is atypia without invasion. Adaptation stays controlled. Neoplasia does not.`,
  },
  "les-cell-6": {
    clinical: `Carcinoma in situ stays above an intact basement membrane. Invasion through that membrane is the histologic step to invasive carcinoma. Most tumor cells then fail later in the cascade: they do not survive the circulation, or they cannot colonize a distant niche.

Grade describes how closely the tumor resembles its tissue of origin. Stage describes anatomic extent. For many carcinomas stage is the stronger prognosticator, but grade dominates in some tumors, including many central-nervous-system tumors and prostate Grade Group.`,
    synthesis: `Invasion of the basement membrane separates in situ carcinoma from invasive carcinoma. Metastasis is a sequence of detachment, breach, intravasation, survival, extravasation, and colonization. Grade and stage answer different questions.`,
  },
  "les-cell-7": {
    clinical: `Work the pedigree before quoting a risk. A father with the trait has two daughters, both affected, and two sons, neither affected. That pattern fits X-linked dominant inheritance: he passed his X chromosome to each daughter and his Y chromosome to each son. It does not fit ordinary autosomal dominant inheritance as cleanly, because male-to-male transmission is absent and every daughter is affected.

A different family has two unaffected parents and one affected child. That pattern fits autosomal recessive inheritance if both parents are carriers. Each later sibling then has a 25 percent chance of being affected, but only if both parents truly carry the allele.

A third family shows the trait in a grandmother, her daughter, and a grandson, with different severity. Autosomal dominant inheritance can do that when expressivity varies. If the grandmother's sons are unaffected and her daughters' sons are affected, reconsider X-linked inheritance. Mitochondrial inheritance is the pattern when an affected mother transmits the trait to every child and affected fathers transmit it to none.

Do not quote 50 percent or 25 percent until penetrance, expressivity, and a possible de novo mutation have been stated.`,
    synthesis: `Read the pedigree first. Autosomal dominant disease appears across generations. Autosomal recessive disease appears among siblings of carrier parents. X-linked disease shows no male-to-male transmission. Mitochondrial disease is transmitted by mothers to all children. Penetrance, expressivity, and de novo mutation modify every ratio.`,
  },
  "les-cv-1": {
    clinical: `Phase 0 of the ventricular action potential is rapid sodium entry. That upstroke sets how quickly the impulse conducts, so a wide QRS means ventricular depolarization is slow or out of step. Phase 2 is the plateau, when calcium entry is balanced by potassium exit. Phase 3 is potassium-driven repolarization and corresponds to the T wave. Nodal cells use a calcium upstroke, which is why nondihydropyridine calcium-channel blockers slow atrioventricular conduction.

Preload and afterload were defined in the hemodynamics lesson. Here they are used. More venous return increases end-diastolic stretch and, within limits, raises stroke volume. Higher aortic pressure raises the wall stress required to eject, so stroke volume falls unless contractility rises. On a pressure–volume loop, the width of the loop is stroke volume. In decompensated heart failure with reduced ejection fraction, extra volume raises filling pressure more than it raises stroke volume.`,
    synthesis: `The ventricular action potential explains the QRS and the T wave. Nodal calcium upstrokes explain why some blockers slow atrioventricular conduction. Stroke volume follows preload, afterload, and contractility. A flat Starling curve turns extra volume into congestion.`,
  },
  "les-cv-2": {
    clinical: `ST elevation in leads II, III, and aVF with reciprocal depression in aVL localizes to the inferior wall. The right coronary artery is the usual culprit, and the left circumflex is the alternative when that artery is dominant. Inferior infarction can involve nodal branches, so bradycardia and atrioventricular block are watched for.

Unstable angina is ischemia without a troponin rise. NSTEMI has a troponin rise without ST elevation that meets STEMI criteria. STEMI is occlusion with ST elevation or an equivalent, and reperfusion cannot wait for a later biomarker. Demand ischemia occurs when supply cannot meet a rise in oxygen need, without acute plaque thrombosis as the primary event.

Immediate goals are to recognize occlusion, relieve ischemia, and restore flow. Exact drug choices and time windows follow current pathways and supervised care.`,
    synthesis: `Name the wall from the leads, then name the artery that usually supplies it. Separate unstable angina, NSTEMI, and STEMI by troponin and the ECG. STEMI is a reperfusion emergency. Type 2 infarction is a supply-demand mismatch rather than primary plaque thrombosis.`,
  },
  "les-cv-3": {
    clinical: `Heart failure with reduced ejection fraction is an ejection fraction of 40 percent or less, often with a dilated ventricle. The mildly reduced band is 41 to 49 percent. Preserved ejection fraction is 50 percent or more, often with a stiff ventricle and hypertension, obesity, diabetes, or older age. These bands are teaching thresholds; confirm the current society cutoffs before applying a regimen.

Early sympathetic and renin–angiotensin activation supports output, then becomes harmful: fibrosis, remodeling, and arrhythmia follow. Disease-modifying therapy aims at that remodeling. Diuretics treat congestion. They are not the whole of foundational therapy.

The mechanism lesson before this one explained why a failing ventricle cannot use extra volume. This lesson places the phenotype bands and the treatment classes on that mechanism.`,
    synthesis: `Name the ejection-fraction band, then name whether the problem is a weak dilated pump or a stiff ventricle. Neurohormonal activation remodels the heart. Foundational therapy targets remodeling and congestion. Confirm current regimens rather than memorizing a dose from this lesson.`,
  },
  "les-cv-4": {
    clinical: `Shock is inadequate oxygen delivery relative to demand. Blood pressure is a clue, not the definition. Cardiogenic shock has a failing pump, high filling pressure, cool skin, and pulmonary congestion. Hypovolemic shock has lost volume, flat veins, and usually clear lungs. Distributive shock, including early sepsis, has low vascular tone and may start with warm skin. Obstructive shock, from tamponade, tension pneumothorax, or massive pulmonary embolism, blocks venous return or right-ventricular outflow.

A patient with pneumonia, warm skin, low blood pressure, and rising lactate fits distributive shock. Airway, breathing, and circulation are supported while the mechanism is treated. Fluid helps some of these states and harms others. Pressor names come after the bucket is named. Exact protocols are institutional.`,
    synthesis: `Classify shock by the broken physiology: pump, volume, tone, or obstruction. Skin temperature, neck veins, lung findings, lactate, and bedside ultrasound separate the buckets. Treat the mechanism. The wrong first fluid or pressor worsens a different phenotype.`,
  },
  "les-cv-5": {
    clinical: `The first question is stability. Hypotension, shock, ischemic chest pain, acute heart failure, or altered mentation means perfusion is already failing. The next move is urgent electrical therapy, not a long search for an uncommon mechanism name.

A wide regular tachycardia with a heart rate of 190 and a blood pressure of 70/40 is treated as ventricular tachycardia until proved otherwise. Do not send that patient for outpatient monitoring, and do not assume sinus tachycardia because the history is incomplete.

If the patient is stable, QRS width and regularity narrow the differential. A stable narrow-complex tachycardia may respond to vagal maneuvers and, when appropriate, an atrioventricular-nodal agent. Accessory-pathway concerns need expert review. Drug doses and energy settings follow current resuscitation guidance.`,
    synthesis: `Stability comes before the rhythm label. Unstable wide-complex tachycardia is a resuscitation priority and is treated as ventricular tachycardia until proved otherwise. Stable rhythms can be sorted by QRS width and regularity after perfusion is secure.`,
  },
  "les-cv-6": {
    clinical: `Aortic stenosis is fixed outflow obstruction and pressure overload of the left ventricle. The teaching symptom triad is syncope, angina, and dyspnea. The murmur is a crescendo-decrescendo systolic sound at the right upper sternal border that radiates to the carotids. The carotid upstroke is delayed because ejection is obstructed.

Aortic regurgitation sends blood back into the ventricle in diastole, widens the pulse pressure, and produces a diastolic decrescendo murmur. Mitral stenosis raises left-atrial pressure and causes pulmonary congestion; the murmur is a diastolic rumble, classically after rheumatic disease. Mitral regurgitation volume-loads the left atrium and left ventricle and produces a systolic murmur that radiates toward the axilla.

Physiology comes first. Echocardiography confirms severity in clinical care. A delayed carotid upstroke with exertional syncope points to aortic stenosis, not to mitral regurgitation, which does not obstruct left-ventricular outflow.`,
    synthesis: `Time the murmur against systole and diastole, then name the load. Stenosis is pressure overload behind the valve. Regurgitation is volume overload of the chamber that receives the leak. A delayed carotid upstroke belongs to aortic stenosis.`,
  },
  "les-cv-7": {
    clinical: `Most acute coronary syndromes begin when a plaque ruptures or erodes and thrombus occludes the artery. A stable plaque can narrow the lumen for years and still not cause sudden infarction. The dangerous plaque has a thin fibrous cap and a lipid-rich core. After disruption, platelets adhere and activate, fibrin stabilizes the plug, and flow falls.

Endothelial injury from lipids, smoking, hypertension, and diabetes lets monocytes enter the intima. Macrophages take up lipid and become foam cells. A fatty streak can progress to a fibrous plaque. Prevention acts on the injury and the lipids. Acute care acts on thrombosis and ischemia. Those two clocks are different, which is why a patient can have only moderate stenosis and still present with ST elevation.`,
    synthesis: `Atherosclerosis starts with endothelial injury, monocyte entry, and foam cells, then a fibrous plaque. Acute coronary thrombosis usually follows rupture or erosion of a vulnerable plaque, not gradual narrowing alone. Prevention and emergency reperfusion answer different parts of that sequence.`,
  },
  "les-cv-8": {
    clinical: `Pericardial fluid raises intrapericardial pressure. Once that pressure exceeds diastolic filling pressure, the chambers cannot fill. Stroke volume falls, cardiac output falls, and the result is obstructive shock. Diastolic pressures equalize when intrapericardial pressure dominates filling.

After penetrating chest trauma, hypotension, elevated jugular venous pressure, and muffled heart sounds raise tamponade. Pulsus paradoxus may be present. Tachycardia and vasoconstriction can hold the blood pressure up for a time, so a still-normal pressure does not exclude early tamponade. Relief of the pericardial pressure is the treatment of the obstruction. Fluids may support filling only while that relief is arranged.`,
    synthesis: `Tamponade is diastolic filling failure from high intrapericardial pressure. Output falls because the heart cannot fill, not because the muscle suddenly lost contractility. Beck’s triad is a bedside clue. Equalized diastolic pressures are the hemodynamic consequence.`,
  },
};
