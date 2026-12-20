import type { CellMolQuiz, CellMolTeaching } from "@/lib/curriculum/catalog/cell-mol-teaching";

export type CvTeaching = CellMolTeaching;
export type CvQuiz = CellMolQuiz;

export const CV_TEACHING: Record<string, CvTeaching> = {
  "y2-cv-hemodynamics": {
    points: {
      "Ohm analog ΔP=Q×R":
        "Flow equals the pressure drop across a bed divided by resistance. Raising the pressure gradient raises flow if resistance is unchanged. Raising resistance lowers flow if the pressure gradient is unchanged. Systemic vascular resistance is the main arteriolar resistance the left ventricle ejects against.",
      "Series vs parallel beds":
        "Organs are arranged in parallel, so flow can be redistributed without changing total cardiac output by the same amount. Within one organ, arterioles in series with capillaries means a rise in arteriolar resistance lowers downstream capillary pressure and flow.",
      "Wall stress Laplace":
        "Wall stress rises with pressure and chamber radius and falls with wall thickness. A dilated ventricle therefore faces higher wall stress for the same pressure. Hypertrophy lowers wall stress at first, then becomes stiff and oxygen-hungry.",
      Compliance:
        "Cardiovascular compliance is the change in volume for a change in pressure. A stiff aorta or a stiff ventricle needs a larger pressure rise to accept the same volume. Low ventricular compliance raises filling pressure and can cause pulmonary congestion even when ejection fraction is preserved.",
      "Afterload vs preload definitions":
        "Preload is the stretch of the ventricle at end-diastole, related to venous return and end-diastolic volume. Afterload is the wall stress during ejection, related to arterial pressure and chamber geometry. Stroke volume rises with preload within physiologic limits and falls when afterload rises.",
    },
    clinical: {
      "Ohm analog ΔP=Q×R":
        "Hypotension with low flow implies either a lost pressure gradient or a high resistance the pump cannot overcome.",
      "Series vs parallel beds":
        "One cold limb with preserved overall output points to a local series obstruction rather than pump failure alone.",
      "Wall stress Laplace":
        "Dilation increases wall stress and oxygen demand at the same blood pressure.",
      Compliance:
        "A stiff ventricle can produce pulmonary edema with a normal ejection fraction.",
      "Afterload vs preload definitions":
        "Name preload and afterload separately before choosing fluid, a vasodilator, or a vasopressor.",
    },
    vignette:
      "A patient has a blood pressure of 86/50 mm Hg and cool extremities. Cardiac output is low and systemic vascular resistance is high. Flow is low because the left ventricle cannot generate enough forward output against that resistance. Giving a pure vasoconstrictor would raise resistance further.",
    summary:
      "Flow follows the pressure gradient and falls as resistance rises. Wall stress rises with pressure and radius. Compliance is volume change per pressure change. Preload is end-diastolic stretch; afterload is ejection wall stress.",
    quiz: {
      stem: "If the pressure gradient across a vascular bed is unchanged and resistance doubles, what happens to flow?",
      choices: [
        "Flow falls by half",
        "Flow doubles",
        "Flow is unchanged because compliance sets flow",
        "Flow reverses because series beds cancel resistance",
      ],
      correct: 0,
      explain:
        "Flow equals pressure gradient divided by resistance, so doubling resistance halves flow when the gradient is unchanged.",
    },
  },
  "y2-cv-cardiac-cycle": {
    points: {
      "Isovolumetric contraction/relaxation":
        "Isovolumetric contraction begins when the mitral valve closes and ends when the aortic valve opens. Volume is constant while pressure rises. Isovolumetric relaxation begins when the aortic valve closes and ends when the mitral valve opens. Volume is constant while pressure falls. While all four valves are closed, there is no ejection and no filling.",
      "Valve opening rules":
        "A valve opens when pressure upstream exceeds pressure downstream. The aortic valve opens when left-ventricular pressure exceeds aortic pressure. The mitral valve opens when left-atrial pressure exceeds left-ventricular pressure.",
      "JVP waveforms":
        "The a wave is atrial contraction. The c wave is tricuspid bulging in early systole. The v wave is atrial filling while the tricuspid valve is closed. A missing a wave fits atrial fibrillation. A large v wave fits tricuspid regurgitation.",
      "S1/S2 timing":
        "S1 is mitral and tricuspid closure at the start of systole. S2 is aortic and pulmonic closure at the start of diastole. A murmur between S1 and S2 is systolic. A murmur between S2 and the next S1 is diastolic.",
      Gallops:
        "S3 occurs in early diastole during rapid filling and can be normal in young people or a sign of volume overload. S4 occurs in late diastole when atrial contraction fills a stiff ventricle. An S4 is not heard in atrial fibrillation because there is no atrial kick.",
    },
    clinical: {
      "Isovolumetric contraction/relaxation":
        "No ejection or filling occurs while all four valves are closed.",
      "Valve opening rules":
        "The pressure crossover, not the electrical QRS alone, opens and closes valves.",
      "JVP waveforms":
        "Waveform shape localizes atrial and tricuspid events.",
      "S1/S2 timing":
        "Timing a murmur against S1 and S2 separates systolic from diastolic lesions.",
      Gallops:
        "S3 suggests rapid filling or volume overload; S4 suggests a stiff ventricle.",
    },
    vignette:
      "At the bedside, a sound is heard immediately after S1 and ends before S2. The timing is systolic. Aortic stenosis and mitral regurgitation are the main systolic lesions to separate by location and radiation.",
    summary:
      "Valves open and close at pressure crossovers. S1 starts systole and S2 starts diastole. Jugular waves and gallops mark atrial and filling events.",
    quiz: {
      stem: "When do the atrioventricular valves close?",
      choices: [
        "At the start of isovolumetric contraction, producing S1",
        "At the start of isovolumetric relaxation, producing S2",
        "When aortic pressure exceeds left-ventricular pressure",
        "Only during atrial fibrillation",
      ],
      correct: 0,
      explain:
        "Mitral and tricuspid closure starts isovolumetric contraction and produces S1.",
    },
  },
  "y2-cv-excitation": {
    points: {
      "Phase 0–4 ventricular AP":
        "The previous lesson mapped ventricular phases 0 through 4 to sodium, calcium, and potassium currents, and linked phase 0 to the QRS and phase 3 to the T wave. Use that map here. Phase 0 sodium entry sets conduction speed, so slow or asynchronous ventricular depolarization widens the QRS. This chapter adds what the phase table alone does not explain: pacemaker currents, refractory periods, cell-to-cell coupling, and the drug classes that act on those currents.",
      "Pacemaker If funny current":
        "Sinoatrial and atrioventricular nodal cells lack a robust fast sodium upstroke. Nodal phase 0 is calcium-dependent, which is why nondihydropyridine calcium-channel blockers slow AV nodal conduction. Pacemaker phase 4 slowly depolarizes, driven in part by the funny current If, until the calcium threshold is reached.",
      "Refractory periods":
        "During the absolute refractory period a second action potential cannot be triggered. During the relative refractory period a stronger stimulus can trigger one. A premature beat that lands on the T wave can start a ventricular arrhythmia because recovery is incomplete.",
      "Gap junctions":
        "Gap junctions let current pass from myocyte to myocyte. Conduction speed depends on that coupling and on the upstroke. Ischemia and fibrosis slow or block conduction and set up reentry.",
      "Antiarrhythmic Vaughan Williams map":
        "Class I drugs block sodium channels and slow phase 0. Class II drugs reduce sympathetic drive. Class III drugs prolong repolarization and the QT interval. Class IV drugs block L-type calcium channels and slow nodal conduction. Every class can also provoke arrhythmia.",
    },
    clinical: {
      "Phase 0–4 ventricular AP":
        "A wide QRS means ventricular depolarization is slow or asynchronous.",
      "Pacemaker If funny current":
        "Nondihydropyridine calcium-channel blockers slow AV nodal conduction because nodal phase 0 depends on calcium.",
      "Refractory periods":
        "A shock or ectopic beat on the T wave is dangerous because recovery is incomplete.",
      "Gap junctions":
        "Scar that uncouples myocytes is a substrate for reentry.",
      "Antiarrhythmic Vaughan Williams map":
        "Match the drug class to the current or receptor it changes, then look for the ECG footprint.",
    },
    vignette:
      "An ECG shows sinus rhythm with a very slow rate after a drug that blocks the funny current. Sinus slowing fits reduced pacemaker depolarization. A sodium-channel blocker would be more likely to widen the QRS than to slow the sinus node by this mechanism.",
    summary:
      "Ventricular phase 0 is sodium entry. Nodal phase 0 is calcium entry, and pacemaker depolarization uses If. Refractory periods and gap junctions determine whether a premature impulse conducts or reenters.",
    quiz: {
      stem: "Which current is a major driver of spontaneous phase-4 depolarization in sinoatrial node cells?",
      choices: [
        "Funny current, If",
        "Fast sodium current alone, as in ventricular phase 0",
        "Chloride exit through CFTR",
        "Sodium-calcium exchange during the plateau only",
      ],
      correct: 0,
      explain:
        "Pacemaker cells depolarize during phase 4 in part through If, then reach a calcium-dependent upstroke.",
    },
  },
  "y2-cv-ecg-intervals": {
    points: {
      "PR/QRS/QT":
        "The PR interval is the time from atrial activation to ventricular activation and includes AV nodal delay. The QRS duration is ventricular activation time. The QT interval is ventricular activation plus recovery and must be interpreted with heart rate.",
      "AV blocks I–III":
        "First-degree block is a prolonged PR interval with every P wave conducted. Mobitz I shows progressive PR lengthening and then a dropped QRS. Mobitz II drops a QRS without that progressive lengthening and is more often infranodal. Third-degree block is complete AV dissociation.",
      "Bundle branch blocks":
        "Right bundle branch block widens the QRS and often shows an rsR' pattern in V1. Left bundle branch block widens the QRS and broadens or notches the lateral leads. Either block can hide or mimic ischemia patterns.",
      "Ischemic ST changes":
        "ST elevation in a territorial pattern raises concern for acute coronary occlusion. Anterior leads V1–V4 usually map to the left anterior descending artery. Inferior leads II, III, and aVF usually map to the right coronary artery, or to a dominant circumflex.",
      "Electrolyte ECG patterns":
        "Hyperkalemia can produce peaked T waves, flatten P waves, and widen the QRS toward a sine-wave pattern. Severe hypokalemia can flatten T waves and promote U waves. These patterns are clues, and the serum potassium confirms them.",
    },
    clinical: {
      "PR/QRS/QT":
        "A long PR, a wide QRS, and a long QT name different conduction or recovery delays.",
      "AV blocks I–III":
        "First-degree block still conducts every P wave. Mobitz II and complete heart block need pacing readiness more often than Mobitz I.",
      "Bundle branch blocks":
        "A new wide QRS with ischemic symptoms is not dismissed as an old bundle branch block without comparison.",
      "Ischemic ST changes":
        "Lead territory localizes the likely artery and the wall at risk.",
      "Electrolyte ECG patterns":
        "A sine-wave QRS is a hyperkalemia emergency until the potassium is known.",
    },
    vignette:
      "A patient with kidney failure has peaked T waves and a widening QRS. The pattern fits hyperkalemia. Inferior ST elevation is a different pattern and would instead raise concern for coronary occlusion.",
    summary:
      "PR, QRS, and QT measure AV conduction, ventricular activation, and ventricular recovery. Block level, bundle branch pattern, ST territory, and potassium effects are read from those intervals and waveforms.",
    quiz: {
      stem: "Which ECG change is a classic early clue to hyperkalemia?",
      choices: [
        "Peaked T waves, which can progress to QRS widening",
        "Isolated PR shortening with no other change",
        "ST elevation limited to lead V1 from right bundle branch block alone",
        "Loss of the QRS with a normal T wave",
      ],
      correct: 0,
      explain:
        "Hyperkalemia commonly produces peaked T waves and can widen the QRS as it worsens.",
    },
  },
  "y2-cv-coronary": {
    points: {
      "RCA/LAD/LCx distributions":
        "The left anterior descending artery usually supplies the anterior wall and septum. The circumflex usually supplies the lateral wall. The right coronary artery usually supplies the inferior wall and, in most people, the AV node. Dominance means which artery gives rise to the posterior descending artery.",
      "Supply-demand mismatch":
        "Ischemia begins when myocardial oxygen demand exceeds supply. Demand rises with heart rate, wall stress, and contractility. Supply falls with anemia, hypoxemia, hypotension, or a fixed coronary stenosis.",
      "Stable vs acute plaque events":
        "A stable plaque narrows the lumen and causes demand ischemia with exertion. An acute plaque event is rupture or erosion with thrombosis, which can occlude the artery at rest.",
      "Collateral concepts":
        "Collaterals are alternate vessels that can supply myocardium beyond a stenosis. They develop over time and may limit infarct size. They do not make an acute occlusion safe.",
      "Reperfusion injury":
        "Restoring flow can salvage ischemic myocardium. Reperfusion can also cause arrhythmias, stunning, and further injury from calcium overload and oxidant stress. The clinical priority remains timely reperfusion of occluded artery.",
    },
    clinical: {
      "RCA/LAD/LCx distributions":
        "Anterior ST elevation points to the left anterior descending artery. Inferior ST elevation points first to the right coronary artery, with a dominant circumflex as the alternative.",
      "Supply-demand mismatch":
        "Tachycardia or severe anemia can cause ischemia without a new plaque rupture.",
      "Stable vs acute plaque events":
        "Pain at rest is not explained by a stable demand lesion alone.",
      "Collateral concepts":
        "Collaterals modify infarct size; they do not replace reperfusion.",
      "Reperfusion injury":
        "Reperfusion arrhythmias can follow restored flow and still do not argue for leaving the artery occluded.",
    },
    vignette:
      "A patient has exertional chest pressure that stops with rest and a stable plaque in the left anterior descending artery. The pain is supply-demand mismatch. Pain at rest with ST elevation would instead suggest an acute plaque event.",
    summary:
      "Coronary arteries map to myocardial territories. Stable plaques cause demand ischemia. Acute plaque rupture or erosion causes thrombosis. Collaterals and reperfusion change infarct size without removing the need to restore flow.",
    quiz: {
      stem: "Which territory is usually supplied by the left anterior descending artery?",
      choices: [
        "Anterior wall and septum",
        "Inferior wall only, in every patient",
        "Lateral wall exclusively, with no septal branches",
        "Right atrium only",
      ],
      correct: 0,
      explain:
        "The left anterior descending artery usually supplies the anterior wall and the septum.",
    },
  },
  "y2-cv-lipids-ath": {
    points: {
      "Chylomicron/VLDL/LDL/HDL roles":
        "Chylomicrons carry dietary triglyceride from the intestine. VLDL carries hepatic triglyceride. LDL carries cholesterol to tissues and is the main atherogenic particle. HDL participates in reverse cholesterol transport.",
      "LDL receptor pathway":
        "Hepatocytes clear LDL through the LDL receptor. When receptors are scarce or defective, LDL stays in plasma and enters the artery wall. PCSK9 promotes LDL-receptor degradation, which is why blocking PCSK9 lowers LDL.",
      "Foam cells":
        "LDL retained in the intima is oxidized and taken up by macrophages. Lipid-laden macrophages become foam cells and form the fatty streak. Continued inflammation and necrosis produce a plaque with a lipid core.",
      "Familial hypercholesterolemia":
        "Familial hypercholesterolemia is usually an LDL-receptor defect, with high LDL from childhood, tendon xanthomas, and premature coronary disease. Homozygous disease is severe and presents much earlier than heterozygous disease.",
      "Statins HMG-CoA conceptual":
        "Statins inhibit HMG-CoA reductase, the rate-limiting step of cholesterol synthesis. The liver then increases LDL receptors and clears more LDL from plasma. Dose selection belongs to current guidelines.",
    },
    clinical: {
      "Chylomicron/VLDL/LDL/HDL roles":
        "Chylomicrons carry meal triglyceride, while LDL is the particle that delivers cholesterol into plaque.",
      "LDL receptor pathway":
        "Failure to clear LDL leaves cholesterol available to enter the intima.",
      "Foam cells":
        "The fatty streak is a macrophage and lipid lesion, not a thrombus.",
      "Familial hypercholesterolemia":
        "Very high LDL plus tendon xanthomas and early coronary disease suggests this diagnosis.",
      "Statins HMG-CoA conceptual":
        "The useful effect is more hepatic LDL clearance, not only less cholesterol synthesis.",
    },
    vignette:
      "A 28-year-old has an LDL cholesterol far above the usual range, Achilles tendon xanthomas, and a father who had a myocardial infarction at 42. The pattern is familial hypercholesterolemia from impaired LDL clearance.",
    summary:
      "LDL delivers cholesterol to the artery wall. Foam cells start the fatty streak. LDL-receptor failure causes familial hypercholesterolemia. Statins lower LDL mainly by increasing hepatic LDL receptors.",
    quiz: {
      stem: "Familial hypercholesterolemia most often follows which defect?",
      choices: [
        "Impaired LDL-receptor clearance of LDL",
        "Absent chylomicron production with LDL of zero",
        "Excess HDL receptors on macrophages only",
        "Failure of the sinoatrial node funny current",
      ],
      correct: 0,
      explain:
        "Most familial hypercholesterolemia is reduced LDL-receptor clearance, so plasma LDL rises.",
    },
  },
  "y2-path-vascular-path": {
    points: {
      "Atherosclerosis stages":
        "Atherosclerosis begins with endothelial injury and retention of LDL in the intima. Macrophages become foam cells. Smooth-muscle cells and collagen form a fibrous cap over a lipid core. Plaque rupture or erosion then exposes thrombogenic material.",
      Arteriolosclerosis:
        "Hyaline arteriolosclerosis is plasma protein leaking into the arteriolar wall, classically with chronic hypertension or diabetes. Hyperplastic arteriolosclerosis is onion-skin smooth-muscle proliferation, classically with severe hypertension.",
      "Vasculitis histology":
        "Vasculitis is inflammation of the vessel wall. The histologic pattern and vessel size narrow the diagnosis: fibrinoid necrosis in small vessels, granulomas in some medium and large vessels, and giant cells in temporal arteritis. The name of the syndrome follows the vessel and the clinical pattern.",
      Aneurysms:
        "A true aneurysm is a dilation of all three wall layers. An abdominal aortic aneurysm is usually atherosclerotic and grows in the infrarenal aorta. Rupture risk rises with diameter, and symptoms raise the same concern. A false aneurysm is a contained rupture walled off by surrounding tissue.",
      Dissection:
        "Dissection starts with an intimal tear and blood entering the media, creating a false lumen. It can occlude branch arteries, cause aortic regurgitation, or rupture into the pericardium. Cystic medial degeneration weakens the media and predisposes to dissection.",
    },
    clinical: {
      "Atherosclerosis stages":
        "The dangerous step is plaque rupture or erosion with thrombosis, not the fatty streak alone.",
      Arteriolosclerosis:
        "Hyaline change fits chronic hypertension or diabetes; onion-skin change fits severe hypertension.",
      "Vasculitis histology":
        "Vessel size and wall histology separate the vasculitides.",
      Aneurysms:
        "Diameter and symptoms drive rupture concern in atherosclerotic aortic aneurysm.",
      Dissection:
        "A false lumen and branch-vessel loss distinguish dissection from simple dilation.",
    },
    vignette:
      "Autopsy of an infrarenal aorta shows a dilated true aneurysm with atherosclerotic plaque and mural thrombus. The wall is intact. That lesion is an atherosclerotic aneurysm, not a dissection, because there is no false lumen in the media.",
    summary:
      "Atherosclerosis moves from endothelial injury and foam cells to a fibrous plaque that can rupture. Arteriolosclerosis, vasculitis, aneurysm, and dissection are separate vessel-wall diseases.",
    quiz: {
      stem: "What is the usual first step in atherosclerosis?",
      choices: [
        "Endothelial injury with lipid accumulation in the intima",
        "Immediate false-lumen formation in the media",
        "Onion-skin arteriolar proliferation as the first aortic plaque",
        "Caseating granulomas in the coronary intima",
      ],
      correct: 0,
      explain:
        "Atherosclerosis starts with endothelial injury and intimal lipid, then foam cells and plaque growth.",
    },
  },
  "y2-cv-acs-path": {
    points: {
      "Thin-cap fibroatheroma":
        "A thin-cap fibroatheroma has a large lipid core and a thin fibrous cap. Inflammation weakens the cap. Rupture exposes the core and starts thrombosis. This is the usual substrate for sudden coronary occlusion.",
      "Platelet cascade":
        "Exposed collagen and von Willebrand factor recruit platelets. Activated platelets release ADP and thromboxane A2 and expose glycoprotein IIb/IIIa receptors that bind fibrinogen. The platelet plug is the first hemostatic mass on the ruptured plaque.",
      "Fibrin clot":
        "Tissue factor on the plaque activates coagulation and generates thrombin. Thrombin converts fibrinogen to fibrin and stabilizes the platelet plug. An occlusive fibrin-platelet thrombus stops coronary flow.",
      "STEMI vs NSTE-ACS mechanisms":
        "STEMI usually means acute occlusive thrombus with transmural ischemia. NSTE-ACS usually means a nonocclusive or transient thrombus, or a supply-demand mismatch, with subendocardial ischemia. Unstable angina has ischemic symptoms without biomarker evidence of myocyte necrosis. NSTEMI has that biomarker rise.",
      "Ventricular remodeling":
        "After infarction, the necrotic wall can thin and the ventricle can dilate. Early remodeling raises the risk of rupture and later heart failure. Neurohormonal activation drives fibrosis and further dilation.",
    },
    clinical: {
      "Thin-cap fibroatheroma":
        "The unstable plaque is defined by cap thickness and lipid core, not by stenosis percent alone.",
      "Platelet cascade":
        "Antiplatelet therapy targets the first wave of thrombus on the ruptured plaque.",
      "Fibrin clot":
        "An occlusive fibrin clot is the flow-stopping lesion in most STEMI.",
      "STEMI vs NSTE-ACS mechanisms":
        "ST elevation and biomarkers separate occlusion, nonocclusive infarction, and unstable angina.",
      "Ventricular remodeling":
        "Dilation after infarction is the path from a completed infarct to later heart failure.",
    },
    vignette:
      "A patient develops sudden chest pain and ST elevation. Angiography shows an occluded artery with thrombus on a ruptured plaque. The mechanism is acute plaque rupture with occlusive thrombosis, not a stable demand stenosis.",
    summary:
      "Thin-cap plaques rupture, platelets adhere, and fibrin completes an occlusive clot. STEMI is usually occlusion. NSTE-ACS is usually incomplete occlusion or supply-demand ischemia. Necrosis is what separates NSTEMI from unstable angina.",
    quiz: {
      stem: "Most STEMI events begin with which plaque event?",
      choices: [
        "Occlusive thrombosis on a ruptured or eroded plaque",
        "Slow fatty-streak growth without thrombosis",
        "Isolated coronary spasm with a normal artery wall in every case",
        "Venous valve failure in the legs",
      ],
      correct: 0,
      explain:
        "STEMI usually follows plaque rupture or erosion and occlusive coronary thrombosis.",
    },
  },
  "y2-path-heart-path": {
    points: {
      "MI timeline histology":
        "For the first hours after coronary occlusion, light microscopy may still look nearly normal. Coagulative necrosis becomes visible over the next hours, then neutrophils enter. Macrophages clear debris over days. Granulation tissue follows, and a collagen scar forms over weeks. Timing on microscopy is approximate and depends on reperfusion.",
      "Rheumatic heart":
        "Acute rheumatic fever can cause pancarditis after group A streptococcal pharyngitis. Aschoff bodies and Anitschkow cells are the histologic markers. Chronic rheumatic disease scars the mitral valve, with commissural fusion and stenosis.",
      "Endocarditis vegetations":
        "Infective endocarditis produces vegetations of fibrin, platelets, organisms, and inflammatory cells on a valve. Acute disease can destroy a previously normal valve. Subacute disease more often infects a previously abnormal valve and destroys tissue more slowly. A vegetation can embolize and can destroy valve tissue.",
      Cardiomyopathies:
        "Dilated cardiomyopathy enlarges the chambers and reduces systolic function. Hypertrophic cardiomyopathy thickens the wall, often the septum, and can obstruct outflow. Restrictive cardiomyopathy stiffens the ventricle and impairs filling. Dilation fails by weak emptying, hypertrophy can fail by obstruction, and restriction fails by poor filling.",
      Pericarditis:
        "Acute pericarditis is inflammation of the pericardium and can produce fibrinous exudate. A large effusion can progress to tamponade if pericardial pressure limits filling. Healing with fibrosis can produce constriction.",
    },
    clinical: {
      "MI timeline histology":
        "Coagulative necrosis appears hours after infarction, not in the first minutes.",
      "Rheumatic heart":
        "Chronic mitral stenosis is the classic late rheumatic lesion.",
      "Endocarditis vegetations":
        "A vegetation can embolize and can destroy valve tissue.",
      Cardiomyopathies:
        "Dilation, hypertrophy, and restriction fail by different mechanics.",
      Pericarditis:
        "Inflammation, effusion, tamponade, and constriction are sequential risks, not synonyms.",
    },
    vignette:
      "A man dies 2 days after a myocardial infarction. Microscopy of the infarct shows coagulative necrosis and a neutrophilic infiltrate. That timeline fits an infarct of about 1 to 3 days, not a scar and not a normal myocardium.",
    summary:
      "Infarct histology moves from early necrosis to inflammation, clearing, and scar. Rheumatic disease scars valves. Endocarditis forms vegetations. Cardiomyopathies are named by chamber geometry. Pericarditis can lead to effusion or constriction.",
    quiz: {
      stem: "Which histologic finding is expected hours after myocardial infarction?",
      choices: [
        "Coagulative necrosis of myocytes",
        "A mature collagen scar within the first hour",
        "Aschoff bodies as the defining infarct lesion",
        "Onion-skin change in the coronary artery as the myocardial necrosis itself",
      ],
      correct: 0,
      explain:
        "Coagulative necrosis becomes visible hours after infarction. Scar formation takes weeks.",
    },
  },
  "y2-cv-revascular": {
    points: {
      "Ischemic burden":
        "Revascularization is considered when ischemia is substantial, symptoms persist, or anatomy threatens a large territory. The decision uses symptoms, ischemic burden, ventricular function, and anatomy together. Exact thresholds belong to current guidelines.",
      "SYNTAX complexity concept":
        "SYNTAX is a way to score coronary anatomic complexity, including left-main disease, bifurcations, and calcification. Higher complexity favors surgical grafting in many teaching frameworks because stents may not cover the disease as completely. The score does not replace clinical judgment.",
      "STEMI door-to-device":
        "STEMI care prioritizes timely reperfusion of the occluded artery. Primary PCI is preferred when it can be delivered promptly. Fibrinolysis is the reperfusion alternative when PCI will be delayed and there is no contraindication.",
      "Shock Impella/ECMO idea":
        "In cardiogenic shock, mechanical support can unload the ventricle or oxygenate and pump blood when native output cannot support perfusion. These devices are bridges, not treatments of the occlusion itself. Reperfusion and the cause of shock still have to be addressed.",
      "Antiplatelet after stent":
        "A coronary stent is thrombogenic until it is covered. Dual antiplatelet therapy reduces stent thrombosis. Duration depends on stent type, bleeding risk, and whether the presentation was an acute coronary syndrome. Exact duration belongs to current guidelines.",
    },
    clinical: {
      "Ischemic burden":
        "Anatomy alone does not decide revascularization; ischemia and ventricular function matter.",
      "SYNTAX complexity concept":
        "Complex multivessel anatomy often shifts teaching preference toward bypass surgery.",
      "STEMI door-to-device":
        "The clock starts because occluded myocardium is being lost.",
      "Shock Impella/ECMO idea":
        "Support devices buy perfusion while the cause of shock is treated.",
      "Antiplatelet after stent":
        "Stopping antiplatelet therapy early raises the risk of stent thrombosis.",
    },
    vignette:
      "A patient with STEMI reaches a PCI-capable hospital promptly. The occluded artery can be opened now. Primary PCI is the reperfusion plan. Waiting for elective surgical discussion would leave the artery occluded.",
    summary:
      "Revascularization follows ischemic burden and anatomy. STEMI needs timely reperfusion. Stents need antiplatelet protection. Mechanical support can bridge cardiogenic shock while the cause is treated.",
    quiz: {
      stem: "What is the reperfusion priority in STEMI?",
      choices: [
        "Timely opening of the occluded artery",
        "Delaying reperfusion until a SYNTAX score is calculated the next day",
        "Stopping all antiplatelet therapy before primary PCI",
        "Treating STEMI as a venous thrombosis problem",
      ],
      correct: 0,
      explain:
        "STEMI care prioritizes timely reperfusion, usually with primary PCI when it is promptly available.",
    },
  },
  "y2-cv-hf-mechanisms": {
    points: {
      "HFrEF vs HFmrEF vs HFpEF phenotypes":
        "Heart failure is a syndrome of inadequate output or adequate output only at high filling pressure. Common teaching bands are HFrEF at an ejection fraction of 40% or less, HFmrEF from 41% to 49%, and HFpEF at 50% or more. HFrEF often has eccentric remodeling. HFpEF often has a stiff ventricle and comorbidity drivers. An ejection fraction that later rises above 40% after having been reduced is called improved EF.",
      "Frank–Starling in failure":
        "In a healthy ventricle, more end-diastolic stretch increases stroke volume. In decompensated HFrEF the Starling curve flattens. Extra volume then raises filling pressure and congestion more than it raises stroke volume.",
      "Neurohormonal activation":
        "Low output activates the sympathetic system and the renin-angiotensin-aldosterone system. Those responses support pressure at first. Chronic activation causes vasoconstriction, sodium retention, fibrosis, and further remodeling.",
      "Pulmonary edema hydrostatic":
        "Left-sided filling pressure is transmitted to the pulmonary capillaries. When capillary hydrostatic pressure exceeds the forces that keep fluid in the vessel, fluid enters the interstitium and then the alveoli. This is hydrostatic edema, not a primary permeability injury.",
      "Cardiogenic shock continuum":
        "Cardiogenic shock is pump failure that leaves tissues underperfused. The patient is often cool, with high filling pressures and high systemic vascular resistance. Fluids that help hypovolemia can worsen pulmonary edema in this physiology.",
    },
    clinical: {
      "HFrEF vs HFmrEF vs HFpEF phenotypes":
        "The ejection fraction band names the phenotype; congestion can occur in any band.",
      "Frank–Starling in failure":
        "A flat Starling curve means volume loading congests more than it augments output.",
      "Neurohormonal activation":
        "Disease-modifying therapy interrupts chronic sympathetic and RAAS signaling.",
      "Pulmonary edema hydrostatic":
        "Orthopnea and rales with high filling pressure fit hydrostatic pulmonary edema.",
      "Cardiogenic shock continuum":
        "Cool extremities and low output define shock physiology, not the edema alone.",
    },
    vignette:
      "A patient with an ejection fraction of 32% has orthopnea, elevated jugular venous pressure, and cool hands. The phenotype is HFrEF with congestion and low output. The ejection fraction is at or below 40%, so this is not HFpEF.",
    summary:
      "HFrEF, HFmrEF, and HFpEF are ejection-fraction phenotypes. Failure flattens the Starling curve and activates neurohormonal pathways. High left filling pressure causes hydrostatic pulmonary edema and can progress to cardiogenic shock.",
    quiz: {
      stem: "Which ejection-fraction band is the usual teaching definition of HFrEF?",
      choices: [
        "40% or less",
        "50% or more",
        "Exactly 55% with no remodeling",
        "Any ejection fraction, because bands are unused",
      ],
      correct: 0,
      explain:
        "HFrEF is taught as an ejection fraction of 40% or less. HFpEF is 50% or more, and HFmrEF is the band between them.",
    },
  },
  "y2-cv-valves-path": {
    points: {
      "Pressure gradients":
        "Stenosis restricts forward flow and creates a pressure gradient across the valve. Aortic stenosis raises left-ventricular systolic pressure above aortic pressure. Mitral stenosis raises left-atrial pressure above left-ventricular diastolic pressure.",
      "Volume overload vs pressure overload":
        "Stenosis causes pressure overload of the chamber behind the valve. Regurgitation causes volume overload because ejected blood returns. Pressure overload thickens the wall. Volume overload dilates the chamber.",
      "Murmur timing physics":
        "Aortic stenosis produces a systolic crescendo-decrescendo murmur, often at the right upper sternal border and radiating to the carotids. Mitral regurgitation produces a holosystolic murmur. Aortic regurgitation and mitral stenosis produce diastolic murmurs.",
      "Rheumatic vs calcific":
        "Rheumatic mitral stenosis follows commissural fusion after rheumatic fever. Calcific aortic stenosis is the common aortic stenosis of older adults, with leaflet calcification and restricted opening. Bicuspid aortic valves calcify earlier.",
      "Prosthetic considerations":
        "Mechanical valves last longer and need anticoagulation. Bioprosthetic valves need less anticoagulation and degenerate sooner. A new murmur, fever, or heart-failure change after valve replacement raises concern for thrombosis, leak, or endocarditis.",
    },
    clinical: {
      "Pressure gradients":
        "The chamber upstream of a stenotic valve faces the pressure load.",
      "Volume overload vs pressure overload":
        "Regurgitation dilates; stenosis thickens, until the chamber fails.",
      "Murmur timing physics":
        "Timing and location separate the common valve lesions.",
      "Rheumatic vs calcific":
        "Age and which valve is affected separate rheumatic mitral disease from calcific aortic stenosis.",
      "Prosthetic considerations":
        "Valve type changes anticoagulation needs and the complications to watch for.",
    },
    vignette:
      "An older adult has exertional syncope and a crescendo-decrescendo systolic murmur at the right upper sternal border radiating to the carotids. The lesion is aortic stenosis. A holosystolic murmur at the apex would instead suggest mitral regurgitation.",
    summary:
      "Stenosis creates a pressure gradient and pressure overload. Regurgitation creates volume overload. Murmur timing follows the cardiac cycle. Rheumatic and calcific disease affect different valves and ages.",
    quiz: {
      stem: "What hemodynamic load does valvular stenosis place on the chamber behind the valve?",
      choices: [
        "Pressure overload",
        "Pure volume overload from blood returning across the closed valve",
        "No load, because stenosis lowers chamber pressure",
        "Only an electrical load with no pressure change",
      ],
      correct: 0,
      explain:
        "Stenosis obstructs outflow or inflow and pressure-loads the chamber behind the valve.",
    },
  },
  "y2-cv-endocardium": {
    points: {
      "Vegetation architecture":
        "A vegetation is a mass of fibrin, platelets, organisms, and inflammatory cells attached to endothelium, usually on a valve. It can enlarge, embolize, or destroy leaflet tissue and cause regurgitation.",
      "Jet lesions":
        "A high-velocity regurgitant jet injures the endocardium where it strikes. Bacteria can seed that injured site. Jet lesions explain some vegetations on the atrial side of the mitral valve or the ventricular side of the aortic valve.",
      "Prosthetic biofilms":
        "Organisms on a prosthetic valve can form a biofilm that antibiotics penetrate poorly. Prosthetic-valve endocarditis often involves the sewing ring and can cause dehiscence or obstruction.",
      "Culture-negative causes":
        "Cultures stay negative when antibiotics were given first, when the organism is fastidious, or when the vegetation is not infective. Bartonella, Coxiella, and some fungi are classic fastidious causes. The label means the cause is not yet grown, not that infection is excluded.",
      "Embolic sequelae":
        "Left-sided vegetations embolize to the brain, spleen, kidney, or limbs. Right-sided vegetations embolize to the lungs. Emboli can be the presenting event.",
    },
    clinical: {
      "Vegetation architecture":
        "Fever plus a new regurgitant murmur raises concern for a destructive vegetation.",
      "Jet lesions":
        "Vegetations sit where flow injury makes the surface stickier.",
      "Prosthetic biofilms":
        "A prosthetic valve with fever is endocarditis until proved otherwise.",
      "Culture-negative causes":
        "Prior antibiotics are a common reason cultures are negative.",
      "Embolic sequelae":
        "A stroke in a patient with a left-sided vegetation can be embolic.",
    },
    vignette:
      "A patient with a mitral vegetation develops sudden aphasia. Left-sided vegetations embolize into the systemic arteries, including the brain. Pulmonary emboli would be the expected route from a tricuspid vegetation.",
    summary:
      "Vegetations are infected or sterile thrombotic masses on valves. Jets and prosthetic material create places for them to form. Left-sided emboli go to the body; right-sided emboli go to the lungs.",
    quiz: {
      stem: "Where do emboli from left-sided infective endocarditis usually travel?",
      choices: [
        "Into the systemic arteries, including brain, spleen, and kidney",
        "Only into the pulmonary arteries",
        "Only into the portal vein",
        "They remain confined to the right atrium",
      ],
      correct: 0,
      explain:
        "Left-sided vegetations embolize into the systemic circulation. Right-sided vegetations embolize to the lungs.",
    },
  },
  "y2-cv-pericardium": {
    points: {
      "Acute pericarditis":
        "Acute pericarditis is inflammation of the pericardium. Pain is often sharp, worse lying flat, and eased by sitting forward. A friction rub may be heard. The ECG can show diffuse ST elevation and PR depression.",
      Effusion:
        "Fluid can collect in the pericardial sac after inflammation, malignancy, bleeding, or heart failure. A slowly accumulating effusion may be tolerated. A rapid effusion can raise intrapericardial pressure at a much smaller volume.",
      "Tamponade equalization":
        "Tamponade occurs when pericardial pressure compresses the heart and limits filling. Diastolic pressures in the chambers equalize. Stroke volume and blood pressure fall, and pulsus paradoxus may appear.",
      "Constriction vs restriction":
        "Constriction is a rigid pericardium that limits filling and often causes a pericardial knock and early diastolic filling. Restriction is a stiff myocardium with a compliant pericardium. Both impair filling, and imaging plus hemodynamics separate them.",
      "Pulsus paradoxus mechanism":
        "In tamponade, inspiration increases right-heart filling inside a fixed pericardial space and reduces left-heart filling. Left-ventricular stroke volume falls, so systolic pressure drops more than usual during inspiration. A drop greater than 10 mm Hg is the usual teaching threshold.",
    },
    clinical: {
      "Acute pericarditis":
        "Positional pain and a rub point to pericarditis rather than a territorial ACS pattern.",
      Effusion:
        "The speed of accumulation matters more than the volume alone.",
      "Tamponade equalization":
        "Hypotension, elevated venous pressure, and equalized diastolic pressures are the tamponade pattern.",
      "Constriction vs restriction":
        "A rigid sac and a stiff muscle can look alike until imaging separates them.",
      "Pulsus paradoxus mechanism":
        "An exaggerated inspiratory fall in systolic pressure supports tamponade physiology.",
    },
    vignette:
      "After chest trauma, a patient is hypotensive with elevated jugular venous pressure and muffled heart sounds. Pulsus paradoxus is present. The concern is tamponade from rising intrapericardial pressure that equalizes diastolic filling pressures.",
    summary:
      "Pericarditis is inflammation. Effusion becomes tamponade when pressure limits filling and diastolic pressures equalize. Constriction is a rigid sac; restriction is stiff muscle. Pulsus paradoxus follows ventricular interdependence.",
    quiz: {
      stem: "What hemodynamic change defines tamponade physiology?",
      choices: [
        "Rising intrapericardial pressure limits filling and equalizes diastolic pressures",
        "Isolated aortic pressure overload with a normal pericardium",
        "Increased ventricular compliance and easier filling",
        "A fixed rise in ejection fraction",
      ],
      correct: 0,
      explain:
        "Tamponade compresses the heart, limits diastolic filling, and equalizes diastolic pressures.",
    },
  },
  "y2-cv-pericarditis-path": {
    points: {
      "Viral idiopathic":
        "Most acute pericarditis in otherwise well patients is viral or idiopathic. The course is usually self-limited. Recurrence can occur. Purulent bacterial pericarditis is less common and more dangerous.",
      Uremic:
        "Uremic pericarditis occurs in advanced kidney failure, often before dialysis is adequate. The pericardium can be fibrinous. Dialysis is the disease-directed treatment concept.",
      "Post-MI Dressler":
        "Early post-infarction pericarditis occurs in the first days over a transmural infarct. Dressler syndrome is a later autoimmune pericarditis, weeks after infarction. Timing separates the two.",
      Malignant:
        "Malignancy can seed the pericardium and cause effusion or tamponade. Lung and breast cancers and lymphoma are common sources. Bloody fluid raises this concern.",
      "Constriction physiology":
        "After inflammation, a fibrotic pericardium can become a rigid shell. Filling stops abruptly in early diastole. Venous pressure stays high, and the liver and legs congest.",
    },
    clinical: {
      "Viral idiopathic":
        "A typical viral prodrome and positional pain fit uncomplicated acute pericarditis.",
      Uremic:
        "Pericarditis in untreated advanced kidney failure is uremic until another cause is shown.",
      "Post-MI Dressler":
        "Pericarditis weeks after infarction is not the same event as early infarct pericarditis.",
      Malignant:
        "A large or bloody effusion needs a malignancy search.",
      "Constriction physiology":
        "Rigid-sac filling failure causes systemic congestion.",
    },
    vignette:
      "Six weeks after a myocardial infarction, a patient returns with pleuritic pain and a pericardial rub. The delay fits Dressler syndrome rather than the early fibrinous pericarditis of the first few days.",
    summary:
      "Pericarditis may be viral, uremic, post-infarction, or malignant. Timing after infarction separates early pericarditis from Dressler syndrome. Fibrotic healing can constrict filling.",
    quiz: {
      stem: "What does constrictive pericarditis do to filling?",
      choices: [
        "A rigid pericardium impairs diastolic filling",
        "It increases ventricular compliance and lowers venous pressure",
        "It causes isolated systolic pressure overload of the left ventricle only",
        "It opens an atrial septal defect",
      ],
      correct: 0,
      explain:
        "Constriction is a rigid sac that limits diastolic filling and raises venous pressure.",
    },
  },
  "y2-cv-shock-micro": {
    points: {
      "DO2 vs VO2":
        "Oxygen delivery, DO2, is cardiac output times arterial oxygen content. Oxygen consumption, VO2, is what tissues use. Shock begins when delivery cannot meet consumption, or when tissues cannot use delivered oxygen.",
      "Extractive compensation":
        "When delivery falls, tissues extract a larger fraction of arterial oxygen, so mixed venous oxygen saturation falls. Rising extraction is compensation. When extraction is maximal, further delivery failure raises lactate.",
      "Lactate as marker not alone":
        "Lactate rises when oxygen delivery or use fails, and also in some non-shock states. A falling lactate supports improving perfusion. Lactate alone does not name the shock phenotype.",
      "Warm vs cold extremes":
        "Cold extremities suggest low flow, as in cardiogenic, hypovolemic, or obstructive shock. Warm extremities with a wide pulse pressure suggest distributive shock after vasodilation. Skin findings support the phenotype and do not replace blood pressure and perfusion assessment.",
      "Goals of resuscitation conceptual":
        "Resuscitation aims to restore perfusion: mentation, urine output, skin perfusion, and lactate trend. The first move depends on the phenotype. Fluids, vasopressors, inotropes, drainage, or reperfusion are chosen for the broken mechanism. Numeric targets belong to current guidelines.",
    },
    clinical: {
      "DO2 vs VO2":
        "Low output, severe anemia, or hypoxemia can each drop oxygen delivery.",
      "Extractive compensation":
        "A low mixed venous saturation means tissues are extracting more oxygen from each unit of blood.",
      "Lactate as marker not alone":
        "Lactate trends with the exam; it does not classify shock by itself.",
      "Warm vs cold extremes":
        "Warm shock and cold shock point to different first therapies.",
      "Goals of resuscitation conceptual":
        "Reassess perfusion after each intervention.",
    },
    vignette:
      "A patient with pneumonia is warm, hypotensive, and has a rising lactate. After fluids, extremities stay warm and vascular resistance is low. The delivery problem is distributive vasodilation. Cold extremities and high filling pressures would instead suggest a low-flow phenotype.",
    summary:
      "Shock is failure of oxygen delivery relative to demand, or failure of use. Tissues compensate by extracting more oxygen. Lactate follows perfusion and does not name the phenotype. Warm and cold findings guide the first move.",
    quiz: {
      stem: "What is the core perfusion failure in shock?",
      choices: [
        "Tissue oxygen delivery is inadequate for demand, or oxygen cannot be used",
        "Oxygen delivery is always high and lactate cannot rise",
        "Shock is defined only by a single blood-pressure number",
        "Warm skin excludes every form of shock",
      ],
      correct: 0,
      explain:
        "Shock is inadequate tissue perfusion, usually from oxygen delivery that cannot meet demand.",
    },
  },
  "y2-cv-htn-path": {
    points: {
      "Essential multifactorial":
        "Most hypertension is essential, or primary. Genetic sodium handling, sympathetic tone, vascular stiffness, obesity, and diet interact. No single lesion explains the pressure rise.",
      RAAS:
        "Renin release raises angiotensin II. Angiotensin II constricts arterioles and stimulates aldosterone. Aldosterone retains sodium and water. The result is higher vascular resistance and higher volume.",
      "Secondary causes map":
        "Secondary hypertension is suggested by early onset, resistant pressure, or a specific clue. Renal artery stenosis, primary aldosteronism, pheochromocytoma, coarctation, and kidney parenchymal disease are the main maps. Drug and sleep causes also count.",
      "End-organ damage":
        "Chronic hypertension damages the heart, brain, kidney, retina, and aorta. Left-ventricular hypertrophy, stroke, chronic kidney disease, and retinopathy are the end-organ findings to look for.",
      "Hypertensive emergency vs urgency":
        "A hypertensive emergency is severe hypertension with acute end-organ damage, such as encephalopathy, aortic dissection, pulmonary edema, or acute kidney injury. Urgency is severe hypertension without acute end-organ damage. Emergency care is controlled reduction, not an automatic crash in pressure. Numeric thresholds belong to current guidelines.",
    },
    clinical: {
      "Essential multifactorial":
        "Most adults with hypertension have primary hypertension.",
      RAAS:
        "ACE inhibitors lower angiotensin II and aldosterone, which is why they reduce afterload and remodeling.",
      "Secondary causes map":
        "Resistant or early hypertension needs a secondary-cause search.",
      "End-organ damage":
        "The exam and labs look for heart, brain, kidney, and eye injury.",
      "Hypertensive emergency vs urgency":
        "Acute organ damage, not the pressure alone, defines an emergency.",
    },
    vignette:
      "A patient has a very high blood pressure, confusion, and papilledema. The pressure plus acute brain injury is a hypertensive emergency. The same pressure with a normal exam and no acute organ injury would be managed as urgency.",
    summary:
      "Most hypertension is multifactorial. RAAS raises resistance and volume. Secondary causes have recognizable maps. End-organ damage is what makes severe hypertension an emergency.",
    quiz: {
      stem: "How does angiotensin II raise blood pressure?",
      choices: [
        "It constricts arterioles and promotes aldosterone-mediated sodium retention",
        "It dilates arterioles and increases sodium excretion",
        "It blocks renin release and lowers vascular resistance",
        "It acts only as a diuretic with no vascular effect",
      ],
      correct: 0,
      explain:
        "Angiotensin II causes vasoconstriction and aldosterone release, raising resistance and volume.",
    },
  },
  "y2-cv-vascular": {
    points: {
      "Cystic medial degeneration":
        "Cystic medial degeneration is fragmentation of elastic fibers and loss of smooth muscle in the aortic media. The wall weakens. It is the histologic substrate for many thoracic aneurysms and dissections.",
      "Atherosclerotic AAA":
        "Abdominal aortic aneurysm is usually atherosclerotic and infrarenal. Wall weakening plus hemodynamic stress dilates the aorta. Rupture causes sudden pain and hemorrhagic shock.",
      "Stanford A/B":
        "Stanford type A involves the ascending aorta and is a surgical emergency because of rupture, tamponade, aortic regurgitation, and coronary involvement. Stanford type B begins distal to the left subclavian artery and is often managed medically at first unless complications appear.",
      "Marfan/Loeys teaching":
        "Marfan syndrome and Loeys-Dietz syndrome weaken the aortic media through connective-tissue gene defects. These patients can dissect at smaller diameters than patients with atherosclerotic aneurysm. Family history and body habitus are clues.",
      "Pulse deficits":
        "Dissection can occlude branch arteries. A pulse deficit, asymmetric blood pressure, stroke, or limb ischemia can be the clue. Chest or back pain plus a pulse deficit is dissection until proved otherwise.",
    },
    clinical: {
      "Cystic medial degeneration":
        "A weak media, not only a plaque, predisposes to thoracic dissection.",
      "Atherosclerotic AAA":
        "Sudden abdominal or back pain with hypotension in an older adult raises rupture concern.",
      "Stanford A/B":
        "Ascending involvement makes the dissection a type A emergency.",
      "Marfan/Loeys teaching":
        "Connective-tissue disease lowers the threshold for aortic surveillance and dissection.",
      "Pulse deficits":
        "Unequal pulses turn chest pain into a dissection evaluation.",
    },
    vignette:
      "A patient has sudden tearing chest pain radiating to the back and a weaker right radial pulse. The ascending aorta is involved on imaging. This is Stanford type A dissection and a surgical emergency.",
    summary:
      "Medial degeneration and connective-tissue disease weaken the thoracic aorta. Atherosclerotic aneurysm is usually abdominal. Type A dissection involves the ascending aorta. Pulse deficits show branch-vessel compromise.",
    quiz: {
      stem: "Which statement about Stanford type A dissection is correct?",
      choices: [
        "It involves the ascending aorta and is a surgical emergency",
        "It is limited to the descending aorta and never involves the arch branches",
        "It is the same lesion as an unruptured abdominal aneurysm",
        "It is diagnosed only when both radial pulses are equal",
      ],
      correct: 0,
      explain:
        "Stanford type A dissection involves the ascending aorta and needs emergency surgical evaluation.",
    },
  },
  "y2-cv-venous": {
    points: {
      "Virchow triad":
        "Venous thrombosis follows stasis, endothelial injury, and hypercoagulability. Immobility, surgery, cancer, pregnancy, and inherited thrombophilia each supply one or more of those conditions.",
      "Proximal DVT risk":
        "Proximal deep-vein thrombosis involves the popliteal vein or a more proximal vein. It embolizes more often than isolated calf thrombosis. Leg swelling, pain, and warmth are clues, and they are not specific.",
      "PE downstream":
        "Thrombus from a proximal leg or pelvic vein can embolize to the pulmonary arteries. Sudden dyspnea, pleuritic pain, hypoxemia, or shock can follow. Massive PE is obstructive shock.",
      "Post-thrombotic syndrome":
        "After DVT, damaged valves and residual obstruction can leave chronic swelling, pain, and skin change. This is post-thrombotic syndrome. It is a late consequence, not the acute clot itself.",
      "Provoked vs unprovoked":
        "A provoked thrombosis follows a transient risk such as surgery or immobility. An unprovoked thrombosis has no such trigger and raises more concern for ongoing risk, including occult cancer in selected patients. Duration of anticoagulation depends on that distinction and on bleeding risk. Exact duration belongs to current guidelines.",
    },
    clinical: {
      "Virchow triad":
        "A venous thrombus is explained by stasis, endothelial injury, hypercoagulability, or more than one of these.",
      "Proximal DVT risk":
        "Popliteal or more proximal clot has a higher embolic risk than isolated calf clot.",
      "PE downstream":
        "Unexplained dyspnea after leg swelling is PE until evaluated.",
      "Post-thrombotic syndrome":
        "Chronic swelling months later is a sequela of valve damage.",
      "Provoked vs unprovoked":
        "The trigger changes recurrence risk and treatment duration.",
    },
    vignette:
      "Ten days after hip surgery, a patient has a swollen thigh and then sudden dyspnea. Surgery supplied endothelial injury and immobility supplied stasis. Proximal thrombosis with sudden dyspnea raises concern for pulmonary embolism.",
    summary:
      "Virchow’s triad explains venous thrombosis. Proximal clot embolizes to the lung. Damaged valves cause post-thrombotic syndrome. Provoked and unprovoked clots carry different recurrence risks.",
    quiz: {
      stem: "Which set is Virchow’s triad?",
      choices: [
        "Stasis, endothelial injury, and hypercoagulability",
        "Preload, afterload, and contractility",
        "S1, S2, and S3",
        "Automaticity, reentry, and only atrial flutter",
      ],
      correct: 0,
      explain:
        "Venous thrombosis follows stasis, endothelial injury, and hypercoagulability.",
    },
  },
  "y2-cv-pulmonary-htn": {
    points: {
      "Pre vs post capillary hemodynamics":
        "Precapillary pulmonary hypertension comes from the pulmonary arteries or lung disease, with a normal left-heart filling pressure. Postcapillary pulmonary hypertension comes from left-heart disease that raises pulmonary venous pressure. The wedge pressure separates the two.",
      "Mean pulmonary artery pressure definition":
        "Current hemodynamic teaching defines pulmonary hypertension as a mean pulmonary artery pressure above 20 mm Hg at rest. Precapillary disease also requires a pulmonary vascular resistance above 2 Wood units and a wedge pressure of 15 mm Hg or less. Confirm the current ESC/ERS or equivalent definition before clinical use.",
      "RV strain":
        "The right ventricle fails when pulmonary vascular resistance stays high. Strain appears as dilation, reduced TAPSE or fractional area change, and elevated jugular venous pressure. Syncope or shock means the right ventricle can no longer fill the left heart.",
      "Group 1–5 clinical classification map":
        "Group 1 is pulmonary arterial hypertension. Group 2 is left-heart disease. Group 3 is lung disease or hypoxia. Group 4 is chronic thromboembolic disease. Group 5 is multifactorial or unclear mechanisms. Treatment follows the group.",
      "Cor pulmonale and syncope danger":
        "Cor pulmonale is right-ventricular hypertrophy or failure caused by pulmonary hypertension. Exertional syncope is dangerous because output cannot rise through the obstructed pulmonary bed. Sudden death can follow right-ventricular failure.",
    },
    clinical: {
      "Pre vs post capillary hemodynamics":
        "Wedge pressure separates left-heart pulmonary hypertension from precapillary disease.",
      "Mean pulmonary artery pressure definition":
        "A mean pulmonary artery pressure above 20 mm Hg is the current teaching threshold.",
      "RV strain":
        "Right-ventricular failure is the event that makes pulmonary hypertension lethal.",
      "Group 1–5 clinical classification map":
        "The group names the cause and the treatment path.",
      "Cor pulmonale and syncope danger":
        "Syncope in pulmonary hypertension is a high-risk sign.",
    },
    vignette:
      "A patient with chronic lung disease has dyspnea, a loud P2, and right-ventricular enlargement. The wedge pressure is normal and mean pulmonary artery pressure is 32 mm Hg. This is precapillary pulmonary hypertension from lung disease, Group 3.",
    summary:
      "Pulmonary hypertension is a mean pulmonary artery pressure above 20 mm Hg. Wedge pressure separates precapillary from postcapillary disease. Groups 1 through 5 name the cause. Right-ventricular failure and syncope are the danger signs.",
    quiz: {
      stem: "Which mean pulmonary artery pressure meets the current teaching definition of pulmonary hypertension?",
      choices: [
        "Above 20 mm Hg at rest",
        "Above 25 mm Hg at rest, the older cutoff still used as the current definition",
        "Any elevation of pulmonary artery systolic pressure alone",
        "A wedge pressure above 15 mm Hg regardless of mean pulmonary artery pressure",
      ],
      correct: 0,
      explain:
        "Current teaching defines pulmonary hypertension as a resting mean pulmonary artery pressure above 20 mm Hg. Confirm the current guideline definition in clinical care.",
    },
  },
  "y2-cv-congenital-leftouts": {
    points: {
      "ASD/VSD/PDA shunts":
        "Atrial septal defect, ventricular septal defect, and patent ductus arteriosus usually shunt left to right because systemic pressure exceeds pulmonary pressure. The extra pulmonary flow volume-loads the right heart or the left heart, depending on the lesion. A large shunt can cause heart failure in infancy.",
      Eisenmenger:
        "A long-standing left-to-right shunt can raise pulmonary vascular resistance. When pulmonary resistance exceeds systemic resistance, the shunt reverses and becomes right to left. Cyanosis appearing years after a known shunt suggests that reversal. This is Eisenmenger physiology.",
      Coarctation:
        "Coarctation is a narrowing of the aorta, usually just after the ductal insertion. Blood pressure is higher in the arms than in the legs, and femoral pulses are weak or delayed. Rib notching can appear from collateral flow.",
      "Tetralogy components":
        "Tetralogy of Fallot has a ventricular septal defect, pulmonary stenosis or right-ventricular outflow obstruction, right-ventricular hypertrophy, and an overriding aorta. The right-to-left shunt causes cyanosis. A hypercyanotic spell is a sudden increase in that shunt.",
      "Cyanotic vs acyanotic":
        "Acyanotic lesions usually shunt left to right or obstruct flow without mixing deoxygenated blood into the systemic circulation. Cyanotic lesions shunt right to left or mix blood, so systemic arterial oxygen falls. Tetralogy is cyanotic. An uncomplicated small ASD is acyanotic.",
    },
    clinical: {
      "ASD/VSD/PDA shunts":
        "Left-to-right shunts volume-load the circulation downstream of the shunt.",
      Eisenmenger:
        "Cyanosis appearing years after a known shunt suggests shunt reversal.",
      Coarctation:
        "Arm-leg pressure difference and delayed femoral pulses are the bedside clues.",
      "Tetralogy components":
        "All four features are required for the tetralogy diagnosis.",
      "Cyanotic vs acyanotic":
        "Cyanosis means deoxygenated blood is reaching the systemic arteries.",
    },
    vignette:
      "An adult with a childhood ventricular septal defect now has cyanosis and clubbing. Pulmonary hypertension has reversed the shunt. That change is Eisenmenger physiology, not an uncomplicated left-to-right shunt.",
    summary:
      "ASD, VSD, and PDA usually shunt left to right. Eisenmenger is shunt reversal after pulmonary hypertension. Coarctation raises arm pressure above leg pressure. Tetralogy is a cyanotic four-part lesion.",
    quiz: {
      stem: "What is Eisenmenger physiology?",
      choices: [
        "Shunt reversal to right-to-left flow after pulmonary hypertension",
        "A left-to-right shunt that never changes direction",
        "Isolated coarctation with higher leg pressures than arm pressures",
        "A pericardial knock from constriction",
      ],
      correct: 0,
      explain:
        "Eisenmenger physiology is reversal of a previous left-to-right shunt after pulmonary vascular resistance rises.",
    },
  },
  "y2-cv-arrhythmia-mech": {
    points: {
      Automaticity:
        "Automaticity is spontaneous phase-4 depolarization. Sinus automaticity is normal. Enhanced automaticity in atrial or ventricular tissue can cause ectopic tachycardia. Escape rhythms are automaticity appearing when the sinus node fails.",
      "Triggered activity afterdepolarizations":
        "Early afterdepolarizations occur during repolarization and are promoted by a long QT. Delayed afterdepolarizations occur after repolarization and are promoted by calcium overload, as in digoxin toxicity. A long QT or a digoxin effect therefore points to triggered beats.",
      Reentry:
        "Reentry needs two pathways, unidirectional block in one pathway, and slow conduction so the blocked pathway recovers in time to be reentered. Most sustained tachycardias use a reentrant circuit.",
      "WPW accessory":
        "Wolff-Parkinson-White conduction uses an atrioventricular accessory pathway. The ECG shows a short PR and a delta wave. A circus-movement tachycardia can travel down the AV node and up the pathway, or the reverse.",
      "Electrolyte triggers":
        "Hypokalemia and hypomagnesemia promote triggered activity and torsades. Hyperkalemia slows conduction and can widen the QRS. Electrolytes are checked before an arrhythmia is labeled idiopathic.",
    },
    clinical: {
      Automaticity:
        "A warm-up and cool-down tachycardia suggests automaticity rather than sudden-onset reentry.",
      "Triggered activity afterdepolarizations":
        "A long QT or digoxin effect points to triggered beats.",
      Reentry:
        "A sudden-onset regular tachycardia often uses a reentrant circuit.",
      "WPW accessory":
        "A short PR and delta wave mean preexcitation.",
      "Electrolyte triggers":
        "Correct potassium and magnesium before calling the rhythm unexplained.",
    },
    vignette:
      "An ECG in sinus rhythm shows a short PR interval and a slurred QRS upstroke. That delta wave means ventricular preexcitation through an accessory pathway. The mechanism of a later regular tachycardia may be reentry using that pathway.",
    summary:
      "Arrhythmias arise from automaticity, triggered afterdepolarizations, or reentry. WPW is accessory-pathway conduction. Electrolyte disorders trigger or worsen these rhythms.",
    quiz: {
      stem: "Which conditions are required for reentry?",
      choices: [
        "Two pathways, unidirectional block, and slow conduction",
        "A single pathway with infinitely fast conduction",
        "Absence of any refractory period",
        "Only sinus automaticity with no circuit",
      ],
      correct: 0,
      explain:
        "Reentry requires a circuit, unidirectional block, and conduction slow enough for recovery of the blocked limb.",
    },
  },
  "y2-cv-syncope-phys": {
    points: {
      "Cerebral hypoperfusion":
        "Syncope is a transient loss of consciousness from global cerebral hypoperfusion, with spontaneous recovery. It is not a seizure, and it is not a focal stroke. The blood-pressure or output drop is brief.",
      "Reflex vasodilation":
        "Reflex, or neurally mediated, syncope combines vasodilation and often bradycardia. Triggers include pain, prolonged standing, and micturition. The prodrome is often warmth, nausea, and dimming vision.",
      Orthostasis:
        "Orthostatic syncope follows a fall in venous return on standing. Volume loss, autonomic failure, and drugs that block vasoconstriction are common causes. A documented pressure drop on standing supports the diagnosis.",
      "Obstructive fixed output":
        "Fixed-output lesions such as aortic stenosis, hypertrophic obstructive cardiomyopathy, or pulmonary hypertension can cause exertional syncope. Output cannot rise with demand, so cerebral perfusion falls.",
      Arrhythmic:
        "A sudden arrhythmia can drop output without a prodrome. Ventricular tachycardia, complete heart block, and sinus pauses are the dangerous examples. Syncope without warning during exertion or while supine raises this concern.",
    },
    clinical: {
      "Cerebral hypoperfusion":
        "Recovery is spontaneous because perfusion returns.",
      "Reflex vasodilation":
        "A situational trigger and a prodrome fit reflex syncope.",
      Orthostasis:
        "Symptoms on standing with a pressure drop fit orthostasis.",
      "Obstructive fixed output":
        "Exertional syncope with a loud systolic murmur raises concern for aortic stenosis.",
      Arrhythmic:
        "Abrupt syncope without a prodrome is arrhythmic until proved otherwise.",
    },
    vignette:
      "An older adult loses consciousness during exertion and has a delayed carotid upstroke with a systolic murmur. Fixed output from aortic stenosis explains exertional syncope. A prodrome of nausea after prolonged standing would instead suggest reflex syncope.",
    summary:
      "Syncope is transient global cerebral hypoperfusion. Reflex, orthostatic, obstructive, and arrhythmic mechanisms drop cerebral flow in different settings.",
    quiz: {
      stem: "What is syncope?",
      choices: [
        "Transient loss of consciousness from global cerebral hypoperfusion, with spontaneous recovery",
        "A focal neurologic deficit that lasts for days",
        "A seizure that always begins with tongue biting",
        "Any dizziness without a change in consciousness",
      ],
      correct: 0,
      explain:
        "Syncope is brief global cerebral hypoperfusion causing loss of consciousness, followed by spontaneous recovery.",
    },
  },
  "y2-cv-devices": {
    points: {
      "Pacemaker indications conceptual":
        "A pacemaker treats symptomatic bradycardia or high-risk conduction block when the slow rhythm causes hypoperfusion or pauses. The device supplies a timed impulse when the intrinsic beat is too slow. It does not treat ventricular fibrillation.",
      "ICD primary/secondary prevention concepts":
        "An implantable cardioverter-defibrillator treats life-threatening ventricular tachycardia or fibrillation. Secondary prevention means the patient has already survived such an arrhythmia. Primary prevention means the risk is high but the arrhythmia has not yet occurred. Exact eligibility belongs to current guidelines.",
      "LVAD physiology":
        "A left-ventricular assist device pumps blood from the left ventricle to the aorta and unloads the ventricle. Flow may be continuous, so the pulse can be weak or absent. Blood pressure is often measured as a mean pressure.",
      "IABP counterpulsation":
        "An intra-aortic balloon inflates in diastole and raises diastolic coronary perfusion pressure. It deflates just before systole and lowers the pressure the left ventricle ejects against. The result is better coronary supply and lower afterload.",
      "ECMO idea":
        "Venoarterial ECMO drains venous blood, oxygenates it, and returns it to the arterial system. It supports both oxygenation and perfusion when the heart and lungs cannot. It is a bridge, and limb ischemia plus bleeding are major complications.",
    },
    clinical: {
      "Pacemaker indications conceptual":
        "Symptomatic pauses or complete heart block are pacing problems.",
      "ICD primary/secondary prevention concepts":
        "An ICD is for ventricular tachyarrhythmia risk, not for ordinary sinus bradycardia.",
      "LVAD physiology":
        "A weak pulse on an LVAD can be expected with continuous flow.",
      "IABP counterpulsation":
        "Diastolic inflation supports coronary flow; presystolic deflation unloads the ventricle.",
      "ECMO idea":
        "VA-ECMO is temporary cardiopulmonary support, not definitive repair.",
    },
    vignette:
      "A patient collapses in ventricular fibrillation and is defibrillated successfully. A later ICD would be secondary prevention, because the life-threatening ventricular arrhythmia has already occurred. A pacemaker alone would not treat recurrent ventricular fibrillation.",
    summary:
      "Pacemakers treat dangerous bradycardia. ICDs treat ventricular tachyarrhythmias. LVADs unload the left ventricle. Balloon pumps raise diastolic coronary pressure and lower afterload. VA-ECMO supports oxygenation and perfusion as a bridge.",
    quiz: {
      stem: "What arrhythmia problem does an ICD treat?",
      choices: [
        "Life-threatening ventricular tachycardia or fibrillation",
        "Isolated sinus bradycardia with normal perfusion",
        "Atrial premature beats only",
        "First-degree AV block with no symptoms",
      ],
      correct: 0,
      explain:
        "ICDs detect and treat life-threatening ventricular tachyarrhythmias.",
    },
  },
  "y2-cv-pregnancy": {
    points: {
      "↑CO":
        "Cardiac output rises substantially in pregnancy, often by about 30% to 50%, from a higher stroke volume and a higher heart rate. The rise begins in the first trimester and peaks in the later second or early third trimester. Labor raises output further.",
      "↓SVR":
        "Systemic vascular resistance falls because of vasodilation, including the low-resistance placental circulation. Blood pressure usually falls in mid-pregnancy and returns toward baseline later. The fall in resistance is why output can rise without a large rise in pressure.",
      "Anemia dilutional":
        "Plasma volume expands more than red-cell mass. Hemoglobin concentration falls even though red-cell mass has risen. This is dilutional anemia of pregnancy.",
      Aortocaval:
        "The gravid uterus can compress the inferior vena cava when the patient lies supine. Venous return falls, and cardiac output and blood pressure fall. Left lateral tilt restores venous return.",
      "High-risk lesions":
        "Severe aortic stenosis, pulmonary hypertension, Eisenmenger physiology, and a dilated or dissected aorta are poorly tolerated because pregnancy demands higher output and lower resistance. These lesions need specialist planning before labor.",
    },
    clinical: {
      "↑CO":
        "A higher resting heart rate and output are expected, not automatically pathologic.",
      "↓SVR":
        "Mid-pregnancy blood pressure often falls as resistance falls.",
      "Anemia dilutional":
        "A modest hemoglobin fall can be dilutional if red-cell mass is adequate.",
      Aortocaval:
        "Supine hypotension in late pregnancy is relieved by left lateral tilt.",
      "High-risk lesions":
        "Fixed-output and pulmonary vascular lesions carry high maternal risk.",
    },
    vignette:
      "A woman in late pregnancy becomes lightheaded while lying flat and recovers when turned onto her left side. The gravid uterus had compressed the vena cava and reduced venous return. This is aortocaval compression, not heart failure.",
    summary:
      "Pregnancy raises cardiac output and lowers systemic vascular resistance. Plasma volume expansion causes dilutional anemia. Supine caval compression reduces venous return. Fixed-output and pulmonary vascular lesions are high risk.",
    quiz: {
      stem: "What happens to cardiac output during pregnancy?",
      choices: [
        "It rises substantially, driven by higher stroke volume and heart rate",
        "It falls because systemic vascular resistance rises",
        "It stays unchanged from conception to delivery",
        "It rises only if plasma volume fails to expand",
      ],
      correct: 0,
      explain:
        "Cardiac output rises substantially in pregnancy because stroke volume and heart rate both increase.",
    },
  },
  "y2-cv-aging": {
    points: {
      "Arterial stiffness":
        "Aging arteries lose elastic recoil. Systolic pressure rises and diastolic pressure often falls, so pulse pressure widens. The left ventricle ejects into a stiffer aorta.",
      "Diastolic dysfunction":
        "The older ventricle relaxes more slowly and is less compliant. Filling pressure rises, especially with tachycardia that shortens diastole. Pulmonary congestion with a preserved ejection fraction fits this diastolic failure. HFpEF becomes more common with age.",
      "Sick sinus":
        "Sinus-node fibrosis makes bradycardia and pauses more common. Tachycardia-bradycardia syndrome combines atrial tachyarrhythmia with slow sinus recovery. Symptoms are fatigue, pauses, or syncope.",
      "Aortic sclerosis":
        "Aortic sclerosis is leaflet thickening without a significant gradient. Aortic stenosis has a gradient and restricted opening. The murmur of sclerosis is softer and the carotid upstroke is preserved.",
      "Frailty interaction":
        "Frailty reduces reserve. The same blood-pressure drug, diuretic, or procedure causes more hypotension, falls, or kidney injury. Treatment choices have to account for that reduced reserve.",
    },
    clinical: {
      "Arterial stiffness":
        "Isolated systolic hypertension is the usual pressure pattern of a stiff aorta.",
      "Diastolic dysfunction":
        "Pulmonary congestion with a preserved ejection fraction fits diastolic failure.",
      "Sick sinus":
        "Unexplained pauses or alternating fast and slow atrial rhythms suggest sinus-node disease.",
      "Aortic sclerosis":
        "A murmur without a gradient is sclerosis, not severe stenosis.",
      "Frailty interaction":
        "The same regimen is not equally safe in a frail older adult.",
    },
    vignette:
      "An 82-year-old has a blood pressure of 168/68 mm Hg and a wide pulse pressure. The arteries are stiff. The low diastolic pressure and high systolic pressure fit aging vascular change rather than a high-output state.",
    summary:
      "Aging stiffens arteries and widens pulse pressure, slows ventricular relaxation, and promotes sinus-node disease. Aortic sclerosis is not stenosis. Frailty lowers the margin for aggressive treatment.",
    quiz: {
      stem: "How does arterial aging usually change pulse pressure?",
      choices: [
        "Stiffening widens pulse pressure, often with a higher systolic pressure",
        "Pulse pressure narrows because the aorta becomes more elastic",
        "Systolic and diastolic pressures both fall to the same degree",
        "Diastolic pressure rises more than systolic pressure, narrowing pulse pressure",
      ],
      correct: 0,
      explain:
        "Loss of arterial elasticity widens pulse pressure, typically with isolated systolic hypertension.",
    },
  },
  "y2-cv-sports": {
    points: {
      "Eccentric remodeling endurance":
        "Endurance training volume-loads the ventricle. Chambers dilate and wall thickness increases modestly. This eccentric remodeling supports a large stroke volume and a slow resting heart rate.",
      "Concentric strength":
        "Strength training pressure-loads the ventricle. Wall thickness increases with less chamber dilation. Marked concentric hypertrophy raises concern for hypertrophic cardiomyopathy rather than training alone.",
      "ECG variants":
        "Athletes can have sinus bradycardia, first-degree AV block, early repolarization, and voltage criteria for hypertrophy. T-wave inversion beyond V1, pathologic Q waves, and preexcitation are not accepted as normal training changes.",
      "When to restrict":
        "Restriction is considered when a diagnosis carries sudden-death risk during intense sport, such as symptomatic hypertrophic cardiomyopathy, arrhythmogenic cardiomyopathy, or unexplained exertional syncope. The decision is individualized and specialist-guided.",
      "HCM red flags":
        "Red flags for hypertrophic cardiomyopathy include asymmetric septal hypertrophy, a family history of sudden death, unexplained syncope, and pathologic Q waves or deep T-wave inversions. Athlete’s heart does not produce a thick septum with a small cavity and a family history of sudden death.",
    },
    clinical: {
      "Eccentric remodeling endurance":
        "Chamber dilation with a high stroke volume can be physiologic in an endurance athlete.",
      "Concentric strength":
        "Marked wall thickening is not the expected endurance pattern.",
      "ECG variants":
        "Know which athlete ECG findings are normal and which need evaluation.",
      "When to restrict":
        "Sudden-death risk, not athletic success, drives restriction.",
      "HCM red flags":
        "Family history and pathologic ECG changes separate cardiomyopathy from training.",
    },
    vignette:
      "A competitive athlete has exertional syncope, a family history of sudden death, and marked septal hypertrophy. Those findings are hypertrophic cardiomyopathy red flags. Endurance remodeling alone does not cause exertional syncope and a family history of sudden death.",
    summary:
      "Endurance training dilates the ventricle. Strength training thickens it modestly. Some ECG changes are normal in athletes. Syncope, family sudden death, and marked hypertrophy are cardiomyopathy red flags.",
    quiz: {
      stem: "Which finding argues against simple athlete’s heart?",
      choices: [
        "Exertional syncope with a family history of sudden death and marked septal hypertrophy",
        "Sinus bradycardia in an asymptomatic endurance athlete",
        "Mild chamber dilation with a large stroke volume",
        "Early repolarization without symptoms",
      ],
      correct: 0,
      explain:
        "Syncope, familial sudden death, and marked septal hypertrophy are red flags for hypertrophic cardiomyopathy.",
    },
  },
};

export function cvTeaching(topicKey: string): CvTeaching | undefined {
  return CV_TEACHING[topicKey];
}
