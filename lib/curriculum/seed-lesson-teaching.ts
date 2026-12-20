/** Clinical and synthesis teaching for cell-molecular, cardiovascular, and respiratory seed lessons. */

export type SeedLessonTeaching = {
  clinical: string;
  synthesis: string;
};

export const SEED_LESSON_TEACHING: Record<string, SeedLessonTeaching> = {
  "les-cell-1": {
    clinical: `A newborn screen suggests cystic fibrosis, and the CFTR protein never reaches the apical membrane. The gene change may be small, but the failed step is trafficking. Giving a drug aimed at a missing catalytic residue would miss that step.

A child with recurrent fractures has a collagen glycine substitution. The triple helix cannot form normally, so bone is fragile even though the cell still makes collagen protein. The clinical problem is structure, not absent synthesis.

An adult with recurrent painful crises has hemoglobin that polymerizes when deoxygenated. The missense change altered the surface of the molecule. Translation happened. Folding into a working oxygen carrier did not.

If the laboratory reports a nonsense allele and no protein, ask whether nonsense-mediated decay removed the transcript. If it reports a splice-site allele, ask whether an exon was skipped. The counseling statement is incomplete until the failed step is named.`,
    synthesis: `Phenotype follows the molecule and the step that failed: synthesis, splicing, folding, trafficking, function, or clearance. Name the mutation class, then name the protein consequence, then name the clinical finding. Receptor class matters only after the protein change is known.`,
  },
  "les-cell-2": {
    clinical: `A completed myocardial infarct shows coagulative necrosis. The myocyte membranes have ruptured, so troponin is in the blood. Early ischemia can swell the same cells and still be reversible. Swelling alone does not prove death. The enzyme rise does.

A lymph node that is deleting useless lymphocytes shows apoptotic bodies and little inflammation. Those cells used caspases and were cleared by macrophages. Calling that process coagulative necrosis would predict the wrong tissue reaction.

A storage disease can begin when autophagy fails to recycle material the lysosome should have cleared. The cell is not necessarily necrotic. The finding is accumulated substrate, not an enzyme leak.`,
    synthesis: `Name the death pathway before naming the disease. Necrosis inflames and leaks enzymes. Apoptosis is programmed and cleared quietly. Autophagy is a survival recycle until it fails. Membrane rupture, not swelling alone, marks irreversible injury.`,
  },
  "les-cell-3": {
    clinical: `The same shin can be red for two different reasons. If the redness blanches and the skin is warm, arterioles have dilated. If the shin is also swollen, plasma has left through endothelial gaps. Pain means nerves have been sensitized. Naming the cardinal sign tells you which vascular event has already happened.

If neutrophils cannot leave the vessel, the tissue can be injured and still look quiet early, because the cellular phase never arrives. Leukocyte-adhesion failure is that problem: rolling or firm adhesion fails, so pus does not form normally.

If the skin break is closed and the architecture is intact, the inflammation can resolve. If bacteria remain walled off, the outcome is an abscess. If the tissue cannot be restored, the outcome is a scar. The later cell is a macrophage or a lymphocyte only after the neutrophil wave.`,
    synthesis: `Each cardinal sign maps to a mediator. Each leukocyte step maps to an adhesion molecule or chemoattractant. Resolution requires removal of the stimulus and intact tissue architecture. Persistence of the stimulus changes the cell type and the outcome.`,
  },
  "les-cell-4": {
    clinical: `A patient receiving chemotherapy becomes febrile with an absolute neutrophil count near zero. The infection risk is immediate, because innate cellular defense is missing. Waiting for an antibody titer does not replace that missing first response.

A child with absent B cells has recurrent infections with encapsulated bacteria. T-cell help and innate barriers may still be present. The missing product is antibody.

A patient with advanced T-cell deficiency develops a viral or opportunistic infection that antibody alone does not clear. The adaptive arm that recognizes infected cells is missing.

A vaccine works only if antigen reaches an adaptive clone and that clone leaves memory. The first dose is slow. The later dose is fast because memory already exists. Innate signals start the response. They do not themselves remember the antigen.`,
    synthesis: `Innate speed and adaptive specificity work together. The missing arm predicts the infection: neutrophils for early bacteria and fungi, antibody for extracellular organisms, T cells for viruses and opportunistic pathogens.`,
  },
  "les-cell-5": {
    clinical: `Aortic stenosis thickens the left ventricle. The myocytes are larger. That is hypertrophy. The same word does not fit an endometrium that has grown more glands under unopposed estrogen. That is hyperplasia.

A limb in a cast loses muscle bulk. The cells are smaller, mainly because protein synthesis falls and proteasome breakdown rises. That is atrophy.

A smoker’s bronchus lined by squamous epithelium has changed cell type. That is metaplasia, and it can reverse if the smoke stops. If the new epithelium then shows disordered maturation and atypia, the word becomes dysplasia. Invasion has still not occurred. A clone that grows without the original stimulus is neoplasia, even if the mass is small.`,
    synthesis: `Use the precise word. Hypertrophy is larger cells. Hyperplasia is more cells. Atrophy is shrinkage. Metaplasia is a change of differentiated type. Dysplasia is atypia without invasion. Adaptation stays controlled. Neoplasia does not.`,
  },
  "les-cell-6": {
    clinical: `A biopsy that shows carcinoma above an intact basement membrane is carcinoma in situ. The same tumor becomes invasive carcinoma once cells cross that membrane. That single histologic step changes stage and opens the route to nodes and distant organs.

Most cells that enter the circulation never form a metastasis. They die from shear, immune attack, or loss of anchorage. A distant colony means the cell survived every earlier step and found tissue that supports growth. Finding tumor cells in a node or a distant organ is therefore evidence of completed invasion and spread, not only of a large primary tumor.

Grade and stage answer different questions. A well-differentiated tumor can still be high stage if it has invaded and spread. A poorly differentiated tumor can be low stage if it is still localized. For many carcinomas stage is the stronger prognosticator. Grade dominates in some tumors, including many central-nervous-system tumors and prostate Grade Group.`,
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
    clinical: `A QRS of 160 milliseconds means ventricular muscle took too long to depolarize, or the two ventricles did not depolarize together. The upstroke that should have been fast sodium entry was slow or the impulse left the His–Purkinje path. The T wave is still the surface sign of repolarization, not of the QRS.

A patient in atrial fibrillation with a fast ventricular response is conducting through the AV node. Nodal phase 0 depends on calcium, which is why a nondihydropyridine calcium-channel blocker can slow that conduction. The same drug logic does not apply to ventricular phase 0.

On the ward, a patient with decompensated reduced ejection fraction receives a fluid bolus. End-diastolic volume rises, filling pressure rises, and the lungs congest. Stroke volume barely changes because the Starling curve is flat. The same bolus in a volume-depleted patient with a steep curve would raise stroke volume. Preload helped only while the ventricle could still use the stretch.`,
    synthesis: `The ventricular action potential explains the QRS and the T wave. Nodal calcium upstrokes explain why some blockers slow atrioventricular conduction. Stroke volume follows preload, afterload, and contractility. A flat Starling curve turns extra volume into congestion.`,
  },
  "les-cv-2": {
    clinical: `The inferior STEMI vignette is the application. Leads II, III, and aVF look at the inferior wall. Reciprocal depression in aVL supports that localization. The usual artery is the right coronary artery. A dominant circumflex can supply the same wall. Because nodal branches often arise from the right coronary artery, the rhythm strip matters as much as the ST segments.

A different patient has ischemic pain, a troponin rise, and ST depression without STEMI criteria. That is NSTEMI. Reperfusion is still urgent, but the pathway is not the same as immediate STEMI reperfusion. A third patient has ischemic pain and no troponin rise: unstable angina, until proven otherwise. A fourth has demand ischemia during sepsis and anemia, without a new plaque thrombosis as the main event.

In every case the first clinical job is to decide whether the artery is occluded now. Drug names and minute windows follow current pathways.`,
    synthesis: `Name the wall from the leads, then name the artery that usually supplies it. Separate unstable angina, NSTEMI, and STEMI by troponin and the ECG. STEMI is a reperfusion emergency. Type 2 infarction is a supply-demand mismatch rather than primary plaque thrombosis.`,
  },
  "les-cv-3": {
    clinical: `One patient has an ejection fraction of 30 percent, a dilated ventricle, and pulmonary edema. The band is reduced ejection fraction. A diuretic can relieve the congestion. It does not replace the drugs that interrupt remodeling.

Another patient has an ejection fraction of 60 percent, long-standing hypertension, and the same pulmonary edema. The band is preserved ejection fraction. The ventricle is stiff. Calling this a normal heart because the ejection fraction is normal misses the filling problem.

A third patient has an ejection fraction of 45 percent. That is the mildly reduced band. Do not force this patient into either neighboring label. Confirm the current cutoff and the current regimen before choosing therapy.

In each case, name the band, then name whether the ventricle is weak or stiff, then separate a congestion drug from a remodeling drug.`,
    synthesis: `Name the ejection-fraction band, then name whether the problem is a weak dilated pump or a stiff ventricle. Neurohormonal activation remodels the heart. Foundational therapy targets remodeling and congestion. Confirm current regimens rather than memorizing a dose from this lesson.`,
  },
  "les-cv-4": {
    clinical: `A patient with pneumonia has warm skin, a low blood pressure, and a rising lactate. The bucket is distributive shock. Fluid may be needed because dilated vessels have emptied the effective volume, and tone may need support after that. The same fluid bolus in a patient with a new anterior infarct, cool skin, high neck veins, and wet lungs worsens cardiogenic shock.

A patient stabbed in the chest has high neck veins, muffled sounds, and falling pressure. That is obstructive shock from tamponade until proven otherwise. Fluid can buy a short time. Drainage treats the obstruction.

Name the bucket from skin, veins, lungs, and the setting before naming a pressor. Lactate says tissues are underperfused. It does not choose the bucket.`,
    synthesis: `Classify shock by the broken physiology: pump, volume, tone, or obstruction. Skin temperature, neck veins, lung findings, lactate, and bedside ultrasound separate the buckets. Treat the mechanism. The wrong first fluid or pressor worsens a different phenotype.`,
  },
  "les-cv-5": {
    clinical: `The vignette at the end of this lesson is the unstable case: rate 190, wide regular QRS, blood pressure 70/40. Perfusion has already failed. The first priority is the synchronized cardioversion pathway. A longer rhythm differential comes after the pressure is supported.

A different patient has the same wide tachycardia and a blood pressure of 128/76, is talking, and has no chest pain. That patient is stable enough for a recorded ECG and expert review before electricity. Width still matters. Stability decides urgency.

A stable narrow regular tachycardia may stop with a vagal maneuver. An irregular wide tachycardia may be preexcited atrial fibrillation. A nodal blocker can be dangerous in that setting. Drug doses and shock energy follow current resuscitation guidance.`,
    synthesis: `Stability comes before the rhythm label. Unstable wide-complex tachycardia is a resuscitation priority and is treated as ventricular tachycardia until proved otherwise. Stable rhythms can be sorted by QRS width and regularity after perfusion is secure.`,
  },
  "les-cv-6": {
    clinical: `Aortic stenosis is fixed outflow obstruction and pressure overload of the left ventricle. The teaching symptom triad is syncope, angina, and dyspnea. The murmur is a crescendo-decrescendo systolic sound at the right upper sternal border that radiates to the carotids. The carotid upstroke is delayed because ejection is obstructed.

Aortic regurgitation sends blood back into the ventricle in diastole, widens the pulse pressure, and produces a diastolic decrescendo murmur. Mitral stenosis raises left-atrial pressure and causes pulmonary congestion; the murmur is a diastolic rumble, classically after rheumatic disease. Mitral regurgitation volume-loads the left atrium and left ventricle and produces a systolic murmur that radiates toward the axilla.

Physiology comes first. Echocardiography confirms severity in clinical care. A delayed carotid upstroke with exertional syncope points to aortic stenosis, not to mitral regurgitation, which does not obstruct left-ventricular outflow.`,
    synthesis: `Time the murmur against systole and diastole, then name the load. Stenosis is pressure overload behind the valve. Regurgitation is volume overload of the chamber that receives the leak. A delayed carotid upstroke belongs to aortic stenosis.`,
  },
  "les-cv-7": {
    clinical: `A patient with months of exertional angina has a stable plaque that narrows the lumen. Pain appears when demand rises and eases when demand falls. The plaque has not necessarily ruptured.

The same patient wakes with crushing pain and ST elevation. The new event is disruption plus thrombosis, not a sudden increase in the old stenosis percent. Angiography may later show only moderate narrowing at the culprit site, because the dangerous feature was cap rupture, not the tightest chronic stenosis.

Prevention lowers the chance that endothelium and lipids keep building plaque. Emergency care treats the thrombus and the ischemic muscle. A statin does not open an artery that is already occluded by fresh thrombus.`,
    synthesis: `Atherosclerosis starts with endothelial injury, monocyte entry, and foam cells, then a fibrous plaque. Acute coronary thrombosis usually follows rupture or erosion of a vulnerable plaque, not gradual narrowing alone. Prevention and emergency reperfusion answer different parts of that sequence.`,
  },
  "les-cv-8": {
    clinical: `After a stab wound, the blood pressure is 88/70, the neck veins are high, and the heart sounds are quiet. The pulse pressure is narrow because stroke volume has fallen. This is tamponade until the pericardium is shown to be empty. Drainage is the treatment of the obstruction.

A different patient has a large pericardial effusion, a blood pressure of 118/74, and new dyspnea. Compensation is still holding the pressure up. Equalization may already be present on catheter study even though frank hypotension has not arrived. Watching only for a low number misses early tamponade.

Pulsus paradoxus, when present, is an inspiratory fall in systolic pressure greater than 10 mm Hg. It supports the diagnosis. Its absence does not empty the pericardium. Fluid is a bridge only while drainage is arranged.`,
    synthesis: `Tamponade is diastolic filling failure from high intrapericardial pressure. Output falls because the heart cannot fill, not because the muscle suddenly lost contractility. Beck’s triad is a bedside clue. Equalized diastolic pressures are the hemodynamic consequence.`,
  },
  "les-pulm-1": {
    clinical: `Five mechanisms lower PaO2. Low inspired oxygen and hypoventilation keep the A-a gradient normal, because the lung can still equilibrate arterial blood with alveolar gas. Diffusion limitation, shunt, and V/Q mismatch widen the gradient.

A postoperative patient with atelectasis has low V/Q units. PaCO2 is not the main problem, and saturation rises when inspired oxygen is increased. True shunt, from flooded or fully unventilated alveoli, corrects incompletely on high oxygen. PE is the other pattern: ventilated alveoli with blocked perfusion, which raises dead space and usually lowers PaCO2 while redistributed flow widens the A-a gradient.

In the upright lung, zone 3 at the base has continuous flow because arterial and venous pressures both exceed alveolar pressure. Zone 1 at the apex can behave like dead space. Hypoxic vasoconstriction diverts blood away from poorly ventilated units and reduces, but does not abolish, the hypoxemia of V/Q mismatch.`,
    synthesis: `Name the hypoxemia mechanism with the A-a gradient and the oxygen response before naming the disease. Low inspired oxygen and hypoventilation keep the gradient normal. Shunt resists oxygen. Low V/Q usually improves with oxygen. Dead space wastes ventilation.`,
  },
  "les-pulm-2": {
    clinical: `A low FEV1/FVC ratio is obstruction. Asthma during an attack and COPD both show it, and the expiratory limb of the flow-volume loop is scooped.

A low FVC with a preserved ratio only suggests restriction. Poor effort and incomplete exhalation can do the same. A low TLC confirms restriction. If TLC is normal, restriction is the wrong label.

DLCO then separates the causes. It falls when alveolar surface is lost in emphysema or when the membrane is thick in interstitial disease. It is often preserved when restriction comes from the chest wall or respiratory muscles. A mixed disorder has both a low ratio and a low TLC. Do not force that patient into one label.`,
    synthesis: `Obstruction lowers FEV1/FVC. Restriction is a low TLC, not a low FVC alone. DLCO separates parenchymal disease from extrapulmonary restriction.`,
  },
  "les-pulm-3": {
    clinical: `An embolus turns ventilated alveoli into dead space. The patient hyperventilates, PaCO2 falls, and redistributed flow widens the A-a gradient. Clear lungs do not exclude PE, because the clot is in the vessel.

The right ventricle then faces a sudden rise in afterload. It dilates, stroke volume falls, and left-ventricular filling falls. High-risk PE is that sequence carried to hypotension: obstructive shock. Intermediate-risk PE can show right-ventricular strain without hypotension. Older labels such as massive PE are still heard; the physiologic fact is whether blood pressure and output have failed.

Infarction is less common than PE itself, because bronchial arteries and alveolar gas still supply oxygen. Pretest probability decides whether a D-dimer is useful. Do not invent a thrombolytic dose from this lesson.`,
    synthesis: `PE creates dead space and V/Q mismatch. A large clot pressure-overloads the right ventricle. Hypotension marks high-risk obstructive shock. Clear lungs do not remove PE from the differential.`,
  },
  "les-pulm-4": {
    clinical: `Cardiogenic edema is hydrostatic. Left-atrial pressure is high, and fluid crosses a barrier that is still relatively intact. Diuresis and treatment of the filling pressure address that mechanism.

ARDS is permeability injury. The barrier leaks protein-rich fluid, surfactant fails, alveoli collapse, compliance falls, and flooded or collapsed units become shunt. The Berlin teaching frame requires acute onset, bilateral opacities, hypoxemia on at least 5 cm H2O of PEEP or CPAP, and respiratory failure not fully explained by heart failure or fluid overload. Confirm the current definition before applying a cutoff.

Bilateral opacities after sepsis can still be cardiogenic. If the heart fully explains the fluid, the syndrome is not ARDS. Once the patient is ventilated, lung-protective settings limit stretch of the small aerated lung. Oxygen alone does not repair the shunt or the stiffness.`,
    synthesis: `Hydrostatic edema follows a high filling pressure. ARDS follows barrier injury, shunt, and low compliance. The Berlin frame needs timing, bilateral opacities, oxygenation on PEEP, and no full cardiac explanation.`,
  },
  "les-pulm-5": {
    clinical: `Both asthma and COPD lower FEV1/FVC. Asthma is inflamed, hyperresponsive, and often reversible after a bronchodilator. Type 2 inflammation is the classic path, not the only path. Remodeling can leave a persistent low FEV1 between attacks.

COPD, usually from smoking, is largely irreversible. Emphysema destroys alveolar walls, so recoil and DLCO fall. Chronic bronchitis is productive cough from airway inflammation. Alpha-1 antitrypsin deficiency produces panacinar emphysema, often basal and often in a younger adult.

In an exacerbation, titrate oxygen to a target, open the airway with bronchodilators, and use systemic steroids when indicated. Support ventilation if the patient is tiring or retaining CO2. Exact regimens follow current pathways.`,
    synthesis: `A low ratio names obstruction. Reversibility, history, and DLCO separate asthma from emphysema. Treat the flare by relieving obstruction and supporting gas exchange.`,
  },
  "les-pulm-6": {
    clinical: `pH names acidemia or alkalemia. PaCO2 and bicarbonate name the primary process. If the compensating value is not close to expected, a second primary process is present. Winter’s formula estimates the expected PaCO2 in metabolic acidosis; confirm the formula before bedside use.

A patient who is difficult to rouse after opioids, with pH 7.22, PaCO2 68, and HCO3 27, has acute respiratory acidosis from hypoventilation. The first action is to restore ventilation. Oxygen alone leaves the high PaCO2 untreated.

If the question is hypoxemia, use the A-a gradient. A normal gradient with a high PaCO2 fits hypoventilation. A wide gradient fits V/Q mismatch, shunt, or diffusion limitation.`,
    synthesis: `Read pH first, then the partner, then compensation. Incomplete compensation is a mixed disorder. The blood gas names the process. Restoring ventilation treats hypoventilation.`,
  },
  "les-pulm-7": {
    clinical: `A transudate follows Starling imbalance: high hydrostatic pressure in heart failure, or low oncotic pressure in cirrhosis and nephrotic syndrome. An exudate follows a leaky pleura or blocked lymphatics, as in pneumonia, malignancy, tuberculosis, embolism, or autoimmune disease. These are pleural forces, not the cardiac Frank–Starling curve.

Light’s criteria call the fluid an exudate if any one is met: protein ratio greater than 0.5, LDH ratio greater than 0.6, or pleural LDH greater than two-thirds of the upper limit of normal serum LDH. A protein ratio of 0.62 already classifies the fluid, even if LDH is pending. Confirm the laboratory limits in use.

After the fluid is an exudate, ask whether it is infected and whether it needs drainage. Pretest probability still decides who needs a tap.`,
    synthesis: `Transudates follow pressure or protein imbalance. Exudates follow pleural leak or lymphatic failure. Any one Light criterion marks an exudate.`,
  },
};
