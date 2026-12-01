"use strict";
// MSP Respi : techniques de kinésithérapie respiratoire (désencombrement, ventilation dirigée, positionnement, mobilisation, revalidation, médicaments et aérosols).
// Sources : CR 2026-27 (15/10, 01/10, 12/11, 19/11, 24/09), fiche « techniques de KR » validée par les profs, cours Lamotte (réadaptation), synthèse du cours de réa (scaillet jado),
// CR 2024-25 et notes de Lise, synthèses d'étudiants (Kiné respi pratique, Médicaments, Dyspnée, BPCO, Covid long, Coronavirus, Bronchiolite, Muco, Post-op), rapports de stage.
(function () {
  const M = window.MSPDATA; if (!M) return;
  const LIB = "Bibliothèque MSP › ";
  const S = (k, t, f, kind) => (M.SRC[k] = { t, k: kind || "Cours respi", f: f ? LIB + f : undefined });
  const A26 = "03_RESPI › A_Comptes rendus MSP 2026-27 (cette annee) › ";
  const B25 = "03_RESPI › B_Comptes rendus MSP annees precedentes › Notes de cours MSP 2024-25 › ";
  const BL = "03_RESPI › B_Comptes rendus MSP annees precedentes › Notes de cours MSP de Lise (annee anterieure) › ";
  const C = "03_RESPI › C_Cours de base et fiches de cours › ";
  const D = "03_RESPI › D_Syntheses et fiches d'etudiants › ";
  const E = "03_RESPI › E_Rapports de stage (exemples) › ";
  // CR 2026-27
  S("rt_cr1510", "MSP respi 15/10/2026 : cas BPCO GOLD 4 hospitalisé (objectifs et traitements kiné)", A26 + "2026-10-15 - Respi - Cas BPCO gold 4 hospitalise.pdf", "CR 2026-27");
  S("rt_cr0110", "MSP respi 01/10/2026 (cours 2) : pneumothorax, bulling et spirométrie incitative, médicaments à savoir, cocher de fiacre", A26 + "2026-10-01 - Respi - Cours 2 pneumothorax.docx", "CR 2026-27");
  S("rt_cr1211", "MSP respi 12/11/2026 : auscultation, pression pleurale, positions, chirurgie abdominale, prone", A26 + "2026-11-12 - Respi - Auscultation.pdf", "CR 2026-27");
  S("rt_cr1911", "MSP respi 19/11/2026 : ventilation mécanique (cours) et cas bronchiolite (recommandation HAS 2019)", A26 + "2026-11-19 - Respi - Ventilation mecanique (cours).pdf", "CR 2026-27");
  S("rt_cr2409", "MSP respi 24/09/2026 : pneumothorax, atélectasie, CPAP", A26 + "2026-09-24 - Respi - Pneumothorax + notes.docx", "CR 2026-27");
  S("rt_cr2210", "MSP respi 22/10/2026 : OAP / ARDS (Mme D., 82 ans) et BPCO stade 3 intubé", A26 + "2026-10-22 - Respi - Cas OAP - ARDS (82 ans).odt", "CR 2026-27");
  // Cours des profs et fiches de cours
  S("rt_tkr", "Fiche « Techniques de KR » (ELTGOL, ACBT, drainage autogène, ELPr, AFE, drainage postural, EDIC ; techniques marquées « validées » par les profs)", C + "techniques de KR.docx", "Fiche de cours");
  S("rt_lam", "Cours de réadaptation cardio-vasculaire (Lamotte) : kiné post-chirurgie cardiaque, épreuve d'effort, TM6, endurance, intervalles, renforcement, pneumologie", C + "cardio lamotte.pdf", "Cours de prof");
  S("rt_scj", "Synthèse du cours « bilan et réanimation » (scaillet jado) : TMDR, aspiration, aérosolthérapie, médicaments, mobilisation précoce en USI", C + "scaillet jado.docx", "Synthèse de cours");
  S("rt_ped", "Cours de kiné respiratoire pédiatrique (RESPI PEDIA)", C + "RESPI PEDIA.docx", "Fiche de cours");
  S("rt_fresp", "FICHE RESPI (cours de réa : positions, encombrement, prone)", C + "FICHE RESPI.docx", "Fiche de cours");
  S("rt_recap", "RECAP CAS (mini-cas corrigés en cours : positions, désencombrement, salle de réveil)", C + "RECAP CAS.docx", "Fiche de cours");
  S("rt_pos", "Fiche « Les positions » (selon M. Durant)", C + "Les positions.docx", "Fiche de cours");
  S("rt_patho", "PATHO RESPI (MSP respi 2025 : BPCO, muco, bronchiectasies, asthme)", C + "PATHO RESPI.docx", "Fiche de cours");
  S("rt_bilans", "Examens-Bilans : conception et mise au point du traitement (cours de réa)", C + "Examens-Bilans - Conception mise au point TTT.docx", "Cours de prof");
  S("rt_crombin", "Physiologie respiratoire (cours de M. Crombin, notes d'étudiant)", C + "Physio respi crombin EVA.pdf", "Cours de prof");
  S("rt_bcr", "Bilan cardio-respiratoire (fiche transversale : dyspnée, tirages, toux, expectorations, thorax, pas par jour, séance de KR)", "07_TRANSVERSAL - bilans, tests et echelles › 5. Bilan cardio-respi.pdf", "Fiche de cours");
  // CR des années précédentes
  S("rt_cr2111", "Pratique simulée respi 21-22/11/2024 (BPCO 4 intubé, prone, sevrage, cas post-op valvulopathie)", B25 + "24.11.21_Groupe C_Pratique Simulée respi.pdf", "CR années précédentes");
  S("rt_cr1411", "Pratique simulée respi 14/11/2024 (dispositifs de réa, aspiration endotrachéale, ballon, mobilisations)", B25 + "24.11.14_Groupe C_Pratique Simulée Respi.pdf", "CR années précédentes");
  S("rt_cr2404", "Cas clinique réa 24/04/2025 (prone, extubation, BPCO aux urgences)", B25 + "25.04.24_Groupe A_Cas clinique réa.pdf", "CR années précédentes");
  S("rt_cr0512", "Radio et cas cliniques 05/12/2024 (atélectasie, positions, stratégie kiné)", B25 + "24.12.05_Groupe B_ Radio et cas clinique.pdf", "CR années précédentes");
  S("rt_cr2002", "Cas cliniques MACROVIE 20/02/2025 (désaturation du BPCO à la marche, salle de réveil, polytrauma)", B25 + "25.02.20 - Groupe D - Cas cliniques MACROVIE.pdf", "CR années précédentes");
  S("rt_cr2003", "Bronchiolite et soins intensifs 20/03/2025", B25 + "25.03.20_Groupe C bronchiolite et soins intensifs.pdf", "CR années précédentes");
  S("rt_cr2702", "Bronchiolite 27/02/2025", B25 + "25.02.27_Groupe B_Bronchiolite.pdf", "CR années précédentes");
  S("rt_cr1303", "Syndrome restrictif, mucoviscidose, rappels 13/03/2025", B25 + "25.03.13_Groupe B_Syndrome Restrictif _ Mucoviscidose _ Rappels.pdf", "CR années précédentes");
  S("rt_cr0711", "Ventilation invasive 07/11/2024 (positions, ELTGOL)", B25 + "24.11.07_Groupe D_Ventilation invasive.pdf", "CR années précédentes");
  S("rt_cr1302", "Cas cliniques 13/02/2025 (pneumonie, pancréatite en réa, aspiration)", B25 + "25.02.13_groupe D - cas cliniques.pdf", "CR années précédentes");
  S("rt_cr0304", "Pratique simulée 03/04/2025 (aspiration, arrêt cardiaque)", B25 + "25.04.03_Groupe B_ Pratique simulée.pdf", "CR années précédentes");
  S("rt_l2103", "Notes de Lise 21/03 et 28/03 : dyspnée BPCO, techniques ELTGOL / ACBT / drainage autogène, prone", BL + "2103 dyspnée BPCO.docx", "CR années précédentes");
  S("rt_l0404", "Notes de Lise 04/04 : bronchiolite sévère d'un bébé de 6 mois", BL + "0404 bronchiolite.docx", "CR années précédentes");
  S("rt_lvi", "Notes de Lise 04/04 : VI et VNI, cas lobectomie inférieure droite", BL + "0404 la VI et la VNI.docx", "CR années précédentes");
  S("rt_l3011", "Notes de Lise 30/11 : BPCO, chirurgie abdominale, patient intubé", BL + "3011 BPCO + chirurgie abdo + intubé.docx", "CR années précédentes");
  S("rt_l2902", "Notes de Lise 29/02 : trame à suivre pour la MSP respi", BL + "2902 trame à suivre.docx", "CR années précédentes");
  S("rt_l1804", "Notes de Lise 18/04 : détresse respiratoire aiguë (60 ans, oncologie)", BL + "1804 détresse respi.docx", "CR années précédentes");
  S("rt_prem", "Notes de Lise « premiers cours » MSP respi 2023-2024", BL + "PREMIERS COURS .docx", "CR années précédentes");
  S("rt_msp25", "Notes personnelles MSP RESPI 2024-25 (cas pneumonie, pancréatite, mises en situation)", "03_RESPI › B_Comptes rendus MSP annees precedentes › Mes notes 2024-25 › MSP RESPI.docx", "CR années précédentes");
  S("rt_0802", "Séance de correction des rapports de stage 08/02/2024 (remarques de M. Crombin)", E + "0802 correction des rapports.docx", "CR années précédentes");
  // Synthèses d'étudiants
  S("rt_kpr", "« Kiné respi pratique MSP » : désencombrement, niveaux de preuve (Cabillic 2016), techniques instrumentales, spirométrie incitative", D + "Kiné respi pratique_MSP.pdf", "Synthèse d'étudiants");
  S("rt_med", "« Médicaments et modes d'administration RESPI MSP » : aérosols, techniques d'inhalation, classes et effets indésirables", D + "Médicaments et modes d'administration_RESPI_MSP.pdf", "Synthèse d'étudiants");
  S("rt_dys", "« Dyspnée MSP » : mécanismes, évaluation, traitements de la dyspnée", D + "Dyspnée_MSP.pdf", "Synthèse d'étudiants");
  S("rt_bpco", "« BPCO MSP » : définitions et revalidation (Langer 2009, Casaburi 2009, Garcia-Aymerich 2006)", D + "BPCO_MSP.pdf", "Synthèse d'étudiants");
  S("rt_fbpco", "Fiche BPCO (dyspnée, auto-PEEP, traitements de la dyspnée)", D + "Fiche BPCO.pdf", "Synthèse d'étudiants");
  S("rt_bk2", "Résumé kiné respi BK2 (air trapping, kiné péri-opératoire)", D + "Résumé kiné respi BK2_MSP.pdf", "Synthèse d'étudiants");
  S("rt_bk3", "Résumé réa BK3 (prone, prévention des VAP, mobilisation en USI)", D + "Résumé réa_BK3_MSP.pdf", "Synthèse d'étudiants");
  S("rt_covl", "Fiche « Covid long » (fullphysio, 2021) : bilan et réentraînement en 5 phases", D + "Covid long.pdf", "Source externe");
  S("rt_cor", "« Coronavirus MSP » : red flags de rééducation, reprise d'activité post-COVID", D + "Coronavirus_MSP.pdf", "Synthèse d'étudiants");
  S("rt_muco", "« Mucoviscidose MSP » (cours de kiné respiratoire de Mme Daubechies)", D + "Mucoviscidose_MSP.pdf", "Synthèse d'étudiants");
  S("rt_bronch", "« MSP bronchiolite » : séance pratique, ELPr, mouchage, DRR, toux provoquée, aérosols", D + "MSP_bronchiolite.pdf", "Synthèse d'étudiants");
  S("rt_bres", "Bronchiolite résumé (logique de traitement du nourrisson)", D + "Bronchiolite résumé.pdf", "Synthèse d'étudiants");
  S("rt_post", "« Spécificité post-op » (chirurgie abdominale et thoracique)", D + "Spécificité post-op.pdf", "Synthèse d'étudiants");
  S("rt_fin", "Fin de cours 24-25 (aérosolthérapie, taille des particules, toux)", D + "Fin-cours-24-25.pdf", "Synthèse d'étudiants");
  S("rt_r4", "RESPI4 : MSP 4 respi du 28/01, patient post-COVID trachéotomisé (cours de M. Duprez à Hornu)", D + "RESPI4.pdf", "Synthèse d'étudiants");
  S("rt_aus", "Auscultation MSP (lien entre bruits et décision de KR)", D + "Auscultation MSP.pdf", "Synthèse d'étudiants");
  S("rt_med2", "Médication (voies d'administration, classes pour le système pulmonaire)", D + "Médication.pdf", "Synthèse d'étudiants");
  S("rt_fond", "Connaissances fondamentales pour la MSP respi", D + "Connaissances fondamentales pour la MSP respi.docx", "Synthèse d'étudiants");
  // Rapports de stage et cas
  S("rt_alice", "Notes de stage en réanimation : techniques, IMT, sevrage", E + "Stage Réa Alice.pdf", "Rapport de stage");
  S("rt_rdysp", "Rapport de stage « dyspnée » : Mme C. B., 61 ans, BPCO (CKRF Tourcoing, 2023)", E + "rapport dyspnée.pdf", "Rapport de stage");
  S("rt_rbpco", "Rapport de stage BPCO stade II : Mme V. C., 56 ans (cabinet, 2023), avec corrections", E + "rapport BPCO.docx", "Rapport de stage");
  S("rt_rir", "Rapport de stage insuffisance respiratoire hypoxémiante : M. S. J., 78 ans (2023), avec corrections", E + "rapport insuffisance respi.pdf", "Rapport de stage");
  S("rt_rbronch", "Rapport de stage bronchiolite : L. C., 8 mois (cabinet, 2023)", E + "rapport bronchiolite.docx", "Rapport de stage");
  S("rt_casr", "CAS RAPPORT MSP (pneumonie 43 ans, pancréatite USI 46 ans, scénarios corrigés)", E + "CAS RAPPORT .docx", "Rapport de stage");
  S("rt_zam", "Rapport corrigé de pneumopathie (Chwapi, 2023)", E + "Rapport corrigé Fiona Zammuto pneumopathie.pdf", "Rapport de stage");

  const T = (rows, head) => `<table class="mt">${head ? `<tr>${head.map(h => `<th>${h}</th>`).join("")}</tr>` : ""}${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</table>`;
  const W = t => `<p class="small warn">⚠️ ${t}</p>`;
  const q = (id, part, txt, a, d, src, expl) => ({ id, part, q: txt, a, d, src, expl });
  const HC = t => `<p class="small">ℹ️ Complément hors cours : ${t}</p>`;

  // =====================================================================
  // FICHE 1 : DÉSENCOMBREMENT BRONCHIQUE
  // =====================================================================
  const desenc = {
    id: "rt_desenc", cell: "respi", titre: "Techniques de désencombrement bronchique (cours de la cellule respi)", court: "Désencombrement",
    statut: "Fiche « cours » construite à partir de la fiche « techniques de KR » validée par les profs, des CR 2026-27, du cours de réa, des CR 2024-25 et des synthèses. Les supports ne donnent presque aucun dosage chiffré (nombre de séances, durée) : seuls ceux qui existent sont repris. Physiologie de base, gazométrie, radio, réglages du ventilateur et pathologies précises : voir les autres fiches de la cellule respi.",
    resume: [
      "Encombrement = stase anormale du mucus par déséquilibre entre sécrétion et clairance mucociliaire. Kiné de désencombrement indiquée si <b>sputum &gt; 30 mL/24 h</b> et incapacité à expectorer seul efficacement.",
      "Niveau de preuve global <b>faible</b>. Techniques de niveau <b>B</b> (Cabillic 2016) : <b>ELTGOL, drainage autogène, ACBT, drainage postural</b>. AFE : niveau <b>C</b>. En pédiatrie, consensus de la cellule : <b>ELPr</b>.",
      "Règle de volume : <b>bas volume (VRE) = sécrétions distales</b>, moyen volume (Vt) = rassemblement, <b>haut volume (VRI) = sécrétions proximales</b>. Expiration lente glotte ouverte pour le distal, rapide (huffing) pour le proximal.",
      "<b>ELTGOL</b> : décubitus latéral, <b>poumon à désencombrer en infra-latéral</b>, expiration lente de la CRF au VR glotte ouverte. <b>EDIC</b> : poumon à traiter en <b>supra-latéral</b>, inspiration lente jusqu'à la CPT + pause.",
      "<b>Drainage autogène</b> : 3 phases (décollement bas volume, rassemblement moyen volume, évacuation haut volume), pauses télé-inspiratoires, expiration en soupir. Technique de choix du muco (peu de toux, autonomie, pas de déclive donc moins de RGO).",
      "<b>ACBT</b> : contrôle ventilatoire, expansions thoraciques avec apnée, puis huffing (FET). Ne traite pas les petites voies ; débits élevés = risque de collapsus (emphysème, asthme).",
      "<b>La toux est la séquence finale de toute séance</b> ; toux dirigée à haut volume (CPT) ou à bas volume (sous la CRF), en secousse unique ou en saccade.",
      "Auscultation <b>avant et après</b> : crépitants = KR possible ; <b>sibilants = bronchospasme : pas de KR, aérosol bronchodilatateur d'abord</b>.",
      "Pressions manuelles prudentes si <b>ostéoporose, pacemaker, corticoïdes (peau fragile)</b> ; sternotomie : pas de DL ni de pressions unilatérales, éviter les AFE rapides (AFE lentes, protéger la cicatrice).",
      "Chez l'intubé : pas de techniques manuelles (l'AFE peut gêner le respirateur) ; changement de position, mobilisation puis <b>aspiration en remontant</b>, jamais en descendant.",
      "Drainage postural : rarement seul, au moins 15 min, inefficace sur sécrétions visqueuses ; clapping, vibrations et drainage postural contre-indiqués chez le nourrisson (HAS 2019).",
      "PEP (10 à 20 cmH2O) et PEP oscillante (Flutter, Acapella) : faible niveau de preuve ; le « bulling » (bouteille) ne se fait plus selon les CR 2026-27 (risque infectieux).",
      "Aérosol fluidifiant ou hypertonique <b>avant</b> la séance (ou pendant, avec le patient) ; après un fluidifiant, le kiné passe désencombrer ; jamais de fluidifiant si la toux est mauvaise sans kiné derrière (risque de « noyer » le patient)."
    ],
    pro: [
      { id: "princ", titre: "1. Principes du désencombrement", src: ["rt_kpr", "rt_scj", "rt_bcr", "rt_aus", "rt_l2103"], html:
        `<p><b>Encombrement bronchique</b> : stase anormale du mucus, liée à un déséquilibre de la balance sécrétion / clairance mucociliaire. Il peut progressivement altérer la ventilation d'un territoire pulmonaire et induire une décompensation respiratoire.</p>
        <p><b>Indication</b> : patient avec hypersécrétion chronique (<b>&gt; 30 mL de sputum par jour</b>) et incapacité à expectorer spontanément de manière efficace. Certains patients sont très demandeurs (la kiné améliore leurs symptômes) : la préférence du patient fait partie de l'EBP.</p>
        <p><b>Buts</b> (cours de réa et notes de cours 2023-24) : évacuer les sécrétions, réduire l'obstruction, <b>éviter les atélectasies</b> et <b>éviter l'hyperinflation</b>. Une toux efficace est nécessaire : c'est le but final.</p>
        <p><b>Les 3 paramètres de la kiné respiratoire</b> (Kiné respi pratique) :</p>
        <ol><li>Obtenir un <b>volume inspiratoire suffisant</b> pour avoir un débit expiratoire efficace qui mobilise les sécrétions.</li>
        <li><b>Moduler le flux expiratoire</b> : les mains du kiné créent une pression motrice qui augmente la pression pleurale et produit le flux ; la pression intrabronchique diminue vers la bouche, et au-delà du <b>point d'égale pression</b> les voies aériennes se compriment (collapsus).</li>
        <li>Les manœuvres accélèrent la clairance mucociliaire.</li></ol>
        <p><b>Pourquoi la toux seule ne suffit pas</b> : elle est efficace dans les gros troncs, mais inefficace si l'encombrement est distal (en aval du point d'égale pression, les voies sont comprimées) et dans l'emphysème (affaissement des petites voies en fin d'expiration). Chez le BPCO, il existe une compression dynamique des voies aériennes (chute des débits à 25 et 50 % de la CV). Solutions : <b>expirations lentes prolongées glotte ouverte</b> et <b>lèvres pincées</b>, qui reculent le point d'égale pression. ELTGOL et drainage autogène limitent la pression transthoracique expiratoire et évitent la compression dynamique ; <b>l'ACBT ne l'évite pas</b>.</p>
        <p><b>Physique utile</b> : débit = vitesse × section. Quand la section diminue (poumon en déflation, bronches plus petites), la vitesse augmente, le nombre de Reynolds augmente, l'écoulement devient turbulent et décolle mieux les sécrétions. La toux augmente aussi les turbulences. Les sécrétions sont ramenées vers les voies proximales car les muqueuses y sont plus sensibles pour déclencher le réflexe de toux (CR 12/11/2026).</p>
        <p><b>Règle des volumes</b> :</p>${T([["Bas volume (sous la CRF, dans le VRE, vers le VR)", "Sécrétions distales, petites voies", "Expiration lente glotte ouverte (ELTGOL, phase 1 du DA, AFE lente)"], ["Moyen volume (volume courant)", "Rassemblement vers les bronches moyennes", "Phase 2 du drainage autogène"], ["Haut volume (VRI, vers la CPT)", "Sécrétions proximales, gros troncs", "Huffing, AFE rapide, toux à haut volume, phase 3 du DA"]], ["Volume", "Cible", "Exemples"])}
        <p><b>Facteurs dont dépend l'efficacité</b> : quantité de sputum, localisation, collaboration, force de toux, coordination neurologique, intégrité et maturité du tissu pulmonaire.</p>
        <p><b>Ordre d'une séance</b> (fiche Bilan cardio-respi) : d'abord les <b>voies aériennes supérieures</b> (racler la gorge, se moucher seul chez l'adulte, passivement chez le bébé, toux, aspiration, DRR chez le bébé avec éventuellement sérum physiologique 0,9 %), puis les <b>voies aériennes inférieures</b> avec les techniques validées (DA, DP, ELTGOL, ACBT), et la toux quand les sécrétions sont proximales.</p>
        <p><b>Bilan avant / après</b> : SpO2 et paramètres vitaux, dyspnée, <b>auscultation à visée thérapeutique</b> (localisation et importance de l'encombrement, elle guide le thérapeute et vérifie l'efficacité). Dégager les VAS avant d'ausculter (bruits parasites). Faire tousser avant l'auscultation (« toilette bronchique »).</p>
        ${T([["Crépitants (craquements)", "Encombrement : KR possible. Haute fréquence = distal ; basse fréquence = proximal."], ["Sibilants (sifflements, wheezing si audible à distance)", "Bronchospasme : <b>pas de KR</b>, d'abord aérosol bronchodilatateur."], ["Hypoventilation localisée", "Technique inspiratoire (EDIC, spirométrie incitative) tant qu'il n'y a pas d'encombrement."], ["Encombrement global, kiné sans résultat, rien ne sort", "Penser à l'OAP hémodynamique (eau dans les alvéoles) : CPAP, pas de désencombrement (voir la fiche OAP)."]], ["Auscultation", "Conséquence pour la séance"])}
        <p><b>Précautions des pressions manuelles</b> : patients ostéoporotiques, porteurs de pacemaker (sous-cutané, sous la clavicule gauche), fragilité cutanée et vasculaire (corticodépendant).</p>` },

      { id: "preuve", titre: "2. Niveaux de preuve et techniques « validées »", src: ["rt_kpr", "rt_scj", "rt_tkr", "rt_lvi"], html:
        `<p>Cabillic et al. (2016), revue de littérature : <b>4 techniques de niveau de preuve B</b>. La fiche « techniques de KR » des profs marque chaque technique « validée » ou « validée en pédia ».</p>
        ${T([["ELTGOL", "B", "Validée (adulte)"], ["Drainage autogène (DA)", "B", "Validée"], ["ACBT", "B", "Validée"], ["Drainage postural (DP)", "B (« adjuvant occasionnel »)", "Rarement seul"], ["AFE", "C", "« Pas validée mais efficace » (notes de cours 2023-24)"], ["ELPr", "Consensus de la cellule respi", "Validée en pédiatrie"], ["EDIC, spirométrie incitative", "Non chiffré", "Techniques inspiratoires"], ["PEP, PEP oscillante", "Faible", "Instrumentales"]], ["Technique", "Niveau", "Statut dans les cours"])}
        <p>Le cours de réa résume : niveau de preuve faible pour la kiné de désencombrement en général ; 3 techniques manuelles de niveau B chez l'adulte (ELTGOL, DA, ACBT) plus le drainage postural ; en pédiatrie, consensus inter-Condorcet : ELPr. Le drainage autogène est la technique la mieux décrite.</p>
        ${W("La fiche « Kiné respi pratique » annonce « 4 techniques de niveau B » mais place l'AFE en niveau C : retiens ELTGOL, DA, ACBT et DP en B, AFE en C.")}` },

      { id: "eltgol", titre: "3. ELTGOL (expiration lente totale glotte ouverte en décubitus latéral)", src: ["rt_tkr", "rt_kpr", "rt_l2103", "rt_scj", "rt_fresp", "rt_cr2404"], html:
        `<p><b>Définition</b> : expiration lente initiée à un niveau ventilatoire de repos (<b>CRF</b>) et poursuivie jusqu'au <b>VR</b>, en <b>décubitus latéral</b>, en maintenant la glotte ouverte (Guy Postiaux). Réalisable par le patient seul.</p>
        <p><b>Indication</b> : encombrement bronchique <b>distal</b>, patient coopérant.</p>
        <p><b>Pourquoi le poumon à désencombrer en infra-latéral ?</b> Il est en déflation maximale : calibre bronchique diminué donc vitesse d'écoulement augmentée ; c'est aussi le poumon le <b>mieux ventilé</b> en ventilation spontanée (pression pleurale moins négative, alvéoles moins étirées donc plus grande course).</p>
        <p><b>Installation du patient</b> : DL, région à désencombrer du côté du plan d'appui ; serviette sous la tête (nuque alignée avec la colonne) ; main du patient sous la tête ; <b>genoux fléchis</b> (stabilité, détente de la sangle abdominale) ; dégager la partie sous-ombilicale (baisser un peu le pantalon, défaire la ceinture) ; <b>embout buccal</b> possible pour garantir la béance glottique (le retirer si toux).</p>
        <p><b>Kiné</b> : derrière le patient.</p>
        <ul><li><b>Main crâniale</b> (supra-latérale) : sur le gril costal, un peu sous l'aisselle (pas sur les côtes flottantes), pouce en postérieur et doigts vers l'avant ; à l'expiration elle abaisse les côtes vers la crête iliaque.</li>
        <li><b>Main caudale</b> : sous-ombilicale, sous l'hémi-coupole infra-latérale, avant-bras collé au patient ; à l'expiration elle remonte avec une <b>supination</b> vers le haut et le dedans pour refouler les viscères et le diaphragme.</li></ul>
        <p><b>Déroulement</b> : quelques cycles normaux accompagnés, puis le patient souffle au maximum glotte ouverte pendant que le kiné guide le débit ; il réinspire jusqu'à son volume courant ; <b>5 à 10 fois</b>. Quand les sécrétions sont rassemblées dans les gros troncs, on les évacue par une toux classique. Le nombre de manœuvres est guidé par l'auscultation et les bruits à la bouche.</p>
        <p><b>Contre-indications</b> (fiche des profs et notes de cours 2023-24) : dyspnée ; décompensation cardio-respiratoire (le DL est mal toléré) ; douleur post-opératoire, drain thoracique, douleurs abdominales ou thoraciques ; troubles V/Q ; <b>VEMS &lt; 600 mL</b> ; encombrement cavitaire ; enfant trop jeune (fiche : &lt; 12 ans ; notes de cours 2023-24 : dès 8 ans ou moins si collaborant ; cours pédiatrique : à partir de 7-8 ans).</p>
        <p><b>Différence avec l'EDIC</b> : ELTGOL = déflation du poumon infra-latéral (améliore sa ventilation) ; EDIC = on ouvre le bras à l'inspiration pour mettre le poumon supra-latéral en hyperinflation, avec pause télé-inspiratoire.</p>
        <p><b>Exemple de cours</b> (24/04/2025) : BPCO stade 3 aux urgences encombré à la bronche souche gauche : décubitus latéral gauche puis ELTGOL ; si mal toléré cliniquement, revenir assis sans tester tout de suite l'autre côté ; si la clinique va bien mais que la SpO2 baisse un peu (88 à 85 %), rester en DL gauche et augmenter l'O2 pour revenir à 88 %.</p>
        ${W("Plusieurs CR écrivent que « juste installer le patient en DL sans rien faire est équivalent à faire l'ELTGOL ». C'est confondre la position et la technique : l'ELTGOL est une expiration lente totale glotte ouverte guidée, pas une simple posture.")}` },

      { id: "da", titre: "4. Drainage autogène (DA)", src: ["rt_tkr", "rt_kpr", "rt_l2103", "rt_scj", "rt_muco", "rt_ped", "rt_rbronch"], html:
        `<p><b>Définition</b> (Chevalier) : toilette bronchique faisant ventiler le patient dans <b>l'intégralité de sa capacité vitale</b>, au départ de la CRF, du VRE au VRI. Technique active : inspirations et expirations lentes et contrôlées à différents niveaux de la CV, pour mobiliser les sécrétions à différents étages.</p>
        <p><b>Indications</b> : patient autonome hypersécrétant, <b>à partir de 5-6 ans</b> (notes de cours 2023-24 : vers 5 ans si coopération) ; <b>mucoviscidose</b> ; affection obstructive ; post-op ; encombrement bronchiolaire ; voies congestionnées et spastiques, patients bronchospastiques ; effet positif sur l'air trapping.</p>
        <p><b>Contre-indications</b> : dyspnée ; manque de coopération (limite principale).</p>
        <p><b>Positions</b> : toutes possibles, mais classiquement assis sur une chaise avec dossier, mains sur les cuisses, pieds au sol ; ou semi-assis, dossier à 30-40°, genoux fléchis (détente de la sangle abdominale), coussin sous la tête. Mains du kiné et/ou du patient sur le thorax et/ou l'abdomen selon le volume visé : rôle de <b>feed-back</b> uniquement.</p>
        ${T([["1. Décollement", "Bas volume, dans le VRE", "Le patient vide complètement puis respire à bas volume en gonflant le ventre ; sécrétions des petites voies.", "Main sur l'abdomen"], ["2. Rassemblement", "Moyen volume (Vt)", "Rassemble les sécrétions vers les bronches moyennes.", "Mains sur l'abdomen et les côtes inférieures"], ["3. Évacuation", "Haut volume, dans le VRI", "Expirations en soupir pour évacuer les gros troncs sans collapsus.", "Mains sur l'abdomen, les côtes inférieures et supérieures"]], ["Phase", "Volume", "But", "Feed-back"])}
        <p><b>Consignes</b> : inspiration <b>nasale lente</b>, suivie d'une <b>pause télé-inspiratoire de 2-3 s</b> (3-4 s selon les notes de cours 2023-24) pour éviter l'asynchronisme et remplir uniformément les territoires ; expiration <b>dosée, par la bouche, glotte ouverte</b>, en soupir, <b>jamais forcée</b> (collapsus). 4-5 cycles des 3 étapes, puis toux réflexe ou provoquée.</p>
        <p><b>Pas à pas</b> (Kiné respi pratique) : 1) inspiration lente et maximale par le nez ; 2) expiration lente et maximale glotte ouverte ; 3) toute petite inspiration (gonfler un peu le ventre) puis apnée ; 4) expiration lente ; 5) inspiration un peu plus grande (jusqu'aux côtes basses) puis apnée ; 6) expiration lente ; 7) inspiration encore un peu plus haute, apnée ; 8) remonter progressivement en insistant là où le mucus est présent ; 9) le kiné accompagne avec ses mains et dicte les consignes ; 10) finir par huffing ou toux à haut volume quand les sécrétions sont proximales. Le kiné repère le bon volume grâce aux <b>craquements</b> (feed-back auditif) et aux <b>vibrations</b> sous ses mains (feed-back tactile).</p>
        <p><b>Rôle du thérapeute</b> : guider vers un volume courant graduel jusqu'à l'inspiration maximale ; <b>apprendre la technique au patient</b> pour qu'il la fasse seul.</p>
        <p><b>Drainage autogène assisté (enfant)</b> : « on descend proche du VR, puis on maintient, et on monte progressivement » ; chez l'enfant muco, ne pas remonter d'un coup car les sécrétions sont trop collantes. Il se fait aussi avec des mouvements de haut en bas (<b>bouncing</b>) sur un ballon (Bobath), en coucher dorsal ou assis.</p>
        <p><b>Pourquoi le DA chez le muco</b> : il minimise les épisodes de toux, donne une grande autonomie et minimise les effets du RGO, fréquent chez le muco, contrairement aux postures en déclive.</p>` },

      { id: "acbt", titre: "5. ACBT (cycle actif des techniques respiratoires)", src: ["rt_tkr", "rt_kpr", "rt_l2103", "rt_scj", "rt_cr1510"], html:
        `<p><b>Définition</b> : méthode de désencombrement basée sur le <b>contrôle ventilatoire</b>, des <b>exercices d'expansion thoracique</b> (haut volume) et des <b>expirations forcées (FET, huffing)</b>, suivies de toux si nécessaire. Elle ne s'intéresse pas aux petites voies aériennes.</p>
        <p><b>Indications</b> : encombrement des gros troncs ou des troncs moyens ; mucoviscidose ; BPCO en surinfection ou en décompensation ; bronchectasies.</p>
        <p><b>Contre-indications</b> : petites voies aériennes, surtout si perte d'élasticité du parenchyme (<b>emphysème</b> : risque de collapsus à la dernière étape) ou encombrement distal ; manque de coopération ; faible débit expiratoire de pointe ; <b>asthme</b> ; myasthénie (faiblesse musculaire).</p>
        <p><b>Position</b> : assis ou semi-allongé, dossier à 30-40°, coussin sous les genoux, épaules relâchées. Inspiration par le nez, expiration par la bouche.</p>
        ${T([["1. Contrôle ventilatoire", "Ventilation abdomino-diaphragmatique de repos dans le Vt, à visée de relaxation, 3 à 5 cycles (4-5 selon la fiche).", "Mains du patient sur son ventre ; main caudale du kiné sur les mains du patient, main crâniale sur le thorax pour contrôler ; sentir le ventre gonfler."], ["2. Expansions thoraciques", "Inspirations profondes par le nez jusqu'à la CPT, apnée télé-inspiratoire de 3 s (3 à 5 s selon le patient), puis AFE lente glotte ouverte ou lèvres pincées (selon la pathologie) jusqu'au VRE / VR ; 3 à 5 cycles.", "Mains du patient sur ses côtes inférieures, mains du kiné par-dessus ; « inspirez en poussant sur mes mains » ; à l'expiration, appui vers le bas et le dedans."], ["3. FET (huffing)", "AFE rapide, expiration forcée bouche ouverte, glotte ouverte, répétée 2-3 fois ; le kiné peut ajouter une pression.", "Augmente le flux (pas une accélération brutale)."], ["4. Retour", "Si rien ne sort, retour aux étapes 1 et 2 ; sinon toux pour expectorer.", "Refaire 2-3 cycles si pas d'expectoration."]], ["Étape", "Contenu", "Mains et consignes"])}
        <p>L'apnée sert à éviter l'asynchronisme respiratoire et à homogénéiser la ventilation. Le huffing après la phase 2 n'est utile que si les sécrétions sont proximales ; sinon on répète les phases 1 et 2.</p>
        ${W("Attention : augmenter les débits expiratoires augmente le risque de collapsus dynamique des voies aériennes (CDVA). C'est pourquoi l'ACBT n'est pas la technique de choix pour les petites voies ni pour l'emphysème.")}
        ${W("Le CR du 15/10/2026 propose « ACBT, pursed lips » pour l'encombrement d'un BPCO GOLD 4 emphysémateux, alors que la fiche contre-indique l'ACBT dans l'emphysème. À l'examen, justifie : expansions thoraciques et expirations à lèvres pincées, huffing doux ; voir la remarque « ACBT et emphysème ».")}` },

      { id: "afe", titre: "6. AFE (augmentation du flux expiratoire) lente et rapide", src: ["rt_tkr", "rt_kpr", "rt_cr2111", "rt_l3011", "rt_lam", "rt_l1804"], html:
        `<p><b>Définition</b> : augmentation active (patient) ou passive (kiné) du courant aérien expiratoire, pour mobiliser et évacuer les sécrétions trachéo-bronchiques ; but : faire migrer les sécrétions <b>distales vers le proximal</b>. Indiquée dans toute situation d'encombrement proximal ou distal. Niveau de preuve <b>C</b>.</p>
        <p><b>Position du patient</b> : semi-assis ; nuque en lordose physiologique (coussin) ; coussin sous les genoux pour détendre la sangle abdominale.</p>
        <p><b>Position du kiné</b> : une main <b>thoracique à plat</b>, juste sous la fourchette sternale ; une main <b>sous-ombilicale en cuillère</b>. À l'expiration, pression des 2 mains : abaisser le gril costal et ajouter une <b>supination</b> de la main abdominale et de l'avant-bras pour refouler le diaphragme.</p>
        <p><b>Consigne préalable</b> : le kiné veille à ce que le patient aille au maximum dans son VRI en inspirant <b>lentement et profondément par le nez</b> avant l'AFE.</p>
        ${T([["AFE lente", "Expirer jusqu'au VR", "Mobilisation <b>distale</b>"], ["AFE rapide (FET, huffing)", "Expiration rapide bouche ouverte", "Mobilisation <b>rapide des sécrétions proximales</b>"]], ["Type", "Volume", "Cible"])}
        <p><b>Dosage</b> : selon chaque patient et ce qu'on entend à l'auscultation ; respecter la biomécanique, la fatigue et les comorbidités (attention <b>pacemaker</b>, <b>corticoïdes</b>).</p>
        <p><b>Situations particulières</b> :</p>
        <ul><li><b>Post-op sternotomie</b> : éviter les AFE rapides (douloureuses) ; faire des <b>AFE lentes</b>, protéger la cicatrice pendant la toux (CR 21/11/2024). Post-chirurgie cardiaque (Lamotte) : J0-J1 toux assistée, AFE, expectoration en demi-assis.</li>
        <li><b>Patient intubé</b> : l'AFE est « pas ouf » : elle peut créer une surpression et interférer avec le respirateur ; les sécrétions se récoltent souvent le matin pendant la toilette (toux spontanée aux changements de position).</li>
        <li><b>Patient en urgence sous masque à réservoir</b> (18/04) : AFE pour créer des flux turbulents chez un patient collaborant ; on retire le masque au moment d'évacuer et on met des lunettes pour limiter la chute de SpO2.</li>
        <li><b>BPCO conscient encombré</b> : « s'il est conscient, on peut penser à l'AFE ou à l'ELTGOL » ; l'AFE sert aussi à conscientiser la phase expiratoire.</li>
        <li><b>Nourrisson</b> : AFE = pression thoraco-abdominale pour remonter les sécrétions vers la trachée (voir chapitre pédiatrie).</li></ul>
        ${HC("chez le BPCO emphysémateux, la fiche MK1 précise qu'une compression thoracique ou abdominale pour expectorer n'est pas recommandée (collapsus, baisse du débit de pointe de toux) ; elle reste efficace en cas de faiblesse musculaire généralisée.")}` },

      { id: "inspi", titre: "7. Techniques inspiratoires : EDIC et spirométrie incitative", src: ["rt_tkr", "rt_kpr", "rt_cr0110", "rt_post", "rt_lam", "rt_cr0512", "rt_alice", "rt_l2902"], html:
        `<p><b>EDIC (exercices à débit inspiratoire contrôlé)</b> : technique inspiratoire lente pour <b>étirer localement le parenchyme</b> et faire entrer l'air dans les <b>zones atélectasiées</b> ; aussi utilisée pour le désencombrement local des pneumonies et des petites voies.</p>
        <p><b>Indications</b> : atélectasies post-op, pneumopathies, syndrome restrictif, patient hypoventilé sans matériel de pression positive ; patient collaborant qui accepte le DL (pas la femme enceinte).</p>
        <p><b>Principe</b> : poumon à traiter en <b>supra-latéral</b> : la pesanteur l'étire (hyperinflation), ce qui distend les alvéoles et favorise l'inflation maximale de la zone ciblée. Inspiration lente et maximale par le nez <b>jusqu'à la CPT</b>, <b>pause télé-inspiratoire</b> de 3-5 s (ventilation collatérale, homogénéisation), puis expiration lente glotte ouverte. Souvent combinée à la spirométrie incitative et aux mobilisations thoraciques.</p>
        ${T([["Voie antérieure (ouvrir devant)", "DL, jambes fléchies, mains à la nuque.", "Kiné <b>derrière</b> le patient : une main fixe la crête iliaque, l'autre accroche le gril costal antérieur, avant-bras posé.", "Le patient vide ses poumons, inspire en <b>ouvrant le coude</b> ; le kiné majore l'ouverture en tirant ; pause ; expiration glotte ouverte en fermant le coude, le kiné aide à refermer en poussant vers la crête iliaque."], ["Voie postérieure (ouvrir derrière)", "DL, tronc tourné vers la table (comme pour dormir), mains à la nuque ; il <b>ne bouge pas</b> les coudes.", "Kiné <b>devant</b> le patient : une main fixe le bassin, l'autre à plat sur le gril costal postérieur, avant-bras en oblique vers l'épaule.", "Expiration, puis inspiration maximale : le kiné majore l'ouverture postérieure en diagonale (vers lui et vers la tête du patient) ; apnée ; expiration lente, le kiné aide à refermer."]], ["Voie", "Patient", "Kiné", "Déroulement"])}
        <p><b>Âge</b> : EDIC possible à partir de 3-4 ans (cours pédiatrique).</p>
        <p><b>Spirométrie incitative (SI, Voldyne)</b> : grands volumes inspiratoires lents avec <b>feed-back visuel</b> ; volumétrique ou débimétrique. Buts : lutter contre l'hypoventilation alvéolaire, recruter les territoires non ventilés, entretenir les volumes (éviter que le patient hypoventile et s'encombre, surtout le fumeur).</p>
        <ul><li><b>Dosage</b> : 10 à 20 répétitions (Kiné respi pratique) ; post-op : <b>5 à 10 répétitions à 80 % de la CPT, plusieurs fois par jour</b> (Spécificité post-op) ; attention à la fatigabilité.</li>
        <li><b>Consignes</b> : vérifier la constance du flux inspiratoire ; <b>ne jamais expirer dans le système</b> (bactéries).</li>
        <li><b>Post-chirurgie cardiaque</b> (Lamotte) : test du spiromètre en pré-op (valeur de départ) ; objectifs : ± 30 % des valeurs pré-op à J2, 40-50 % à J3, 50-60 % à J5, <b>70-80 % en fin de séjour</b> (objectif de récupérer 70-80 % de la CV avant la sortie).</li>
        <li><b>Pneumothorax</b> (CR 01/10/2026) : on veut recoller la plèvre viscérale à la plèvre pariétale, donc regonfler le poumon par de l'inspiration : <b>spirométrie oui, bulling non</b>.</li>
        <li><b>Atélectasie qui s'aggrave</b> (CR 05/12/2024) : fauteuil, exercice physique, pas de « bulling » (on favorise l'inspiratoire), le spiromètre incitatif est un bon exercice.</li></ul>
        ${W("La fiche « Kiné respi pratique » cite Guimarães (2009) : la SI serait peu efficace pour récupérer les paramètres ventilatoires ou prévenir les complications post-op (temps d'exercice trop faible) ; la récupération passe surtout par l'analgésie. Les CR 2026-27 la proposent pourtant pour le pneumothorax : propose-la, mais sache citer cette limite.")}
        <p><b>Pause télé-inspiratoire</b> : utilisée seule ou dans toutes les techniques inspiratoires (ventilation collatérale, plus de temps de diffusion, plus de surface d'échange) ; elle est conseillée en post-op et chez le patient qui désature après chirurgie.</p>` },

      { id: "toux", titre: "8. Toux dirigée, toux provoquée et aide à la toux", src: ["rt_kpr", "rt_bcr", "rt_crombin", "rt_casr", "rt_post", "rt_cr1510", "rt_lvi", "rt_cr2409", "rt_bronch"], html:
        `<p><b>Toux</b> : expiration forcée explosive, réflexe de défense de l'arbre trachéo-bronchique (empêche la pénétration de corps étrangers, protège contre l'encombrement). <b>« Toux = séquence finale de toute séance de désencombrement ! »</b></p>
        <p><b>Phases</b> : inspiration profonde ; fermeture de la glotte ; contraction des muscles expirateurs (abdominaux), qui augmente la pression dans l'arbre trachéo-bronchique ; ouverture de la glotte et expulsion de l'air qui mobilise les sécrétions. Fin de cours 24-25 : irritation, inspiration, compression, expulsion.</p>
        ${T([["Toux dirigée à haut volume", "Initiée à la CPT", "Sécrétions proximales"], ["Toux dirigée à bas volume", "Initiée sous la CRF", "Action plus périphérique"], ["En secousse unique ou en saccade", "", "Selon la tolérance ; attention au bronchospasme"], ["Toux provoquée", "Nourrisson jusqu'à ± 2 ans (ne tousse pas sur demande)", "Brève pression sur la trachée juste au-dessus de la fourchette sternale"]], ["Type", "Départ", "Remarque"])}
        <p><b>Toux contrôlée en bilan</b> : demander au patient de tousser confirme l'encombrement et vérifie l'efficacité de la toux ; une toux efficace avec expectorations visibles peut suffire. Si la toux est inefficace : aspiration.</p>
        <p><b>Évaluer la toux</b> : sèche ou grasse ; efficace ou non (limitée par la musculature, la douleur thoracique ou abdominale) ; fréquence, horaire ; productive ? quantité (&gt; 30 mL/24 h = encombrement), couleur, aspect. Sangle abdominale efficace (diastasis des grands droits ?). Pic de débit à la toux : <b>&gt; 160 L/min</b> signerait un bon drainage bronchique, donc une toux efficace (cours de M. Crombin).</p>
        <p><b>Aide à la toux</b> :</p>
        <ul><li>Coussin ou essuie sur le ventre que le patient serre très fort, puis il tousse (CR 15/10/2026) ; coussin ou essuie à enlacer chez le patient douloureux (fracture de côtes, réa).</li>
        <li>Post-op : <b>maintenir la plaie avec les mains</b> pendant les hyperpressions ; contention élastique possible mais elle peut créer une hypoventilation. Sternotomie : main sur la cicatrice.</li>
        <li>Post-op lobectomie (notes de cours 2023-24) : trouver une position qui rend la toux moins douloureuse ; appui sur l'abdomen pour soulager.</li>
        <li>Faire tousser sans sérum : hyperventilations ; souffler vite et fort sur une feuille de papier ou faire de la buée sur une vitre (flux turbulent).</li>
        <li>Toux trop faible : aérosol de NaCl 20 % (irritant qui déclenche la toux) ; s'il n'a pas la force de tousser : aspiration.</li>
        <li><b>CoughAssist</b> : cité en cours (24/09/2026) pour lever une atélectasie.</li></ul>
        <p><b>Éducation à la toux</b> : objectif prioritaire du BPCO GOLD 4 hospitalisé (CR 15/10/2026) et du post-op.</p>
        <p><b>Bébé</b> : en couché ventral (facial), quand il relève la tête il étire sa trachée, stimule les tussirécepteurs et réduit le calibre, ce qui augmente la force de toux. Pas de toux provoquée en cas d'atrésie de l'œsophage (spasme). Le réflexe s'épuise vite ou n'existe pas chez certains bébés.</p>
        <p>Un patient trachéotomisé peut tousser. Les médicaments antitussifs sont peu utilisés (sauf la nuit si toux permanente et dérangeante).</p>` },

      { id: "dp", titre: "9. Drainage postural, percussions et vibrations", src: ["rt_tkr", "rt_kpr", "rt_cr1911", "rt_fbpco", "rt_dys", "rt_patho", "rt_muco", "rt_ped"], html:
        `<p><b>Drainage postural (DP)</b> : utilise la <b>pesanteur</b> pour faire s'écouler les sécrétions des bronches segmentaires vers les grosses bronches puis la trachée, en verticalisant la bronche segmentaire ou lobaire du territoire à désencombrer. Postures choisies selon l'orientation anatomique des territoires, <b>au moins 10-15 min</b> (15 min selon Kiné respi pratique). Niveau B, mais « adjuvant occasionnel » (Cabillic 2016) : <b>rarement utilisé seul</b>.</p>
        <p><b>Quand</b> : volume important de sécrétions ; encombrement des bronches de gros calibre ; sécrétions de <b>viscosité basse</b> ; bronchectasies et abcès pulmonaire. <b>Pas d'indication</b> chez le non-hypersécrétant ; <b>inefficace sur les sécrétions visqueuses</b> (asthme, muco).</p>
        <p><b>Effets secondaires</b> : RGO chez le bébé muco ; hypoxie chez le muco ; arythmies ; augmentation de la pression intracrânienne.</p>
        <p>Chez le muco, on préfère le drainage autogène aux postures en déclive (RGO). Chez le patient intubé, on utilise le changement de position pour orienter la bronche vers les conduits supérieurs et récolter les sécrétions (voir fiche positionnement).</p>
        <p><b>Percussions (clapping) et vibrations</b> : citées seulement comme associées au DP dans la fiche des profs, sans description. <b>Recommandation HAS 2019 citée en cours (19/11/2026)</b> : chez le nourrisson, les techniques anciennes (<b>clapping, vibrations, drainage postural</b>) sont <b>contre-indiquées</b>.</p>
        <p><b>Vibrations pour la dyspnée</b> (adulte) : vibrations douces manuelles ou vibrateur sur la cage thoracique : stimulent les fuseaux neuromusculaires des intercostaux (Manning 1991) et diminuent la sensation de dyspnée ; soulagement de courte durée (le cerveau s'habitue, l'air trapping reste présent). Ce n'est pas une technique de désencombrement.</p>
        <p><b>Instruments à percussion</b> : percussion intrapulmonaire (IPV) et veste à compressions extrathoraciques (voir chapitre suivant).</p>` },

      { id: "instr", titre: "10. Techniques instrumentales : PEP, PEP oscillante, bouteille, IPV, veste", src: ["rt_kpr", "rt_alice", "rt_muco", "rt_ped", "rt_cr1510", "rt_cr0110", "rt_rdysp"], html:
        `${T([["PEP continue (Thera PEP, PEP mask)", "Patient assis, inspiration normale puis expiration à travers une valve unidirectionnelle à résistance variable + manomètre, <b>10 à 20 cmH2O</b>, pendant toute l'expiration.", "« Frein expiratoire » : diminue la compression bronchique, stabilise le diamètre des voies, favorise la ventilation collatérale par recul du point d'égale pression ; diminue la viscosité ; chez le muco : élimination facilitée, meilleure ventilation, VR diminué ; retarde le collapsus (BPCO)."], ["PEP oscillante (Flutter, Acapella)", "Inspiration calme hors du dispositif ; expiration calme et profonde dans l'embout pendant <b>au moins 3 s</b> ; expiration abdominale, <b>sans gonfler les joues</b> ; répéter <b>15-20 fois</b> puis FET et toux.", "Bille inoxydable (Flutter) qui crée des oscillations ; facilite l'excrétion ; diminue la viscosité des sécrétions."], ["Bouteille (blowing bottle, « bulling », PEP bottle)", "Souffler dans un tuyau plongé dans l'eau, 10-20 cmH2O.", "Alternative économique ; hygiène stricte (bactéries), changer l'eau souvent, pas l'eau du robinet. <b>CR 2026-27 : « le bulling ne se fait plus » (risque infectieux, eau stagnante)</b>."], ["Percussion intrapulmonaire (IPV)", "Petits volumes d'air à haute fréquence (6 à 12 Hz) à l'inspiration et à l'expiration (ou seulement à l'expiration).", "Combine ventilation, drainage et nébulisation. <b>Contre-indication : pneumothorax non drainé</b>."], ["Veste à compressions extrathoraciques", "Veste gonflable reliée à un air pulsé : compressions thoraciques à haute fréquence.", "Augmente le flux expiratoire, diminue la viscosité ; utilisable seul. <b>Contre-indication : fragilité osseuse</b>."]], ["Technique", "Réalisation", "Effets, indications, limites"])}
        <p>Toutes ces techniques ont un <b>faible niveau de preuve</b>. Le rapport de stage « dyspnée » utilisait encore la PEP bottle pour augmenter la CV et maintenir l'ouverture alvéolaire.</p>
        <p><b>Pneumothorax</b> (CR 01/10/2026) : le bulling fait travailler l'expiration ; or on veut regonfler le poumon, donc on préfère la spirométrie incitative (inspiration).</p>` },

      { id: "pedia", titre: "11. Techniques chez le nourrisson et l'enfant", src: ["rt_tkr", "rt_bronch", "rt_cr1911", "rt_l0404", "rt_bres", "rt_ped", "rt_cr2003", "rt_cr2702"], html:
        `<p>Rappel : l'enfant n'est pas un adulte en miniature. La compliance de sa cage thoracique est supérieure à celle de ses poumons : une pression manuelle est directement transmise au poumon et peut créer un <b>collapsus</b>. Respiration nasale quasi obligatoire les premiers mois : un nez bouché gêne la respiration et l'alimentation. Pour la pathologie (bronchiolite, muco), voir les fiches dédiées.</p>
        <p><b>ELPr (expiration lente prolongée)</b> : expiration lente, prolongée et passive, chez le nouveau-né et le nourrisson ; technique douce et bien tolérée qui fait remonter les sécrétions ; « la seule technique validée par la cellule respi pour un bébé » (notes de cours 2023-24).</p>
        <ul><li>Bébé déshabillé, sur le dos en <b>proclive 30°</b> (meilleure déflation, évite le RGO ; certains cours parlent de décubitus dorsal).</li>
        <li><b>Main abdominale = contre-appui</b>, sans pression (surtout si RGO ou troubles digestifs) ; <b>main thoracique = travaille</b>, amène le thorax vers le bas et la colonne.</li>
        <li>Quand l'enfant expire on descend, quand il inspire on maintient, quand il expire on redescend ; après <b>3 à 5 cycles</b>, au bout de l'expiration (VRE, vers le VR), on relâche : une inspiration réactionnelle le fait monter légèrement dans le VRI ; on recommence.</li>
        <li>Tester d'abord la pression manuelle progressive (recherche de douleur) ; pauses pendant la séance (SpO2, coloration, dyspnée) ; séances courtes (&lt; 10 min).</li></ul>
        <p><b>Toux provoquée (TP)</b> : brève pression sur la trachée juste au-dessus de la fourchette sternale, ou coucher facial (relever la tête étire la trachée). Glossopulsion : empêche l'enfant d'avaler ses sécrétions.</p>
        <p><b>Désobstruction rhinopharyngée rétrograde (DRR)</b> : à la fin de l'expiration, fermer la bouche de l'enfant (pression sous le menton, ou tranche cubitale de la main) : l'inspiration suivante par le nez aspire les sécrétions vers le pharynx ; souvent après instillation de sérum physiologique dans chaque narine. Technique non validée mais recommandée en combinaison avec l'ELPr.</p>
        <p><b>Mouchage</b> : sérum physiologique 0,9 % réchauffé entre les mains (le spray est plus agressif) ; enfant sur le côté, visage vers la table ; instiller dans la narine supra-latérale jusqu'à ce que le liquide coule par l'autre narine ; changer de côté ; préférer de grands volumes à de grandes pressions ; mouchage antérieur (fermer l'autre narine et la mâchoire pour que le bébé expire par le nez) ou postérieur avec DRR (reniflement passif). Avant le repas et le coucher. Recueillir les sécrétions (mouche-bébé).</p>
        <p><b>Ordre de séance du nourrisson</b> (MSP bronchiolite) : red flags, puis auscultation, désencombrement des VAS (NaCl 0,9 %), aérosol prescrit (NaCl 3 % + salbutamol), ELPr, toux provoquée, mouchage + DRR, auscultation finale. Bronchiolite résumé : ausculter, aérosol, ELPr, réausculter. <b>Pas de KR en phase spastique (sibilances)</b> : on attend que la toux devienne grasse.</p>
        <p><b>Âges indicatifs</b> : EDIC dès 3-4 ans ; DA dès 5-6 ans ; ELTGOL dès 7-8 ans (enfant collaborant) ; dès 5-7 ans l'enfant peut faire les manœuvres forcées comme l'adulte. Pneumonie de l'enfant : ELTGOL si collaborant, ELPr sinon, rinçage de nez.</p>
        <p><b>Recommandation HAS 2019</b> (« à citer à l'oral », CR 19/11/2026) : pas de kiné de désencombrement bronchique pour le 1er épisode de bronchiolite du nourrisson de moins de 12 mois ; clapping, vibrations et drainage postural contre-indiqués ; le kiné garde un rôle de surveillance, d'évaluation de la gravité, de désobstruction nasale et d'éducation des parents.</p>
        ${W("Risque de fracture de côte après KR du nourrisson : 1/1000 (MSP bronchiolite).")}` },

      { id: "asp", titre: "12. Patient intubé ou sans toux : aspirations et ventilation manuelle", src: ["rt_scj", "rt_cr1411", "rt_cr2111", "rt_cr1302", "rt_l2902", "rt_bk3", "rt_casr", "rt_cr0304", "rt_l3011"], html:
        `<p><b>Chez qui</b> : patient qui n'a plus la force de cracher ou ne sait plus (AVC, séquence du crachat perdue), patient intubé ou trachéotomisé encombré. Indications : hypersécrétion, obstruction des voies aériennes, agitation et désaturation, toux chez un patient désadapté du respirateur.</p>
        <p><b>Objectifs</b> : prévenir l'infection et l'encombrement broncho-pulmonaire ; maintenir la liberté des VAS ; drainer les sécrétions. Geste efficace, aseptique, bref ; fréquence adaptée, <b>jamais inutile</b> (selon M. Crombin, aspirer sans besoin = risquer de blesser le patient pour rien).</p>
        <p><b>Signes qu'un intubé doit être aspiré</b> : il tousse mais les sécrétions reviennent dans le tube ; petites oscillations sur les courbes de pression ; baisse de saturation.</p>
        <p><b>Aspiration endotrachéale</b> (pratique simulée 14/11/2024) : 1) gants ; 2) connecter la sonde à l'aspirateur ; 3) préparer le gant stérile ; 4) vérifier que le raccord du respirateur se retire à une main ; 5) vérifier l'aspirateur (boucher le tuyau : la dépression doit monter) ; 6) gant stérile (seulement pour toucher la sonde) ; 7) déconnecter le respirateur ; 8) <b>descendre sans aspirer</b>, <b>remonter en aspirant</b> avec de petites rotations (jamais en descendant : la sonde se plaque à la paroi) ; si toux ou butée sur la carène, retirer d'1 cm avant d'aspirer ; 9) reconnecter, puis aspiration buccale. Ne pas aller plus loin que la carène (lésions, granulomes). Dépression d'au moins 200 mmHg (selon l'enseignant). À l'aveugle, la sonde va dans 90 % des cas dans la <b>bronche droite</b> (plus verticale).</p>
        <p><b>Surveillance</b> : avant (coloration, agitation, tirage, pressions, augmenter la FiO2 si besoin) ; pendant (bradycardie surtout en pédiatrie, SpO2) ; après (constantes, auscultation, symétrie thoracique : une asymétrie fait penser à un bouchon). Le patient désature après l'aspiration (on aspire aussi de l'air, les alvéoles se collabent). Circuit fermé chez l'intubé sous PEEP : évite le dé-recrutement (pas de différence sur les pneumonies acquises sous ventilation, Cochrane 2010).</p>
        <p><b>Avant d'aspirer</b> : aérosol hypertonique possible (réflexe de toux) ; <b>mobiliser d'abord</b> (même en passif, la mobilisation déplace les sécrétions et rend l'aspiration plus efficace) ; changer de position pour orienter la bronche vers les conduits supérieurs. Si rien ne change après DL, mobilisations et aspiration : penser à l'intubation sélective (radio) ou au bouchon muqueux, et transmettre au médecin (fibroscopie).</p>
        <p><b>Aspiration nasotrachéale</b> : lésions de la muqueuse nasale et infection possibles ; <b>sous anticoagulants, vigilance</b> (beaucoup de vaisseaux), sonde de plus petit diamètre, ou ne pas aspirer par le nez. Canule de Guedel/Mayo : canule oropharyngée qui maintient la langue et empêche de mordre la sonde.</p>
        <p><b>Ventilation manuelle au ballon (BAVU, Ambu)</b> : branché sur l'O2 ; une main tient le masque (étanchéité, pouce vers le menton), l'autre serre le ballon sur le côté pour voir le thorax se gonfler ; gros volumes en laissant le ballon se regonfler. Utilisée chez un patient somnolent hypercapnique pour jouer sur le Vt (notes de cours 2023-24) ou faute de BiPAP. Les supports ne décrivent pas de « hyperinflation manuelle » à visée de désencombrement.</p>
        <p><b>Objectifs kiné chez l'intubé</b> : pas de techniques manuelles de désencombrement ; réduire l'encombrement par aspiration et changements de position ; prévention des complications de l'alitement ; verticalisation pour avancer dans le sevrage. Pour les réglages du ventilateur : voir la fiche ventilation invasive.</p>` },

      { id: "choix", titre: "13. Choisir la technique selon le patient, pièges du jury et sécurité", src: ["rt_kpr", "rt_tkr", "rt_l2103", "rt_cr2111", "rt_cr2404", "rt_aus", "rt_casr", "rt_cr1510", "rt_med"], html:
        `${T([["Encombrement distal, adulte coopérant, pas de dyspnée", "ELTGOL (poumon atteint en bas) ou drainage autogène"], ["Encombrement proximal (gros troncs), muco, BPCO surinfecté, bronchectasies", "ACBT (huffing) ou DA phase 3, toux dirigée à haut volume"], ["Mucoviscidose, RGO, autonomie souhaitée", "Drainage autogène (éducation), PEP, PEP oscillante, activité physique"], ["Emphysème, asthme", "Pas d'ACBT ni de hauts débits ; expirations lentes, lèvres pincées, DA"], ["Atélectasie, hypoventilation localisée, pneumonie hors phase sécrétante", "EDIC (poumon atteint en haut), spirométrie incitative, verticalisation, marche"], ["Sternotomie récente", "Pas de DL ni de pressions unilatérales ; AFE lentes, DA si possible, protéger la cicatrice, SI, bras symétriques"], ["Patient dyspnéique ou en décompensation", "Pas d'ELTGOL ni de DA ; d'abord soulager (position, O2, VNI) et traiter la cause"], ["Sibilants", "Pas de KR : aérosol bronchodilatateur d'abord"], ["Toux inefficace malgré tout, intubé, sédaté", "Aspiration, changement de position, mobilisation"], ["Nourrisson", "ELPr, toux provoquée, DRR, mouchage ; rien en phase spastique"]], ["Situation", "Technique de choix"])}
        <p><b>Ordre logique d'une séance</b> : paramètres et auscultation ; aérosol prescrit (bronchodilatateur ou fluidifiant) avant ; VAS ; VAI du distal vers le proximal ; toux ; réauscultation et reprise des paramètres. Après un fluidifiant (Lysomucil), le kiné passe désencombrer.</p>
        <p><b>Sécurité, arrêter ou adapter si</b> : désaturation (revenir en position initiale, augmenter l'O2 selon la cible, essais-erreurs) ; dyspnée qui augmente ; douleur ; mauvaise tolérance du DL ; bronchospasme (sibilants) ; hémoptysie ; signes de décompensation. Chez le BPCO, viser une SpO2 de 88-92 %.</p>
        <p><b>Pièges du jury</b> :</p>
        <ul><li>Toujours <b>justifier</b> la position et la technique, et dire qu'on <b>vérifie</b> la clinique et les paramètres après.</li>
        <li>Ne pas confondre ELTGOL (infra-latéral, expiration) et EDIC (supra-latéral, inspiration).</li>
        <li>Ne pas proposer de désencombrement à un patient qui n'a pas d'encombrement : technique inspiratoire tant qu'il n'est pas sécrétant.</li>
        <li>Chez l'intubé, on parle d'<b>amélioration de la ventilation</b>, pas d'« aération ».</li>
        <li>Ne pas faire de « bulling » (CR 2026-27).</li>
        <li>La toux est la fin de toute séance ; un désencombrement qui ne ramène rien chez un patient hypertendu en orthopnée doit faire penser à l'OAP.</li></ul>` }
    ],
    qcm: [
      // princ
      q("p1", "princ", "À partir de quelle quantité de sputum la kiné de désencombrement est-elle recommandée ?", ["Plus de 30 mL par 24 h"], ["Plus de 5 mL par 24 h", "Plus de 100 mL par 24 h", "Plus de 300 mL par 24 h"], "rt_bcr", "Seuil commun à toutes les sources : > 30 mL/24 h, associé à une incapacité à expectorer seul."),
      q("p2", "princ", "Définition de l'encombrement bronchique :", ["Stase anormale du mucus liée à un déséquilibre entre sécrétion et clairance mucociliaire"], ["Présence de sang dans les expectorations", "Inflammation chronique de la paroi des bronches", "Collapsus des alvéoles par manque de surfactant"], "rt_kpr"),
      q("p3", "princ", "Quels sont les buts de la kiné de désencombrement cités en cours ? (plusieurs réponses)", ["Évacuer les sécrétions", "Éviter les atélectasies", "Éviter l'hyperinflation"], ["Augmenter la production de mucus", "Remplacer le traitement antibiotique"], "rt_scj"),
      q("p4", "princ", "Le niveau de preuve global de la kiné de désencombrement selon les supports est :", ["Faible"], ["Élevé (niveau A)", "Inexistant : technique abandonnée", "Équivalent à celui des antibiotiques"], "rt_kpr"),
      q("p5", "princ", "Les 3 paramètres de la kiné respiratoire (Kiné respi pratique) sont (plusieurs réponses) :", ["Obtenir un volume inspiratoire suffisant", "Moduler le flux expiratoire", "Accélérer la clairance mucociliaire"], ["Augmenter la FiO2", "Bloquer la glotte pendant l'expiration"], "rt_kpr"),
      q("p6", "princ", "Pourquoi la toux seule est-elle inefficace sur un encombrement distal ?", ["En aval du point d'égale pression, les voies aériennes sont comprimées"], ["Les cils sont absents des grosses bronches", "La toux n'augmente pas la pression pleurale", "Les sécrétions distales sont toujours liquides"], "rt_scj"),
      q("p7", "princ", "Quelle technique n'évite PAS la compression dynamique des voies aériennes ?", ["ACBT"], ["ELTGOL", "Drainage autogène", "Expiration lente glotte ouverte"], "rt_scj", "ELTGOL et DA réduisent la pression transthoracique expiratoire ; l'ACBT, avec ses débits élevés, ne l'évite pas."),
      q("p8", "princ", "Les deux façons de « bronchodilater » sans médicament citées au cours de réa sont (plusieurs réponses) :", ["Les lèvres pincées", "L'expiration lente glotte ouverte"], ["L'apnée glotte fermée", "La toux à bas volume répétée"], "rt_scj", "Lèvres pincées : recul du point d'égale pression ; expiration lente : baisse des résistances (Poiseuille)."),
      q("p9", "princ", "Pour mobiliser des sécrétions distales, on travaille :", ["À bas volume, dans le VRE vers le VR"], ["À haut volume, près de la CPT", "En apnée glotte fermée", "Uniquement à volume courant"], "rt_kpr"),
      q("p10", "princ", "Pour évacuer des sécrétions proximales, on travaille :", ["À haut volume (VRI), avec huffing ou toux"], ["À bas volume, sous la CRF", "En expiration très lente jusqu'au VR uniquement", "Sans expiration"], "rt_kpr"),
      q("p11", "princ", "Pourquoi l'écoulement devient-il turbulent quand le calibre bronchique diminue à débit égal ?", ["La vitesse augmente, donc le nombre de Reynolds augmente"], ["La viscosité du mucus augmente", "La pression pleurale devient négative", "Le débit diminue"], "rt_scj", "Débit = vitesse × section : section plus petite, vitesse plus grande, Reynolds plus grand, flux turbulent qui décolle mieux les sécrétions."),
      q("p12", "princ", "Pourquoi ramène-t-on les sécrétions vers les voies proximales ?", ["Les muqueuses y sont plus sensibles pour déclencher le réflexe de toux"], ["Pour que le patient les avale", "Parce que les cils y sont plus nombreux que partout ailleurs", "Pour éviter de devoir ausculter"], "rt_cr1211"),
      q("p13", "princ", "Dans quel ordre traite-t-on les voies aériennes pendant une séance ?", ["D'abord les voies aériennes supérieures, puis les inférieures"], ["D'abord les inférieures, puis les supérieures", "Uniquement les inférieures", "L'ordre n'a aucune importance"], "rt_bcr"),
      q("p14", "princ", "Quand faut-il ausculter le patient par rapport à la séance ?", ["Avant et après"], ["Seulement avant", "Seulement après", "Jamais : la SpO2 suffit"], "rt_bcr"),
      q("p15", "princ", "À l'auscultation, des sibilants avant la séance imposent :", ["Pas de KR de désencombrement d'abord : aérosol bronchodilatateur"], ["Une AFE rapide immédiate", "Un ELTGOL du côté des sibilants", "Une toux à bas volume répétée"], "rt_aus"),
      q("p16", "princ", "Des crépitants de haute fréquence évoquent plutôt un encombrement :", ["Distal"], ["Proximal", "Des voies aériennes supérieures", "Pleural"], "rt_casr", "Info du prof : haute fréquence = distal, basse fréquence = proximal."),
      q("p17", "princ", "Une auscultation montrant une hypoventilation localisée sans encombrement oriente vers :", ["Une technique inspiratoire (EDIC, spirométrie incitative)"], ["Une technique de désencombrement distal", "Un drainage postural de 30 min", "Une PEP oscillante"], "rt_casr", "Tant qu'il n'y a pas d'encombrement : technique inspiratoire ; si le patient devient sécrétant : désencombrement."),
      q("p18", "princ", "Chez quels patients faut-il être prudent avec les pressions manuelles sur le thorax ? (plusieurs réponses)", ["Ostéoporotiques", "Porteurs de pacemaker", "Patients sous corticoïdes au long cours"], ["Patients jeunes sportifs", "Patients sous bronchodilatateurs inhalés uniquement"], "rt_bcr"),
      q("p19", "princ", "De quels facteurs dépend l'efficacité des techniques de désencombrement ? (plusieurs réponses)", ["Quantité de sputum et localisation", "Collaboration et force de toux", "Coordination neurologique"], ["La couleur des yeux", "Le groupe sanguin"], "rt_scj"),
      q("p20", "princ", "Avant d'ausculter, pourquoi dégage-t-on les VAS ?", ["Les bruits des VAS peuvent masquer l'auscultation périphérique"], ["Pour augmenter la SpO2 de 10 %", "Parce que l'auscultation est impossible bouche fermée", "Pour mesurer le DEP"], "rt_bcr"),
      // preuve
      q("v1", "preuve", "Quelles techniques ont un niveau de preuve B selon Cabillic (2016) ? (plusieurs réponses)", ["ELTGOL", "Drainage autogène", "ACBT", "Drainage postural"], ["AFE"], "rt_kpr", "La fiche donne l'AFE en niveau C."),
      q("v2", "preuve", "Quel est le niveau de preuve de l'AFE dans la fiche « Kiné respi pratique » ?", ["C"], ["A", "B", "Non évalué"], "rt_kpr"),
      q("v3", "preuve", "En pédiatrie, la technique validée par consensus de la cellule respi (inter-Condorcet) est :", ["L'ELPr"], ["L'ELTGOL", "L'ACBT", "Le clapping"], "rt_scj"),
      q("v4", "preuve", "Quelle technique est présentée comme « la seule bien décrite » dans le cours de réa ?", ["Le drainage autogène"], ["La PEP oscillante", "L'EDIC", "L'AFE rapide"], "rt_scj"),
      q("v5", "preuve", "Comment Cabillic (2016) qualifie-t-il le drainage postural ?", ["Un adjuvant occasionnel"], ["La technique de référence", "Une technique dangereuse à proscrire chez l'adulte", "Une technique de niveau A"], "rt_kpr"),
      // eltgol
      q("e1", "eltgol", "Que signifie ELTGOL ?", ["Expiration lente totale glotte ouverte en décubitus latéral"], ["Expiration libre totale glotte obturée en latéral", "Exercice lent de toux glotte ouverte en latéral", "Expiration lente télé-inspiratoire glotte ouverte en ligne"], "rt_kpr"),
      q("e2", "eltgol", "L'ELTGOL commence à quel volume et va jusqu'où ?", ["De la CRF jusqu'au VR"], ["De la CPT jusqu'à la CRF", "Du VR jusqu'à la CPT", "Du Vt jusqu'au VRI"], "rt_tkr"),
      q("e3", "eltgol", "En ELTGOL, le poumon à désencombrer est placé :", ["En infra-latéral (côté de la table)"], ["En supra-latéral", "En procubitus", "Indifféremment"], "rt_tkr"),
      q("e4", "eltgol", "Pourquoi place-t-on le poumon encombré en infra-latéral en ELTGOL ? (plusieurs réponses)", ["Il est en déflation, donc le calibre bronchique diminue et la vitesse augmente", "Il est mieux ventilé en ventilation spontanée"], ["La gravité y fait couler les sécrétions vers la trachée", "Il est en hyperinflation, donc mieux ouvert"], "rt_tkr"),
      q("e5", "eltgol", "Indication principale de l'ELTGOL :", ["Encombrement bronchique distal chez un patient coopérant"], ["Atélectasie lobaire", "Encombrement des VAS du nourrisson", "Bronchospasme aigu"], "rt_kpr"),
      q("e6", "eltgol", "Rôle de l'embout buccal en ELTGOL :", ["Garantir l'ouverture de la glotte (béance glottique)"], ["Mesurer la SpO2", "Créer une PEP de 20 cmH2O", "Délivrer l'aérosol"], "rt_kpr"),
      q("e7", "eltgol", "Position du kiné en ELTGOL :", ["Derrière le patient"], ["Devant le patient", "Au pied du lit", "Assis à côté de la tête"], "rt_kpr"),
      q("e8", "eltgol", "En ELTGOL, que fait la main caudale (sous-ombilicale) à l'expiration ?", ["Elle remonte en supination vers le haut et le dedans pour refouler les viscères et le diaphragme"], ["Elle tire l'abdomen vers le bas", "Elle tapote l'abdomen", "Elle reste immobile sans pression"], "rt_tkr"),
      q("e9", "eltgol", "En ELTGOL, où est placée la main crâniale ?", ["Sur le gril costal sous l'aisselle, pouce en postérieur, doigts vers l'avant"], ["Sur les côtes flottantes", "Sur la nuque", "Sur le sternum, doigts vers le menton"], "rt_tkr", "Kiné respi pratique : pas sur les côtes flottantes ; poussée vers la crête iliaque / la main opposée."),
      q("e10", "eltgol", "Pourquoi fléchit-on les genoux du patient en ELTGOL ?", ["Pour la stabilité et la détente de la sangle abdominale"], ["Pour favoriser le retour veineux uniquement", "Pour mettre le poumon en hyperinflation", "Pour éviter la toux"], "rt_tkr"),
      q("e11", "eltgol", "Combien de manœuvres d'ELTGOL selon les notes de cours 2023-24 ?", ["5 à 10 fois, guidées par l'auscultation"], ["1 seule fois", "50 fois", "Pendant 30 minutes sans pause"], "rt_l2103"),
      q("e12", "eltgol", "Comment évacue-t-on les sécrétions une fois rassemblées dans les gros troncs en ELTGOL ?", ["Par une toux classique"], ["Par une nouvelle ELTGOL de l'autre côté", "Par un drainage postural de 15 min", "On ne les évacue pas"], "rt_tkr"),
      q("e13", "eltgol", "Contre-indications de l'ELTGOL (plusieurs réponses) :", ["Dyspnée", "Décompensation cardio-respiratoire", "VEMS < 600 mL", "Douleur post-op ou drain thoracique"], ["Encombrement distal"], "rt_tkr"),
      q("e14", "eltgol", "Selon la fiche des profs, l'ELTGOL est contre-indiquée chez l'enfant de moins de :", ["12 ans"], ["2 ans", "18 ans", "Aucune limite d'âge"], "rt_tkr", "Les notes de cours 2023-24 disent dès 8 ans ou moins si collaborant, le cours pédiatrique 7-8 ans : voir remarque."),
      q("e15", "eltgol", "Pourquoi l'ELTGOL est-elle contre-indiquée en décompensation cardiaque selon les notes de cours 2023-24 ?", ["Parce qu'elle se fait en décubitus latéral, mal toléré"], ["Parce qu'elle augmente la FiO2", "Parce qu'elle provoque un pneumothorax", "Parce qu'elle nécessite un aérosol de Lasix"], "rt_l2103"),
      q("e16", "eltgol", "Vrai ou faux : installer un patient en DL sans rien faire équivaut à faire un ELTGOL.", ["Faux : l'ELTGOL est une expiration lente totale guidée, pas une simple posture"], ["Vrai : la posture suffit", "Vrai, à condition de rester 15 min", "Vrai uniquement chez l'intubé"], "rt_kpr", "Affirmation présente dans certains CR, mais elle confond la position et la technique."),
      q("e17", "eltgol", "BPCO conscient encombré à la bronche souche gauche : position pour l'ELTGOL ?", ["Décubitus latéral gauche"], ["Décubitus latéral droit", "Décubitus ventral", "Trendelenburg"], "rt_cr2404"),
      q("e18", "eltgol", "En ELTGOL en DL gauche, le BPCO garde une bonne clinique mais passe de 88 à 85 % de SpO2. Que faire ?", ["Rester en DL gauche et augmenter l'O2 pour revenir à 88 %"], ["Le retourner tout de suite en DL droit", "Arrêter définitivement toute kiné", "Couper l'O2"], "rt_cr2404"),
      q("e19", "eltgol", "Si le DL gauche est mal toléré cliniquement chez ce BPCO, que conseille le cours ?", ["Revenir en position assise, sans tester tout de suite l'autre côté"], ["Tester immédiatement le DL droit", "Passer en Trendelenburg", "Augmenter la FiO2 à 100 % et continuer"], "rt_cr2404"),
      q("e20", "eltgol", "Différence entre ELTGOL et EDIC (plusieurs réponses) :", ["ELTGOL : poumon infra-latéral en déflation, technique expiratoire", "EDIC : poumon supra-latéral en hyperinflation, technique inspiratoire avec pause"], ["Les deux mettent le poumon atteint en infra-latéral", "L'EDIC se fait glotte fermée"], "rt_l2103"),
      // da
      q("d1", "da", "Le drainage autogène fait ventiler le patient :", ["Dans l'intégralité de sa capacité vitale, du VRE au VRI"], ["Uniquement dans son volume courant", "Uniquement au-dessus de la CRF", "Glotte fermée en apnée"], "rt_tkr"),
      q("d2", "da", "Quel est l'ordre des phases du drainage autogène ?", ["Décollement à bas volume, puis rassemblement à moyen volume, puis évacuation à haut volume"], ["Évacuation, puis décollement, puis rassemblement", "Rassemblement, puis évacuation, puis décollement", "Haut volume puis bas volume uniquement"], "rt_tkr"),
      q("d3", "da", "Phase 1 du drainage autogène (décollement) se fait :", ["À bas volume, dans le VRE"], ["À haut volume, dans le VRI", "À volume courant", "En apnée télé-inspiratoire de 30 s"], "rt_tkr"),
      q("d4", "da", "En phase 3 du DA, comment expire-t-on ?", ["En soupir, glotte ouverte, sans forcer"], ["Le plus fort possible, glotte fermée", "Contre une résistance de 20 cmH2O", "Par le nez"], "rt_tkr", "Expiration dosée en soupir : débit suffisant sans collapsus."),
      q("d5", "da", "Pourquoi une pause télé-inspiratoire dans le DA ?", ["Pour éviter l'asynchronisme et remplir uniformément les territoires"], ["Pour augmenter la PaCO2", "Pour déclencher le bronchospasme", "Pour fermer la glotte"], "rt_tkr"),
      q("d6", "da", "Durée de la pause télé-inspiratoire du DA selon le cours de réa :", ["2 à 3 secondes"], ["10 secondes", "30 secondes", "Aucune pause"], "rt_scj", "Notes de cours 2023-24 : 3-4 s."),
      q("d7", "da", "À partir de quel âge le DA est-il possible selon la fiche des profs ?", ["5-6 ans"], ["6 mois", "12 ans", "18 ans"], "rt_tkr"),
      q("d8", "da", "Contre-indications du drainage autogène (plusieurs réponses) :", ["Dyspnée", "Manque de coopération"], ["Mucoviscidose", "Encombrement bronchiolaire"], "rt_tkr"),
      q("d9", "da", "Indications du DA (plusieurs réponses) :", ["Mucoviscidose", "Affection obstructive", "Patient bronchospastique"], ["Patient comateux non coopérant", "Nourrisson de 3 mois"], "rt_tkr"),
      q("d10", "da", "Rôle des mains du kiné et du patient pendant le DA :", ["Feed-back uniquement, selon le volume travaillé"], ["Compression forte du thorax", "Clapping", "Fermeture de la bouche"], "rt_tkr"),
      q("d11", "da", "Comment le kiné repère-t-il le bon volume pendant le DA ?", ["Craquements entendus (feed-back auditif) et vibrations sous les mains (feed-back tactile)"], ["Avec la SpO2 uniquement", "Avec un manomètre de PEP", "Avec le score de Glasgow"], "rt_kpr"),
      q("d12", "da", "Pourquoi le DA est-il préféré aux postures en déclive chez le muco ? (plusieurs réponses)", ["Il minimise les effets du RGO", "Il donne une grande autonomie", "Il minimise les épisodes de toux"], ["Il est plus rapide qu'une toux", "Il ne demande aucune coopération"], "rt_muco"),
      q("d13", "da", "Drainage autogène assisté chez l'enfant muco : pourquoi ne pas remonter d'un coup ?", ["Les sécrétions sont trop collantes pour remonter"], ["Cela provoque un pneumothorax", "L'enfant n'a pas de VRI", "Cela fait chuter la FC"], "rt_ped"),
      q("d14", "da", "Qu'est-ce que le « bouncing » ?", ["Des mouvements de haut en bas sur un ballon pendant le DA assisté de l'enfant"], ["Une toux en saccade", "Une AFE rapide de l'adulte", "Un rebond de la PEP oscillante"], "rt_muco"),
      q("d15", "da", "Position classique du DA :", ["Assis sur une chaise avec dossier ou semi-assis à 30-40°"], ["Trendelenburg", "Décubitus ventral strict", "Debout bras en l'air"], "rt_tkr"),
      q("d16", "da", "En DA, l'inspiration se fait :", ["Par le nez, lentement"], ["Par la bouche, très vite", "Glotte fermée", "Contre résistance"], "rt_tkr"),
      q("d17", "da", "Quel est un objectif majeur du kiné avec le DA ?", ["Apprendre la technique au patient pour qu'il la fasse seul"], ["Faire la technique à la place du patient à vie", "Remplacer les aérosols", "Augmenter la toux"], "rt_tkr"),
      // acbt
      q("a1", "acbt", "Que contient l'ACBT ? (plusieurs réponses)", ["Contrôle ventilatoire", "Expansions thoraciques", "Expirations forcées (huffing)"], ["Clapping", "Drainage postural obligatoire"], "rt_kpr"),
      q("a2", "acbt", "Position du patient en ACBT :", ["Assis ou semi-allongé, dossier 30-40°, coussin sous les genoux"], ["Décubitus latéral strict", "Décubitus ventral", "Debout en marchant"], "rt_tkr"),
      q("a3", "acbt", "Indications de l'ACBT (plusieurs réponses) :", ["Encombrement des gros troncs ou troncs moyens", "Mucoviscidose", "Bronchectasies"], ["Emphysème avec encombrement distal", "Crise d'asthme"], "rt_tkr"),
      q("a4", "acbt", "Contre-indications de l'ACBT (plusieurs réponses) :", ["Emphysème", "Asthme", "Myasthénie", "Manque de coopération"], ["Bronchectasies"], "rt_tkr"),
      q("a5", "acbt", "Pourquoi l'ACBT est-elle contre-indiquée dans l'emphysème ?", ["Les hauts débits expiratoires risquent un collapsus des voies aériennes"], ["Elle augmente la FiO2", "Elle nécessite un décubitus latéral", "Elle provoque un RGO"], "rt_l2103"),
      q("a6", "acbt", "Étape 1 de l'ACBT :", ["Ventilation abdomino-diaphragmatique de repos (contrôle ventilatoire)"], ["Huffing", "Toux à haut volume", "Apnée de 10 s"], "rt_tkr"),
      q("a7", "acbt", "Pendant les expansions thoraciques de l'ACBT, l'apnée télé-inspiratoire dure :", ["3 à 5 secondes selon le patient"], ["30 secondes", "1 minute", "Aucune apnée"], "rt_tkr"),
      q("a8", "acbt", "Où sont les mains pendant les expansions thoraciques de l'ACBT ?", ["Mains du patient sur ses côtes inférieures, mains du kiné par-dessus"], ["Mains du kiné sur la nuque", "Mains du patient sur la tête", "Aucun contact"], "rt_tkr"),
      q("a9", "acbt", "Le huffing (FET) est :", ["Une expiration forcée bouche et glotte ouvertes"], ["Une inspiration forcée glotte fermée", "Une toux à glotte fermée", "Une apnée prolongée"], "rt_kpr"),
      q("a10", "acbt", "Quand le huffing est-il utile après la phase 2 ?", ["Seulement si les sécrétions sont proximales"], ["Toujours, même sans sécrétions", "Seulement si les sécrétions sont distales", "Jamais"], "rt_kpr"),
      q("a11", "acbt", "Si l'ACBT ne ramène rien :", ["On retourne aux étapes 1 et 2 (refaire 2-3 fois)"], ["On passe immédiatement à l'aspiration", "On arrête la kiné", "On fait un huffing en continu"], "rt_l2103"),
      q("a12", "acbt", "Nombre de cycles de contrôle ventilatoire au début de l'ACBT :", ["3 à 5 cycles"], ["50 cycles", "1 seul cycle", "20 minutes"], "rt_kpr"),
      q("a13", "acbt", "Combien de huffs répète-t-on en général (cours de réa) ?", ["2 à 3"], ["20", "50", "Aucun"], "rt_scj"),
      q("a14", "acbt", "Selon le CR du 15/10/2026, pour l'encombrement du BPCO GOLD 4 hospitalisé, on propose :", ["ACBT et lèvres pincées"], ["Bulling", "Clapping", "Drainage postural en Trendelenburg"], "rt_cr1510"),
      // afe
      q("f1", "afe", "But de l'AFE :", ["Faire migrer les sécrétions distales vers le proximal"], ["Ouvrir une atélectasie par l'inspiration", "Bronchodilater par un médicament", "Diminuer la FR"], "rt_tkr"),
      q("f2", "afe", "Position des mains du kiné pour l'AFE :", ["Une main thoracique à plat sous la fourchette sternale, une main sous-ombilicale en cuillère"], ["Les deux mains sur le dos", "Une main sur la nuque et une sur le genou", "Les deux mains sur les côtes flottantes"], "rt_tkr"),
      q("f3", "afe", "Que fait la main abdominale pendant l'AFE ?", ["Une supination avec l'avant-bras pour refouler le diaphragme"], ["Une traction vers les pieds", "Des percussions", "Rien"], "rt_tkr"),
      q("f4", "afe", "Avant une AFE, le patient doit :", ["Inspirer lentement et profondément par le nez jusqu'au VRI"], ["Expirer au maximum glotte fermée", "Faire une apnée de 30 s", "Tousser 3 fois"], "rt_kpr"),
      q("f5", "afe", "L'AFE lente cible :", ["Les sécrétions distales (expirer jusqu'au VR)"], ["Les sécrétions proximales", "Les VAS", "L'œdème alvéolaire"], "rt_kpr"),
      q("f6", "afe", "L'AFE rapide (huffing) cible :", ["Les sécrétions proximales"], ["Les sécrétions distales", "Les atélectasies", "Le bronchospasme"], "rt_kpr"),
      q("f7", "afe", "Post-op sternotomie : quelle AFE privilégier ?", ["AFE lentes (les rapides sont douloureuses)"], ["AFE rapides uniquement", "Aucune AFE n'est possible", "AFE en décubitus latéral"], "rt_cr2111"),
      q("f8", "afe", "Pourquoi l'AFE est-elle « pas ouf » chez le patient intubé ?", ["Elle peut créer une surpression et interférer avec le respirateur"], ["Elle fait baisser la FiO2", "Elle est interdite par la loi", "Elle provoque toujours un pneumothorax"], "rt_cr2111"),
      q("f9", "afe", "Chez l'intubé, quand récolte-t-on souvent le plus de sécrétions ?", ["Le matin pendant la toilette (toux aux changements de position)"], ["La nuit pendant le sommeil profond", "Uniquement après le repas", "Jamais"], "rt_cr2111"),
      q("f10", "afe", "Patient collaborant sous masque à réservoir qui doit évacuer après des AFE : que fait-on au moment d'évacuer ?", ["On retire le masque et on met des lunettes pour limiter la chute de SpO2"], ["On augmente le masque à 30 L/min", "On le laisse cracher dans le masque", "On l'intube"], "rt_l1804"),
      q("f11", "afe", "Dosage de l'AFE :", ["Selon le patient et ce qu'on entend à l'auscultation"], ["Toujours 100 répétitions", "Toujours 1 seule", "Pendant 45 min"], "rt_tkr"),
      q("f12", "afe", "Position du patient pour l'AFE :", ["Semi-assis, coussin sous la nuque et sous les genoux"], ["Décubitus ventral", "Trendelenburg", "Debout sans appui"], "rt_tkr"),
      q("f13", "afe", "Post-chirurgie cardiaque (Lamotte), à J0-J1 la kiné respiratoire comprend (plusieurs réponses) :", ["Toux assistée", "AFE", "Expectoration en demi-assis"], ["Drainage postural tête en bas", "Clapping"], "rt_lam"),
      // inspi
      q("i1", "inspi", "Que signifie EDIC ?", ["Exercices à débit inspiratoire contrôlé"], ["Expiration dirigée inspiratoire contrôlée", "Exercice de drainage inspiratoire continu", "Expiration douce initiée à la CRF"], "rt_tkr"),
      q("i2", "inspi", "En EDIC, le poumon à traiter est placé :", ["En supra-latéral"], ["En infra-latéral", "En procubitus", "Indifféremment"], "rt_tkr"),
      q("i3", "inspi", "Pourquoi le poumon supra-latéral en EDIC ?", ["La pesanteur l'étire (hyperinflation), ce qui distend les alvéoles de la zone ciblée"], ["Il est en déflation", "Il est mieux perfusé", "Il est comprimé par le médiastin"], "rt_tkr"),
      q("i4", "inspi", "Indications de l'EDIC (plusieurs réponses) :", ["Atélectasies post-op", "Pneumopathies", "Désencombrement local des petites voies"], ["Pneumothorax non drainé avec patient en détresse", "Femme enceinte en fin de grossesse"], "rt_tkr"),
      q("i5", "inspi", "En EDIC, l'inspiration est :", ["Lente et maximale par le nez jusqu'à la CPT, suivie d'une pause"], ["Rapide par la bouche", "Courte à volume courant", "Contre une valve fermée"], "rt_kpr"),
      q("i6", "inspi", "Rôle de la pause télé-inspiratoire en EDIC :", ["Ventilation collatérale et homogénéisation"], ["Augmenter la PaCO2", "Provoquer la toux", "Fermer les pores de Kohn"], "rt_kpr"),
      q("i7", "inspi", "EDIC voie antérieure : où se place le kiné ?", ["Derrière le patient"], ["Devant le patient", "Au pied du lit", "Il ne touche pas le patient"], "rt_tkr"),
      q("i8", "inspi", "EDIC voie antérieure : que fait le patient à l'inspiration ?", ["Il ouvre le coude (mains à la nuque)"], ["Il ferme le coude", "Il garde les bras le long du corps", "Il tourne le tronc vers la table"], "rt_tkr"),
      q("i9", "inspi", "EDIC voie postérieure : caractéristiques (plusieurs réponses) :", ["Le patient a le tronc tourné vers la table", "Le kiné est devant le patient", "Le patient ne bouge pas les coudes"], ["Le kiné est derrière le patient"], "rt_kpr"),
      q("i10", "inspi", "Qui ne peut pas faire d'EDIC selon la fiche ?", ["La femme enceinte (DL non accepté) ou le patient non collaborant"], ["Le patient post-op", "Le patient avec atélectasie", "Le patient avec pneumopathie"], "rt_tkr"),
      q("i11", "inspi", "À partir de quel âge l'EDIC est-elle possible (cours pédiatrique) ?", ["3-4 ans"], ["6 mois", "12 ans", "18 ans"], "rt_ped"),
      q("i12", "inspi", "La spirométrie incitative repose sur :", ["De grands volumes inspiratoires lents avec feed-back visuel"], ["Des expirations rapides contre résistance", "Une toux répétée", "Un drainage postural"], "rt_kpr"),
      q("i13", "inspi", "Dosage de la spirométrie incitative en post-op (Spécificité post-op) :", ["5 à 10 répétitions à 80 % de la CPT, plusieurs fois par jour"], ["1 répétition par semaine", "100 répétitions d'affilée", "Seulement avant l'opération"], "rt_post"),
      q("i14", "inspi", "Consigne importante avec le spiromètre incitatif :", ["Ne jamais expirer dans le système (bactéries)"], ["Toujours expirer dans le système", "Inspirer le plus vite possible", "Le remplir d'eau"], "rt_kpr"),
      q("i15", "inspi", "Pneumothorax drainé : quelle technique choisir selon le CR du 01/10/2026 ?", ["Spirométrie incitative (inspiration pour regonfler le poumon)"], ["Bulling (expiration dans une bouteille)", "Huffing répété", "Aucune technique"], "rt_cr0110", "On cherche à recoller la plèvre viscérale à la plèvre pariétale : expansion pulmonaire par l'inspiration."),
      q("i16", "inspi", "Post-chirurgie cardiaque, objectif de spirométrie incitative en fin de séjour (Lamotte) :", ["70 à 80 % des valeurs pré-op"], ["10 % des valeurs pré-op", "150 % des valeurs pré-op", "Aucun objectif chiffré"], "rt_lam"),
      q("i17", "inspi", "Post-chirurgie cardiaque, objectif de spirométrie à J2 (Lamotte) :", ["± 30 % des valeurs pré-op"], ["100 % des valeurs pré-op", "70-80 %", "5 %"], "rt_lam"),
      q("i18", "inspi", "Pourquoi tester le spiromètre en pré-op (chirurgie programmée) ?", ["Apprendre le dispositif et avoir une valeur de départ"], ["Pour diagnostiquer l'asthme", "Pour remplacer l'EFR", "Pour mesurer la SpO2"], "rt_cr2111"),
      q("i19", "inspi", "Quelle limite de la SI cite la fiche « Kiné respi pratique » (Guimarães 2009) ?", ["Peu efficace sur la récupération post-op car le temps d'exercice est trop faible ; la récupération passe surtout par l'analgésie"], ["Elle provoque des pneumothorax", "Elle est contre-indiquée chez le fumeur", "Elle fait chuter la SpO2"], "rt_kpr"),
      q("i20", "inspi", "Atélectasie qui s'aggrave de jour en jour : stratégie kiné du cours du 05/12/2024 (plusieurs réponses) :", ["Mettre au fauteuil", "Exercice physique pour recruter des territoires", "Spiromètre incitatif"], ["Bulling", "Drainage postural tête en bas"], "rt_cr0512"),
      q("i21", "inspi", "Nombre de répétitions de SI proposé par « Kiné respi pratique » :", ["10 à 20, en surveillant la fatigabilité"], ["200", "1", "Illimité sans pause"], "rt_kpr"),
      // toux
      q("t1", "toux", "« Toux = séquence finale de toute séance de désencombrement » : vrai ou faux ?", ["Vrai"], ["Faux : la toux est interdite en séance", "Faux : elle se fait en début de séance uniquement", "Faux : seulement chez le nourrisson"], "rt_kpr"),
      q("t2", "toux", "La toux dirigée à haut volume est initiée :", ["À la CPT"], ["Sous la CRF", "Au VR", "Au volume courant"], "rt_bcr"),
      q("t3", "toux", "La toux dirigée à bas volume est initiée :", ["En dessous de la CRF, pour une action plus périphérique"], ["À la CPT", "Au VRI", "Après une apnée de 30 s"], "rt_kpr"),
      q("t4", "toux", "Phases de la toux (plusieurs réponses) :", ["Inspiration profonde", "Fermeture de la glotte", "Contraction des expirateurs puis ouverture de la glotte"], ["Ouverture de la glotte pendant toute la contraction", "Expiration lente prolongée"], "rt_bcr"),
      q("t5", "toux", "Comment provoque-t-on la toux chez le nourrisson ?", ["Brève pression sur la trachée juste au-dessus de la fourchette sternale"], ["Pression forte sur l'abdomen", "Clapping dorsal", "En lui demandant de tousser"], "rt_cr1911"),
      q("t6", "toux", "Jusqu'à quel âge environ un enfant ne sait pas tousser sur demande ?", ["± 2 ans"], ["6 mois", "10 ans", "15 ans"], "rt_cr1911"),
      q("t7", "toux", "Contre-indication de la toux provoquée chez le bébé :", ["Atrésie de l'œsophage (spasme)"], ["Bronchiolite modérée", "Sécrétions grasses", "Âge de 6 mois"], "rt_bronch"),
      q("t8", "toux", "Une valeur de pic de débit à la toux supérieure à quelle valeur signerait une toux efficace (cours de M. Crombin) ?", ["160 L/min"], ["16 L/min", "60 L/min", "600 L/min"], "rt_crombin"),
      q("t9", "toux", "Aide à la toux simple citée au CR du 15/10/2026 :", ["Un coussin sur le ventre que le patient serre très fort puis il tousse"], ["Une PEP de 40 cmH2O", "Un clapping thoracique", "Une apnée glotte fermée de 1 min"], "rt_cr1510"),
      q("t10", "toux", "Post-op : éducation à la toux (plusieurs réponses) :", ["Maintenir la plaie avec les mains", "Contention élastique possible en surveillant l'hypoventilation"], ["Tousser le plus fort possible sans protéger la cicatrice", "Interdire la toux pendant 15 jours"], "rt_post"),
      q("t11", "toux", "Comment faire tousser sans sérum selon le cours de réa ?", ["Par des hyperventilations"], ["En fermant la bouche", "En couchant le patient en Trendelenburg", "C'est impossible"], "rt_scj"),
      q("t12", "toux", "Consigne simple pour créer un flux turbulent et expectorer (notes 2023-24, cas 2) :", ["Faire de la buée sur une vitre ou souffler vite et fort sur une feuille"], ["Retenir sa respiration", "Respirer très lentement par le nez", "Chanter"], "rt_prem"),
      q("t13", "toux", "Toux trop faible, patient peu collaborant : quel aérosol stimule la toux ?", ["NaCl 20 % (hypertonique, irritant)"], ["NaCl 0,9 %", "Pulmicort", "Lasix"], "rt_prem"),
      q("t14", "toux", "Toux contrôlée pendant le bilan : à quoi sert-elle ? (plusieurs réponses)", ["Confirmer l'encombrement", "Vérifier l'efficacité de la toux"], ["Mesurer la PaCO2", "Diagnostiquer une embolie"], "rt_casr"),
      q("t15", "toux", "Chez le bébé en couché facial, pourquoi relever la tête renforce-t-il la toux ?", ["Allongement de la trachée, stimulation des tussirécepteurs et réduction du calibre"], ["Augmentation de la FiO2", "Ouverture de l'œsophage", "Diminution de la FC"], "rt_bronch"),
      q("t16", "toux", "Quel appareil est cité au cours du 24/09/2026 pour lever une atélectasie ?", ["CoughAssist"], ["Flutter", "Venturi", "Voldyne uniquement"], "rt_cr2409"),
      q("t17", "toux", "Un patient trachéotomisé peut-il tousser ?", ["Oui"], ["Non, jamais", "Seulement s'il est curarisé", "Seulement s'il est extubé"], "rt_bcr"),
      // dp
      q("x1", "dp", "Principe du drainage postural :", ["Utiliser la pesanteur pour faire couler les sécrétions des bronches segmentaires vers la trachée"], ["Utiliser une pression positive expiratoire", "Utiliser des percussions à 12 Hz", "Faire tousser glotte fermée"], "rt_tkr"),
      q("x2", "dp", "Durée minimale d'une posture de drainage :", ["10-15 min (au moins 15 min selon Kiné respi pratique)"], ["30 secondes", "2 heures", "24 heures"], "rt_kpr"),
      q("x3", "dp", "Indications du drainage postural (plusieurs réponses) :", ["Volume important de sécrétions", "Sécrétions de faible viscosité", "Bronchectasies et abcès pulmonaire"], ["Sécrétions très visqueuses de l'asthme", "Patient non hypersécrétant"], "rt_tkr"),
      q("x4", "dp", "Effets secondaires du drainage postural (plusieurs réponses) :", ["RGO chez le bébé muco", "Hypoxie chez le muco", "Arythmies", "Augmentation de la pression intracrânienne"], ["Hypertension pulmonaire guérie"], "rt_tkr"),
      q("x5", "dp", "Le drainage postural est-il utilisé seul ?", ["Rarement : il est souvent associé à d'autres manœuvres"], ["Toujours seul", "Jamais, il est interdit chez l'adulte", "Uniquement chez l'intubé"], "rt_tkr"),
      q("x6", "dp", "Selon la HAS 2019 citée en cours, quelles techniques sont contre-indiquées chez le nourrisson ? (plusieurs réponses)", ["Clapping", "Vibrations", "Drainage postural"], ["ELPr", "Désobstruction rhinopharyngée"], "rt_cr1911"),
      q("x7", "dp", "Les vibrations douces manuelles chez l'adulte BPCO servent surtout à :", ["Diminuer la dyspnée en stimulant les fuseaux neuromusculaires intercostaux"], ["Évacuer les sécrétions distales", "Lever une atélectasie", "Mesurer la compliance"], "rt_fbpco"),
      q("x8", "dp", "Limite du soulagement de la dyspnée par vibrations :", ["De courte durée : le cerveau s'habitue et l'air trapping persiste"], ["Elles aggravent toujours la dyspnée", "Elles nécessitent une intubation", "Elles durent 24 h"], "rt_fbpco"),
      q("x9", "dp", "Le drainage postural est-il efficace sur les sécrétions visqueuses (asthme, muco) ?", ["Non"], ["Oui, c'est sa meilleure indication", "Oui, mais seulement la nuit", "Oui, s'il dure 5 min"], "rt_kpr"),
      // instr
      q("n1", "instr", "Pression habituelle d'une PEP continue (Thera PEP, PEP mask) :", ["10 à 20 cmH2O"], ["1 à 2 cmH2O", "50 à 60 cmH2O", "100 cmH2O"], "rt_kpr"),
      q("n2", "instr", "Effets de la PEP (plusieurs réponses) :", ["Diminue la compression bronchique", "Favorise la ventilation collatérale par recul du point d'égale pression", "Diminue la viscosité des sécrétions"], ["Augmente le collapsus bronchique", "Remplace l'oxygénothérapie"], "rt_kpr"),
      q("n3", "instr", "Exemples de PEP oscillante (plusieurs réponses) :", ["Flutter", "Acapella"], ["Voldyne", "Venturi"], "rt_kpr"),
      q("n4", "instr", "Consigne avec un Flutter (plusieurs réponses) :", ["Expirer calmement et profondément au moins 3 s", "Ne pas gonfler les joues", "Répéter 15-20 fois puis FET et toux"], ["Inspirer dans le Flutter", "Expirer glotte fermée"], "rt_kpr"),
      q("n5", "instr", "Effet principal attribué à la PEP oscillante chez le muco :", ["Diminution de la viscosité des sécrétions"], ["Bronchoconstriction", "Augmentation de la FC", "Lever un pneumothorax"], "rt_muco"),
      q("n6", "instr", "Que disent les CR 2026-27 du « bulling » (souffler dans une bouteille d'eau) ?", ["Il ne se fait plus, car on risque d'infecter le patient (eau stagnante)"], ["C'est la technique de référence du BPCO", "Il remplace la spirométrie incitative dans le pneumothorax", "Il faut l'utiliser à 60 cmH2O"], "rt_cr1510"),
      q("n7", "instr", "Contre-indication de la percussion intrapulmonaire (IPV) :", ["Pneumothorax non drainé"], ["Mucoviscidose", "Encombrement", "BPCO stable"], "rt_kpr"),
      q("n8", "instr", "Contre-indication de la veste à compressions extrathoraciques :", ["Fragilité osseuse"], ["Mucoviscidose", "Patient autonome", "Hypersécrétion"], "rt_kpr"),
      q("n9", "instr", "Fréquence des petits volumes d'air délivrés par l'IPV :", ["6 à 12 Hz"], ["0,1 Hz", "100 Hz", "1000 Hz"], "rt_kpr"),
      q("n10", "instr", "Niveau de preuve des techniques instrumentales (PEP, PEP oscillante) :", ["Faible"], ["Élevé", "Niveau A", "Supérieur à l'ELTGOL"], "rt_kpr"),
      q("n11", "instr", "Si on utilise malgré tout une bouteille, précautions d'hygiène (plusieurs réponses) :", ["Changer l'eau régulièrement", "Ne pas utiliser l'eau du robinet"], ["Garder la même eau toute la semaine", "Ajouter du sucre"], "rt_kpr"),
      // pedia
      q("b1", "pedia", "Position du nourrisson pendant l'ELPr :", ["Sur le dos en proclive 30°"], ["En Trendelenburg", "En décubitus ventral", "Assis sans appui"], "rt_tkr"),
      q("b2", "pedia", "Pendant l'ELPr, la main abdominale :", ["Sert de contre-appui, sans pression"], ["Comprime fortement l'abdomen", "Tapote le ventre", "Ferme la bouche"], "rt_tkr"),
      q("b3", "pedia", "Pendant l'ELPr, la main thoracique :", ["Accompagne et prolonge l'expiration vers le bas et la colonne"], ["Ne bouge pas", "Tire le thorax vers le haut", "Fait des vibrations"], "rt_tkr"),
      q("b4", "pedia", "Combien de cycles accompagne-t-on avant de relâcher en ELPr ?", ["3 à 5 cycles"], ["1 cycle", "20 cycles", "Pendant 10 min sans relâcher"], "rt_bronch"),
      q("b5", "pedia", "Que se passe-t-il quand on relâche après plusieurs cycles d'ELPr ?", ["Une inspiration réactionnelle fait monter l'enfant dans le VRI"], ["L'enfant fait une apnée de 30 s", "La FC chute toujours", "L'enfant tousse forcément"], "rt_tkr"),
      q("b6", "pedia", "Pourquoi le proclive 30° chez le bébé ? (plusieurs réponses)", ["Meilleure déflation", "Limiter le RGO", "Diminuer l'œdème des VAS"], ["Augmenter la pression intracrânienne", "Faciliter le drainage postural"], "rt_bronch"),
      q("b7", "pedia", "La désobstruction rhinopharyngée rétrograde consiste à :", ["Fermer la bouche à la fin de l'expiration pour que l'inspiration nasale aspire les sécrétions vers le pharynx"], ["Aspirer la trachée avec une sonde", "Faire tousser le bébé tête en bas", "Pincer le nez pendant 30 s"], "rt_cr1911"),
      q("b8", "pedia", "Pour le mouchage du bébé, le sérum physiologique est (plusieurs réponses) :", ["Réchauffé entre les mains", "Instillé dans la narine supra-latérale, enfant sur le côté"], ["Pulvérisé fort en spray (moins agressif)", "Glacé"], "rt_bronch"),
      q("b9", "pedia", "Pour le mouchage, il vaut mieux :", ["De plus grands volumes de sérum plutôt que de grandes pressions"], ["De grandes pressions avec peu de liquide", "Pas de sérum du tout", "De l'eau du robinet"], "rt_bronch"),
      q("b10", "pedia", "Quand faire le lavage de nez chez le bébé ?", ["Avant le repas et le coucher"], ["Uniquement après le repas", "Une fois par semaine", "Jamais pendant la bronchiolite"], "rt_cr1911"),
      q("b11", "pedia", "Pourquoi pas de désencombrement en phase spastique (sibilances) chez le nourrisson ?", ["Les bronchioles sont inflammées et rétrécies : on stabilise d'abord"], ["Parce que l'enfant dort", "Parce que les sécrétions sont trop liquides", "Parce que la SpO2 est trop haute"], "rt_cr1911"),
      q("b12", "pedia", "Ordre de séance du nourrisson proposé par la synthèse « bronchiolite résumé » :", ["Ausculter, aérosol, ELPr, réausculter"], ["ELPr, aérosol, ausculter, mouchage", "Aérosol, clapping, toux, aérosol", "Toux, ELPr, aérosol, rien"], "rt_bres"),
      q("b13", "pedia", "Pourquoi les pressions thoraciques sont-elles délicates chez l'enfant ?", ["La compliance de la cage thoracique est supérieure à celle des poumons : la pression est transmise au poumon et peut créer un collapsus"], ["Les côtes sont plus solides que chez l'adulte", "Le diaphragme est vertical", "L'enfant n'a pas de plèvre"], "rt_ped"),
      q("b14", "pedia", "Selon la HAS 2019 citée en cours, pour un 1er épisode de bronchiolite chez un nourrisson de moins de 12 mois :", ["La kiné de désencombrement bronchique n'est pas recommandée"], ["La kiné de désencombrement est obligatoire", "Le clapping est recommandé", "Le drainage postural est recommandé"], "rt_cr1911"),
      q("b15", "pedia", "Que garde le kiné comme rôle dans ce cas (HAS) ? (plusieurs réponses)", ["Surveillance et évaluation de la gravité", "Désobstruction nasale", "Éducation des parents"], ["Clapping quotidien", "Vibrations thoraciques"], "rt_cr1911"),
      q("b16", "pedia", "Pneumonie de l'enfant non collaborant : technique de KR proposée ?", ["ELPr"], ["ELTGOL", "ACBT", "Drainage autogène"], "rt_ped"),
      q("b17", "pedia", "Durée conseillée des séances chez le nourrisson :", ["Courtes (< 10 min)"], ["Plus de 45 min", "2 heures", "Aucune limite"], "rt_bronch"),
      q("b18", "pedia", "Risque de fracture de côte après KR du nourrisson :", ["1/1000"], ["1/2", "1/10", "Aucun risque"], "rt_bronch"),
      q("b19", "pedia", "Qu'est-ce que la glossopulsion ?", ["Une manœuvre qui empêche l'enfant d'avaler ses sécrétions"], ["Une aspiration trachéale", "Un massage de la langue pour la douleur", "Une toux provoquée par la trachée"], "rt_l0404"),
      // asp
      q("s1", "asp", "Aspiration endotrachéale : quand aspire-t-on ?", ["En remontant la sonde, jamais en descendant"], ["En descendant la sonde", "En descendant puis en remontant", "En laissant la sonde 2 minutes au fond"], "rt_cr1411"),
      q("s2", "asp", "Pourquoi ne pas aspirer en descendant ?", ["La sonde se plaque à la paroi et risque d'aspirer le tissu trachéal"], ["Cela fait monter la FiO2", "Cela empêche la toux", "La sonde se bouche toujours"], "rt_cr1411"),
      q("s3", "asp", "Jusqu'où descend la sonde d'aspiration ?", ["Pas plus loin que la carène (retirer d'1 cm si butée ou toux)"], ["Jusqu'aux alvéoles", "Jusqu'à l'estomac", "Seulement dans la bouche"], "rt_scj"),
      q("s4", "asp", "À l'aveugle, dans quelle bronche va la sonde dans 90 % des cas ?", ["La bronche souche droite"], ["La bronche souche gauche", "La lobaire supérieure gauche", "L'œsophage"], "rt_scj"),
      q("s5", "asp", "Signes qu'un patient intubé doit être aspiré (plusieurs réponses) :", ["Il tousse mais les sécrétions reviennent dans le tube", "Petites oscillations sur les courbes de pression", "Baisse de saturation"], ["SpO2 stable à 98 % sans bruit"], "rt_cr1302"),
      q("s6", "asp", "Pourquoi le patient désature-t-il souvent juste après une aspiration ?", ["On aspire aussi de l'air, les alvéoles se collabent"], ["L'aspiration augmente la FiO2", "Il fait une crise d'asthme systématique", "La sonde bloque le cœur"], "rt_l2103"),
      q("s7", "asp", "Patient intubé encombré : faut-il mobiliser ou aspirer en premier ?", ["Mobiliser d'abord : la mobilisation déplace les sécrétions et rend l'aspiration plus efficace"], ["Aspirer d'abord, toujours", "Ni l'un ni l'autre", "Mobiliser seulement s'il est curarisé"], "rt_cr2111"),
      q("s8", "asp", "Après DL, mobilisations et aspiration, la SpO2 ne change pas chez l'intubé. Que faut-il évoquer ? (plusieurs réponses)", ["Une intubation sélective (regarder la radio)", "Un bouchon muqueux (prévenir le médecin)"], ["Une guérison complète", "Une erreur du saturomètre sans vérifier"], "rt_cr2111"),
      q("s9", "asp", "Patient sous anticoagulants : précaution pour l'aspiration ?", ["Éviter l'aspiration par le nez (ou sonde plus petite, prudence)"], ["Aspirer plus fort par le nez", "Aucune précaution", "Aspirer en descendant"], "rt_cr0304"),
      q("s10", "asp", "Objectifs de l'aspiration (plusieurs réponses) :", ["Prévenir l'infection et l'encombrement", "Maintenir la liberté des VAS", "Drainer les sécrétions bronchiques"], ["Augmenter la PaCO2"], "rt_scj"),
      q("s11", "asp", "Peut-on aspirer « par routine », sans besoin ?", ["Non : selon M. Crombin, c'est prendre le risque de blesser le patient pour rien"], ["Oui, toutes les heures", "Oui, avant chaque repas", "Oui, c'est sans risque"], "rt_cr1302"),
      q("s12", "asp", "Quel aérosol peut précéder l'aspiration pour déclencher la toux ?", ["Aérosol hypertonique"], ["Aérosol de Lasix", "Aérosol de morphine", "Aucun aérosol n'est possible"], "rt_cr1411"),
      q("s13", "asp", "La canule de Guedel/Mayo est :", ["Une canule oropharyngée qui maintient la langue et empêche de mordre la sonde"], ["La sonde d'aspiration elle-même", "Une sonde gastrique", "Un drain thoracique"], "rt_scj"),
      q("s14", "asp", "Pendant une aspiration chez l'enfant, que surveille-t-on surtout ?", ["Les bradycardies et la SpO2"], ["La glycémie", "La température rectale", "Le poids"], "rt_scj"),
      q("s15", "asp", "Chez le patient intubé, quel objectif de désencombrement est retenu ?", ["Réduire l'encombrement par aspiration et changements de position, sans techniques manuelles"], ["ELTGOL quotidien", "Drainage autogène", "ACBT avec huffing"], "rt_casr"),
      q("s16", "asp", "Ventilation au ballon (BAVU) : comment tient-on le masque ?", ["Une main tient le masque étanche, pouce vers le menton ; l'autre serre le ballon"], ["Les deux mains serrent le ballon, masque posé sans le tenir", "On tient le ballon avec les dents", "On ne met pas de masque"], "rt_cr1411"),
      q("s17", "asp", "Patient somnolent, acidose hypercapnique, trop somnolent pour jouer sur la FR : que proposent les notes de cours 2023-24 ?", ["Ventiler au BAVU pour jouer sur le Vt"], ["Lui demander de tousser fort", "Faire un ELTGOL", "Diminuer l'O2 à 0"], "rt_l3011"),
      // choix
      q("c1", "choix", "Adulte coopérant, encombrement distal, pas de dyspnée : technique de choix ?", ["ELTGOL ou drainage autogène"], ["Huffing seul", "Clapping", "EDIC"], "rt_kpr"),
      q("c2", "choix", "Patient emphysémateux encombré : quelles techniques éviter ? (plusieurs réponses)", ["ACBT avec huffing à haut débit", "AFE rapides et compressions fortes"], ["Lèvres pincées", "Expiration lente glotte ouverte"], "rt_l2103"),
      q("c3", "choix", "Sternotomie récente : que faut-il éviter ? (plusieurs réponses)", ["Le décubitus latéral et les pressions unilatérales importantes", "Les exercices de bras asymétriques"], ["La spirométrie incitative", "Les AFE lentes"], "rt_lam"),
      q("c4", "choix", "Pneumonie hors phase sécrétante avec hypoventilation droite : traitement proposé dans le cas de rapport ?", ["EDIC poumon droit en supra-latéral + spiromètre incitatif"], ["ELTGOL poumon droit en infra-latéral", "Clapping", "Bulling"], "rt_casr"),
      q("c5", "choix", "Patient encombré, toux efficace mais rien ne sort, TA 150/85, orthopnée : que penser ?", ["Un OAP : CPAP plutôt que désencombrement"], ["Un encombrement distal : ELTGOL", "Un asthme : huffing", "Une bronchiolite"], "rt_casr"),
      q("c6", "choix", "Ordre logique d'une séance :", ["Paramètres et auscultation, aérosol, VAS, VAI du distal au proximal, toux, réauscultation"], ["Toux, auscultation, aérosol, VAI", "VAI, VAS, aérosol, auscultation", "Aérosol après la séance seulement, sans auscultation"], "rt_bcr"),
      q("c7", "choix", "Chez l'intubé, quel terme utiliser pour l'effet d'un changement de position ?", ["Amélioration de la ventilation (pas « aération »)"], ["Aération", "Drainage postural", "Hyperinflation spontanée"], "rt_cr2111"),
      q("c8", "choix", "Cible de SpO2 pendant une séance de désencombrement chez le BPCO :", ["88 à 92 %"], ["98 à 100 %", "75 à 80 %", "Aucune cible"], "rt_cr2404"),
      q("c9", "choix", "Pendant un changement de position, le patient désature. Première conduite ?", ["Revenir à la position initiale (essais-erreurs) et vérifier clinique et paramètres"], ["Continuer coûte que coûte", "Couper l'O2", "Passer en Trendelenburg"], "rt_pos"),
      q("c10", "choix", "Muco adolescent, sécrétions collantes, RGO, veut être autonome : technique à éduquer ?", ["Drainage autogène (+ PEP oscillante éventuelle)"], ["Drainage postural tête en bas", "Clapping par les parents", "ELPr"], "rt_muco"),
      q("c11", "choix", "Que fait le kiné après la prise d'un fluidifiant (Lysomucil) par un patient à toux faible ?", ["Il passe désencombrer, sinon risque de « noyer » le patient"], ["Rien, le médicament suffit", "Il interdit la toux", "Il donne un deuxième fluidifiant"], "rt_cr0110")
    ],
    patients: [
      { id: "rt_p1", nom: "Patient BPCO stade 3 aux urgences, encombré à la bronche souche gauche (cas du 24/04/2025)", origine: "cours", src: "rt_cr2404", desc: "Semi-assis, lunettes à 2 L/min, cathéter artériel, FC 130, TA 10/6, SpO2 88 %, FR 25, tirage des SCOM, dyspnée EVA 6/10, toux grasse, encombrement de la bronche souche gauche.", attrs: { o2: "lunettes", tirage: true, toux: true, dyspnee: true, tonneau: true } },
      { id: "rt_p2", nom: "Homme de 60 ans, J2 d'une chirurgie valvulaire mitrale, encombré, ATCD BPCO stade 2 (pratique simulée 21/11/2024)", origine: "cours", src: "rt_cr2111", desc: "Cicatrice sternale, lunettes O2 2 L/min, aérosols bronchodilatateurs, antalgique en perfusion ; FR un peu élevée ; anxieux ; veut rentrer voir son chien.", attrs: { o2: "lunettes", toux: true, anxiete: true, cicatrices: [{ zone: "thorax", recent: true, horiz: false, note: "sternotomie" }], douleurs: [{ zone: "thorax", type: "mecanique", eva: 5 }] } },
      { id: "rt_p3", nom: "Jeune adulte de 19 ans atteint de mucoviscidose, sécrétions collantes (cas d'entraînement)", origine: "invente", src: "rt_muco", desc: "Cas construit avec les données du cours : toux grasse, sécrétions épaisses, RGO connu, souhaite gérer seul son désencombrement.", attrs: { toux: true, fatigue: true } },
      { id: "rt_p4", nom: "Femme de 70 ans emphysémateuse encombrée en distal (cas d'entraînement)", origine: "invente", src: "rt_tkr", desc: "Cas construit avec les données du cours : thorax distendu, lèvres pincées, maigre, toux peu productive, crépitants de haute fréquence en base gauche.", attrs: { tonneau: true, levres: true, dyspnee: true, toux: true } }
    ],
    cas: [
      { id: "rt_c1", origine: "cours", src: ["rt_cr2404"], patient: "rt_p1", titre: "BPCO stade 3 aux urgences : on vous appelle pour le faire cracher",
        fiche: "Patient BPCO stade 3 aux urgences, semi-assis, cathéter artériel, lunettes 2 L/min. FC 130, TA 10/6, SpO2 88 %. On vous appelle pour le désencombrer.",
        etapes: [
          { type: "anamnese", titre: "Anamnèse", consigne: "Choisis les questions à poser, dans l'ordre.", items: [
            { q: "Depuis quand êtes-vous oxygéné ?", r: "Seulement depuis l'hôpital (un stade 4 serait oxygénodépendant).", p: 1 },
            { q: "Toussez-vous ? Crachez-vous ? Combien, quelle couleur ?", r: "Toux grasse, plus de 30 mL/24 h.", p: 1 },
            { q: "Comment évaluez-vous votre essoufflement de 0 à 10 ?", r: "6/10.", p: 1 },
            { q: "Quels médicaments prenez-vous ?", r: "Corticodépendant (peau fragile), bronchodilatateurs.", p: 2 },
            { q: "Quel est votre groupe sanguin ?", r: "Sans intérêt pour la séance.", p: 3 }
          ] },
          { type: "bilans", titre: "Bilans", consigne: "Choisis les bilans à réaliser, dans l'ordre.", ordre: ["Paramètres vitaux et interface d'O2", "Gazométrie", "Auscultation", "Toux et expectorations", "Dyspnée (EVA en urgence)", "Mécanique ventilatoire (tirage, synchronisme)", "Cutané-trophique"], items: [
            { b: "Paramètres vitaux et interface d'O2", r: "FC 130, TA 10/6, SpO2 88 % sous 2 L/min, FR 25.", ok: true },
            { b: "Gazométrie", r: "pH 7,40 ; PCO2 70 ; PO2 60 ; HCO3- 39 : BPCO compensé chroniquement.", ok: true },
            { b: "Auscultation", r: "Encombrement de la bronche souche gauche, crépitements, sibilances (constriction).", ok: true },
            { b: "Toux et expectorations", r: "Toux grasse > 30 mL/24 h : indication de KR.", ok: true },
            { b: "Dyspnée (EVA en urgence)", r: "EVA 6/10 ; en urgence, pas de Sadoul ni de St George.", ok: true },
            { b: "Mécanique ventilatoire (tirage, synchronisme)", r: "Tirage des SCOM et scalènes, FR 25.", ok: true },
            { b: "Cutané-trophique", r: "Cyanose ? marbrures ? peau fragile (corticodépendant) : prudence avec les pressions.", ok: true },
            { b: "Test de marche de 6 minutes", r: "Pas maintenant : patient en détresse aux urgences.", ok: false },
            { b: "Bilan articulaire complet", r: "Non pertinent en MSP respi sans antécédent articulaire.", ok: false }
          ] },
          { type: "choix", titre: "Objectifs", consigne: "Coche les objectifs justes.", src: "rt_cr2404", items: [
            { t: "Diminuer l'encombrement de la bronche souche gauche", ok: true },
            { t: "Maintenir une SpO2 entre 88 et 92 %", ok: true },
            { t: "Diminuer la dyspnée", ok: true },
            { t: "Ramener la SpO2 à 98-100 %", ok: false, why: "Chez le BPCO, risque de carbonarcose (effets Euler-Liljestrand et Haldane) : cible 88-92 %." },
            { t: "Faire un test de marche aujourd'hui", ok: false, why: "Patient en détresse respiratoire." }
          ] },
          { type: "choix", titre: "Traitement", consigne: "Coche les gestes justes.", src: "rt_cr2404", items: [
            { t: "Bronchodilatateurs prescrits avant la séance, en surveillant la FC", ok: true },
            { t: "Sérum physiologique en aérosol pour fluidifier", ok: true },
            { t: "AFE pour conscientiser la phase expiratoire", ok: true },
            { t: "Décubitus latéral gauche puis ELTGOL (poumon atteint en infra-latéral)", ok: true },
            { t: "Si le DL gauche est mal toléré cliniquement : revenir assis, ne pas tester tout de suite l'autre côté", ok: true },
            { t: "Si la clinique est bonne mais la SpO2 passe de 88 à 85 % : rester en DL gauche et augmenter l'O2 pour revenir à 88 %", ok: true },
            { t: "Décubitus latéral droit pour l'ELTGOL", ok: false, why: "En ventilation spontanée, l'ELTGOL place le poumon à désencombrer (gauche) en infra-latéral." },
            { t: "Si on ne peut pas augmenter le débit : masque chirurgical par-dessus les lunettes (limite la dilution), sinon DTM", ok: true },
            { t: "Annoncer au patient un débit d'O2 en L/min comme objectif", ok: false, why: "On vise une SpO2, on ne parle pas de débit au patient." }
          ] },
          { type: "lecture", titre: "Correction des profs", html: "<p>Récapitulatif du cours : détresse respiratoire, EVA 6/10, FR 25, SCOM, encombrement de la bronche souche gauche. Que faire : bronchodilatateurs (surveiller la FC), sérum physiologique, AFE, <b>décubitus latéral gauche puis ELTGOL</b>. Si pas toléré : retour assis. Si la clinique est bonne mais que la SpO2 baisse légèrement, rester en DL gauche et augmenter l'O2 jusqu'à 88 %. Toux grasse &gt; 30 mL/24 h = indication de KR. En urgence, la dyspnée s'évalue simplement par une échelle 0-10 et son évolution.</p>" }
        ] },
      { id: "rt_c2", origine: "cours", src: ["rt_cr2111", "rt_lam"], patient: "rt_p2", titre: "J2 post-chirurgie valvulaire mitrale, encombré, BPCO stade 2 (cas type MSP)",
        fiche: "Homme de 60 ans, retraité, opéré d'une valvulopathie mitrale (sternotomie). J2 post-op, encombré : le médecin demande de le désencombrer. ATCD BPCO stade 2.",
        etapes: [
          { type: "anamnese", titre: "Anamnèse", consigne: "Choisis les questions à poser, dans l'ordre.", items: [
            { q: "Fumez-vous ou avez-vous fumé ? Combien et combien de temps ?", r: "Ancien fumeur, 1 paquet/jour pendant 30 ans, arrêt depuis 10 ans (30 paquets-années).", p: 1 },
            { q: "Quels traitements recevez-vous ?", r: "O2 2 L/min aux lunettes, aérosols bronchodilatateurs, antalgique en perfusion.", p: 1 },
            { q: "Avez-vous déjà eu de la kiné respiratoire ?", r: "Oui, après des exacerbations de bronchite.", p: 2 },
            { q: "Comment vivez-vous à la maison ? Escaliers ?", r: "Avec son épouse, maison avec escalier, dort à l'étage ; fait le tour du pâté de maisons avec son chien sans aide.", p: 2 },
            { q: "Quel est votre objectif ?", r: "Rentrer au plus vite voir son chien.", p: 2 },
            { q: "Avez-vous déjà eu une entorse de cheville ?", r: "Sans rapport avec le problème actuel.", p: 3 }
          ] },
          { type: "bilans", titre: "Bilans", consigne: "Choisis les bilans à réaliser, dans l'ordre.", ordre: ["Constat d'attitude", "Paramètres vitaux", "Glasgow", "Auscultation et toux", "Dyspnée", "Ventilation et spirométrie incitative", "Douleur", "Cutané-trophique"], items: [
            { b: "Constat d'attitude", r: "Matériel sur et autour du patient : lunettes, perfusion, pansement sternal.", ok: true },
            { b: "Paramètres vitaux", r: "Rien de particulier sauf FR un peu élevée (dyspnéique).", ok: true },
            { b: "Glasgow", r: "Normal.", ok: true },
            { b: "Auscultation et toux", r: "Encombrement ; toux productive ? quantité (> 30 mL ?), aspect, couleur.", ok: true },
            { b: "Dyspnée", r: "En aigu : EVA ou Borg.", ok: true },
            { b: "Ventilation et spirométrie incitative", r: "Ventilation superficielle à bas volume (pas d'ampliation après l'opération) ; comparer à la valeur pré-op.", ok: true },
            { b: "Douleur", r: "Cicatrice douloureuse : s'appuyer sur les antalgiques.", ok: true },
            { b: "Cutané-trophique", r: "Pansement, signes inflammatoires, œdème des MI.", ok: true },
            { b: "Bilan articulaire", r: "Pas pertinent : 2 jours d'hospitalisation.", ok: false },
            { b: "Bilan musculaire complet", r: "Pas pertinent : il était en forme avant.", ok: false }
          ] },
          { type: "choix", titre: "Objectifs", consigne: "Coche les objectifs justes.", src: "rt_cr2111", items: [
            { t: "Lutter contre l'encombrement", ok: true },
            { t: "Lutter contre l'hypoventilation alvéolaire et les atélectasies post-op", ok: true },
            { t: "Améliorer la tolérance à l'effort (marche)", ok: true },
            { t: "Lutter contre l'amyotrophie et le déconditionnement", ok: true },
            { t: "Éduquer à la toux en protégeant la cicatrice", ok: true },
            { t: "Récupérer 100 % de la capacité vitale avant J3", ok: false, why: "Objectif irréaliste ; Lamotte vise 70-80 % de la CV avant la sortie." }
          ] },
          { type: "choix", titre: "Traitement", consigne: "Coche les techniques adaptées.", src: "rt_cr2111", items: [
            { t: "Techniques validées : ELTGOL, DA, DP, ACBT, adaptées à la sternotomie", ok: true },
            { t: "AFE lentes plutôt que rapides (douloureuses)", ok: true },
            { t: "Spiromètre incitatif, en infra-douloureux", ok: true },
            { t: "Main sur la cicatrice pendant les hyperpressions et la toux", ok: true },
            { t: "Travail des 2 membres supérieurs en même temps (symétrique)", ok: true },
            { t: "Coucher latéral prolongé avec pressions unilatérales fortes", ok: false, why: "Déconseillé après sternotomie." },
            { t: "AFE rapides répétées", ok: false, why: "Douloureuses en post-op sternal." },
            { t: "Marche selon l'avis du médecin", ok: true }
          ] },
          { type: "lecture", titre: "Correction des profs", html: "<p>Lutte contre l'encombrement : ELTGOL, DA, DP, ACBT, en évitant les AFE rapides (douloureuses) au profit d'AFE lentes ; si toux, protéger la cicatrice. Travail infra-douloureux, spiromètre incitatif (séances pré-op pour apprendre le dispositif et avoir une valeur de départ ; à J2, douleur donc bas volumes : s'appuyer sur les antalgiques). Coucher latéral déconseillé avec une cicatrice sternale ; membres supérieurs travaillés ensemble. Le DA n'est pas forcément possible au début. Objectifs : encombrement, hypoventilation et atélectasies, tolérance à l'effort, amyotrophie, éducation à la toux.</p><p>Lamotte : sternotomie = éviter la KR en DL et les pressions unilatérales importantes, bras toujours symétriques ; IS ± 30 % des valeurs pré-op à J2.</p>" }
        ] },
      { id: "rt_c3", origine: "invente", src: ["rt_muco", "rt_tkr", "rt_kpr"], patient: "rt_p3", titre: "Choix de technique : jeune muco qui veut gérer seul",
        fiche: "Cas d'entraînement : jeune adulte de 19 ans, mucoviscidose, toux grasse, sécrétions épaisses et collantes, RGO connu. Il veut gérer son désencombrement seul à la maison. Quelle technique lui apprendre ?",
        etapes: [
          { type: "choix", titre: "Technique principale", consigne: "Coche les choix justes.", src: "rt_muco", items: [
            { t: "Drainage autogène (3 phases, pauses télé-inspiratoires, expiration en soupir)", ok: true },
            { t: "PEP oscillante (Flutter, Acapella) en complément", ok: true },
            { t: "Drainage postural en déclive tous les jours", ok: false, why: "Aggrave le RGO et est inefficace sur les sécrétions visqueuses." },
            { t: "Activité physique régulière combinée à la kiné", ok: true },
            { t: "Clapping par un proche", ok: false, why: "Non décrit comme technique validée ; le DA donne l'autonomie." },
            { t: "Hydratation abondante", ok: true }
          ] },
          { type: "choix", titre: "Consignes", consigne: "Coche les consignes justes pour le DA.", src: "rt_tkr", items: [
            { t: "Inspiration nasale lente", ok: true },
            { t: "Expiration par la bouche, glotte ouverte, jamais forcée", ok: true },
            { t: "Commencer à bas volume (VRE) puis remonter progressivement", ok: true },
            { t: "Commencer directement au VRI avec un huffing fort", ok: false, why: "Les sécrétions distales collantes ne remonteraient pas ; on décolle d'abord à bas volume." },
            { t: "Finir par une toux ou un huffing à haut volume quand les sécrétions sont proximales", ok: true }
          ] },
          { type: "lecture", titre: "À retenir", html: "<p>Le DA est la technique de choix du muco : il minimise les épisodes de toux, donne une grande autonomie et limite les effets du RGO, contrairement aux postures en déclive. PEP et PEP oscillante complètent (viscosité, ventilation). L'activité physique aide aussi au désencombrement (30 min de vélo = une séance de désencombrement selon les notions fondamentales).</p>" }
        ] },
      { id: "rt_c4", origine: "invente", src: ["rt_tkr", "rt_scj", "rt_l2103"], patient: "rt_p4", titre: "Choix de technique : emphysémateuse encombrée en distal",
        fiche: "Cas d'entraînement : femme de 70 ans, emphysémateuse, maigre, lèvres pincées, crépitants de haute fréquence en base gauche, toux peu productive, pas de dyspnée de repos aujourd'hui, coopérante.",
        etapes: [
          { type: "choix", titre: "Technique", consigne: "Coche les techniques adaptées.", src: "rt_tkr", items: [
            { t: "ELTGOL en décubitus latéral gauche", ok: true },
            { t: "Expirations lentes glotte ouverte, lèvres pincées", ok: true },
            { t: "ACBT avec huffing vigoureux", ok: false, why: "Contre-indiqué dans l'emphysème : hauts débits = collapsus." },
            { t: "AFE rapides avec fortes compressions thoraco-abdominales", ok: false, why: "Collapsus des voies aériennes chez l'emphysémateux." },
            { t: "Drainage autogène si elle sait le faire", ok: true },
            { t: "ELTGOL en décubitus latéral droit", ok: false, why: "Le poumon à désencombrer (gauche) doit être en infra-latéral." }
          ] },
          { type: "choix", titre: "Sécurité", consigne: "Coche les surveillances justes.", src: "rt_l2103", items: [
            { t: "Ausculter avant et après", ok: true },
            { t: "Surveiller SpO2 (cible 88-92 % si BPCO) et dyspnée pendant le DL", ok: true },
            { t: "Arrêter l'ELTGOL si elle devient dyspnéique", ok: true },
            { t: "Faire l'ELTGOL même si le VEMS est inférieur à 600 mL", ok: false, why: "VEMS < 600 mL est une contre-indication de l'ELTGOL." }
          ] },
          { type: "lecture", titre: "À retenir", html: "<p>Encombrement distal + patient coopérant = ELTGOL (poumon atteint en bas) ou DA. Dans l'emphysème, l'ACBT et les hauts débits sont contre-indiqués (collapsus) ; on privilégie les expirations lentes glotte ouverte et les lèvres pincées, qui reculent le point d'égale pression.</p>" }
        ] }
    ]
  };

  // =====================================================================
  // FICHE 2 : VENTILATION DIRIGÉE, POSITIONNEMENT ET MOBILISATION
  // =====================================================================
  const ventil = {
    id: "rt_ventil", cell: "respi", titre: "Ventilation dirigée, positionnement et mobilisation (cours de la cellule respi)", court: "Ventilation dirigée",
    statut: "Fiche « cours » construite à partir des CR 2026-27, du cours de réa (synthèse scaillet jado, Examens-Bilans), des CR 2024-25, de la fiche BPCO, de la synthèse « Dyspnée » et des notes de stage. Les réglages de VNI et de ventilation invasive et la physiologie V/Q détaillée sont dans les fiches dédiées de la cellule respi.",
    resume: [
      "<b>Contrôle ventilatoire</b> : ventilation abdomino-diaphragmatique, lente, ample, <b>Te &gt; Ti</b> ; sert à relaxer (étape 1 de l'ACBT), à diminuer la FR et l'air trapping, à préparer la revalidation.",
      "<b>Lèvres pincées (pursed lips)</b> : frein expiratoire qui <b>recule le point d'égale pression</b>, dilate les bronches et allonge le temps expiratoire ; spontanée chez l'emphysémateux (pink puffer).",
      "Air trapping : augmenter le temps expiratoire (baisser la FR ou le temps inspiratoire), baisser la demande ventilatoire (fièvre, stress, douleur), baisser les résistances (bronchodilatateurs avant et pendant l'effort), arrêter l'exercice.",
      "<b>Dyspnée</b> : rassurer et calmer, <b>cocher de fiacre</b> (position préférée des dyspnéiques, O'Neil 1983), lèvres pincées, ventilateur ou air froid sur le visage (V2-V3), vibrations douces, menthol, O2 seulement si hypoxémie, revalidation.",
      "Positionnement en <b>ventilation spontanée</b> : poumon <b>infra-latéral = mieux ventilé</b>, supra-latéral = mieux aéré (étiré) ; en <b>pression positive</b>, l'air va vers les zones de moindre résistance (supra-latérales, antérieures en DD).",
      "Hypoventilation d'un côté : les deux DL se justifient ; on <b>justifie</b>, on <b>vérifie</b> clinique et paramètres, on procède par <b>essais-erreurs</b>.",
      "Intubé : dossier relevé au moins <b>30°</b> (45° dans la littérature actuelle, 30° chez le patient neuro) pour prévenir les VAP ; <b>pas de redressement du patient hypotendu</b>.",
      "<b>Décubitus ventral</b> (ARDS, hypoxémie malgré FiO2 100 %) : 16 h, 5 personnes, le <b>kiné gère l'épaule</b> (luxation, plexus brachial), position du nageur (crawl), changer tête et bras toutes les 2-3 h.",
      "Immobilité : faiblesse dès <b>24 h</b>, synthèse protéique en baisse dès <b>6 h</b>, perte de 2 à 4 % de surface des fibres par jour en USI : mobilisation précoce, actif dès que possible, verticalisation, fauteuil, vélo au lit (RIMEL).",
      "<b>IMT</b> (renforcement des muscles inspiratoires) : 15 à 40 % de la PImax, 5 à 15 inspirations, tous les jours ; utile après ventilation mécanique (PIM &gt; 28 cmH2O) et pour le sevrage.",
      "<b>Post-op</b> : verticalisation et mise au fauteuil précoces, marche, pause télé-inspiratoire, spirométrie incitative, protéger la cicatrice ; sternotomie : bras symétriques, pas de DL prolongé."
    ],
    pro: [
      { id: "ctrl", titre: "1. Contrôle ventilatoire et ventilation abdomino-diaphragmatique", src: ["rt_tkr", "rt_kpr", "rt_cor", "rt_covl", "rt_cr1510", "rt_fbpco", "rt_bk2", "rt_crombin"], html:
        `<p><b>Définition</b> : ventilation de repos guidée, à dominante <b>abdomino-diaphragmatique</b>, dans le volume courant, lente et calme. C'est l'étape 1 de l'ACBT (3 à 5 cycles) et la base de la rééducation respiratoire.</p>
        <p><b>Installation et consignes</b> : assis ou semi-assis (30-40°), coussin sous les genoux, épaules relâchées ; mains du patient sur son ventre, main caudale du kiné sur les mains du patient, main crâniale sur le thorax pour contrôler ; inspiration par le nez en sentant le ventre gonfler, expiration par la bouche (souvent lèvres pincées).</p>
        <p><b>Buts</b> : relaxation et diminution du stress ; <b>augmenter le Vt et diminuer la FR</b> ; <b>Te &gt; Ti</b> pour éviter la fatigabilité diaphragmatique et limiter l'air trapping ; préparer la revalidation à l'effort chez le patient stable non polypnéique (efficace dans la fibrose pulmonaire idiopathique selon la synthèse Coronavirus).</p>
        <p><b>Variantes citées</b> : respiration carrée ; ventilation dirigée avec Te &gt; Ti ; travail en cocher de fiacre (favorise le diaphragme) ; Covid long : respiration abdomino-diaphragmatique assise en antéflexion, coudes sur les genoux.</p>
        <p><b>Air trapping et hyperinflation dynamique</b> : le patient n'arrive pas à expirer totalement, il ventile dans son VRI et ses muscles inspirateurs travaillent en position défavorable (courbe tension-longueur), d'où la dyspnée. Remèdes (fiche BPCO, BK2) :</p>
        <ol><li>Augmenter le temps expiratoire : diminuer la FR ou le temps inspiratoire (I/E vers 1/3, au prix d'un débit inspiratoire plus élevé et d'un travail diaphragmatique accru).</li>
        <li>Diminuer la demande ventilatoire : fièvre, stress, douleur.</li>
        <li>Diminuer les résistances : aérosols bronchodilatateurs, avant et pendant l'exercice.</li>
        <li>Arrêter ou diminuer l'exercice pour faire baisser la FR.</li>
        <li>Lèvres pincées.</li></ol>
        <p><b>Asthme en crise</b> : polypnée à haut volume pour diminuer les résistances (CR 15/05/2025).</p>
        <p><b>Pendant les exercices</b> (cours de M. Crombin) : expirer pendant la phase active d'un exercice abdominal ; ne pas bloquer la respiration (retour veineux, hypotension).</p>
        ${W("Covid : la synthèse Coronavirus signale que les lèvres pincées, qui ont fait leurs preuves chez le BPCO, sont discutées chez le patient Covid (risque de propager le virus, fatigue des expirateurs).")}` },

      { id: "plb", titre: "2. Lèvres pincées (pursed lips breathing)", src: ["rt_fbpco", "rt_scj", "rt_dys", "rt_crombin", "rt_cr1510", "rt_kpr"], html:
        `<p><b>Principe</b> : expiration lente à travers les lèvres pincées, qui crée une <b>pression expiratoire positive</b> dans la bouche (« frein expiratoire »).</p>
        <p><b>Effets</b> :</p>
        <ul><li><b>Recule le point d'égale pression</b> vers la bouche : les voies aériennes restent ouvertes plus longtemps (moins de collapsus, surtout chez l'emphysémateux).</li>
        <li>Dilate les bronches (une des 2 façons de bronchodilater sans médicament, avec l'expiration lente glotte ouverte).</li>
        <li><b>Allonge le temps expiratoire</b> : moins d'air trapping, moins de dyspnée (priorité du BPCO GOLD 4, CR 15/10/2026).</li></ul>
        <p><b>Chez qui</b> : BPCO, emphysémateux ; souvent adoptée spontanément par le <b>pink puffer</b> (emphysémateux maigre, dyspnéique, lèvres pincées, expiration active avec les abdominaux, peu d'expectoration). Bon complément de l'ELTGOL, de l'AFE lente et des expansions thoraciques de l'ACBT.</p>
        <p><b>Consigne</b> : « inspirez par le nez, soufflez doucement par la bouche comme pour faire vaciller une bougie sans l'éteindre, plus longtemps que l'inspiration ». (Formulation pédagogique hors cours ; le principe Te &gt; Ti est dans les supports.)</p>
        <p><b>Niveau</b> : Casaburi (2009) cité dans la synthèse Dyspnée parmi les traitements de la dyspnée.</p>
        ${W("Sigle ambigu : dans plusieurs synthèses, « PEP » désigne le point d'égale pression ; ailleurs, c'est la pression expiratoire positive (PEEP). Précise toujours le sens à l'oral.")}` },

      { id: "dysp", titre: "3. Soulager la dyspnée : positions et moyens non médicamenteux", src: ["rt_dys", "rt_fbpco", "rt_cr0110", "rt_cr1510", "rt_alice", "rt_0802", "rt_zam", "rt_rdysp"], html:
        `<p><b>Dyspnée</b> : sensation subjective de difficulté à respirer ; principale plainte du BPCO, non corrélée au VEMS ; modulée par les facteurs psycho-affectifs (« Pensez à calmer vos patients !!! »). Évaluation : en aigu EVA, EN ou Borg ; en chronique mMRC, Sadoul (voir fiche revalidation et bilans).</p>
        ${T([["Rassurer, calmer, expliquer", "Facteurs psycho-affectifs (cortex limbique) ; montrer au patient qu'il progresse."], ["<b>Cocher de fiacre</b> (assis penché en avant, avant-bras sur les cuisses)", "Position préférée des dyspnéiques (O'Neil 1983) ; appui de la ceinture scapulaire : détente des accessoires, meilleure efficacité du diaphragme ; signes : cals aux coudes, marque sur le front."], ["Décubitus dorsal", "Réduit le plus l'hyperinflation dynamique mais <b>ne réduit pas la dyspnée</b> et n'est pas choisi spontanément (Perez-Bogerd 2009) ; difficile si orthopnée."], ["Lèvres pincées", "Recul du point d'égale pression, temps expiratoire allongé."], ["Air froid sur le visage, ventilateur", "Stimulation du trijumeau (branches V2-V3, racines maxillaire et mandibulaire) (Freedman 1988) ; très efficace si hypercapnie et résistances élevées."], ["Vibrations douces manuelles ou vibrateur", "Stimulent les fuseaux neuromusculaires intercostaux (Manning 1991) ; effet court."], ["Menthol inhalé", "Diminue la dyspnée sous forte charge résistive sans changer la ventilation minute (Nishino 1997)."], ["Oxygène", "Seulement si dyspnée hypoxémiante (PaO2 &lt; 60 mmHg, SpO2 90 %)."], ["Revalidation à l'effort, interval training", "Traitement de fond de la dyspnée (Casaburi 2009)."], ["Autres (synthèse Dyspnée, stage réa)", "Héliox, VNI, renforcement des muscles inspiratoires, musique, empathie, hypnose, relaxation, TCC, pleine conscience, massage, aides techniques ; tiotropium, morphine (prescription médicale)."]], ["Moyen", "Justification et source"])}
        <p><b>Positions selon la situation</b> :</p>
        <ul><li>Patient en OAP, orthopnée : assis ou semi-assis, jambes pendantes ; il se sent mieux debout ou au fauteuil pour dormir.</li>
        <li>Patient en DD au lit : l'asseoir, sinon semi-assis (sauf orthopnée majeure).</li>
        <li>Patient en détresse encombré : le DL n'est pas la meilleure idée en situation de détresse (notes 2023-24).</li>
        <li><b>Ne pas redresser un patient hypotendu</b> (sa TA risque de chuter).</li></ul>
        <p><b>Correction de rapport</b> (08/02/2024) : courant d'air froid sur le visage, position ; et « toujours mettre EN (échelle numérique) et pas EVA ».</p>` },

      { id: "pos", titre: "4. Positionnement : ventilation, perfusion, atélectasie et prévention des VAP", src: ["rt_pos", "rt_cr1211", "rt_crombin", "rt_bilans", "rt_scj", "rt_l2103", "rt_cr2702", "rt_prem", "rt_cr2111", "rt_l3011"], html:
        `<p><b>Rappel utile</b> (détails dans la fiche physiologie) : en ventilation spontanée, la pression pleurale est plus négative aux sommets (environ -10 cmH2O) qu'aux bases (environ -2,5 cmH2O) ; les alvéoles du bas sont moins étirées, ont une plus grande course : <b>la zone déclive (infra-latérale) est la mieux ventilée</b> et la mieux perfusée. Les alvéoles du haut sont plus distendues (mieux « aérées »).</p>
        ${T([["Ventilation spontanée", "Poumon infra-latéral", "Mieux ventilé (ELTGOL : désencombrement ; amélioration de la ventilation)"], ["Ventilation spontanée", "Poumon supra-latéral", "Étiré, en hyperinflation (EDIC : lever une atélectasie)"], ["Pression positive (VNI, intubé)", "Zones de moindre résistance", "L'air part vers le haut : supra-latéral, antérieur en DD"], ["Ventilé en DD", "Antérieur mieux ventilé, postérieur mieux perfusé", "V/Q « par définition mauvais » ; d'où le décubitus ventral si hypoxémie sévère"]], ["Situation", "Zone", "Conséquence"])}
        <p><b>Hypoventilation gauche en ventilation spontanée</b> (risque d'atélectasie) : poumon gauche en infra-latéral = meilleure ventilation ; en supra-latéral = hyperinflation pour éviter l'atélectasie ; <b>les deux positions sont bonnes</b> mais il faut savoir les justifier et vérifier la clinique et les paramètres (MSP respi, fiche respi). Cas d'USI (27/02/2025) : essai en DL gauche peu efficace, essai en DL controlatéral, patient amélioré : <b>essais-erreurs</b>.</p>
        <p><b>Intubé encombré</b> : changer de position pour orienter la bronche vers les conduits supérieurs et récolter les sécrétions ; BPCO 4 intubé avec atélectasie gauche : DL droit (poumon gauche en haut, l'air sous pression va vers lui) puis mobilisation et aspiration (CR 21/11/2024). Drainage postural pour mieux ventiler la gauche avant aspiration (bronche souche gauche difficile à aspirer, CR 19/12/2024).</p>
        <p><b>Positions du lit de réa</b> : fauteuil = tout patient collaborant sans CI ; ventral = ARDS ; <b>Trendelenburg</b> (tête en bas) = hypotendu (retour veineux) ; anti-Trendelenburg = trauma de la colonne ; assis = cardiaque, respi, patient conscient ; couché = hypotension ou trauma de la colonne.</p>
        <p><b>Prévention des VAP</b> (pneumonies acquises sous ventilation) : dossier relevé <b>au moins 30°</b> sauf hypotension (cours de réa : 30-45° ; « 45° pour tous les patients et 30° pour les patients neuro dans la littérature actuelle ») ; pression du ballonnet 20-30 cmH2O ; <b>proscrire la kiné respiratoire abdominale</b> (compressions abdominales, reflux) chez l'intubé.</p>
        <p><b>Travail respiratoire</b> : le plus efficace à <b>45° de proclive</b> (sauf obèses) ; le plus élevé en DD strict et à 90° de flexion (cours de réa). <b>Obèse</b> : verticaliser, un patient couché a une mécanique diaphragmatique entravée. La mécanique respiratoire est plus efficace quand le patient est verticalisé.</p>
        <p><b>Post-op abdominal</b> : opéré en position tête en bas, les viscères compriment le poumon, le diaphragme remonte : syndrome restrictif, CRF effondrée ; pour avoir moins mal, le patient fait de petits volumes et augmente sa FR, jusqu'à l'épuisement. Kiné : stimuler, changer la position, desserrer la gaine si possible, verticaliser.</p>
        <p><b>Nourrisson</b> : proclive 30° (moins de RGO, moins d'œdème des muqueuses et d'encombrement).</p>
        <p><b>Règle d'or</b> : toujours justifier la position, vérifier la clinique et les paramètres après chaque changement, transmettre l'info au médecin.</p>` },

      { id: "dv", titre: "5. Décubitus ventral (prone position) : rôle du kiné", src: ["rt_cr2111", "rt_l2103", "rt_cr2404", "rt_bilans", "rt_scj", "rt_cr1211", "rt_bk3"], html:
        `<p><b>Indication</b> : patient intubé, ventilé, souvent curarisé, en <b>hypoxémie profonde (ARDS)</b> malgré une FiO2 de 100 % (exemples de cours : SpO2 85 % ou PaO2 60 mmHg sous FiO2 100 %). Le cours de réa cite le seuil d'ARDS avec PaO2/FiO2 &lt; 300 mmHg (« EXAMEN »). Combiné aux manœuvres de recrutement ; diminue la mortalité à 90 jours par rapport au DD.</p>
        <p><b>Pourquoi</b> : en DD ventilé, la zone antérieure est mieux ventilée et la postérieure mieux perfusée ; le cœur et le médiastin écrasent le poumon. En DV, l'air sous pression va dans les zones de moindre résistance, qui deviennent les zones <b>postérieures</b> (les antérieures sont comprimées contre la table) ; les zones postéro-inférieures restent les plus perfusées : <b>on ventile les zones les mieux perfusées</b>, plus grande surface d'échange, meilleure PaO2.</p>
        <p><b>Protocole de retournement</b> (pratique simulée 21/11/2024) :</p>
        <ol><li><b>5 personnes</b> : 1 à la tête pour le tube (le médecin, qui ne le lâche jamais), <b>1 qui gère l'épaule (le kiné)</b>, 2 de chaque côté ; toujours un <b>team leader</b> qui donne les ordres.</li>
        <li>Préparer le matériel avec bon sens : retirer les électrodes, sonde urinaire vers les pieds, voie centrale et sonde nasogastrique vers la tête, CVVH et autres appareils écartés ; ajuster et baisser le lit.</li>
        <li>« 1-2-3 on soulève » : décaler le patient d'un côté du lit (le tourner du côté opposé aux cathéters) ; main du patient sous son corps ou sur ses fesses du côté où on tourne.</li>
        <li>« 1-2-3 on le tourne en latéral » : le kiné gère le passage de l'épaule avec sa main (derrière l'épaule) pour éviter la <b>luxation</b> (risque de lésion du plexus brachial et de paralysie du membre supérieur).</li>
        <li>Passage en ventral quand les câbles sont bons ; <b>position du nageur (crawl)</b> : tête tournée d'un côté, un bras en flexion, l'autre le long du corps (ou les deux le long du corps), pour éviter les névralgies cervico-brachiales.</li>
        <li>Retour en DD : mêmes précautions ; le kiné vient chercher l'épaule par en dessous.</li></ol>
        <p><b>Surveillance</b> : changer la position de la tête et des bras toutes les 2 h (2-3 h ou 3 h selon les CR) ; coussins spéciaux ; <b>escarres</b> aux points de contact ; œdème de la face, des yeux et du menton ; escarre buccale due au tube ; vérifier la pression du ballonnet.</p>
        <p><b>Durée</b> : 16 h par jour. En prone, « on ne peut pas faire plus en kiné ; on ne les mobilise pas ».</p>
        ${W("Les supports disent « minimum 16 h en ventral » (pratique simulée 21/11/2024, cours de réa) mais « DV max 16 h/24 » dans les notes 2023-24 : voir REMARQUES.")}` },

      { id: "mob", titre: "6. Mobilisation précoce, verticalisation et lever (USI et post-op)", src: ["rt_scj", "rt_cr2111", "rt_cor", "rt_casr", "rt_bk3", "rt_lam", "rt_r4", "rt_prem", "rt_msp25"], html:
        `<p><b>Pourquoi tôt</b> (cours de réa) : faiblesse musculaire dès <b>24 h</b> d'immobilité ; synthèse protéique en baisse dès <b>6 h</b> (nouvel état stable « inférieur » en 18-48 h) ; surface des fibres en baisse de <b>2 à 4 % par jour</b> en USI ; le quadriceps est le plus touché. La kiné précoce dans la 1re semaine d'un choc septique est sans danger et préserve la section des fibres. L'USI fait perdre les fibres rapides (type II) mais aussi les lentes : exercices endurants et résistants. Le BPCO perd surtout des fibres d'endurance.</p>
        <p><b>RIMEL</b> : <b>R</b>épétition (plusieurs fois par jour : 20-30 min de kiné par jour ne suffisent pas, le patient continue seul), <b>I</b>ntensité adaptée (« ne faites pas trop dur pour me faire plaisir », observer sa respiration), <b>M</b>otivation (expliquer simplement que le corps « mange » un membre immobile en 6 h, sans faire peur), <b>E</b>ncouragement et empathie, <b>L</b>udique (musique, dessiner les chiffres 0-9 avec le pied, ballon de baudruche : avec un jeu, la quantité de mouvement augmente nettement).</p>
        <p><b>Progression</b> chez l'intubé (pratique simulée 21/11/2024) : Glasgow dès le début (on cherche l'actif dès qu'on peut) ; passif global (épaule, coude, hanche, genou, cheville ; pas forcément le poignet du cathéter artériel), attention au varus équin ; puis actif (Glasgow 8/15 par exemple) : verrouillage du genou en chaîne fermée, « écrase-coussin », triceps brachial ; <b>quadriceps et triceps brachial</b> = les 2 muscles à cibler si peu de temps. Mobiliser <b>avant</b> d'aspirer.</p>
        <p><b>Outils</b> : vélo au lit (ergomètre), perroquet, élastiques, poulie, ballons ; leg press sur table ou au lit incliné ; <b>table de verticalisation</b> (aucune contraction ni hausse de VO2, mais resocialisation, stimulation digestive, réduction de l'équin) ; fauteuil dès un minimum d'éveil ; marche.</p>
        <p><b>Électrostimulation</b> en adjuvant : &lt; 50 Hz fibres lentes, &gt; 50 Hz fibres rapides, donc courant mixte ; une étude avec et sans courant ne montre pas de différence significative (effet « rappel au patient »). Voir fiche revalidation.</p>
        <p><b>Dynamique ou statique</b> : l'entraînement dynamique influence surtout la FC, le statique surtout la PAM : <b>si HTA, éviter le statique</b> (EXAM).</p>
        <p><b>Troubles orthostatiques</b> (post-Covid) : verticalisation et mise au fauteuil précoces ; coupler renforcement, exercices respiratoires et transferts. Le passage couché-debout augmente la FC (précharge et VES diminuent).</p>
        <p><b>Patient désaturant</b> : marche, fauteuil, verticalisation, mobilisations ; attention, l'actif consomme de l'O2 (adapter le débit selon la cible).</p>
        <p><b>Post-chirurgie cardiaque</b> (Lamotte) : préparation la veille (respirations costales hautes, moyennes, abdominales, technique de toux, test du spiromètre, conseils : perroquet, exercices asymétriques, Valsalva) ; J0-J1 KR en demi-assis (toux assistée, AFE, expectoration), mobilisations actives des MS et MI ; <b>J2 mise au fauteuil et 1re marche dans la chambre</b> ; J3 1re marche dans le couloir (puis environ 1 fois toutes les 2 h) ; J5 marche libre dans le service, courte et fréquente (5-6 fois par jour) ; fin de séjour : escaliers (12-24 marches), marche hors du service. Déambulation autonome classiquement après 3-4 jours. <b>Sternotomie</b> : pas de KR en DL ni de pressions unilatérales importantes, <b>exercices de bras toujours symétriques</b>.</p>
        <p><b>Post-op abdominal ou thoracique</b> : verticaliser et lever tôt, marche, pause télé-inspiratoire et spirométrie incitative, protéger la cicatrice pendant la toux.</p>` },

      { id: "imt", titre: "7. Renforcement des muscles inspiratoires (IMT) et muscles respiratoires", src: ["rt_alice", "rt_cor", "rt_crombin", "mk1", "rt_lam", "rt_scj"], html:
        `<p><b>IMT</b> (notes de stage en réa) : résistance de <b>15 à 40 % de la PImax (MIP)</b>, <b>5 à 15 inspirations</b>, <b>tous les jours</b> ; traitement « lourd » qui <b>améliore l'extubation</b>. Les patients après ventilation mécanique avec une <b>PIM &gt; 28 cmH2O</b> en bénéficieraient davantage (synthèse Coronavirus).</p>
        <p><b>Évaluer avant</b> : PImax et PEmax au manomètre (voir test « PImax / PEmax » : embout buccal, pince-nez, effort maximal contre valve fermée, PImax depuis le VR ou la CRF, PEmax depuis la CPT) ; SNIP test (reniflement). Valeurs indicatives de la fiche MK1 : PImax environ 100 cmH2O, PEmax environ 150 cmH2O. Une valeur basse n'indique pas forcément un déficit musculaire (emphysème, thorax rigide).</p>
        <p><b>Diaphragme</b> : insertion face interne de K6 à K12 ; il s'amyotrophie vite sous ventilation mécanique, d'où un sevrage le plus rapide possible.</p>
        <p><b>Sevrage</b> : T-tube (le patient réutilise ses muscles respiratoires), aide inspiratoire minimale d'environ 7 cmH2O pour compenser le tube ; réglages et critères d'extubation : voir fiche ventilation invasive.</p>
        <p><b>Paradoxe abdominal</b> : en cas de paralysie du diaphragme, l'abdomen rentre à l'inspiration (pression transdiaphragmatique Pdi = Pabdo - Ppl).</p>
        ${HC("les supports ne donnent ni la durée totale d'un programme d'IMT ni l'appareil utilisé (valve à seuil) ; à compléter avec les recommandations de revalidation.")}` },

      { id: "edu", titre: "8. Éducation et autonomie du patient", src: ["rt_tkr", "rt_cr1510", "rt_med", "rt_cor", "rt_lam", "rt_rbpco", "rt_muco", "rt_patho"], html:
        `<p>L'éducation fait partie de chaque séance et de chaque plan de traitement (court, moyen, long terme).</p>
        <ul><li><b>Techniques à apprendre au patient</b> : drainage autogène (but : qu'il le fasse seul), lèvres pincées, contrôle ventilatoire, toux protégée, positions de soulagement de la dyspnée (cocher de fiacre), auto-drainage (bronchectasies : toutes les 2-3 h).</li>
        <li><b>Médicaments</b> : technique d'inhalation, prise du bronchodilatateur avant l'effort et avant la séance, rinçage de bouche après corticoïde inhalé (voir fiche médicaments).</li>
        <li><b>Oxygène</b> : lunettes, débit selon la prescription, cible de SpO2 (88-92 % chez le BPCO hypercapnique) ; on parle de cible au patient, pas de débit.</li>
        <li><b>Hygiène de vie</b> : sevrage tabagique, hydratation, alimentation (« le gros maigrit, le maigre meurt »), activité physique, sommeil.</li>
        <li><b>Gestion de l'effort</b> : économie d'énergie, fractionner, pauses, Borg ; signes d'alerte à reconnaître et quand consulter.</li>
        <li><b>Post-op</b> : hypotension orthostatique, auto-exercices musculaires, de mobilité et respiratoires (cas USI extubée).</li>
        <li><b>Parents du nourrisson</b> : mouchage, lavage de nez avant le repas et le coucher, signes de gravité (voir fiche bronchiolite).</li></ul>
        <p><b>BPCO GOLD 4 hospitalisé</b> (CR 15/10/2026) : priorités : diminuer la dyspnée (temps expiratoire, lèvres pincées), éducation à la toux, encombrement (ACBT), renforcement (proclive, pompe, squat, perroquet), marche, mobilisations.</p>
        <p>Détails de l'éducation thérapeutique en revalidation : voir fiche revalidation.</p>` }
    ],
    qcm: [
      // ctrl
      q("k1", "ctrl", "Le contrôle ventilatoire est une ventilation à dominante :", ["Abdomino-diaphragmatique, lente, dans le volume courant"], ["Thoracique haute rapide", "En apnée glotte fermée", "À haut débit expiratoire"], "rt_tkr"),
      q("k2", "ctrl", "Buts du contrôle ventilatoire (plusieurs réponses) :", ["Relaxation et diminution du stress", "Augmenter le Vt et diminuer la FR", "Te > Ti pour limiter l'air trapping"], ["Augmenter la FR", "Bloquer la respiration pendant l'effort"], "rt_cor"),
      q("k3", "ctrl", "Pendant le contrôle ventilatoire, où sont les mains du patient ?", ["Sur son ventre (feed-back du ventre qui gonfle)"], ["Sur la tête", "Croisées dans le dos", "Sur les clavicules en tirant vers le haut"], "rt_tkr"),
      q("k4", "ctrl", "Pourquoi viser Te > Ti ?", ["Pour éviter la fatigabilité diaphragmatique et limiter l'air trapping"], ["Pour augmenter la PaCO2", "Pour fermer la glotte", "Pour augmenter la FR"], "rt_cor"),
      q("k5", "ctrl", "L'hyperinflation dynamique place les muscles inspirateurs :", ["Dans une position défavorable de la courbe tension-longueur"], ["Dans leur position optimale", "En repos complet", "En contraction excentrique"], "rt_dys"),
      q("k6", "ctrl", "Pour remédier à l'air trapping (plusieurs réponses) :", ["Augmenter le temps expiratoire", "Diminuer la demande ventilatoire (fièvre, stress, douleur)", "Bronchodilatateurs avant et pendant l'exercice"], ["Augmenter la FR", "Supprimer toute pause pendant l'effort"], "rt_fbpco"),
      q("k7", "ctrl", "Covid long, volet respiratoire : position proposée pour la respiration abdomino-diaphragmatique :", ["Assis en antéflexion, coudes sur les genoux"], ["Debout bras en l'air", "Décubitus ventral", "Trendelenburg"], "rt_covl"),
      q("k8", "ctrl", "Pendant un exercice abdominal, on conseille de :", ["Expirer pendant la phase active et ne pas bloquer la respiration"], ["Bloquer la respiration (Valsalva)", "Inspirer pendant la phase active en apnée", "Hyperventiler"], "rt_crombin"),
      q("k9", "ctrl", "Pourquoi ne pas bloquer la respiration pendant l'effort ?", ["Baisse du retour veineux et risque d'hypotension"], ["Risque d'hyperoxie", "Risque de pneumothorax systématique", "Baisse de la glycémie"], "rt_crombin"),
      q("k10", "ctrl", "Diminuer le temps inspiratoire (I/E vers 1/3) a un inconvénient. Lequel ?", ["Un débit inspiratoire plus élevé, donc un travail diaphragmatique accru"], ["Une hypoxie systématique", "Une baisse du VR", "Aucun inconvénient"], "rt_bk2"),
      q("k11", "ctrl", "Combien de cycles de contrôle ventilatoire en début d'ACBT ?", ["3 à 5"], ["30", "1", "100"], "rt_kpr"),
      q("k12", "ctrl", "Selon la synthèse Coronavirus, la rééducation respiratoire (contrôle ventilatoire) est surtout proposée :", ["Chez le patient stable non polypnéique, pour préparer la revalidation à l'effort"], ["Chez le patient en choc septique instable", "Uniquement chez le nourrisson", "Chez le patient curarisé"], "rt_cor"),
      // plb
      q("l1", "plb", "Effet principal des lèvres pincées :", ["Recul du point d'égale pression vers la bouche"], ["Avancée du point d'égale pression vers les alvéoles", "Augmentation de la FR", "Fermeture de la glotte"], "rt_fbpco"),
      q("l2", "plb", "Effets des lèvres pincées (plusieurs réponses) :", ["Dilatent les bronches", "Allongent le temps expiratoire", "Limitent le collapsus expiratoire"], ["Augmentent l'air trapping", "Raccourcissent l'expiration"], "rt_fbpco"),
      q("l3", "plb", "Quel profil de patient adopte souvent spontanément les lèvres pincées ?", ["L'emphysémateux de type pink puffer"], ["Le blue bloater obèse cyanosé", "Le nourrisson en bronchiolite", "Le patient curarisé"], "rt_fbpco"),
      q("l4", "plb", "Les deux façons de bronchodilater sans médicament citées au cours de réa (plusieurs réponses) :", ["Lèvres pincées", "Expiration lente glotte ouverte"], ["Toux à glotte fermée", "Apnée prolongée"], "rt_scj"),
      q("l5", "plb", "Pour le BPCO GOLD 4 hospitalisé (CR 15/10/2026), comment diminuer la dyspnée ?", ["En augmentant le temps expiratoire (lèvres pincées)"], ["En augmentant la FR", "En le mettant en DD strict", "En coupant l'O2"], "rt_cr1510"),
      q("l6", "plb", "Les lèvres pincées créent dans la bouche :", ["Une pression expiratoire positive"], ["Une dépression inspiratoire", "Une pression nulle", "Une apnée"], "rt_crombin"),
      q("l7", "plb", "Pourquoi les lèvres pincées sont-elles discutées chez le patient Covid ?", ["Risque de propager le virus et de fatiguer les expirateurs"], ["Elles provoquent une hypoxie sévère", "Elles sont interdites par l'OMS", "Elles augmentent la FR"], "rt_cor"),
      // dysp
      q("y1", "dysp", "Position préférée des patients dyspnéiques selon O'Neil (1983) :", ["Cocher de fiacre (assis penché en avant, appui des avant-bras)"], ["Décubitus dorsal strict", "Trendelenburg", "Décubitus ventral"], "rt_dys"),
      q("y2", "dysp", "Pourquoi le cocher de fiacre soulage-t-il ? (plusieurs réponses)", ["Appui de la ceinture scapulaire qui détend les muscles accessoires", "Meilleure efficacité du diaphragme"], ["Augmentation de l'hyperinflation", "Fermeture de la glotte"], "rt_cr0110"),
      q("y3", "dysp", "Selon Perez-Bogerd (2009), le décubitus dorsal :", ["Réduit l'hyperinflation dynamique mais ne réduit pas la dyspnée"], ["Supprime la dyspnée", "Est la position préférée des BPCO", "Augmente l'hyperinflation"], "rt_dys"),
      q("y4", "dysp", "Quel nerf est stimulé par l'air froid ou le ventilateur sur le visage ?", ["Le trijumeau (branches V2-V3)"], ["Le phrénique", "Le vague", "Le facial uniquement"], "rt_fbpco"),
      q("y5", "dysp", "Les vibrations douces sur la cage thoracique diminuent la dyspnée en stimulant :", ["Les fuseaux neuromusculaires des intercostaux"], ["Les chémorécepteurs carotidiens", "Les barorécepteurs", "Le cortex visuel"], "rt_dys"),
      q("y6", "dysp", "Chez qui l'O2 diminue-t-il la dyspnée selon la fiche BPCO ?", ["Uniquement chez l'hypoxémique (PaO2 < 60 mmHg, SpO2 90 %)"], ["Chez tous les patients dyspnéiques", "Chez l'anémique", "Chez le patient anxieux normoxémique"], "rt_fbpco"),
      q("y7", "dysp", "Moyens non médicamenteux de soulager la dyspnée (plusieurs réponses) :", ["Rassurer et calmer", "Menthol inhalé", "Revalidation à l'effort"], ["Décubitus dorsal strict chez l'orthopnéique", "Clapping"], "rt_dys"),
      q("y8", "dysp", "La dyspnée du BPCO est-elle corrélée au VEMS ?", ["Non : certains très dyspnéiques ont un VEMS presque correct et inversement"], ["Oui, parfaitement", "Oui chez l'enfant seulement", "Oui si le VEMS > 80 %"], "rt_dys"),
      q("y9", "dysp", "Patient hypotendu essoufflé couché : le redresser ?", ["Non, sa TA risque de chuter encore"], ["Oui, toujours à 90°", "Oui, debout immédiatement", "Oui en anti-Trendelenburg"], "rt_pos"),
      q("y10", "dysp", "Patiente en OAP orthopnéique : position de confort ?", ["Assise ou semi-assise (elle dort mieux au fauteuil)"], ["DD strict à plat", "Trendelenburg", "Décubitus ventral"], "rt_dys"),
      q("y11", "dysp", "Correction des rapports (08/02/2024) : quelle échelle utiliser pour coter la dyspnée ?", ["L'EN (échelle numérique), pas l'EVA"], ["Le Glasgow", "Le Silverman", "L'ASIA"], "rt_0802"),
      q("y12", "dysp", "Le gaz cité comme diminuant la dyspnée d'effort par baisse des turbulences est :", ["L'héliox (hélium/O2)"], ["Le CO2", "Le protoxyde d'azote", "L'azote pur"], "rt_dys"),
      q("y13", "dysp", "Signes visibles d'un patient qui adopte souvent le cocher de fiacre :", ["Cals aux coudes, marque sur le front"], ["Ongles en verre de montre uniquement", "Ictère", "Œdème des paupières"], "rt_fbpco"),
      // pos
      q("o1", "pos", "En ventilation spontanée, quel poumon est le mieux ventilé ?", ["L'infra-latéral (zone déclive)"], ["Le supra-latéral", "Les deux de façon égale", "Celui du côté du cœur"], "rt_pos"),
      q("o2", "pos", "En pression positive (VNI, intubé), où va préférentiellement l'air ?", ["Vers les zones de moindre résistance (supra-latérales, antérieures en DD)"], ["Vers les zones déclives", "Uniquement dans le poumon droit", "Vers l'estomac uniquement"], "rt_cr1211"),
      q("o3", "pos", "Pourquoi la base est-elle mieux ventilée en ventilation spontanée ?", ["La pression pleurale y est moins négative : alvéoles moins étirées, plus grande variation de volume"], ["La pression pleurale y est plus négative", "Il y a plus de cils", "Le cœur la comprime"], "rt_crombin"),
      q("o4", "pos", "Patient en ventilation spontanée, hypoventilation gauche : quelles positions sont défendables ? (plusieurs réponses)", ["DL gauche (poumon gauche infra-latéral, mieux ventilé)", "DL droit (poumon gauche supra-latéral, en hyperinflation)"], ["Aucune position n'a d'effet", "Trendelenburg obligatoire"], "rt_bilans", "Les deux sont bonnes si on justifie et qu'on vérifie clinique et paramètres."),
      q("o5", "pos", "Le DL choisi n'améliore pas la SpO2 : que faire ?", ["Essayer l'autre côté (essais-erreurs) en vérifiant clinique et paramètres"], ["Insister 2 heures", "Couper l'oxygène", "Conclure qu'il ne faut plus jamais changer de position"], "rt_cr2702"),
      q("o6", "pos", "BPCO 4 intubé avec atélectasie gauche : position proposée en cours ?", ["DL droit (poumon gauche en haut, l'air sous pression y va)"], ["DL gauche", "Trendelenburg", "Décubitus ventral d'emblée"], "rt_cr2111"),
      q("o7", "pos", "Inclinaison du dossier pour prévenir les VAP chez l'intubé :", ["Au moins 30° (45° dans la littérature actuelle, 30° chez le patient neuro)"], ["0°, à plat", "10°", "90° en permanence"], "rt_prem"),
      q("o8", "pos", "Chez l'intubé, quelle kiné est proscrite pour prévenir les VAP ?", ["La kiné respiratoire abdominale (compressions abdominales, reflux)"], ["La mobilisation passive", "Les changements de position", "L'aspiration"], "rt_scj"),
      q("o9", "pos", "Pression du ballonnet recommandée (cours de réa) :", ["20 à 30 cmH2O"], ["5 cmH2O", "60 cmH2O", "100 cmH2O"], "rt_scj"),
      q("o10", "pos", "Le travail respiratoire est le plus efficace à :", ["45° de proclive (sauf obèses)"], ["DD strict", "Trendelenburg", "90° de flexion"], "rt_scj"),
      q("o11", "pos", "Quelle position du lit pour un patient hypotendu ?", ["Trendelenburg (tête en bas, retour veineux)"], ["Anti-Trendelenburg", "Fauteuil", "Assis 90°"], "rt_bilans"),
      q("o12", "pos", "Anti-Trendelenburg (tête en haut) est indiqué pour :", ["Trauma de la colonne vertébrale"], ["Hypotension", "ARDS", "Bronchiolite"], "rt_bilans"),
      q("o13", "pos", "Pourquoi l'opéré abdominal fait-il un syndrome restrictif ? (plusieurs réponses)", ["Les viscères compriment le poumon, le diaphragme remonte", "Il fait de petits volumes pour avoir moins mal"], ["Il hyperventile à grands volumes", "Son diaphragme descend"], "rt_cr1211"),
      q("o14", "pos", "Patiente obèse somnolente en salle de réveil : stratégie de positionnement ?", ["Verticaliser, stimuler, desserrer la gaine si possible"], ["La laisser à plat", "Trendelenburg prolongé", "DD strict avec sangle serrée"], "rt_l3011"),
      q("o15", "pos", "Règles à respecter à chaque changement de position (plusieurs réponses) :", ["Justifier la position", "Vérifier clinique et paramètres après", "Transmettre l'info au médecin si besoin"], ["Ne jamais réévaluer"], "rt_cr2111"),
      q("o16", "pos", "Chez l'intubé en DD, quelle zone est mieux perfusée ?", ["La zone postérieure"], ["La zone antérieure", "L'apex uniquement", "Aucune"], "rt_bilans"),
      // dv
      q("u1", "dv", "Indication du décubitus ventral :", ["ARDS avec hypoxémie profonde malgré FiO2 100 %"], ["BPCO stable au cabinet", "Bronchiolite du nourrisson", "Asthme léger"], "rt_bilans"),
      q("u2", "dv", "Pourquoi le DV améliore-t-il l'oxygénation ? (plusieurs réponses)", ["L'air sous pression va vers les zones postérieures, de moindre résistance", "Les zones postéro-inférieures restent les plus perfusées : on ventile les zones perfusées", "Moins de compression par le cœur et le médiastin"], ["Le DV supprime la perfusion"], "rt_cr2404"),
      q("u3", "dv", "Combien de personnes pour retourner un patient en DV (pratique simulée) ?", ["5"], ["1", "2", "10"], "rt_cr2111"),
      q("u4", "dv", "Quel est le rôle du kiné pendant le retournement ?", ["Gérer l'épaule pour éviter la luxation (plexus brachial)"], ["Tenir le tube", "Donner les ordres en tant que médecin", "Régler la FiO2"], "rt_cr2111"),
      q("u5", "dv", "Qui tient le tube et ne le lâche jamais pendant le retournement ?", ["Le médecin, à la tête"], ["Le kiné", "Un aide-soignant au pied", "Personne"], "rt_cr2111"),
      q("u6", "dv", "Position de la tête et des bras en DV :", ["Position du nageur (crawl) : tête tournée, un bras en flexion, l'autre le long du corps"], ["Bras en abduction 180° des deux côtés", "Tête en flexion sur la table", "Bras croisés sous le thorax"], "rt_l2103"),
      q("u7", "dv", "Pourquoi la position du nageur ?", ["Éviter les névralgies cervico-brachiales (tension du plexus brachial)"], ["Augmenter la FiO2", "Faciliter l'aspiration", "Mesurer la TA"], "rt_l2103"),
      q("u8", "dv", "Toutes les combien change-t-on la position de la tête et des bras en DV ?", ["Toutes les 2 h environ (2-3 h selon les CR)"], ["Toutes les 10 min", "Toutes les 24 h", "Jamais"], "rt_cr2111"),
      q("u9", "dv", "Complications à surveiller en DV (plusieurs réponses) :", ["Escarres aux points de contact", "Œdème de la face", "Escarre buccale due au tube"], ["Hypertrophie musculaire"], "rt_cr2111"),
      q("u10", "dv", "Durée du DV dans le protocole présenté en pratique simulée :", ["Au moins 16 h"], ["30 minutes", "2 h", "1 semaine sans interruption"], "rt_cr2111"),
      q("u11", "dv", "Comment place-t-on le matériel avant le retournement ? (plusieurs réponses)", ["Sonde urinaire vers les pieds", "Voie centrale et sonde nasogastrique vers la tête"], ["Laisser les câbles sous le patient", "Débrancher le respirateur"], "rt_cr2111"),
      q("u12", "dv", "On tourne le patient du côté :", ["Opposé aux cathéters"], ["Des cathéters", "Où est la voie centrale", "Indifférent, sans réfléchir"], "rt_l2103"),
      q("u13", "dv", "Mobilise-t-on le patient en DV selon le cours du 24/04/2025 ?", ["Non : « on ne peut pas faire plus en kiné ; on ne les mobilise pas en prone »"], ["Oui, vélo au lit", "Oui, verticalisation", "Oui, marche"], "rt_cr2404"),
      // mob
      q("m1", "mob", "Faiblesse musculaire liée à l'immobilité dès :", ["24 h"], ["1 mois", "1 semaine", "1 an"], "rt_scj"),
      q("m2", "mob", "Baisse de la synthèse protéique dès :", ["6 h"], ["6 jours", "6 semaines", "6 mois"], "rt_scj"),
      q("m3", "mob", "Perte de surface des fibres musculaires par jour en USI :", ["2 à 4 %"], ["0,1 %", "20 %", "50 %"], "rt_scj"),
      q("m4", "mob", "Que signifie RIMEL ?", ["Répétition, Intensité adaptée, Motivation, Encouragement, Ludique"], ["Repos, Immobilité, Massage, Électrothérapie, Lit", "Rééducation, Intubation, Mobilisation, Extubation, Lever", "Respiration, Inspiration, Mouchage, Expiration, Lavage"], "rt_scj"),
      q("m5", "mob", "Quels muscles cibler en priorité si peu de temps chez l'intubé ? (plusieurs réponses)", ["Quadriceps", "Triceps brachial"], ["Muscles de l'œil", "Muscles intrinsèques de la main"], "rt_cr2111"),
      q("m6", "mob", "Pourquoi faire un Glasgow dès le début chez l'intubé ?", ["Pour passer à l'actif dès que possible"], ["Pour régler le respirateur", "Pour calculer la FiO2", "Ce n'est pas utile"], "rt_cr2111"),
      q("m7", "mob", "Intérêts de la table de verticalisation (plusieurs réponses) :", ["Resocialisation", "Stimulation du système digestif", "Réduction de l'équin"], ["Forte hausse de la VO2", "Contraction musculaire intense"], "rt_scj"),
      q("m8", "mob", "Électrostimulation : fréquence pour les fibres lentes ?", ["< 50 Hz"], ["> 50 Hz", "> 1000 Hz", "Exactement 50 Hz"], "rt_scj"),
      q("m9", "mob", "Patient hypertendu : quel type d'entraînement éviter ?", ["Le statique (il influence surtout la PAM)"], ["Le dynamique", "La marche", "Le vélo"], "rt_scj"),
      q("m10", "mob", "Que dit le cours de 20-30 min de kiné par jour en USI ?", ["C'est insuffisant : le patient doit continuer le reste de la journée"], ["C'est trop", "C'est la dose optimale", "C'est interdit"], "rt_scj"),
      q("m11", "mob", "Avec un jeu (ballon), la quantité de mouvement en USI :", ["Augmente nettement (étude actimètre)"], ["Diminue", "Ne change pas", "Devient dangereuse"], "rt_scj"),
      q("m12", "mob", "Sternotomie récente : consignes pour les membres supérieurs ?", ["Exercices toujours symétriques des 2 bras"], ["Un bras après l'autre en force", "Interdiction de bouger les bras 6 semaines", "Port de charges lourdes d'un côté"], "rt_lam"),
      q("m13", "mob", "Post-chirurgie cardiaque (Lamotte) : quand la mise au fauteuil et la 1re marche dans la chambre ?", ["J2"], ["J10", "J30", "Le jour de la sortie"], "rt_lam"),
      q("m18", "mob", "Post-chirurgie cardiaque (Lamotte) : quand la 1re marche dans le couloir ?", ["J3"], ["J0", "J15", "Après la sortie"], "rt_lam"),
      q("m19", "mob", "Post-chirurgie cardiaque, fin de séjour : combien de marches d'escalier vise-t-on (Lamotte) ?", ["12 à 24 marches"], ["2 marches", "100 marches", "Aucune"], "rt_lam"),
      q("m14", "mob", "Troubles orthostatiques post-Covid : que faire ? (plusieurs réponses)", ["Verticalisation précoce", "Mise au fauteuil précoce"], ["Repos strict au lit", "Trendelenburg permanent"], "rt_cor"),
      q("m15", "mob", "Mobiliser un patient intubé avant de l'aspirer :", ["Rend l'aspiration plus efficace (déplace les sécrétions)"], ["Est contre-indiqué", "N'a aucun effet", "Provoque toujours une extubation"], "rt_cr2111"),
      q("m16", "mob", "Chez le patient désaturant, quelle précaution avec les mobilisations actives ?", ["L'actif consomme de l'O2 : adapter le débit selon la cible"], ["Couper l'O2 pendant l'exercice", "Ne jamais faire d'actif", "Faire uniquement du statique"], "rt_prem"),
      q("m17", "mob", "Quel muscle est le plus touché par l'immobilité en USI ?", ["Le quadriceps"], ["Le deltoïde", "Le diaphragme n'est jamais touché", "Les muscles de la face"], "rt_scj"),
      // imt
      q("r1", "imt", "Résistance utilisée pour l'IMT (notes de stage) :", ["15 à 40 % de la PImax"], ["80 à 100 % de la PImax", "1 % de la PImax", "200 % de la PImax"], "rt_alice"),
      q("r2", "imt", "Dosage de l'IMT :", ["5 à 15 inspirations, tous les jours"], ["100 inspirations une fois par mois", "1 inspiration par semaine", "Pendant 3 h d'affilée"], "rt_alice"),
      q("r3", "imt", "Quel bénéfice de l'IMT est cité en réa ?", ["Il améliore l'extubation"], ["Il remplace la PEEP", "Il guérit l'ARDS", "Il diminue la TA"], "rt_alice"),
      q("r4", "imt", "Après ventilation mécanique, quels patients bénéficieraient plus de l'IMT ?", ["Ceux avec une PIM > 28 cmH2O"], ["Ceux avec une PIM < 5 cmH2O", "Ceux sous curare", "Aucun"], "rt_cor"),
      q("r5", "imt", "Valeurs indicatives de la fiche MK1 (plusieurs réponses) :", ["PImax environ 100 cmH2O", "PEmax environ 150 cmH2O"], ["PImax environ 10 cmH2O", "PEmax environ 15 cmH2O"], "mk1"),
      q("r6", "imt", "Une PImax basse signifie-t-elle toujours une faiblesse musculaire ?", ["Non (emphysème, thorax rigide, réalisation du test)"], ["Oui, toujours", "Oui chez l'adulte", "Oui si mesurée au VR"], "rt_crombin"),
      q("r7", "imt", "Pourquoi sevrer vite du ventilateur ?", ["Risque d'amyotrophie du diaphragme"], ["Risque d'hypertrophie du diaphragme", "Le ventilateur augmente la force", "Pour économiser l'O2 uniquement"], "rt_cr2111"),
      q("r8", "imt", "Le paradoxe abdominal (abdomen qui rentre à l'inspiration) évoque :", ["Une paralysie du diaphragme"], ["Une hyperinflation simple", "Un asthme léger", "Un pneumothorax drainé"], "rt_crombin"),
      // edu
      q("z1", "edu", "Quel objectif d'éducation pour le drainage autogène ?", ["Que le patient le fasse seul"], ["Que le kiné le fasse à vie", "Qu'il l'arrête", "Qu'il le fasse uniquement à l'hôpital"], "rt_tkr"),
      q("z2", "edu", "Bronchectasies : fréquence d'auto-drainage citée ?", ["Toutes les 2-3 h"], ["Une fois par mois", "Une fois par an", "Jamais"], "rt_patho"),
      q("z3", "edu", "Ce qu'on dit au patient sous O2 :", ["Une cible de SpO2, pas un débit"], ["Un débit à augmenter seul jusqu'à 15 L/min", "Qu'il peut arrêter l'O2 quand il veut", "Rien"], "rt_cr2404"),
      q("z4", "edu", "BPCO GOLD 4 hospitalisé (CR 15/10/2026) : priorités (plusieurs réponses) :", ["Diminuer la dyspnée (temps expiratoire)", "Éducation à la toux", "Encombrement (ACBT)"], ["Clapping", "Bulling"], "rt_cr1510"),
      q("z5", "edu", "Renforcement proposé chez le BPCO GOLD 4 hospitalisé (plusieurs réponses) :", ["Pompe et squat", "Perroquet (membres supérieurs)"], ["Développé couché à charge maximale", "Sprint"], "rt_cr1510"),
      q("z6", "edu", "« Le gros maigrit, le maigre meurt » rappelle l'importance de :", ["L'alimentation et du poids chez le patient respiratoire"], ["La toux", "L'hydratation uniquement", "L'O2"], "rt_patho")
    ],
    patients: [
      { id: "rt_p5", nom: "Patient BPCO emphysémateux en cocher de fiacre (illustration de séance)", origine: "invente", src: "rt_fbpco", desc: "Cas construit avec les données du cours : assis penché en avant, avant-bras sur les cuisses, lèvres pincées, thorax en tonneau, dyspnée.", attrs: { tonneau: true, levres: true, dyspnee: true, flexion: true } },
      { id: "rt_p6", nom: "Patient intubé curarisé en ARDS, avant retournement en décubitus ventral (pratique simulée 21/11/2024)", origine: "cours", src: "rt_cr2111", desc: "FiO2 100 %, hypoxémie profonde ; voie centrale, sonde urinaire, sonde nasogastrique ; risque d'escarres et de luxation d'épaule.", attrs: { intube: true, cyanose: true, escarre: ["sacrum", "talonD", "talonG"] } },
      { id: "rt_p7", nom: "Patient post-chirurgie cardiaque à J2, lever et marche (cas d'entraînement)", origine: "invente", src: "rt_lam", desc: "Cas construit avec le cours de Lamotte : sternotomie, lunettes O2, premiers pas au déambulateur.", attrs: { o2: "lunettes", aide: "deamb", cicatrices: [{ zone: "thorax", recent: true, horiz: false, note: "sternotomie" }] } }
    ],
    cas: [
      { id: "rt_c5", origine: "cours", src: ["rt_cr2111"], patient: "rt_p6", titre: "Réa : BPCO 4 intubé avec atélectasie gauche, puis passage en décubitus ventral",
        fiche: "Patient BPCO 4 en réanimation, intubé, ventilé, sédaté. Atélectasie gauche à la radio, désaturation. Plus tard, malgré FiO2 100 %, l'hypoxémie persiste et l'équipe décide un décubitus ventral.",
        etapes: [
          { type: "choix", titre: "Atélectasie gauche : positionnement", consigne: "Coche les gestes justes.", src: "rt_cr2111", items: [
            { t: "DL droit : le poumon gauche en haut reçoit l'air sous pression positive", ok: true },
            { t: "Mobiliser (même en passif) avant d'aspirer", ok: true },
            { t: "Aspirer en remontant, pas plus loin que la carène", ok: true },
            { t: "AFE vigoureuses sur le thorax de l'intubé", ok: false, why: "Pas de techniques manuelles de désencombrement chez l'intubé (gênent le respirateur)." },
            { t: "Si rien ne change : radio (intubation sélective ?) et prévenir le médecin (bouchon muqueux, fibroscopie)", ok: true },
            { t: "Parler d'« aération » du poumon", ok: false, why: "Chez l'intubé, on parle d'amélioration de la ventilation." }
          ] },
          { type: "choix", titre: "Retournement en DV", consigne: "Coche les étapes justes.", src: "rt_cr2111", items: [
            { t: "5 personnes : médecin au tube, kiné à l'épaule, 2 de chaque côté, un team leader", ok: true },
            { t: "Sonde urinaire vers les pieds, voie centrale et SNG vers la tête", ok: true },
            { t: "Le kiné protège l'épaule (main derrière l'épaule) au passage en latéral", ok: true },
            { t: "Position du nageur, changer tête et bras toutes les 2 h", ok: true },
            { t: "Laisser le patient en DV 30 min puis le remettre en DD", ok: false, why: "Le protocole prévoit au moins 16 h." },
            { t: "Mobiliser activement le patient pendant le DV", ok: false, why: "Il est curarisé ; on ne le mobilise pas en prone." },
            { t: "Surveiller escarres, œdème de la face, pression du ballonnet", ok: true }
          ] },
          { type: "lecture", titre: "Correction", html: "<p>Atélectasie gauche chez l'intubé : DL droit (en pression positive l'air va vers le poumon supra-latéral), mobilisation avant l'aspiration, aspiration en remontant ; si la SpO2 ne change pas : intubation sélective ? bouchon muqueux ? passer l'info au médecin. Décubitus ventral : 5 personnes, team leader, le kiné gère l'épaule (risque de luxation et de lésion du plexus brachial), position crawl, changer tête et bras toutes les 2 h, au moins 16 h, escarres et œdèmes à surveiller.</p>" }
        ] },
      { id: "rt_c6", origine: "invente", src: ["rt_dys", "rt_fbpco", "rt_cr0110"], patient: "rt_p5", titre: "Choix de technique : BPCO dyspnéique au repos, que proposer ?",
        fiche: "Cas d'entraînement : patient BPCO emphysémateux de 68 ans, dyspnée 6/10 au repos, assis au bord du lit, lèvres pincées, pas d'encombrement à l'auscultation, SpO2 91 % sous 1 L/min, cible 88-92 %.",
        etapes: [
          { type: "anamnese", titre: "Anamnèse", consigne: "Choisis les questions utiles, dans l'ordre.", items: [
            { q: "Depuis quand êtes-vous plus essoufflé ? Qu'est-ce qui vous soulage ?", r: "Depuis 2 jours ; il se sent mieux penché en avant.", p: 1 },
            { q: "Toussez-vous ? Crachez-vous ?", r: "Peu, pas d'expectoration aujourd'hui.", p: 1 },
            { q: "Avez-vous pris votre bronchodilatateur ?", r: "Pas encore ce matin.", p: 1 },
            { q: "Quel est votre plat préféré ?", r: "Sans intérêt ici.", p: 3 }
          ] },
          { type: "choix", titre: "Traitement", consigne: "Coche les moyens adaptés.", src: "rt_dys", items: [
            { t: "Rassurer, calmer, expliquer", ok: true },
            { t: "Position en cocher de fiacre (avant-bras sur les cuisses ou une table)", ok: true },
            { t: "Lèvres pincées et Te > Ti", ok: true },
            { t: "Ventilateur ou air frais sur le visage", ok: true },
            { t: "Bronchodilatateur prescrit avant la séance", ok: true },
            { t: "Le coucher en DD strict pour diminuer l'hyperinflation", ok: false, why: "Le DD réduit l'hyperinflation mais pas la dyspnée et il n'est pas choisi spontanément (Perez-Bogerd 2009)." },
            { t: "ELTGOL de 10 manœuvres", ok: false, why: "Pas d'encombrement et patient dyspnéique : contre-indication." },
            { t: "Monter l'O2 pour viser 98 %", ok: false, why: "BPCO : cible 88-92 %." }
          ] },
          { type: "lecture", titre: "À retenir", html: "<p>Dyspnée du BPCO sans encombrement : pas de désencombrement ; on soulage (rassurer, cocher de fiacre, lèvres pincées, Te &gt; Ti, air frais V2-V3, vibrations douces, bronchodilatateur prescrit) puis on prépare la revalidation. L'O2 ne soulage que l'hypoxémique et la cible reste 88-92 %.</p>" }
        ] },
      { id: "rt_c7", origine: "invente", src: ["rt_lam", "rt_post"], patient: "rt_p7", titre: "Choix de technique : J2 post-chirurgie cardiaque, que faire aujourd'hui ?",
        fiche: "Cas d'entraînement : homme de 66 ans, pontage par sternotomie, J2, lunettes 2 L/min, toux faible, ventilation superficielle, a fait le spiromètre en pré-op.",
        etapes: [
          { type: "choix", titre: "Séance du jour", consigne: "Coche les gestes justes.", src: "rt_lam", items: [
            { t: "Spirométrie incitative : viser environ 30 % des valeurs pré-op à J2", ok: true },
            { t: "Toux assistée, main ou coussin sur la cicatrice", ok: true },
            { t: "Mise au fauteuil et 1re marche dans la chambre", ok: true },
            { t: "Exercices de bras symétriques", ok: true },
            { t: "KR en décubitus latéral avec pressions unilatérales fortes", ok: false, why: "À éviter après sternotomie." },
            { t: "Exiger 80 % de la CV dès J2", ok: false, why: "Objectif de fin de séjour (70-80 %), pas de J2." },
            { t: "Pause télé-inspiratoire si désaturation", ok: true }
          ] },
          { type: "lecture", titre: "À retenir", html: "<p>Post-chirurgie cardiaque (Lamotte) : J0-J1 toux assistée, AFE, expectoration en demi-assis, mobilisations ; J2 fauteuil et 1re marche dans la chambre ; J3 couloir ; J5 marche libre 5-6 fois par jour ; fin de séjour escaliers ; IS à ± 30 % à J2, 40-50 % à J3, 50-60 % à J5, 70-80 % en fin de séjour ; sternotomie : bras symétriques, pas de DL ni de pressions unilatérales importantes.</p>" }
        ] }
    ]
  };

  // =====================================================================
  // FICHE 3 : REVALIDATION RESPIRATOIRE ET RÉENTRAÎNEMENT À L'EFFORT
  // =====================================================================
  const reval = {
    id: "rt_reval", cell: "respi", titre: "Revalidation respiratoire et réentraînement à l'effort (cours de la cellule respi)", court: "Revalidation respi",
    statut: "Fiche « cours » construite surtout à partir du cours de réadaptation de M. Lamotte (épreuve d'effort, TM6, prescription, intervalles, renforcement), de la synthèse BPCO (Langer 2009, Casaburi 2009, Garcia-Aymerich 2006), de la fiche MK1, des synthèses Covid long et Coronavirus, des rapports de stage et des CR. Les grades des échelles mMRC et Sadoul et les seuils de BODE ne sont pas détaillés dans les supports.",
    resume: [
      "But : diminuer la dyspnée, augmenter la tolérance à l'effort et la qualité de vie ; programme pluridisciplinaire (entraînement, éducation, sevrage tabagique, nutrition, oxygénothérapie, aérosols).",
      "Chez le BPCO, l'effort est limité dans <b>70 % des cas par la fatigue périphérique et/ou la dyspnée</b> ; la <b>force musculaire périphérique est un très bon facteur pronostique</b>.",
      "Bilan initial : anamnèse, dyspnée (Borg ou EN en aigu, mMRC ou Sadoul en chronique), <b>épreuve d'effort / ergospirométrie</b> (gold standard), <b>TM6</b>, tests fonctionnels (lever de chaise 30 s, TUG, escaliers), force (PImax, préhension), qualité de vie (VQ11).",
      "<b>TM6</b> : couloir de 25 à 35 m, test non encouragé, 2-3 tests d'habituation, temps signalé à 2 et 4 min, FC, SpO2 et Borg à 0, 6 et +2 min ; avec ou sans O2 ; très bon test de suivi.",
      "Endurance (Langer 2009) : <b>50-60 % de la VO2max, Borg 5-6/10, 20 à 60 min, 3 à 5 fois/semaine</b>. Lamotte : FC à <b>70-85 % de la FCmax atteinte à l'épreuve d'effort</b> (220 - âge trop aléatoire chez le malade).",
      "<b>Interval training</b> : aussi efficace que l'endurance à travail total égal ; 30-60 s à 90-100 % de la VO2max, ratio 1:2 (Langer) ; Lamotte : 2 min intenses / 4 min faciles, progression 2/4, 2/3, 2/2, 1/1.",
      "Fréquence idéale <b>3 séances/semaine</b> (entretien 2) ; <b>20 séances minimum</b> ; 50 % du bénéfice est perdu en 3 mois d'inactivité.",
      "Renforcement : 2-3 fois/semaine, <b>60-80 % de la 1RM, 8-15 répétitions</b> (Langer) ; 3 séries, 48 h de récupération par groupe ; <b>éviter impérativement le Valsalva</b>.",
      "Électrostimulation : surtout chez le BPCO amyotrophié qui ne peut se déplacer (MK1) ; courant mixte (&lt; 50 Hz et &gt; 50 Hz).",
      "<b>O2 à l'effort</b> seulement chez l'hypoxémique (SpO2 90 %) ; si le patient désature à la marche : augmenter le débit prescrit, prévoir des pauses (chaises), masque par-dessus les lunettes.",
      "Red flags (Coronavirus) : FR de repos &gt; 22, SpO2 &lt; 90 % (pas d'actif), douleur thoracique, malaise, cyanose, confusion, respiration paradoxale : arrêt et avis médical ; chute de SpO2 &gt; 4 % : adapter l'intensité.",
      "Activité physique : marche ou vélo <b>≥ 2 h/semaine = 30 à 40 % d'hospitalisations et de mortalité respiratoire en moins</b> (Garcia-Aymerich 2006)."
    ],
    pro: [
      { id: "indic", titre: "1. Indications, objectifs et organisation", src: ["rt_lam", "rt_bpco", "mk1", "rt_patho", "rt_covl", "rt_cor", "rt_scj"], html:
        `<p><b>Indications</b> : BPCO (dès le stade GOLD II selon la fiche MK1, avec les bronchodilatateurs de longue durée), insuffisance respiratoire chronique, fibrose, mucoviscidose, bronchectasies, post-réanimation (ARDS, post-Covid), Covid long, post-chirurgie thoracique et cardiaque, déconditionnement. Pour chaque pathologie : voir sa fiche.</p>
        <p><b>Constat de Lamotte</b> (pneumologie) : la KR est déjà bien ancrée, la réadaptation physique s'est développée depuis environ 20 ans (sauf muco) ; utilité certaine mais <b>sélection des patients</b> ; nécessité d'<b>équipes pluridisciplinaires</b> (nutrition, aérosols, arrêt du tabac) ; dans <b>70 % des cas (BPCO)</b>, l'épreuve d'effort est limitée par la <b>fatigue périphérique et/ou la dyspnée</b> ; la <b>force musculaire périphérique est un très bon facteur pronostique</b> (Marquis 2002) ; les bénéfices sont <b>intensité-dépendants</b>.</p>
        <p><b>Muscle du BPCO</b> (Casaburi 2009, Langer 2009) : fonction musculaire fréquemment altérée ; faiblesse liée à l'inflammation systémique et au stress oxydatif ; testostérone plus basse ; l'hypoxie chronique réduit la production de force ; baisse de la section musculaire et de la force du grand pectoral, du grand dorsal et du quadriceps ; la <b>fatigue musculaire est la première restriction à l'exercice</b>, plus que la limitation ventilatoire. Les corticoïdes au long cours ajoutent amyotrophie et ostéoporose : seul le renforcement restaure la masse musculaire et la densité osseuse (Braith 2003).</p>
        <p><b>Objectifs</b> : diminuer la dyspnée et la fatigue ; augmenter la tolérance à l'effort et l'autonomie ; améliorer la qualité de vie ; diminuer les exacerbations et les hospitalisations ; rendre le patient acteur (éducation, activité physique durable).</p>
        <p><b>Phases</b> (modèle de réadaptation de Lamotte) : <b>phase 1</b> à l'hôpital (limiter les effets de l'alitement : muscle environ -1 %/jour, os -1 %/semaine, VO2max -1 à 2 %/jour ; KR, mobilisation, parfois vélo à 30 W) ; <b>phase 2</b> en centre, cabinet ou domicile ; <b>phase 3</b> entretien. Seuls 22 % des patients éligibles accèdent à la réadaptation en Europe.</p>
        <p><b>Composantes</b> (synthèse Pathologies) : programme d'entraînement à l'effort (intensité, fréquence, durée), éducation thérapeutique, sevrage tabagique, nutrition, oxygénothérapie de longue durée (au moins 16 h/24 si indiquée).</p>
        <p><b>Abord en réa</b> (cours de réa) : examen ABC : A airway (encombrement), B breathing (dyspnée, FR, amplitude), <b>C capacity of exercise</b> (6MWT, lever de chaise).</p>` },

      { id: "bilan", titre: "2. Bilan initial : effort, tests fonctionnels, échelles", src: ["rt_lam", "rt_covl", "rt_rbpco", "rt_rdysp", "rt_bilans", "rt_dys", "rt_cr1510", "rt_0802", "rt_crombin"], html:
        `<p><b>Anamnèse orientée</b> : dyspnée (depuis quand, à quel effort, échelles), toux et expectorations, exacerbations (nombre, hospitalisations), médicaments (bronchodilatateur avant l'effort ?), O2 (débit, heures/jour, déambulation), tabac (paquets-années), poids et appétit, AVJ, escaliers, chambre à l'étage, activité physique, moral, objectifs du patient.</p>
        <p><b>Dyspnée</b> : aiguë et pendant l'effort : <b>Borg</b>, EVA ou <b>EN</b> (correction des rapports : « toujours EN et pas EVA ») ; chronique : <b>mMRC</b>, <b>Sadoul</b>, nombre d'oreillers ; en urgence : simple échelle 0-10 et son évolution (Sadoul et St George ne servent pas aux urgences).</p>
        <p><b>Épreuve d'effort et ergospirométrie</b> (Lamotte) : l'ergospirométrie est le <b>gold standard</b> : en plus de l'épreuve simple, elle donne VO2, VCO2, QR et met en évidence le facteur limitant ; idéalement <b>8 à 12 min</b>, toujours avec le traitement habituel. Limitation pulmonaire : on utilise normalement 45 à 75 % de sa ventilation maximale (VMM estimée par <b>VEMS × 40</b>) ; désaturation à l'effort alors qu'il reste de la capacité. Elle sert à prescrire l'intensité (FCmax, charge).</p>
        <p><b>Test de marche de 6 minutes</b> (voir test « TM6 ») : couloir aller-retour de 25 à 35 m, conditions standardisées ; test non encouragé ; 2-3 tests d'habituation ; temps annoncé à 2 min, 4 min et stop ; avec ou sans O2 ; FC, SpO2 et Borg à 0, 6 et +2 min (ou en continu). Il est « loin d'être sous-maximal » chez le malade, sert à programmer l'entraînement et est surtout un <b>très bon test de suivi</b>. Insuffisant cardiaque : &lt; 350 m = mortalité à 1 an de 50 %. Norme utilisée dans les rapports : 482 m chez la femme. Ne pas le faire dehors par temps venteux ni sans la place.</p>
        <p><b>Tests fonctionnels</b> : lever de chaise 30 s (norme des rapports : 13), flexions de coude 30 s avec haltère (norme 13), montées de genoux 2 min (norme 69), TUG (norme 7 s), escaliers, 1 min sit-to-stand (Covid long : au moins 5 levers pour être interprétable), test de marche navette (ISWT), TS6, Berg, Tinetti, SPPB, force de préhension. Tests validés de Lamotte : chaise de 43 cm bras croisés, 6 m à reculons, 11 marches de 16 cm, 400 m ; à réaliser 3 fois, le meilleur compte.</p>
        <p><b>Respiratoire</b> : FR, SpO2 au repos et à l'effort, auscultation, ampliation thoracique (périmétrie), PImax/PEmax, spirométrie incitative (estimation de la CV), EFR (VEMS, CV).</p>
        <p><b>Qualité de vie</b> : questionnaire BPCO VQ11 (rapport de stage : 30/55 = mauvaise QV) ; St George cité. <b>Index BODE</b> (mortalité du BPCO) : Body mass index, Obstruction (VEMS), Dyspnée, Exercice (6MWT).</p>
        <p><b>Covid long</b> : SpO2 &lt; 96 % au repos (patient sans antécédent respiratoire) : référer ; si SpO2 &gt; 95 % : chercher une désaturation à l'effort (1minSTS) ; SpO2 &lt; 96 % à l'effort : référer. Rechercher aussi les signes d'hyperventilation et la fatigue (Chalder).</p>` },

      { id: "presc", titre: "3. Prescrire l'intensité : FITT, FC, Borg, SpO2", src: ["rt_bpco", "rt_lam", "rt_covl", "rt_cor", "rt_scj"], html:
        `<p><b>FITT</b> : Fréquence, Intensité, Temps (durée), Type d'exercice. (Acronyme hors cours ; chaque paramètre est donné dans les supports.)</p>
        ${T([["Fréquence", "3 à 5 fois/semaine (Langer 2009) ; idéal 3 séances/semaine, entretien 2 (Lamotte) ; 1-2 = petits bénéfices ; 4-7 = risque de blessure ou de surentraînement"], ["Intensité", "50-60 % de la VO2max, Borg 5-6/10 (Langer) ; FC 70-85 % de la FCmax atteinte à l'épreuve d'effort (70-90 % sur ergomètres divers) (Lamotte)"], ["Temps", "20 à 60 min (Langer) ; <b>20 séances minimum</b> (Lamotte) : +20 % en 20 séances, +30 % en 45 séances"], ["Type", "Marche, tapis, vélo, rameur, escaliers ; continu ou intervalles ; + renforcement"]], ["Paramètre", "Repères des supports"])}
        <p><b>Repères d'intensité</b> :</p>
        <ul><li><b>FC</b> : bon paramètre pour estimer la VO2 (relation linéaire à l'effort) ; mais la formule <b>220 - âge est « beaucoup plus aléatoire »</b> chez le malade (bêtabloquants, décompensation, perte de force) : se baser sur la FCmax de l'épreuve d'effort.</li>
        <li><b>Échelle de Borg</b> (dyspnée ou difficulté) : CR10 (0-10) avec cible 5-6/10 chez le BPCO ; échelle RPE 6-20 dans la fiche Covid long (cibles par phase de 6-8 à &gt; 15). Ne pas mélanger les deux échelles.</li>
        <li><b>SpO2</b> : à surveiller en continu chez le patient qui désature.</li>
        <li><b>Test de la parole</b> : en reprise post-Covid, Borg ≤ 3/10, l'intensité permet de parler mais pas de chanter.</li></ul>
        <p><b>Structure d'une séance</b> (Lamotte) : échauffement, partie principale (<b>2/3 à 3/4 du temps en dynamique</b>, le reste en renforcement segmentaire), retour au calme (étirements, relaxation).</p>
        <p><b>Haute ou modérée</b> : la haute intensité apporte des bénéfices physiologiques supérieurs mais beaucoup de patients ne peuvent pas la tenir ; l'entraînement modéré (50-60 % de la VO2max, Borg 5-6/10) a des effets sur la qualité de vie comparables (Langer 2009).</p>
        <p><b>Dose</b> (Lamotte, cardio) : 1500-2000 kcal/semaine ; séance type 200-400 kcal ; marche environ 1 kcal/kg/km ; 20-30 min de marche par jour plus de 5 fois/semaine.</p>
        <p><b>En USI</b> : intensité adaptée : demander au patient si c'est trop dur ou trop facile, observer sa respiration ; la VO2 est le témoin du recrutement musculaire.</p>` },

      { id: "endur", titre: "4. Endurance continue et interval training", src: ["rt_bpco", "rt_lam", "rt_dys", "rt_rdysp"], html:
        `<p><b>Endurance</b> : la plupart des études montrent des effets positifs sur la capacité d'exercice, la qualité de vie et la dyspnée d'effort (synthèse BPCO). Prescription : <b>50-60 % de la VO2max, Borg 5-6/10, 20-60 min, 3-5 fois/semaine</b> (Langer 2009) ; ou FC 70-85 % de la FCmax de l'EE (Lamotte).</p>
        <p><b>Interval training (IT)</b> : première approche en 1982 chez des <b>insuffisants respiratoires</b> (Gimenez), puis nombreuses études chez le BPCO.</p>
        <ul><li><b>Intérêt</b> : intensités supérieures, travail des métabolismes aérobie et anaérobie, volume de travail supérieur à temps égal, <b>moins lassant</b> ; moins de dyspnée car la ventilation n'a pas le temps de monter autant pendant les phases courtes.</li>
        <li><b>Langer 2009</b> : effets similaires à l'endurance quand la même quantité totale de travail est faite ; <b>30-60 s à 90-100 % de la VO2max, ratio 1:2</b>.</li>
        <li><b>Lamotte</b> : rapport intense/facile en général <b>1/2</b> : 2 min à 80-90 % / 4 min à 60-70 %, ou 1 min à 90 % / 2 min à 60-70 % (autre : 1 min à 100 % / 4 min à 50 %) ; <b>progression en réduisant la récupération</b> : 2/4, 2/3, 2/2, 1/1.</li></ul>
        <p>La revalidation et l'interval training sont aussi des traitements de la dyspnée (Casaburi 2009, liste de stage réa). Le tiotropium pris une fois par jour améliore la dyspnée d'effort et l'endurance (Casaburi 2009).</p>
        <p><b>Exemples des rapports</b> : marche sur tapis (incliné), vélo, rameur ; long terme : tabata, HIIT, reprise de la natation ou de la marche (patiente BPCO très active auparavant).</p>
        <p><b>Muco</b> : 30 min de vélo équivalent à une séance de désencombrement (notions fondamentales).</p>` },

      { id: "renfo", titre: "5. Renforcement musculaire et électrostimulation", src: ["rt_bpco", "rt_lam", "mk1", "rt_scj", "rt_cr1510", "rt_rbpco", "rt_cor"], html:
        `<p><b>Pourquoi</b> : la fatigue périphérique est la cause d'arrêt dans 86 % des cas en réadaptation cardiaque (Ades, cours de Lamotte) ; un entraînement qui ne vise pas la force est « voué à l'échec » dans les maladies chroniques. Chez le BPCO, le renforcement améliore la force et la capacité d'exercice ; les exercices de bras avec poids libres améliorent la dyspnée et la fatigue dans les activités qui sollicitent les bras (Langer 2009). Renforcement + endurance &gt; endurance seule.</p>
        ${T([["Langer 2009 (BPCO)", "2-3 fois/semaine, <b>60-80 % de la 1RM, 8-15 répétitions</b>"], ["Lamotte : charges", "Force &gt; 80 % CMV (6-8 rép.) ; puissance 60-80 % (8-15) ; résistance 40-60 % (15-30) ; endurance &lt; 40 % (&gt; 30) ; patients cardio-vasculaires limités à la 2e modalité"], ["Lamotte : séries", "3 séries ; charge optimale 60-70 % de la 1RM ; récupération entre séries ≥ 1 min (60-90 s) ; 48 h de récupération et 3 séances/semaine par groupe ; 2/3 endurance, 1/3 puissance ; suivi d'assouplissements"], ["Sujet âgé (Lamotte)", "Haute intensité plus bénéfique et pas plus dangereuse ; grands groupes MS, MI, tronc ; 2-3 fois/semaine, 2-3 séries ; supervision ; élastiques seuls = bénéfices réduits"]], ["Source", "Prescription"])}
        <p><b>Respiration pendant l'effort</b> : <b>éviter impérativement le Valsalva</b> (il augmente la pression intrathoracique, diminue la précharge et augmente la postcharge) ; efforts au-delà de 80 % de la CMV pratiquement impossibles sans Valsalva ; expirer pendant la phase active.</p>
        <p><b>Exercices cités</b> : BPCO GOLD 4 hospitalisé : proclive, pompe, squat, perroquet (MS) (CR 15/10/2026) ; rapports : chaise contre le mur, squats, fentes, steps, assis-debout, haltères, élastiques, gainage ; escaliers en augmentant progressivement le nombre de marches (endurance du quadriceps).</p>
        <p><b>Statique ou dynamique</b> : si HTA, préférer le dynamique (le statique fait monter la PAM).</p>
        <p><b>Électrostimulation</b> : efficace surtout chez le <b>BPCO amyotrophié qui ne peut pas se déplacer</b> (fiche MK1) ; en USI, adjuvant : &lt; 50 Hz fibres lentes, &gt; 50 Hz fibres rapides, donc courant mixte ; une étude avec et sans courant ne montre pas de différence (effet « rappel au patient ») (cours de réa) ; post-Covid : adjuvant du renforcement global.</p>
        ${HC("la synthèse ne donne pas de protocole d'électrostimulation (durée des séances, nombre de semaines).")}` },

      { id: "o2", titre: "6. Oxygène et bronchodilatateurs pendant l'effort", src: ["mk1", "rt_fbpco", "rt_bilans", "rt_msp25", "rt_cor", "rt_bk2", "rt_cr2404"], html:
        `<p><b>Qui oxygéner à l'effort</b> : seulement le patient <b>hypoxémique</b> ; seuil d'administration : SpO2 90 % (fiche MK1 ; fiche BPCO : PaO2 &lt; 60 mmHg). L'O2 diminue alors la dyspnée d'effort. Cible chez le BPCO : <b>88-92 %</b>.</p>
        <p><b>Le patient désature à la marche</b> (BPCO en pneumo, 6 L/min aux lunettes, SpO2 88 % au repos) : aurait-on pu anticiper ? <b>Augmenter le débit d'O2</b> (selon la prescription), <b>prévoir des temps de pause avec des chaises</b> dans le couloir, <b>mettre un masque par-dessus les lunettes</b> pour diminuer les fuites (MSP respi 2024-25). Lunettes bas débit : débit maximal 6 L/min, mais « ce n'est pas 15-20 min à un débit supérieur à 6 L/min qui va forcément créer des lésions » si le patient désature pendant la marche.</p>
        <p><b>Marcher avec un patient sous Optiflow</b> (60 L/min, FiO2 100 %) : lunettes bas débit sur une bouteille à 15 L/min et, par-dessus, un masque à réservoir à 15 L/min sur une autre bouteille ; s'il devient dyspnéique : l'asseoir, débit à fond, contrôler la saturation en direct, demander de l'aide.</p>
        <p><b>TM6 sous O2</b> : cas BPCO du cours 2 : TM6 sous 4 L aux lunettes, désaturation à 85 % : augmenter le débit jusqu'à une saturation correcte.</p>
        <p><b>Covid</b> : SpO2 &lt; 90 % = contre-indication aux exercices actifs (discuter une O2 pendant les exercices) ; chute de SpO2 &gt; 4 % par rapport au repos pendant l'exercice : adapter l'intensité et donner l'O2 si prescrit.</p>
        <p><b>Bronchodilatateurs</b> : les prendre <b>avant et pendant l'exercice</b> pour diminuer les résistances et l'air trapping (BK2) ; le tiotropium améliore l'endurance (voir fiche médicaments).</p>
        <p><b>Autres aides</b> : ventilateur sur le visage (V2-V3) pendant la séance (fiche MK1), pauses, lèvres pincées, VNI à l'effort citée dans les traitements de la dyspnée.</p>` },

      { id: "arret", titre: "7. Surveillance et critères d'arrêt", src: ["rt_lam", "rt_cor", "rt_covl", "rt_scj", "rt_fbpco"], html:
        `<p><b>Pendant chaque séance</b> : FC, SpO2, Borg (dyspnée et fatigue), FR, TA si possible, signes cliniques ; ne faire de l'exercice que si le patient se sent rétabli de la veille, sans nouveau symptôme (fiche Covid long).</p>
        <p><b>Red flags de rééducation</b> (synthèse Coronavirus) :</p>
        <ul><li>Polypnée de repos <b>&gt; 22 cpm</b>.</li>
        <li><b>SpO2 &lt; 90 %</b> : contre-indication aux exercices actifs (discuter une oxygénothérapie pendant les exercices).</li>
        <li>Pendant la séance : oppression ou douleur thoracique, essoufflement, malaise ou maux de tête, vision trouble, palpitations, sueurs, cyanose, confusion ou impossibilité de parler, <b>respiration paradoxale</b> : <b>arrêt immédiat</b> et avis médical.</li>
        <li><b>Baisse de SpO2 &gt; 4 %</b> par rapport au repos : adapter l'intensité, O2 si prescrit.</li></ul>
        <p><b>Critères d'arrêt de l'épreuve d'effort</b> (Lamotte) : hémodynamiques (sous-décalage ST, troubles sévères du rythme ou de la conduction, réponse tensionnelle inadéquate) ; respiratoires : <b>consommation de la réserve respiratoire (V'E ≈ VEMS × 40)</b> chez le BPCO sévère, <b>SpO2 ≤ 75 %</b> (BPCO sévère, HTAP) ; cliniques : pâleur, sueurs profuses, fatigue des jambes, inconfort respiratoire, appréhension croissante, motivation.</p>
        <p><b>Air trapping à l'effort</b> : arrêter ou diminuer l'exercice pour faire baisser la FR (fiche BPCO).</p>
        <p><b>Sécurité</b> (Lamotte) : risque en réadaptation de 1 arrêt cardiaque pour 112 000 h-patient, 1 infarctus pour 294 000 h-patient, 1 décès pour 784 000 h-patient ; la salle de fitness est plus risquée qu'un centre de réadaptation ; 18 arrêts cardiaques sur 21 réanimés avec succès en salle de réadaptation.</p>
        <p><b>Covid long</b> : avis médical pour tout essoufflement anormal pour un niveau d'activité donné ou retour de symptômes (température, léthargie, douleur thoracique) ; surveiller l'humeur.</p>` },

      { id: "prog", titre: "8. Programmes particuliers : Covid long, post-Covid, post-réa, post-op", src: ["rt_covl", "rt_cor", "rt_r4", "rt_lam", "rt_scj", "rt_patho"], html:
        `<p><b>Covid long</b> (fiche fullphysio 2021, échelle RPE 6-20) : réentraînement &gt; 3 fois/semaine, au cabinet et à domicile, selon la tolérance et les symptômes.</p>
        ${T([["1", "Préparation : repos, exercices respiratoires, étirements, équilibre, marche douce, relaxation, éducation", "6-8", "Après 14 jours d'effort minimal"], ["2", "Faible intensité : marche, yoga léger, tâches légères ; +10-15 min/jour", "6-11", "Après 7 jours et si 30 min de marche à RPE 11"], ["3", "Aérobie et musculaire modérés : ex. 2 intervalles de 5 min séparés d'une récupération, +1 intervalle/jour", "12-14", "Après 7 jours, si séance de 30 min et rétabli après 1 h"], ["4", "Modéré avec coordination et compétences fonctionnelles ; 2 jours d'entraînement, 1 jour de repos", "12-14", "Après 7 jours et fatigue normale"], ["5", "Retour à un rythme d'exercices régulier", "&gt; 15", "Selon la tolérance"]], ["Phase", "Contenu", "RPE", "Passage à la suivante"])}
        <p><b>Post-Covid, reprise d'activité</b> (synthèse Coronavirus) : faible intensité <b>1-3 MET</b>, <b>Borg ≤ 3/10</b> (permet de parler mais pas de chanter), 2 fois/jour, 1 h après le repas, 15-45 min (en intermittent pour les sujets fragiles) ; équilibre et transferts essentiels ; télé-rééducation possible ; programme ciblé endurance parfois nécessaire.</p>
        <p><b>Post-réanimation, patient trachéotomisé post-Covid</b> (RESPI4) et post-ARDS : rééducation comme un ARDS (mobilisation précoce, verticalisation, fauteuil, marche, renforcement) ; formes moins sévères : comme un déconditionnement.</p>
        <p><b>Post-chirurgie cardiaque</b> (Lamotte) : vélo en salle à J6 pour les pontés si pas de trouble du rythme depuis 24-48 h, Hb &gt; 10, pas d'infarctus per-opératoire, FC de repos &lt; 100 ; valvulaires : en principe non ; réadaptation 4 semaines après un pontage classique, 4-6 semaines pour les valvulaires.</p>
        <p><b>Muco</b> : activité physique associée à la kiné ; DA et instruments pour l'autonomie (voir fiche désencombrement).</p>` },

      { id: "edu", titre: "9. Éducation thérapeutique, activité physique et suivi", src: ["rt_bpco", "rt_lam", "rt_rbpco", "rt_rdysp", "rt_med", "rt_patho", "rt_cr0110"], html:
        `<p><b>Activité physique</b> (Garcia-Aymerich, Thorax 2006, cohorte de 2386 BPCO sur 20 ans) : une AP moyenne ou élevée est associée à moins d'hospitalisations et à une meilleure survie ; <b>marche ou vélo ≥ 2 h/semaine = 30 à 40 % de risque en moins</b> d'admission pour BPCO et de mortalité respiratoire.</p>
        <p><b>Maintien</b> : <b>50 % du bénéfice acquis en 5 mois est perdu en 3 mois d'inactivité</b> (Lamotte) : entretien 2 séances/semaine, programme d'auto-rééducation à domicile, activité régulière choisie par le patient.</p>
        <p><b>Contenu de l'éducation</b> (rapports et cours) :</p>
        <ul><li>Tabac : arrêt indispensable pour préserver la fonction respiratoire.</li>
        <li>Hydratation : au moins 1,5 à 2 L/jour pour hydrater les sécrétions.</li>
        <li>Nutrition : chez le BPCO, un IMC bas est associé à une mortalité plus élevée et l'état nutritionnel est lié à la fréquence des exacerbations ; avertir du risque de perte de poids.</li>
        <li>Connaissance de la maladie : facteurs de risque, traitement, signes d'exacerbation, quand consulter.</li>
        <li>Médicaments : technique d'inhalation, bronchodilatateur avant l'effort, observance (voir fiche médicaments).</li>
        <li>Gestion de la dyspnée : positions, lèvres pincées, pauses, économie d'énergie.</li>
        <li>Désencombrement autonome (DA, PEP) chez l'hypersécrétant ; vaccination citée dans la fiche MK1 (grippe dès le stade I).</li>
        <li>Kinésiophobie : sécuriser, refamiliariser aux escaliers, montrer au patient sa force.</li></ul>
        <p><b>Suivi</b> : réévaluer avec les mêmes tests (TM6, lever de chaise, Borg, VQ11) pour objectiver les progrès ; montrer au patient qu'il progresse diminue aussi la dyspnée (facteurs psycho-affectifs).</p>
        <p><b>Exemple de plan</b> (rapport BPCO stade II, cabinet) : court terme : éducation (poids), maintien d'une activité régulière (marche), réentraînement (tapis, vélo), endurance dans les escaliers et du quadriceps ; long terme : maintenir et augmenter l'intensité et la durée.</p>` }
    ],
    qcm: [
      // indic
      q("g1", "indic", "Chez le BPCO, l'épreuve d'effort est limitée dans 70 % des cas par :", ["La fatigue périphérique et/ou la dyspnée"], ["Le cœur uniquement", "La douleur articulaire", "La température"], "rt_lam"),
      q("g2", "indic", "Quel est un très bon facteur pronostique chez le BPCO selon Lamotte ?", ["La force musculaire périphérique"], ["La couleur des expectorations", "La taille", "Le nombre de dents"], "rt_lam"),
      q("g3", "indic", "Les bénéfices de la réadaptation sont dits :", ["Intensité-dépendants"], ["Indépendants de l'intensité", "Uniquement psychologiques", "Nuls après 60 ans"], "rt_lam"),
      q("g4", "indic", "Selon Casaburi (2009), la première restriction à l'exercice chez le BPCO est :", ["La fatigue musculaire, plus que la limitation ventilatoire"], ["La limitation cardiaque", "L'anémie", "La douleur thoracique"], "rt_bpco"),
      q("g5", "indic", "Facteurs de faiblesse musculaire du BPCO cités (plusieurs réponses) :", ["Inflammation systémique et stress oxydatif", "Hypoxie chronique", "Testostérone plus basse"], ["Excès d'activité physique", "Hyperoxie"], "rt_bpco"),
      q("g6", "indic", "Corticoïdes au long cours : qu'est-ce qui restaure masse musculaire et densité osseuse ?", ["Le renforcement musculaire"], ["Le repos", "Les étirements seuls", "L'O2"], "rt_lam"),
      q("g7", "indic", "Phase 1 de la réadaptation (Lamotte) se déroule :", ["À l'hôpital"], ["Uniquement à domicile 1 an après", "En salle de fitness", "Pendant l'entretien"], "rt_lam"),
      q("g8", "indic", "Pertes pendant l'alitement selon Lamotte (plusieurs réponses) :", ["Muscle environ -1 %/jour", "VO2max -1 à 2 %/jour", "Os environ -1 %/semaine"], ["Muscle +5 %/jour"], "rt_lam"),
      q("g9", "indic", "Pourquoi une équipe pluridisciplinaire en revalidation respiratoire ?", ["Nutrition, aérosols, arrêt du tabac font partie du programme"], ["Pour remplacer le kiné", "Uniquement pour l'administratif", "Ce n'est pas nécessaire"], "rt_lam"),
      q("g10", "indic", "Le « C » de l'examen ABC du cours de réa signifie :", ["Capacity of exercise (6MWT, lever de chaise)"], ["Cardiac output", "Cyanose", "Coma"], "rt_scj"),
      q("g11", "indic", "Part des patients éligibles qui accèdent à la réadaptation en Europe (Lamotte) :", ["22 %"], ["95 %", "70 %", "2 %"], "rt_lam"),
      q("g12", "indic", "Selon la fiche MK1, à partir de quel stade GOLD ajoute-t-on la revalidation ?", ["Stade II"], ["Stade I", "Stade IV uniquement", "Jamais"], "mk1"),
      // bilan
      q("h1", "bilan", "Quel examen est le gold standard pour évaluer l'effort et le facteur limitant ?", ["L'ergospirométrie"], ["Le TUG", "La radio du thorax", "La gazométrie de repos"], "rt_lam"),
      q("h2", "bilan", "Durée idéale d'une ergospirométrie :", ["8 à 12 min"], ["30 secondes", "1 heure", "6 heures"], "rt_lam"),
      q("h3", "bilan", "Comment estime-t-on la ventilation maximale (VMM) ?", ["VEMS × 40"], ["VEMS × 4", "CV / 2", "FR × 10"], "rt_lam"),
      q("h4", "bilan", "Longueur du couloir pour le TM6 (cours de Lamotte) :", ["Aller-retour de 25 à 35 m"], ["5 m", "100 m", "Sur tapis uniquement"], "rt_lam"),
      q("h5", "bilan", "Le TM6 est-il encouragé ?", ["Non (test non encouragé dans le protocole du cours)"], ["Oui, il faut crier pour motiver", "Oui, avec musique imposée", "Le kiné marche devant pour imposer l'allure"], "rt_lam"),
      q("h6", "bilan", "Combien de tests d'habituation pour le TM6 selon Lamotte ?", ["2 ou 3"], ["0", "10", "1 par jour pendant 1 mois"], "rt_lam"),
      q("h7", "bilan", "Paramètres suivis pendant le TM6 (plusieurs réponses) :", ["FC", "SpO2", "Échelle de Borg"], ["Glycémie", "Température rectale"], "rt_lam"),
      q("h8", "bilan", "À quoi sert surtout le TM6 selon Lamotte ?", ["C'est un très bon test de suivi (évolution clinique)"], ["Il détecte l'ischémie", "Il mesure les seuils ventilatoires", "Il remplace l'ECG"], "rt_lam"),
      q("h9", "bilan", "Insuffisant cardiaque : distance au TM6 associée à une mortalité à 1 an de 50 % :", ["< 350 m"], ["< 1000 m", "< 50 m", "> 600 m"], "rt_lam"),
      q("h10", "bilan", "Norme du lever de chaise 30 s utilisée dans les rapports de stage :", ["13"], ["3", "30", "50"], "rt_rbpco"),
      q("h11", "bilan", "Norme du TUG utilisée dans les rapports :", ["7 s"], ["30 s", "1 s", "60 s"], "rt_rbpco"),
      q("h12", "bilan", "Échelles de dyspnée chronique citées (plusieurs réponses) :", ["mMRC", "Sadoul"], ["Glasgow", "Silverman"], "rt_covl"),
      q("h13", "bilan", "Pendant l'effort, la dyspnée se cote plutôt avec :", ["L'échelle de Borg"], ["Le score de Sadoul", "Le BODE", "Le VQ11"], "rt_cor"),
      q("h14", "bilan", "Que mesure l'index BODE ?", ["Le risque de mortalité du BPCO (BMI, obstruction, dyspnée, exercice)"], ["La gravité d'une bronchiolite", "Le risque de chute", "La douleur"], "rt_bilans"),
      q("h15", "bilan", "Questionnaire de qualité de vie spécifique au BPCO cité dans un rapport :", ["VQ11"], ["DN4", "MMSE", "Oswestry"], "rt_rdysp"),
      q("h16", "bilan", "Covid long, patient sans antécédent respiratoire : SpO2 de repos < 96 % :", ["Référer à un spécialiste"], ["Commencer un HIIT", "Ignorer", "Faire un TM6 encouragé"], "rt_covl"),
      q("h17", "bilan", "1 min sit-to-stand (Covid long) : nombre minimal de levers pour que le test soit interprétable :", ["5"], ["1", "50", "100"], "rt_covl"),
      q("h18", "bilan", "Pourquoi un TM6 fait dehors par temps venteux a-t-il été critiqué ?", ["Les conditions doivent être standardisées (le vent influence le résultat)"], ["Le TM6 se fait toujours dehors", "Le vent améliore la SpO2", "Aucune critique"], "rt_rbpco"),
      q("h19", "bilan", "Tests fonctionnels validés de Lamotte : combien de fois les réalise-t-on ?", ["3 fois, le meilleur compte (sauf le 400 m)"], ["1 seule fois", "10 fois, on fait la moyenne", "Jamais deux fois"], "rt_lam"),
      q("h20", "bilan", "Ergospirométrie : avec ou sans le traitement habituel ?", ["Toujours avec le traitement habituel"], ["Toujours sans traitement", "Après 48 h d'arrêt des médicaments", "Indifférent"], "rt_lam"),
      // presc
      q("i1x", "presc", "Intensité d'endurance recommandée chez le BPCO (Langer 2009) :", ["50-60 % de la VO2max, Borg 5-6/10"], ["100 % de la VO2max en continu", "10 % de la VO2max", "Borg 10/10"], "rt_bpco"),
      q("i2x", "presc", "Durée de séance d'endurance (Langer 2009) :", ["20 à 60 min"], ["2 min", "3 h", "5 min"], "rt_bpco"),
      q("i3x", "presc", "Fréquence d'entraînement idéale selon Lamotte :", ["3 séances par semaine"], ["1 séance par mois", "7 séances par semaine", "2 séances par an"], "rt_lam"),
      q("i4x", "presc", "Nombre minimal de séances de réadaptation (Lamotte) :", ["20"], ["2", "5", "200"], "rt_lam"),
      q("i5x", "presc", "FC d'entraînement continu selon Lamotte :", ["70 à 85 % de la FCmax atteinte à l'épreuve d'effort"], ["100 % de la FC de repos", "50 % de 220 - âge", "FC de repos + 5"], "rt_lam"),
      q("i6x", "presc", "Pourquoi éviter 220 - âge chez le malade ?", ["Elle est très aléatoire (bêtabloquants, décompensation, perte de force)"], ["Elle surestime toujours de 50 %", "Elle est interdite", "Elle n'existe pas"], "rt_lam"),
      q("i7x", "presc", "Que signifie FITT ?", ["Fréquence, Intensité, Temps, Type"], ["Force, Inspiration, Toux, Tension", "Fatigue, Intensité, Tolérance, Test", "Flux, Inspiration, Temps, Trachée"], "rt_lam"),
      q("i8x", "presc", "Plus de 4 à 7 séances par semaine exposent à :", ["Un risque de blessure ou de surentraînement"], ["Aucun risque", "Une perte de VO2max garantie", "Une hypoglycémie systématique"], "rt_lam"),
      q("i9x", "presc", "Échelle Borg utilisée par la fiche Covid long :", ["RPE 6-20"], ["CR10 0-10", "Glasgow 3-15", "EVA 0-100"], "rt_covl"),
      q("i10x", "presc", "Reprise post-Covid : Borg ≤ 3/10 correspond à une intensité qui permet :", ["De parler mais pas de chanter"], ["De chanter à pleine voix", "De ne plus parler du tout", "De sprinter"], "rt_cor"),
      q("i11x", "presc", "Structure d'une séance (Lamotte) (plusieurs réponses) :", ["Échauffement", "2/3 à 3/4 du temps en dynamique", "Retour au calme (étirements, relaxation)"], ["Uniquement du statique maximal"], "rt_lam"),
      q("i12x", "presc", "Entraînement modéré vs haute intensité chez le BPCO (Langer) :", ["Effets comparables sur la qualité de vie ; la haute intensité donne plus de bénéfices physiologiques mais est souvent impossible"], ["Le modéré est inutile", "La haute intensité est contre-indiquée", "Aucun ne marche"], "rt_bpco"),
      q("i13x", "presc", "Gain de capacité attendu en 20 séances selon Lamotte :", ["Environ +20 %"], ["+200 %", "0 %", "-20 %"], "rt_lam"),
      q("i14x", "presc", "Fréquence d'entraînement d'entretien selon Lamotte :", ["2 séances par semaine"], ["1 par an", "7 par semaine", "Aucune"], "rt_lam"),
      // endur
      q("j1", "endur", "Interval training chez le BPCO (Langer 2009) :", ["30-60 s à 90-100 % de la VO2max, ratio 1:2"], ["10 min à 100 %, ratio 5:1", "1 s à 50 %", "Continu à 30 % pendant 3 h"], "rt_bpco"),
      q("j2", "endur", "IT vs endurance quand le travail total est égal :", ["Effets similaires"], ["L'IT est dangereux", "L'endurance est toujours inutile", "L'IT ne donne aucun effet"], "rt_bpco"),
      q("j3", "endur", "Intérêts de l'interval training (plusieurs réponses) :", ["Intensités supérieures", "Moins lassant", "Volume de travail supérieur à temps égal"], ["Aucun effort anaérobie possible", "Interdit chez l'insuffisant respiratoire"], "rt_lam"),
      q("j4", "endur", "Exemple d'IT de Lamotte :", ["2 min à 80-90 % / 4 min à 60-70 %"], ["10 min à 100 % / 10 s de repos", "30 min à 95 %", "1 h à 30 %"], "rt_lam"),
      q("j5", "endur", "Comment progresse-t-on en IT selon Lamotte ?", ["En réduisant la récupération : 2/4, 2/3, 2/2, 1/1"], ["En allongeant toujours la récupération", "En supprimant les phases intenses", "En doublant la durée de récupération"], "rt_lam"),
      q("j6", "endur", "Chez quels patients l'IT a-t-il été utilisé pour la première fois (1982) ?", ["Des insuffisants respiratoires"], ["Des sportifs de haut niveau", "Des nourrissons", "Des patients en coma"], "rt_lam"),
      q("j7", "endur", "Muco : 30 min de vélo équivaudraient à :", ["Une séance de désencombrement"], ["Une séance d'aérosol", "Une nuit de sommeil", "Rien"], "rt_fond"),
      q("j8", "endur", "Selon Casaburi (2009), quel médicament pris 1 fois/jour améliore la dyspnée d'effort et l'endurance ?", ["Le tiotropium"], ["Le paracétamol", "Le furosémide", "L'amoxicilline"], "rt_bpco"),
      q("j9", "endur", "Rapport temps intense / temps facile le plus utilisé en réadaptation selon Lamotte :", ["1/2"], ["5/1", "10/1", "1/10"], "rt_lam"),
      // renfo
      q("w1", "renfo", "Renforcement chez le BPCO (Langer 2009) :", ["2-3 fois/semaine, 60-80 % de la 1RM, 8-15 répétitions"], ["1 fois/mois à 100 % de la 1RM", "Tous les jours à 10 % de la 1RM, 200 répétitions", "Uniquement du statique maximal"], "rt_bpco"),
      q("w2", "renfo", "Pendant le renforcement, que faut-il impérativement éviter ?", ["Le Valsalva (blocage respiratoire)"], ["L'expiration", "Les pauses", "L'échauffement"], "rt_lam"),
      q("w3", "renfo", "Pourquoi éviter le Valsalva ?", ["Il augmente la pression intrathoracique, diminue la précharge et augmente la postcharge"], ["Il diminue la pression intrathoracique", "Il augmente le retour veineux", "Il n'a aucun effet"], "rt_lam"),
      q("w4", "renfo", "Combien de séries conseille Lamotte ?", ["3 séries"], ["1 série unique", "20 séries", "Aucune"], "rt_lam"),
      q("w5", "renfo", "Récupération entre deux séances pour un même groupe musculaire (Lamotte) :", ["48 h"], ["1 h", "1 semaine", "Aucune"], "rt_lam"),
      q("w6", "renfo", "Pour les patients cardio-vasculaires, quelle modalité de charge Lamotte retient-il ?", ["Puissance : 60-80 % CMV, 8-15 répétitions"], ["Force > 80 % CMV", "Charges maximales", "Aucune charge"], "rt_lam"),
      q("w7", "renfo", "Les exercices de bras avec poids libres chez le BPCO améliorent (Langer) :", ["La dyspnée et la fatigue lors des activités des bras"], ["Uniquement la glycémie", "La toux", "La vue"], "rt_bpco"),
      q("w8", "renfo", "L'électrostimulation chez le BPCO est surtout efficace (fiche MK1) :", ["Chez le patient amyotrophié qui ne peut se déplacer"], ["Chez le sportif", "Pour désencombrer", "Pour l'hypoxémie"], "mk1"),
      q("w9", "renfo", "Fatigue périphérique comme cause d'arrêt en réadaptation cardiaque (Ades) :", ["86 % des cas"], ["5 %", "30 %", "100 %"], "rt_lam"),
      q("w10", "renfo", "Sujet âgé : le renforcement à haute intensité est :", ["Plus bénéfique et pas plus dangereux (avec supervision)"], ["Interdit", "Inutile", "Plus dangereux que l'endurance"], "rt_lam"),
      q("w11", "renfo", "Renforcement proposé au BPCO GOLD 4 hospitalisé (CR 15/10/2026) (plusieurs réponses) :", ["Pompe", "Squat", "Perroquet"], ["Soulevé de terre maximal", "Sprint"], "rt_cr1510"),
      q("w12", "renfo", "Patient hypertendu : quel type d'exercice préférer ?", ["Le dynamique"], ["Le statique maximal", "Le Valsalva", "Aucun"], "rt_scj"),
      q("w13", "renfo", "Charge optimale de renforcement selon Lamotte :", ["60-70 % de la 1RM"], ["10 % de la 1RM", "100 % de la 1RM", "150 % de la 1RM"], "rt_lam"),
      // o2
      q("x2a", "o2", "Chez qui donne-t-on l'O2 à l'effort (fiche MK1) ?", ["Seulement chez le patient hypoxémique (seuil SpO2 90 %)"], ["Chez tous les BPCO", "Chez aucun patient", "Seulement chez le sportif"], "mk1"),
      q("x2b", "o2", "BPCO à 6 L/min qui désature à la marche : comment anticiper ? (plusieurs réponses)", ["Augmenter le débit d'O2 selon la prescription", "Prévoir des chaises pour des pauses", "Masque par-dessus les lunettes pour limiter les fuites"], ["Couper l'O2 pendant la marche", "Le faire courir"], "rt_msp25"),
      q("x2c", "o2", "Débit maximal habituel des lunettes bas débit :", ["6 L/min"], ["60 L/min", "1 L/min", "15 L/min"], "rt_bilans"),
      q("x2d", "o2", "Marcher avec un patient sous Optiflow 60 L/min FiO2 100 % : quel montage ?", ["Lunettes à 15 L/min + masque à réservoir à 15 L/min sur une autre bouteille"], ["Rien, il peut marcher sans O2", "Lunettes à 2 L/min seules", "Masque simple à 1 L/min"], "rt_msp25"),
      q("x2e", "o2", "Covid : SpO2 de repos < 90 % :", ["Contre-indication aux exercices actifs (discuter l'O2 pendant les exercices)"], ["Indication d'un HIIT", "Rien à signaler", "Augmenter l'intensité"], "rt_cor"),
      q("x2f", "o2", "Covid : chute de SpO2 > 4 % pendant l'exercice :", ["Adapter l'intensité et donner l'O2 si prescrit"], ["Continuer à la même intensité", "Arrêter définitivement la rééducation", "Diminuer l'O2"], "rt_cor"),
      q("x2g", "o2", "Quand prendre le bronchodilatateur par rapport à l'effort (BK2) ?", ["Avant et pendant l'exercice"], ["Seulement le soir", "Jamais avant l'effort", "Seulement après"], "rt_bk2"),
      q("x2h", "o2", "TM6 sous 4 L aux lunettes, désaturation à 85 % (BPCO) : que faire ?", ["Augmenter le débit jusqu'à une saturation correcte"], ["Couper l'O2", "Continuer sans rien changer", "Faire courir le patient"], "rt_bilans"),
      q("x2i", "o2", "Cible de SpO2 pendant l'effort chez le BPCO hypercapnique :", ["88-92 %"], ["98-100 %", "70-75 %", "Aucune"], "rt_cr2404"),
      // arret
      q("y2a", "arret", "Red flags de rééducation (Coronavirus) (plusieurs réponses) :", ["FR de repos > 22 cpm", "SpO2 < 90 %", "Respiration paradoxale pendant l'effort"], ["FC de repos à 70", "SpO2 à 97 %"], "rt_cor"),
      q("y2b", "arret", "Douleur thoracique pendant la séance :", ["Arrêt immédiat et avis médical"], ["Augmenter la charge", "Ignorer", "Faire un Valsalva"], "rt_cor"),
      q("y2c", "arret", "Critère respiratoire d'arrêt d'une épreuve d'effort (BPCO sévère, HTAP) :", ["SpO2 ≤ 75 %"], ["SpO2 ≤ 98 %", "FR = 12", "Borg 2/10"], "rt_lam"),
      q("y2d", "arret", "Autre critère respiratoire d'arrêt (Lamotte) :", ["Consommation de la réserve respiratoire (V'E ≈ VEMS × 40)"], ["FC < 60", "Température 37 °C", "Toux unique"], "rt_lam"),
      q("y2e", "arret", "Critères cliniques d'arrêt de l'épreuve d'effort (plusieurs réponses) :", ["Pâleur, sueurs profuses", "Fatigue des jambes", "Appréhension croissante"], ["Sourire du patient", "Hydratation correcte"], "rt_lam"),
      q("y2f", "arret", "Où le risque d'accident est-il le plus élevé selon Lamotte ?", ["En salle de fitness plutôt qu'en centre de réadaptation"], ["En centre de réadaptation", "Identique partout", "Au lit"], "rt_lam"),
      q("y2g", "arret", "Covid long : quand ne pas faire l'exercice du jour ?", ["Si le patient ne se sent pas rétabli de la veille ou a un nouveau symptôme"], ["Jamais", "S'il a bien dormi", "S'il a mangé"], "rt_covl"),
      q("y2h", "arret", "Arrêter ou diminuer l'exercice chez le BPCO en air trapping sert à :", ["Faire baisser la FR et donc l'hyperinflation"], ["Augmenter la FR", "Augmenter la PaCO2 volontairement", "Rien"], "rt_fbpco"),
      // prog
      q("z2a", "prog", "Covid long : combien de phases de réentraînement ?", ["5"], ["2", "10", "1"], "rt_covl"),
      q("z2b", "prog", "Covid long, phase 1 : RPE suggéré :", ["6-8"], ["15-17", "19-20", "12-14"], "rt_covl"),
      q("z2c", "prog", "Covid long : passage de la phase 1 à la phase 2 après :", ["14 jours d'effort minimal"], ["1 jour", "6 mois", "1 an"], "rt_covl"),
      q("z2d", "prog", "Covid long phase 3 : exemple d'exercice :", ["2 intervalles de 5 min d'aérobie séparés par une récupération, +1 intervalle/jour"], ["Marathon", "Repos complet", "Sprint maximal"], "rt_covl"),
      q("z2e", "prog", "Covid long phase 4 : rythme :", ["2 jours d'entraînement, 1 jour de repos"], ["7 jours sur 7 à RPE 20", "1 jour par mois", "Aucun exercice"], "rt_covl"),
      q("z2f", "prog", "Reprise post-Covid : intensité :", ["1-3 MET"], ["10-12 MET", "20 MET", "0 MET"], "rt_cor"),
      q("z2g", "prog", "Reprise post-Covid : quand faire l'activité par rapport au repas ?", ["1 h après le repas"], ["Juste avant de manger", "Pendant le repas", "Jamais le jour du repas"], "rt_cor"),
      q("z2h", "prog", "Post-chirurgie cardiaque : critères pour le vélo à J6 chez le ponté (plusieurs réponses) :", ["Pas de trouble du rythme depuis 24-48 h", "Hb > 10", "FC de repos < 100"], ["Infarctus per-opératoire récent", "Valvulaire avec sutures intracardiaques"], "rt_lam"),
      q("z2i", "prog", "Patient post-réa (ARDS, post-Covid) : on le rééduque :", ["Comme un ARDS : mobilisation précoce, verticalisation, renforcement, marche"], ["Uniquement par aérosols", "Par repos strict 1 mois", "Par drainage postural seul"], "rt_cor"),
      // edu
      q("e2a", "edu", "Garcia-Aymerich (2006) : marche ou vélo ≥ 2 h/semaine chez le BPCO est associé à :", ["30 à 40 % de risque en moins d'hospitalisation et de mortalité respiratoire"], ["Aucun effet", "Plus d'hospitalisations", "100 % de guérison"], "rt_bpco"),
      q("e2b", "edu", "Perte de bénéfice après 3 mois d'inactivité (Lamotte) :", ["50 % du bénéfice acquis en 5 mois"], ["0 %", "5 %", "100 % en 1 semaine"], "rt_lam"),
      q("e2c", "edu", "Hydratation conseillée dans le rapport de stage pour fluidifier les sécrétions :", ["Au moins 1,5 à 2 L/jour"], ["0,2 L/jour", "10 L/jour", "Aucune"], "rt_rdysp"),
      q("e2d", "edu", "Chez le BPCO, un IMC bas est associé à :", ["Une mortalité plus élevée"], ["Une meilleure survie", "Aucun lien", "Moins d'exacerbations"], "rt_rdysp"),
      q("e2e", "edu", "Patient kinésiophobe (escaliers) : que faire ?", ["Le sécuriser et le refamiliariser progressivement aux marches"], ["Lui interdire les escaliers à vie", "L'ignorer", "Lui dire de dormir en bas définitivement"], "rt_rdysp"),
      q("e2f", "edu", "Pourquoi réévaluer avec les mêmes tests ?", ["Objectiver les progrès (et montrer au patient qu'il progresse)"], ["Pour remplir le dossier uniquement", "Ce n'est pas utile", "Pour changer de diagnostic"], "rt_lam"),
      q("e2g", "edu", "Taille de la cohorte BPCO de Garcia-Aymerich (2006) :", ["2386 patients sur 20 ans"], ["12 patients sur 1 mois", "1 million sur 1 an", "50 patients sur 6 mois"], "rt_bpco")
    ],
    patients: [
      { id: "rt_p8", nom: "Femme de 56 ans, BPCO stade II, en réentraînement au cabinet (rapport de stage)", origine: "cours", src: "rt_rbpco", desc: "BMI 26,4 ; ancienne fumeuse (60 paquets-années) ; dyspnée EN 7/10, Sadoul 2 ; TM6 480 m ; marche, tapis, vélo, quadriceps.", attrs: { dyspnee: true } },
      { id: "rt_p9", nom: "Femme de 75 ans, BPCO cachectique déconditionnée après 6 semaines de soins intensifs (cas 3 du cours de Lamotte)", origine: "cours", src: "rt_lam", desc: "BMI 17 (47 kg), tabac, ostéoporose, amyotrophie ; ergospirométrie 40 W, VO2 55 % des valeurs prédites, réserve ventilatoire épuisée, limitée d'abord par les jambes puis la dyspnée.", attrs: { fatigue: true, dyspnee: true, tonneau: true, aide: "deamb" } },
      { id: "rt_p10", nom: "Patient BPCO sous lunettes à 6 L/min qui désature à la marche (mise en situation 2024-25)", origine: "cours", src: "rt_msp25", desc: "SpO2 88 % au repos, désature pendant la marche dans le couloir.", attrs: { o2: "lunettes", dyspnee: true, levres: true } }
    ],
    cas: [
      { id: "rt_c8", origine: "cours", src: ["rt_rbpco"], patient: "rt_p8", titre: "Rapport de stage : BPCO stade II au cabinet, plan de réentraînement",
        fiche: "Femme de 56 ans, BPCO stade II diagnostiquée en septembre 2023 (VEMS 67 %), ancienne fumeuse (arrêt en mars 2023), dyspnée, souhaite « respirer mieux ». Très autonome, travaille.",
        etapes: [
          { type: "anamnese", titre: "Anamnèse", consigne: "Choisis les questions utiles, dans l'ordre.", items: [
            { q: "Combien avez-vous fumé et quand avez-vous arrêté ?", r: "40 ans, arrêt en mars 2023 : 60 paquets-années (indice de Brinkman).", p: 1 },
            { q: "Quels médicaments prenez-vous ?", r: "1 inhalation de poudre chaque matin (bronchodilatateur de longue durée) + spray d'urgence (Airomir).", p: 1 },
            { q: "Avez-vous eu des exacerbations ?", r: "Oui, en janvier-février : cortisone 3 jours.", p: 1 },
            { q: "Avez-vous des escaliers ? Marchez-vous ?", r: "Escaliers sans difficulté ; marche rare mais 8000 pas en 1 h 40 en parlant.", p: 2 },
            { q: "Quelle est votre couleur préférée ?", r: "Sans intérêt.", p: 3 }
          ] },
          { type: "bilans", titre: "Bilans", consigne: "Choisis les bilans utiles, dans l'ordre.", ordre: ["Paramètres vitaux", "Auscultation", "Dyspnée (EN et Sadoul)", "Lever de chaise 30 s", "Test de marche de 6 minutes", "Timed Up and Go"], items: [
            { b: "Paramètres vitaux", r: "SpO2 96 %, FC 98 (correcteur : « pas complet » : FR, TA ?).", ok: true },
            { b: "Auscultation", r: "RAS (correction : écrire « RAS » plutôt que « fluide »).", ok: true },
            { b: "Dyspnée (EN et Sadoul)", r: "EN 7/10, Sadoul 2 (gêne surtout due à la pénibilité des MI).", ok: true },
            { b: "Lever de chaise 30 s", r: "17 levers (norme 13) ; FC 90 vers 130.", ok: true },
            { b: "Test de marche de 6 minutes", r: "480 m (norme 482 m) ; fait dehors par vent : à standardiser.", ok: true, tests: ["rt_tm6"] },
            { b: "Timed Up and Go", r: "7,20 s (norme 7 s).", ok: true, tests: ["tug"] },
            { b: "Aspiration endotrachéale", r: "Aucune indication.", ok: false }
          ] },
          { type: "choix", titre: "Objectifs et traitement", consigne: "Coche les propositions justes.", src: "rt_rbpco", items: [
            { t: "Éducation : risque de perte de poids (IMC bas = espérance de vie diminuée)", ok: true },
            { t: "Maintenir une activité physique régulière (marche)", ok: true },
            { t: "Réentraînement à l'effort sur tapis et vélo", ok: true },
            { t: "Endurance du quadriceps : chaise contre le mur, squats, fentes", ok: true },
            { t: "Escaliers en augmentant progressivement le nombre de marches", ok: true },
            { t: "Drainage postural quotidien", ok: false, why: "Pas d'encombrement ni d'expectoration." },
            { t: "Long terme : augmenter l'intensité et/ou la durée", ok: true }
          ] },
          { type: "lecture", titre: "Remarques de correction", html: "<p>Corrections apportées au rapport : calculer et nommer l'indice tabagique (Brinkman, 60 paquets-années) ; auscultation « RAS » ; paramètres vitaux complets ; TM6 à standardiser (pas dehors par vent, pas sans la place) ; dyspnée liée à la pénibilité des MI, d'où l'intérêt du renforcement du quadriceps.</p>" }
        ] },
      { id: "rt_c9", origine: "cours", src: ["rt_lam", "rt_bpco", "mk1"], patient: "rt_p9", titre: "Cours de Lamotte, cas 3 : BPCO cachectique déconditionnée, quel programme ?",
        fiche: "Femme de 75 ans, long séjour en soins intensifs pour une perforation du grêle puis hospitalisation (6 semaines). Adressée pour fatigue, déconditionnement, amyotrophie, ostéoporose. BMI 17 (47 kg), tabac, BPCO. Ergospirométrie : 40 W, VO2 55 % des valeurs prédites, QRmax 1,18, réserve ventilatoire épuisée, PAmax 190/80 ; limitée (1) par les jambes, (2) par la dyspnée.",
        etapes: [
          { type: "choix", titre: "Programme (5 points clés)", consigne: "Coche les propositions cohérentes avec le cours.", src: "rt_lam", items: [
            { t: "Renforcement musculaire des MI en priorité (limitation périphérique, ostéoporose, cachexie)", ok: true },
            { t: "Interval training plutôt qu'endurance continue (réserve ventilatoire épuisée)", ok: true },
            { t: "Électrostimulation si elle ne peut pas encore se déplacer (BPCO amyotrophié)", ok: true },
            { t: "Prise en charge nutritionnelle (pluridisciplinaire)", ok: true },
            { t: "Prescription selon la FC et la charge de l'ergospirométrie, pas selon 220 - âge", ok: true },
            { t: "Renforcement avec Valsalva pour soulever plus lourd", ok: false, why: "Valsalva à éviter impérativement." },
            { t: "Endurance continue à 100 % de la VO2max 60 min", ok: false, why: "Impossible et dangereux avec une réserve ventilatoire épuisée." },
            { t: "O2 à l'effort si elle désature (seuil SpO2 90 %)", ok: true }
          ] },
          { type: "lecture", titre: "Remarque", html: "<p>Le cours de Lamotte pose la question des 5 points clés de la prise en charge sans en donner la correction. Les réponses cochées ici découlent des principes du même cours (fatigue périphérique prédominante, IT chez l'insuffisant respiratoire, renforcement pour l'ostéoporose et l'amyotrophie, équipe pluridisciplinaire, prescription selon l'épreuve d'effort) et de la fiche MK1 (électrostimulation, O2 à l'effort). À valider avec tes profs.</p>" }
        ] },
      { id: "rt_c10", origine: "cours", src: ["rt_msp25"], patient: "rt_p10", titre: "Mise en situation : le BPCO désature dans le couloir",
        fiche: "Patient BPCO hospitalisé en pneumologie, 6 L/min aux lunettes, SpO2 88 % au repos. Pendant la marche dans le couloir, il désature.",
        etapes: [
          { type: "choix", titre: "Que faire ?", consigne: "Coche les gestes justes.", src: "rt_msp25", items: [
            { t: "L'asseoir et le laisser récupérer", ok: true },
            { t: "Augmenter le débit d'O2 selon la prescription et contrôler la SpO2", ok: true },
            { t: "Mettre un masque par-dessus les lunettes pour limiter les fuites", ok: true },
            { t: "Prévoir des chaises dans le couloir pour des pauses la prochaine fois", ok: true },
            { t: "Lui faire accélérer le pas pour finir plus vite", ok: false, why: "La demande ventilatoire augmente encore." },
            { t: "Viser 98 % de SpO2", ok: false, why: "BPCO : cible 88-92 %." },
            { t: "Lèvres pincées pendant la pause", ok: true }
          ] },
          { type: "lecture", titre: "Correction", html: "<p>« Aurait-on pu anticiper ? » Oui : augmenter le débit d'O2, prévoir des temps de pause avec des chaises dans le couloir, mettre un masque par-dessus les lunettes pour diminuer les fuites. Un débit supérieur à 6 L/min aux lunettes pendant 15-20 min de marche ne crée pas forcément de lésions.</p>" }
        ] }
    ]
  };

  // =====================================================================
  // FICHE 4 : MÉDICAMENTS ET AÉROSOLTHÉRAPIE
  // =====================================================================
  const medic = {
    id: "rt_medic", cell: "respi", titre: "Médicaments et aérosolthérapie en kiné respiratoire (cours de la cellule respi)", court: "Médicaments, aérosols",
    statut: "Fiche « cours » construite à partir de la synthèse « Médicaments et modes d'administration », du cours de réa (synthèse scaillet jado), du cours de Lamotte (aérosols), des CR 2026-27 (médicaments à savoir), de la synthèse « Médication », de la fin de cours 24-25 et de la correction des rapports du 08/02/2024. Le kiné ne prescrit pas : il connaît les classes, administre et éduque, surveille les effets secondaires et place l'aérosol au bon moment de la séance.",
    resume: [
      "Aérosolthérapie : administration de produits dans les voies respiratoires par nébulisation ou inhalateur ; <b>voie d'action la plus rapide</b>, concentration locale élevée, peu d'effets systémiques.",
      "Taille des particules : <b>1-5 µm = bronchioles et alvéoles</b> (idéal asthme et BPCO) ; 5-10 µm = trachée et bronches ; &gt; 10 µm = bouche et gorge.",
      "3 dispositifs : <b>aérosol doseur pressurisé</b> (MDI, coordination difficile), <b>inhalateur à poudre sèche</b> (débit inspiratoire de 30-60 L/min, ne pas expirer dedans), <b>nébuliseur</b> (pneumatique ou ultrasonique).",
      "MDI : secouer, expirer à fond, inspiration <b>lente et profonde</b> par la bouche en appuyant, apnée de 10 s, rincer la bouche (corticoïdes). Poudre : inspiration <b>rapide et profonde</b>, apnée 10 s, rincer.",
      "Chambre d'inhalation : moins de dépôt oro-pharyngé, plus de médicament inhalé ; tenue horizontale ; nettoyée au détergent et séchée, pas à l'eau.",
      "Nébuliseur pneumatique : air comprimé à <b>8 L/min minimum</b>, 5-10 min maximum, patient vertical, respiration buccale, pas dans l'heure qui précède le coucher ; 5 pièces (masque, cupule supérieure, gicleur, cupule inférieure, tuyau).",
      "<b>Ordre</b> : aérosol <b>avant</b> la séance (ou pendant, avec le patient) ; bronchodilatateur d'abord si sibilants ; après un fluidifiant, le kiné passe désencombrer.",
      "<b>β2-mimétiques</b> (salbutamol : Ventolin) : traitement de choix du bronchospasme, action en 5-10 min jusqu'à 6 h ; effets : tachycardie, troubles du rythme, tremblements, hypokaliémie, énervement.",
      "<b>Anticholinergiques</b> (ipratropium : Atrovent ; tiotropium : Spiriva) : récepteurs muscariniques, peu absorbés ; effet principal : <b>sécheresse buccale</b>. Duovent = fénotérol + ipratropium.",
      "<b>Corticoïdes inhalés</b> (budésonide : Pulmicort ; Symbicort, Innovair en association) : candidose, raucité, risque de pneumonie ; réduisent un peu les exacerbations, sans effet sur la mortalité.",
      "NaCl 0,9 % (dilution, fluidifier), <b>NaCl 3 %</b> (pédiatrie, œdème sous-muqueux), <b>NaCl 20 %</b> (déclencher la toux chez l'adulte) ; Lysomucil = fluidifiant (N-acétylcystéine), aussi antidote du paracétamol.",
      "À connaître pour l'examen : Lasix (diurétique), Lysomucil (fluidifiant), noradrénaline (vasopresseur), budésonide (corticoïde), Augmentin et Biclar (antibiotiques) ; Dafalgan = <b>paracétamol</b> (antalgique, pas anti-inflammatoire)."
    ],
    pro: [
      { id: "princ", titre: "1. Principes de l'aérosolthérapie", src: ["rt_scj", "rt_fin", "rt_med", "rt_med2", "rt_alice"], html:
        `<p><b>Définition</b> : administration de produits dans les voies respiratoires par un système de nébulisation ou d'inhalation (MDI, ultrasonique, pneumatique) ; c'est la <b>voie d'action la plus rapide</b>. Principe : médicament en fines particules suspendues dans un gaz, pour obtenir une <b>concentration locale élevée</b> et <b>minimiser les effets systémiques</b>.</p>
        <p><b>Objectifs</b> : action locale, doses systémiques plus faibles, soulagement rapide (bronchodilatation), fluidification des sécrétions et meilleur drainage bronchique.</p>
        ${T([["1 à 5 µm", "Bronchioles et alvéoles", "Idéal pour l'asthme et la BPCO"], ["5 à 10 µm", "Voies supérieures (trachée, bronches)", ""], ["&gt; 10 µm", "Bouche et gorge", "Effets locaux (candidose avec les corticoïdes)"]], ["Taille des particules", "Dépôt", "Remarque"])}
        <p><b>Voies d'administration</b> (synthèse Médication) : per os, <b>voie pulmonaire (inhalation)</b>, voie parentérale (IV, IM, sous-cutanée, intra-artérielle, intrarachidienne, péridurale).</p>
        <p><b>Les 3 catégories du système pulmonaire</b> : anticholinergiques, bêta-mimétiques, corticostéroïdes ; chez le muco, on ajoute mucolytique et antibiotique.</p>
        <p><b>BPCO</b> : triade bronchoconstriction, inflammation, sécrétions ; les médicaments agissent sur les deux premières et aident la troisième ; le kiné travaille sur les sécrétions avec les techniques validées.</p>
        <p><b>Rôle du kiné</b> : éducation à la technique de prise (posture assise ou debout, respiration lente et profonde, coordination pour le MDI), administration de l'aérosol prescrit au bon moment, surveillance des effets secondaires (tachycardie, irritation de gorge, sécheresse buccale), hygiène du matériel.</p>
        <p><b>Nouvelles générations</b> (notes de stage en réa) : nébuliseurs synchronisés sur l'inspiration (moins de perte expiratoire, meilleure déposition, meilleur ciblage des petites voies) ; antibiotiques inhalés en nébulisation ou poudre.</p>` },

      { id: "dispo", titre: "2. Les dispositifs : MDI, chambre, poudre, nébuliseurs", src: ["rt_med", "rt_scj", "rt_fin", "rt_lam"], html:
        `${T([["Aérosol doseur pressurisé (MDI, « puff »)", "Portable, dose précise ; ne nécessite pas un débit inspiratoire important", "<b>Coordination</b> difficile entre inspiration et délivrance"], ["MDI + chambre d'inhalation (aérochambre)", "Tout le produit part à l'inspiration ; limite le dépôt oro-pharyngé ; plus de médicament inhalé ; inhalation plus lente et contrôlée ; enfants et adultes", "Encombrant ; entretien"], ["Inhalateur à poudre sèche (DPI)", "Pas de problème de coordination ; pas de propulseur ; l'énergie vient de l'inspiration du patient", "Demande un <b>débit inspiratoire de 30 à 60 L/min</b> (inhalation profonde) ; ne pas expirer dans le système"], ["Nébuliseur pneumatique", "Facile chez le patient en difficulté respiratoire, l'enfant, la personne âgée ; grande variété de médicaments", "Sur air comprimé mural ou compresseur électrique ; débit minimum 8 L/min ; 5 pièces"], ["Nébuliseur ultrasonique", "Quartz de 1 à 3 MHz, particules petites qui vont loin ; plus silencieux et rapide", "Beaucoup de pertes ; certains médicaments altérés par la chaleur"]], ["Dispositif", "Avantages", "Limites"])}
        <p><b>Nébuliseur pneumatique : 5 pièces</b> (« IMPORTANT ») : masque, partie supérieure de la cupule, <b>gicleur</b> (Venturi-Bernoulli), partie inférieure de la cupule, tuyau ; s'il en manque une, il ne fonctionne plus ; attention au gicleur qui part à la poubelle au nettoyage.</p>
        <p><b>Débit</b> : au moins <b>8 L/min</b> ; en dessous, les particules sont plus grosses et vont moins loin. Le cours de réa précise « sur air comprimé mural ou source électrique (pas d'oxygène) » ; Lamotte écrit « 8 L/min d'air (O2 ?) » (voir REMARQUES).</p>` },

      { id: "prise", titre: "3. Technique de prise et erreurs fréquentes", src: ["rt_med", "rt_lam", "rt_fin", "rt_kpr"], html:
        `<p><b>Aérosol doseur (MDI)</b> :</p>
        <ol><li>Secouer le système.</li><li>Expirer au maximum.</li><li>Inspiration <b>lente et profonde par la bouche</b>.</li><li><b>Appuyer sur l'aérosol pendant l'inspiration</b>.</li><li><b>Apnée télé-inspiratoire de 10 s</b>.</li><li>Expiration normale.</li><li><b>Bien rincer la bouche</b>, surtout s'il s'agit de corticoïdes.</li></ol>
        <p><b>Poudre sèche (DPI)</b> :</p>
        <ol><li>Expirer à fond <b>hors du système</b>.</li><li>Inspiration <b>rapide et profonde</b> (+++).</li><li>Apnée de 10 s.</li><li>Expirer.</li><li>Rincer la bouche, surtout si corticoïdes.</li></ol>
        <p><b>Chambre d'inhalation</b> : la maintenir <b>horizontale</b> pendant le traitement ; la nettoyer au <b>détergent</b> et bien la sécher (<b>pas d'eau</b> seule).</p>
        <p><b>Nébuliseur</b> (Lamotte et synthèse Médicaments) : « impératif de savoir administrer efficacement un aérosol » ; patient et nébuliseur <b>verticaux</b> ; <b>respiration buccale</b> ; durée <b>5 à 10 min maximum</b>, arrêter dès que c'est fini ; attention au choix des produits ; explication, démonstration, accompagnement, nettoyage ; <b>pas dans l'heure qui précède le coucher</b>.</p>
        ${T([["Inspirer vite avec un MDI", "Inspiration lente et profonde"], ["Inspirer lentement avec une poudre", "Inspiration rapide et profonde (30-60 L/min)"], ["Expirer dans l'inhalateur à poudre", "Expirer hors du système"], ["Appuyer avant d'inspirer (MDI)", "Appuyer pendant l'inspiration ; sinon chambre d'inhalation"], ["Pas d'apnée", "Apnée de 10 s"], ["Ne pas rincer après un corticoïde", "Rincer la bouche (candidose, raucité)"], ["Laver la chambre à l'eau et la tenir inclinée", "Détergent, séchage, tenue horizontale"], ["Nébuliser sous un débit &lt; 8 L/min ou trop longtemps", "8 L/min minimum, 5-10 min"], ["Respirer par le nez avec un embout buccal", "Respiration buccale"]], ["Erreur", "Correction"])}` },

      { id: "ordre", titre: "4. Place de l'aérosol dans la séance", src: ["rt_lam", "rt_bcr", "rt_cr2404", "rt_cr1411", "rt_bronch", "rt_cr0110", "rt_aus", "rt_scj"], html:
        `<p><b>Règle de Lamotte</b> : réaliser l'aérosol <b>avec le patient</b>, sinon de préférence <b>avant</b> le traitement de kiné.</p>
        <ul><li><b>Sibilants à l'auscultation</b> (bronchospasme) : <b>aérosol bronchodilatateur d'abord</b>, pas de KR de désencombrement tant que le spasme persiste.</li>
        <li><b>Sécrétions collantes</b> : sérum physiologique ou fluidifiant en aérosol avant la séance (BPCO aux urgences : bronchodilatateurs en surveillant la FC, puis sérum physiologique, puis AFE et ELTGOL).</li>
        <li><b>Après un fluidifiant</b> (Lysomucil) : <b>le kiné passe désencombrer</b> ; attention au patient qui tousse mal : risque de le « noyer ».</li>
        <li><b>Avant une aspiration</b> : aérosol hypertonique (réflexe de toux) ; NaCl 20 % dans le masque si le patient ne collabore pas.</li>
        <li><b>Nourrisson</b> : VAS d'abord (NaCl 0,9 %), puis aérosol prescrit (NaCl 3 % + salbutamol), puis ELPr, toux provoquée, mouchage.</li>
        <li><b>Effort</b> : bronchodilatateur <b>avant et pendant</b> l'exercice (voir fiche revalidation).</li>
        <li><b>Intubé</b> : « puffs » sur le circuit (prévention et bronchospasmes) ; on lit la résistance des voies aériennes en continu sur le ventilateur pour vérifier l'effet.</li></ul>
        <p>Après la séance : réausculter, vérifier les paramètres (FC si β2), rincer la bouche après un corticoïde, nettoyer le matériel.</p>
        ${W("Correction des rapports (08/02/2024) : selon M. Crombin, un aérosol de Lysomucil ne diminue pas une toux grasse, « au contraire ça va même l'augmenter » : ne l'écris pas comme un antitussif.")}` },

      { id: "bd", titre: "5. Bronchodilatateurs : β2-mimétiques et anticholinergiques", src: ["rt_med", "rt_scj", "rt_cr1211", "rt_cr0110", "rt_bpco", "rt_dys"], html:
        `${T([["β2-mimétiques (sympathomimétiques)", "Salbutamol : Ventolin, Salbumol, Airomir (spray d'urgence) ; fénotérol (dans le Duovent)", "Bronchodilatateurs, <b>traitement de choix du bronchospasme</b> ; courte durée : action en <b>5-10 min, jusqu'à 6 h</b> ; relaxation utérine ; faible action α1 cardiaque mais en nébulisation effets presque exclusivement pulmonaires", "<b>Troubles du rythme, tachycardie, tremblements, hypokaliémie</b>, énervement"], ["Anticholinergiques (parasympathicolytiques, « anti-bronchoconstricteurs »)", "Ipratropium : Atrovent ; tiotropium : Spiriva", "Bloquent les récepteurs muscariniques ; peu absorbés, peu d'effets systémiques ; tiotropium 1 fois/jour : moins de dyspnée d'effort, plus d'endurance (Casaburi 2009)", "<b>Sécheresse buccale</b> (principal), vision trouble, constipation, goût amer ou métallique"], ["Associations", "Duovent (fénotérol + ipratropium), Combivent (salbutamol + ipratropium)", "Bronchodilatateur + anti-bronchoconstricteur", "Ceux des deux classes"]], ["Classe", "Exemples cités", "Action", "Effets indésirables"])}
        <p><b>Surveillance du kiné</b> : FC avant et après (tachycardie), tremblements, tolérance ; chez le patient tachycarde (FC 130 aux urgences), donner le bronchodilatateur prescrit mais surveiller la FC.</p>
        <p><b>Longue durée</b> : chez le BPCO dès le stade GOLD II selon la fiche MK1 ; rapports de stage : inhalateur à poudre chaque matin + spray d'urgence en cas de crise.</p>` },

      { id: "cortico", titre: "6. Corticoïdes inhalés et systémiques", src: ["rt_med", "rt_scj", "rt_cr0110", "rt_lam", "rt_rdysp"], html:
        `<p><b>Exemples cités</b> : budésonide (Pulmicort, corticoïde bronchique, BPCO GOLD 3-4) ; associations bronchodilatateur de longue durée + corticoïde : Symbicort, Innovair ; voie générale : Médrol (méthylprednisolone, gélule ou injection), cortisone en cure courte lors d'une exacerbation.</p>
        <p><b>Effets indésirables</b> : ORL (<b>candidose, raucité de la voix</b>) d'où le rinçage de bouche ; <b>risque accru de pneumonie</b> ; problèmes cutanés, hypercorticisme ; au long cours : amyotrophie et ostéoporose cortico-induites (Lamotte), <b>peau fragile</b> (prudence avec les pressions manuelles).</p>
        <p><b>Niveaux de preuve</b> (BPCO, synthèse Médicaments) : les corticoïdes inhalés seuls réduisent la fréquence des exacerbations (preuve <b>faible</b>) ; l'arrêt augmente les symptômes et le risque d'exacerbation (preuve modérée) ; <b>aucun effet sur la mortalité</b> (preuve élevée).</p>
        <p><b>Réa</b> : corticothérapie prolongée admise dans un SDRA évoluant depuis 7 à 14 jours sans amélioration et sans infection incontrôlée.</p>` },

      { id: "fluid", titre: "7. Sérums, fluidifiants et mucolytiques", src: ["rt_scj", "rt_cr0110", "rt_0802", "rt_bronch", "rt_muco", "rt_cr1411", "rt_prem"], html:
        `${T([["NaCl 0,9 % (sérum physiologique)", "Dilution ; fluidifier les sécrétions ; lavage de nez", "Adulte et enfant"], ["NaCl 3 % (hypertonique)", "Pédiatrie : œdème sous-muqueux ; bronchiolite (avec salbutamol)", "NaCl hypertonique 3-7 % cité en pédiatrie"], ["NaCl 20 % (hypertonique)", "<b>Déclencher la toux</b> chez l'adulte (irritant) ; avant une aspiration ; patient non collaborant", "Adulte"], ["Lysomucil (N-acétylcystéine)", "<b>Fluidifiant</b> des sécrétions collantes et abondantes ; aussi <b>antidote du paracétamol</b> en IV", "« Faux en EBM » (cours de réa) ; risque de noyer un patient qui tousse mal"], ["Mucolytique + antibiotique en aérosol", "Mucoviscidose", "Voir fiche muco"]], ["Produit", "Usage", "Remarque"])}
        <p><b>Règle pratique</b> : un fluidifiant n'a de sens que si le kiné ou la toux du patient évacue ensuite les sécrétions ; après un fluidifiant, le kiné passe désencombrer.</p>
        <p><b>Hydratation</b> : au moins 1,5 à 2 L/jour pour hydrater les sécrétions (rapports de stage).</p>` },

      { id: "autres", titre: "8. Autres médicaments à reconnaître dans un dossier", src: ["rt_cr0110", "rt_0802", "rt_scj", "rt_med2", "rt_patho", "rt_cr0304", "rt_dys"], html:
        `<p><b>Liste « à savoir pour l'examen »</b> (CR 01/10/2026 et RECAP) : <b>Lasix</b> (furosémide, diurétique), <b>Lysomucil</b> (fluidifiant), <b>noradrénaline</b> (vasopresseur), <b>budésonide</b> (corticostéroïde), <b>Augmentin</b> et <b>Biclar</b> (antibiotiques).</p>
        ${T([["Lasix (furosémide)", "Diurétique (OAP, surcharge)", "Trop de Lasix : hypotension ; alcalose métabolique possible ; vigilance si insuffisance rénale (sa présence peut signaler une insuffisance rénale modérée)"], ["Noradrénaline", "Vasopresseur (choc)", "Patient instable : prudence en mobilisation"], ["Antibiotiques : Augmentin (large spectre, aussi prophylaxie), Biclar, pénicilline, Tazocin (très puissant), amoxicilline (pneumonie typique), tobramycine inhalée (Pseudomonas, muco), flucloxacilline (Staph doré, muco)", "Infection", "Sans intérêt en bronchiolite sauf surinfection ; réaction anaphylactique possible"], ["Anticoagulants : héparine, HBPM, NOAC ; thrombolytiques (Actilyse, Métalyse) ; antiagrégant", "EP, TVP, infarctus", "Risque d'hématome ; <b>ne pas aspirer par le nez</b>"], ["Dafalgan, Perfusalgan (paracétamol)", "<b>Antalgique et antipyrétique</b> de palier 1", "Pas un anti-inflammatoire ; dose maximale adulte 4 × 1 g/jour ; antidote : N-acétylcystéine"], ["Opiacés (morphine, tramadol, fentanyl)", "Antalgiques forts ; morphine systémique aussi contre la dyspnée réfractaire", "Dépression respiratoire (hypercapnie), somnolence, constipation, nausées ; prudence chez le BPCO"], ["Sédatifs et curares (propofol, midazolam, rémifentanil ; cisatracurium)", "Intubation, ventilation", "Les curares paralysent mais <b>n'endorment pas</b> ; après : besoin de kiné"]], ["Médicament", "Indication", "Ce que le kiné doit savoir"])}
        <p>Classes et paliers détaillés de l'antalgie : voir les fiches transversales.</p>` }
    ],
    qcm: [
      // princ
      q("a1", "princ", "L'aérosolthérapie est :", ["La voie d'action la plus rapide"], ["La voie la plus lente", "Une voie uniquement systémique", "Réservée au nourrisson"], "rt_scj"),
      q("a2", "princ", "Objectifs de l'aérosolthérapie (plusieurs réponses) :", ["Concentration locale élevée", "Minimiser les effets systémiques", "Bronchodilatation rapide"], ["Augmenter les doses systémiques", "Remplacer la kiné"], "rt_fin"),
      q("a3", "princ", "Taille des particules qui atteignent les bronchioles et les alvéoles :", ["1 à 5 µm"], ["5 à 10 µm", "> 10 µm", "50 µm"], "rt_fin"),
      q("a4", "princ", "Particules de plus de 10 µm : où se déposent-elles ?", ["Bouche et gorge"], ["Alvéoles", "Bronchioles", "Capillaires"], "rt_fin"),
      q("a5", "princ", "Particules de 5 à 10 µm :", ["Voies supérieures (trachée, bronches)"], ["Alvéoles", "Estomac", "Sinus uniquement"], "rt_fin"),
      q("a6", "princ", "Les 3 catégories de médicaments du système pulmonaire (synthèse Médication) (plusieurs réponses) :", ["Anticholinergiques", "Bêta-mimétiques", "Corticostéroïdes"], ["Diurétiques"], "rt_med2"),
      q("a7", "princ", "Chez le muco, on ajoute à l'aérosolthérapie (plusieurs réponses) :", ["Un mucolytique", "Un antibiotique"], ["Un diurétique", "Un curare"], "rt_med2"),
      q("a8", "princ", "Triade de la BPCO citée au cours de réa :", ["Bronchoconstriction, inflammation, sécrétions"], ["Fièvre, toux, frissons", "Hypotension, tachycardie, oligurie", "Douleur, raideur, gonflement"], "rt_scj"),
      q("a9", "princ", "Effets secondaires que le kiné surveille pendant un aérosol (plusieurs réponses) :", ["Tachycardie des bronchodilatateurs", "Irritation de gorge", "Sécheresse buccale"], ["Hyperglycémie aiguë systématique"], "rt_fin"),
      // dispo
      q("b1", "dispo", "Principal inconvénient de l'aérosol doseur pressurisé :", ["La coordination entre inspiration et délivrance"], ["Il demande 60 L/min de débit inspiratoire", "Il ne fonctionne qu'à l'hôpital", "Il est électrique"], "rt_med"),
      q("b2", "dispo", "Débit inspiratoire nécessaire pour un inhalateur à poudre sèche :", ["30 à 60 L/min"], ["1 à 2 L/min", "200 L/min", "Aucun"], "rt_med"),
      q("b3", "dispo", "Avantages de la chambre d'inhalation (plusieurs réponses) :", ["Limite le dépôt oro-pharyngé", "Plus de médicament inhalé", "Utilisable chez l'enfant et l'adulte"], ["Supprime le besoin d'inspirer"], "rt_med"),
      q("b4", "dispo", "Avec quoi fonctionne un nébuliseur pneumatique selon le cours de réa ?", ["Air comprimé mural ou compresseur électrique (pas d'oxygène)"], ["Uniquement sur bouteille d'O2 pur", "Ultrasons à 1-3 MHz", "À la main"], "rt_scj"),
      q("b5", "dispo", "Débit minimal d'un nébuliseur pneumatique :", ["8 L/min"], ["1 L/min", "60 L/min", "0,5 L/min"], "rt_scj"),
      q("b6", "dispo", "Sous 8 L/min, que se passe-t-il ?", ["Les particules sont plus grosses et vont moins loin"], ["Les particules vont plus loin", "Le nébuliseur explose", "Rien"], "rt_scj"),
      q("b7", "dispo", "Les 5 pièces du nébuliseur pneumatique (plusieurs réponses) :", ["Masque", "Gicleur", "Parties supérieure et inférieure de la cupule", "Tuyau"], ["Manomètre de PEP"], "rt_scj"),
      q("b8", "dispo", "Pièce souvent perdue au nettoyage :", ["Le gicleur"], ["Le masque", "Le tuyau", "Le compresseur"], "rt_scj"),
      q("b9", "dispo", "Nébuliseur ultrasonique (plusieurs réponses) :", ["Quartz de 1 à 3 MHz", "Particules petites qui vont loin", "Beaucoup de pertes"], ["Fonctionne uniquement à l'O2"], "rt_scj"),
      q("b10", "dispo", "Inconvénient du nébuliseur à ultrasons (fin de cours 24-25) :", ["Certains médicaments sont altérés par la chaleur"], ["Il est très bruyant", "Il ne nébulise rien", "Il nécessite 60 L/min"], "rt_fin"),
      q("b11", "dispo", "D'où vient l'énergie qui disperse la poudre d'un DPI ?", ["De l'inspiration du patient"], ["D'un gaz propulseur", "D'un compresseur", "D'une pile"], "rt_scj"),
      // prise
      q("c1", "prise", "Technique MDI : comment inspirer ?", ["Lentement et profondément par la bouche, en appuyant pendant l'inspiration"], ["Très vite par le nez", "Appuyer puis attendre 10 s avant d'inspirer", "Glotte fermée"], "rt_med"),
      q("c2", "prise", "Technique poudre sèche : comment inspirer ?", ["Rapide et profonde"], ["Lente et superficielle", "Par le nez", "En expirant d'abord dans le système"], "rt_med"),
      q("c3", "prise", "Durée de l'apnée télé-inspiratoire après un MDI ou une poudre :", ["10 s"], ["1 s", "60 s", "Aucune"], "rt_med"),
      q("c4", "prise", "Pourquoi rincer la bouche après un corticoïde inhalé ?", ["Éviter candidose et raucité"], ["Pour diminuer la tachycardie", "Pour augmenter l'effet", "Ce n'est pas utile"], "rt_med"),
      q("c5", "prise", "Erreur avec un inhalateur à poudre :", ["Expirer dans le système"], ["Expirer à fond hors du système", "Inspirer rapidement", "Faire une apnée de 10 s"], "rt_med"),
      q("c6", "prise", "Avant d'utiliser un MDI, on doit :", ["Le secouer"], ["Le chauffer", "Le remplir d'eau", "Le démonter"], "rt_med"),
      q("c7", "prise", "Entretien de la chambre d'inhalation :", ["Détergent puis bien sécher (pas d'eau seule)"], ["Eau chaude seulement", "Jamais nettoyer", "Alcool à 90° et la laisser mouillée"], "rt_med"),
      q("c8", "prise", "Position de la chambre d'inhalation pendant le traitement :", ["Horizontale"], ["Verticale vers le haut", "Verticale vers le bas", "Indifférente"], "rt_med"),
      q("c9", "prise", "Durée d'un aérosol au nébuliseur (Lamotte) :", ["5 à 10 min maximum, arrêter dès que c'est fini"], ["45 min", "2 h", "1 min exactement"], "rt_lam"),
      q("c10", "prise", "Consignes du nébuliseur (plusieurs réponses) :", ["Patient et nébuliseur verticaux", "Respiration buccale", "Pas dans l'heure qui précède le coucher"], ["Patient couché à plat", "Respiration nasale avec embout buccal"], "rt_lam"),
      q("c11", "prise", "Patient incapable de coordonner un MDI : solution ?", ["Ajouter une chambre d'inhalation (ou poudre ou nébuliseur)"], ["Doubler les bouffées", "Arrêter le traitement", "Appuyer après l'expiration"], "rt_med"),
      // ordre
      q("o1", "ordre", "Quand faire l'aérosol par rapport à la séance de kiné (Lamotte) ?", ["Avec le patient, sinon de préférence avant la séance"], ["Toujours après", "Jamais le même jour", "Au milieu de la toux"], "rt_lam"),
      q("o2", "ordre", "Sibilants avant la séance :", ["Bronchodilatateur d'abord, pas de désencombrement tant que le spasme persiste"], ["ELTGOL immédiat", "AFE rapide", "Lysomucil seul puis toux"], "rt_aus"),
      q("o3", "ordre", "Après un fluidifiant chez un patient qui tousse mal :", ["Le kiné passe désencombrer (risque de noyer le patient)"], ["On le laisse seul", "On donne un antitussif", "On attend 2 jours"], "rt_cr0110"),
      q("o4", "ordre", "Quel aérosol peut précéder une aspiration ?", ["Un aérosol hypertonique (réflexe de toux)"], ["Un aérosol de Lasix", "Un aérosol d'Augmentin oral", "Aucun"], "rt_cr1411"),
      q("o5", "ordre", "Ordre chez le nourrisson (MSP bronchiolite) :", ["VAS (NaCl 0,9 %), aérosol (NaCl 3 % + salbutamol), ELPr, toux provoquée, mouchage"], ["ELPr, aérosol, VAS, toux", "Toux, aérosol, rien", "Aérosol après la séance seulement"], "rt_bronch"),
      q("o6", "ordre", "Pourquoi des puffs chez l'intubé ?", ["Prévention et traitement des bronchospasmes, avec suivi des résistances sur le ventilateur"], ["Pour sédater", "Pour remplacer la PEEP", "Pour nourrir le patient"], "rt_scj"),
      q("o7", "ordre", "Le Lysomucil en aérosol diminue-t-il une toux grasse selon M. Crombin ?", ["Non, il peut même l'augmenter"], ["Oui, c'est un antitussif", "Oui, en 5 min", "Oui, chez l'enfant"], "rt_0802"),
      q("o8", "ordre", "BPCO aux urgences (cas du 24/04/2025) : ordre proposé ?", ["Bronchodilatateurs (en surveillant la FC), sérum physiologique, AFE, ELTGOL"], ["ELTGOL, puis bronchodilatateurs le lendemain", "Lysomucil seul", "Aspiration nasale d'emblée"], "rt_cr2404"),
      // bd
      q("d1", "bd", "Traitement de choix du bronchospasme :", ["Les β2-mimétiques"], ["Les corticoïdes inhalés seuls", "Les diurétiques", "Les antibiotiques"], "rt_med"),
      q("d2", "bd", "Délai et durée d'action d'un β2 de courte durée :", ["5-10 min, jusqu'à 6 h"], ["2 h, pendant 1 semaine", "Immédiat, 30 s", "24 h, pendant 1 mois"], "rt_med"),
      q("d3", "bd", "Effets indésirables des β2-mimétiques (plusieurs réponses) :", ["Troubles du rythme, tachycardie", "Tremblements", "Hypokaliémie"], ["Sécheresse buccale comme effet principal", "Candidose"], "rt_med"),
      q("d4", "bd", "Effet indésirable principal des anticholinergiques :", ["Sécheresse buccale"], ["Hypokaliémie", "Candidose", "Hypertension sévère"], "rt_med"),
      q("d5", "bd", "Les anticholinergiques agissent sur :", ["Les récepteurs muscariniques"], ["Les récepteurs β2", "Les récepteurs nicotiniques du muscle strié", "Les récepteurs GABA"], "rt_med"),
      q("d6", "bd", "Atrovent contient :", ["De l'ipratropium (anticholinergique)"], ["Du salbutamol", "Du budésonide", "Du furosémide"], "rt_scj"),
      q("d7", "bd", "Duovent associe :", ["Fénotérol + ipratropium"], ["Budésonide + formotérol", "Salbutamol seul", "Furosémide + potassium"], "rt_scj"),
      q("d8", "bd", "Ventolin contient :", ["Du salbutamol (β2-mimétique)"], ["De l'ipratropium", "Du budésonide", "De la N-acétylcystéine"], "rt_scj"),
      q("d9", "bd", "Spiriva (tiotropium) est :", ["Un anticholinergique de longue durée"], ["Un corticoïde", "Un antibiotique", "Un fluidifiant"], "rt_bpco"),
      q("d10", "bd", "Pourquoi les anticholinergiques ont-ils peu d'effets systémiques ?", ["Ils sont peu absorbés"], ["Ils sont détruits par la bouche", "Ils ne passent pas les bronches", "Ils sont injectés"], "rt_med"),
      q("d11", "bd", "Inconvénients des bronchodilatateurs cités au CR du 12/11/2026 (plusieurs réponses) :", ["Tachycardie", "Tremblements", "Énervement"], ["Somnolence profonde", "Bradycardie sévère"], "rt_cr1211"),
      q("d12", "bd", "Combivent associe :", ["Salbutamol + ipratropium"], ["Fénotérol + budésonide", "Tiotropium + formotérol", "Furosémide + spironolactone"], "rt_scj"),
      // cortico
      q("e1", "cortico", "Effets indésirables des corticoïdes inhalés (plusieurs réponses) :", ["Candidose", "Raucité de la voix", "Risque accru de pneumonie"], ["Hypokaliémie aiguë", "Sécheresse buccale anticholinergique"], "rt_med"),
      q("e2", "cortico", "Corticoïdes inhalés et mortalité du BPCO :", ["Aucun effet sur la mortalité (preuve élevée)"], ["Ils divisent la mortalité par 2", "Ils l'augmentent", "Non étudié"], "rt_med"),
      q("e3", "cortico", "Corticoïdes inhalés seuls et exacerbations :", ["Réduction de la fréquence (preuve faible)"], ["Suppression totale", "Augmentation", "Aucun effet (preuve élevée)"], "rt_med"),
      q("e4", "cortico", "Pulmicort contient :", ["Du budésonide (corticoïde)"], ["Du salbutamol", "De l'ipratropium", "Du paracétamol"], "rt_cr0110"),
      q("e5", "cortico", "Patient corticodépendant : précaution kiné ?", ["Peau et vaisseaux fragiles : pressions manuelles prudentes"], ["Aucune", "Pressions plus fortes", "Interdiction de toute kiné"], "rt_bcr"),
      q("e6", "cortico", "Effets des corticoïdes au long cours selon Lamotte (plusieurs réponses) :", ["Amyotrophie", "Ostéoporose"], ["Hypertrophie musculaire", "Densité osseuse augmentée"], "rt_lam"),
      q("e7", "cortico", "Médrol contient :", ["De la méthylprednisolone (corticoïde)"], ["Du paracétamol", "Du furosémide", "De l'amoxicilline"], "rt_scj"),
      q("e8", "cortico", "Innovair et Symbicort sont :", ["Des associations bronchodilatateur de longue durée + corticoïde"], ["Des antibiotiques", "Des diurétiques", "Des fluidifiants"], "rt_rdysp"),
      // fluid
      q("f1", "fluid", "NaCl 20 % sert à :", ["Déclencher la toux chez l'adulte"], ["Diluer un médicament", "Laver le nez du nourrisson", "Traiter l'œdème sous-muqueux du bébé"], "rt_scj"),
      q("f2", "fluid", "NaCl 3 % est utilisé :", ["En pédiatrie (œdème sous-muqueux, bronchiolite)"], ["Pour faire tousser l'adulte", "En IV contre l'hypotension", "Jamais"], "rt_scj"),
      q("f3", "fluid", "NaCl 0,9 % sert à (plusieurs réponses) :", ["Diluer", "Fluidifier les sécrétions", "Laver le nez"], ["Provoquer un bronchospasme"], "rt_scj"),
      q("f4", "fluid", "Lysomucil (N-acétylcystéine) (plusieurs réponses) :", ["Fluidifiant des sécrétions", "Antidote du paracétamol en IV"], ["Bronchodilatateur", "Antibiotique"], "rt_scj"),
      q("f5", "fluid", "Comment le cours de réa qualifie-t-il le Lysomucil en EBM ?", ["« Faux en EBM » (peu de preuves)"], ["Niveau A", "Traitement de référence de la BPCO", "Recommandé chez tous les patients"], "rt_scj"),
      q("f6", "fluid", "Patient qui tousse mal et reçoit un fluidifiant sans kiné :", ["Risque d'être « noyé » dans ses sécrétions"], ["Il guérit plus vite", "Aucun risque", "Il fait une hypoglycémie"], "rt_cr0110"),
      q("f7", "fluid", "Aérosol de bronchiolite cité dans la MSP bronchiolite :", ["NaCl 3 % + salbutamol"], ["NaCl 20 % + Lasix", "Lysomucil + Augmentin", "Morphine"], "rt_bronch"),
      // autres
      q("g1", "autres", "Médicaments « à savoir pour l'examen » (CR 01/10/2026) (plusieurs réponses) :", ["Lasix (diurétique)", "Noradrénaline (vasopresseur)", "Augmentin et Biclar (antibiotiques)"], ["Lysomucil (antibiotique)", "Budésonide (diurétique)"], "rt_cr0110"),
      q("g2", "autres", "Lasix (furosémide) est :", ["Un diurétique"], ["Un antibiotique", "Un corticoïde", "Un bronchodilatateur"], "rt_cr0110"),
      q("g3", "autres", "Pourquoi le Lasix est-il intéressant dans un bilan ?", ["Il peut signaler une surcharge ou une insuffisance rénale modérée ; trop de Lasix donne une hypotension"], ["Il indique un asthme", "Il indique une bronchiolite", "Aucun intérêt"], "rt_0802"),
      q("g4", "autres", "Dafalgan est :", ["Du paracétamol (antalgique, antipyrétique)"], ["Un anti-inflammatoire non stéroïdien", "Un corticoïde", "Un opiacé fort"], "rt_scj", "Le paracétamol n'est pas anti-inflammatoire."),
      q("g5", "autres", "Dose maximale de paracétamol chez l'adulte (cours de réa, EXAM) :", ["4 × 1 g/jour"], ["10 g/jour", "1 g/semaine", "20 g/jour"], "rt_scj"),
      q("g6", "autres", "Patient sous anticoagulants : précaution pour l'aspiration ?", ["Ne pas aspirer par le nez"], ["Aspirer plus fort", "Aucune", "Aspirer en descendant"], "rt_cr0304"),
      q("g7", "autres", "Effets des opiacés à connaître (plusieurs réponses) :", ["Dépression respiratoire (hypercapnie)", "Somnolence", "Constipation"], ["Bronchodilatation puissante", "Hyperventilation"], "rt_scj"),
      q("g8", "autres", "Les curares :", ["Paralysent les muscles striés mais n'endorment pas"], ["Sont des anesthésiants", "Sont des antibiotiques", "Sont des bronchodilatateurs"], "rt_scj"),
      q("g9", "autres", "Antibiotique inhalé contre le Pseudomonas chez le muco :", ["Tobramycine"], ["Paracétamol", "Lasix", "Salbutamol"], "rt_patho"),
      q("g10", "autres", "Antibiotiques en bronchiolite :", ["Sans intérêt sauf surinfection"], ["Systématiques", "Toujours en aérosol", "Remplacent la désobstruction nasale"], "rt_bronch"),
      q("g11", "autres", "Morphine par voie systémique : usage cité dans la synthèse Dyspnée :", ["Dyspnée réfractaire (la plupart répondent à 10 mg)"], ["Désencombrement", "Bronchodilatation", "Traitement du Pseudomonas"], "rt_dys"),
      q("g12", "autres", "Augmentin est :", ["Un antibiotique à large spectre"], ["Un diurétique", "Un corticoïde", "Un vasopresseur"], "rt_cr0110")
    ],
    patients: [
      { id: "rt_p11", nom: "Patiente BPCO qui prend mal son inhalateur à poudre (cas d'entraînement)", origine: "invente", src: "rt_med", desc: "Cas construit avec la synthèse Médicaments : souffle dans l'inhalateur, inspire lentement, ne se rince pas la bouche ; voix rauque.", attrs: { dyspnee: true, levres: true } },
      { id: "rt_p12", nom: "Nourrisson en bronchiolite sous aérosol (cas d'entraînement)", origine: "invente", src: "rt_bronch", desc: "Cas construit avec la MSP bronchiolite : proclive 30°, lunettes, toux grasse.", attrs: { bebe: true, o2: "lunettes", toux: true } }
    ],
    cas: [
      { id: "rt_c11", origine: "invente", src: ["rt_med", "rt_lam"], patient: "rt_p11", titre: "Choix : corriger la prise d'un inhalateur à poudre",
        fiche: "Cas d'entraînement : femme de 66 ans, BPCO, inhalateur à poudre (bronchodilatateur + corticoïde) le matin. Elle souffle dans l'inhalateur avant d'inspirer, inspire lentement, ne retient pas sa respiration et ne se rince pas la bouche. Voix rauque depuis quelques semaines.",
        etapes: [
          { type: "choix", titre: "Erreurs repérées", consigne: "Coche les vraies erreurs.", src: "rt_med", items: [
            { t: "Souffler dans l'inhalateur", ok: true },
            { t: "Inspiration lente avec une poudre", ok: true },
            { t: "Pas d'apnée de 10 s", ok: true },
            { t: "Pas de rinçage de bouche après un corticoïde", ok: true },
            { t: "Prendre l'inhalateur assise", ok: false, why: "Position assise ou debout correcte." }
          ] },
          { type: "choix", titre: "Correction et lien avec la séance", consigne: "Coche les conseils justes.", src: "rt_med", items: [
            { t: "Expirer à fond hors du système, puis inspiration rapide et profonde", ok: true },
            { t: "Apnée de 10 s puis expiration", ok: true },
            { t: "Rincer la bouche (raucité et candidose liées au corticoïde)", ok: true },
            { t: "Prendre le bronchodilatateur avant la séance de revalidation", ok: true },
            { t: "Passer à un MDI sans chambre si elle coordonne mal", ok: false, why: "Le MDI demande encore plus de coordination ; sinon chambre d'inhalation." }
          ] },
          { type: "lecture", titre: "À retenir", html: "<p>Poudre : expirer hors du système, inspiration rapide et profonde (30-60 L/min), apnée 10 s, rincer la bouche si corticoïde. MDI : secouer, expirer, inspiration lente et profonde en appuyant, apnée 10 s, rincer. La raucité est un effet indésirable ORL des corticoïdes inhalés.</p>" }
        ] },
      { id: "rt_c12", origine: "invente", src: ["rt_bronch", "rt_bres", "rt_cr1911"], patient: "rt_p12", titre: "Choix : ordre de séance chez un nourrisson en bronchiolite",
        fiche: "Cas d'entraînement : nourrisson de 5 mois, 2e épisode de bronchiolite, toux grasse, nez encombré, aérosol prescrit (NaCl 3 % + salbutamol), pas de sibilants aujourd'hui.",
        etapes: [
          { type: "choix", titre: "Ordre et gestes", consigne: "Coche les étapes justes.", src: "rt_bronch", items: [
            { t: "Red flags et paramètres puis auscultation", ok: true },
            { t: "Désencombrer les VAS avec du NaCl 0,9 % réchauffé", ok: true },
            { t: "Aérosol prescrit (NaCl 3 % + salbutamol) avant l'ELPr", ok: true },
            { t: "ELPr en proclive 30°, main abdominale sans pression", ok: true },
            { t: "Toux provoquée, mouchage et DRR, puis auscultation finale", ok: true },
            { t: "Clapping et drainage postural", ok: false, why: "Contre-indiqués chez le nourrisson (HAS 2019)." },
            { t: "Aérosol à la fin de la séance seulement", ok: false, why: "L'aérosol se fait avant la séance." }
          ] },
          { type: "lecture", titre: "À retenir", html: "<p>Ordre de la MSP bronchiolite : red flags, auscultation, VAS (NaCl 0,9 %), aérosol (NaCl 3 % + salbutamol), ELPr, toux provoquée, mouchage + DRR, auscultation finale. Pas de KR en phase spastique. Pour un 1er épisode avant 12 mois, la HAS 2019 ne recommande pas la kiné de désencombrement.</p>" }
        ] }
    ]
  };

  // =====================================================================
  // QCM COMPLÉMENTAIRES (au moins 15 questions par chapitre)
  // =====================================================================
  desenc.qcm.push(
    // preuve
    q("v6", "preuve", "Qui a publié en 2016 la revue qui classe les techniques de désencombrement par niveau de preuve ?", ["Cabillic et al."], ["Postiaux", "Chevalier", "Langer"], "rt_kpr"),
    q("v7", "preuve", "Combien de techniques manuelles de niveau B chez l'adulte cite le cours de réa (en plus du drainage postural) ?", ["3 (ELTGOL, DA, ACBT)"], ["1", "7", "Aucune"], "rt_scj"),
    q("v8", "preuve", "L'AFE est décrite dans les notes 2023-24 comme :", ["« Pas validée mais efficace »"], ["Interdite", "La seule technique validée", "Une technique de niveau A"], "rt_lvi"),
    q("v9", "preuve", "Le drainage postural est de niveau :", ["B, mais adjuvant occasionnel"], ["A", "C", "Non évalué"], "rt_kpr"),
    q("v10", "preuve", "Quelle technique est marquée « validée en pédia » dans la fiche des profs ?", ["L'ELPr"], ["L'ACBT", "L'EDIC", "L'IPV"], "rt_tkr"),
    q("v11", "preuve", "Qui est l'auteur associé à l'ELTGOL dans la fiche ?", ["Guy Postiaux"], ["Jean Chevalier", "Cabillic", "Garcia-Aymerich"], "rt_tkr"),
    q("v12", "preuve", "Qui est l'auteur associé au drainage autogène dans la fiche ?", ["Chevalier"], ["Postiaux", "Lamotte", "Manning"], "rt_tkr"),
    q("v13", "preuve", "Niveau de preuve de l'ELTGOL, du DA et de l'ACBT :", ["B"], ["A", "C", "D"], "rt_kpr"),
    q("v14", "preuve", "Quelles techniques ne font pas partie des 4 de niveau B ? (plusieurs réponses)", ["AFE", "PEP oscillante"], ["ELTGOL", "Drainage autogène"], "rt_kpr"),
    q("v15", "preuve", "Le niveau de preuve des PEP et PEP oscillantes est :", ["Faible"], ["Élevé", "B", "A"], "rt_kpr"),
    // acbt
    q("a15", "acbt", "Pourquoi l'apnée télé-inspiratoire dans l'ACBT ?", ["Éviter l'asynchronisme respiratoire et homogénéiser la ventilation"], ["Augmenter la PaCO2", "Fermer la glotte", "Déclencher un bronchospasme"], "rt_tkr"),
    // afe
    q("f14", "afe", "L'AFE peut être active ou passive. Cela signifie :", ["Réalisée par le patient (active) ou par le kiné (passive)"], ["Faite avec ou sans aérosol", "Faite debout ou couché", "Faite le matin ou le soir"], "rt_tkr"),
    q("f15", "afe", "Précautions de dosage de l'AFE citées (plusieurs réponses) :", ["Pacemaker", "Corticoïdes"], ["Port de lunettes", "Groupe sanguin O"], "rt_tkr"),
    // dp
    q("x10", "dp", "Le drainage postural verticalise :", ["La bronche segmentaire ou lobaire du territoire à désencombrer"], ["La trachée vers le bas", "Le diaphragme", "L'œsophage"], "rt_tkr"),
    q("x11", "dp", "Chez le muco, pourquoi préférer le DA aux postures déclives ?", ["Les postures déclives favorisent le RGO"], ["Le DA est plus long", "Les postures déclives sont trop efficaces", "Le DA nécessite un appareil"], "rt_muco"),
    q("x12", "dp", "Chez le non-hypersécrétant, le drainage postural est :", ["Sans indication"], ["Indispensable", "La technique de choix", "À faire 2 h par jour"], "rt_tkr"),
    q("x13", "dp", "Les percussions (clapping) sont décrites dans la fiche des profs :", ["Seulement citées avec le DP, sans description"], ["En détail avec fréquence et durée", "Comme technique de niveau A", "Comme technique pédiatrique recommandée"], "rt_tkr"),
    q("x14", "dp", "Chez l'intubé, à quoi servent les changements de position ?", ["Orienter la bronche vers les conduits supérieurs pour récolter les sécrétions"], ["Remplacer l'aspiration définitivement", "Augmenter la FiO2", "Aucun intérêt"], "rt_casr"),
    q("x15", "dp", "Qui a montré l'effet des vibrations sur la dyspnée (stimulation des intercostaux) ?", ["Manning (1991)"], ["O'Neil (1983)", "Langer (2009)", "Cabillic (2016)"], "rt_dys"),
    // instr
    q("n12", "instr", "Chez le muco, la PEP permet (plusieurs réponses) :", ["Une élimination facilitée des sécrétions", "Une diminution du VR"], ["Une augmentation du collapsus", "Une baisse de la ventilation"], "rt_muco"),
    q("n13", "instr", "La PEP continue s'applique :", ["Pendant toute l'expiration, à travers une valve à résistance + manomètre"], ["Pendant l'inspiration seulement", "Sans valve", "En apnée"], "rt_kpr"),
    q("n14", "instr", "L'IPV combine (plusieurs réponses) :", ["Ventilation", "Drainage", "Nébulisation"], ["Aspiration trachéale"], "rt_kpr"),
    q("n15", "instr", "Pneumothorax : pourquoi le bulling n'est-il pas adapté ?", ["Il fait travailler l'expiration alors qu'on veut regonfler le poumon"], ["Il est trop inspiratoire", "Il augmente la FiO2", "Il est trop cher"], "rt_cr0110"),
    // pedia
    q("b20", "pedia", "Âge à partir duquel l'enfant peut faire les manœuvres forcées comme l'adulte (cours pédiatrique) :", ["5-7 ans"], ["6 mois", "15 ans", "18 ans"], "rt_ped"),
    // choix
    q("c12", "choix", "Pas d'encombrement mais hypoventilation localisée : on propose :", ["Une technique inspiratoire (EDIC, SI)"], ["Un désencombrement distal", "Un clapping", "Rien du tout"], "rt_casr"),
    q("c13", "choix", "Patient dyspnéique en décompensation : peut-on faire un ELTGOL ?", ["Non : d'abord soulager et traiter la cause"], ["Oui, 10 manœuvres", "Oui, en DL du côté sain", "Oui, avec un huffing fort"], "rt_tkr"),
    q("c14", "choix", "Hémoptysie pendant la séance :", ["Arrêter ou adapter la séance"], ["Augmenter les AFE rapides", "Continuer sans changer", "Faire un drainage postural"], "rt_kpr"),
    q("c15", "choix", "Pourquoi toujours dire au jury qu'on vérifie après la technique ?", ["La clinique et les paramètres valident ou non le choix"], ["Pour gagner du temps", "Ce n'est pas utile", "Pour remplir la grille d'anamnèse"], "rt_cr2111")
  );

  ventil.qcm.push(
    q("k13", "ctrl", "Respiration carrée et ventilation dirigée Te > Ti sont citées pour :", ["Diminuer la FR et l'air trapping"], ["Augmenter la FR", "Fermer la glotte", "Provoquer la toux"], "rt_alice"),
    q("k14", "ctrl", "En crise d'asthme, le CR du 15/05/2025 parle de :", ["Polypnée à haut volume pour diminuer les résistances"], ["Apnée prolongée", "Polypnée à petits volumes obligatoire", "Toux glotte fermée"], "rt_l2103"),
    q("k15", "ctrl", "Le contrôle ventilatoire correspond à quelle étape de l'ACBT ?", ["L'étape 1"], ["L'étape 3 (huffing)", "Il n'en fait pas partie", "La toux finale"], "rt_tkr"),
    q("l8", "plb", "Les lèvres pincées sont une des deux façons de bronchodilater sans médicament. L'autre est :", ["L'expiration lente glotte ouverte"], ["Le huffing rapide", "L'apnée glotte fermée", "Le décubitus dorsal"], "rt_scj"),
    q("l9", "plb", "Selon la synthèse Dyspnée, qui a montré l'intérêt des lèvres pincées sur la dyspnée ?", ["Casaburi (2009)"], ["Postiaux", "Gimenez (1982)", "Cabillic (2016)"], "rt_dys"),
    q("l10", "plb", "Avec quelles techniques combine-t-on bien les lèvres pincées ? (plusieurs réponses)", ["ELTGOL", "Expansions thoraciques de l'ACBT", "AFE lente"], ["Huffing vigoureux chez l'emphysémateux"], "rt_tkr"),
    q("l11", "plb", "Pink puffer : caractéristiques (plusieurs réponses) :", ["Maigre et dyspnéique", "Lèvres pincées", "Peu d'expectoration"], ["Obèse et cyanosé", "Très encombré"], "rt_fbpco"),
    q("l12", "plb", "Que veut dire « PEP » quand on parle de lèvres pincées dans certaines synthèses ?", ["Point d'égale pression (à préciser à l'oral)"], ["Pression expiratoire de pointe uniquement", "Pneumonie en phase", "Pression en éponge pulmonaire"], "rt_fbpco"),
    q("l13", "plb", "Pourquoi les lèvres pincées limitent-elles le collapsus ?", ["La pression intrabronchique reste plus haute plus longtemps, le point d'égale pression recule"], ["Elles augmentent la pression pleurale", "Elles ferment la glotte", "Elles accélèrent le débit"], "rt_crombin"),
    q("l14", "plb", "Effet des lèvres pincées sur le rapport Ti/Te :", ["Le temps expiratoire s'allonge (Te > Ti)"], ["Le temps inspiratoire s'allonge", "Aucun effet", "Te devient nul"], "rt_cr1510"),
    q("l15", "plb", "Chez quel type de BPCO les lèvres pincées sont-elles spontanées ?", ["L'emphysémateux"], ["Le bronchiteux chronique obèse", "L'asthmatique en rémission", "Le nourrisson"], "rt_fbpco"),
    q("y14", "dysp", "Pourquoi « calmer vos patients » diminue-t-il la dyspnée ?", ["La dyspnée est modulée par des facteurs psycho-affectifs (cortex limbique)"], ["Cela augmente la FiO2", "Cela supprime l'air trapping", "Cela n'a aucun effet"], "rt_dys"),
    q("y15", "dysp", "Patient en détresse encombré : le DL est-il la meilleure idée selon les notes 2023-24 ?", ["Non, pas en situation de détresse"], ["Oui, toujours", "Oui, s'il est somnolent", "Oui, en Trendelenburg"], "rt_l3011"),
    q("u14", "dv", "Pourquoi le médecin ne lâche-t-il jamais le tube pendant le retournement ?", ["Risque d'extubation accidentelle"], ["Pour mesurer la TA", "Pour régler la PEEP", "Par habitude"], "rt_cr2111"),
    q("u15", "dv", "Auscultation en prone : quelle différence relève-t-on ?", ["Entre poumon antérieur et postérieur (la partie postérieure descend plus bas)"], ["Aucune", "Uniquement les bruits cardiaques", "Entre les deux apex seulement"], "rt_cr2404"),
    q("r9", "imt", "Où s'insère le diaphragme selon le CR du 03/10/2024 ?", ["Face interne de K6 à K12"], ["Face externe de K1 à K3", "Sur le sternum uniquement", "Sur la clavicule"], "rt_crombin"),
    q("r10", "imt", "Aide inspiratoire minimale pour compenser les résistances du tube :", ["Environ 7 cmH2O"], ["30 cmH2O", "0 cmH2O", "50 cmH2O"], "rt_cr2111"),
    q("r11", "imt", "PImax se mesure depuis :", ["Le VR (ou la CRF)"], ["La CPT", "Le volume courant uniquement", "Pendant la toux"], "rt_crombin"),
    q("r12", "imt", "PEmax se mesure depuis :", ["La CPT (ou la CRF)"], ["Le VR", "Le volume courant", "Pendant une apnée glotte ouverte"], "rt_crombin"),
    q("r13", "imt", "Le SNIP test est :", ["Un test de reniflement pour évaluer les inspirateurs"], ["Un test de toux", "Un test de marche", "Une mesure de la SpO2"], "rt_crombin"),
    q("r14", "imt", "Le T-tube au sevrage permet :", ["Que le patient réutilise ses muscles respiratoires"], ["D'augmenter l'aide inspiratoire", "De curariser", "De supprimer l'O2"], "rt_cr2111"),
    q("r15", "imt", "Pdi (pression transdiaphragmatique) =", ["Pabdo - Ppl"], ["Ppl - Palv", "Pbouche + Ppl", "PEEP - Pplateau"], "rt_crombin"),
    q("z7", "edu", "BPCO hypercapnique sous O2 : cible de SpO2 à expliquer au patient :", ["88-92 %"], ["98-100 %", "70 %", "Aucune"], "rt_cr2404"),
    q("z8", "edu", "Quand prendre le bronchodilatateur par rapport à la séance ?", ["Avant la séance et avant l'effort"], ["Uniquement le soir", "Jamais", "Après la séance seulement"], "rt_med"),
    q("z9", "edu", "Lavage de nez du nourrisson : quand le conseiller aux parents ?", ["Avant le repas et le coucher"], ["Après le repas", "Une fois par semaine", "Jamais"], "rt_cr1911"),
    q("z10", "edu", "Après un séjour en USI, éléments d'éducation cités (plusieurs réponses) :", ["Hypotension orthostatique", "Auto-exercices musculaires, de mobilité et respiratoires"], ["Arrêt de toute activité", "Port d'une ceinture serrée"], "rt_casr"),
    q("z11", "edu", "Après un corticoïde inhalé, quel geste éduquer ?", ["Rincer la bouche"], ["Faire une apnée de 2 min", "Boire du café", "Tousser 10 fois"], "rt_med"),
    q("z12", "edu", "Quelles techniques le patient peut-il apprendre à faire seul ? (plusieurs réponses)", ["Drainage autogène", "Lèvres pincées", "Cocher de fiacre"], ["Aspiration endotrachéale", "Décubitus ventral"], "rt_tkr"),
    q("z13", "edu", "L'hygiène de vie fait partie de l'éducation (plusieurs réponses) :", ["Sevrage tabagique", "Hydratation et alimentation", "Activité physique"], ["Sédentarité conseillée"], "rt_rbpco"),
    q("z14", "edu", "BPCO GOLD 4 hospitalisé : la marche fait-elle partie des traitements cités ?", ["Oui"], ["Non, interdite", "Seulement après 6 mois", "Seulement sous VNI"], "rt_cr1510"),
    q("z15", "edu", "Pourquoi éduquer à la toux en post-op ?", ["Pour expectorer efficacement en protégeant la cicatrice"], ["Pour supprimer la toux", "Pour augmenter la douleur", "Ce n'est pas utile"], "rt_post"),
    q("o17", "pos", "Pourquoi un nourrisson en proclive 30° ? (plusieurs réponses)", ["Moins de RGO", "Moins d'œdème des muqueuses et d'encombrement"], ["Augmenter la pression intracrânienne", "Faciliter le clapping"], "rt_bronch"),
    q("m20", "mob", "Le passage couché-debout fait :", ["Augmenter la FC (précharge et VES diminuent)"], ["Baisser la FC", "Augmenter la précharge", "Aucun effet"], "rt_scj")
  );

  reval.qcm.push(
    q("g13", "indic", "Muscles dont la force diminue chez le BPCO (Casaburi 2009) (plusieurs réponses) :", ["Grand pectoral", "Grand dorsal", "Quadriceps"], ["Aucun muscle"], "rt_bpco"),
    q("g14", "indic", "Oxygénothérapie de longue durée : durée minimale citée :", ["16 h/24"], ["1 h/24", "4 h/24", "Uniquement la nuit 2 h"], "rt_patho"),
    q("g15", "indic", "Phase 3 de la réadaptation (Lamotte) :", ["L'entretien"], ["L'hôpital", "Les soins intensifs", "La pré-op"], "rt_lam"),
    q("i15x", "presc", "Dose idéale d'exercice selon Lamotte (cardio) :", ["1500 à 2000 kcal/semaine"], ["100 kcal/semaine", "10 000 kcal/jour", "0 kcal"], "rt_lam"),
    q("j10", "endur", "Effets de l'endurance chez le BPCO (plusieurs réponses) :", ["Capacité d'exercice", "Qualité de vie", "Dyspnée d'effort"], ["VEMS normalisé", "Guérison de l'emphysème"], "rt_bpco"),
    q("j11", "endur", "Autre schéma d'IT cité par Lamotte :", ["1 min à 90 % / 2 min à 60-70 %"], ["10 min à 100 % / 1 min à 0 %", "30 min à 100 %", "1 h à 20 %"], "rt_lam"),
    q("j12", "endur", "Pourquoi l'IT convient-il au patient très dyspnéique ?", ["Les phases intenses sont courtes : intensité plus haute avec moins d'essoufflement cumulé"], ["Il n'y a jamais d'effort", "Il supprime l'O2", "Il dure 3 h"], "rt_lam"),
    q("j13", "endur", "Exemples d'endurance proposés dans les rapports (plusieurs réponses) :", ["Marche sur tapis", "Vélo", "Rameur"], ["Repos au lit"], "rt_rdysp"),
    q("j14", "endur", "Intensité de l'endurance continue en FC selon Lamotte :", ["70-85 % de la FCmax de l'épreuve d'effort"], ["40 % de la FC de repos", "100 % de 220 - âge", "FC de repos"], "rt_lam"),
    q("j15", "endur", "Durée d'une séance d'endurance (Langer) :", ["20 à 60 min"], ["2 min", "4 h", "5 s"], "rt_bpco"),
    q("w14", "renfo", "Récupération entre les séries selon Lamotte :", ["Au moins 1 min (60-90 s)"], ["10 s", "10 min", "Aucune"], "rt_lam"),
    q("w15", "renfo", "Répartition endurance / puissance du renforcement (Lamotte) :", ["2/3 endurance, 1/3 puissance"], ["100 % force maximale", "1/10 endurance", "Uniquement statique"], "rt_lam"),
    q("x2j", "o2", "L'O2 à l'effort chez l'hypoxémique permet :", ["De diminuer la dyspnée d'effort"], ["D'augmenter la PaCO2 volontairement", "De supprimer l'entraînement", "Rien"], "rt_fbpco"),
    q("x2k", "o2", "Sous Optiflow, le patient devient dyspnéique pendant la marche : que faire ? (plusieurs réponses)", ["L'asseoir", "Augmenter le débit et contrôler la saturation", "Demander de l'aide"], ["Accélérer", "Retirer le masque"], "rt_msp25"),
    q("x2l", "o2", "Un débit > 6 L/min aux lunettes pendant 15-20 min de marche :", ["Ne crée pas forcément de lésions si le patient désature"], ["Est toujours dangereux", "Est interdit", "Brûle la trachée en 1 min"], "rt_bilans"),
    q("x2m", "o2", "Ventilateur sur le visage pendant l'effort : intérêt ?", ["Diminuer la dyspnée (V2-V3)"], ["Augmenter la FiO2", "Refroidir les jambes", "Aucun"], "mk1"),
    q("x2n", "o2", "Chez qui l'O2 n'est-il pas indiqué pour la dyspnée d'effort ?", ["Le patient non hypoxémique"], ["Le patient hypoxémique < 60 mmHg", "Le BPCO qui désature à 85 %", "Le patient sous O2 de longue durée"], "rt_fbpco"),
    q("x2o", "o2", "Pourquoi une cible 88-92 % et non 98 % chez le BPCO ?", ["Risque d'hypercapnie (effets Haldane et levée de la vasoconstriction hypoxique)"], ["Pour économiser l'O2", "Parce que le saturomètre ne dépasse pas 92 %", "Aucune raison"], "rt_cr2404"),
    q("y2i", "arret", "Covid : SpO2 qui baisse de plus de 4 % à l'effort :", ["Adapter l'intensité (et O2 si prescrit)"], ["Augmenter l'intensité", "Ne rien faire", "Arrêter la kiné à vie"], "rt_cor"),
    q("y2j", "arret", "Confusion ou impossibilité de parler pendant l'effort :", ["Arrêt immédiat et avis médical"], ["Continuer", "Faire boire", "Passer au sprint"], "rt_cor"),
    q("y2k", "arret", "Risque d'arrêt cardiaque en réadaptation (Lamotte) :", ["1 pour 112 000 heures-patient"], ["1 pour 10 heures", "1 pour 100 heures", "Jamais"], "rt_lam"),
    q("y2l", "arret", "Paramètres à suivre pendant chaque séance (plusieurs réponses) :", ["FC", "SpO2", "Borg"], ["Couleur des cheveux"], "rt_covl"),
    q("y2m", "arret", "Covid long : retour de fièvre, léthargie ou douleur thoracique :", ["Avis médical"], ["Augmenter la charge", "Ignorer", "Passer en phase 5"], "rt_covl"),
    q("y2n", "arret", "Critère hémodynamique d'arrêt de l'épreuve d'effort :", ["Sous-décalage ST ou troubles sévères du rythme"], ["FC qui monte normalement", "Sueurs légères", "Borg 3/10"], "rt_lam"),
    q("y2o", "arret", "Inconfort respiratoire pendant l'épreuve d'effort (dyspnée, irritation des VAS) :", ["Est un critère clinique d'arrêt"], ["N'a aucune importance", "Impose d'augmenter la charge", "Signe une épreuve parfaite"], "rt_lam"),
    q("z2j", "prog", "Covid long phase 2 : RPE et progression :", ["RPE 6-11, +10-15 min/jour"], ["RPE 19-20, +2 h/jour", "RPE 0, rien", "RPE 15, sprint"], "rt_covl"),
    q("z2k", "prog", "Covid long phase 5 : RPE :", ["> 15 selon la tolérance"], ["6-8", "Exactement 6", "< 9"], "rt_covl"),
    q("z2l", "prog", "Reprise post-Covid : durée et fréquence (plusieurs réponses) :", ["15-45 min", "2 fois par jour"], ["3 h d'affilée", "1 fois par mois"], "rt_cor"),
    q("z2m", "prog", "Post-chirurgie cardiaque : délai de réadaptation après un pontage classique (Lamotte) :", ["4 semaines"], ["1 an", "2 jours", "6 mois"], "rt_lam"),
    q("z2n", "prog", "Valvulaires opérés : vélo en salle à J6 ?", ["En principe non (troubles du rythme, sutures intracardiaques)"], ["Oui, toujours", "Oui à 100 % de la FCmax", "Oui dès J1"], "rt_lam"),
    q("z2o", "prog", "Covid long : passage de la phase 3 à la 4 si (plusieurs réponses) :", ["7 jours écoulés", "Séance de 30 min réalisée et rétabli après 1 h"], ["Fièvre présente", "Fatigue anormale"], "rt_covl"),
    q("e2h", "edu", "Entretien après le programme (Lamotte) :", ["2 séances par semaine"], ["Aucune", "1 par an", "7 par semaine obligatoires"], "rt_lam"),
    q("e2i", "edu", "Vaccination citée dans la fiche MK1 dès le stade GOLD I :", ["Grippe"], ["Rage", "Fièvre jaune", "Aucune"], "mk1"),
    q("e2j", "edu", "Éléments d'éducation du BPCO (plusieurs réponses) :", ["Arrêt du tabac", "Technique d'inhalation", "Signes d'exacerbation"], ["Arrêt de l'activité physique"], "rt_rdysp"),
    q("e2k", "edu", "Montrer au patient qu'il progresse :", ["Diminue aussi la dyspnée (facteurs psycho-affectifs)"], ["N'a aucun effet", "Augmente l'air trapping", "Est interdit"], "rt_fbpco"),
    q("e2l", "edu", "Garcia-Aymerich : AP moyenne ou élevée et survie :", ["Association positive"], ["Association négative", "Aucune association", "Non étudiée"], "rt_bpco"),
    q("e2m", "edu", "Pourquoi un programme d'auto-rééducation à domicile ?", ["Pour maintenir les bénéfices (50 % perdus en 3 mois d'inactivité)"], ["Pour remplacer le pneumologue", "Pour éviter de bouger", "Aucune raison"], "rt_lam"),
    q("e2n", "edu", "Exemple d'objectif à long terme du rapport BPCO stade II :", ["Augmenter l'intensité et/ou la durée des exercices"], ["Arrêter toute activité", "Passer sous O2", "Rester au lit"], "rt_rbpco"),
    q("e2o", "edu", "Chez le BPCO, l'état nutritionnel est lié à :", ["La fréquence des exacerbations"], ["La couleur des yeux", "La taille", "Rien"], "rt_rdysp")
  );

  medic.qcm.push(
    q("a10", "princ", "Voies d'administration citées (plusieurs réponses) :", ["Per os", "Voie pulmonaire (inhalation)", "Voie parentérale"], ["Voie auriculaire pour le salbutamol"], "rt_med2"),
    q("a11", "princ", "Rôle du kiné en aérosolthérapie (plusieurs réponses) :", ["Éduquer à la technique", "Surveiller les effets secondaires", "Placer l'aérosol au bon moment"], ["Prescrire le médicament"], "rt_fin"),
    q("a12", "princ", "Nébuliseurs de nouvelle génération :", ["Synchronisés sur l'inspiration (moins de pertes, meilleure déposition)"], ["Fonctionnent sans patient", "Délivrent pendant l'expiration", "Sont réservés au bébé"], "rt_alice"),
    q("a13", "princ", "Taille idéale des particules pour l'asthme et la BPCO :", ["1 à 5 µm"], ["> 10 µm", "20 µm", "100 µm"], "rt_fin"),
    q("a14", "princ", "Le kiné prescrit-il les aérosols ?", ["Non : il administre le produit prescrit, éduque et surveille"], ["Oui, librement", "Oui, uniquement les corticoïdes", "Oui, les antibiotiques"], "rt_med"),
    q("a15", "princ", "Dans la triade BPCO, sur quoi agit surtout le kiné ?", ["Les sécrétions"], ["La bronchoconstriction uniquement", "L'inflammation", "La fièvre"], "rt_scj"),
    q("b12", "dispo", "MDI : faut-il un débit inspiratoire important ?", ["Non"], ["Oui, 60 L/min minimum", "Oui, 200 L/min", "Il faut expirer dedans"], "rt_med"),
    q("b13", "dispo", "Avantage du DPI :", ["Pas de problème de coordination"], ["Pas besoin d'inspirer", "Il fonctionne à l'O2", "Il délivre à l'expiration"], "rt_med"),
    q("b14", "dispo", "Qui bénéficie particulièrement du nébuliseur ? (plusieurs réponses)", ["Patient en difficulté respiratoire", "Enfant", "Personne âgée"], ["Sportif sans pathologie"], "rt_fin"),
    q("b15", "dispo", "S'il manque une des 5 pièces du nébuliseur pneumatique :", ["Il ne fonctionne plus"], ["Il fonctionne mieux", "Il fonctionne à moitié", "Aucun effet"], "rt_scj"),
    q("c12", "prise", "MDI : quand faire l'expiration maximale ?", ["Avant d'inspirer le produit"], ["Pendant la délivrance", "Juste après l'appui, dans l'embout", "Jamais"], "rt_med"),
    q("c13", "prise", "Pourquoi le nébuliseur pas dans l'heure qui précède le coucher ?", ["Consigne du cours de Lamotte et de la synthèse (à respecter)"], ["Parce qu'il endort", "Parce qu'il est bruyant uniquement", "Aucune consigne"], "rt_lam"),
    q("c14", "prise", "Patient qui respire par le nez avec un embout buccal de nébuliseur :", ["Erreur : respiration buccale"], ["Correct", "Recommandé", "Indifférent"], "rt_lam"),
    q("c15", "prise", "Que fait-on à la fin d'une séance d'aérosol ? (plusieurs réponses)", ["Nettoyer le matériel", "Rincer la bouche si corticoïde"], ["Laisser le gicleur mouillé dans la cupule fermée", "Réutiliser le masque d'un autre patient"], "rt_lam"),
    q("o9", "ordre", "Après l'aérosol et la séance, on (plusieurs réponses) :", ["Réausculte", "Vérifie la FC si β2"], ["Ne contrôle rien", "Donne un second fluidifiant d'office"], "rt_bcr"),
    q("o10", "ordre", "Patient non collaborant qui doit tousser avant aspiration :", ["NaCl 20 % dans le masque d'aérosol"], ["Lasix en aérosol", "Rien", "NaCl 0,9 % en IV"], "rt_cr1411"),
    q("o11", "ordre", "Bronchodilatateur et effort :", ["Avant et pendant l'exercice"], ["Jamais avant l'effort", "Seulement le lendemain", "Après l'effort uniquement"], "rt_bk2"),
    q("o12", "ordre", "Si l'aérosol n'est pas fait avec le patient, quand le placer ?", ["De préférence avant le traitement de kiné"], ["Après la séance", "La veille", "La nuit"], "rt_lam"),
    q("o13", "ordre", "Sécrétions collantes chez le BPCO : aérosol avant la séance ?", ["Sérum physiologique ou fluidifiant prescrit avant de désencombrer"], ["Corticoïde seul après", "Lasix", "Aucun aérosol"], "rt_cr2404"),
    q("o14", "ordre", "Nourrisson : l'aérosol se fait :", ["Après le désencombrement des VAS et avant l'ELPr"], ["Après l'auscultation finale", "Jamais", "Avant les red flags"], "rt_bronch"),
    q("o15", "ordre", "Chez l'intubé, comment vérifier l'effet d'un bronchodilatateur ?", ["Lire la résistance des voies aériennes sur le ventilateur"], ["Demander au patient", "Mesurer la glycémie", "Regarder les pupilles"], "rt_scj"),
    q("d13", "bd", "Airomir est cité dans un rapport comme :", ["Spray d'urgence (salbutamol) en cas de crise"], ["Corticoïde de fond", "Antibiotique", "Diurétique"], "rt_rbpco"),
    q("d14", "bd", "Les β2-mimétiques ont aussi une action :", ["De relaxation utérine"], ["Diurétique", "Antibiotique", "Anticoagulante"], "rt_scj"),
    q("d15", "bd", "Patient à FC 130 qui a un bronchodilatateur prescrit avant la séance :", ["Le donner mais surveiller la FC"], ["Le doubler", "Le remplacer par du Lasix", "Ne jamais le donner"], "rt_cr2404"),
    q("e9", "cortico", "Corticothérapie prolongée admise en réa (cours de réa) :", ["SDRA évoluant depuis 7 à 14 jours sans amélioration ni infection incontrôlée"], ["Tout patient intubé dès J0", "Bronchiolite du nourrisson", "Pneumothorax"], "rt_scj"),
    q("e10", "cortico", "Arrêt des corticoïdes inhalés chez le BPCO :", ["Plus de symptômes et de risque d'exacerbation (preuve modérée)"], ["Aucun effet", "Guérison", "Moins d'exacerbations"], "rt_med"),
    q("e11", "cortico", "Budésonide en GOLD :", ["Corticoïde bronchique des stades 3-4"], ["Bronchodilatateur de courte durée", "Antibiotique", "Mucolytique"], "rt_cr0110"),
    q("e12", "cortico", "Quel effet de la corticothérapie impose la prudence pendant les AFE ?", ["La fragilité cutanée et vasculaire"], ["La bradycardie", "L'hypoglycémie", "La surdité"], "rt_bcr"),
    q("e13", "cortico", "Seul moyen de restaurer masse musculaire et densité osseuse cortico-induites (Lamotte) :", ["Le renforcement musculaire"], ["Le repos", "La corticothérapie", "Les aérosols"], "rt_lam"),
    q("e14", "cortico", "Les corticoïdes appartiennent aux 3 catégories du système pulmonaire avec (plusieurs réponses) :", ["Les anticholinergiques", "Les bêta-mimétiques"], ["Les diurétiques", "Les curares"], "rt_med2"),
    q("e15", "cortico", "Cortisone 3 jours lors d'une exacerbation (rapport de stage) : classe :", ["Corticoïde par voie générale"], ["Antibiotique", "Bronchodilatateur inhalé", "Diurétique"], "rt_rbpco"),
    q("f8", "fluid", "Hydratation conseillée pour fluidifier les sécrétions :", ["Au moins 1,5 à 2 L/jour"], ["0,2 L/jour", "8 L/jour", "Aucune"], "rt_rdysp"),
    q("f9", "fluid", "Chez le muco, que contient l'aérosolthérapie en plus des 3 classes ?", ["Mucolytique et antibiotique"], ["Lasix", "Morphine", "Curare"], "rt_muco"),
    q("f10", "fluid", "NaCl hypertonique en pédiatrie : concentrations citées :", ["3 à 7 %"], ["20 à 30 %", "0,1 %", "50 %"], "rt_bronch"),
    q("f11", "fluid", "Toux trop faible chez un patient peu collaborant : produit en aérosol ?", ["NaCl 20 %"], ["NaCl 0,9 %", "Budésonide", "Furosémide"], "rt_prem"),
    q("f12", "fluid", "Lavage de nez du bébé : produit ?", ["Sérum physiologique 0,9 % réchauffé"], ["NaCl 20 %", "Eau du robinet froide", "Lysomucil"], "rt_bronch"),
    q("f13", "fluid", "Un fluidifiant a du sens si :", ["Les sécrétions sont ensuite évacuées (toux, kiné)"], ["Le patient reste couché sans tousser", "On donne un antitussif", "Jamais"], "rt_cr0110"),
    q("f14", "fluid", "N-acétylcystéine en IV est l'antidote :", ["Du paracétamol"], ["Des opiacés", "Des curares", "Des anticoagulants"], "rt_scj"),
    q("f15", "fluid", "Sérum physiologique en aérosol chez le BPCO encombré (cas du 24/04/2025) :", ["Pour fluidifier avant les techniques"], ["Pour bronchodilater", "Comme antibiotique", "Pour sédater"], "rt_cr2404"),
    q("g13", "autres", "Biclar est :", ["Un antibiotique"], ["Un diurétique", "Un corticoïde", "Un vasopresseur"], "rt_cr0110"),
    q("g14", "autres", "Tazocin est décrit comme :", ["Un antibiotique « hyper puissant »"], ["Un diurétique", "Un bronchodilatateur", "Un sédatif"], "rt_0802"),
    q("g15", "autres", "Opiacés chez le BPCO :", ["En général contre-indiqués (dépression respiratoire, hypercapnie)"], ["Toujours recommandés", "Bronchodilatateurs", "Sans effet respiratoire"], "rt_scj")
  );

  // =====================================================================
  // TESTS, ENREGISTREMENT, REMARQUES
  // =====================================================================
  Object.assign(M.TESTS, {
    rt_tm6: { nom: "Test de marche de 6 minutes (TM6, 6MWT)", cat: "Respiratoire", but: "Mesurer la capacité fonctionnelle à l'effort, la tolérance (dyspnée, SpO2, FC) et suivre l'évolution au cours d'un réentraînement.",
      deroul: "Couloir plat aller-retour de 25 à 35 m, conditions standardisées (température, revêtement, marquage). Le patient marche le plus loin possible en 6 min à son rythme, peut ralentir ou s'arrêter ; test non encouragé ; temps annoncé à 2 min, 4 min et stop. 2 ou 3 tests d'habituation. Avec ou sans O2 (le noter). FC, SpO2 et Borg à 0 min, 6 min et +2 min (ou en continu).",
      faux: ["Le patient marche 6 min sur tapis à vitesse imposée croissante jusqu'à épuisement.", "Le patient fait le plus de levers de chaise possible en 6 min.", "Le kiné encourage fortement le patient chaque minute et marche devant pour imposer l'allure."],
      cot: "Distance en mètres ; FC, SpO2 et Borg avant, à la fin et à la récupération.", positif: "Distance basse par rapport à la norme (rapports de stage : 482 m chez la femme) ; désaturation à l'effort ; chez l'insuffisant cardiaque, < 350 m = mortalité à 1 an de 50 % (Lamotte).",
      diag: "Capacité d'exercice ; désaturation d'effort ; suivi de la revalidation ; composante E du BODE.", incl: "Pas un test sous-maximal chez le malade (VO2 et FC proches de l'ergospirométrie) ; ne renseigne pas sur l'ischémie ni la TA ; très bon test de suivi.", src: ["rt_lam", "rt_rbpco"] },
    rt_borg: { nom: "Échelle de Borg (dyspnée ou effort perçu)", cat: "Respiratoire", but: "Coter la dyspnée ou la difficulté de l'effort pendant un exercice ou un test, pour doser l'intensité.",
      deroul: "On montre l'échelle au patient pendant ou juste après l'effort et il désigne le chiffre qui correspond à son essoufflement ou à son effort. Deux versions : CR10 (0 à 10) et RPE (6 à 20).",
      faux: ["Le kiné compte la FR pendant 1 min et la convertit en score.", "Le patient décrit son essoufflement dans la vie quotidienne sur les dernières semaines (grades de 0 à 4).", "On mesure le débit expiratoire de pointe et on le compare à la norme."],
      cot: "CR10 : 0 (rien) à 10 (maximal). RPE 6-20 : 6 aucun effort, 7 extrêmement faible, 9 très faible, 11 faible, 13 un peu plus important, 15 important, 17 très important, 19 extrêmement important, 20 maximal.", positif: "Cibles : BPCO en endurance Borg 5-6/10 (Langer 2009) ; reprise post-Covid ≤ 3/10 ; Covid long RPE 6-8 en phase 1 jusqu'à > 15 en phase 5.",
      diag: "Dyspnée aiguë ou d'effort (la dyspnée chronique se cote plutôt avec mMRC ou Sadoul).", incl: "Ne pas mélanger CR10 et RPE.", src: ["rt_covl", "rt_bpco", "rt_cor"] },
    rt_pimax: { nom: "PImax / PEmax (pressions respiratoires maximales)", cat: "Respiratoire", but: "Évaluer la force des muscles inspirateurs et expirateurs (suspicion de faiblesse, avant un IMT, sevrage).",
      deroul: "Manomètre portable, embout buccal, pince-nez. PImax : effort inspiratoire maximal contre valve fermée depuis le VR (ou la CRF). PEmax : effort expiratoire maximal contre valve fermée depuis la CPT (ou la CRF). Plateau d'au moins 1 s ; plusieurs essais (4-5), meilleure valeur parmi des mesures concordantes.",
      faux: ["Le patient souffle le plus vite possible dans un débitmètre de pointe.", "Le patient inspire lentement dans un spiromètre incitatif et on lit le volume.", "On mesure la circonférence thoracique en inspiration et en expiration maximales."],
      cot: "cmH2O. Repères de la fiche MK1 : PImax environ 100 cmH2O, PEmax environ 150 cmH2O.", positif: "Valeurs basses : faiblesse possible ; après ventilation mécanique, une PIM > 28 cmH2O prédirait un meilleur bénéfice de l'IMT.",
      diag: "Force des muscles respiratoires ; dosage de l'IMT (15-40 % de la PImax).", incl: "Dépend de la réalisation ; une valeur basse n'indique pas forcément un déficit musculaire (emphysème, thorax rigide) ; grande dispersion des normes. Mesures des supports variables (plateau 1 s ou 2-3 s).", src: ["rt_crombin", "mk1", "rt_alice"] },
    rt_ampli: { nom: "Ampliation thoracique (périmétrie)", cat: "Respiratoire", but: "Objectiver la mobilité thoracique (hypomobilité, distension, post-op) et suivre l'évolution.",
      deroul: "Mètre ruban autour du thorax à un niveau repéré (souvent sous les aisselles et/ou au niveau xiphoïdien), patient assis ou debout ; mesure en inspiration maximale puis en expiration maximale ; différence = ampliation.",
      faux: ["On mesure le tour de taille au repos une seule fois.", "Le patient inspire dans un spiromètre et on lit la CV.", "On compte le nombre de respirations en 30 s."],
      cot: "Différence en cm entre inspiration et expiration maximales.", positif: "Repères des supports : en moyenne 10 cm chez l'homme et 5-10 cm chez la femme (bilan cardio-respi) ; 7 cm cité dans un rapport ; exemple de rapport : 92 - 88 = 4 cm (hypomobilité).",
      diag: "Hypomobilité thoracique, distension (emphysème), restriction post-op.", incl: "Normes peu standardisées dans les supports ; toujours mesurer au même niveau.", src: ["rt_bcr", "rt_rir", "rt_rdysp"] },
    rt_sts30: { nom: "Lever de chaise en 30 secondes (30 s sit-to-stand)", cat: "Respiratoire", but: "Évaluer la force-endurance des membres inférieurs et la tolérance à l'effort (SpO2, FC) chez le patient respiratoire.",
      deroul: "Chaise sans accoudoirs contre un mur, bras croisés sur la poitrine ; le patient se lève complètement et se rassoit le plus de fois possible en 30 s. Relever SpO2 et FC avant et après.",
      faux: ["Se lever, marcher 3 m, faire demi-tour et se rasseoir.", "Rester assis 30 s et compter la FR.", "Se lever une seule fois le plus lentement possible."],
      cot: "Nombre de levers complets en 30 s ; SpO2 et FC avant/après.", positif: "En dessous de la norme utilisée dans les rapports de stage (13 levers).",
      diag: "Faiblesse des MI, déconditionnement, désaturation à l'effort.", incl: "Variante 1 min sit-to-stand (Covid long) : au moins 5 levers pour être interprétable, recherche d'une désaturation d'effort.", src: ["rt_rbpco", "rt_rdysp", "rt_covl"] }
  });

  for (const p of [desenc, ventil, reval, medic]) M.PATHOS[p.id] = p;
  const respi = M.CELLS.find(c => c.id === "respi");
  if (respi) {
    for (const id of [desenc.id, ventil.id, reval.id, medic.id]) if (!respi.pathos.includes(id)) respi.pathos.push(id);
    if (Array.isArray(respi.bientot)) respi.bientot = respi.bientot.filter(x => !/techniques? de (kin[ée]|d[ée]sencombrement)|revalidation respiratoire g[ée]n[ée]rale|a[ée]rosolth[ée]rapie/i.test(x));
  }

  (M.REMARQUES = M.REMARQUES || []).push(
    { g: "Contradictions entre supports", t: "« Bulling » (bouteille, PEP bottle) : encore utilisé ou non ?", s: "rt_cr1510", txt: "CR 15/10/2026 : « le bulling ne se fait plus car on peut infecter le patient » ; CR 01/10/2026 : spirométrie oui, bulling non (pneumothorax). Kiné respi pratique et le rapport « dyspnée » le proposent encore (hygiène stricte). Version retenue : CR 2026-27, ne pas le proposer." },
    { g: "Contradictions entre supports", t: "Niveau de preuve de l'AFE", s: "rt_kpr", txt: "Kiné respi pratique annonce « 4 techniques de niveau B » puis donne l'AFE en niveau C ; le cours de réa ne cite que 3 techniques manuelles de niveau B + le drainage postural. Retenu : ELTGOL, DA, ACBT et DP en B ; AFE en C." },
    { g: "Contradictions entre supports", t: "Efficacité de la spirométrie incitative", s: "rt_kpr", txt: "Kiné respi pratique cite Guimarães (2009) : SI peu efficace en post-op. Les CR 2026-27 (pneumothorax, atélectasie) et le cours de Lamotte (objectifs chiffrés) la proposent. Retenu : la proposer en sachant citer cette limite." },
    { g: "Erreurs repérées", t: "« Installer en DL sans rien faire = faire l'ELTGOL »", s: "rt_cr2404", txt: "Affirmation de plusieurs CR. L'ELTGOL est une expiration lente totale glotte ouverte de la CRF au VR, guidée par le kiné : la posture seule n'est pas la technique (elle améliore seulement la ventilation du poumon infra-latéral)." },
    { g: "Erreurs repérées", t: "Confusion ELTGOL / EDIC sur le côté", s: "rt_l2103", txt: "Certaines notes écrivent « DL sur poumon gauche ELTGOL, EDIC pour DL droit » sans préciser. Règle : ELTGOL = poumon à traiter en infra-latéral (expiration) ; EDIC = poumon à traiter en supra-latéral (inspiration avec pause)." },
    { g: "À vérifier avec tes profs", t: "ACBT chez un BPCO GOLD 4 emphysémateux", s: "rt_cr1510", txt: "Le CR du 15/10/2026 propose « ACBT, pursed lips » pour l'encombrement d'un BPCO GOLD 4, alors que la fiche « techniques de KR » contre-indique l'ACBT dans l'emphysème (collapsus aux hauts débits). Demander si l'on garde l'ACBT avec un huffing doux et lèvres pincées." },
    { g: "Contradictions entre supports", t: "Âge minimal de l'ELTGOL", s: "rt_tkr", txt: "Fiche « techniques de KR » : contre-indiquée avant 12 ans ; notes 2023-24 : dès 8 ans ou moins si collaborant ; cours pédiatrique : 7-8 ans. La fiche des profs est gardée comme référence ; l'âge réel dépend de la collaboration." },
    { g: "Contradictions entre supports", t: "Âge du drainage autogène et durée de la pause", s: "rt_tkr", txt: "Fiche des profs : dès 5-6 ans, pause télé-inspiratoire 2-3 s ; notes 2023-24 : vers 5 ans si coopération, pause 3-4 s. Différences mineures." },
    { g: "Contradictions entre supports", t: "Position de l'ELPr", s: "rt_tkr", txt: "Fiche des profs : nourrisson en proclive 30° ; certaines notes parlent de décubitus dorsal. Retenu : décubitus dorsal en proclive 30° (déflation, moins de RGO)." },
    { g: "Contradictions entre supports", t: "Inclinaison du dossier contre les VAP : 30° ou 45° ?", s: "rt_prem", txt: "Premiers cours et rapports : 30° ; même document : « 45° pour tous les patients et 30° pour les patients neuro dans la littérature actuelle » ; cours de réa : 30-45° sauf hypotension. Retenu : au moins 30°, 45° si possible." },
    { g: "Contradictions entre supports", t: "Décubitus ventral : minimum ou maximum 16 h ?", s: "rt_cr2111", txt: "Pratique simulée 21/11/2024 et cours de réa : « minimum 16 h » ; notes 2023-24 : « DV max 16 h/24 ». Retenu : au moins 16 h par jour. Changement de tête et de bras : toutes les 2 h, 2-3 h ou 3 h selon les CR." },
    { g: "Contradictions entre supports", t: "Échelles de Borg CR10 et RPE 6-20", s: "rt_covl", txt: "La synthèse BPCO (Langer) donne Borg 5-6/10 (CR10) ; la fiche Covid long utilise la RPE 6-20. Ce sont deux échelles différentes : préciser laquelle on utilise." },
    { g: "Contradictions entre supports", t: "Aspiration : dépression « minimum » ou « maximum » ?", s: "rt_cr1411", txt: "L'enseignant parle d'une dépression d'au moins 200 mmHg ; la littérature donne habituellement une valeur maximale à ne pas dépasser. À clarifier avec les profs ; ne pas citer de chiffre sans contexte." },
    { g: "Erreurs repérées", t: "Unité du débit de pointe dans la fiche Covid long", s: "rt_covl", txt: "Le texte écrit « peak flow inférieur à 180 ml/minute » ; un débit de pointe s'exprime en L/min (le cours de M. Crombin donne > 160 L/min pour une toux efficace)." },
    { g: "Contradictions entre supports", t: "Nébuliseur sur air ou sur O2 ?", s: "rt_scj", txt: "Cours de réa : nébuliseur pneumatique sur air comprimé ou compresseur, « pas d'oxygène », 8 L/min minimum ; Lamotte : « 8 L/min d'air (O2 ?) ». Retenu : air, 8 L/min ; chez l'hypoxémique, l'O2 reste assuré par son interface (complément hors cours : ne pas nébuliser sur O2 chez le BPCO hypercapnique)." },
    { g: "Erreurs repérées", t: "« Antalgique (quand on a mal) vs analgésique (avant d'avoir mal) »", s: "rt_scj", txt: "La synthèse du cours de réa oppose les deux termes ; ce sont des synonymes (la synthèse Médication écrit d'ailleurs « antalgique = analgésique »)." },
    { g: "À vérifier avec tes profs", t: "Noradrénaline « vasoconstricteur et bronchodilatateur »", s: "rt_0802", txt: "La correction des rapports la décrit comme vasoconstricteur et bronchodilatateur ; les CR 2026-27 la donnent comme vasopresseur. À l'examen, dis « vasopresseur (choc) »." },
    { g: "Contradictions entre supports", t: "Lysomucil : utile ou non ?", s: "rt_0802", txt: "Cours de réa : « faux en EBM » ; M. Crombin : n'arrête pas une toux grasse, peut l'augmenter ; CR 2026-27 : fluidifiant à connaître, le kiné passe désencombrer après. Retenu : fluidifiant à faible preuve, toujours suivi d'un désencombrement." },
    { g: "Erreurs repérées", t: "Pression pleurale « positive » chez la patiente obèse opérée en déclive", s: "rt_recap", txt: "Le RECAP écrit que la pression pleurale est positive chez la patiente obèse (« positive dans l'obésité ou le pneumothorax »). En ventilation spontanée, elle reste négative en moyenne ; elle devient moins négative (voire positive localement aux bases comprimées). Formuler : bases comprimées, moins ventilées." },
    { g: "Contradictions entre supports", t: "EVA ou EN pour la dyspnée", s: "rt_0802", txt: "Plusieurs synthèses parlent d'EVA en aigu ; la correction des rapports (08/02/2024) impose « toujours EN et pas EVA ». Retenu : EN (0-10) ou Borg." }
  );
})();
