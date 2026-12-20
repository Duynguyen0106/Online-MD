export type CellMolQuiz = {
  stem: string;
  choices: [string, string, string, string];
  correct: 0 | 1 | 2 | 3;
  explain: string;
};

export type CellMolTeaching = {
  points: Record<string, string>;
  clinical: Record<string, string>;
  vignette: string;
  summary: string;
  quiz: CellMolQuiz;
};

export const CELL_MOL_TEACHING: Record<string, CellMolTeaching> = {
  "y1-cell-dna-rep": {
    points: {
      "Helicase/pol/ligase coordination":
        "Helicase unwinds the duplex. DNA polymerase reads the template and adds nucleotides. Ligase seals nicks, including those between Okazaki fragments on the lagging strand. If any one of these steps fails, the fork stalls or the new strand is left broken.",
      "Proofreading exonuclease":
        "Replicative polymerases carry 3′→5′ exonuclease activity. A mismatched base is removed before synthesis continues. Loss of proofreading raises the mutation rate even when later repair pathways are intact.",
      "Mismatch repair (Lynch)":
        "Mismatch repair corrects errors that escape proofreading, especially small insertions and deletions at microsatellites. Germline loss of a mismatch-repair gene causes Lynch syndrome, with microsatellite instability and a high risk of colorectal and endometrial cancer.",
      "Nucleotide excision repair (XP)":
        "Nucleotide excision repair removes bulky lesions, including ultraviolet-induced pyrimidine dimers. Xeroderma pigmentosum is failure of this pathway, with extreme sun sensitivity and a very high risk of skin cancer.",
      "Double-strand break repair (NHEJ/HR)":
        "Non-homologous end joining rejoins broken ends throughout the cycle and is error-prone. Homologous recombination uses a sister chromatid in S and G2 and is more accurate. BRCA1/2 defects impair homologous recombination and leave tumors dependent on other repair routes.",
    },
    clinical: {
      "Helicase/pol/ligase coordination":
        "A stalled or broken replication fork is a source of mutation and cell-cycle arrest.",
      "Proofreading exonuclease":
        "Defective proofreading increases mutation burden in dividing cells.",
      "Mismatch repair (Lynch)":
        "A colon or endometrial cancer pedigree with microsatellite instability points to mismatch-repair loss.",
      "Nucleotide excision repair (XP)":
        "Childhood sunburn and early skin cancers point to nucleotide-excision-repair failure.",
      "Double-strand break repair (NHEJ/HR)":
        "Breast or ovarian cancer clusters with homologous-recombination failure change DNA-repair therapy logic.",
    },
    vignette:
      "A 42-year-old has colorectal cancer. His father and paternal aunt had colon cancer before age 50. The tumor shows microsatellite instability. The broken pathway is mismatch repair, the pathway lost in Lynch syndrome. Ultraviolet dimers would instead implicate nucleotide excision repair.",
    summary:
      "Replication stays accurate by unwinding, synthesis, ligation, proofreading, and pathway-specific repair. Lynch syndrome, xeroderma pigmentosum, and BRCA-related cancers map to mismatch repair, nucleotide excision repair, and homologous recombination.",
    quiz: {
      stem: "A colon cancer shows microsatellite instability. Which repair defect best explains this finding?",
      choices: [
        "Mismatch repair",
        "Nucleotide excision repair of ultraviolet dimers",
        "Homologous recombination of double-strand breaks only",
        "Failure of lagging-strand ligase with no effect on microsatellites",
      ],
      correct: 0,
      explain:
        "Mismatch repair corrects replication errors at microsatellites. Its germline loss causes Lynch syndrome and microsatellite instability.",
    },
  },
  "y1-cell-transcribe": {
    points: {
      "Promoters/enhancers":
        "A promoter positions RNA polymerase at the start of a gene. Enhancers raise transcription from a distance by looping to the promoter. Loss or misuse of either element changes how much RNA is made without changing the coding sequence.",
      "RNA pol II CTD":
        "The C-terminal domain of RNA polymerase II is phosphorylated as the enzyme moves from initiation to elongation. That phosphorylation coordinates capping, splicing, and polyadenylation with transcription. If that coupling fails, the transcript is processed poorly and cannot be translated faithfully.",
      "Splicing snRNPs":
        "Spliceosomal snRNPs recognize splice sites and remove introns. A splice-site mutation can skip an exon or retain an intron, so the protein is shortened or frameshifted even though the exons themselves look intact.",
      Polyadenylation:
        "Cleavage and polyadenylation finish the 3′ end of most messenger RNAs. The poly-A tail supports export, stability, and translation. A failed tail leaves the transcript unstable.",
      "Alternative splicing clinical diversity":
        "One gene can yield several proteins by including or skipping exons. Alternative splicing explains tissue-specific isoforms and some disease alleles that change splice choice rather than an amino acid.",
    },
    clinical: {
      "Promoters/enhancers":
        "A promoter or enhancer variant can silence a gene whose exons are normal.",
      "RNA pol II CTD":
        "Uncoupled processing produces messenger RNA that cannot be translated faithfully.",
      "Splicing snRNPs":
        "Thalassemia alleles often act by breaking a splice site rather than deleting the globin gene.",
      Polyadenylation:
        "An unstable transcript lowers protein output even when transcription starts normally.",
      "Alternative splicing clinical diversity":
        "The same gene can produce different clinical effects in different tissues because exon choice differs.",
    },
    vignette:
      "A child has beta-thalassemia. Sequencing shows a base change at an intron border, and the exons are intact. The mutation disrupts splicing, so usable beta-globin messenger RNA falls. The gene is present; the RNA is not processed correctly.",
    summary:
      "Transcription starts at promoters, is boosted by enhancers, and is coupled to capping, splicing, and polyadenylation. Splice-site mutations change the protein by changing the RNA.",
    quiz: {
      stem: "A beta-globin allele has intact exons but a mutation at an intron border. Which step fails first?",
      choices: [
        "Intron removal by the spliceosome",
        "DNA helicase unwinding at the replication fork",
        "Signal-recognition-particle docking at the ribosome",
        "Lysosomal mannose-6-phosphate tagging",
      ],
      correct: 0,
      explain:
        "Splice-site mutations prevent normal intron removal, so the messenger RNA and protein are abnormal even when exons are intact.",
    },
  },
  "y1-cell-translate": {
    points: {
      "Initiation factors":
        "Initiation factors assemble the ribosome on messenger RNA and place the first tRNA at the start codon. If initiation fails, no polypeptide is made from that transcript.",
      "Elongation/termination":
        "Elongation adds amino acids in codon order. A stop codon recruits release factors, and the finished chain leaves the ribosome. A premature stop codon truncates the protein.",
      "Signal recognition particle":
        "The signal recognition particle binds a hydrophobic signal sequence as it emerges from the ribosome and docks the complex at the rough endoplasmic reticulum. Without that docking, secretory and membrane proteins are not delivered to the secretory path.",
      "ER vs cytosolic destinies":
        "Cytosolic proteins are finished on free ribosomes. Secreted proteins, membrane proteins, and lysosomal enzymes enter the endoplasmic reticulum co-translationally and then move through the Golgi. The destination is decided by the signal sequence and by which ribosome translates the protein.",
      "Antibiotics targeting bacterial ribosomes conceptually":
        "Bacterial ribosomes differ enough from cytosolic human ribosomes that several antibiotics can block bacterial initiation, elongation, or peptide-bond formation. The same principle explains selective toxicity and why mitochondrial ribosomes can be an off-target.",
    },
    clinical: {
      "Initiation factors":
        "Failed initiation lowers protein output from an otherwise normal transcript.",
      "Elongation/termination":
        "A premature stop codon yields a truncated protein or nonsense-mediated decay.",
      "Signal recognition particle":
        "A secretory protein that never docks at the endoplasmic reticulum does not reach the cell surface or the outside of the cell.",
      "ER vs cytosolic destinies":
        "The destination of a protein is decided by its signal sequence and by which ribosome translates it.",
      "Antibiotics targeting bacterial ribosomes conceptually":
        "Selective antibiotics exploit differences between bacterial and human ribosomes.",
    },
    vignette:
      "A nascent secretory protein has a normal amino-acid sequence, but it remains in the cytosol and never enters the endoplasmic reticulum. The missing step is signal-recognition-particle docking. Translation occurred; targeting did not.",
    summary:
      "Translation builds the chain. The signal recognition particle then sends secretory and membrane proteins into the endoplasmic reticulum. Bacterial ribosomes are similar enough to be essential and different enough to be drug targets.",
    quiz: {
      stem: "A secretory protein is translated but remains in the cytosol. Which step failed?",
      choices: [
        "Signal recognition particle docking at the endoplasmic reticulum",
        "Mismatch repair of a microsatellite",
        "Homologous recombination after a double-strand break",
        "Selectin-mediated neutrophil rolling",
      ],
      correct: 0,
      explain:
        "The signal recognition particle directs nascent secretory and membrane proteins to the endoplasmic reticulum.",
    },
  },
  "y1-cell-collagen": {
    points: {
      "Gly-X-Y repeats":
        "Collagen chains repeat Gly-X-Y. Glycine is small enough to sit inside the triple helix. Every third residue must be glycine for the helix to pack. A break in that Gly-X-Y repeat prevents a stable triple helix.",
      "Hydroxylation needs vitamin C":
        "Prolyl and lysyl hydroxylases need vitamin C. Hydroxyproline stabilizes the triple helix. In scurvy, under-hydroxylated collagen is weak, so vessels and wounds fail.",
      "Crosslinking lysyl oxidase":
        "Lysyl oxidase cross-links collagen and elastin outside the cell. Cross-links give tensile strength. Weak cross-linking leaves connective tissue fragile.",
      "Osteogenesis imperfecta glycine mutations":
        "A glycine substitution in type I collagen breaks helix packing. Osteogenesis imperfecta follows, with fractures and often blue sclerae.",
      "Ehlers–Danlos subtypes teaching":
        "Ehlers–Danlos syndromes are a group of collagen and collagen-processing disorders. Skin hyperextensibility, joint laxity, and, in vascular forms, arterial rupture are the clinical pattern. The subtype follows the broken step, not one shared mutation.",
    },
    clinical: {
      "Gly-X-Y repeats":
        "A break in the Gly-X-Y repeat prevents a stable triple helix.",
      "Hydroxylation needs vitamin C":
        "Bleeding gums, perifollicular hemorrhage, and poor wound healing follow vitamin C deficiency.",
      "Crosslinking lysyl oxidase":
        "Poor cross-linking weakens vessels, skin, and bone matrix.",
      "Osteogenesis imperfecta glycine mutations":
        "Recurrent fractures with blue sclerae point to type I collagen failure.",
      "Ehlers–Danlos subtypes teaching":
        "Joint laxity with fragile skin or vessels points to an Ehlers–Danlos subtype.",
    },
    vignette:
      "A sailor with months of poor diet has bleeding gums, perifollicular hemorrhages, and wounds that will not heal. Collagen is under-hydroxylated because prolyl hydroxylase lacks vitamin C. The Gly-X-Y sequence is intact; the helix is unstable.",
    summary:
      "Collagen strength depends on the glycine repeat, vitamin C–dependent hydroxylation, helix assembly, and extracellular cross-linking. Scurvy and osteogenesis imperfecta break different steps in that chain.",
    quiz: {
      stem: "Poor wound healing and perifollicular hemorrhage follow vitamin C deficiency because vitamin C is required for which collagen step?",
      choices: [
        "Hydroxylation of proline and lysine",
        "Removal of introns from collagen messenger RNA",
        "Mannose-6-phosphate tagging of lysosomal enzymes",
        "Selectin rolling of neutrophils",
      ],
      correct: 0,
      explain:
        "Prolyl and lysyl hydroxylases need vitamin C. Without hydroxylation, the collagen helix is unstable.",
    },
  },
  "y1-cell-ecm": {
    points: {
      "Collagen/elastin/proteoglycans":
        "Collagen resists tension, elastin allows recoil, and proteoglycans hold water and resist compression. The matrix is a mechanical tissue, not empty space between cells.",
      "Integrin–FAK signaling":
        "Integrins bind matrix ligands and connect them to the cytoskeleton. Focal adhesion kinase carries that contact into survival and migration signals. Loss of anchorage normally withdraws those signals.",
      "MMPs in invasion":
        "Matrix metalloproteinases degrade basement membrane and interstitial matrix. Controlled protease activity is used in remodeling. Tumor cells use the same enzymes to invade.",
      "Basement membrane breach":
        "The basement membrane separates epithelium from stroma. Carcinoma in situ has not crossed it. Invasion through it is the step to invasive carcinoma.",
      "Anoikis resistance":
        "Anoikis is apoptosis triggered by loss of anchorage. Cancer cells that survive without matrix attachment can travel and colonize elsewhere.",
    },
    clinical: {
      "Collagen/elastin/proteoglycans":
        "The dominant matrix protein predicts whether a tissue fails by tearing, losing recoil, or losing turgor.",
      "Integrin–FAK signaling":
        "Anchorage signals keep normal epithelial cells alive in their proper place.",
      "MMPs in invasion":
        "Protease-driven matrix breakdown lets tumor cells leave the epithelium.",
      "Basement membrane breach":
        "Basement-membrane invasion separates in situ from invasive carcinoma.",
      "Anoikis resistance":
        "Survival without anchorage is required for circulating tumor cells to remain viable.",
    },
    vignette:
      "A breast biopsy shows malignant glands that have crossed the basement membrane into stroma. The histologic step that has occurred is invasion. Carcinoma in situ would still be confined above an intact basement membrane.",
    summary:
      "Matrix proteins give tissue its mechanics. Integrins read that matrix. Invasion requires basement-membrane breach, and metastasis also requires survival without anchorage.",
    quiz: {
      stem: "Which finding best marks the transition from carcinoma in situ to invasive carcinoma?",
      choices: [
        "Breach of the basement membrane",
        "Increase in cell size without an increase in cell number",
        "Reversible squamous metaplasia",
        "Maternal transmission of mitochondrial DNA",
      ],
      correct: 0,
      explain:
        "Carcinoma in situ has not crossed the basement membrane. Invasion through that membrane defines invasive carcinoma.",
    },
  },
  "y1-cell-apoptosis": {
    points: {
      "Intrinsic Bcl-2/cytochrome c/Apaf-1":
        "The intrinsic pathway starts inside the cell. Bax and Bak open the mitochondrial outer membrane, cytochrome c enters the cytosol, and cytochrome c with Apaf-1 activates caspase-9. Bcl-2 opposes that release. Failure to release cytochrome c lets a damaged cell survive.",
      "Extrinsic Fas/TRAIL":
        "The extrinsic pathway starts at death receptors such as Fas. Ligand binding recruits adaptor proteins and activates caspase-8, which then activates effector caspases.",
      "Caspase cascades":
        "Initiator caspases 8 and 9 activate effector caspases. Effector caspases cleave structural and nuclear proteins, producing apoptotic bodies with little inflammation.",
      "Necroptosis MLKL":
        "Necroptosis is regulated necrosis. When caspases are blocked, RIP kinases can activate MLKL, which forms membrane pores. The cell lyses and inflammation follows.",
      "Too little apoptosis favors cancer and autoimmunity; excess cell death contributes to tissue loss":
        "Too little apoptosis lets damaged or autoreactive cells survive, which favors cancer and autoimmunity. Excess apoptosis contributes to tissue loss. Many common forms of atrophy, including disuse atrophy, are driven mainly by reduced protein synthesis and proteasome breakdown rather than by apoptosis alone.",
    },
    clinical: {
      "Intrinsic Bcl-2/cytochrome c/Apaf-1":
        "Failure to release cytochrome c lets a damaged cell survive.",
      "Extrinsic Fas/TRAIL":
        "Death-receptor signaling removes cells that extrinsic ligands mark for deletion.",
      "Caspase cascades":
        "Caspase execution produces quiet cell removal rather than necrotic inflammation.",
      "Necroptosis MLKL":
        "MLKL pores lyse the cell and release inflammatory contents.",
      "Too little apoptosis favors cancer and autoimmunity; excess cell death contributes to tissue loss":
        "Disabled apoptosis favors neoplasia; excess apoptosis can shrink a tissue, while disuse atrophy also uses proteolysis.",
    },
    vignette:
      "A damaged cell releases cytochrome c into the cytosol. Cytochrome c binds Apaf-1 and activates caspase-9. That is the intrinsic pathway. Fas ligand would instead start the extrinsic pathway through caspase-8.",
    summary:
      "Intrinsic apoptosis runs through mitochondria, cytochrome c, Apaf-1, and caspase-9. Extrinsic apoptosis runs through death receptors and caspase-8. Necroptosis is a separate lytic program executed by MLKL.",
    quiz: {
      stem: "Cytochrome c released from mitochondria primarily activates which cascade?",
      choices: [
        "Apaf-1 and caspase-9",
        "Fas and caspase-8 as the first cytosolic step",
        "MLKL pore formation without caspases",
        "Selectin-mediated leukocyte rolling",
      ],
      correct: 0,
      explain:
        "Cytosolic cytochrome c binds Apaf-1 and activates caspase-9, the intrinsic apoptosome pathway.",
    },
  },
  "y1-cell-cellcycle": {
    points: {
      "G1/S cyclinD-CDK4/6":
        "Cyclin D with CDK4/6 starts the move from G1 into S by phosphorylating Rb. Growth-factor signals raise cyclin D. Without that push, the cell stays in G1.",
      "Rb/E2F axis":
        "Hypophosphorylated Rb binds E2F and blocks S-phase genes. CDK phosphorylation releases E2F, and the cell enters S. Loss of Rb removes this brake.",
      "p53/p21 DNA damage halt":
        "DNA damage stabilizes p53. p53 induces p21, which inhibits cyclin–CDK complexes and holds the cycle, often at G1/S, so repair can occur or apoptosis can follow. A cell that cannot halt after DNA damage accumulates mutations.",
      "G2/M checkpoint":
        "The G2/M checkpoint stops a cell from entering mitosis with unreplicated or broken DNA. If the damage is repaired, the cell proceeds. If not, it arrests or dies.",
      "Oncogene/tumor suppressor classification":
        "Oncogenes drive the cycle when activated by one mutant allele. Tumor suppressors such as Rb and p53 restrain the cycle and usually need both alleles disabled. The classification follows the direction of the broken control.",
    },
    clinical: {
      "G1/S cyclinD-CDK4/6":
        "Excess cyclin D–CDK4/6 activity pushes cells through the restriction point.",
      "Rb/E2F axis":
        "Loss of Rb frees E2F and removes a major G1 brake.",
      "p53/p21 DNA damage halt":
        "A cell that cannot halt after DNA damage accumulates mutations.",
      "G2/M checkpoint":
        "Entry into mitosis with broken DNA produces chromosome damage in the daughters.",
      "Oncogene/tumor suppressor classification":
        "One activated oncogene allele can drive growth; classic tumor suppressors usually fail only after both alleles are lost.",
    },
    vignette:
      "After ultraviolet DNA damage, a keratinocyte stops before S phase. p53 has induced p21, and p21 has inhibited the cyclin–CDK complexes that phosphorylate Rb. The cycle is paused so the damage can be repaired.",
    summary:
      "Cyclin D–CDK4/6 phosphorylates Rb and releases E2F at G1/S. p53 and p21 halt the cycle after DNA damage. G2/M control prevents mitosis with broken DNA.",
    quiz: {
      stem: "After DNA damage, which sequence best explains the G1 halt?",
      choices: [
        "p53 induces p21, and p21 inhibits cyclin–CDK activity",
        "Rb releases E2F and forces immediate S-phase entry",
        "Cyclin D–CDK4/6 activity rises and bypasses repair",
        "MLKL forms plasma-membrane pores",
      ],
      correct: 0,
      explain:
        "p53 raises p21 after DNA damage. p21 inhibits cyclin–CDK complexes and prevents Rb phosphorylation.",
    },
  },
  "y1-cell-oncogenes": {
    points: {
      "Gain-of-function oncogenes":
        "An oncogene is a gene whose activated product drives growth, survival, or both. One mutant allele can be enough, because the protein has gained activity.",
      "Two-hit suppressors":
        "A classic tumor suppressor restrains growth. Both alleles usually must be lost or silenced before the brake fails. The first hit may be germline; the second is often somatic.",
      "RAS/MYC/HER2 examples":
        "RAS is a GTPase that stays active when it cannot hydrolyze GTP. MYC is a transcription factor that drives growth genes when overexpressed. HER2 is a receptor tyrosine kinase whose amplification drives continuous signaling.",
      "Rb/p53/APC/BRCA examples":
        "Rb guards the G1/S transition. p53 guards the genome after damage. APC restrains Wnt signaling. BRCA proteins support homologous recombination. Each is a tumor suppressor with a different control point.",
      "Targeted therapy conceptual map":
        "Targeted therapy works when a tumor depends on one activated node, such as HER2 or BCR-ABL. Resistance appears when the node mutates, the pathway reactivates downstream, or another driver takes over.",
    },
    clinical: {
      "Gain-of-function oncogenes":
        "An activating mutation in one allele can drive clonal growth.",
      "Two-hit suppressors":
        "A germline suppressor mutation plus a later somatic hit produces a hereditary cancer syndrome.",
      "RAS/MYC/HER2 examples":
        "The named oncogene predicts the signaling route that is locked on.",
      "Rb/p53/APC/BRCA examples":
        "The named suppressor predicts which brake failed: cycle, genome, Wnt, or DNA repair.",
      "Targeted therapy conceptual map":
        "A drug against the dominant driver works only while the tumor still depends on that driver.",
    },
    vignette:
      "A tumor has lost both alleles of a growth suppressor, and one allele of a growth-promoting kinase is constitutively active. The suppressor lesion fits the two-hit pattern. The kinase lesion fits oncogene gain of function and needs only one activated allele.",
    summary:
      "Oncogenes are gain-of-function drivers. Classic tumor suppressors usually require two hits. RAS, MYC, and HER2 are oncogene examples; Rb, p53, APC, and BRCA are suppressor examples.",
    quiz: {
      stem: "Why do classic tumor-suppressor genes usually need both alleles inactivated?",
      choices: [
        "One remaining normal allele can still restrain growth",
        "A single activated oncogene allele always inactivates both suppressor alleles",
        "Suppressor proteins act only after metastasis has occurred",
        "Both alleles must be activated for the brake to fail",
      ],
      correct: 0,
      explain:
        "Classic tumor suppressors are recessive at the cell level: one intact allele can still provide the brake.",
    },
  },
  "y1-cell-signaling": {
    points: {
      "GPCR→G protein→second messengers":
        "A ligand-bound GPCR activates a G protein. The G protein then changes an effector enzyme or channel. The receptor does not itself act as the second messenger. A GPCR drug therefore changes the G protein and the second messenger, not DNA directly.",
      "RTK dimerization/autophosphorylation":
        "Ligand binding brings receptor tyrosine kinases together. They phosphorylate each other, and those phosphotyrosines recruit adaptors for RAS–MAPK and PI3K–AKT signaling. A mutation that keeps the receptor active without ligand produces constitutive growth signaling.",
      "cAMP/PKA, IP3/DAG/Ca":
        "Gs raises cAMP and activates protein kinase A. Gq activates phospholipase C, which makes IP3 and DAG. IP3 releases calcium; DAG activates protein kinase C.",
      "Nuclear receptors as transcription factors":
        "Steroid and thyroid hormones bind intracellular receptors. The receptor–ligand complex binds DNA and changes transcription. The effect is slower than a second-messenger cascade and lasts longer.",
      "Termination by phosphodiesterases/phosphatases":
        "Phosphodiesterases degrade cAMP and cGMP. Phosphatases remove activating phosphates. GTPase activity turns G proteins off. Without termination, the signal stays on.",
    },
    clinical: {
      "GPCR→G protein→second messengers":
        "A GPCR drug changes the G protein and second messenger, not DNA directly.",
      "RTK dimerization/autophosphorylation":
        "Constitutive RTK activity drives growth even without ligand.",
      "cAMP/PKA, IP3/DAG/Ca":
        "The second messenger predicts whether the response is phosphorylation, calcium release, or both.",
      "Nuclear receptors as transcription factors":
        "Steroid effects lag because they require new transcription.",
      "Termination by phosphodiesterases/phosphatases":
        "A phosphodiesterase inhibitor prolongs cyclic-nucleotide signaling.",
    },
    vignette:
      "A ligand binds a receptor tyrosine kinase. The receptors dimerize and autophosphorylate, then recruit adaptors that activate RAS–MAPK. A GPCR in the same cell would instead act through a G protein and a second messenger such as cAMP.",
    summary:
      "GPCRs signal through G proteins and second messengers. Receptor tyrosine kinases dimerize and autophosphorylate. Nuclear receptors change transcription. Phosphatases and phosphodiesterases terminate the signal.",
    quiz: {
      stem: "What is the immediate consequence of ligand binding to a receptor tyrosine kinase?",
      choices: [
        "Dimerization and autophosphorylation",
        "Direct transcription of the ligand gene",
        "Mannose-6-phosphate tagging in the Golgi",
        "MLKL pore formation",
      ],
      correct: 0,
      explain:
        "Ligand-bound receptor tyrosine kinases dimerize and phosphorylate each other, creating docking sites for adaptor proteins.",
    },
  },
  "y1-cell-lysosome": {
    points: {
      "Acid hydrolases":
        "Lysosomes digest macromolecules with acid hydrolases. The enzymes work at low pH. If an enzyme is missing, its substrate accumulates inside the lysosome.",
      "I-cell disease trafficking failure":
        "Lysosomal enzymes are tagged with mannose-6-phosphate in the Golgi. I-cell disease fails to add that tag, so the enzymes are secreted instead of delivered to lysosomes. Undegraded material accumulates.",
      "Autophagosome–lysosome fusion":
        "Autophagy wraps cytoplasmic cargo in an autophagosome. Fusion with a lysosome delivers the cargo for digestion. If fusion fails, autophagic cargo accumulates.",
      "Sphingolipidoses map":
        "Sphingolipidoses are enzyme defects in sphingolipid breakdown. The stored lipid and the missing enzyme predict the organ pattern, often neurodegeneration, hepatosplenomegaly, or both.",
      "Pompe acid maltase":
        "Pompe disease is deficiency of lysosomal acid alpha-glucosidase, historically called acid maltase. Glycogen accumulates in lysosomes, and skeletal and cardiac muscle are weak. This is a lysosomal storage disease, not a cytosolic glycogenolysis defect.",
    },
    clinical: {
      "Acid hydrolases":
        "The missing hydrolase predicts which substrate is stored.",
      "I-cell disease trafficking failure":
        "Lysosomal enzymes in serum, with inclusions in cells, point to a targeting failure rather than a single missing hydrolase.",
      "Autophagosome–lysosome fusion":
        "Failed fusion leaves undigested cytoplasmic cargo.",
      "Sphingolipidoses map":
        "The stored sphingolipid and the clinical organ pattern identify the enzyme class.",
      "Pompe acid maltase":
        "Infantile hypotonia and cardiomegaly with lysosomal glycogen point to Pompe disease.",
    },
    vignette:
      "A child has coarse features and inclusion bodies. Lysosomal enzymes are present in serum and lack the mannose-6-phosphate tag. The enzymes were made, but they were not delivered to lysosomes. That trafficking failure is I-cell disease.",
    summary:
      "Lysosomes digest material with acid hydrolases delivered by the mannose-6-phosphate tag. I-cell disease is a tagging failure. Pompe disease is lysosomal acid alpha-glucosidase deficiency.",
    quiz: {
      stem: "In I-cell disease, why do undegraded substrates accumulate?",
      choices: [
        "Lysosomal enzymes lack the mannose-6-phosphate tag and are secreted",
        "The cells cannot synthesize any lysosomal enzyme protein",
        "Mitochondria fail to import nuclear-encoded OXPHOS subunits",
        "Mismatch repair fails at microsatellites",
      ],
      correct: 0,
      explain:
        "I-cell disease is failure to add mannose-6-phosphate, so acid hydrolases miss the lysosome.",
    },
  },
  "y1-cell-mito": {
    points: {
      "Maternal inheritance":
        "Mitochondrial DNA is transmitted by the mother. An affected mother can pass the mutation to all children. An affected father does not transmit mitochondrial DNA.",
      Heteroplasmy:
        "A cell contains many mitochondrial genomes. Heteroplasmy is a mixture of mutant and normal mitochondrial DNA. The mutant fraction can differ among tissues, so severity differs among siblings.",
      "OXPHOS complex defects":
        "Oxidative phosphorylation complexes pump protons and make ATP. A complex defect lowers ATP and often raises lactate, especially in brain and muscle.",
      "MELAS/MERRF teaching":
        "MELAS features mitochondrial encephalomyopathy, lactic acidosis, and stroke-like episodes. MERRF features myoclonic epilepsy with ragged-red fibers. Both are mitochondrial syndromes with maternal transmission.",
      "mtDNA vs nDNA OXPHOS genes":
        "Most oxidative-phosphorylation proteins are encoded in nuclear DNA and follow Mendelian inheritance. Only a minority are encoded in mitochondrial DNA. Counseling depends on which genome carries the mutation.",
    },
    clinical: {
      "Maternal inheritance":
        "Transmission through mothers, and not through affected fathers, supports mitochondrial inheritance.",
      Heteroplasmy:
        "Variable severity in one family fits a variable mutant mitochondrial fraction.",
      "OXPHOS complex defects":
        "Lactic acidosis with neurologic or muscle disease raises concern for oxidative-phosphorylation failure.",
      "MELAS/MERRF teaching":
        "Stroke-like episodes with lactic acidosis, or myoclonus with ragged-red fibers, are the named teaching syndromes.",
      "mtDNA vs nDNA OXPHOS genes":
        "A nuclear-encoded oxidative-phosphorylation defect is counseled as a Mendelian disease.",
    },
    vignette:
      "A woman and two of her children have lactic acidosis and stroke-like episodes. Her brother is affected, but the brother’s children are well. Transmission is maternal. The mutant fraction can differ among the children, which is heteroplasmy.",
    summary:
      "Mitochondrial DNA is transmitted by mothers. Heteroplasmy varies the dose of mutant genomes. Oxidative-phosphorylation failure produces lactic acidosis and high-energy-tissue disease. Nuclear-encoded subunits follow Mendelian inheritance.",
    quiz: {
      stem: "An affected father has a mitochondrial-DNA disease. What is the risk to his children from that mutation?",
      choices: [
        "He does not transmit mitochondrial DNA, so the children are not at risk from his mutation",
        "All daughters and no sons inherit the mutation",
        "Each child has a 50% risk, as in autosomal dominant inheritance",
        "Only sons inherit the mutation",
      ],
      correct: 0,
      explain:
        "Mitochondrial DNA is transmitted by mothers. Affected fathers do not pass mitochondrial mutations to their children.",
    },
  },
  "y1-cell-stem": {
    points: {
      "Asymmetric division":
        "A stem cell can divide so that one daughter remains a stem cell and the other enters differentiation. That pattern maintains the pool while producing mature cells.",
      "Potency hierarchy":
        "Totipotent cells can form embryo and placenta. Pluripotent cells can form all embryonic germ layers. Multipotent cells are limited to a tissue lineage, as in marrow stem cells.",
      "Niche signals":
        "The niche supplies contact and soluble signals that keep stem cells quiescent or dividing. Leaving the niche, or changing its signals, favors differentiation.",
      "iPS concepts":
        "Induced pluripotent stem cells are adult cells reprogrammed to a pluripotent state. They show that differentiation can be reversed experimentally. They are not the same as a resident tissue stem cell.",
      "Cancer stem cell hypothesis caution":
        "Some tumors contain cells that can renew the tumor. The hypothesis is useful, but not every cancer follows a strict stem-cell hierarchy, and marker-defined populations are not automatically the only cells that matter.",
    },
    clinical: {
      "Asymmetric division":
        "Loss of self-renewal depletes a tissue; loss of differentiation restraint expands immature cells.",
      "Potency hierarchy":
        "The potency label predicts which tissues a cell can still become.",
      "Niche signals":
        "Niche failure can exhaust a stem-cell pool or release it from control.",
      "iPS concepts":
        "Reprogramming restores pluripotency experimentally; it does not by itself create a safe therapy.",
      "Cancer stem cell hypothesis caution":
        "A stem-like tumor cell may renew disease, but the model is not universal.",
    },
    vignette:
      "A marrow stem cell divides. One daughter stays in the niche and remains undifferentiated. The other leaves and becomes a committed progenitor. That is asymmetric division: self-renewal of one daughter and differentiation of the other.",
    summary:
      "Stem cells self-renew and produce differentiated progeny. Potency narrows from totipotent to multipotent. Niche signals hold the undifferentiated state. Cancer stem-cell ideas are useful and incomplete.",
    quiz: {
      stem: "Which property best defines a stem cell?",
      choices: [
        "Self-renewal plus the ability to generate differentiated progeny",
        "Immediate apoptosis after every division",
        "Inability to respond to niche signals",
        "Exclusive dependence on mitochondrial DNA transcription",
      ],
      correct: 0,
      explain:
        "Stem cells maintain themselves and give rise to more differentiated cells.",
    },
  },
  "y2-path-hemodynamic": {
    points: {
      "Starling edema":
        "Fluid leaves the vessel when hydrostatic pressure rises, plasma oncotic pressure falls, vascular permeability rises, or lymph drainage fails. Starling forces name those pressures. The mechanism predicts whether the edema fluid is a transudate or an exudate.",
      "Heart failure congestion":
        "Left heart failure raises pulmonary venous pressure and produces hydrostatic pulmonary edema. Right heart failure congests the liver and systemic veins. Congestion is passive hyperemia from impaired outflow.",
      "Shock organs":
        "Shock is inadequate tissue perfusion. Brain, heart, kidney, and gut declare injury early. Acute tubular injury, shock liver, and gut ischemia are the organ readouts of prolonged hypoperfusion.",
      "Infarction red vs pale":
        "A pale infarct occurs in solid organs with end-arterial supply, such as heart, kidney, and spleen. A red infarct occurs with dual supply, reperfusion, or loose tissue such as lung, where blood re-enters the necrotic zone.",
      Reperfusion:
        "Restoring flow can salvage ischemic cells, and it can also injure them by oxidative stress, calcium overload, and neutrophil influx. Reperfusion injury is the price of returning blood to vulnerable tissue.",
    },
    clinical: {
      "Starling edema":
        "The Starling change predicts whether edema is hydrostatic, oncotic, permeability-related, or lymphatic.",
      "Heart failure congestion":
        "Pulmonary edema in left heart failure is hydrostatic.",
      "Shock organs":
        "Rising creatinine, rising transaminases, or gut ischemia after hypotension are shock-organ findings.",
      "Infarction red vs pale":
        "Organ blood supply predicts whether the infarct is pale or hemorrhagic.",
      Reperfusion:
        "Injury can continue or worsen after flow returns.",
    },
    vignette:
      "A patient with acute left ventricular failure becomes hypoxemic and has bilateral crackles. Pulmonary capillary hydrostatic pressure is high, so fluid enters alveoli. This pulmonary edema is hydrostatic, not a permeability exudate from pneumonia.",
    summary:
      "Edema follows Starling forces or lymphatic failure. Heart failure congests the territory behind the failing ventricle. Infarct color follows blood supply. Reperfusion can salvage tissue and can also injure it.",
    quiz: {
      stem: "Pulmonary edema in acute left heart failure is produced mainly by which change?",
      choices: [
        "Increased pulmonary capillary hydrostatic pressure",
        "Primary loss of alveolar basement membrane by tumor proteases",
        "Mannose-6-phosphate mistargeting",
        "Maternal mitochondrial transmission",
      ],
      correct: 0,
      explain:
        "Left heart failure raises pulmonary venous and capillary hydrostatic pressure, which drives fluid into the lung.",
    },
  },
  "y2-path-thrombosis-path": {
    points: {
      "Lines of Zahn":
        "Lines of Zahn are alternating layers of platelets and fibrin with red cells. They form only in flowing blood, so they mark an antemortem thrombus rather than a postmortem clot.",
      "Embolus types":
        "An embolus is a detached intravascular mass that lodges downstream. Thromboemboli are the most common. Fat, air, amniotic fluid, and tumor can also embolize. The source and the vessel caliber predict the target organ.",
      "Red vs white infarct":
        "White infarcts follow arterial occlusion in solid organs with end-arterial supply. Red infarcts are hemorrhagic and occur in lung, intestine, and other tissues with dual supply or reperfusion.",
      "Shock liver":
        "Shock liver is ischemic hepatitis after profound hypoperfusion. Centrilobular hepatocytes necrose because they sit farthest from the incoming blood. Transaminases rise sharply and then fall if perfusion is restored.",
      "DIC pathology":
        "Disseminated intravascular coagulation consumes platelets and clotting factors while forming widespread microthrombi. The tissue result is ischemic injury plus bleeding from the consumed factors.",
    },
    clinical: {
      "Lines of Zahn":
        "Lines of Zahn distinguish antemortem thrombus from postmortem clot.",
      "Embolus types":
        "The embolus material and the venous or arterial route predict the lodged organ.",
      "Red vs white infarct":
        "A pale renal infarct and a hemorrhagic pulmonary infarct follow different vascular anatomy.",
      "Shock liver":
        "A sudden very high transaminase rise after shock fits centrilobular ischemic hepatitis.",
      "DIC pathology":
        "Microthrombi with bleeding indicate consumption of platelets and clotting factors.",
    },
    vignette:
      "At autopsy, a pulmonary artery contains a firm mass with alternating pale and red layers. Those Lines of Zahn show that the mass formed in flowing blood before death. A gelatinous postmortem clot lacks that layered structure.",
    summary:
      "Lines of Zahn mark antemortem thrombus. Emboli lodge where vessels narrow. Infarct color follows blood supply. Shock liver is centrilobular ischemic necrosis. DIC combines microthrombi with consumption bleeding.",
    quiz: {
      stem: "Lines of Zahn in a vascular mass indicate which of the following?",
      choices: [
        "The thrombus formed in flowing blood before death",
        "The mass is a postmortem clot without platelet layers",
        "The vessel was never perfused",
        "The lesion is dystrophic calcification only",
      ],
      correct: 0,
      explain:
        "Lines of Zahn form only when blood is flowing, so they mark an antemortem thrombus.",
    },
  },
  "y2-path-inflammation-path": {
    points: {
      "Cardinal signs":
        "Rubor and calor follow arteriolar dilation. Tumor follows increased vascular permeability. Dolor follows mediators such as bradykinin and prostaglandins. Loss of function follows pain and swelling. The cardinal signs therefore map to dilation, leak, and mediator-driven pain.",
      "Cells over time":
        "Neutrophils dominate the first hours of acute inflammation. Macrophages arrive later, clear debris, and coordinate repair or chronic inflammation. Lymphocytes and plasma cells mark chronic inflammation.",
      Granulomas:
        "A granuloma is a collection of activated macrophages, often with lymphocytes and giant cells. It forms when a stimulus is hard to digest, as in tuberculosis or some foreign bodies. Granulomatous inflammation therefore points to a persistent, poorly digested stimulus. Caseous necrosis is the classic center of a tuberculous granuloma.",
      Ulcer:
        "An ulcer is a local defect where surface epithelium has been lost. Acute ulcers have a neutrophilic base. Chronic ulcers add granulation tissue, fibrosis, and ongoing inflammation.",
      "Fistula/sinus":
        "A sinus is a blind tract from a cavity or abscess to a surface. A fistula is a tract that connects two epithelial surfaces. Both are complications of persistent inflammation and failed healing.",
    },
    clinical: {
      "Cardinal signs":
        "The cardinal signs map to dilation, leak, and mediator-driven pain.",
      "Cells over time":
        "The dominant cell on a slide estimates the age and tempo of the inflammation.",
      Granulomas:
        "Granulomatous inflammation points to a persistent, poorly digested stimulus.",
      Ulcer:
        "Surface loss with an inflamed base is an ulcer, and chronicity is read from fibrosis and granulation tissue.",
      "Fistula/sinus":
        "A tract that connects two surfaces is a fistula; a blind tract is a sinus.",
    },
    vignette:
      "A lung lesion shows activated macrophages, giant cells, and central caseous necrosis. Neutrophils are not the dominant cell. The pattern is granulomatous inflammation, the tissue response to a persistent stimulus such as mycobacteria.",
    summary:
      "Cardinal signs follow vascular and neural mediators. Neutrophils mark early acute inflammation; macrophages and lymphocytes mark later and chronic inflammation. Granulomas, ulcers, sinuses, and fistulas are named tissue outcomes.",
    quiz: {
      stem: "Which cell dominates the first hours of acute inflammation?",
      choices: [
        "Neutrophil",
        "Plasma cell",
        "Epithelioid macrophage in a mature granuloma",
        "Memory B cell",
      ],
      correct: 0,
      explain:
        "Neutrophils are the early acute inflammatory cells. Macrophages and lymphocytes dominate later and in chronic inflammation.",
    },
  },
  "y2-path-neoplasia-path": {
    points: {
      "Benign vs malignant":
        "A benign tumor is localized, usually well differentiated, and does not metastasize. A malignant tumor invades and can metastasize. Differentiation, invasion, and metastasis separate the two more reliably than size alone.",
      "Grading/staging":
        "Grade describes histologic differentiation. Stage describes anatomic extent, including local invasion, nodes, and distant spread. For many carcinomas stage is the stronger prognosticator, but grade dominates in some tumors, including many CNS tumors and prostate Grade Group.",
      Invasion:
        "Invasion is growth beyond normal tissue boundaries. In epithelium, the decisive boundary is the basement membrane. Invasion allows access to vessels and lymphatics.",
      "Metastatic routes":
        "Carcinomas often spread first by lymphatics to regional nodes. Sarcomas often spread by blood. Seeding of body cavities is a third route, as in ovarian carcinoma on peritoneal surfaces.",
      Paraneoplastic:
        "A paraneoplastic syndrome is caused by tumor products or immune cross-reaction, not by local invasion or metastasis. Examples include hormone production and antibody-mediated neurologic syndromes. The syndrome can be the first clue to an occult tumor.",
    },
    clinical: {
      "Benign vs malignant":
        "Invasion or metastasis classifies the tumor as malignant even if it is small.",
      "Grading/staging":
        "Grade and stage answer different questions and are both reported.",
      Invasion:
        "Basement-membrane breach is the practical marker of invasion in carcinoma.",
      "Metastatic routes":
        "The route predicts whether nodes, distant organs, or a body cavity is involved first.",
      Paraneoplastic:
        "A systemic syndrome without a mass effect can still be tumor-driven.",
    },
    vignette:
      "A colon carcinoma is well differentiated but has reached pericolonic fat and two regional nodes. Grade is low, and stage is higher because of invasion and nodal spread. Prognosis follows the stage more closely than the bland cytology in this carcinoma.",
    summary:
      "Malignancy is defined by invasion and metastatic capacity. Grade is differentiation; stage is anatomic extent. Carcinomas often use lymphatics, sarcomas often use blood, and paraneoplastic syndromes arise from tumor products rather than local mass effect.",
    quiz: {
      stem: "Which statement correctly separates grade from stage?",
      choices: [
        "Grade describes differentiation; stage describes anatomic extent",
        "Grade describes nodal spread; stage describes nuclear size only",
        "Both terms mean the tumor has crossed the basement membrane",
        "Stage is assigned only to benign tumors",
      ],
      correct: 0,
      explain:
        "Grade is histologic differentiation. Stage is anatomic extent, including invasion, nodes, and distant spread.",
    },
  },
  "y2-path-genetic-path": {
    points: {
      Chromosomal:
        "Chromosomal disorders change chromosome number or large segments. Aneuploidy, unbalanced translocations, and large deletions produce syndromes with many findings because many genes are involved.",
      "Single gene":
        "Single-gene disorders follow Mendelian patterns: autosomal dominant, autosomal recessive, or X-linked. The pedigree and the molecular consequence of the allele together predict recurrence risk.",
      Multifactorial:
        "Multifactorial traits reflect several genes plus environment. Recurrence risk is higher in close relatives and rises further if more than one family member is affected. There is no single Mendelian ratio.",
      Imprinting:
        "Imprinting silences one parental allele. Disease appears when the remaining expressed allele is missing or mutant. The parent of origin matters, as in Prader–Willi and Angelman syndromes.",
      Trinucleotide:
        "Trinucleotide-repeat disorders expand a repeat beyond a stable length. Longer repeats tend to appear in later generations, which is anticipation. Fragile X, Huntington disease, and myotonic dystrophy are the teaching examples.",
    },
    clinical: {
      Chromosomal:
        "A multi-system congenital pattern with developmental delay raises a chromosomal diagnosis.",
      "Single gene":
        "The pedigree pattern narrows the inheritance before the gene is named.",
      Multifactorial:
        "A common malformation with modest familial clustering is often multifactorial.",
      Imprinting:
        "The same chromosomal region can produce different syndromes depending on which parent transmitted the deletion.",
      Trinucleotide:
        "Earlier and more severe disease in successive generations suggests anticipation.",
    },
    vignette:
      "A man has a movement disorder that began earlier than his father’s identical disorder. His child is affected earlier still. The pedigree shows anticipation, the pattern of expanding trinucleotide repeats.",
    summary:
      "Genetic disease is sorted by chromosomal change, single-gene inheritance, multifactorial risk, imprinting, and repeat expansion. Anticipation is the clinical clue to a trinucleotide-repeat disorder.",
    quiz: {
      stem: "A disorder appears earlier and more severely in successive generations. Which mechanism best explains that pattern?",
      choices: [
        "Trinucleotide-repeat expansion",
        "Stable autosomal recessive carrier state with no anticipation",
        "Postmortem clot formation",
        "Vitamin C–dependent collagen hydroxylation",
      ],
      correct: 0,
      explain:
        "Anticipation is the earlier, more severe appearance of a repeat-expansion disorder in later generations.",
    },
  },
  "y1-cell-wound": {
    points: {
      Hemostasis:
        "Repair starts with hemostasis. Platelets and fibrin form a provisional plug. That plug stops bleeding and supplies the first matrix for incoming cells.",
      Inflammation:
        "Neutrophils then macrophages enter the wound. They clear microbes and debris. Macrophages also release growth factors that call in fibroblasts and vessels. Infection or persistent debris prolongs inflammation and delays repair.",
      Granulation:
        "Granulation tissue is the proliferative phase: new capillaries, fibroblasts, and loose matrix. It fills the defect and looks pink and granular because of the vessels.",
      Remodeling:
        "Remodeling replaces type III collagen with stronger type I collagen and contracts the wound. Tensile strength rises over weeks and still does not fully return to unwounded skin.",
      "Keloid vs hypertrophic":
        "A hypertrophic scar is raised but stays inside the original wound boundary and may regress. A keloid grows beyond the wound boundary and does not simply follow the original injury line.",
    },
    clinical: {
      Hemostasis:
        "Failed early hemostasis leaves the wound without a provisional matrix.",
      Inflammation:
        "Infection or persistent debris prolongs inflammation and delays repair.",
      Granulation:
        "A healthy open wound fills with vascular granulation tissue before it epithelializes.",
      Remodeling:
        "Wound strength is still incomplete when the surface has closed.",
      "Keloid vs hypertrophic":
        "Extension beyond the wound edge distinguishes keloid from hypertrophic scar.",
    },
    vignette:
      "Five days after a surgical incision, the wound bed is pink and granular. Microscopy shows new capillaries and fibroblasts. That tissue is granulation tissue, the proliferative phase after hemostasis and inflammation.",
    summary:
      "Healing proceeds from hemostasis to inflammation to granulation tissue to remodeling. Granulation tissue is capillaries plus fibroblasts. A keloid extends beyond the wound; a hypertrophic scar does not.",
    quiz: {
      stem: "What tissue defines the proliferative phase of wound healing?",
      choices: [
        "Granulation tissue with new capillaries and fibroblasts",
        "Caseating granulomas only",
        "Metastatic calcification in normal tissue",
        "Lines of Zahn in a postmortem clot",
      ],
      correct: 0,
      explain:
        "Granulation tissue, made of new capillaries and fibroblasts, fills the wound during the proliferative phase.",
    },
  },
  "y1-cell-calcify": {
    points: {
      "Dystrophic vs metastatic":
        "Dystrophic calcification occurs in damaged or necrotic tissue while serum calcium is normal. Metastatic calcification occurs in normal tissue when serum calcium or phosphate is high.",
      Psammoma:
        "Psammoma bodies are laminated calcifications. They are a form of dystrophic calcification seen in papillary thyroid carcinoma, meningioma, and some other tumors.",
      "Atherosclerotic calcium":
        "Calcium deposits in atherosclerotic plaques are dystrophic. The vessel wall is damaged, and serum calcium is usually normal.",
      "Hypercalcemia causes metastatic":
        "Hyperparathyroidism, excess vitamin D, and bone breakdown can raise serum calcium and drive metastatic calcification in vessels, kidneys, lungs, and stomach.",
      "Clinical clues":
        "Calcium in a damaged valve or a necrotic node is dystrophic. Calcium in several organs with a high serum calcium is metastatic. The serum calcium and the state of the tissue separate the two.",
    },
    clinical: {
      "Dystrophic vs metastatic":
        "Normal serum calcium with local tissue damage points to dystrophic calcification.",
      Psammoma:
        "Laminated calcifications support specific tumor diagnoses, including papillary thyroid carcinoma.",
      "Atherosclerotic calcium":
        "Plaque calcium records prior vessel-wall injury.",
      "Hypercalcemia causes metastatic":
        "High serum calcium predicts calcification of otherwise normal tissues.",
      "Clinical clues":
        "The distribution of calcium plus the serum calcium names the mechanism.",
    },
    vignette:
      "A scarred aortic valve contains calcium deposits. Serum calcium is normal. The valve tissue is damaged, so the deposits are dystrophic. Metastatic calcification would require abnormal calcium or phosphate balance and would involve previously normal tissue.",
    summary:
      "Dystrophic calcification follows local tissue damage with normal serum calcium. Metastatic calcification follows systemic calcium or phosphate imbalance. Psammoma bodies and atherosclerotic calcium are dystrophic patterns.",
    quiz: {
      stem: "Calcium deposits in a damaged valve with a normal serum calcium are classified as which process?",
      choices: [
        "Dystrophic calcification",
        "Metastatic calcification from hypercalcemia",
        "Caseous granulomatous necrosis only",
        "Mitochondrial heteroplasmy",
      ],
      correct: 0,
      explain:
        "Dystrophic calcification occurs in damaged tissue when serum calcium is normal.",
    },
  },
  "y1-cell-aging": {
    points: {
      Telomeres:
        "Telomeres shorten with replication in most somatic cells. Critically short telomeres trigger a DNA-damage response and replicative senescence. Telomere shortening therefore limits the replicative lifespan of many somatic cells. Germ cells and many stem cells maintain telomeres with telomerase.",
      "Senescence SASP":
        "Senescent cells stop dividing and remain metabolically active. Many secrete inflammatory mediators, the senescence-associated secretory phenotype, which can alter nearby tissue.",
      "Proteostasis loss":
        "Aging impairs chaperones, the proteasome, and autophagy. Damaged proteins accumulate. Failed proteostasis is one route from molecular aging to tissue dysfunction.",
      "Mitochondrial aging":
        "Mitochondrial DNA damage and weaker oxidative phosphorylation accumulate with age. Less ATP and more oxidative stress follow, especially in high-demand tissues.",
      "Caloric concepts":
        "In experimental systems, caloric restriction delays some aging phenotypes and engages nutrient-sensing pathways. This is a mechanism teaching point, not a clinical prescription.",
    },
    clinical: {
      Telomeres:
        "Limited replicative lifespan in many somatic cells follows telomere shortening.",
      "Senescence SASP":
        "Senescent cells can promote local inflammation without dividing.",
      "Proteostasis loss":
        "Protein aggregates in aging tissue reflect failed clearance as well as increased damage.",
      "Mitochondrial aging":
        "High-demand tissues show energy failure when mitochondrial quality declines.",
      "Caloric concepts":
        "Nutrient sensing links energy balance to experimental aging pathways.",
    },
    vignette:
      "Cultured fibroblasts stop dividing after many passages. Their telomeres are critically short, and they have entered replicative senescence. Telomerase activity is low, so the telomeres were not restored.",
    summary:
      "Telomere shortening drives replicative senescence. Senescent cells can secrete inflammatory signals. Aging also weakens proteostasis and mitochondrial function.",
    quiz: {
      stem: "What usually triggers replicative senescence in cultured somatic cells?",
      choices: [
        "Critically short telomeres",
        "Immediate basement-membrane invasion",
        "Lines of Zahn",
        "Mannose-6-phosphate excess",
      ],
      correct: 0,
      explain:
        "Progressive telomere shortening eventually triggers the DNA-damage response that imposes replicative senescence.",
    },
  },
  "y1-cell-pigments": {
    points: {
      Lipofuscin:
        "Lipofuscin is a yellow-brown wear-and-tear pigment from lipid peroxidation of membranes. It collects in aging heart and liver and does not itself prove a storage disease.",
      Hemosiderin:
        "Hemosiderin is an iron-storage pigment. It appears after local hemorrhage and in iron overload. Prussian blue stain confirms that the brown pigment is iron.",
      Melanin:
        "Melanin is made by melanocytes and protects against ultraviolet light. Excess, absence, or abnormal distribution of melanin changes skin and eye findings without being a breakdown pigment.",
      Bilirubin:
        "Bilirubin comes from heme breakdown. Unconjugated bilirubin is bound to albumin; conjugated bilirubin is water-soluble. Tissue deposition causes jaundice. The conjugated fraction points toward the liver or biliary handling.",
      "Carbon tattoo":
        "Inhaled carbon is taken up by macrophages and remains in lung and hilar nodes as anthracotic pigment. Tattoo pigment is similarly retained in dermal macrophages. Carbon itself is inert.",
    },
    clinical: {
      Lipofuscin:
        "Lipofuscin in an older heart is a wear pigment, not iron overload.",
      Hemosiderin:
        "Prussian-blue-positive pigment after hemorrhage or in overload is hemosiderin.",
      Melanin:
        "Melanin is a synthetic protective pigment, not a breakdown product of hemorrhage.",
      Bilirubin:
        "Jaundice is tissue bilirubin; the conjugated fraction helps locate the handling defect.",
      "Carbon tattoo":
        "Black hilar nodes from carbon are anthracosis, a retained exogenous pigment.",
    },
    vignette:
      "A lung section shows brown pigment in macrophages. Prussian blue stains the pigment blue. The pigment is hemosiderin from prior alveolar hemorrhage, not carbon and not lipofuscin.",
    summary:
      "Lipofuscin is a wear pigment. Hemosiderin is iron and stains with Prussian blue. Melanin is synthesized. Bilirubin causes jaundice. Carbon is an exogenous pigment retained by macrophages.",
    quiz: {
      stem: "Which stain confirms that a brown macrophage pigment is hemosiderin?",
      choices: [
        "Prussian blue",
        "A splice-site assay",
        "Lines of Zahn on gross inspection only",
        "Mannose-6-phosphate electrophoresis",
      ],
      correct: 0,
      explain:
        "Prussian blue stains iron, which distinguishes hemosiderin from other brown pigments.",
    },
  },
  "y1-cell-edema-micro": {
    points: {
      Congestion:
        "Congestion is passive accumulation of blood from impaired venous outflow. Acute congestion dilates vessels and may produce edema. Chronic passive congestion adds hypoxia, cell loss, and fibrosis, as in the nutmeg liver.",
      "Ischemic necrosis timelines":
        "After irreversible ischemia, coagulative necrosis becomes visible over hours. Neutrophils then enter, macrophages clear debris, and scar follows over days to weeks. The timeline is why a very early infarct can look nearly normal.",
      "Watershed infarcts":
        "Watershed infarcts occur at the borders between arterial territories. Those border zones are the first to fail when perfusion pressure falls, even without a single occluded artery.",
      "Reperfusion neutrophils":
        "When flow returns, neutrophils enter the injured tissue and add oxidative and enzymatic injury. Reperfusion salvage and reperfusion inflammation occur together.",
      "Shock organs":
        "Microscopically, shock produces centrilobular liver necrosis, acute tubular injury, and gut mucosal necrosis. These patterns record hypoperfusion rather than a primary disease of each organ.",
    },
    clinical: {
      Congestion:
        "Chronic passive congestion leaves hypoxic atrophy and fibrosis behind the failing outflow.",
      "Ischemic necrosis timelines":
        "The age of an infarct is read from necrosis, neutrophils, macrophages, and scar.",
      "Watershed infarcts":
        "Border-zone infarcts follow systemic hypoperfusion.",
      "Reperfusion neutrophils":
        "Neutrophil influx after reflow is part of reperfusion injury.",
      "Shock organs":
        "Centrilobular necrosis and tubular injury are microscopic shock patterns.",
    },
    vignette:
      "After a prolonged hypotensive arrest, the brain shows necrosis at the borders of the anterior and middle cerebral artery territories. The arteries are patent. The lesions are watershed infarcts from global hypoperfusion.",
    summary:
      "Congestion is impaired outflow. Infarct histology changes with time. Watershed infarcts sit between arterial territories. Reperfusion brings neutrophils. Shock leaves characteristic injury in liver, kidney, and gut.",
    quiz: {
      stem: "Watershed infarcts occur in which locations?",
      choices: [
        "Border zones between arterial territories",
        "Only at the center of a single end-artery territory",
        "Only inside lysosomes",
        "Only in postmortem clots",
      ],
      correct: 0,
      explain:
        "Watershed zones lie between arterial territories and fail first when perfusion pressure drops.",
    },
  },
  "y1-cell-epigenetics": {
    points: {
      "DNA methylation":
        "Methylation of cytosine, often at CpG islands, usually reduces transcription of the nearby gene. Promoter hypermethylation can silence a tumor suppressor without changing the DNA sequence.",
      "Histone marks":
        "Histone acetylation generally opens chromatin. Methylation can open or close chromatin depending on the residue. These marks change gene access while the sequence stays the same.",
      "Imprinting disorders":
        "Imprinting methylates and silences one parental allele. If the expressed allele is deleted or mutant, disease appears. Prader–Willi and Angelman syndromes are the paired teaching examples on chromosome 15.",
      "Cancer epigenome":
        "Cancers often show global hypomethylation and local hypermethylation of suppressor promoters. The sequence may be intact while the gene is silent.",
      "Therapy concepts":
        "Some drugs inhibit DNA methyltransferases or histone deacetylases and reopen silenced genes. The concept is epigenetic reactivation, and use of any specific drug follows current oncology practice.",
    },
    clinical: {
      "DNA methylation":
        "A silenced suppressor with a normal sequence can still be an epigenetic lesion.",
      "Histone marks":
        "Chromatin marks change expression without a mutation.",
      "Imprinting disorders":
        "Parent of origin decides which deletion produces disease.",
      "Cancer epigenome":
        "Promoter hypermethylation is a non-mutational route to suppressor loss.",
      "Therapy concepts":
        "Epigenetic drugs aim to restore expression of silenced genes.",
    },
    vignette:
      "Two children have deletions of the same chromosome 15 region. One has Prader–Willi syndrome and the other has Angelman syndrome. The syndromes differ because the missing copy came from a different parent and the remaining copy is imprinted.",
    summary:
      "Methylation and histone marks change gene expression without changing sequence. Imprinting makes the parental origin of a deletion clinically decisive. Cancer can silence suppressors by promoter hypermethylation.",
    quiz: {
      stem: "Why can deletion of the same chromosome region cause two different syndromes?",
      choices: [
        "Imprinting leaves only one parental allele active",
        "Both syndromes are caused by Lines of Zahn",
        "The deletion always removes mitochondrial DNA",
        "Vitamin C tagging determines the syndrome",
      ],
      correct: 0,
      explain:
        "Imprinting silences one parental allele, so the parent of origin of a deletion determines which syndrome appears.",
    },
  },
  "y1-cell-chromosomes": {
    points: {
      Aneuploidy:
        "Aneuploidy is an abnormal chromosome number, such as trisomy or monosomy. Meiotic nondisjunction is a common cause. Most autosomal monosomies are lethal early; a few trisomies are compatible with birth.",
      "Translocations cancer":
        "A translocation can create a fusion gene or place a gene under a new promoter. BCR-ABL from the Philadelphia chromosome is the teaching fusion. Balanced translocations can also disrupt a gene at the breakpoint.",
      "Microdeletion syndromes":
        "Microdeletions remove a small contiguous set of genes and are often invisible on a routine karyotype. The syndrome follows the deleted gene set, as in 22q11 deletion.",
      "FISH/CMA":
        "FISH detects a known locus, including a fusion or a microdeletion. Chromosomal microarray detects copy-number gains and losses across the genome. A normal karyotype does not exclude a microdeletion.",
      Mosaicism:
        "Mosaicism is two or more cell lines in one person, arising after fertilization. The phenotype depends on which tissues carry the abnormal line and in what proportion.",
    },
    clinical: {
      Aneuploidy:
        "A trisomy karyotype explains a multi-system congenital syndrome.",
      "Translocations cancer":
        "A recurrent fusion such as BCR-ABL identifies both the disease and the driver.",
      "Microdeletion syndromes":
        "A suggestive syndrome with a normal karyotype still needs a deletion test.",
      "FISH/CMA":
        "The test is chosen by whether the question is one locus or genome-wide copy number.",
      Mosaicism:
        "Mild or patchy findings can reflect an abnormal cell line present in only some tissues.",
    },
    vignette:
      "A child has features of a microdeletion syndrome, and the karyotype is normal. Chromosomal microarray shows a copy-number loss too small for the karyotype. The normal karyotype did not exclude the deletion.",
    summary:
      "Aneuploidy changes chromosome number. Translocations can create cancer fusions. Microdeletions may require FISH or microarray. Mosaicism means the abnormal line is present in only some cells.",
    quiz: {
      stem: "A balanced carrier of a translocation is often clinically well. Why can offspring still be affected?",
      choices: [
        "Meiosis can produce unbalanced gametes with missing or extra chromosome material",
        "Balanced translocations always delete mitochondrial DNA",
        "Offspring inherit only the father’s mitochondrial genome",
        "A balanced translocation always causes Lines of Zahn",
      ],
      correct: 0,
      explain:
        "A balanced carrier has all the genetic material, but meiosis can yield unbalanced products with partial trisomy or monosomy.",
    },
  },
  "y1-cell-apoptosis-disease": {
    points: {
      "Too little apoptosis cancer/autoimmunity":
        "If apoptosis fails, cells with DNA damage can survive and become neoplastic. Autoreactive lymphocytes that should have been deleted can also survive and drive autoimmunity.",
      "Too much atrophy/neurodegen":
        "Excess apoptosis contributes to tissue loss, including some neurodegenerative injury and hormone-withdrawal atrophy. Disuse atrophy still relies heavily on reduced synthesis and proteasome breakdown.",
      Necroptosis:
        "Necroptosis is programmed lytic death through RIP kinases and MLKL. It releases inflammatory contents and is a backup when caspase-dependent apoptosis is blocked.",
      Pyroptosis:
        "Pyroptosis is inflammatory death triggered by inflammasome activation and gasdermin pores. It releases interleukin-1 family cytokines and is a host-defense death program that can also injure tissue.",
      "Therapeutic induction":
        "Many cytotoxic and targeted cancer treatments work by pushing tumor cells into apoptosis. Resistance often means the apoptotic path is disabled, so the same damage no longer kills the cell.",
    },
    clinical: {
      "Too little apoptosis cancer/autoimmunity":
        "Failed deletion of damaged or autoreactive cells favors cancer or autoimmunity.",
      "Too much atrophy/neurodegen":
        "Excess cell death shrinks tissue; the death program still has to be named.",
      Necroptosis:
        "Lytic regulated death produces inflammation that classic apoptosis usually avoids.",
      Pyroptosis:
        "Inflammasome-driven death links infection sensing to inflammatory tissue injury.",
      "Therapeutic induction":
        "A tumor that cannot execute apoptosis resists treatments that depend on that death path.",
    },
    vignette:
      "A lymphoma overexpresses Bcl-2. Damaged cells fail to release cytochrome c and do not enter intrinsic apoptosis. The disease pattern is too little apoptosis, which lets the clone survive.",
    summary:
      "Too little apoptosis favors cancer and autoimmunity. Excess cell death contributes to atrophy and neurodegeneration. Necroptosis and pyroptosis are regulated inflammatory deaths. Many cancer therapies depend on intact apoptosis.",
    quiz: {
      stem: "Bcl-2 overexpression in a lymphoma favors survival mainly by which effect?",
      choices: [
        "Blocking mitochondrial cytochrome c release and intrinsic apoptosis",
        "Increasing mannose-6-phosphate tagging",
        "Forming Lines of Zahn",
        "Accelerating collagen hydroxylation",
      ],
      correct: 0,
      explain:
        "Bcl-2 opposes mitochondrial outer-membrane permeabilization, so cytochrome c is not released and intrinsic apoptosis fails.",
    },
  },
  "y1-cell-dna-repair2": {
    points: {
      "XP NER sun":
        "The first repair lesson mapped xeroderma pigmentosum to nucleotide excision repair. In clinic, the child burns severely in ordinary sunlight and develops skin cancers on sun-exposed skin while still young. Some patients also have progressive neurologic disease. Sun protection reduces the ultraviolet trigger. The inherited defect is the missing repair of those dimers.",
      "Lynch MMR colorectal/endo":
        "The first repair lesson mapped Lynch syndrome to mismatch repair and microsatellite instability. In clinic, colorectal or endometrial cancer appears younger than expected, and several relatives may have the same cancers. The tumor microsatellite result is what confirms the pathway at the bedside. Counseling uses that mismatch-repair mechanism; this chapter is the cancer pattern that brings the patient to care.",
      "Ataxia-telangiectasia ATM":
        "ATM senses double-strand breaks and starts the damage response. The clinic pattern is childhood cerebellar ataxia, conjunctival telangiectasias, immunodeficiency, sensitivity to ionizing radiation, and later cancer risk. Radiation sensitivity matters because imaging and radiotherapy add double-strand breaks that the cell cannot signal properly.",
      "Bloom/Fanconi":
        "Bloom syndrome is genomic instability from a helicase defect, with growth restriction, sun-sensitive skin changes, and cancer risk. Fanconi anemia is failure to repair interstrand cross-links. The clinic pattern is marrow failure, congenital anomalies, and cancer predisposition. Cells from these patients are unusually sensitive to cross-linking agents.",
      "BRCA HR":
        "The first repair lesson placed BRCA1 and BRCA2 with homologous recombination. In clinic, a cluster of breast and ovarian cancers, often at a younger age, raises that germline defect. Tumors that cannot do homologous recombination depend on other repair routes. That dependence is the basis of synthetic-lethality therapy. Confirm current testing and treatment criteria in supervised care.",
    },
    clinical: {
      "XP NER sun":
        "Early skin cancer and extreme sun sensitivity point to nucleotide-excision-repair failure.",
      "Lynch MMR colorectal/endo":
        "Early colorectal or endometrial cancer with microsatellite instability points to Lynch syndrome.",
      "Ataxia-telangiectasia ATM":
        "Ataxia, telangiectasia, and radiation sensitivity point to ATM loss.",
      "Bloom/Fanconi":
        "Marrow failure with cancer predisposition and cross-link sensitivity points to Fanconi anemia.",
      "BRCA HR":
        "Breast and ovarian cancer clusters point to homologous-recombination failure.",
    },
    vignette:
      "A 38-year-old has endometrial cancer and a family history of early colon cancer. The tumor is microsatellite unstable. The clinic pattern and the lab finding both point to mismatch-repair loss in Lynch syndrome.",
    summary:
      "Use the pathway map from the first repair lesson, then read the clinic. Sun cancers suggest xeroderma pigmentosum. Early colorectal or endometrial cancer with microsatellite instability suggests Lynch syndrome. Ataxia with radiation sensitivity suggests ATM loss. Marrow failure with cross-link sensitivity suggests Fanconi anemia. Breast and ovarian cancer clusters suggest homologous-recombination failure.",
    quiz: {
      stem: "Microsatellite instability in a young patient with colon cancer best supports which defect?",
      choices: [
        "Mismatch repair, as in Lynch syndrome",
        "Nucleotide excision repair of ultraviolet dimers only",
        "Lysosomal acid-hydrolase targeting",
        "Collagen cross-linking by lysyl oxidase",
      ],
      correct: 0,
      explain:
        "Lynch syndrome is germline mismatch-repair deficiency and produces microsatellite instability.",
    },
  },
  "y1-cell-oncogenes2": {
    points: {
      "Driver vs passenger":
        "A driver mutation gives the clone a growth or survival advantage. A passenger mutation is carried along and does not drive the disease. Treatment targets drivers.",
      "BCR-ABL":
        "BCR-ABL is the fusion kinase of chronic myeloid leukemia. The clone depends on that kinase signal. Inhibiting BCR-ABL removes the driver the leukemia requires.",
      EGFR:
        "Activating EGFR mutations drive some lung adenocarcinomas. The receptor signals without normal ligand control. Resistance often appears when a second EGFR mutation blocks the inhibitor.",
      HER2:
        "HER2 amplification drives some breast and gastric cancers by dense receptor tyrosine kinase signaling. Therapy is directed at HER2 while the tumor still depends on that receptor.",
      "Targeted resistance":
        "Resistance develops by mutation of the drug target, reactivation of the same pathway downstream, or use of a parallel driver. The mechanism of resistance follows the pathway that was blocked.",
    },
    clinical: {
      "Driver vs passenger":
        "Only driver lesions are treatment targets.",
      "BCR-ABL":
        "Chronic myeloid leukemia is the model of oncogene addiction to a fusion kinase.",
      EGFR:
        "An activating EGFR mutation identifies a lung cancer that depends on that receptor.",
      HER2:
        "HER2 amplification identifies a tumor driven by that receptor.",
      "Targeted resistance":
        "Progression on a targeted drug requires a search for target mutation or pathway escape.",
    },
    vignette:
      "Chronic myeloid leukemia cells contain BCR-ABL and die when that kinase is inhibited. Passenger mutations are present too, but the clone’s survival depends on BCR-ABL. That dependence is oncogene addiction.",
    summary:
      "Drivers propel the clone; passengers do not. BCR-ABL, mutant EGFR, and amplified HER2 are drivers. Resistance appears when the blocked driver or pathway escapes.",
    quiz: {
      stem: "Why does BCR-ABL inhibition control chronic myeloid leukemia?",
      choices: [
        "The clone depends on BCR-ABL kinase signaling",
        "BCR-ABL is a passenger mutation with no growth effect",
        "The drug restores mannose-6-phosphate tagging",
        "The drug creates Lines of Zahn",
      ],
      correct: 0,
      explain:
        "Chronic myeloid leukemia is addicted to BCR-ABL signaling, so inhibiting that kinase removes the driver.",
    },
  },
  "y1-cell-tsg2": {
    points: {
      "p53 guardian":
        "p53 responds to DNA damage and oncogenic stress by inducing arrest, repair programs, senescence, or apoptosis. Loss of p53 lets damaged cells continue to divide.",
      "Rb checkpoint":
        "Rb holds E2F until cyclin–CDK phosphorylation releases it. Loss of Rb removes the G1/S brake. Viral oncoproteins can bind Rb and produce the same release.",
      "APC WNT":
        "APC helps degrade beta-catenin. Loss of APC leaves Wnt signaling on, and beta-catenin drives proliferation. Familial adenomatous polyposis is the germline APC syndrome.",
      "PTEN PI3K":
        "PTEN removes the lipid signal that activates PI3K–AKT survival signaling. PTEN loss removes that brake, so PI3K–AKT signaling stays on.",
      "VHL HIF":
        "VHL targets hypoxia-inducible factor for degradation when oxygen is present. Loss of VHL stabilizes HIF and drives a hypoxia program, including VEGF, even in normal oxygen.",
    },
    clinical: {
      "p53 guardian":
        "p53 loss lets cells with damaged DNA survive.",
      "Rb checkpoint":
        "Rb loss or viral inactivation releases E2F and cell-cycle entry.",
      "APC WNT":
        "Hundreds of colonic adenomas in a young patient suggest germline APC loss.",
      "PTEN PI3K":
        "PTEN loss removes a brake on PI3K–AKT signaling.",
      "VHL HIF":
        "VHL loss stabilizes HIF and favors highly vascular tumors.",
    },
    vignette:
      "A young adult has innumerable colonic adenomas. Germline APC is mutant. APC can no longer restrain beta-catenin, Wnt signaling stays on, and adenomas form throughout the colon.",
    summary:
      "p53 guards the genome, Rb guards G1/S, APC restrains Wnt, PTEN restrains PI3K–AKT, and VHL restrains HIF. Each suppressor fails at a different control point.",
    quiz: {
      stem: "Loss of APC drives proliferation mainly by which effect?",
      choices: [
        "Failure to restrain beta-catenin and Wnt signaling",
        "Failure to add mannose-6-phosphate",
        "Stabilization of a postmortem clot",
        "Increased vitamin C–dependent hydroxylation",
      ],
      correct: 0,
      explain:
        "APC helps degrade beta-catenin. Without APC, Wnt signaling remains active.",
    },
  },
  "y1-cell-metastasis2": {
    points: {
      EMT:
        "Epithelial–mesenchymal transition loosens cell–cell adhesion and increases motility. It helps invasion. Some metastases also use collective invasion, so EMT is an important route rather than the only route.",
      Intravasation:
        "Intravasation is entry into a blood or lymphatic vessel. Proteases, motility, and nearby leaky vessels make entry easier. Most cells that enter still fail later.",
      "Survival circulation":
        "Circulating tumor cells face shear stress, immune attack, and anoikis. Platelets and cell clusters can shield some cells. Survival in transit is uncommon.",
      Extravasation:
        "Extravasation is exit from the vessel into distant tissue. Adhesion to endothelium and migration through the vessel wall are required before a cell can even attempt colonization.",
      "Niche colonization":
        "Colonization is growth into a clinical metastasis. The distant tissue must supply survival and growth signals. Arrival without colonization remains a micrometastasis.",
    },
    clinical: {
      EMT:
        "Loss of epithelial adhesion favors invasion, but it is not required for every metastasis.",
      Intravasation:
        "Vessel entry is necessary for distant spread and is not itself a metastasis.",
      "Survival circulation":
        "Most circulating tumor cells die before they can colonize.",
      Extravasation:
        "Exit from the vessel is a separate step from later growth.",
      "Niche colonization":
        "A clinical metastasis requires growth in the new site, not merely arrival.",
    },
    vignette:
      "Tumor cells are found in blood, but imaging shows no distant mass. The cells have completed intravasation and are in transit. They have not yet colonized a niche, so there is no clinical metastasis.",
    summary:
      "The metastatic cascade is invasion, intravasation, survival in transit, extravasation, and colonization. Each step is inefficient. Colonization, not mere arrival, produces a clinical metastasis.",
    quiz: {
      stem: "Circulating tumor cells are detected, but no distant mass is present. Which step has not yet succeeded?",
      choices: [
        "Colonization of a distant niche",
        "Intravasation into the circulation",
        "Primary tumor formation",
        "DNA replication in the primary tumor",
      ],
      correct: 0,
      explain:
        "Cells in the circulation have intravasated. A clinical metastasis requires later extravasation and colonization.",
    },
  },
  "y1-cell-inflam2": {
    points: {
      "ROS DNA damage":
        "Chronic inflammatory cells release reactive oxygen and nitrogen species. Those species damage DNA and can fix mutations in nearby epithelium.",
      "Proliferative cytokines":
        "Inflammatory cytokines and growth factors keep epithelium proliferating while the tissue is being injured. Repeated cycles of damage and repair raise the chance that a mutant clone expands.",
      "IBD CRC":
        "Long-standing ulcerative colitis and colonic Crohn disease increase colorectal cancer risk. The risk follows duration and extent of chronic mucosal inflammation.",
      "Hepatitis HCC":
        "Chronic hepatitis B or C causes repeated hepatocyte injury and regeneration. Cirrhosis and hepatocellular carcinoma are the late results of that cycle.",
      "H pylori gastric":
        "Chronic Helicobacter pylori gastritis can progress through atrophy, intestinal metaplasia, and dysplasia to gastric adenocarcinoma. The organism also associates with gastric lymphoma.",
    },
    clinical: {
      "ROS DNA damage":
        "Persistent inflammation supplies mutagens to regenerating tissue.",
      "Proliferative cytokines":
        "Repair proliferation is useful, and it also expands mutant clones.",
      "IBD CRC":
        "Long-duration colitis is an indication for dysplasia surveillance.",
      "Hepatitis HCC":
        "Chronic viral hepatitis and cirrhosis are the main settings for hepatocellular carcinoma surveillance.",
      "H pylori gastric":
        "Chronic H. pylori injury is a precursor path to gastric metaplasia and cancer.",
    },
    vignette:
      "A patient has had extensive ulcerative colitis for many years. Surveillance biopsies show dysplasia. Chronic mucosal inflammation, reactive oxygen damage, and repeated repair have produced a precursor lesion for colorectal carcinoma.",
    summary:
      "Chronic inflammation promotes cancer by DNA damage and repeated proliferation. Long-standing colitis, chronic viral hepatitis, and H. pylori gastritis are the organ examples.",
    quiz: {
      stem: "Why does long-standing ulcerative colitis raise colorectal cancer risk?",
      choices: [
        "Chronic inflammatory injury and repeated epithelial repair favor mutant clones",
        "The colon loses all capacity for DNA replication",
        "Inflammation permanently prevents any cell proliferation",
        "Colitis converts the tumor to a mitochondrial inheritance pattern",
      ],
      correct: 0,
      explain:
        "Chronic colitis damages DNA and drives repeated regeneration, which increases the chance of dysplasia and carcinoma.",
    },
  },
};

export function cellMolTeaching(topicKey: string): CellMolTeaching | undefined {
  return CELL_MOL_TEACHING[topicKey];
}
