import type { CellMolQuiz, CellMolTeaching } from "@/lib/curriculum/catalog/cell-mol-teaching";

export type PulmTeaching = CellMolTeaching;
export type PulmQuiz = CellMolQuiz;

export const PULM_TEACHING: Record<string, PulmTeaching> = {
  "y2-pulm-mech-ventil": {
    points: {
      "Elastic recoil":
        "Elastic recoil is the lung’s tendency to collapse inward. The chest wall tends to spring outward. Functional residual capacity is the volume where those two recoils balance. Fibrosis increases recoil and lowers compliance. Emphysema destroys elastic tissue, so recoil falls, the lung holds more air, and expiration becomes slow.",
      "Airway resistance":
        "Airway resistance is the pressure drop needed to drive a given flow. Most resistance sits in medium bronchi, not in the smallest airways, because small airways are arranged in parallel. Resistance raises the work of breathing without, by itself, lowering compliance. Bronchoconstriction, mucus, and dynamic collapse raise airway resistance, prolong expiration, and can cause wheeze.",
      "Time constants":
        "A time constant is resistance times compliance. A stiff lung has a short time constant, fills quickly, and needs a higher pressure for the same volume. In obstruction the time constant is long, the region empties slowly, and a short expiratory time leaves gas behind. That trapped gas creates auto-PEEP.",
      FRC:
        "Functional residual capacity is the volume left after a normal expiration. It is the oxygen reserve between breaths. Obesity, pregnancy, supine posture, and abdominal distension push the diaphragm up and lower FRC. A low FRC lets dependent airways close and makes desaturation fast during apnea.",
      "Work of breathing":
        "Work of breathing is the energy used to overcome elastic recoil and airway resistance. A stiff lung raises elastic work. Narrow airways raise resistive work. When demand exceeds the respiratory muscles, CO2 rises and ventilation fails even if oxygen is applied.",
    },
    clinical: {
      "Elastic recoil":
        "Lost recoil in emphysema traps air and slows expiration.",
      "Airway resistance":
        "Wheeze and a prolonged expiratory phase point to raised airway resistance from bronchoconstriction or mucus.",
      "Time constants":
        "A short expiratory time in obstruction leaves gas behind and creates auto-PEEP.",
      FRC:
        "Low FRC explains rapid desaturation after induction in pregnancy or obesity.",
      "Work of breathing":
        "Rising CO2 with fatigue means the work of breathing has exceeded muscle capacity.",
    },
    vignette:
      "A patient with severe emphysema is breathing at 28 breaths per minute. Expiration is unfinished when the next breath starts. Recoil is low, resistance is high, and the time constant is long, so gas is trapped. The trapped gas raises end-expiratory pressure and the work of the next inspiration.",
    summary:
      "Recoil and the chest wall set FRC. Resistance and compliance set how fast a region fills and empties. Work of breathing rises when the lung is stiff or the airways are narrow.",
    quiz: {
      stem: "Why does a long time constant cause gas trapping in obstructive lung disease?",
      choices: [
        "The region empties slowly, so expiration is unfinished before the next breath",
        "Compliance is zero, so no gas can enter the lung",
        "Airway resistance falls, so the lung empties before inspiration ends",
        "FRC rises only because the chest wall stops recoiling outward",
      ],
      correct: 0,
      explain:
        "Time constant is resistance times compliance. High resistance slows emptying, so the next breath begins before the previous volume has left.",
    },
  },
  "y2-pulm-control-breath": {
    points: {
      "Central/peripheral chemoreceptors":
        "Central chemoreceptors on the ventral medulla respond mainly to the pH of brain extracellular fluid, which falls when CO2 rises. Peripheral chemoreceptors in the carotid and aortic bodies respond to low PaO2, high PaCO2, and low pH. The carotid body is the main sensor of arterial hypoxemia.",
      "Hypercapnic drive":
        "A rise in PaCO2 is the strongest everyday stimulus to increase ventilation. The response is steep: a small CO2 rise produces a large rise in minute ventilation. Chronic CO2 retention blunts this response, so the patient depends more on other stimuli and can hypoventilate if given uncontrolled oxygen.",
      "Hypoxic drive":
        "Ventilation rises sharply when PaO2 falls below about 60 mm Hg. Above that range the hypoxic stimulus is weak. The teaching point is not that every patient with COPD breathes only because of hypoxia. Uncontrolled oxygen can still raise CO2 by worsening V/Q matching and the Haldane effect, so oxygen is titrated to a target rather than given without a ceiling when hypercapnia is a risk.",
      "Opiates depress drive":
        "Opioids reduce the brainstem response to CO2 and hypoxia. Respiratory rate and tidal volume fall, PaCO2 rises, and PaO2 falls. Sedation can appear before apnea. Support of ventilation comes before waiting for a late blood gas.",
      "Cheyne-Stokes":
        "Cheyne-Stokes breathing is a crescendo-decrescendo pattern of ventilation separated by apnea or hypopnea. Delayed circulation in heart failure makes the chemoreceptor loop overshoot. The finding points to unstable ventilatory control, often with low cardiac output.",
    },
    clinical: {
      "Central/peripheral chemoreceptors":
        "A falling pH from retained CO2 stimulates ventilation through central chemoreceptors.",
      "Hypercapnic drive":
        "Chronic CO2 retention can blunt the usual ventilatory response to a further CO2 rise.",
      "Hypoxic drive":
        "In a patient at risk of hypercapnia, oxygen is titrated to a saturation target rather than given without a ceiling.",
      "Opiates depress drive":
        "A somnolent patient after opioids with a slow respiratory rate needs ventilation supported.",
      "Cheyne-Stokes":
        "Crescendo-decrescendo breathing with pauses suggests unstable drive, often with heart failure.",
    },
    vignette:
      "After opioids, a patient is difficult to rouse and breathes 6 times per minute. PaCO2 is 68 mm Hg and pH is 7.22. The opioid has depressed the CO2 response. The first action is to support ventilation and reverse the drug effect under supervision, not to wait for the patient to wake.",
    summary:
      "Central chemoreceptors follow brain pH and CO2. Peripheral chemoreceptors detect hypoxemia. Opioids blunt both responses. Oxygen in patients at risk of hypercapnia is titrated, not given without a target.",
    quiz: {
      stem: "Which sensor is the main detector of a fall in arterial PaO2?",
      choices: [
        "Carotid-body peripheral chemoreceptors",
        "Medullary central chemoreceptors sensing oxygen directly",
        "Pulmonary stretch receptors alone",
        "Joint proprioceptors in the chest wall",
      ],
      correct: 0,
      explain:
        "Carotid-body chemoreceptors respond to low PaO2. Central chemoreceptors respond mainly to brain extracellular pH, which tracks CO2.",
    },
  },
  "y2-pulm-gas-exchange": {
    points: {
      "Fick law":
        "Fick’s law says gas diffusion is proportional to surface area and to the partial-pressure gradient, and inversely proportional to membrane thickness. Oxygen and carbon dioxide cross the alveolar-capillary membrane down their gradients. Thickening, as in fibrosis, or loss of area, as in emphysema, lowers diffusion.",
      "Exercise diffusion reserve":
        "At rest, blood usually equilibrates with alveolar oxygen before it leaves the capillary. Exercise shortens capillary transit time. A healthy lung still oxygenates that faster blood. A thickened membrane may oxygenate blood at rest and fail during exercise, which is diffusion limitation unmasked by shorter transit.",
      "Fibrosis diffusion limit":
        "Fibrosis thickens the alveolar-capillary membrane and reduces surface area. Oxygen equilibration takes longer. DLCO falls. Hypoxemia worsens with exercise because transit time falls while the membrane stays thick. CO2 is more soluble, so hypercapnia is a late finding.",
      "Shunt vs low V/Q":
        "Low V/Q means ventilation is reduced relative to perfusion; raising inspired oxygen still raises the oxygen content of that blood, so PaO2 usually improves. Mixing a small amount of shunted blood with oxygenated blood pulls arterial content down because the oxygenated blood is already near the flat top of the hemoglobin curve. Shunt is perfusion with no ventilation, so shunted blood never meets alveolar gas and hypoxemia barely moves on high inspired oxygen.",
      "A-a gradient components":
        "The alveolar-arterial oxygen gradient is PAO2 minus PaO2. PAO2 is approximately FiO2 times (atmospheric pressure minus water vapor) minus PaCO2 divided by the respiratory quotient. A normal A-a gradient with hypoxemia points to low inspired oxygen or hypoventilation. An elevated A-a gradient points to V/Q mismatch, shunt, or diffusion limitation.",
    },
    clinical: {
      "Fick law":
        "A thick or small gas-exchange surface lowers oxygen transfer.",
      "Exercise diffusion reserve":
        "Desaturation only during exercise can be diffusion limitation unmasked by faster capillary transit.",
      "Fibrosis diffusion limit":
        "Fibrosis lowers DLCO and causes exertional hypoxemia.",
      "Shunt vs low V/Q":
        "Hypoxemia that barely moves on high inspired oxygen suggests shunt rather than simple low V/Q.",
      "A-a gradient components":
        "A normal A-a gradient with a high PaCO2 points to hypoventilation.",
    },
    vignette:
      "After abdominal surgery a patient has SpO2 88% on room air. PaO2 is low, PaCO2 is not high, and the A-a gradient is elevated. Saturation rises to 97% on a high inspired oxygen fraction. That response fits low V/Q from atelectasis better than true shunt, which would correct incompletely.",
    summary:
      "Diffusion depends on area, gradient, and thickness. Low V/Q improves with oxygen. Shunt does not fully correct. The A-a gradient separates hypoventilation from lung causes of hypoxemia.",
    quiz: {
      stem: "Why does true shunt fail to correct fully when the patient breathes 100% oxygen?",
      choices: [
        "Shunted blood never meets alveolar gas, so raising FiO2 cannot oxygenate it",
        "Oxygen cannot dissolve in plasma even when FiO2 is 1.0",
        "Shunt raises the A-a gradient only when PaCO2 is low",
        "100% oxygen closes the shunt pathway and lowers mixed venous oxygen",
      ],
      correct: 0,
      explain:
        "Shunt is perfusion without ventilation. That blood bypasses alveoli, so a higher inspired oxygen fraction cannot fully restore arterial oxygen.",
    },
  },
  "y2-pulm-oxygen-delivery": {
    points: {
      "CaO2≈1.34×Hb×SaO2":
        "Arterial oxygen content is approximately 1.34 mL of oxygen per gram of hemoglobin, times hemoglobin concentration, times arterial saturation, plus a small dissolved amount. PaO2 is the dissolved tension. Content depends mainly on hemoglobin and saturation. A normal PaO2 with a low hemoglobin still means low oxygen content.",
      "DO2=CO×CaO2":
        "Oxygen delivery is cardiac output times arterial oxygen content. A falling output, a falling hemoglobin, or a falling saturation can each lower delivery. Tissues become hypoxic when delivery cannot meet demand, even if one of the three factors looks acceptable alone.",
      "Anemia vs hypoxia":
        "Anemia lowers oxygen content because there is less hemoglobin. PaO2 and saturation can be normal. Hypoxemia is a low PaO2. Hypoxia is inadequate oxygen at the tissue. An anemic patient can be hypoxic with a normal saturation. Transfusion decisions follow the clinical picture and current guidance, not a single number from this lesson.",
      "CO poisoning left shift teaching":
        "Carbon monoxide binds hemoglobin tightly, so less hemoglobin is available to carry oxygen, and it shifts the remaining dissociation curve to the left. The left shift holds oxygen on hemoglobin and impairs unloading in tissue. PaO2 can be normal because dissolved oxygen is unchanged. Pulse oximetry is unreliable. The patient needs high inspired oxygen and supervised care; hyperbaric decisions follow current protocols.",
      "Cyanide cellular hypoxia":
        "Cyanide blocks mitochondrial cytochrome oxidase, so cells cannot use oxygen. Arterial content and delivery can be intact while venous oxygen stays high and lactate rises. This is histotoxic hypoxia, not a low inspired oxygen or a shunt.",
    },
    clinical: {
      "CaO2≈1.34×Hb×SaO2":
        "A normal PaO2 does not prove normal oxygen content if hemoglobin is low.",
      "DO2=CO×CaO2":
        "Shock with anemia lowers delivery through both output and content.",
      "Anemia vs hypoxia":
        "Normal saturation with severe anemia can still leave tissues short of oxygen.",
      "CO poisoning left shift teaching":
        "Headache after smoke exposure with a normal PaO2 still requires a co-oximetry measurement.",
      "Cyanide cellular hypoxia":
        "High venous oxygen with lactic acidosis suggests cells are not using delivered oxygen.",
    },
    vignette:
      "A patient rescued from a house fire is confused. Pulse oximetry reads 99%, and the arterial PaO2 is normal. Hemoglobin is 14 g/dL. Carbon monoxide has occupied binding sites and shifted the curve left, so content and unloading are impaired even though dissolved PaO2 looks normal. Co-oximetry, not the pulse oximeter, measures that problem.",
    summary:
      "Content depends on hemoglobin and saturation. Delivery is output times content. Anemia, carbon monoxide, and cyanide each break a different step between the air and the mitochondrion.",
    quiz: {
      stem: "Why can PaO2 be normal in carbon monoxide poisoning?",
      choices: [
        "PaO2 measures dissolved oxygen, while carbon monoxide reduces bound oxygen and impairs unloading",
        "Carbon monoxide raises dissolved PaO2 above the inspired oxygen tension",
        "Pulse oximetry always reports the true oxygen content in carbon monoxide poisoning",
        "Carbon monoxide shifts the dissociation curve to the right and increases unloading",
      ],
      correct: 0,
      explain:
        "PaO2 is dissolved oxygen tension. Carbon monoxide lowers oxygen bound to hemoglobin and shifts the curve left, so content and tissue unloading fall while PaO2 can remain normal.",
    },
  },
  "y2-pulm-abg-advanced": {
    points: {
      "Delta gap":
        "In a high anion-gap acidosis, compare the rise in the anion gap with the fall in bicarbonate. If bicarbonate has fallen much less than the gap has risen, a metabolic alkalosis is also present. If bicarbonate has fallen much more, a normal-gap acidosis is also present. The delta comparison finds a second metabolic process.",
      "Osmolar gap":
        "The osmolar gap is measured osmolality minus calculated osmolality. A raised gap with a high anion-gap acidosis raises concern for a toxic alcohol. The gap can fall as the alcohol is metabolized into acids, so a normal gap later does not erase an earlier ingestion. Confirm the assay and the clinical pathway.",
      "Winters formula":
        "In metabolic acidosis, expected PaCO2 is approximately 1.5 times bicarbonate plus 8, with a range of about ±2 mm Hg. This is Winters’ formula, a teaching estimate. A lower PaCO2 means a concurrent respiratory alkalosis. A PaCO2 above the Winters estimate means ventilation is not compensating enough and a respiratory acidosis is also present.",
      "Metabolic alkalosis chloride":
        "Metabolic alkalosis is generated by loss of acid or gain of bicarbonate, and it is maintained by volume contraction, chloride depletion, or mineralocorticoid effect. Urine chloride is low when the kidney is conserving chloride, as after vomiting or remote diuretic use. Urine chloride stays high when mineralocorticoid excess or ongoing diuretic effect prevents that conservation.",
      "Compensation limits":
        "Compensation reduces the pH change; it does not fully normalize pH except in some chronic respiratory alkalosis teaching examples. Renal compensation for a respiratory disorder takes days. Respiratory compensation for a metabolic disorder begins within minutes. A pH that has moved the wrong way, or a compensation outside the expected range, is a mixed disorder until proved otherwise.",
    },
    clinical: {
      "Delta gap":
        "A bicarbonate higher than the anion-gap rise predicts reveals a hidden metabolic alkalosis.",
      "Osmolar gap":
        "A high anion-gap acidosis with an osmolar gap raises concern for a toxic alcohol.",
      "Winters formula":
        "A PaCO2 above the Winters estimate means ventilation is not compensating enough.",
      "Metabolic alkalosis chloride":
        "Low urine chloride fits chloride-responsive metabolic alkalosis after volume and chloride loss.",
      "Compensation limits":
        "A nearly normal pH with both PaCO2 and bicarbonate far from normal is a mixed disorder.",
    },
    vignette:
      "A patient with vomiting has pH 7.52, PaCO2 48 mm Hg, and bicarbonate 38 mEq/L. The alkalemia is metabolic, and the PaCO2 has risen as compensation. Urine chloride is low. The kidney is holding chloride because volume and chloride have been lost. The acid–base label comes before any replacement plan, and doses follow current guidance.",
    summary:
      "Read pH, then the primary process, then expected compensation. Delta gap and osmolar gap find hidden disorders. Compensation that is missing or excessive is a second process.",
    quiz: {
      stem: "In metabolic acidosis, a PaCO2 higher than the Winters estimate means what?",
      choices: [
        "Respiratory compensation is inadequate, so a respiratory acidosis is also present",
        "The patient has a pure respiratory alkalosis",
        "Bicarbonate must be normal",
        "The anion gap is always normal",
      ],
      correct: 0,
      explain:
        "Winters’ formula estimates the PaCO2 expected for a given bicarbonate. A higher PaCO2 means ventilation has not compensated adequately.",
    },
  },
  "y2-pulm-obstruct-restrict": {
    points: {
      "FEV1/FVC":
        "FEV1 is the volume exhaled in the first second. FVC is the total volume exhaled. Obstruction lowers FEV1 more than FVC, so the ratio falls. A reduced ratio is the spirometric hallmark of obstruction. The ratio can be normal or high in restriction because both volumes fall together.",
      TLC:
        "Total lung capacity is the volume at full inspiration. Restriction is defined by a low TLC, not by spirometry alone. A low FVC with a preserved ratio suggests restriction but does not prove it, because poor effort and obstruction with incomplete exhalation can also lower FVC. Lung volumes confirm the pattern.",
      "DLCO patterns":
        "DLCO measures gas transfer. It falls in emphysema because surface area is lost, in interstitial disease because the membrane is thick, and in pulmonary vascular disease and anemia. DLCO is often preserved in extrapulmonary restriction such as neuromuscular weakness or chest-wall deformity, where the lung itself can still transfer gas. DLCO can rise in alveolar hemorrhage.",
      "Flow-volume loops":
        "The flow-volume loop plots flow against volume. A flattened inspiratory limb suggests variable extrathoracic obstruction. Flattening of both limbs suggests fixed upper-airway obstruction. The loop shape adds information the numbers alone miss. A scooped expiratory loop supports obstruction, and a truncated loop supports restriction.",
      "Mixed disease":
        "Mixed disease has both a low FEV1/FVC and a low TLC. Combined emphysema and fibrosis can show this pattern, sometimes with a DLCO lower than either disease alone would suggest. Do not call the pattern simple restriction because the ratio looks less reduced than expected; volumes and DLCO settle it.",
    },
    clinical: {
      "FEV1/FVC":
        "A low FEV1/FVC is obstruction until volumes show otherwise.",
      TLC:
        "Restriction requires a low TLC, not only a low FVC.",
      "DLCO patterns":
        "A low DLCO with restriction favors parenchymal or vascular disease over isolated chest-wall weakness.",
      "Flow-volume loops":
        "A scooped expiratory loop supports obstruction; a truncated loop supports restriction.",
      "Mixed disease":
        "A low ratio plus a low TLC is mixed obstruction and restriction.",
    },
    vignette:
      "Spirometry shows FEV1 1.4 L, FVC 3.2 L, and FEV1/FVC 0.44. The ratio is low, so the pattern is obstructive. TLC is still needed if restriction or a mixed disorder is possible, and DLCO helps separate emphysema from asthma. The numbers describe the pattern; they do not by themselves name the disease.",
    summary:
      "Obstruction lowers FEV1/FVC. Restriction lowers TLC. DLCO and the flow-volume loop separate the common causes of those patterns.",
    quiz: {
      stem: "Which result is required to confirm restriction?",
      choices: [
        "A low total lung capacity",
        "A low FEV1/FVC ratio alone",
        "A high DLCO alone",
        "A normal FVC with a scooped expiratory loop",
      ],
      correct: 0,
      explain:
        "Restriction is a low total lung capacity. Spirometry can suggest it, but volumes confirm it.",
    },
  },
  "y2-pulm-asthma-path": {
    points: {
      "Type 2 inflammation":
        "In allergic asthma, inhaled antigen is presented to T helper 2 cells. IL-4 and IL-13 promote IgE. IL-5 recruits eosinophils. Mast cells release histamine, leukotrienes, and other mediators when IgE is cross-linked. The airway wall swells, mucus rises, and smooth muscle constricts. Not every asthma phenotype is eosinophilic, so the type 2 pathway is the classic teaching path, not the only path.",
      "Airway hyperresponsiveness":
        "Hyperresponsiveness means the airway narrows too easily to a stimulus that would barely affect a healthy airway: cold air, exercise, allergen, or irritant. Inflammation lowers the threshold. Smooth-muscle contraction then produces the reversible obstruction and the fall in FEV1.",
      Remodeling:
        "Repeated inflammation can thicken the basement membrane, enlarge smooth muscle, and increase mucus glands. Remodeling makes obstruction less fully reversible. A chronic severe patient can therefore have a persistent low FEV1 even between attacks.",
      Triggers:
        "Triggers include allergen, viral infection, exercise, cold air, smoke, and some drugs such as nonselective beta blockers or aspirin in susceptible patients. Name the trigger and the underlying airway disease as separate facts: the trigger starts an attack, and the hyperresponsive airway is why that trigger narrows the airway.",
      "Status mechanisms":
        "In a severe attack, widespread bronchoconstriction, mucosal edema, and mucus plugging raise resistance and trap gas. The patient hyperinflates, work of breathing rises, and CO2, which was low early from hyperventilation, begins to rise as the muscles tire. A normalizing or rising PaCO2 in a tiring asthmatic is a danger sign, not improvement.",
    },
    clinical: {
      "Type 2 inflammation":
        "Eosinophils and IgE fit the type 2 pathway, but their absence does not exclude asthma.",
      "Airway hyperresponsiveness":
        "Symptoms after a trivial trigger reflect a lowered threshold for airway narrowing.",
      Remodeling:
        "Incomplete recovery of FEV1 between attacks suggests remodeling.",
      Triggers:
        "Name the trigger and the underlying airway disease as separate facts.",
      "Status mechanisms":
        "A rising PaCO2 during a severe asthma attack means the patient is tiring.",
    },
    vignette:
      "A young adult with known asthma has audible wheeze, a prolonged expiratory phase, and peak flow well below baseline after a viral illness. Early on, PaCO2 is low because the patient is hyperventilating. If the patient later becomes quiet, confused, and the PaCO2 rises to 42 mm Hg, ventilation is failing. Oxygen, bronchodilation, and systemic steroids follow current acute-asthma guidance; this lesson does not set a dose.",
    summary:
      "Asthma is reversible obstruction from hyperresponsive, often inflamed airways. Remodeling can limit reversibility. In a severe attack, a rising PaCO2 is a sign of fatigue.",
    quiz: {
      stem: "During a severe asthma attack, what does a PaCO2 that has risen from 30 to 45 mm Hg usually mean?",
      choices: [
        "The patient is tiring and alveolar ventilation is falling",
        "The attack is ending because obstruction has resolved",
        "The patient has developed a primary metabolic alkalosis only",
        "Dead space has fallen to zero",
      ],
      correct: 0,
      explain:
        "Early asthma lowers PaCO2 by hyperventilation. A PaCO2 that rises toward or above normal during ongoing distress means ventilation is failing.",
    },
  },
  "y2-pulm-copd-path": {
    points: {
      "Protease imbalance":
        "Cigarette smoke and other irritants recruit neutrophils and macrophages. Those cells release proteases, including neutrophil elastase. Oxidants from smoke also impair antiprotease defenses. When proteases outweigh antiproteases, alveolar walls are digested. The result is emphysema: lost surface area, lost recoil, and air trapping.",
      "Pink puffer/blue bloater teaching caution":
        "Older labels described a thin, breathless patient with emphysema as a pink puffer and a hypoxemic, hypercapnic patient with chronic bronchitis as a blue bloater. Most patients mix both patterns. Use the labels only as historical extremes. Classify the patient by obstruction, gas exchange, exacerbation history, and comorbidities, not by a nickname.",
      "α1-AT":
        "Alpha-1 antitrypsin inhibits neutrophil elastase. Inherited deficiency leaves elastase unchecked, especially in the lower lobes, and causes panacinar emphysema, often at a younger age and sometimes with little smoking. Liver disease can coexist because the abnormal protein accumulates in hepatocytes. Suspect the deficiency when emphysema is early, basal, or out of proportion to smoke exposure.",
      "Exacerbation triggers":
        "COPD exacerbations are usually triggered by respiratory infection or air pollution. Airway inflammation and mucus increase, resistance rises, and gas trapping worsens. The patient becomes more breathless, and CO2 may rise. Treatment follows current exacerbation guidance. Controlled oxygen is used when hypercapnia is a risk, with a saturation target rather than unrestricted oxygen.",
      "Cor pulmonale":
        "Chronic hypoxemia constricts pulmonary arterioles. Sustained pulmonary hypertension pressure-overloads the right ventricle. The ventricle hypertrophies and may fail: raised jugular venous pressure, edema, and a loud pulmonic component of S2. Cor pulmonale is right-heart failure caused by lung disease, not primary left-heart failure.",
    },
    clinical: {
      "Protease imbalance":
        "Smoke-driven protease injury destroys alveolar walls and lowers recoil.",
      "Pink puffer/blue bloater teaching caution":
        "Do not force a mixed COPD patient into one historical nickname.",
      "α1-AT":
        "Basal emphysema in a younger adult raises suspicion for alpha-1 antitrypsin deficiency.",
      "Exacerbation triggers":
        "A sudden rise in dyspnea, sputum, and wheeze after an infection is an exacerbation.",
      "Cor pulmonale":
        "Edema and raised neck veins in advanced COPD can be right-heart failure from pulmonary hypertension.",
    },
    vignette:
      "A 48-year-old with little smoking history has progressive dyspnea. CT shows basal panacinar emphysema. The distribution and the age fit alpha-1 antitrypsin deficiency better than ordinary smoking-related centrilobular emphysema, which is usually upper-lobe predominant. Confirmation is a laboratory assay, not the nickname pink puffer.",
    summary:
      "COPD combines irreversible obstruction with emphysema, chronic bronchitis, or both. Protease injury destroys alveoli. Alpha-1 antitrypsin deficiency is the genetic form. Chronic hypoxemia can cause cor pulmonale.",
    quiz: {
      stem: "Why does alpha-1 antitrypsin deficiency cause emphysema?",
      choices: [
        "Uninhibited neutrophil elastase digests alveolar walls",
        "Excess antiprotease thickens the alveolar membrane",
        "The deficiency blocks all airway smooth-muscle relaxation only during sleep",
        "Alpha-1 antitrypsin deficiency causes only reversible asthma",
      ],
      correct: 0,
      explain:
        "Alpha-1 antitrypsin inhibits elastase. Without it, elastase destroys alveolar walls and produces panacinar emphysema.",
    },
  },
  "y2-pulm-ild": {
    points: {
      "Usual interstitial pneumonia":
        "Usual interstitial pneumonia is the histologic and radiographic pattern of idiopathic pulmonary fibrosis. It is patchy, subpleural, and basal, with fibroblastic foci and honeycombing. The lung is stiff. Do not diagnose idiopathic pulmonary fibrosis from the word fibrosis alone; the UIP pattern and the exclusion of known causes are both required. Confirm current diagnostic criteria.",
      "Exposure-related":
        "Hypersensitivity pneumonitis follows repeated inhalation of an organic antigen, such as mold or bird protein. The immune response inflames small airways and interstitium. Removing the exposure is part of treatment. Occupational dusts such as asbestos and silica cause fibrotic pneumoconioses with their own imaging patterns. The exposure history is part of the mechanism.",
      "Sarcoid granulomas":
        "Sarcoidosis forms noncaseating granulomas. Pulmonary disease often involves lymphatics along bronchovascular bundles and the upper and mid zones, with bilateral hilar lymphadenopathy. Granulomas can resolve or progress to fibrosis. Caseation points away from sarcoid and toward infection such as tuberculosis.",
      "Restrictive PFTs":
        "Interstitial fibrosis lowers compliance, so TLC and FVC fall. FEV1 falls too, but the FEV1/FVC ratio is preserved or high. This is restriction. Effort and lung volumes still need to be adequate before the pattern is accepted.",
      "Hypoxemia mechanisms":
        "ILD causes hypoxemia mainly by V/Q mismatch and, when the membrane is thick and transit is fast, by diffusion limitation. Shunt is less dominant than in alveolar filling. DLCO falls. Desaturation on walking is often more obvious than the resting saturation.",
    },
    clinical: {
      "Usual interstitial pneumonia":
        "Basal subpleural honeycombing fits a UIP pattern.",
      "Exposure-related":
        "Symptoms linked to birds, mold, or a workplace dust make exposure part of the diagnosis.",
      "Sarcoid granulomas":
        "Noncaseating granulomas and bilateral hilar nodes fit sarcoidosis.",
      "Restrictive PFTs":
        "Low TLC with a preserved FEV1/FVC ratio is the restrictive pattern of ILD.",
      "Hypoxemia mechanisms":
        "Exertional desaturation with a low DLCO fits impaired interstitial gas transfer.",
    },
    vignette:
      "A 68-year-old has dry cough, fine bibasilar crackles, and clubbing. Spirometry shows a preserved FEV1/FVC ratio with a low FVC. TLC is low and DLCO is low. HRCT shows subpleural basal honeycombing. The physiology is restriction with impaired gas transfer, and the imaging pattern is UIP. Idiopathic pulmonary fibrosis remains a diagnosis made after known causes are excluded.",
    summary:
      "ILD stiffens the lung and lowers DLCO. UIP, exposure-related disease, and sarcoidosis are separated by imaging, histology, and history. Hypoxemia is mainly V/Q mismatch and diffusion limitation.",
    quiz: {
      stem: "Which physiologic pattern is typical of fibrotic interstitial lung disease?",
      choices: [
        "Low TLC, preserved or high FEV1/FVC, and low DLCO",
        "Low FEV1/FVC with a high TLC and high DLCO",
        "Normal spirometry and a rising DLCO as the only finding",
        "Obstruction that fully reverses after one bronchodilator dose",
      ],
      correct: 0,
      explain:
        "Fibrotic ILD restricts lung volumes and impairs gas transfer, so TLC and DLCO fall while the FEV1/FVC ratio is preserved or high.",
    },
  },
  "y2-pulm-pe-path": {
    points: {
      "Dead space rise":
        "An embolus occludes pulmonary arterial flow while the alveoli beyond it are still ventilated. Those units become alveolar dead space: ventilation without perfusion. Physiologic dead space rises. The patient often hyperventilates, so PaCO2 falls. Hypoxemia comes mainly from V/Q mismatch in the remaining lung, where blood flow is redistributed.",
      "RV afterload":
        "Obstruction and hypoxic vasoconstriction raise pulmonary vascular resistance. The right ventricle faces a sudden rise in afterload. A thin-walled RV dilates, stroke volume falls, and left-ventricular filling falls. High-risk PE is this obstructive shock: hypotension from acute RV failure. Intermediate-risk PE can show RV strain without hypotension.",
      "West zones shift":
        "In the upright lung, zone 1 has alveolar pressure higher than arterial pressure, so flow is minimal. Embolism and low pulmonary arterial pressure can enlarge high-V/Q or dead-space regions. Redistributed flow to the remaining vessels worsens V/Q matching and contributes to hypoxemia.",
      "Infarct uncommon reasons":
        "Pulmonary infarction is uncommon because the lung has three oxygen sources: pulmonary arteries, bronchial arteries, and alveolar gas. Most emboli cause ischemia without infarction. Infarction is more likely when bronchial flow is also poor, as in shock or left-heart failure, and it produces pleuritic pain and sometimes hemoptysis.",
      "Chronic CTEPH":
        "Most emboli resolve. In chronic thromboembolic pulmonary hypertension, organized thrombus narrows pulmonary arteries and secondary vascular remodeling raises resistance. Dyspnea persists after the acute event. The mechanism is chronic obstruction plus a small-vessel vasculopathy, not a new acute clot alone.",
    },
    clinical: {
      "Dead space rise":
        "Sudden dyspnea with a low PaCO2 and an elevated A-a gradient fits dead space and V/Q mismatch.",
      "RV afterload":
        "Hypotension after acute PE is obstructive shock from right-ventricular failure.",
      "West zones shift":
        "Lost perfusion enlarges dead-space regions and redistributes flow.",
      "Infarct uncommon reasons":
        "Pleuritic pain and hemoptysis suggest infarction, which is less common than PE without infarction.",
      "Chronic CTEPH":
        "Dyspnea that persists months after PE raises concern for chronic thromboembolic disease.",
    },
    vignette:
      "Three days after hip surgery, a patient becomes suddenly breathless. Lungs are clear, heart rate is 118, SpO2 is 90%, and blood pressure is 86/54 mm Hg. The clot has created dead space and a sudden rise in RV afterload. Hypotension makes this high-risk PE. Stabilization and the diagnostic pathway follow current guidance; the physiologic first fact is obstructive shock, not pneumonia.",
    summary:
      "PE creates dead space and V/Q mismatch. A large clot pressure-overloads the right ventricle. Infarction is uncommon because bronchial arteries and alveolar gas still supply oxygen. Unresolved clot can become chronic thromboembolic pulmonary hypertension.",
    quiz: {
      stem: "What makes high-risk pulmonary embolism a form of obstructive shock?",
      choices: [
        "Acute right-ventricular pressure overload lowers left-ventricular filling and cardiac output",
        "The embolus primarily destroys alveolar walls and causes emphysema",
        "Dead space raises PaCO2 so high that the left ventricle dilates",
        "Pulmonary infarction always occurs and bleeds into the airway",
      ],
      correct: 0,
      explain:
        "A large embolus raises pulmonary vascular resistance. The right ventricle fails, left-ventricular filling falls, and cardiac output drops.",
    },
  },
  "y2-pulm-ards-path": {
    points: {
      "Diffuse alveolar damage":
        "ARDS begins with injury to the alveolar-capillary barrier. Neutrophils and protein-rich fluid enter the alveolus. Type I cells are lost, hyaline membranes form, and surfactant is inactivated. This histologic pattern is diffuse alveolar damage. The barrier leak, not a high left-atrial pressure, floods the airspace.",
      Shunt:
        "Alveoli filled with edema fluid or collapsed are perfused but not ventilated. That is shunt. Arterial hypoxemia is severe and responds incompletely to oxygen. The A-a gradient is wide. Positive pressure can recruit some collapsed units, which is why PEEP is used, but shunt physiology remains the gas-exchange problem.",
      "Low compliance":
        "Edema, lost surfactant, and collapsed alveoli make the lung stiff. Compliance falls. The same tidal volume needs a higher pressure. A large tidal volume in a small remaining aerated lung overdistends those units. That is the mechanical reason ventilation must limit volume and pressure.",
      "Berlin criteria conceptual":
        "The Berlin teaching frame for ARDS is acute onset within one week, bilateral opacities not fully explained by effusion, collapse, or nodules, respiratory failure not fully explained by cardiac failure or fluid overload, and impaired oxygenation while receiving at least 5 cm H2O of PEEP or CPAP. Severity bands use PaO2/FiO2. Confirm the current definition before using a number clinically. A low PaO2/FiO2 alone is not the whole definition.",
      "Lung-protective rationale":
        "The aerated lung in ARDS is small. A conventional large tidal volume overdistends it, and repeated opening and closing injures it. Lung-protective ventilation uses a low tidal volume scaled to predicted body weight and limits plateau pressure. PEEP helps keep recruited lung open. Exact targets follow current protocols; the rationale is to reduce ventilator-induced lung injury.",
    },
    clinical: {
      "Diffuse alveolar damage":
        "Protein-rich alveolar edema after sepsis is permeability injury, not hydrostatic overflow.",
      Shunt:
        "Severe hypoxemia that improves only partly with oxygen fits shunt.",
      "Low compliance":
        "High plateau pressure for a modest tidal volume means the respiratory system is stiff.",
      "Berlin criteria conceptual":
        "Bilateral opacities, acute hypoxemia on at least 5 cm H2O PEEP, and no full cardiac explanation fit the Berlin teaching frame.",
      "Lung-protective rationale":
        "Low tidal volume protects the small aerated lung from overdistension.",
    },
    vignette:
      "Two days after septic shock, a patient needs intubation. The chest radiograph shows bilateral opacities. PaO2/FiO2 is 140 on PEEP of 10 cm H2O. Echo does not show a cardiac cause that fully explains the edema. The physiology is permeability edema, shunt, and low compliance. Ventilation aims to oxygenate while limiting stretch. Confirm current ARDS criteria and ventilator targets in clinical care.",
    summary:
      "ARDS is diffuse alveolar damage with permeability edema, shunt, and low compliance. The Berlin frame requires timing, imaging, oxygenation on PEEP, and exclusion of a full cardiac explanation. Lung-protective ventilation limits stretch of the small aerated lung.",
    quiz: {
      stem: "Why does ARDS lower lung compliance?",
      choices: [
        "Edema, surfactant dysfunction, and alveolar collapse stiffen the lung",
        "Airway resistance falls to zero, so the lung becomes easier to inflate",
        "The chest wall becomes the only cause of hypoxemia",
        "Dead space rises and compliance therefore rises",
      ],
      correct: 0,
      explain:
        "Alveolar flooding, inactive surfactant, and collapse reduce the volume gained for a given pressure, so compliance falls.",
    },
  },
  "y2-pulm-pleural-path": {
    points: {
      "Starling forces":
        "Pleural fluid forms when hydrostatic pressure drives fluid out of pleural vessels and oncotic pressure holds it back. Heart failure raises pulmonary venous and capillary hydrostatic pressure, so more fluid enters the pleural space. Low plasma oncotic pressure, as in nephrotic syndrome, also favors transudation. These are Starling forces in the pleura, not the cardiac Frank–Starling curve.",
      "Lymphatic drainage":
        "Pleural lymphatics remove fluid and protein. If formation exceeds drainage, fluid accumulates. If lymphatics are blocked by tumor or fibrosis, protein-rich fluid remains and the effusion behaves as an exudate even without a large hydrostatic change.",
      "Exudate mechanisms":
        "An exudate forms when pleural vessels become leaky or lymphatics fail. Pneumonia inflames the adjacent pleura. Malignancy can invade the pleura or obstruct lymphatics. Tuberculosis and autoimmune pleuritis also raise permeability. Light’s criteria classify an effusion as an exudate if any one is met: pleural-fluid protein divided by serum protein greater than 0.5, pleural-fluid LDH divided by serum LDH greater than 0.6, or pleural-fluid LDH greater than two-thirds of the upper limit of normal serum LDH. Confirm the laboratory limits in use.",
      "Empyema stages":
        "A parapneumonic effusion can start as free-flowing exudate. Bacterial invasion produces pus, or empyema. Fibrin then loculates the fluid so a single drain may not empty it. An organized peel can trap the lung. The stage decides whether antibiotics alone, drainage, or surgical drainage is required. The procedure choice follows current pleural guidance.",
      "Pneumothorax physiology":
        "Air in the pleural space uncouples the lung from the chest wall, so the lung recoils inward. A simple pneumothorax lowers ipsilateral ventilation. Tension pneumothorax adds rising pleural pressure that collapses the lung, shifts the mediastinum, and obstructs venous return. Hypotension with tracheal deviation and absent breath sounds is obstructive shock until the pressure is released.",
    },
    clinical: {
      "Starling forces":
        "A transudate in heart failure follows high hydrostatic pressure.",
      "Lymphatic drainage":
        "A protein-rich effusion with blocked lymphatics can persist despite a normal hydrostatic pressure.",
      "Exudate mechanisms":
        "Any one Light criterion is enough to call the fluid an exudate.",
      "Empyema stages":
        "Loculated pleural fluid may not drain through one tube.",
      "Pneumothorax physiology":
        "Tension pneumothorax obstructs venous return and causes shock.",
    },
    vignette:
      "A patient with pneumonia has a new pleural effusion. Pleural-fluid protein divided by serum protein is 0.62. The other Light values are not yet back. That single ratio already meets Light’s criteria for an exudate. The next questions are whether the fluid is infected and whether it is free-flowing or loculated. Calling it a transudate because only one criterion is known would be wrong.",
    summary:
      "Transudates follow Starling imbalance. Exudates follow leaky pleura or blocked lymphatics. Any one Light criterion marks an exudate. Tension pneumothorax is obstructive shock.",
    quiz: {
      stem: "How many of Light’s criteria must be met to classify pleural fluid as an exudate?",
      choices: [
        "Any one of the three criteria",
        "All three criteria at the same time",
        "Only a low pleural glucose, regardless of protein and LDH",
        "None, because Light’s criteria apply only to transudates",
      ],
      correct: 0,
      explain:
        "Light’s criteria classify fluid as an exudate when any one of the protein ratio, LDH ratio, or pleural LDH threshold is exceeded.",
    },
  },
  "y2-pulm-sleep-resp": {
    points: {
      "OSA collapsibility":
        "In obstructive sleep apnea the upper airway narrows or closes during sleep because dilator muscles relax and tissue pressure or anatomy favors collapse. Effort continues, but airflow falls. Each obstruction drops saturation and ends with an arousal that restores tone. The daytime result is sleepiness from fragmented sleep.",
      "Loop gain":
        "Loop gain is how strongly ventilation responds to a change in CO2. A high loop gain makes the controller overshoot: hyperventilation drives CO2 down, then ventilation undershoots into apnea. High loop gain contributes to unstable breathing and can coexist with a collapsible airway.",
      OHS:
        "Obesity hypoventilation is daytime hypercapnia in a patient with obesity when other causes of hypoventilation do not fully explain the CO2 retention. The chest wall and abdomen lower compliance and FRC, work of breathing rises, and the CO2 response can be blunted. Many patients also have obstructive sleep apnea. Awake hypercapnia is the feature that separates obesity hypoventilation from OSA alone.",
      "Hypoxemia/hypercapnia nights":
        "Arousals restore airflow, and gases recover until the next event. Repeated cycles produce intermittent hypoxemia. Morning headache or daytime sleepiness can be the waking clue to nocturnal CO2 retention. During obstruction, ventilation falls, so nocturnal desaturation tracks the periods of reduced airflow as PaO2 falls.",
      "CV sequelae":
        "Each arousal raises sympathetic tone. Intermittent hypoxemia and surges in blood pressure promote hypertension and strain the right heart when hypoxemia is sustained. Treating the obstructed airway reduces these repetitive loads. Device choice follows current sleep guidance.",
    },
    clinical: {
      "OSA collapsibility":
        "Witnessed apneas with continued respiratory effort fit obstruction rather than absent drive.",
      "Loop gain":
        "Overshooting ventilation and recurrent central pauses suggest high loop gain.",
      OHS:
        "Awake hypercapnia in obesity is obesity hypoventilation, not OSA alone.",
      "Hypoxemia/hypercapnia nights":
        "Nocturnal desaturation tracks the periods of reduced airflow.",
      "CV sequelae":
        "Resistant hypertension with loud snoring should prompt evaluation for sleep apnea.",
    },
    vignette:
      "A patient with obesity falls asleep at work. The partner reports loud snoring and pauses in breathing, during which the chest still moves. Awake PaCO2 is 50 mm Hg and bicarbonate is elevated. The airway is collapsing in sleep, and daytime hypoventilation is also present. OSA alone would not explain the awake CO2 retention. CPAP or other support follows a sleep evaluation and current guidance.",
    summary:
      "OSA is recurrent upper-airway collapse during sleep. High loop gain destabilizes breathing. Obesity hypoventilation adds awake hypercapnia. Nocturnal gas exchange and cardiovascular load follow the obstructed breaths.",
    quiz: {
      stem: "What finding separates obesity hypoventilation from obstructive sleep apnea alone?",
      choices: [
        "Awake hypercapnia",
        "Snoring without any change in carbon dioxide while awake or asleep",
        "A low bicarbonate with chronic respiratory alkalosis",
        "Normal sleep and no daytime sleepiness",
      ],
      correct: 0,
      explain:
        "Obesity hypoventilation includes daytime hypercapnia. OSA can cause nocturnal events without awake CO2 retention.",
    },
  },
  "y2-pulm-lung-cancer": {
    points: {
      "Central vs peripheral types":
        "Squamous-cell carcinoma and small-cell carcinoma usually arise centrally, near the hilum, from bronchial epithelium. Adenocarcinoma and large-cell carcinoma are more often peripheral. Central tumors cause cough, hemoptysis, and obstruction. Peripheral tumors may be silent until they invade pleura or chest wall.",
      "Driver mutations conceptual":
        "Some lung adenocarcinomas are driven by a single altered signaling gene, such as EGFR or an ALK rearrangement. The mutant protein keeps a growth pathway switched on. Identifying the driver matters because a targeted drug can block that pathway. Testing practice and drug choice follow current oncology guidance. This lesson teaches the idea of a driver, not a regimen.",
      "SVC syndrome":
        "The superior vena cava is thin-walled and can be compressed by a central tumor or nodes. Venous return from the head, arms, and upper chest is obstructed. The face and arms swell, neck veins distend, and collateral veins appear on the chest. Airway compromise can coexist if the same mass narrows the trachea.",
      "Paraneoplastic PTH-rp/ACTH/SIADH":
        "Squamous-cell carcinoma can secrete parathyroid hormone–related peptide and cause hypercalcemia. Small-cell carcinoma can secrete ACTH and cause Cushing syndrome, or antidiuretic hormone and cause hyponatremia from SIADH. The hormone effect is remote from the tumor mass. A new electrolyte or endocrine syndrome in a smoker is a clue to look for lung cancer.",
      "Staging idea":
        "Stage describes how far the cancer has spread: the primary tumor, regional nodes, and distant metastases. Stage guides whether local treatment or systemic treatment is the frame. Histology comes first, because small-cell and non-small-cell cancers are staged and treated differently. Exact stage groupings follow the current staging system.",
    },
    clinical: {
      "Central vs peripheral types":
        "Hemoptysis and a hilar mass fit a central tumor such as squamous or small-cell carcinoma.",
      "Driver mutations conceptual":
        "A driver mutation identifies a pathway that a targeted drug may block.",
      "SVC syndrome":
        "Facial swelling and dilated chest-wall veins suggest superior vena cava obstruction.",
      "Paraneoplastic PTH-rp/ACTH/SIADH":
        "Hypercalcemia with a lung mass suggests squamous carcinoma and PTH-related peptide.",
      "Staging idea":
        "Spread to nodes or distant organs changes stage and the treatment frame.",
    },
    vignette:
      "A smoker has facial swelling, arm edema, and dilated veins across the chest. Imaging shows a large central mass narrowing the superior vena cava. The venous obstruction explains the swelling. Tissue diagnosis is still required before treatment, and airway safety comes before a staging discussion if stridor is present.",
    summary:
      "Central tumors are typically squamous or small-cell; adenocarcinoma is often peripheral. Driver mutations mark targetable pathways. SVC syndrome is venous obstruction. Paraneoplastic hormones produce hypercalcemia, Cushing syndrome, or SIADH.",
    quiz: {
      stem: "Which lung cancers most often arise centrally?",
      choices: [
        "Squamous-cell carcinoma and small-cell carcinoma",
        "Adenocarcinoma only, and never small-cell carcinoma",
        "Only tumors that secrete PTH-related peptide from a peripheral scar",
        "Mesothelioma of the pleura, which begins inside a central bronchus",
      ],
      correct: 0,
      explain:
        "Squamous-cell and small-cell carcinomas are typically central. Adenocarcinoma is more often peripheral.",
    },
  },
  "y2-pulm-pneumonia-path": {
    points: {
      "Aspiration vs inhalation":
        "Most bacterial pneumonia follows microaspiration of organisms that have colonized the oropharynx. Inhalation of aerosol, as with some viruses and atypical bacteria, is a different route. Hematogenous seeding is less common. Impaired consciousness, dysphagia, and a weak cough increase aspiration.",
      "Alveolar filling":
        "Once organisms reach the alveolus, neutrophils and exudate fill the airspace. Filled alveoli are perfused but not ventilated, so they act as shunt units. Compliance falls locally, crackles appear, and the radiograph shows consolidation. Hypoxemia follows from that shunt-like physiology.",
      "Lobar vs broncho":
        "Lobar pneumonia fills contiguous alveoli through pores of Kohn and can occupy a whole lobe, classically with pneumococcus. Bronchopneumonia starts in bronchi and patches of surrounding alveoli, often in dependent lobes, and is more patchy. The pattern is a clue, not a guaranteed organism.",
      "Host defenses mucociliary":
        "Mucus traps particles, and cilia move that mucus upward to be swallowed or coughed out. Cough, alveolar macrophages, and antibody back up that barrier. Smoking, viral injury, and intubation impair clearance, so organisms that reach the lower airway are more likely to establish infection.",
      "Complications abscess/empyema":
        "Necrosis of consolidated lung can cavitate into an abscess, especially with aspiration of anaerobes. Infection can cross into the pleural space and form a parapneumonic effusion or empyema. Persistent fever after antibiotics should prompt a search for these complications.",
    },
    clinical: {
      "Aspiration vs inhalation":
        "Pneumonia after witnessed aspiration starts from oropharyngeal organisms entering the lung.",
      "Alveolar filling":
        "Consolidation creates shunt-like units and hypoxemia.",
      "Lobar vs broncho":
        "A dense lobar opacity and patchy dependent opacities are different anatomic patterns.",
      "Host defenses mucociliary":
        "Smoking impairs ciliary clearance and raises pneumonia risk.",
      "Complications abscess/empyema":
        "Fever that persists with a pleural collection suggests empyema.",
    },
    vignette:
      "A patient with fever, rusty sputum, and dullness at the right base has bronchial breath sounds and a lobar opacity. Alveoli in that lobe are filled with exudate, so blood passing through them is not oxygenated. The hypoxemia is local shunt physiology. Antibiotics and oxygen follow current pneumonia guidance; the mechanism of the low saturation is the filled alveolus.",
    summary:
      "Pneumonia usually follows aspiration past mucociliary defenses. Alveolar filling causes shunt. Lobar and bronchopneumonia are different patterns. Abscess and empyema are suppurative complications.",
    quiz: {
      stem: "Why does lobar consolidation cause hypoxemia?",
      choices: [
        "Filled alveoli are perfused but not ventilated, creating shunt",
        "The consolidated lobe has infinite ventilation and no blood flow",
        "Consolidation always lowers inspired oxygen fraction",
        "Mucociliary clearance increases until PaCO2 falls to zero",
      ],
      correct: 0,
      explain:
        "Exudate fills alveoli, so they remain perfused without ventilation. That shunt lowers arterial oxygen.",
    },
  },
  "y2-pulm-tb-immuno": {
    points: {
      "Caseating granuloma":
        "Mycobacterium tuberculosis is taken up by macrophages but resists killing. T cells and macrophages wall the organisms off in a granuloma. The granuloma contains infection and does not always sterilize it. Loss of that containment allows reactivation. Caseating granulomas fit mycobacterial infection more than the noncaseating granulomas of sarcoid.",
      "TNF importance":
        "Tumor necrosis factor helps maintain granulomas. TNF inhibitors used for inflammatory disease can release contained mycobacteria. That is why latent tuberculosis is sought before those drugs are started. The drug does not create the infection; it weakens the wall around an existing one.",
      "Reactivation apex":
        "Reactivation tuberculosis favors the apical and posterior segments of the upper lobes, where oxygen tension is high and lymphatic drainage is poorer. Cavitation can follow. Apical disease in an adult is the classic reactivation pattern, distinct from the lower-lobe primary focus of childhood infection.",
      "Ghon complex":
        "Primary infection produces a Ghon focus, usually in the mid or lower lung, plus involved hilar nodes. Together they are the Ghon complex. The complex can calcify and remain as a healed ranke scar. Primary disease is the first infection, not the same pattern as apical reactivation.",
      "Miliary spread":
        "If cell-mediated immunity fails to contain the organism, mycobacteria can spread through the blood. Millet-seed lesions appear throughout the lungs and other organs. Miliary disease is disseminated tuberculosis and is a marker of failed containment.",
    },
    clinical: {
      "Caseating granuloma":
        "Caseating granulomas fit mycobacterial infection more than the noncaseating granulomas of sarcoid.",
      "TNF importance":
        "Starting a TNF inhibitor without checking for latent tuberculosis risks reactivation.",
      "Reactivation apex":
        "An apical cavity in an adult suggests reactivation tuberculosis.",
      "Ghon complex":
        "A calcified mid-lung focus with a hilar node is a healed primary complex.",
      "Miliary spread":
        "Diffuse tiny nodules imply hematogenous spread and failed immune containment.",
    },
    vignette:
      "Before a TNF inhibitor is started, an interferon-gamma release assay is positive and the chest radiograph is normal. The patient has latent infection: organisms are contained, and there is no current contagious disease. The TNF inhibitor could weaken granuloma maintenance. Latent treatment follows current guidance and is separate from treatment of active tuberculosis.",
    summary:
      "Cell-mediated immunity walls tuberculosis into caseating granulomas. TNF helps hold those walls. Primary infection forms a Ghon complex. Reactivation favors the apex. Failed containment allows miliary spread.",
    quiz: {
      stem: "Why can a TNF inhibitor reactivate tuberculosis?",
      choices: [
        "TNF helps maintain the granuloma that contains mycobacteria",
        "TNF inhibitors directly stimulate mycobacterial replication as a growth factor",
        "TNF is required for the organism to enter macrophages, so blocking TNF sterilizes latent infection",
        "TNF inhibitors convert latent infection into sarcoidosis",
      ],
      correct: 0,
      explain:
        "TNF helps maintain granulomas. Blocking TNF can release mycobacteria that cell-mediated immunity had contained.",
    },
  },
  "y2-path-lung-path": {
    points: {
      "Lobar/broncho pneumonia":
        "Lobar pneumonia is confluent alveolar filling of a lobe, with neutrophils in the airspaces. Bronchopneumonia is patchy and centered on airways. Both impair gas exchange because filled alveoli become shunt units. The histologic pattern describes the spread, not a single organism.",
      "Ghon complex":
        "The Ghon complex is a primary tuberculosis focus plus hilar lymph-node involvement. Caseating granulomas are the tissue pattern. A healed complex may calcify. This is primary infection, usually mid or lower lung, not apical reactivation.",
      "Emphysema types":
        "Centrilobular emphysema starts in the respiratory bronchioles and is the usual smoking-related pattern, worse in the upper lobes. Panacinar emphysema involves the whole acinus and is the pattern of alpha-1 antitrypsin deficiency, often basal. Both destroy alveolar walls and reduce surface area and recoil.",
      "Diffuse alveolar damage":
        "Diffuse alveolar damage is the histologic correlate of ARDS. Hyaline membranes line injured alveoli, and the barrier has leaked protein-rich fluid. Organization can follow. The clinical syndrome and the tissue pattern are linked, but the diagnosis of ARDS is clinical.",
      "Lung carcinoma types":
        "Squamous-cell carcinoma shows keratin or intercellular bridges and is usually central. Adenocarcinoma forms glands and is often peripheral. Small-cell carcinoma is a central neuroendocrine tumor with scant cytoplasm and a high mitotic rate. Large-cell carcinoma lacks those differentiating features. Histology decides the family before stage and treatment.",
    },
    clinical: {
      "Lobar/broncho pneumonia":
        "A lobar neutrophil-rich consolidation is lobar pneumonia.",
      "Ghon complex":
        "A peripheral caseating focus with hilar nodes is a Ghon complex.",
      "Emphysema types":
        "Basal panacinar emphysema suggests alpha-1 antitrypsin deficiency.",
      "Diffuse alveolar damage":
        "Hyaline membranes are the tissue marker of diffuse alveolar damage.",
      "Lung carcinoma types":
        "Keratinizing central tumor suggests squamous carcinoma; gland formation suggests adenocarcinoma.",
    },
    vignette:
      "A lung section shows hyaline membranes and protein-rich alveolar edema. The tissue pattern is diffuse alveolar damage. That pattern is the histologic correlate of ARDS, but the bedside diagnosis still requires the clinical frame of acute hypoxemic respiratory failure. The slide names the injury; the patient names the syndrome.",
    summary:
      "This synthesis links tissue patterns to earlier mechanisms: filled alveoli in pneumonia, the Ghon complex in primary tuberculosis, centrilobular versus panacinar emphysema, diffuse alveolar damage in ARDS, and the main lung carcinoma types.",
    quiz: {
      stem: "Which tissue pattern is the histologic correlate of ARDS?",
      choices: [
        "Diffuse alveolar damage with hyaline membranes",
        "Centrilobular emphysema alone",
        "Noncaseating granulomas of sarcoidosis",
        "A Ghon complex without alveolar injury",
      ],
      correct: 0,
      explain:
        "ARDS injures the alveolar-capillary barrier. The tissue pattern is diffuse alveolar damage, often with hyaline membranes.",
    },
  },
  "y2-pulm-alt": {
    points: {
      "Hypoxic ventilatory response":
        "At altitude, inspired oxygen pressure falls because barometric pressure falls. Alveolar and arterial PO2 fall. Peripheral chemoreceptors increase ventilation. That hypoxic ventilatory response is the first acclimatization step. It raises alveolar PO2 toward a safer level, at the cost of a lower PaCO2.",
      "Respiratory alkalosis":
        "The kidney later excretes bicarbonate, which brings pH back toward normal while ventilation stays high. This later pattern is chronic respiratory alkalosis with renal compensation. Acetazolamide, when used for altitude illness prevention, causes a metabolic acidosis that further stimulates ventilation; the decision to use it follows current travel guidance. Early at altitude, hyperventilation lowers PaCO2 and raises pH, which is acute respiratory alkalosis.",
      "HAPE/HACE":
        "High-altitude pulmonary edema is noncardiogenic edema from uneven hypoxic pulmonary vasoconstriction and high capillary pressure in overperfused regions. High-altitude cerebral edema is brain swelling with headache, ataxia, and altered consciousness. Descent and oxygen are the core treatments. Drug doses follow current wilderness or travel protocols.",
      "Acclimatization Hb":
        "Over days to weeks, hypoxia stimulates erythropoietin and hemoglobin rises, increasing oxygen content. The rise is slow, so it does not protect the traveler in the first days. Excessive polycythemia at extreme altitude can thicken blood and impair flow.",
      "Travel counseling":
        "Risk rises with faster ascent, higher sleeping altitude, and prior altitude illness. Graded ascent gives time for ventilatory and renal compensation. New severe headache, ataxia, or breathlessness at rest are reasons to descend, not to climb further. Counseling states the physiology and the warning signs; it does not invent a drug dose.",
    },
    clinical: {
      "Hypoxic ventilatory response":
        "Hyperventilation on arrival at altitude is the hypoxic ventilatory response.",
      "Respiratory alkalosis":
        "A low PaCO2 and high pH early at altitude are acute respiratory alkalosis.",
      "HAPE/HACE":
        "Breathlessness and crackles at altitude can be HAPE; ataxia and confusion can be HACE.",
      "Acclimatization Hb":
        "Hemoglobin rises only after days, so early symptoms are not prevented by a higher hematocrit.",
      "Travel counseling":
        "Ataxia at altitude is a reason to descend.",
    },
    vignette:
      "Two days after flying to a high-altitude town, a traveler is breathless at rest and coughing frothy sputum. Crackles are present. There is no history of heart failure. Uneven hypoxic vasoconstriction has raised capillary pressure and caused noncardiogenic edema. This is high-altitude pulmonary edema. Descent and oxygen are the physiologic treatments.",
    summary:
      "Low inspired oxygen at altitude drives hyperventilation and respiratory alkalosis. The kidney compensates over days, and hemoglobin rises later. HAPE and HACE are the dangerous failures of acclimatization. Descent treats both.",
    quiz: {
      stem: "What is the immediate ventilatory response to acute hypoxemia at altitude?",
      choices: [
        "Peripheral chemoreceptors increase ventilation, which lowers PaCO2",
        "Ventilation falls because central chemoreceptors detect a high PaO2",
        "Hemoglobin doubles within the first hour and prevents alkalosis",
        "PaCO2 rises because hypoxic vasoconstriction stops all ventilation",
      ],
      correct: 0,
      explain:
        "Hypoxemia stimulates carotid-body chemoreceptors. Ventilation rises and PaCO2 falls, producing respiratory alkalosis.",
    },
  },
  "y2-pulm-dive": {
    points: {
      "Boyle law":
        "Boyle’s law says that at constant temperature the pressure and volume of a gas are inversely related. During descent, ambient pressure rises and gas in closed spaces is compressed. During ascent, pressure falls and that gas expands. Breath-holding on ascent lets expanding alveolar gas injure the lung.",
      "Decompression nitrogen":
        "At depth, higher partial pressure of nitrogen dissolves more nitrogen in tissues. If ascent is too fast, nitrogen comes out of solution as bubbles. Bubbles in tissues and blood cause decompression sickness: joint pain, neurologic deficits, or cardiopulmonary symptoms. Slow ascent and planned stops let nitrogen leave through the lungs.",
      "Arterial gas embolism":
        "If expanding alveolar gas ruptures into pulmonary veins during ascent, bubbles can enter the arterial circulation. Arterial gas embolism can cause sudden stroke-like deficits or loss of consciousness on surfacing. It is a consequence of pulmonary barotrauma, distinct from the slower bubble formation of decompression sickness, though both can occur.",
      "Oxygen toxicity":
        "High partial pressure of oxygen, not merely a high fraction at low pressure, causes oxygen toxicity. Lung toxicity produces cough and chest pain. Central-nervous-system toxicity can cause seizures. Divers breathing enriched gas must keep oxygen partial pressure within accepted limits. Those limits are protocol, not a number to memorize from this lesson alone.",
      "Squeeze injuries":
        "Squeeze is barotrauma of descent. Gas in the middle ear, sinuses, or mask fails to equalize as ambient pressure rises, so tissues are forced inward and can bleed. Pain on descent is the clue. The mechanism is Boyle’s law applied to a closed gas space that cannot equalize.",
    },
    clinical: {
      "Boyle law":
        "Holding the breath on ascent lets expanding gas injure the lung.",
      "Decompression nitrogen":
        "Joint pain after a rapid ascent fits nitrogen bubbles of decompression sickness.",
      "Arterial gas embolism":
        "Sudden neurologic deficits immediately on surfacing suggest arterial gas embolism.",
      "Oxygen toxicity":
        "A seizure at depth while breathing a high oxygen partial pressure suggests CNS oxygen toxicity.",
      "Squeeze injuries":
        "Ear pain and bleeding on descent fit middle-ear squeeze.",
    },
    vignette:
      "A diver surfaces quickly after a deep dive and immediately cannot move the right arm. There was no gradual joint pain. Expanding lung gas has likely ruptured into the arterial circulation. Sudden focal deficits on ascent are arterial gas embolism until proved otherwise. Recompression decisions follow diving-medicine protocols.",
    summary:
      "Boyle’s law governs gas volume with depth. Fast ascent releases nitrogen bubbles and can rupture lung, causing arterial gas embolism. High oxygen partial pressure can cause seizures. Squeeze is failed equalization on descent.",
    quiz: {
      stem: "Why can a rapid ascent cause decompression sickness?",
      choices: [
        "Dissolved nitrogen forms bubbles when ambient pressure falls too quickly",
        "Nitrogen volume in the alveoli falls during ascent and blocks all diffusion",
        "Boyle’s law applies only to oxygen, so nitrogen cannot form bubbles",
        "Rapid ascent raises ambient pressure and compresses tissue nitrogen",
      ],
      correct: 0,
      explain:
        "Nitrogen dissolves at depth. A rapid fall in pressure lets it form bubbles before it can be exhaled.",
    },
  },
  "y2-pulm-pregnancy": {
    points: {
      "↑ventilation":
        "Progesterone stimulates ventilation. Tidal volume and minute ventilation rise, often more than respiratory rate. PaCO2 falls, typically to about 28–32 mm Hg, and the kidney excretes bicarbonate so pH stays near normal. A PaCO2 of 40 mm Hg in late pregnancy is therefore relatively high, not reassuringly normal. Confirm local reference ranges.",
      "↓FRC":
        "The gravid uterus pushes the diaphragm up. Expiratory reserve volume and residual volume fall, so FRC falls. Closing capacity can exceed FRC, especially when supine, so small airways close during tidal breathing. Oxygen reserve between breaths is smaller, so rapid desaturation during apnea follows the lower FRC.",
      "Dyspnea common":
        "The patient can speak, oxygenation is normal, and there is no fever or unilateral finding. Dyspnea with hypoxia, chest pain, hemoptysis, or sudden severe breathlessness is not the ordinary dyspnea of pregnancy. Dyspnea with a normal saturation and no other findings can be physiologic, because ventilation has risen and the diaphragm is loaded.",
      "Asthma course variable":
        "Asthma may improve, worsen, or stay the same in pregnancy. Poor control raises risk to the mother and fetus, so indicated inhaled therapy is continued. The teaching point is that pregnancy does not automatically improve asthma, and uncontrolled disease is more dangerous than the usual controller medicines. Drug choices follow current obstetric and asthma guidance.",
      "PE risk":
        "Pregnancy and the puerperium are hypercoagulable, and venous stasis increases. Pulmonary embolism risk is higher than outside pregnancy. Sudden dyspnea, hypoxia, or chest pain needs that diagnosis considered. Imaging choices balance diagnosis and fetal exposure under current obstetric guidance. Do not dismiss PE because dyspnea is common.",
    },
    clinical: {
      "↑ventilation":
        "A PaCO2 of 40 mm Hg in late pregnancy can represent relative hypoventilation.",
      "↓FRC":
        "Rapid desaturation during apnea in pregnancy follows the lower FRC.",
      "Dyspnea common":
        "Dyspnea with a normal saturation and no other findings can be physiologic.",
      "Asthma course variable":
        "Worsening asthma in pregnancy still needs controller therapy, not watchful waiting alone.",
      "PE risk":
        "Sudden hypoxia in pregnancy keeps pulmonary embolism on the differential.",
    },
    vignette:
      "A woman at 34 weeks has sudden dyspnea and SpO2 91%. She has calf swelling. Physiologic dyspnea of pregnancy does not cause hypoxia. FRC is already low, so desaturation is poorly tolerated, and pregnancy has raised thrombotic risk. Pulmonary embolism must be evaluated. The ordinary fall in PaCO2 does not explain a new oxygen requirement.",
    summary:
      "Pregnancy raises ventilation and lowers PaCO2. FRC falls, so oxygen reserve falls. Dyspnea can be normal; hypoxia is not. Asthma control is variable, and PE risk is increased.",
    quiz: {
      stem: "Why does apnea cause faster desaturation in late pregnancy?",
      choices: [
        "FRC falls, so the oxygen reserve between breaths is smaller",
        "Minute ventilation falls below the nonpregnant level throughout pregnancy",
        "PaCO2 rises to 50 mm Hg as a normal pregnancy change",
        "Closing capacity falls far below the new, higher FRC",
      ],
      correct: 0,
      explain:
        "The uterus reduces FRC. A smaller oxygen store is used up faster when breathing stops.",
    },
  },
  "y2-pulm-obesity": {
    points: {
      "↓compliance":
        "Adipose tissue on the chest wall and abdomen reduces respiratory-system compliance. The diaphragm is loaded, especially when supine. More pressure is required for the same tidal volume. Basal atelectasis is more likely because FRC is low.",
      "↑work":
        "Low compliance and low FRC raise the work of each breath. The patient may breathe rapidly and shallowly. When the load exceeds the respiratory muscles, alveolar ventilation falls and CO2 rises.",
      "OHS hypercapnia":
        "Obesity hypoventilation is awake hypercapnia with obesity when another cause does not fully explain the hypoventilation. Bicarbonate is often elevated because the CO2 retention is chronic. Sleep apnea commonly coexists, but OSA alone does not require daytime hypercapnia.",
      "OSA overlap":
        "Obesity narrows the upper airway and raises the chance of collapse during sleep. Overlap syndrome is COPD or another lung disease plus OSA. In obesity, OSA and hypoventilation often travel together. Nocturnal support may need to address both obstruction and ventilation.",
      "Right heart strain":
        "Repeated nocturnal hypoxemia and daytime hypercapnia cause hypoxic pulmonary vasoconstriction. Pulmonary pressure rises and the right ventricle is strained. Edema and raised neck veins in severe obesity hypoventilation can be cor pulmonale.",
    },
    clinical: {
      "↓compliance":
        "Supine obesity makes the respiratory system harder to inflate.",
      "↑work":
        "Shallow rapid breathing in severe obesity reflects a high work of breathing.",
      "OHS hypercapnia":
        "Awake PaCO2 above normal with elevated bicarbonate fits chronic hypoventilation.",
      "OSA overlap":
        "Snoring and witnessed apneas can coexist with daytime CO2 retention.",
      "Right heart strain":
        "Edema in obesity hypoventilation can be right-heart failure from pulmonary hypertension.",
    },
    vignette:
      "A patient with a BMI of 48 kg/m2 is sleepy and has ankle edema. Awake arterial blood gas shows PaCO2 54 mm Hg and bicarbonate 32 mEq/L. Spirometry is not obstructed enough to explain the CO2. The chest wall load has reduced ventilation. This is obesity hypoventilation, and sleep apnea still needs evaluation. Right-heart strain is possible because hypoxemia has been chronic.",
    summary:
      "Obesity lowers compliance and raises work of breathing. Obesity hypoventilation means awake hypercapnia. OSA often overlaps. Chronic hypoxemia can strain the right heart.",
    quiz: {
      stem: "Which blood-gas pattern supports obesity hypoventilation?",
      choices: [
        "Awake hypercapnia with an elevated bicarbonate",
        "Awake respiratory alkalosis with a low bicarbonate as the defining finding",
        "Normal PaCO2 and the complete absence of sleep-disordered breathing",
        "A high PaO2 caused by increased FRC",
      ],
      correct: 0,
      explain:
        "Chronic hypoventilation raises PaCO2, and the kidney retains bicarbonate. That awake pattern defines obesity hypoventilation.",
    },
  },
  "y2-pulm-hemoptysis": {
    points: {
      "Bronchial arterial":
        "Most major hemoptysis comes from the bronchial arteries, which arise from the aorta and carry systemic pressure. Pulmonary arteries are a lower-pressure circuit. Inflammatory diseases such as bronchiectasis enlarge bronchial vessels, which can then bleed into the airway. The source is usually high-pressure bronchial flow, not the pulmonary capillary.",
      "Massive definition conceptual":
        "Massive hemoptysis is bleeding heavy enough to threaten life. Older teaching used a volume threshold over 24 hours, and those numbers vary between sources. The practical definition is bleeding that compromises airway, gas exchange, or hemodynamics. Confirm the threshold used locally rather than memorizing one cutoff from this lesson.",
      "Infection/cancer/bronchiectasis":
        "Common sources are bronchiectasis, tuberculosis and other chronic infection, lung cancer, and bronchitis. The history, smoking, immune status, and imaging narrow the cause. Diffuse bleeding looks different from a single airway source.",
      "Diffuse alveolar hemorrhage":
        "Diffuse alveolar hemorrhage fills alveoli with blood. The patient may be hypoxic and anemic, and the DLCO can be high because hemoglobin in the alveoli binds carbon monoxide. Hemoptysis may be absent even when the lungs are bleeding. Vasculitis, anti-GBM disease, and coagulopathy are causes.",
      "Airway first":
        "Blood in the airway kills by asphyxia before it kills by blood loss. Protect the airway, position the bleeding lung down if the side is known, and support oxygenation. Bronchoscopy, embolization, or surgery are later source-control steps. Volume resuscitation matters, but an open airway comes first.",
    },
    clinical: {
      "Bronchial arterial":
        "Large-volume hemoptysis usually comes from systemic-pressure bronchial arteries.",
      "Massive definition conceptual":
        "Bleeding that fills the airway is life-threatening even if the measured volume seems modest.",
      "Infection/cancer/bronchiectasis":
        "Recurrent hemoptysis with chronic sputum production suggests bronchiectasis.",
      "Diffuse alveolar hemorrhage":
        "Falling hemoglobin, diffuse opacities, and hypoxia can be alveolar hemorrhage without coughed blood.",
      "Airway first":
        "Gasping with blood in the mouth is an airway emergency before a diagnostic scan.",
    },
    vignette:
      "A patient with bronchiectasis coughs a large volume of bright blood and becomes hypoxic. The immediate threat is airway obstruction and impaired gas exchange. Suction, oxygen, and airway protection come before a search for the vessel. Bronchial arterial embolization may follow once the airway is safe. The lesson does not set a transfusion threshold.",
    summary:
      "Major hemoptysis usually comes from bronchial arteries. Life-threatening bleeding is defined by airway and gas-exchange compromise. Diffuse alveolar hemorrhage can occur without visible hemoptysis. Protect the airway first.",
    quiz: {
      stem: "Why is the airway the first priority in massive hemoptysis?",
      choices: [
        "Blood in the airway impairs ventilation before blood loss alone causes shock",
        "Bronchial arteries are low-pressure vessels, so bleeding never fills the airway",
        "Hemoptysis raises DLCO and therefore cannot cause hypoxia",
        "Airway protection is delayed until a numeric volume threshold is reached",
      ],
      correct: 0,
      explain:
        "The patient can asphyxiate from blood in the airway. Airway protection comes before definitive source control.",
    },
  },
  "y2-pulm-pulm-renal": {
    points: {
      "Anti-GBM":
        "Anti-GBM disease is antibody against the glomerular and alveolar basement membrane. The same antibody binds in lung and kidney. Patients can present with alveolar hemorrhage, rapidly progressive glomerulonephritis, or both. Goodpasture syndrome refers to the lung-kidney picture. Diagnosis uses serology and, when safe, tissue. Treatment is urgent immunosuppression and plasma exchange under specialist protocols.",
      ANCA:
        "ANCA-associated vasculitis injures small vessels. Granulomatosis with polyangiitis and microscopic polyangiitis can cause pulmonary capillaritis with alveolar hemorrhage and a necrotizing glomerulonephritis. Upper-airway disease and nodules favor some syndromes; the shared emergency is lung hemorrhage plus a rising creatinine and an active urine sediment.",
      SLE:
        "Systemic lupus can cause diffuse alveolar hemorrhage and immune-complex glomerulonephritis. Low complement and other lupus criteria support the diagnosis. The lung finding is still alveolar hemorrhage: hypoxia, falling hemoglobin, and diffuse opacities. Kidney involvement is read from creatinine and the urine.",
      DAHplusGN:
        "The pulmonary-renal syndrome is diffuse alveolar hemorrhage plus glomerulonephritis. Either organ can appear first. A falling hemoglobin with new opacities should prompt a urine dip and creatinine, and an active sediment should prompt a search for lung hemorrhage. Waiting for both organs to fail delays treatment.",
      "Urgent immuno":
        "These diseases destroy alveoli and glomeruli over days. After the airway and oxygenation are supported, urgent serology and specialist immunosuppressive treatment are required. Plasma exchange is used in selected anti-GBM and severe vasculitis pathways. Exact regimens follow current nephrology and rheumatology guidance.",
    },
    clinical: {
      "Anti-GBM":
        "Alveolar hemorrhage with rapidly progressive glomerulonephritis suggests anti-GBM disease.",
      ANCA:
        "Small-vessel vasculitis can pair lung hemorrhage with an active urinary sediment.",
      SLE:
        "Lupus can cause the same lung-kidney emergency with immune-complex disease.",
      DAHplusGN:
        "Look at the urine whenever diffuse alveolar hemorrhage is suspected, and look at the lungs when glomerulonephritis is active.",
      "Urgent immuno":
        "Pulmonary-renal syndrome is treated as an emergency after oxygenation is secured.",
    },
    vignette:
      "A young adult has hemoptysis, SpO2 89%, and diffuse opacities. Creatinine has risen from 0.9 to 2.8 mg/dL, and the urine contains red-cell casts. The lungs and glomeruli are both involved. Anti-GBM disease and ANCA vasculitis are the leading mechanisms. Oxygenation comes first, then urgent serology and specialist treatment. The lesson does not name a drug dose.",
    summary:
      "Pulmonary-renal syndrome is alveolar hemorrhage plus glomerulonephritis. Anti-GBM disease, ANCA vasculitis, and lupus are the main immune causes. Evaluate both organs, and treat urgently after the airway is secure.",
    quiz: {
      stem: "What pair of findings defines a pulmonary-renal syndrome?",
      choices: [
        "Diffuse alveolar hemorrhage and glomerulonephritis",
        "Asthma and a lower urinary-tract infection",
        "Pulmonary embolism and nephrolithiasis",
        "Pleural effusion from heart failure and prerenal azotemia only",
      ],
      correct: 0,
      explain:
        "Pulmonary-renal syndrome is immune injury of alveolar capillaries and glomeruli, producing diffuse alveolar hemorrhage and glomerulonephritis.",
    },
  },
  "y2-pulm-aspiration": {
    points: {
      "Chemical pneumonitis":
        "Aspiration of gastric acid causes a chemical pneumonitis. The injury is inflammatory and can produce hypoxemia and infiltrates within hours, without bacteria. Antibiotics are not automatically required at the start. Supportive care and watching for later infection are the early frame. Fever and a new infiltrate days later raise concern for bacterial aspiration pneumonia.",
      "Anaerobic infection":
        "If aspirated oropharyngeal contents establish infection, anaerobes and streptococci are typical. The illness is often subacute. Dependent segments are favored: the posterior upper lobes and superior lower lobes when the patient aspirates while recumbent, and basal segments when upright. Necrosis can form an abscess.",
      "Foreign body kids":
        "Young children aspirate food and small objects into a main bronchus. Sudden cough, unilateral wheeze, and asymmetric aeration suggest a foreign body, even if the episode was not seen. Complete obstruction can collapse a lobe. Removal is the treatment; antibiotics do not remove the object.",
      "Risk factors":
        "Risk rises with impaired consciousness, sedation, stroke and other dysphagia, vomiting, seizures, poor dentition, and a nasogastric tube. The common mechanism is loss of airway protection, not a spontaneous lung infection.",
      Prevention:
        "Prevention keeps gastric contents and oral secretions out of the airway: upright positioning when feeding, caution with sedation, swallow assessment after stroke, and oral care. These measures reduce the chance of aspiration. They do not replace evaluation once aspiration has occurred.",
    },
    clinical: {
      "Chemical pneumonitis":
        "Infiltrates within hours of witnessed vomiting can be chemical pneumonitis.",
      "Anaerobic infection":
        "A foul-smelling abscess after aspiration suggests anaerobic infection.",
      "Foreign body kids":
        "Sudden unilateral wheeze in a toddler suggests an inhaled foreign body.",
      "Risk factors":
        "Aspiration risk is high when consciousness or swallowing is impaired.",
      Prevention:
        "Keeping a dysphagic patient upright during feeding reduces aspiration.",
    },
    vignette:
      "A sedated patient vomits and within two hours is hypoxic with a new right-lower-lobe infiltrate. There is no fever yet. Acid has injured the alveoli. This can be chemical pneumonitis. The first tasks are airway protection and oxygen. Antibiotics are considered if infection declares itself; they are not automatic because infiltrates appeared.",
    summary:
      "Acid aspiration causes chemical pneumonitis without immediate infection. Later anaerobic infection can cavitate. Children can inhale foreign bodies. Risk follows lost airway protection, and prevention protects that airway.",
    quiz: {
      stem: "Why might antibiotics be withheld immediately after witnessed gastric aspiration?",
      choices: [
        "The early injury can be chemical pneumonitis without bacterial infection",
        "Gastric acid sterilizes the lung and infection is impossible",
        "Aspiration never causes hypoxemia",
        "Anaerobic bacteria cannot infect dependent lung segments",
      ],
      correct: 0,
      explain:
        "Acid injury causes early chemical pneumonitis. Bacterial infection may follow later, but it is not required for the first infiltrates.",
    },
  },
  "y2-pulm-ventilator-phys": {
    points: {
      "Driving pressure":
        "Driving pressure is plateau pressure minus PEEP. It estimates the tidal stretch of the respiratory system. A high driving pressure means the tidal volume is large relative to compliance. In ARDS, limiting driving pressure is part of protecting the small aerated lung. Targets follow current ventilator protocols.",
      "Auto-PEEP":
        "Auto-PEEP is pressure left in the alveoli at end-expiration because the lung has not finished emptying. It is common in obstruction when expiratory time is short. The patient must overcome that pressure before the next breath can draw gas in. Lengthening expiration, treating obstruction, and checking for stacked breaths reduce it. Hypotension after stacked breaths can be auto-PEEP reducing venous return.",
      "Dead space vent":
        "Ventilator dead space includes the circuit and anatomic dead space, plus alveolar dead space from unperfused ventilated units. A rising PaCO2 with an unchanged minute ventilation can mean dead space has increased, as in PE or overdistension that compresses capillaries. Increasing ventilation clears CO2 only from units that are still perfused.",
      "Permissive hypercapnia":
        "If a safe tidal volume and rate cannot normalize PaCO2, a higher PaCO2 may be accepted to avoid injuring the lung. This is permissive hypercapnia. It is a deliberate trade, not neglect. It is limited by severe acidemia, raised intracranial pressure, and hemodynamic instability. The acceptable range follows current protocols.",
      Asynchrony:
        "Asynchrony is a mismatch between the patient’s effort and the ventilator’s breath. The patient may trigger too often, fail to trigger, or try to exhale while the ventilator is still inflating. The result is distress, higher work, and unreliable volumes. Look at the patient and the waveform before assuming the set numbers are being delivered.",
    },
    clinical: {
      "Driving pressure":
        "A high plateau pressure above PEEP means a large driving pressure.",
      "Auto-PEEP":
        "Hypotension after stacked breaths in obstruction can be auto-PEEP reducing venous return.",
      "Dead space vent":
        "A sudden rise in PaCO2 after PE can reflect new alveolar dead space.",
      "Permissive hypercapnia":
        "A modest rise in PaCO2 may be accepted if the alternative is injurious tidal volume.",
      Asynchrony:
        "A patient fighting the ventilator needs the effort and the waveform reviewed.",
    },
    vignette:
      "A ventilated patient with COPD becomes hypotensive. Exhalation is unfinished on the flow tracing, and auto-PEEP is present. Trapped gas has raised intrathoracic pressure and reduced venous return. Disconnecting briefly, if safe, lets the lung empty and the pressure recover. The next settings must lengthen expiration. This is physiology, not a fluid deficit alone.",
    summary:
      "Driving pressure measures tidal stretch. Auto-PEEP is incomplete emptying and can drop venous return. Dead space impairs CO2 clearance. Permissive hypercapnia protects the lung when safe. Asynchrony means the patient and the ventilator are not matched.",
    quiz: {
      stem: "How can auto-PEEP cause hypotension?",
      choices: [
        "Trapped end-expiratory pressure raises intrathoracic pressure and reduces venous return",
        "Auto-PEEP lowers alveolar pressure and floods the left ventricle",
        "Incomplete expiration increases venous return until the right ventricle fails from overload alone",
        "Auto-PEEP occurs only when compliance is infinite",
      ],
      correct: 0,
      explain:
        "Gas trapped at end-expiration raises intrathoracic pressure. Venous return falls, so cardiac output and blood pressure fall.",
    },
  },
  "y2-pulm-rehab": {
    points: {
      "Exercise capacity":
        "Pulmonary rehabilitation trains skeletal muscle and walking capacity. In COPD, dyspnea often stops exercise before the lungs reach a true ventilatory limit, and deconditioning makes the same task cost more ventilation. Training raises the work the patient can do before that limit.",
      "Desensitization dyspnea":
        "Repeated, supervised exercise reduces the fear and the ventilatory cost of breathlessness. The patient learns that dyspnea during training is expected and not always a signal to stop forever. Desensitization is a behavioral and physiologic effect of graded exposure, not a claim that the obstruction has disappeared.",
      "Oxygen titration":
        "Some patients desaturate with exercise and need oxygen titrated to a target saturation during training. Oxygen can allow a higher training intensity in selected patients. Long-term oxygen for resting hypoxemia follows current criteria. This lesson does not set a liter flow.",
      "Muscle training":
        "Limb muscles in chronic lung disease become weak from inactivity, inflammation, and steroids. Endurance and strength training improve the muscles that walking depends on. Respiratory-muscle training is used in selected programs. The lung disease may be unchanged while daily function improves.",
      Outcomes:
        "Rehabilitation improves dyspnea, exercise capacity, and quality of life, and it reduces hospital use after exacerbations in studied COPD populations. It does not reverse emphysema. The outcome that matters to the patient is the ability to do daily tasks with less breathlessness.",
    },
    clinical: {
      "Exercise capacity":
        "A patient who stops walking because of deconditioning can improve with training even if FEV1 is unchanged.",
      "Desensitization dyspnea":
        "Graded exercise reduces avoidance of activity caused by fear of dyspnea.",
      "Oxygen titration":
        "Exercise oxygen is titrated to saturation, not given at an invented fixed flow.",
      "Muscle training":
        "Weak legs, not only the FEV1, limit walking in chronic lung disease.",
      Outcomes:
        "Rehab can improve dyspnea and function without a rise in FEV1.",
    },
    vignette:
      "A patient with COPD stops after 50 meters because of breathlessness. FEV1 is unchanged from last year. After a supervised program of walking and strength work, the same patient walks farther with less dyspnea. The lungs are not newly unobstructed. Muscle endurance and desensitization to dyspnea have changed the functional limit.",
    summary:
      "Pulmonary rehabilitation improves exercise capacity by training muscle and reducing the burden of dyspnea. Oxygen is titrated when exercise desaturation requires it. Function and quality of life can improve without a change in spirometry.",
    quiz: {
      stem: "What is a main mechanism by which pulmonary rehabilitation improves walking in COPD?",
      choices: [
        "Training improves muscle endurance and reduces the ventilatory cost and fear of dyspnea",
        "Rehabilitation restores destroyed alveolar walls and normalizes elastic recoil",
        "Rehabilitation works only if FEV1 returns to the predicted value",
        "Oxygen is started at a fixed high flow for every patient in the program",
      ],
      correct: 0,
      explain:
        "Rehabilitation trains deconditioned muscle and desensitizes dyspnea. Spirometry and emphysema often do not reverse.",
    },
  },
};

export function pulmTeaching(topicKey: string): PulmTeaching | undefined {
  return PULM_TEACHING[topicKey];
}
