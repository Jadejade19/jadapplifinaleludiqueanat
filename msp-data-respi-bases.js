"use strict";
// MSP Respi : BASES et BILAN du patient respiratoire (3 fiches « cours » : physiologie et physiopathologie ; anamnèse et examen clinique ; examens complémentaires).
// Sources : CR MSP 2026-27 (auscultation 12/11, ventilation 19/11, physiologie cours 2, OAP 22/10, BPCO 15/10, pneumothorax 24/09 et 01/10), cours de prof (Crombin, Duprez, PATHO RESPI, Examens-Bilans, RECAP CAS, FICHE RESPI, Acronymes, MODE D'EMPLOI REA, GAZOMÉTRIE, VOLUMES PULMONAIRES, EFR, Les positions, VNI_CAS_GAZO, cardio Lamotte, bilan cardio-respiratoire transversal), CR des années précédentes, synthèses et rapports de stage.
(function () {
  const M = window.MSPDATA; if (!M) return;
  const LIB = "Bibliothèque MSP › ";
  const S = (k, t, f, kind) => (M.SRC[k] = { t, k: kind || "Cours respi", f: f ? LIB + f : undefined });
  const A26 = "03_RESPI › A_Comptes rendus MSP 2026-27 (cette annee) › ";
  const C = "03_RESPI › C_Cours de base et fiches de cours › ";
  const D = "03_RESPI › D_Syntheses et fiches d'etudiants › ";
  const E = "03_RESPI › E_Rapports de stage (exemples) › ";
  const B24 = "03_RESPI › B_Comptes rendus MSP annees precedentes › Notes de cours MSP 2024-25 › ";
  const BL = "03_RESPI › B_Comptes rendus MSP annees precedentes › Notes de cours MSP de Lise (annee anterieure) › ";
  const BP = "03_RESPI › B_Comptes rendus MSP annees precedentes › Prises de notes diverses › ";
  const BM = "03_RESPI › B_Comptes rendus MSP annees precedentes › Mes notes 2024-25 › ";
  // CR 2026-27
  S("rb_cr1211", "MSP respi 12/11/2026 : auscultation, pression pleurale, V/Q, positions + cas BPCO GOLD 4 obèse (63 ans)", A26 + "2026-11-12 - Respi - Auscultation.pdf", "CR 2026-27");
  S("rb_cr26v", "MSP respi 2 (2026-27) : physiologie de la ventilation (CO2, pH, SpO2/PaO2, Glasgow, signes de détresse)", A26 + "2026 - Respi - Cours 2 ventilation (physiologie).pdf", "CR 2026-27");
  S("rb_cr1911", "MSP respi 19/11/2026 : ventilation mécanique (cours) : ventilation spontanée, signes de lutte, P/F, Berlin, Glasgow intubé", A26 + "2026-11-19 - Respi - Ventilation mecanique (cours).pdf", "CR 2026-27");
  S("rb_cr1911c", "MSP respi 19/11/2026 : ventilation à pression positive + cas BPCO stade 4 (GCS 3)", A26 + "2026-11-19 - Respi - Ventilation positive + cas.docx", "CR 2026-27");
  S("rb_cr2210", "MSP respi 22/10/2026 : cas OAP / ARDS (82 ans) + BPCO stade 3 (normes gaz du sang, dyspnée, pressions pulmonaires)", A26 + "2026-10-22 - Respi - Cas OAP - ARDS (82 ans).odt", "CR 2026-27");
  S("rb_cr1510", "MSP respi 15/10/2026 : cas BPCO GOLD 4 hospitalisé (56 ans) : constat d'attitude, toux, amyotrophie, SpO2/SaO2", A26 + "2026-10-15 - Respi - Cas BPCO gold 4 hospitalise.pdf", "CR 2026-27");
  S("rb_cr0110", "MSP respi 01/10/2026 : cours 2 pneumothorax (anamnèse, muscles accessoires, TVP, amyotrophie)", A26 + "2026-10-01 - Respi - Cours 2 pneumothorax.docx", "CR 2026-27");
  S("rb_cr2409", "MSP respi 24/09/2026 : pneumothorax + notes (questions du jury SpO2/SaO2, PAM, radio)", A26 + "2026-09-24 - Respi - Pneumothorax + notes.docx", "CR 2026-27");
  // Cours de prof et fiches de cours
  S("rb_crombin", "Cours de physiologie respiratoire de M. Crombin (notes de cours, 62 p.)", C + "Physio respi crombin EVA.pdf", "Cours de prof");
  S("rb_duprez", "Cours respiratoire de M. Duprez (physique des gaz, physiologie, acide-base, radio)", C + "RESPI DUPREZ.docx", "Cours de prof");
  S("rb_patho", "PATHO RESPI (MSP respi 2025) : physiopathologie, sémiologie, examens", C + "PATHO RESPI.docx", "Cours de prof");
  S("rb_bilans", "Examens-Bilans : conception et mise au point du traitement (monitoring, formules, gazométrie)", C + "Examens-Bilans - Conception mise au point TTT.docx", "Cours de prof");
  S("rb_recap", "RECAP CAS : mini-cas corrigés en cours (gazométries, radio, auscultation)", C + "RECAP CAS.docx", "Cours de prof");
  S("rb_fiche", "FICHE RESPI : cours de réanimation et respi (acronymes, auscultation, radio ABCDEFG, gazométries)", C + "FICHE RESPI.docx", "Cours de prof");
  S("rb_acro", "Fiche « Acronymes » (Glasgow, MARC, BODE, ABC, radio ABCDEFG, anamnèse aiguë/chronique)", C + "Acronymes.docx", "Cours de prof");
  S("rb_mode", "MODE D'EMPLOI REA : lecture d'une chambre de réa, radio, gazométrie", C + "MODE D'EMPLOI REA.docx", "Cours de prof");
  S("rb_vnigazo", "VNI_CAS_GAZO : gazométries commentées, Euler-Liljestrand, compliance, DAV", C + "VNI_CAS_GAZO.docx", "Cours de prof");
  S("rb_gazo", "Fiche GAZOMÉTRIE : régulation du pH, acidoses et alcaloses", C + "GAZOMÉTRIE.docx", "Cours de prof");
  S("rb_vol", "Fiche VOLUMES PULMONAIRES : volumes, ventilation minute et alvéolaire, V/Q, shunt, espace mort", C + "VOLUMES PULMONAIRES.docx", "Cours de prof");
  S("rb_efr", "Fiche EXPLORATIONS FONCTIONNELLES RESPIRATOIRES : syndromes restrictif et obstructif", C + "EXPLORATIONS FONCTIONNELLES RESPIRATOIRES.docx", "Cours de prof");
  S("rb_pos", "Fiche « Les positions » (selon M. Durant) : auscultation, ventilation selon la position", C + "Les positions.docx", "Cours de prof");
  S("rb_scaillet", "Synthèse du cours « bilan de réanimation » (fichier scaillet jado) : monitoring, IRA, gazométrie", C + "scaillet jado.docx", "Synthèse d'étudiant");
  S("rb_lamotte", "Cours de réadaptation cardio-vasculaire de M. Lamotte (ergospirométrie, TDM6, tests fonctionnels)", C + "cardio lamotte.pdf", "Cours de prof");
  S("rb_trans", "Bilan cardio-respiratoire (fiche du dossier bilans et tests transversaux)", "07_TRANSVERSAL - bilans, tests et echelles › 5. Bilan cardio-respi.pdf", "Cours de prof");
  // CR années précédentes
  S("rb_lise1", "Notes de Lise « Premiers cours » MSP respi 2023-24 (anamnèse, auscultation, gazométrie, cas 1 à 4)", BL + "PREMIERS COURS .docx", "CR années précédentes");
  S("rb_lise1502", "Notes de Lise 15/02/2024 : bradycardie post-op, gazométries commentées", BL + "1502 bradycardie post op.docx", "CR années précédentes");
  S("rb_lise2504", "Notes de Lise 25/04 : désaturation au bloc (5 mini-cas, gazométries, radio ABCDEF)", BL + "2504 désaturation au bloc.docx", "CR années précédentes");
  S("rb_lise1804", "Notes de Lise 18/04 : détresse respiratoire aiguë (60 ans)", BL + "1804 détresse respi.docx", "CR années précédentes");
  S("rb_trame", "Notes de Lise : trame à suivre pour la MSP respi (29/02)", BL + "2902 trame à suivre.docx", "CR années précédentes");
  S("rb_lisevni", "Cours « MSP BASES VNI » de M. Durant (diapositives : tableau acido-basique, formules)", BL + "MSP BASES VNI.pdf", "Cours de prof");
  S("rb_lise0404", "Notes de Lise 04/04 : VI et VNI (compliance, SpO2/SaO2, tests sous-maximaux)", BL + "0404 la VI et la VNI.docx", "CR années précédentes");
  S("rb_cr1411", "MSP respi 14/11/2024 (groupe C) : pratique simulée (monitoring, auscultation, Glasgow, positions)", B24 + "24.11.14_Groupe C_Pratique Simulée Respi.pdf", "CR années précédentes");
  S("rb_cr0310", "MSP respi 03/10/2024 (groupe A) : ventilation invasive et radio (ABCDEFG, gazométrie OAP)", B24 + "24.10.04_GroupeA_Ventilation ivasive et Radio .pdf", "CR années précédentes");
  S("rb_cr0711", "MSP respi 07/11/2024 (groupe D) : gazométries commentées, auscultation, positions", B24 + "24.11.07_Groupe D_Ventilation invasive.pdf", "CR années précédentes");
  S("rb_cr2811", "MSP respi 28/11/2024 (groupe B) : VNI et VI, gazométries", B24 + "24.11.28_Groupe B_Ventilation non invasive et invasive.pdf", "CR années précédentes");
  S("rb_cr2703", "MSP respi 27/03/2025 (groupe C) : cas obésité et hypercapnie, radio, gazométries", B24 + "25.03.27_Groupe C_ Cas cliniques.pdf", "CR années précédentes");
  S("rb_cr1704", "MSP respi 17/04/2025 (groupe A) : cas réa et urgences + théorie (Haldane, Bohr, compensation)", B24 + "25.04.17_Groupe A_Cas clinique réa et urgence + théorie.pdf", "CR années précédentes");
  S("rb_cr2404", "MSP respi 24/04/2025 (groupe A) : cas réa, radio protocolaire, dyspnée", B24 + "25.04.24_Groupe A_Cas clinique réa.pdf", "CR années précédentes");
  S("rb_cr1303", "MSP respi 13/03/2025 (groupe B) : syndrome restrictif, mucoviscidose, rappels", B24 + "25.03.13_Groupe B_Syndrome Restrictif _ Mucoviscidose _ Rappels.pdf", "CR années précédentes");
  S("rb_cr1912", "MSP respi-neuro 19/12/2024 : AVC en réanimation (constat d'attitude, PAM, Glasgow)", B24 + "24.12.19-Groupe B_AVC en réanimation.pdf", "CR années précédentes");
  S("rb_cr1505", "MSP géria-respi 15/05/2025 (groupe D) : cas 86 ans en USI", B24 + "25.15.05_GROUPE D_Cas clinique .pdf", "CR années précédentes");
  S("rb_cr2002", "MSP respi 20/02/2025 (groupe D) : cas cliniques MACROVIE (scope, toux, aspiration)", B24 + "25.02.20 - Groupe D - Cas cliniques MACROVIE.pdf", "CR années précédentes");
  S("rb_cr1302", "MSP respi 13/02/2025 (groupe D) : pneumonie, pancréatite, marbrures, stridor", B24 + "25.02.13_groupe D - cas cliniques.pdf", "CR années précédentes");
  S("rb_cr2609", "MSP respi 26/09/2024 (groupe A) : VNI (M. Durant) et OAP (M. Crombin)", B24 + "24.09.26_GroupeA_VNI .pdf", "CR années précédentes");
  S("rb_mesnotes", "Notes personnelles 2024-25 « MSP RESPI » (cas de rapport MSP, auscultation selon M. Durant)", BM + "MSP RESPI.docx", "CR années précédentes");
  S("rb_pn1203", "Prise de notes « MSP respi 12.03 » (gazométries, stridor, auscultation)", BP + "MSP respi 12.03.docx", "CR années précédentes");
  S("rb_pnrea", "Prise de notes « cours MSP respi (bilan et réa) » (SpO2, Glasgow, rythmes, poids idéal)", BP + "Prise  de note cours MSP respi (bilan et réa).docx", "CR années précédentes");
  S("rb_pnmsp", "Prises de notes « MSP RESPI » : trame d'anamnèse et de bilan par pathologie", BP + "MSP RESPI.docx", "CR années précédentes");
  S("rb_pnrepsi", "Prise de notes « MSP repsi » (cas neuro-réa : bronchophonie, PAM, gazométrie)", BP + "Prise de note MSP repsi.docx", "CR années précédentes");
  // Synthèses
  S("rb_respi3", "Synthèse « Cours 3 respiratoire » (RESPI3) : trame d'anamnèse et de bilan, radio ABCDEFG, auscultation", D + "RESPI3.pdf", "Synthèse d'étudiant");
  S("rb_bk2", "Résumé kiné respi BK2 (physiologie, acide-base, EFR, DEP, compliance, Fletcher)", D + "Résumé kiné respi BK2_MSP.pdf", "Synthèse d'étudiant");
  S("rb_fbpco", "Fiche BPCO (synthèse : GOLD, EFR, mMRC, Brinkman, radio de l'emphysème)", D + "Fiche BPCO.pdf", "Synthèse d'étudiant");
  S("rb_synthq", "MSP RESPI : synthèse des questions (plan d'anamnèse et de bilans)", D + "MSP RESPI synthèse des questions.pdf", "Synthèse d'étudiant");
  S("rb_auscu", "Auscultation MSP (synthèse du cours d'auscultation grand enfant, ado, adulte)", D + "Auscultation MSP.pdf", "Synthèse d'étudiant");
  S("rb_dysp", "Dyspnée MSP (synthèse : mécanismes, évaluation, traitement)", D + "Dyspnée_MSP.pdf", "Synthèse d'étudiant");
  S("rb_covid", "Covid long (fiche hors série fullphysio, 2021) : bilan kiné et seuils de saturation", D + "Covid long.pdf", "Source externe");
  S("rb_fincours", "Fin de cours 24-25 (diapositives d'exposés : acide-base, lactates, CRP, EFR, toux)", D + "Fin-cours-24-25.pdf", "Synthèse d'étudiant");
  S("rb_fondam", "Connaissances fondamentales pour la MSP respi (valeurs cibles)", D + "Connaissances fondamentales pour la MSP respi.docx", "Synthèse d'étudiant");
  // Rapports de stage
  S("rb_rdysp", "Rapport de stage « dyspnée » : Mme C., 61 ans, BPCO en cabinet (bilan du 11/10/2023)", E + "rapport dyspnée.pdf", "Rapport de stage");
  S("rb_rinsuf", "Rapport de stage : M. S.J., 78 ans, insuffisance respiratoire hypoxémiante (CH, novembre 2023)", E + "rapport insuffisance respi.pdf", "Rapport de stage");
  S("rb_rbpco", "Rapport de stage : Mme V.C., 56 ans, BPCO stade II en cabinet (octobre 2023, corrigé)", E + "rapport BPCO.docx", "Rapport de stage");
  S("rb_rzam", "Rapport de stage corrigé : pneumopathie compliquée d'ARDS (45 ans, réa)", E + "Rapport corrigé Fiona Zammuto pneumopathie.pdf", "Rapport de stage");
  S("rb_rcol", "Rapport de stage : M. E., 76 ans, BPCO décompensée intubée en USI (février 2024)", E + "RAPPORT DE STAGE_P4_COLLIER_CÉLIA 2.pdf", "Rapport de stage");
  S("rb_rep", "Rapport de stage corrigé : embolie pulmonaire massive (17 ans, USI)", E + "rapport embolie pulmonaire.docx", "Rapport de stage");
  S("rb_0802", "Séance de correction des rapports de stage (08/02/2024, remarques de M. Crombin)", E + "0802 correction des rapports.docx", "CR années précédentes");
  S("rb_casrap", "CAS RAPPORT MSP (pneumonie 43 ans, pancréatite 46 ans, mises en situation : épaule, Trendelenburg)", E + "CAS RAPPORT .docx", "CR années précédentes");

  const T = (rows, head) => `<table class="mt">${head ? `<tr>${head.map(h => `<th>${h}</th>`).join("")}</tr>` : ""}${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</table>`;
  const W = t => `<p class="small warn">⚠️ ${t}</p>`;
  const q = (id, part, txt, a, d, src, expl) => ({ id, part, q: txt, a, d, src, expl });

  // ===================== FICHE 1 : PHYSIOLOGIE ET PHYSIOPATHOLOGIE =====================
  const physio = {
    id: "rb_physio", cell: "respi", titre: "Physiologie et physiopathologie respiratoire (bases de la cellule respi)", court: "Physio & physiopatho",
    statut: "Cours de M. Crombin et de M. Duprez, CR MSP 2026-27 (physiologie, auscultation, ventilation), fiches VOLUMES PULMONAIRES, PATHO RESPI, Examens-Bilans, synthèses BK2 et scaillet. L'oxygénothérapie, la VNI et la ventilation invasive sont traitées dans leurs propres fiches.",
    resume: [
      "On parle de <b>ventilation</b> (pulmonaire) et non de respiration (cellulaire, mitochondriale). <b>Ventiler sert d'abord à éliminer le CO2 pour régler le pH</b>, accessoirement à oxygéner.",
      "Inspiration <b>active</b> (diaphragme, nerf phrénique C3-C4-C5, référence C4 ; ± 70 % du volume inspiré), expiration <b>passive</b> au repos (recul élastique).",
      "Pression pleurale toujours négative au repos, <b>plus négative à l'apex (−10 cmH2O) qu'aux bases (−2,5 cmH2O)</b> : alvéoles apicales plus étirées (aérées), <b>bases mieux ventilées</b> et mieux perfusées en ventilation spontanée.",
      "<b>Compliance</b> C = ΔV / ΔP = 1 / élastance. Baisse : fibrose, OAP, ARDS, COVID, bas volumes. Hausse : emphysème, sujet âgé. Sous ventilateur : C = Vt / (Pplat − PEEP), norme 60 à 200 mL/cmH2O.",
      "<b>Poiseuille</b> : R = 8ηl / πr⁴ : diviser le rayon par 2 multiplie la résistance par 16. Résistance normale 2,5 à 5 cmH2O/L/s.",
      "VM = FR × Vt (5 à 7 L/min, 100 mL/kg PCI) ; <b>VA = FR × (Vt − Vd)</b> ; Vt 7 à 10 mL/kg PCI ; Vd 2 mL/kg PCI (± 150 mL). Augmenter le Vt est plus efficace qu'augmenter la FR.",
      "PiO2 = (760 − 47) × 0,21 = <b>150 mmHg</b> ; PAO2 = 150 − 40 / 0,8 = <b>100 mmHg</b>. Le CO2 diffuse 20 fois plus vite que l'O2. 98,5 % de l'O2 est lié à l'Hb.",
      "Courbe de Barcroft : <b>SpO2 90 % ≈ PaO2 60 mmHg</b>, sous ce seuil la PaO2 « dégringole » (effet toboggan).",
      "<b>V/Q</b> : apex > 1 (effet espace mort), bases < 1 (effet shunt), optimal vers K3. <b>Shunt</b> = perfusé non ventilé (atélectasie, pneumonie, bouchon) ; <b>espace mort</b> = ventilé non perfusé (embolie : auscultation normale).",
      "<b>Euler-Liljestrand</b> : vasoconstriction hypoxique locale (PAO2 basse) qui détourne le sang des zones mal ventilées ; trop d'O2 chez le BPCO la lève et fait monter la PaCO2 (avec l'effet Haldane).",
      "<b>Hypoxémie</b> = O2 bas dans le sang artériel (PaO2 < 80, seuil clinique 60 mmHg) ; <b>hypoxie</b> = O2 bas au niveau des cellules. On peut avoir une hypoxie sans hypoxémie (anémie, hémorragie, CO).",
      "IRA <b>type 1 hypoxémique</b>, <b>type 2 hypercapnique</b> (hypoventilation), mixte. IRC : PaO2 < 60 mmHg à l'état stable et à l'air ambiant.",
      "<b>Obstructif</b> : débits ↓, Tiffeneau < 0,70. <b>Restrictif</b> : volumes ↓ (CPT), Tiffeneau normal, « bons débits, mauvais volumes ». <b>Mixte</b> : les deux.",
      "Dyspnée = sensation <b>subjective</b> d'inadéquation entre la commande ventilatoire et la réponse mécanique ; le CO2 en est le stimulus le plus fort ; elle n'est pas corrélée au VEMS."
    ],
    pro: [
      { id: "anat", titre: "1. Anatomie fonctionnelle utile", src: ["rb_crombin", "rb_duprez", "rb_patho", "rb_bk2", "rb_cr1911"], html:
        `<p><b>Fonctions du poumon</b> (Crombin) : échanger O2 et CO2 à l'interface gaz-sang, métaboliser, servir de réservoir sanguin et de filtre. Le mot « respiration » désigne la respiration mitochondriale : pour le poumon on parle de <b>ventilation</b>.</p>
        <p><b>Zone de conduction = espace mort anatomique</b> : fosses nasales, sinus, pharynx, larynx, trachée, bronches, bronchioles jusqu'aux bronchioles terminales (± 15e division). Aucun échange n'y a lieu. Au-delà commence l'<b>acinus</b> (zone respiratoire : bronchioles respiratoires, canaux et sacs alvéolaires). Le <b>lobule</b> (1 à 2 cm) est la plus petite unité anatomique, l'<b>acinus</b> l'unité fonctionnelle.</p>
        ${T([
          ["Fosses nasales", "Vibrisses (grosses particules), mucus, réchauffement par la sous-muqueuse très vascularisée et les cornets. Toute particule > 10 µm se dépose dans le nez. Le nez représente ± 50 % des résistances. Respirer par le nez libère du NO (vasodilatateur)."],
          ["Sinus (5 rôles)", "Réchauffer, humidifier, caisse de résonance, refroidir le cerveau, alléger le crâne."],
          ["Pharynx", "± 13 cm, des choanes au cartilage cricoïde : rhino-, oro- et laryngo-pharynx. Les muscles génio-glosse et génio-hyoïdien (nerf XII) le dilatent à l'inspiration."],
          ["Larynx (C4 à C6)", "Empêche l'air d'entrer dans l'œsophage et les aliments dans la trachée, produit les sons ; 9 cartilages ; épiglotte = clapet ; vraies et fausses cordes vocales."],
          ["Trachée", "De C6 à la bifurcation (bord inférieur de D5), 2 à 3 cm de diamètre, 15 à 20 anneaux incomplets (70 à 80 % de la circonférence) ; muscle trachéal postérieur qui rétrécit la lumière, très utile à la toux."],
          ["Carène", "Sa muqueuse est la zone la plus sensible de la trachée : réflexe de toux très performant. C'est pour cela que les techniques ramènent les sécrétions vers les bronches souches."],
          ["Bronches souches", "La <b>droite</b> est plus verticale (« 9 fois sur 10 on aspire la bronche droite », un tube trop enfoncé y descend) ; la gauche plus horizontale."],
          ["Lobes et segments", "3 lobes et 10 segments à droite, 2 lobes et 8 segments à gauche (poumon gauche plus petit d'un tiers à cause du cœur)."],
          ["Bronches / bronchioles", "Bronches : cartilage, diamètre > 1 mm. Bronchioles : sans cartilage, < 1 mm, tenues ouvertes par les fibres élastiques du parenchyme."]
        ], ["Structure", "À retenir"])}
        <p><b>Alvéoles</b> : environ 300 à 500 millions, surface d'échange 50 à 100 m² (± 80 m², un demi-terrain de tennis). Pneumocytes de type I (plats, 90 % de la surface) et de type II (produisent le <b>surfactant</b>, progéniteurs des type I). Ventilation collatérale par les <b>pores de Kohn</b> et les canaux de Lambert (préviennent l'atélectasie). Macrophages alvéolaires : première ligne de défense.</p>
        <p><b>Membrane alvéolo-capillaire</b> : très fine (0,3 à 0,5 µm selon le cours BK2 et M. Duprez). Au repos tous les capillaires ne sont pas ouverts ; à l'effort de nouveaux capillaires se recrutent ; l'embolie et la destruction des vaisseaux (emphysème) réduisent la surface fonctionnelle.</p>
        <p><b>Surfactant</b> (90 % de phospholipides, 10 % de protéines) : baisse la tension superficielle donc augmente la compliance, stabilise les petites alvéoles (loi de Laplace : sans lui la petite bulle se vide dans la grande), diminue le travail respiratoire, garde les alvéoles sèches. Efficace à partir de la 28e semaine de grossesse ; avant, chez le prématuré, on utilise la PEEP pour garder les alvéoles ouvertes.</p>
        <p><b>Mucus et escalator muco-ciliaire</b> : 95 % d'eau ; phase <b>sol</b> profonde fluide où battent les cils, phase <b>gel</b> superficielle qui capture les particules et est entraînée par la phase sol. 10 à 100 mL par jour, progression de 5 à 20 mm/min. Une bonne <b>hydratation</b> fluidifie les sécrétions. Chez le fumeur les cils ne fonctionnent plus, le mucus s'accumule ; il faut ± 6 semaines pour reconstruire un épithélium cilié sain.</p>
        <p><b>Plèvres</b> : feuillet viscéral et pariétal, espace virtuel contenant le liquide pleural ; l'adhérence tient à la pression négative et à la tension superficielle. « Sans plèvre, on ne ventile pas. »</p>
        <p><b>Muscles</b> :</p>
        <ul><li><b>Diaphragme</b> : nerf phrénique C3-C4-C5 (référence C4) ; s'insère sur la face interne des 6 dernières côtes (K6 à K12) ; muscle inspiratoire le plus puissant (± 70 % du volume inspiré), riche en fibres de type I ; descend de ± 2 cm au repos et jusqu'à 10 cm en inspiration maximale ; son efficacité dépend de la tonicité abdominale (le transverse lui donne un point d'appui sur les viscères).</li>
        <li><b>Intercostaux externes</b> : inspirateurs ; <b>internes et intimes</b> : expirateurs.</li>
        <li><b>Inspirateurs accessoires</b> : SCOM, scalènes, petit et grand pectoraux, sous-clavier, grand dentelé. <b>Expirateurs accessoires</b> : grand droit, obliques, transverse, grand dorsal.</li>
        <li>Mouvement des côtes en « anse de seau » : augmentation des diamètres vertical, antéro-postérieur et transversal.</li></ul>
        <p><b>Système nerveux autonome</b> : sympathique (ganglions de C8 à L2, D1 à D5 pour cœur et poumons) = bronchodilatation, vasoconstriction, assèchement des glandes. Parasympathique (nerf X, ± 80 %) = bronchoconstriction, vasodilatation, hypersécrétion.</p>
        <p><b>Centres respiratoires</b> : tronc cérébral (bulbe et pont). Groupe dorsal = ventilation de base (diaphragme), groupe ventral = effort (accessoires, abdominaux), centre pneumotaxique (pont) = réponse aux émotions. Une respiration de Cheyne-Stokes avec hoquet doit faire penser à une lésion du tronc cérébral.</p>
        <p><b>Deux circulations</b> : pulmonaire à basse pression (moyenne ± 15 mmHg, 25/8 mmHg), qui reçoit tout le débit du cœur droit ; bronchique, systémique (± 100 mmHg), qui nourrit le parenchyme.</p>` },
      { id: "meca", titre: "2. Mécanique ventilatoire et pressions", src: ["rb_crombin", "rb_cr1211", "rb_cr26v", "rb_cr1911", "rb_duprez", "rb_bk2", "rb_lise1"], html:
        `<p><b>Ventilation spontanée = ventilation à pression négative</b>, mais c'est un enchaînement de dépressions et de surpressions autour du niveau 0 (pression atmosphérique) :</p>
        <ol><li><b>Inspiration (active)</b> : le diaphragme se contracte et descend jusqu'à être freiné par les viscères ; le volume thoracique augmente ; la pression alvéolaire devient négative (± −1 mmHg) ; l'air entre des hautes vers les basses pressions ; <b>le ventre se gonfle</b>.</li>
        <li><b>Expiration (passive au repos)</b> : le diaphragme se relâche et remonte ; le recul élastique du poumon et de la paroi crée une surpression alvéolaire (± +1 mmHg) ; l'air sort. Il faut au moins ± 1 mmHg de différence pour faire circuler l'air.</li></ol>
        ${T([
          ["Pression à l'ouverture des voies aériennes", "Référence 0 (pression barométrique)."],
          ["Pression pleurale (Ppl)", "Toujours sous-atmosphérique au repos : ± −1 mmHg au VR, −4 à −5 mmHg à la CRF (± −5 cmH2O), ± −12 mmHg à la CPT. Elle devient <b>positive</b> en expiration forcée (toux), dans le pneumothorax (= pression atmosphérique) et sous ventilation en pression positive."],
          ["Pression alvéolaire (PA)", "PA = pression élastique + Ppl. Fin d'inspiration : −1 mmHg ; fin d'expiration : +1 mmHg ; 0 en statique."],
          ["Pression transpulmonaire", "PA − Ppl : maintient le poumon gonflé (ex. 0 − (−6) = +6)."],
          ["Pression intra-abdominale", "± 5 mmHg, mesurée par la pression vésicale ; si elle monte (obésité, ascite, péritonite, chirurgie abdominale) le diaphragme ne descend plus et les volumes baissent."],
          ["Pression transdiaphragmatique", "Pdi = P abdominale − Ppl."]
        ], ["Pression", "Valeurs et rôle"])}
        <p>1 mmHg = 1,36 cmH2O (≈ 13,6 mmH2O) ; 1 kPa = 10 cmH2O ; 760 mmHg = 1013 hPa = 1 atm = 10 m d'eau. ${W("Les supports mélangent souvent mmHg et cmH2O pour la pression pleurale : vérifie toujours l'unité.")}</p>
        <p><b>Gradient vertical de pression pleurale</b> (CR 12/11/2026) : moins négative aux bases (−2,5 cmH2O) qu'à l'apex (−10 cmH2O), à cause du poids du poumon. Conséquences :</p>
        <ul><li>Les alvéoles de l'<b>apex</b> sont déjà très étirées : bien <b>aérées</b> mais peu de marge pour ventiler.</li>
        <li>Les alvéoles des <b>bases</b> sont moins étirées : plus grande course, donc <b>mieux ventilées</b> en ventilation spontanée ; elles sont aussi mieux perfusées (pesanteur).</li>
        <li>En décubitus dorsal strict, la partie <b>dorsale</b> est la mieux ventilée ; l'effet est le même qu'en position verticale, juste moins marqué.</li>
        <li>En décubitus latéral (ventilation spontanée), le <b>poumon infra-latéral</b> est le mieux ventilé ; le supra-latéral est le mieux aéré (le plus ouvert).</li>
        <li><b>Sous pression positive</b> (patient intubé, ventilation contrôlée) l'air va vers les zones de <b>moindre résistance</b> : apex, parties antérieures, poumon supra-latéral. La pression pleurale devient positive.</li>
        <li>Un poumon se gonfle plus facilement à faible volume qu'à grand volume.</li></ul>
        <p><b>Respiration normale</b> : en décubitus dorsal, thorax et abdomen se soulèvent ensemble. Variation de circonférence au processus xiphoïde ± 1 cm au repos ; hauteur du poumon adulte ± 20 cm (> 25 cm évoque un emphysème). <b>Si le ventre rentre à l'inspiration : problème</b> (respiration paradoxale, diaphragme épuisé).</p>
        <p><b>Temps du cycle</b> : Ttot = 60 / FR (4 s à 15 cpm) = Ti + Te. Rapport Ti/Te au repos = 1/2 ; il passe à 1/3 en cas d'obstruction (expiration plus longue). Les scalènes et le SCOM (fibres de type II) augmentent le débit inspiratoire en raccourcissant le Ti, au prix d'une fatigue rapide.</p>
        <p><b>Interactions cœur-poumon</b> : la dépression inspiratoire facilite le retour veineux ; toute pression positive (expiration forcée, Valsalva, PEEP, ventilation mécanique) diminue le retour veineux, la précharge puis la tension artérielle. On évite le blocage respiratoire lors des exercices (expirer pendant la phase active). Pouls paradoxal : baisse du pouls à l'inspiration (tamponnade, péricardite, exacerbation de BPCO, pneumothorax).</p>
        <p><b>Causes d'atteinte de la pompe</b> : muscles (Guillain-Barré, SEP, polynévrite, myopathie), cage thoracique (scoliose, Scheuermann, emphysème), plèvres, voies aériennes (hypersécrétion).</p>` },
      { id: "compl", titre: "3. Compliance, élastance, résistances, constante de temps", src: ["rb_crombin", "rb_bk2", "rb_fiche", "rb_vnigazo", "rb_patho", "rb_duprez", "rb_fbpco"], html:
        `<p><b>Compliance</b> = capacité du système à se laisser distendre : <b>C = ΔV / ΔP</b> (mL/cmH2O). <b>Élastance = 1 / compliance</b> = capacité à revenir à l'état initial, « moteur de l'expiration passive ». La cage thoracique veut s'ouvrir (jusqu'à ± 60 % de la CV), le poumon veut se fermer ; les plèvres les relient. À la <b>CRF</b> (± 50 % de la CPT) les deux forces s'équilibrent : position de repos, aucun muscle n'agit.</p>
        <p>La compliance n'est pas constante (courbe pression-volume sigmoïde à deux points d'inflexion) : grande à volume moyen, mauvaise à haut volume (poumon distendu) et à bas volume (paroi). Image du ballon de baudruche : forte pression au départ, puis de plus en plus facile, puis l'élastance reprend le dessus. Hystérésis : volume plus grand à la déflation qu'à l'inflation.</p>
        ${T([
          ["Compliance diminuée", "Fibrose (tissu élastique remplacé par du conjonctif, gêne surtout l'inspiration), œdème pulmonaire / OAP, hausse de pression veineuse pulmonaire, ARDS, COVID (courbe P/V horizontalisée), ventilation à bas volume, hémothorax."],
          ["Compliance augmentée", "Emphysème (perte du recul élastique : se gonfle facilement mais se vide mal), sujet âgé."]
        ])}
        <p><b>Valeurs</b> : M. Crombin donne ± 200 mL/cmH2O pour le système sain (exemples en L/mmHg : 0,2 L/mmHg) ; en réanimation la norme utilisée est <b>60 à 200 mL/cmH2O</b> (200 chez l'emphysémateux) ; une synthèse juge « acceptable » au-dessus de 30. ${W("Exemples chiffrés du cours de ventilation : C = Vt / (Pplat − PEEP) = Vt / driving pressure. 570 / 15 = 38 mL/cmH2O ; 450 / 19 ≈ 24 (« c'est bas ») ; ARDS 420 / 25 = 16,8. L'exemple « 17 cmH2O d'aide, Vt 420 mL → 18 mL/cmH2O » est faux : 420 / 17 ≈ 24,7.")}</p>
        <p><b>Asthmatique en crise</b> : il ventile à haut volume, là où la compliance est moins bonne ; pour un même ΔP il mobilise moins de volume ou recrute ses accessoires. Le rassurer (lui prendre la main) le ramène vers des bas volumes plus favorables.</p>
        <p><b>Résistances</b> : loi de <b>Poiseuille</b> R = 8ηl / πr⁴. Le rayon est à la puissance 4 : <b>rayon divisé par 2 → résistance × 16</b> ; longueur × 2 → résistance × 2. Chez le BPCO un peu de mucus suffit à faire exploser les résistances. Flux laminaire (bronchioles terminales), transitionnel (bifurcations), turbulent (trachée, haut débit ; Reynolds > 2000). Les turbulences donnent les bruits et augmentent le travail ventilatoire ; un patient qui expectore baisse ses résistances. L'hélium (peu dense) réduit les turbulences.</p>
        <ul><li>Les plus grosses résistances sont dans les <b>bronches moyennes</b> (jusqu'à la 7e génération) ; les voies < 2 mm en représentent moins de 20 %.</li>
        <li>Plus le volume pulmonaire augmente, plus les résistances diminuent (les voies s'ouvrent).</li>
        <li>Résistance normale (ventilateur) : <b>2,5 à 5 cmH2O/L/s</b> ; au-delà : syndrome obstructif (bronchospasme, encombrement). Un HME ajoute ± 2 cmH2O/L/s ; un tube de petit diamètre augmente les résistances.</li></ul>
        <p><b>Constante de temps</b> τ = R × C. L'expiration se fait de façon exponentielle : ± 95 % du volume sort en 3 τ, ± 98 % en 4 τ. Chez l'emphysémateux (C très grande, R élevée) l'expiration est longue : à l'effort la FR monte, le Te se raccourcit, l'air reste piégé (<b>air trapping</b>, hyperinflation dynamique, <b>PEP intrinsèque</b> = pression qui règne dans les alvéoles en fin d'expiration).</p>
        <p><b>Compression dynamique</b> : à volume moyen et bas, le débit expiratoire ne dépend plus de l'effort (il plafonne) car l'expiration forcée comprime les voies aériennes. Il dépend du recul élastique, de la pression critique de fermeture et de la résistance en amont. Le <b>point d'égale pression</b> est plus périphérique chez l'emphysémateux et en cas d'encombrement : une contraction trop forte des expirateurs collabe les bronches. Les <b>lèvres pincées</b> augmentent la pression dans la bouche et les bronches, font reculer le point d'égale pression vers les voies cartilagineuses, allongent le Te et diminuent les sibilances.</p>` },
      { id: "gaz", titre: "4. Gaz, diffusion, transport et contrôle de la ventilation", src: ["rb_crombin", "rb_duprez", "rb_bilans", "rb_bk2", "rb_scaillet", "rb_vol", "rb_cr26v"], html:
        `<p><b>Composition de l'air</b> : O2 21 % (20,93), N2 78 à 79 %, CO2 ± 0,03 % ; air expiré : O2 ± 17 %, CO2 ± 4 % (alvéolaire ± 5 %). <b>La fraction ne change pas avec l'altitude, c'est la pression atmosphérique qui varie.</b></p>
        ${T([
          ["Dalton", "Pression totale = somme des pressions partielles. Si la PCO2 monte, la PO2 baisse. Pression partielle = fraction × pression totale."],
          ["Henry", "Gaz dissous proportionnel à sa pression partielle (l'O2 augmente l'O2 dissous)."],
          ["Fick", "Diffusion ∝ surface × différence de pression × solubilité ; inversement ∝ épaisseur et racine du poids moléculaire. Le <b>CO2 diffuse 20 fois plus vite</b> que l'O2."],
          ["Boyle-Mariotte", "P × V = n × R × T : le gaz froid et sec de la prise murale se dilate à 37 °C dans le patient."],
          ["Laplace", "Plus la bulle est petite, plus elle tend à se vider (rôle du surfactant)."]
        ], ["Loi", "Application"])}
        <p><b>Cascade de l'O2</b> : air sec 760 × 0,21 = <b>160 mmHg</b> ; air inspiré humidifié (760 − 47) × 0,21 = <b>150 mmHg</b> ; alvéole <b>PAO2 = PiO2 − PACO2 / QR = 150 − 40 / 0,8 = 100 mmHg</b> ; sang artériel 80 à 100 mmHg ; tissus très bas. La PAO2 dépend surtout de la ventilation alvéolaire.</p>
        <p><b>Diffusion</b> : un globule rouge traverse le capillaire en ± 0,75 s ; l'équilibre en O2 est atteint au premier tiers du trajet (réserve de temps). À l'effort ou en altitude le temps ou le gradient diminuent ; avec une maladie de la membrane, la diffusion devient limitante (désaturation d'effort). Capacité de diffusion (DLCO) normale ± 25 mL/min/mmHg, × 2 à 3 à l'effort.</p>
        <p><b>Transport de l'O2</b> : 98,5 % lié à l'hémoglobine, 1,5 % dissous ; 100 mL de sang artériel portent ± 20 mL d'O2. <b>CaO2 = (Hb × 1,34 à 1,39 × SaO2) + 0,003 × PaO2</b> ≈ 20 mL/dL (210 mL/L) ; CvO2 ± 15 mL/dL ; extraction ± 25 % (SvO2 65 à 75 %). <b>VO2 = Qc × (CaO2 − CvO2)</b> ≈ 250 mL/min ; débit cardiaque 5 à 6 L/min ; transport artériel TaO2 = Qc × CaO2.</p>
        <p><b>Courbe de dissociation (Barcroft)</b>, en S : plateau aux hautes saturations ; <b>P90 = 60 mmHg</b> ; sous 90 % la PaO2 chute vite (« effet toboggan »). Effet <b>Bohr</b> : CO2, acidose et chaleur déplacent la courbe vers la droite et libèrent l'O2 dans les tissus (effort). Effet <b>Haldane</b> : plus l'Hb est oxygénée, plus elle libère le CO2 (d'où la hausse de PaCO2 quand on suroxygène un BPCO). Une saturation basse peut ne pas donner de cyanose si l'Hb est basse (anémie).</p>
        <p><b>Monoxyde de carbone</b> : affinité pour l'Hb ± 200 fois celle de l'O2 ; il prend la place de l'O2 : hypoxie avec PaO2 normale et SpO2 faussement bonne.</p>
        <p><b>Transport du CO2</b> : ± 65 % en bicarbonates (anhydrase carbonique), ± 25 % en carbamino-hémoglobine, ± 10 % dissous ; éliminé par la ventilation (instantané) et les reins (lent).</p>
        <p><b>Métabolisme</b> : VO2 250 mL/min, VCO2 200 mL/min au repos (× 10 à l'effort maximal) ; <b>QR = VCO2 / VO2 = 0,8</b> (0,7 lipides, 1 glucides, jusqu'à 1,15 à l'effort).</p>
        <p><b>Volumes ventilés</b> :</p>
        <ul><li><b>VM = FR × Vt</b> = 5 à 7 L/min au repos à pH neutre (100 mL/kg de poids idéal par minute).</li>
        <li><b>VA = FR × (Vt − Vd)</b> ≈ 4,5 à 5 L/min ; c'est elle qui fixe la PaCO2 : PACO2 ∝ VCO2 / VA. <b>Diviser la VA par 2 double la PaCO2.</b></li>
        <li>Vt physiologique 7 à 10 mL/kg PCI (450 à 500 mL) ; Vd = 2 mL/kg PCI (± 150 mL).</li>
        <li>Toute hausse de l'espace mort baisse la VA sans forcément changer la VM. Pour augmenter la VA : augmenter le Vt ou diminuer l'espace mort (trachéotomie). <b>Augmenter le Vt est plus rentable que la FR</b> (et diminue le travail ventilatoire).</li>
        <li>Poids corporel idéal : PCI = (T − 100) − (T − 150) / 4 chez l'homme, / 2,5 chez la femme (T en cm).</li>
        <li>Réserve d'O2 à la CRF ± 1500 mL : à VO2 250 mL/min, apnée maximale ± 6 min.</li></ul>
        <p><b>Contrôle de la ventilation</b> :</p>
        <ul><li><b>Chémorécepteurs centraux</b> (face ventrale du bulbe) : sensibles aux H+ du LCR ; le CO2 traverse la barrière et forme des H+ ; si le pH sanguin baisse, la FR augmente pour éliminer le CO2. C'est le stimulus le plus fort.</li>
        <li><b>Chémorécepteurs périphériques</b> (glomus carotidiens, nerf IX ; aortiques, nerf X) : sensibles à la PaO2 ; hyperventilation sous la P90 (réponse ventilatoire aiguë à l'hypoxémie).</li>
        <li><b>Mécanorécepteurs</b> : laryngo-trachéaux (toux, constriction, HTA, <b>larmes</b> : un patient qui larmoie quand on l'aspire confirme qu'on est dans les voies respiratoires et pas dans l'œsophage) ; bronchiques (bronchospasme, toux) ; alvéolaires J (œdème : dyspnée) ; thoraciques (fuseaux neuromusculaires : adaptent la contraction à la charge, leur inadéquation donne la dyspnée) ; réflexe de Hering-Breuer (arrêt de l'inspiration en fin d'étirement).</li></ul>` },
      { id: "vq", titre: "5. Circulation pulmonaire, rapport V/Q, shunt et espace mort", src: ["rb_crombin", "rb_vol", "rb_duprez", "rb_cr1211", "rb_cr2210", "rb_trame", "rb_vnigazo", "rb_cr1303"], html:
        `<p><b>Circulation pulmonaire</b> : basse pression (moyenne ± 15 mmHg, 25/8), parois fines, résistance ± 10 fois plus faible que la systémique (RVP = (15 − 5) / 6 ≈ 1,7). Elle baisse ses résistances par recrutement et distension. Résistance minimale aux volumes de repos, élevée à bas volume (vaisseaux extra-alvéolaires serrés) et à haut volume (capillaires étirés). Si la pression pulmonaire monte vers 30 mmHg, le plasma passe dans les alvéoles : <b>OAP</b> (le ventricule gauche n'éjecte plus tout le sang, qui reflue vers l'oreillette gauche puis les veines pulmonaires).</p>
        <p><b>Perfusion</b> : meilleure aux bases (pesanteur) ; en décubitus dorsal, meilleure en postérieur ; un exercice léger augmente le débit apical.</p>
        ${T([
          ["Zone 1 (apex)", "PA > Pa > Pv : capillaires aplatis, espace mort alvéolaire. N'existe pas normalement ; apparaît en cas d'hémorragie / hypotension, d'air trapping, de PEP trop forte sous ventilateur."],
          ["Zone 2", "Pa > PA > Pv : débit selon Pa − PA."],
          ["Zone 3 (bases)", "Pa > Pv > PA : débit selon la différence artério-veineuse."],
          ["Zone 4", "À faible volume pulmonaire, aux bases : vaisseaux extra-alvéolaires serrés, débit diminué."]
        ], ["Zones de West", "Pressions et sens"])}
        <p><b>Rapport ventilation / perfusion</b> : global ± 0,8 à 1. <b>Apex : V/Q > 1</b> (± 1,3 : la perfusion baisse plus que la ventilation) = <b>effet espace mort</b>. <b>Bases : V/Q < 1</b> (± 0,7) = <b>effet shunt</b>. Le meilleur appariement se situe vers <b>K3</b> (3e côte) ; le poumon de repos descend jusqu'à K6-K7 (K7-K8). « Les échanges se font mieux assis. » La PAO2 baisse nettement vers les bases alors que la PACO2 varie peu.</p>
        ${T([
          ["<b>Effet shunt</b> (V/Q → 0)", "Zone perfusée mais pas ou mal ventilée : sang veineux qui rejoint la circulation artérielle sans être oxygéné.", "Atélectasie, pneumonie, bouchon muqueux (BPCO, muco), OAP. Shunt anatomique : veines bronchiques et de Thébésius ; pathologique : CIV, CIA, canal artériel du bébé.", "PAO2 → PvO2 (± 40 mmHg), PCO2 ↑, collapsus à terme. L'O2 seul corrige mal un vrai shunt (le sang court-circuite), il aide seulement les territoires sains."],
          ["<b>Effet espace mort</b> (V/Q → ∞)", "Zone ventilée mais pas perfusée : l'air circule, pas le sang.", "Embolie pulmonaire, zone 1 de West, hypotension.", "PAO2 → PiO2 (150), PACO2 → 0. <b>Auscultation normale</b> dans l'embolie (le patient continue de ventiler)."]
        ], ["Anomalie", "Définition", "Exemples", "Conséquences"])}
        <p><b>Espace mort</b> : anatomique (zones de conduction, ± 150 mL), alvéolaire (alvéoles ventilées non perfusées), physiologique = anatomique + alvéolaire. Vd = Vt × (1 − PECO2 / PaCO2) : si le rapport PECO2 / PaCO2 baisse, l'espace mort augmente.</p>
        <p><b>Vasoconstriction hypoxique (réflexe de Von Euler-Liljestrand)</b> : quand la <b>PAO2</b> d'une zone baisse (marquée sous ± 60 à 70 mmHg, minime au-dessus de 100), les artérioles pré-capillaires de cette zone se contractent et le sang part vers les zones mieux ventilées : le V/Q s'améliore. C'est un phénomène <b>local</b>, sans commande centrale (il persiste sur un poumon excisé) ; « c'est la PalvO2 qui est responsable ». Une obstruction totale déclenche une meilleure redirection qu'une obstruction partielle. Si l'hypoxie est globale (BPCO), la vasoconstriction est globale : HTAP, surcharge du ventricule droit (cœur pulmonaire chronique), à la longue muscularisation irréversible. L'alcalose et les vasodilatateurs l'inhibent.</p>
        <p><b>Application aux positions</b> (détails dans les fiches de techniques) : en ventilation spontanée, la zone comprimée contre la table (infra-latérale) ventile le mieux ; chez le patient intubé c'est l'inverse (l'air va vers les zones de moindre résistance, V/Q « par définition mauvais »). Le décubitus ventral (16 h/24) améliore l'oxygénation car le poumon postérieur est mieux vascularisé. Mini-cas de M. Crombin : patient encombré à droite, couché sur le côté droit : SpO2 de 91 à 96 % ; si elle tombe à 87 %, on le remet dans la position initiale. Après tout changement de position : vérifier la clinique, la saturation et le ressenti.</p>` },
      { id: "hypox", titre: "6. Hypoxémie, hypoxie, hypercapnie", src: ["rb_scaillet", "rb_crombin", "rb_bilans", "rb_lise1", "rb_duprez", "rb_cr26v", "rb_cr1704", "rb_mode", "rb_fbpco"], html:
        `${T([
          ["<b>Hypoxémie</b>", "Diminution de l'O2 dans le <b>sang artériel</b> (PaO2). Se lit sur la gazométrie (PaO2, SaO2)."],
          ["<b>Hypoxie</b>", "Diminution de l'O2 au niveau <b>cellulaire / tissulaire</b> (carence absolue, besoins non couverts, ou cellule incapable d'utiliser l'O2). Se repère aux lactates, à la SvO2."],
          ["Hypoxie alvéolaire", "PAO2 basse par FiO2 trop faible ou hypoventilation : déclenche la vasoconstriction hypoxique."]
        ])}
        <p><b>Seuils</b> : PaO2 normale <b>80 à 100 mmHg</b> ; hypoxémie légère 60 à 80, modérée 40 à 60, sévère ≤ 40 (M. Duprez). <b>60 mmHg (≈ SpO2 90 %)</b> = seuil à ne pas franchir : en dessous la perfusion des organes est compromise, métabolisme anaérobie et lactates. <b>≤ 55 mmHg</b> = retentissement tissulaire (« hypoxie hypoxémique »).</p>
        <p><b>Mécanismes de l'hypoxémie</b> :</p>
        <ol><li><b>Anomalies du rapport V/Q</b> (principal, surtout dans les troubles obstructifs ; un changement de position peut les modifier, cela vaut la peine d'essayer).</li>
        <li><b>Hypoventilation alvéolaire</b> (soufflet thoracique, troubles restrictifs, douleur après fracture de côtes ou chirurgie thoracique/abdominale, obésité, dépression centrale) : PAO2 ↓ et PACO2 ↑ ; l'O2 corrige bien.</li>
        <li><b>Trouble de la surface alvéolo-capillaire / diffusion</b> : membrane (fibrose, ARDS, œdème) ou lit vasculaire (HTAP, embolie) ; aggravé à l'effort et par un gaz pauvre en O2.</li>
        <li><b>Shunt</b> (M. Crombin le compte à part) : l'O2 ne suffit pas toujours.</li></ol>
        <p><b>Quatre mécanismes d'hypoxie tissulaire</b> : hypoxémie profonde (PaO2 < 55 mmHg) ; défaillance cardio-circulatoire (choc cardiogénique, débit ↓) ; anomalie du transport (anémie aiguë, intoxication au CO : CaO2 ↓) ; incapacité cellulaire (cyanure des fumées d'incendie, qui bloque la cytochrome-oxydase).</p>
        <p><b>Exemples chiffrés</b> (cours de réa) : pneumopathie sans tare (Hb 14) : PaO2 de 100 à 60 mmHg, SaO2 de 99 à 90 %, CaO2 de 19,2 à 17,2 mL/dL : <b>hypoxémie sans hypoxie</b>. Anémie aiguë (Hb de 14 à 8 g/dL, SaO2 100 %) : CaO2 de 19,4 à 11,4 mL/dL : <b>hypoxie sans hypoxémie</b>. Autres causes d'hypoxie sans hypoxémie citées : hémorragie, intoxication, cancer.</p>
        <p><b>Adaptations à l'hypoxémie aiguë</b> : (1) hausse de la ventilation (la chute de PaCO2 peut contracter les vaisseaux cérébraux : troubles cognitifs) ; (2) hausse de la FC ; (3) hausse de la PAM ; (4) vasodilatation coronaire ; (5) vasoconstriction périphérique et vasodilatation cérébrale ; (6) vasoconstriction hypoxique pulmonaire ; (7) hausse du 2,3-DPG (courbe vers la droite). Une baisse de la FC traduit une amélioration. <b>Adaptation chronique</b> : polyglobulie (Hb > 18 g/dL chez l'homme, > 16 chez la femme ; GR > 6,2 et > 5,4 millions) par l'EPO, avec hausse de la viscosité (risque de thrombose).</p>
        <p><b>Hypercapnie</b> (PaCO2 > 45 mmHg). Trois mécanismes : hausse de l'espace mort / baisse de la part utile du Vt (principal dans l'obstructif) ; anomalies V/Q (effet espace mort) ; hypoventilation alvéolaire (restrictif, central : alcool, drogues, TC, AVC ; périphérique : nerf, muscle). Signes : sueurs, larmoiement, injection conjonctivale, HTA, céphalées, somnolence, <b>faciès rubicond</b> (le CO2 dilate les vaisseaux périphériques). La gravité dépend du <b>pH</b> : une PaCO2 même élevée est tolérée si le pH est normal (BPCO compensé), alors que l'hypoxémie est toujours nocive.</p>
        <p><b>Carbonarcose</b> = hypercapnie <b>aiguë</b> mal supportée : la PaCO2 monte vite, le pH chute, le cerveau s'intoxique : somnolence, confusion, coma. Ne pas confondre hypercapnie (valeur) et carbonarcose (tableau clinique).</p>
        <p><b>Pourquoi on ne suroxygène pas un BPCO</b> (la conduite pratique est dans la fiche oxygénothérapie) :</p>
        <ul><li>L'O2 <b>lève la vasoconstriction hypoxique</b> : le sang revient vers les zones mal ventilées, le V/Q s'aggrave, le CO2 s'accumule.</li>
        <li><b>Effet Haldane</b> : l'Hb très oxygénée libère son CO2.</li>
        <li>La théorie de « l'endormissement du centre respiratoire » est présentée comme <b>non valide</b> (BK2 ; « c'est totalement faux » dans les notes de cours 2023-24).</li>
        <li>Mais « ce n'est pas parce qu'on donne de l'O2 à un BPCO qu'il va d'office faire une carbonarcose » : à 70 % de SpO2 il peut recevoir 100 % de FiO2 ; à 98 % il faut baisser l'O2. On vise une <b>saturation</b>, pas un débit.</li></ul>
        <p><b>Hypocapnie</b> (hyperventilation) : alcalose, vasoconstriction cérébrale, altération de la conscience.</p>` },
      { id: "ira", titre: "7. Insuffisance respiratoire aiguë et chronique, SDRA", src: ["rb_scaillet", "rb_patho", "rb_bilans", "rb_fbpco", "rb_cr1911", "rb_recap"], html:
        `<p><b>Insuffisance respiratoire aiguë (IRA)</b> : échec brutal et sévère des poumons à assurer les échanges gazeux air-sang ; elle peut tuer.</p>
        ${T([
          ["<b>Type 1 : hypoxémique</b>", "PaO2 basse, PaCO2 normale ou basse (le patient hyperventile).", "Pneumonie, OAP, embolie pulmonaire, communication inter-auriculaire, SDRA, atélectasie."],
          ["<b>Type 2 : hypercapnique</b> (hypoventilation)", "PaCO2 > 45 mmHg avec hypoxémie ; acidose si aiguë.", "Asthme grave, cypho-scoliose, dystrophie musculaire, obstruction haute (goitre, œdème de Quincke, corps étranger), origine centrale (alcool, drogue, TC, AVC), neuro-musculaire."],
          ["<b>Mixte</b>", "Les deux.", "SDRA, exacerbation de BPCO."]
        ], ["Type", "Gazométrie", "Exemples du cours"])}
        <p><b>Insuffisance respiratoire chronique (IRC)</b> : à l'état stable (pH 7,35 à 7,45), à l'air ambiant (FiO2 21 %), <b>PaO2 < 60 mmHg</b>, quel que soit le reste (ex. BPCO stade 4 ; « IRC = stade 4 GOLD » selon le cours Examens-Bilans) ; une gazométrie sous 60 mmHg mène à l'oxygénothérapie de longue durée. La fiche BPCO donne une définition plus large : PaO2 < 70 mmHg sur deux prélèvements à l'état stable, à au moins 3 semaines d'intervalle ; grave si < 55 mmHg, ou < 60 avec insuffisance ventriculaire droite ou polyglobulie. IR chronique obstructive : BPCO, asthme, emphysème.</p>
        <p><b>SDRA / ARDS</b> : œdème pulmonaire <b>lésionnel</b> (non hémodynamique) par réaction inflammatoire qui augmente la perméabilité des capillaires ; l'eau envahit le parenchyme, la compliance s'effondre, l'hypoxémie est profonde. Critères (cours de ventilation du 19/11/2026, définition de Berlin, avec PEP ≥ 5 cmH2O) : contexte aigu, <b>opacités bilatérales</b> (radio, scanner ou échographie), hypoxémie qui ne s'explique pas uniquement par une cause cardiaque, et rapport <b>PaO2 / FiO2</b> :</p>
        ${T([["200 à 300", "SDRA léger"], ["100 à 200", "SDRA modéré"], ["< 100", "SDRA sévère"], ["± 400 à 500", "Normal (100 / 0,21 ≈ 476)"]], ["P/F (mmHg)", "Interprétation"])}
        <p>« Un P/F bas ne suffit pas pour dire SDRA » : il faut l'accumulation des critères. Sans gazométrie, le rapport SpO2 / FiO2 peut servir d'approximation. Le COVID donne une hypoxémie parfois sans sensation de gêne.</p>
        <p>Les traitements (oxygène, CPAP, VNI, ventilation invasive, décubitus ventral) sont développés dans les fiches dédiées.</p>` },
      { id: "synd", titre: "8. Syndromes obstructif, restrictif et mixte", src: ["rb_efr", "rb_crombin", "rb_patho", "rb_duprez", "rb_bk2", "rb_cr1211", "rb_vol"], html:
        `${T([
          ["Définition", "Baisse des <b>débits</b> par obstruction des voies aériennes.", "Baisse des <b>volumes</b> statiques (CPT, CV ; le critère est la CPT).", "Baisse des débits et des volumes."],
          ["Tiffeneau (VEMS / CVF)", "<b>< 0,70</b> (VEMS beaucoup plus réduit que la CVF).", "Normal (VEMS et CVF baissent ensemble) : « pas sain pour autant ».", "Variable."],
          ["Courbe débit-volume", "Affaissement, concavité vers le haut ; plus elle se casse vite, plus l'obstruction est haute.", "Même forme mais plus petite : « bons débits, mauvais volumes ».", "Effondrement général."],
          ["Mécanique", "Résistances ↑, air trapping, hyperinflation, CRF et VR ↑, Ti/Te 1/3, PEP intrinsèque ; compliance ↑ dans l'emphysème.", "Compliance ↓ (ou pompe déficiente), CRF ↓, respiration rapide et superficielle.", ""],
          ["Causes", "BPCO (petites voies), asthme (grandes voies), bronchiolite, mucoviscidose, bronchectasies, sténose des VAS.", "Neuro : centrale, SLA, poliomyélite, myopathies, Guillain-Barré, paralysie phrénique. Paroi : cyphose, scoliose, pectus excavatum, Scheuermann. Parenchyme : fibrose, pneumopathie, pneumectomie, atélectasie. Plèvre : épanchement, pneumothorax. Abdomen : obésité, ascite, chirurgie abdominale.", "Obstruction sévère (« presque un syndrome mixte »)."]
        ], ["", "Obstructif", "Restrictif", "Mixte"])}
        <p><b>Obstruction selon la sévérité</b> (M. Crombin) : légère = concavité vers le haut, volumes mobilisables encore corrects, les techniques de désencombrement gardent leur intérêt ; modérée = volumes et débits baissent (un bronchodilatateur avant la kiné pourrait les restaurer) ; sévère = effondrement des volumes et des débits.</p>
        <p><b>Restriction post-opératoire</b> : après chirurgie abdominale ou thoracique, les viscères refoulent le diaphragme, l'anesthésie et les curares relâchent la sangle abdominale, le patient est en déclive, la douleur le fait hypoventiler (petits volumes, FR ↑, épuisement) ; une sangle abdominale ou une grosse masse abdominale aggrave encore ; chirurgie du petit bassin tête en bas : les viscères pèsent sur les poumons. Résultat : <b>atélectasie</b>. Les cicatrices sous l'ombilic (cœlioscopie) donnent peu de complications, celles au-dessus (laparotomie) beaucoup plus. Obésité morbide : pression pleurale positive aux bases, on verticalise.</p>
        <p><b>Pathologies « de captation »</b> (diffusion, M. Crombin) : asthme, COVID, fibrose (épaississement de la membrane). Pneumopathies infiltratives : restriction + baisse de la DLCO, hypoxémie d'effort.</p>
        <p><b>Emphysème</b> : élargissement permanent des espaces aériens au-delà des bronchioles terminales avec destruction des alvéoles (centro-lobulaire : V/Q ↓ ; pan-lobulaire : V/Q normal) ; perte du recul élastique, compliance ↑, thorax en tonneau, hyperinflation, recrutement des accessoires. <b>Bronchite chronique</b> : toux et expectoration au moins 3 mois par an, 2 années consécutives ; hypertrophie musculaire et glandulaire de la paroi bronchique. Les détails des pathologies sont dans leurs fiches.</p>` },
      { id: "dysp", titre: "9. La dyspnée : définition, mécanismes, causes", src: ["rb_patho", "rb_dysp", "rb_trans", "rb_covid", "rb_bk2", "rb_cr26v"], html:
        `<p><b>Définition</b> : inconfort respiratoire <b>subjectif</b>, perception consciente d'une inadéquation entre la <b>commande ventilatoire centrale</b> et la <b>réponse mécanique</b> du système (le centre reçoit un retour inadéquat des fuseaux neuromusculaires des muscles respiratoires). Le <b>CO2</b> (hypercapnie) est le stimulus le plus fort. C'est la principale plainte du BPCO ; elle <b>n'est pas corrélée au VEMS</b>. Les facteurs psycho-affectifs (cortex limbique) la modulent : « pensez à calmer vos patients ».</p>
        <p><b>Mécanisme chez l'obstructif</b> : il ne parvient pas à expirer complètement, piège de l'air, s'hyperinfle (hyperinflation dynamique), ventile dans son VRI là où la compliance est mauvaise, et ses muscles inspiratoires sont placés dans une mauvaise position sur la courbe tension-longueur ; les récepteurs thoraciques détectent le désaccord : dyspnée. S'y ajoutent la limitation des débits expiratoires et la fatigue musculaire. La PEP intrinsèque tient les bronches ouvertes mais augmente le travail, altère les échanges (Vd/Vt) et baisse le retour veineux. Dyspnée du BPCO : d'abord à l'effort (air trapping), puis au repos.</p>
        <p><b>Caractériser</b> (fiche de bilan cardio-respiratoire) : survenue brutale ou progressive ; au repos (souvent soulagée assis : <b>orthopnée</b>, nombre d'oreillers) ou à l'effort (quel effort : étages, mètres) ; évolution paroxystique (crise d'asthme) ou permanente.</p>
        ${T([
          ["Pulmonaires", "Obstruction des VAS ; obstruction bronchique (asthme, BPCO) ; parenchyme (pneumonie, fibrose, pneumoconiose) ; plèvre (pleurésie, pneumothorax)."],
          ["Neuro-musculaires", "Myopathies, atteintes de la pompe."],
          ["Cardio-vasculaires", "Insuffisance ventriculaire gauche, valvulopathies, troubles du rythme, péricarde, embolie pulmonaire."],
          ["Métaboliques", "Anémie, acidose ou alcalose métabolique."],
          ["Psychogène", "Syndrome d'hyperventilation (anxiété, dépression, plus souvent des femmes, hypocapnie ; questionnaire de Nijmegen si suspicion)."]
        ], ["Origine", "Exemples"])}
        <p><b>Signes d'hyperventilation</b> à rechercher (Covid long) : dyspnée, anxiété, toux, respiration thoracique haute avec accessoires, respiration buccale superficielle, soupirs, bâillements, raclements de gorge ; céphalées, vertiges, palpitations, nausées, tremblements.</p>
        <p><b>Dyspnée ≠ détresse respiratoire</b> : la détresse associe difficulté à parler, troubles de la conscience (agitation = hypoxie, somnolence = hypercapnie, coma), tirages, tangage thoraco-abdominal, brady ou tachypnée, brady ou tachycardie (voir fiche bilan clinique).</p>
        <p><b>Pistes pour soulager</b> (détaillées dans les fiches de traitement) : traiter la cause, position du cocher de fiacre (préférée par les patients ; le décubitus dorsal réduit l'hyperinflation mais pas la dyspnée), air frais ou ventilateur sur le visage (nerf trijumeau V2-V3), lèvres pincées, rassurer et calmer, vibrations manuelles ou vibrateur (stimulent les fuseaux des intercostaux), revalidation à l'effort, O2 si hypoxémie < 60 mmHg.</p>` },
      { id: "pieges", titre: "10. Pièges et messages des profs", src: ["rb_cr26v", "rb_lise1", "rb_recap", "rb_crombin", "rb_cr1211", "rb_bk2"], html:
        `<ul><li>« On ne parle pas de respiration mais de <b>ventilation</b>. » La ventilation sert d'abord à mobiliser le CO2 (pH), l'oxygénation vient ensuite.</li>
        <li><b>Hypoxémie ≠ hypoxie</b> : la première se lit sur la PaO2 ; la seconde sur les lactates et la SvO2. Les lactates ne mesurent pas l'hypoxémie.</li>
        <li><b>Shunt ≠ espace mort</b> : atélectasie = shunt (perfusée non ventilée), embolie = espace mort (ventilée non perfusée).</li>
        <li>Décubitus latéral : <b>infra-latéral mieux ventilé</b> en ventilation spontanée, <b>supra-latéral</b> chez l'intubé. Toujours justifier la position et vérifier la saturation et le ressenti après.</li>
        <li>Le BPCO n'a pas « peur » de l'O2 : on vise une saturation (88 à 92 %), jamais un débit, et on ne le laisse jamais désaturer.</li>
        <li>Sous 90 % de SpO2 (60 mmHg de PaO2) la courbe plonge : c'est le seuil critique.</li>
        <li>Diviser le rayon d'une bronche par 2 multiplie sa résistance par 16 : un peu de mucus suffit.</li>
        <li>Ne pas oublier l'unité d'une compliance (« ne pas oublier l'unité à l'examen ») et des pressions (mmHg ou cmH2O).</li>
        <li>Une pression positive (toux, Valsalva, ventilateur) baisse le retour veineux : surveiller la TA.</li>
        <li>Examen de physiologie de M. Crombin : 23 questions (4 à réponse très courte, 19 QCM à une ou plusieurs bonnes réponses, toutes justes pour avoir le point) ; pas de question sur Reynolds ; « bien retenir ses normes ».</li></ul>` }
    ],
    qcm: [
      q("a1", "anat", "Quel terme convient pour le poumon selon les profs ?", ["Ventilation"], ["Respiration", "Hématose cellulaire", "Oxygénation mitochondriale"], "rb_cr26v", "La respiration est cellulaire (mitochondriale) ; le poumon assure la ventilation."),
      q("a2", "anat", "Quelles sont les fonctions du poumon selon M. Crombin ? (plusieurs réponses)", ["Échanger O2 et CO2", "Réservoir sanguin", "Filtre"], ["Produire l'EPO", "Stocker le glycogène"], "rb_crombin"),
      q("a3", "anat", "Jusqu'où s'étend la zone de conduction (espace mort anatomique) ?", ["Jusqu'aux bronchioles terminales"], ["Jusqu'aux bronches souches", "Jusqu'aux sacs alvéolaires", "Jusqu'au larynx"], "rb_crombin", "Bronchiole terminale ± 15e division ; au-delà, l'acinus (zone respiratoire)."),
      q("a4", "anat", "Quelle est l'unité fonctionnelle du poumon ?", ["L'acinus"], ["Le lobule", "Le segment", "La bronchiole terminale"], "rb_crombin", "Le lobule est la plus petite unité anatomique, l'acinus l'unité fonctionnelle."),
      q("a5", "anat", "Au-delà de quelle taille une particule se dépose-t-elle dans le nez ?", ["10 µm"], ["1 µm", "0,5 µm", "100 µm"], "rb_patho"),
      q("a6", "anat", "Quelle part des résistances des voies aériennes revient au nez ?", ["± 50 %"], ["± 5 %", "± 20 %", "± 90 %"], "rb_bk2"),
      q("a7", "anat", "Quels sont des rôles des sinus ? (plusieurs réponses)", ["Réchauffer et humidifier l'air", "Caisse de résonance", "Alléger le crâne"], ["Produire le surfactant", "Mesurer la PaO2"], "rb_crombin", "5 rôles : réchauffer, humidifier, résonance, refroidir le cerveau, alléger le viscérocrâne."),
      q("a8", "anat", "Où se situe le larynx ?", ["Entre C4 et C6"], ["Entre C1 et C3", "Entre D1 et D3", "Au niveau de D5"], "rb_crombin"),
      q("a9", "anat", "À quel niveau la trachée se divise-t-elle en bronches souches ?", ["Bord inférieur de D5"], ["C6", "D10", "L1"], "rb_crombin"),
      q("a10", "anat", "Pourquoi ramène-t-on les sécrétions vers les bronches souches et la carène ?", ["Leur muqueuse très sensible déclenche le réflexe de toux"], ["Parce que les cils y battent plus vite", "Parce que l'aspiration ne peut pas aller plus loin que la trachée", "Parce que les échanges gazeux y sont maximaux"], "rb_cr1211", "CR 12/11/2026 : « les muqueuses sont plus sensibles à ce niveau-là pour provoquer le réflexe de toux »."),
      q("a11", "anat", "Quelle bronche souche est la plus verticale ?", ["La droite"], ["La gauche", "Les deux sont identiques", "Cela dépend de la position du patient"], "rb_duprez", "D'où « 9 fois sur 10 on aspire la bronche droite » et l'intubation sélective droite d'un tube trop enfoncé."),
      q("a12", "anat", "Combien de lobes et de segments à droite ?", ["3 lobes, 10 segments"], ["2 lobes, 8 segments", "3 lobes, 8 segments", "2 lobes, 10 segments"], "rb_crombin"),
      q("a13", "anat", "Qu'est-ce qui distingue une bronchiole d'une bronche ?", ["Pas de cartilage et diamètre < 1 mm"], ["Présence d'alvéoles sur toute sa paroi", "Diamètre > 2 cm", "Absence de muscle lisse"], "rb_crombin"),
      q("a14", "anat", "Quelle est la surface d'échange alvéolaire retenue dans les cours (BK2, Duprez) ?", ["± 80 m²"], ["± 8 m²", "± 800 m²", "± 2 m²"], "rb_bk2", "Un demi-terrain de tennis ; les supports donnent 50 à 100 m²."),
      q("a15", "anat", "Quel est le rôle des pneumocytes de type II ?", ["Produire le surfactant"], ["Former 90 % de la surface alvéolaire", "Phagocyter les poussières", "Battre le mucus vers la trachée"], "rb_crombin"),
      q("a16", "anat", "Quels sont les effets du surfactant ? (plusieurs réponses)", ["Baisser la tension superficielle", "Augmenter la compliance", "Stabiliser les petites alvéoles"], ["Augmenter le travail respiratoire", "Épaissir la membrane alvéolo-capillaire"], "rb_crombin"),
      q("a17", "anat", "Que fait-on chez le prématuré avant la 28e semaine pour remplacer le surfactant ?", ["On utilise une PEEP pour garder les alvéoles ouvertes"], ["On donne de l'hélium", "On le place en Trendelenburg", "On augmente la FiO2 à 100 % seulement"], "rb_crombin"),
      q("a18", "anat", "À quoi servent les pores de Kohn et les canaux de Lambert ?", ["Ventilation collatérale et prévention de l'atélectasie"], ["Drainage lymphatique", "Production de mucus", "Échanges avec la circulation bronchique"], "rb_crombin"),
      q("a19", "anat", "Dans quelle phase du mucus les cils battent-ils ?", ["La phase sol (profonde, fluide)"], ["La phase gel (superficielle)", "Dans la sous-muqueuse", "Dans le liquide pleural"], "rb_patho", "Les cils déplacent la phase sol, qui entraîne la phase gel qui a capturé les particules."),
      q("a20", "anat", "Quel facteur simple rend les sécrétions plus fluides selon M. Crombin ?", ["Une bonne hydratation"], ["Le tabac", "Le décubitus dorsal strict", "L'hyperoxie"], "rb_crombin"),
      q("a21", "anat", "Combien de temps faut-il pour reconstruire un épithélium cilié sain (toux persistante) ?", ["± 6 semaines"], ["± 6 jours", "± 6 mois", "± 6 heures"], "rb_patho"),
      q("a22", "anat", "Quelles sont les racines du nerf phrénique ? ", ["C3-C4-C5 (référence C4)"], ["C5-C6-C7", "C1-C2", "D1-D5"], "rb_crombin"),
      q("a23", "anat", "Quelle part du volume inspiré mobilise le diaphragme ?", ["± 70 %"], ["± 10 %", "± 30 %", "100 %"], "rb_crombin"),
      q("a24", "anat", "De combien le diaphragme descend-il au maximum en inspiration ?", ["± 10 cm"], ["± 1 mm", "± 2 cm seulement", "± 30 cm"], "rb_cr1911", "± 2 cm au repos, jusqu'à 10 cm au maximum (CR 19/11/2026)."),
      q("a25", "anat", "Quels sont des muscles inspirateurs accessoires ? (plusieurs réponses)", ["SCOM", "Scalènes", "Petit pectoral"], ["Transverse de l'abdomen", "Intercostaux internes"], "rb_cr0110"),
      q("a26", "anat", "Pourquoi l'efficacité du diaphragme dépend-elle des abdominaux ?", ["Ils lui donnent un point d'appui sur les viscères"], ["Ils sont innervés par le même nerf", "Ils tirent les côtes vers le haut", "Ils produisent la pression pleurale"], "rb_crombin"),
      q("a27", "anat", "Quels effets a le parasympathique (nerf X) sur les bronches ? (plusieurs réponses)", ["Bronchoconstriction", "Hypersécrétion"], ["Bronchodilatation", "Assèchement des glandes"], "rb_crombin"),
      q("a28", "anat", "Où se situent les centres respiratoires ?", ["Dans le tronc cérébral (bulbe et pont)"], ["Dans le cortex moteur", "Dans le cervelet", "Dans la moelle cervicale C4"], "rb_cr26v"),
      q("a29", "anat", "Que doit évoquer une respiration de Cheyne-Stokes associée à un hoquet ?", ["Une lésion du tronc cérébral"], ["Une crise d'asthme", "Une alcalose métabolique", "Un pneumothorax"], "rb_lise1"),
      q("a30", "anat", "Quelle est la pression moyenne de la circulation pulmonaire ?", ["± 15 mmHg"], ["± 100 mmHg", "± 2 mmHg", "± 50 mmHg"], "rb_cr2210", "Systolique 25, diastolique 8 ; la systémique est à ± 100 mmHg."),
      q("m1", "meca", "Quelle phase est active au repos ?", ["L'inspiration"], ["L'expiration", "Les deux", "Aucune"], "rb_crombin"),
      q("m2", "meca", "Que fait normalement le ventre à l'inspiration ?", ["Il se gonfle"], ["Il rentre", "Il reste immobile", "Il se gonfle seulement à l'expiration"], "rb_cr1911", "Si le ventre rentre à l'inspiration : respiration paradoxale, diaphragme épuisé."),
      q("m3", "meca", "Quelle est la pression pleurale à la CRF ?", ["−4 à −5 mmHg"], ["0 mmHg", "+5 mmHg", "−50 mmHg"], "rb_crombin"),
      q("m4", "meca", "Dans quelles situations la pression pleurale devient-elle positive ? (plusieurs réponses)", ["Expiration forcée (toux)", "Pneumothorax", "Ventilation en pression positive"], ["Inspiration calme", "Position assise"], "rb_cr1211"),
      q("m5", "meca", "Quelle est la pression pleurale aux bases et à l'apex selon le CR du 12/11/2026 ?", ["Bases −2,5 cmH2O, apex −10 cmH2O"], ["Bases −10, apex −2,5 cmH2O", "Bases et apex −5 cmH2O", "Bases +2,5, apex +10 cmH2O"], "rb_cr1211"),
      q("m6", "meca", "Patient debout en ventilation spontanée : quelle zone est la mieux ventilée ?", ["Les bases"], ["Les apex", "Le lobe moyen uniquement", "Toutes de façon égale"], "rb_lise1", "Pression pleurale moins négative aux bases : alvéoles moins étirées, plus grande course."),
      q("m7", "meca", "Pourquoi les alvéoles de l'apex ventilent-elles moins ?", ["Elles sont déjà très étirées par une pression pleurale plus négative"], ["Elles ne sont pas perfusées du tout", "Elles n'ont pas de surfactant", "La plèvre y est absente"], "rb_cr1211"),
      q("m8", "meca", "Patient en décubitus latéral en ventilation spontanée : quel poumon ventile le mieux ?", ["Le poumon infra-latéral"], ["Le poumon supra-latéral", "Aucun ne change", "Celui qui est encombré"], "rb_pos", "Le supra-latéral est le mieux aéré (le plus ouvert), mais avec moins de marge de manœuvre."),
      q("m9", "meca", "Chez un patient intubé en pression positive, où va l'air préférentiellement ?", ["Vers les zones de moindre résistance (apex, antérieur, supra-latéral)"], ["Vers les bases", "Vers le poumon infra-latéral", "Uniquement vers la bronche gauche"], "rb_cr1211"),
      q("m10", "meca", "Patient intubé : quelle partie du poumon est la mieux ventilée en décubitus dorsal ?", ["La partie antérieure"], ["La partie postérieure", "Les bases", "Aucune différence"], "rb_cr1411", "Le poumon postérieur est écrasé ; l'air va dans les zones de moindre résistance."),
      q("m11", "meca", "Que vaut 1 mmHg en cmH2O ?", ["± 1,36 cmH2O"], ["10 cmH2O", "0,1 cmH2O", "13,6 cmH2O"], "rb_crombin"),
      q("m12", "meca", "Quelle différence de pression minimale faut-il pour faire circuler l'air ?", ["± 1 mmHg"], ["± 10 mmHg", "± 0,01 mmHg", "± 50 mmHg"], "rb_crombin"),
      q("m13", "meca", "Quelle est la pression intra-abdominale normale et comment la mesure-t-on ?", ["± 5 mmHg, par la pression vésicale"], ["± 50 mmHg, par la pression œsophagienne", "0 mmHg, par la radio", "± 20 mmHg, par le saturomètre"], "rb_crombin"),
      q("m14", "meca", "Quelles situations empêchent le diaphragme de descendre ? (plusieurs réponses)", ["Obésité morbide", "Ascite", "Chirurgie abdominale"], ["Emphysème débutant", "Décubitus ventral strict"], "rb_crombin"),
      q("m15", "meca", "Quel est le Ttot d'un cycle à 15 cpm ?", ["4 secondes"], ["2 secondes", "6 secondes", "15 secondes"], "rb_duprez", "Ttot = 60 / FR = 60 / 15 = 4 s."),
      q("m16", "meca", "Que devient le rapport Ti/Te en cas d'obstruction ?", ["1/3 (expiration plus longue)"], ["2/1", "1/1", "Il ne change pas"], "rb_duprez", "Au repos 1/2."),
      q("m17", "meca", "Quel inconvénient a le recrutement des scalènes et du SCOM ?", ["Fatigue musculaire rapide (fibres de type II)"], ["Ils diminuent le débit inspiratoire", "Ils bloquent la glotte", "Ils augmentent le Ti"], "rb_respi3"),
      q("m18", "meca", "Quel effet a une pression positive intrathoracique sur l'hémodynamique ?", ["Baisse du retour veineux, de la précharge puis de la TA"], ["Hausse du retour veineux", "Aucune conséquence", "Hausse de la TA systolique par vasoconstriction"], "rb_cr1911c"),
      q("m19", "meca", "Pourquoi expirer pendant la phase active d'un exercice abdominal ?", ["Pour éviter la hausse de pression abdominale et thoracique qui baisse le retour veineux"], ["Pour augmenter la PaCO2", "Pour fermer la glotte", "Pour augmenter la PEP intrinsèque"], "rb_crombin"),
      q("m20", "meca", "Dans quelles situations peut-on trouver un pouls paradoxal ? (plusieurs réponses)", ["Tamponnade cardiaque", "Exacerbation de BPCO", "Pneumothorax"], ["Hypothermie", "Anémie"], "rb_bilans"),
      q("m21", "meca", "Quelle hauteur de poumon évoque un emphysème selon M. Duprez ?", ["> 25 cm"], ["> 10 cm", "< 15 cm", "> 50 cm"], "rb_duprez", "Hauteur normale ± 20 cm."),
      q("m22", "meca", "Quel est le mouvement des côtes basses à l'inspiration ?", ["En anse de seau, vers le haut et le dehors"], ["Vers le bas et le dedans", "Aucun mouvement", "Uniquement vers l'arrière"], "rb_crombin"),
      q("c1", "compl", "Quelle est la formule de la compliance ?", ["C = ΔV / ΔP"], ["C = ΔP / ΔV", "C = R × ΔV", "C = FR × Vt"], "rb_crombin"),
      q("c2", "compl", "Quelle relation existe entre compliance et élastance ?", ["L'élastance est l'inverse de la compliance"], ["Elles sont égales", "L'élastance est le carré de la compliance", "Aucune relation"], "rb_bk2"),
      q("c3", "compl", "Que se passe-t-il à la CRF ?", ["Les forces du poumon (fermeture) et de la cage (ouverture) s'équilibrent"], ["Tous les muscles inspiratoires sont contractés", "La pression pleurale est positive", "Les alvéoles sont collabées"], "rb_patho"),
      q("c4", "compl", "Dans quelles situations la compliance diminue-t-elle ? (plusieurs réponses)", ["Fibrose", "OAP", "ARDS"], ["Emphysème", "Sujet âgé"], "rb_crombin"),
      q("c5", "compl", "Dans quelles situations la compliance augmente-t-elle ? (plusieurs réponses)", ["Emphysème", "Sujet âgé"], ["Fibrose", "Hémothorax"], "rb_crombin"),
      q("c6", "compl", "Sous ventilateur, comment calcule-t-on la compliance ?", ["C = Vt / (Pplat − PEEP)"], ["C = Pplat × Vt", "C = PEEP / Vt", "C = Vt / FR"], "rb_fiche", "Pplat − PEEP = driving pressure."),
      q("c7", "compl", "Vt 570 mL avec 15 cmH2O de driving pressure : compliance ?", ["38 mL/cmH2O"], ["8,5 mL/cmH2O", "585 mL/cmH2O", "3,8 mL/cmH2O"], "rb_casrap", "570 / 15 = 38."),
      q("c8", "compl", "Vt 420 mL avec 25 cmH2O (ARDS) : compliance ?", ["16,8 mL/cmH2O"], ["105 mL/cmH2O", "445 mL/cmH2O", "42 mL/cmH2O"], "rb_vnigazo"),
      q("c9", "compl", "Le cours écrit « 17 cmH2O d'aide, Vt 420 mL → 18 mL/cmH2O ». Que faut-il en penser ?", ["C'est faux : 420 / 17 ≈ 24,7 mL/cmH2O"], ["C'est juste", "Il faut multiplier : 7140 mL/cmH2O", "Il faut soustraire : 403 mL/cmH2O"], "rb_fiche"),
      q("c10", "compl", "Quelle norme de compliance utilise-t-on en réanimation ?", ["60 à 200 mL/cmH2O"], ["5 à 10 mL/cmH2O", "500 à 1000 mL/cmH2O", "1 à 3 mL/cmH2O"], "rb_fiche"),
      q("c11", "compl", "Pourquoi rassurer un asthmatique en crise améliore-t-il sa mécanique ?", ["Il revient vers des bas volumes où la compliance est meilleure"], ["Il augmente ses résistances", "Il ferme sa glotte", "Il augmente son espace mort"], "rb_crombin"),
      q("c12", "compl", "Selon Poiseuille, si le rayon d'une bronche est divisé par 2, la résistance est multipliée par :", ["16"], ["2", "4", "8"], "rb_crombin", "R ∝ 1 / r⁴ : 2⁴ = 16."),
      q("c13", "compl", "Si la longueur d'un tuyau double, la résistance :", ["double"], ["est divisée par 2", "est multipliée par 16", "ne change pas"], "rb_crombin"),
      q("c14", "compl", "Où se trouvent les plus grosses résistances bronchiques ?", ["Dans les bronches moyennes (jusqu'à la 7e génération)"], ["Dans les bronchioles terminales", "Dans les alvéoles", "Dans les voies < 2 mm"], "rb_crombin"),
      q("c15", "compl", "Quelle est la résistance normale des voies aériennes (ventilateur) ?", ["2,5 à 5 cmH2O/L/s"], ["20 à 30 cmH2O/L/s", "60 à 200 cmH2O/L/s", "0,1 à 0,5 cmH2O/L/s"], "rb_fiche", "Au-delà de 5 : obstruction (bronchospasme, encombrement)."),
      q("c16", "compl", "Quand le volume pulmonaire augmente, les résistances :", ["diminuent"], ["augmentent", "ne changent pas", "doublent"], "rb_crombin"),
      q("c17", "compl", "Que traduisent les bruits respiratoires selon M. Duprez ?", ["Des turbulences dues à une baisse du calibre et une vitesse accrue"], ["Un flux laminaire parfait", "Une hausse de la compliance", "Une baisse de la FR"], "rb_duprez"),
      q("c18", "compl", "Qu'est-ce que la constante de temps expiratoire ?", ["Le produit résistance × compliance"], ["Le rapport Vt / FR", "La durée de l'inspiration", "La différence Pplat − PEEP"], "rb_bk2"),
      q("c19", "compl", "Combien de constantes de temps faut-il pour vider ± 98 % du volume ?", ["4"], ["1", "2", "10"], "rb_bk2", "± 95 % en 3 τ, ± 98 % en 4 τ."),
      q("c20", "compl", "Pourquoi l'emphysémateux fait-il de l'air trapping à l'effort ?", ["Sa constante de temps est longue et son Te raccourcit quand la FR augmente"], ["Sa compliance est très basse", "Ses résistances sont nulles", "Il inspire trop lentement"], "rb_fbpco"),
      q("c21", "compl", "Qu'est-ce que la PEP intrinsèque ?", ["La pression qui règne dans les alvéoles en fin d'expiration faute de vidange"], ["La pression réglée sur le ventilateur", "La pression pleurale à la CPT", "La pression dans la bouche à l'inspiration"], "rb_bilans"),
      q("c22", "compl", "Que montre la compression dynamique ?", ["À volume moyen et bas, le débit expiratoire ne dépend plus de l'effort"], ["Le débit inspiratoire dépend de la PEP", "La compliance augmente à l'effort", "Le débit expiratoire augmente toujours avec l'effort"], "rb_crombin"),
      q("c23", "compl", "Quels sont les effets des lèvres pincées ? (plusieurs réponses)", ["Font reculer le point d'égale pression vers les voies cartilagineuses", "Allongent le temps expiratoire", "Diminuent les sibilances"], ["Augmentent l'air trapping", "Raccourcissent l'expiration"], "rb_duprez"),
      q("c24", "compl", "Pourquoi une contraction trop forte des expirateurs est-elle néfaste chez l'emphysémateux ?", ["Elle collabe les voies aériennes (point d'égale pression périphérique)"], ["Elle augmente sa compliance", "Elle bloque le diaphragme en inspiration", "Elle baisse la PaCO2 brutalement"], "rb_fbpco"),
      q("c25", "compl", "Que fait l'hélium (héliox) ?", ["Il diminue les turbulences grâce à sa faible densité"], ["Il augmente la compliance", "Il diffuse mieux que l'O2", "Il augmente les résistances"], "rb_crombin"),
      q("c26", "compl", "De combien un HME augmente-t-il les résistances ?", ["± 2 cmH2O/L/s"], ["± 20 cmH2O/L/s", "Il les diminue", "± 0,01 cmH2O/L/s"], "rb_duprez"),
      q("g1", "gaz", "Que vaut la PiO2 de l'air inspiré humidifié au niveau de la mer ?", ["150 mmHg"], ["160 mmHg", "100 mmHg", "760 mmHg"], "rb_crombin", "(760 − 47) × 0,21 ≈ 150 ; 160 est la PO2 de l'air sec."),
      q("g2", "gaz", "Que vaut la PAO2 avec PiO2 150, PACO2 40 et QR 0,8 ?", ["100 mmHg"], ["110 mmHg", "50 mmHg", "190 mmHg"], "rb_bilans", "150 − 40 / 0,8 = 150 − 50 = 100."),
      q("g3", "gaz", "Que vaut la pression de vapeur d'eau à 37 °C ?", ["47 mmHg"], ["7 mmHg", "100 mmHg", "21 mmHg"], "rb_crombin"),
      q("g4", "gaz", "En altitude, qu'est-ce qui change ?", ["La pression atmosphérique (pas la fraction d'O2)"], ["La fraction d'O2", "La fraction d'azote seule", "Rien"], "rb_bk2"),
      q("g5", "gaz", "Quels facteurs augmentent la diffusion selon la loi de Fick ? (plusieurs réponses)", ["La surface d'échange", "La différence de pression partielle", "La solubilité du gaz"], ["L'épaisseur de la membrane", "Le poids moléculaire"], "rb_bk2"),
      q("g6", "gaz", "Combien de fois plus vite le CO2 diffuse-t-il que l'O2 ?", ["20 fois"], ["2 fois", "200 fois", "Il diffuse moins vite"], "rb_duprez"),
      q("g7", "gaz", "Quelle part de l'O2 est liée à l'hémoglobine ?", ["± 98,5 %"], ["± 50 %", "± 10 %", "100 %"], "rb_crombin"),
      q("g8", "gaz", "Quel est le contenu artériel en O2 normal ?", ["± 20 mL/dL"], ["± 2 mL/dL", "± 200 mL/dL", "± 0,3 mL/dL"], "rb_bilans"),
      q("g9", "gaz", "Quelle formule donne la VO2 ?", ["VO2 = Qc × (CaO2 − CvO2)"], ["VO2 = FR × Vt", "VO2 = VCO2 × QR", "VO2 = Hb × 1,34"], "rb_scaillet"),
      q("g10", "gaz", "Quelle est la VO2 de repos d'un adulte ?", ["± 250 mL/min"], ["± 25 mL/min", "± 2500 mL/min", "± 50 mL/min"], "rb_crombin", "VCO2 ± 200 mL/min ; × 10 à l'effort maximal."),
      q("g11", "gaz", "Que vaut le quotient respiratoire de repos ?", ["0,8"], ["0,5", "1,5", "2"], "rb_crombin", "0,7 lipides, 1 glucides, jusqu'à 1,15 à l'effort."),
      q("g12", "gaz", "À quelle PaO2 correspond une SpO2 de 90 % (P90) ?", ["± 60 mmHg"], ["± 90 mmHg", "± 40 mmHg", "± 27 mmHg"], "rb_cr26v"),
      q("g13", "gaz", "Que se passe-t-il sous 90 % de saturation ?", ["La PaO2 chute rapidement (effet toboggan)"], ["La PaO2 reste stable", "La courbe devient horizontale", "La PaCO2 chute"], "rb_bk2"),
      q("g14", "gaz", "Que décrit l'effet Bohr ?", ["Le CO2 et l'acidose baissent l'affinité de l'Hb pour l'O2 et favorisent sa libération aux tissus"], ["L'Hb oxygénée libère son CO2", "Le CO prend la place de l'O2", "Le surfactant stabilise les alvéoles"], "rb_cr1704"),
      q("g15", "gaz", "Que décrit l'effet Haldane ?", ["Plus l'Hb est oxygénée, plus elle libère le CO2"], ["Le CO2 libère l'O2 aux tissus", "La courbe se déplace vers la droite à l'effort", "L'hélium diminue les turbulences"], "rb_cr1704", "D'où la hausse de PaCO2 d'un BPCO suroxygéné."),
      q("g16", "gaz", "Quelle est l'affinité du CO pour l'Hb par rapport à l'O2 ?", ["± 200 fois plus grande"], ["2 fois plus faible", "Identique", "20 fois plus faible"], "rb_bilans"),
      q("g17", "gaz", "Sous quelle forme le CO2 est-il surtout transporté ?", ["Bicarbonates (± 65 %)"], ["Dissous (± 90 %)", "Carbamino-hémoglobine (± 90 %)", "Lié à l'albumine"], "rb_duprez"),
      q("g18", "gaz", "Quelle est la formule de la ventilation alvéolaire ?", ["VA = FR × (Vt − Vd)"], ["VA = FR × Vt", "VA = Vt / FR", "VA = FR × (Vt + Vd)"], "rb_vol"),
      q("g19", "gaz", "Quel est l'espace mort anatomique normal ?", ["2 mL/kg de poids idéal (± 150 mL)"], ["10 mL/kg", "500 mL", "0,2 mL/kg"], "rb_scaillet"),
      q("g20", "gaz", "Quelle est la ventilation minute de repos ?", ["5 à 7 L/min (100 mL/kg de poids idéal)"], ["1 à 2 L/min", "20 à 30 L/min", "50 mL/min"], "rb_cr1911c"),
      q("g21", "gaz", "Vt 500, Vd 150, FR 12 : quelle VA ?", ["4,2 L/min"], ["6 L/min", "7,8 L/min", "1,8 L/min"], "rb_vol", "12 × (500 − 150) = 4200 mL."),
      q("g22", "gaz", "Pour augmenter la ventilation alvéolaire, qu'est-ce qui est le plus rentable ?", ["Augmenter le Vt"], ["Augmenter seulement la FR avec de petits volumes", "Augmenter l'espace mort", "Diminuer le Vt"], "rb_duprez", "La FR à petits volumes ventile surtout l'espace mort."),
      q("g23", "gaz", "Si la ventilation alvéolaire est divisée par 2, la PaCO2 :", ["double"], ["est divisée par 2", "ne change pas", "est multipliée par 4"], "rb_crombin"),
      q("g24", "gaz", "Comment calcule-t-on le poids idéal d'une femme de 160 cm ?", ["(160 − 100) − (160 − 150) / 2,5 = 56 kg"], ["160 − 100 = 60 kg", "(160 − 100) − (160 − 150) / 4 = 57,5 kg", "160 / 2,5 = 64 kg"], "rb_pnrea", "Diviseur 4 chez l'homme, 2,5 chez la femme."),
      q("g25", "gaz", "Quelle est la durée d'apnée maximale théorique à la CRF ?", ["± 6 minutes"], ["± 30 secondes", "± 20 minutes", "± 1 heure"], "rb_bilans", "Réserve ± 1500 mL / VO2 250 mL/min."),
      q("g26", "gaz", "Quel est le stimulus le plus fort de la ventilation ?", ["Le CO2 (via les H+ du LCR)"], ["La PaO2 seule", "La température", "La glycémie"], "rb_bk2"),
      q("g27", "gaz", "Où se trouvent les chémorécepteurs sensibles à la PaO2 ?", ["Glomus carotidiens et aortiques"], ["Face ventrale du bulbe", "Alvéoles", "Cortex moteur"], "rb_bk2"),
      q("g28", "gaz", "Que confirme un patient qui larmoie pendant une aspiration ?", ["Que la sonde est dans les voies respiratoires et pas dans l'œsophage"], ["Qu'il a mal au nez", "Qu'il est en hypoxie", "Que l'aspiration est inutile"], "rb_bk2"),
      q("g29", "gaz", "Quel récepteur donne la dyspnée de l'œdème pulmonaire ?", ["Les récepteurs juxta-capillaires J"], ["Les récepteurs de la carène", "Les glomus carotidiens", "Les récepteurs de la vessie"], "rb_duprez"),
      q("g30", "gaz", "Pourquoi le gaz de la machine augmente-t-il de volume dans le patient ?", ["Il est réchauffé et humidifié (P × V = n × R × T)"], ["Il est comprimé par la plèvre", "Il se transforme en CO2", "Il perd son azote"], "rb_crombin"),
      q("v1", "vq", "Quel est le rapport V/Q à l'apex chez le sujet debout ?", ["> 1 (effet espace mort)"], ["< 1 (effet shunt)", "Exactement 0", "Exactement 1"], "rb_vol"),
      q("v2", "vq", "Quel est le rapport V/Q aux bases ?", ["< 1 (effet shunt)"], ["> 1 (effet espace mort)", "Infini", "Toujours 2"], "rb_vol"),
      q("v3", "vq", "Où se situe le meilleur rapport V/Q ?", ["Vers K3 (3e côte)"], ["À l'apex", "Sous l'appendice xiphoïde", "Au niveau de K12"], "rb_cr1211"),
      q("v4", "vq", "Qu'est-ce qu'un effet shunt ?", ["Une zone perfusée mais pas ou mal ventilée"], ["Une zone ventilée mais pas perfusée", "Une zone ni ventilée ni perfusée", "Une hyperventilation"], "rb_vol"),
      q("v5", "vq", "Quelles situations créent un effet shunt ? (plusieurs réponses)", ["Atélectasie", "Pneumonie", "Bouchon muqueux"], ["Embolie pulmonaire", "Zone 1 de West"], "rb_patho"),
      q("v6", "vq", "Quelle situation est le modèle de l'effet espace mort ?", ["L'embolie pulmonaire"], ["L'atélectasie", "La pneumonie", "Le bouchon muqueux"], "rb_vol"),
      q("v7", "vq", "Que perçoit-on à l'auscultation d'une embolie pulmonaire ?", ["Une auscultation normale (le patient ventile)"], ["Des crépitants diffus", "Un silence total", "Un souffle tubaire"], "rb_recap"),
      q("v8", "vq", "Dans un effet shunt, vers quelle valeur tend la PAO2 de la zone ?", ["La PO2 veineuse (± 40 mmHg)"], ["La PiO2 (150 mmHg)", "0 mmHg", "760 mmHg"], "rb_crombin"),
      q("v9", "vq", "Dans un effet espace mort, vers quelle valeur tend la PAO2 de la zone ?", ["La PiO2 (± 150 mmHg)"], ["La PvO2 (40 mmHg)", "0 mmHg", "60 mmHg"], "rb_vol"),
      q("v10", "vq", "Pourquoi l'O2 corrige-t-il mal un vrai shunt ?", ["Le sang court-circuite les alvéoles ventilées"], ["L'O2 ne diffuse plus du tout", "Le shunt augmente la PaO2", "L'O2 bloque l'Hb"], "rb_crombin"),
      q("v11", "vq", "Qu'est-ce que l'espace mort physiologique ?", ["Espace mort anatomique + alvéolaire"], ["Uniquement les bronches", "Le volume résiduel", "La CRF"], "rb_crombin"),
      q("v12", "vq", "Qu'est-ce que le réflexe de Von Euler-Liljestrand ?", ["Une vasoconstriction locale des artérioles des zones à PAO2 basse"], ["Une vasodilatation des zones hypoventilées", "Une bronchoconstriction réflexe", "Une commande centrale de la FR"], "rb_vnigazo"),
      q("v13", "vq", "Quel paramètre déclenche la vasoconstriction hypoxique ?", ["La PO2 alvéolaire (PAO2)"], ["La PO2 du sang veineux mêlé seule", "La PaCO2 du LCR", "La glycémie"], "rb_vnigazo", "« C'est la PalvO2 qui est responsable de ce phénomène. »"),
      q("v14", "vq", "La vasoconstriction hypoxique dépend-elle d'une commande centrale ?", ["Non, elle est locale (persiste même sur un poumon excisé)"], ["Oui, du bulbe", "Oui, du nerf phrénique", "Oui, du cortex"], "rb_vnigazo"),
      q("v15", "vq", "Quelle conséquence a une vasoconstriction hypoxique globale et chronique ?", ["HTAP et surcharge du ventricule droit (cœur pulmonaire)"], ["Hypotension pulmonaire", "Baisse de la charge du VD", "Disparition de l'effet shunt"], "rb_scaillet"),
      q("v16", "vq", "Selon la trame des cours, quelle obstruction déclenche la meilleure redirection du sang ?", ["Une obstruction totale"], ["Une obstruction partielle", "Aucune obstruction", "Une obstruction de la trachée seulement"], "rb_trame"),
      q("v17", "vq", "Quand la zone 1 de West apparaît-elle ? (plusieurs réponses)", ["Hémorragie / hypotension", "Air trapping", "PEP trop forte sous ventilateur"], ["Effort léger chez le sujet sain", "Décubitus ventral"], "rb_crombin"),
      q("v18", "vq", "Où la perfusion est-elle la meilleure chez le sujet couché sur le dos ?", ["En postérieur"], ["En antérieur", "À l'apex", "Uniformément partout"], "rb_crombin"),
      q("v19", "vq", "À partir de quelle pression pulmonaire le plasma passe-t-il dans les alvéoles (OAP) selon le CR du 22/10/2026 ?", ["± 30 mmHg"], ["± 5 mmHg", "± 100 mmHg", "± 15 mmHg"], "rb_cr2210"),
      q("v20", "vq", "Pourquoi le décubitus ventral améliore-t-il l'oxygénation du patient ventilé ?", ["L'air va en postérieur où le poumon est mieux vascularisé"], ["Il augmente l'espace mort", "Il supprime la PEEP", "Il diminue la FiO2"], "rb_cr1211"),
      q("v21", "vq", "Mini-cas de M. Crombin : encombré à droite, couché sur le côté droit, SpO2 de 91 à 96 %. Que faire si elle chute à 87 % ?", ["Le remettre dans la position initiale"], ["Le laisser, c'est normal", "Augmenter la FR", "Le coucher sur le ventre sans contrôle"], "rb_crombin"),
      q("v22", "vq", "Où le sang est-il redirigé par la vasoconstriction hypoxique ?", ["Vers les zones mieux ventilées"], ["Vers les zones mal ventilées", "Vers la circulation bronchique", "Vers le cœur gauche directement"], "rb_vol"),
      q("h1", "hypox", "Qu'est-ce que l'hypoxémie ?", ["Une baisse de l'O2 dans le sang artériel"], ["Une baisse de l'O2 dans les cellules", "Une hausse du CO2", "Une baisse de l'Hb"], "rb_lise1"),
      q("h2", "hypox", "Qu'est-ce que l'hypoxie ?", ["Une baisse de l'O2 au niveau cellulaire"], ["Une PaO2 < 80 mmHg", "Une SpO2 < 94 %", "Une hausse des bicarbonates"], "rb_lise1"),
      q("h3", "hypox", "Quelles situations donnent une hypoxie sans hypoxémie ? (plusieurs réponses)", ["Anémie aiguë", "Hémorragie", "Intoxication au CO"], ["Pneumonie sans anémie", "Altitude"], "rb_lise1"),
      q("h4", "hypox", "Quelle est la PaO2 normale retenue dans les CR 2026-27 ?", ["80 à 100 mmHg"], ["40 à 60 mmHg", "35 à 45 mmHg", "150 à 200 mmHg"], "rb_cr2210"),
      q("h5", "hypox", "Sous quel seuil de PaO2 la perfusion des organes est-elle compromise ?", ["60 mmHg"], ["90 mmHg", "100 mmHg", "30 mmHg"], "rb_lise1"),
      q("h6", "hypox", "À partir de quelle PaO2 parle-t-on de retentissement tissulaire (hypoxie hypoxémique) ?", ["≤ 55 mmHg"], ["≤ 90 mmHg", "≤ 80 mmHg", "≤ 10 mmHg"], "rb_scaillet"),
      q("h7", "hypox", "Quels sont des mécanismes d'hypoxémie ? (plusieurs réponses)", ["Anomalies V/Q", "Hypoventilation alvéolaire", "Trouble de la surface alvéolo-capillaire"], ["Hyperventilation", "Polyglobulie"], "rb_scaillet"),
      q("h8", "hypox", "Quel est le principal mécanisme d'hypoxémie dans les troubles obstructifs ?", ["Les anomalies du rapport V/Q"], ["L'anémie", "La diffusion seule", "L'intoxication au CO"], "rb_scaillet"),
      q("h9", "hypox", "Quelles causes d'hypoventilation cite M. Crombin ? (plusieurs réponses)", ["Douleur après fracture de côte ou chirurgie", "Obésité"], ["Anxiété avec hyperventilation", "Fièvre"], "rb_crombin"),
      q("h10", "hypox", "Quels sont les 4 mécanismes d'hypoxie tissulaire ? (plusieurs réponses)", ["Hypoxémie profonde", "Défaillance cardio-circulatoire", "Anomalie du transport (anémie, CO)", "Incapacité cellulaire (cyanure)"], ["Hypercapnie chronique compensée"], "rb_scaillet"),
      q("h11", "hypox", "Pneumopathie, Hb 14 : PaO2 de 100 à 60 mmHg. Que devient le CaO2 selon le cours ?", ["De 19,2 à 17,2 mL/dL : hypoxémie sans hypoxie"], ["De 19,2 à 5 mL/dL : hypoxie sévère", "Il ne change pas du tout", "Il double"], "rb_scaillet"),
      q("h12", "hypox", "Quelles adaptations à l'hypoxémie aiguë cite le cours de réa ? (plusieurs réponses)", ["Hausse de la ventilation", "Hausse de la FC", "Vasoconstriction hypoxique pulmonaire"], ["Bradycardie", "Vasodilatation périphérique"], "rb_scaillet"),
      q("h13", "hypox", "Quelle est l'adaptation chronique à l'hypoxémie ?", ["La polyglobulie (EPO)"], ["L'anémie", "La baisse des bicarbonates", "La bradypnée"], "rb_fbpco"),
      q("h14", "hypox", "À partir de quelle Hb parle-t-on de polyglobulie chez l'homme ?", ["> 18 g/dL"], ["> 12 g/dL", "> 14 g/dL", "> 25 g/dL"], "rb_fbpco", "> 16 g/dL chez la femme."),
      q("h15", "hypox", "Quels signes évoquent une hypercapnie ? (plusieurs réponses)", ["Somnolence", "Sueurs", "Faciès rubicond"], ["Pâleur extrême avec bradypnée isolée", "Hypothermie"], "rb_duprez"),
      q("h16", "hypox", "Qu'est-ce que la carbonarcose ?", ["Une hypercapnie aiguë mal supportée avec chute du pH et troubles de la conscience"], ["Une hypercapnie chronique compensée", "Une intoxication au monoxyde de carbone", "Une alcalose respiratoire"], "rb_fiche"),
      q("h17", "hypox", "Quel paramètre fait la gravité d'une hypercapnie ?", ["Le pH"], ["La SpO2", "L'Hb", "La température"], "rb_scaillet", "Une PaCO2 élevée avec pH normal (BPCO compensé) est tolérée."),
      q("h18", "hypox", "Pourquoi trop d'O2 fait-il monter la PaCO2 d'un BPCO ? (plusieurs réponses)", ["Il lève la vasoconstriction hypoxique", "Effet Haldane"], ["Il endort le centre respiratoire (théorie validée)", "Il augmente la production de CO2 par les muscles"], "rb_bk2", "L'endormissement du centre respiratoire est présenté comme une théorie non valide."),
      q("h19", "hypox", "Un BPCO est à 70 % de SpO2. Que dit le cours ?", ["Il peut recevoir jusqu'à 100 % de FiO2, puis on baisse quand la SpO2 remonte"], ["On ne lui donne jamais d'O2", "On le laisse à 70 %", "On limite à 1 L/min quoi qu'il arrive"], "rb_lise1"),
      q("h20", "hypox", "Que provoque une hypocapnie ? (plusieurs réponses)", ["Une alcalose", "Une vasoconstriction cérébrale"], ["Une acidose", "Une hausse des bicarbonates immédiate"], "rb_pn1203"),
      q("h21", "hypox", "Quelle est la classification de l'hypoxémie selon M. Duprez ?", ["Légère 60-80, modérée 40-60, sévère ≤ 40 mmHg"], ["Légère 90-100, modérée 80-90, sévère < 80", "Légère 40-60, modérée 20-40, sévère < 20", "Pas de classification"], "rb_duprez"),
      q("i1", "ira", "Qu'est-ce que l'IRA de type 1 ?", ["Hypoxémique (PaCO2 normale ou basse)"], ["Hypercapnique", "Métabolique", "Mixte"], "rb_scaillet"),
      q("i2", "ira", "Qu'est-ce que l'IRA de type 2 ?", ["Hypercapnique par hypoventilation"], ["Hypoxémique pure", "Liée à une anémie", "Alcalose respiratoire"], "rb_scaillet"),
      q("i3", "ira", "Quelles causes d'IRA hypoxémique cite le cours ? (plusieurs réponses)", ["Pneumonie", "OAP", "Embolie pulmonaire"], ["Cypho-scoliose", "Intoxication aux opiacés"], "rb_patho"),
      q("i4", "ira", "Quelles causes d'IRA hypercapnique cite le cours ? (plusieurs réponses)", ["Asthme grave", "Cypho-scoliose", "Dystrophie musculaire"], ["Communication inter-auriculaire", "Pneumonie sans fatigue"], "rb_patho"),
      q("i5", "ira", "Quelles situations sont classées comme IRA mixte ? (plusieurs réponses)", ["SDRA", "Exacerbation de BPCO"], ["Embolie pulmonaire isolée", "Anémie"], "rb_patho"),
      q("i6", "ira", "Comment définit-on l'IRC ?", ["PaO2 < 60 mmHg à l'état stable et à l'air ambiant"], ["PaO2 < 90 mmHg sous O2", "PaCO2 > 45 mmHg pendant 1 jour", "SpO2 < 98 % au repos"], "rb_scaillet"),
      q("i7", "ira", "Quel est le mécanisme du SDRA ?", ["Œdème lésionnel par hausse de la perméabilité capillaire (inflammation)"], ["Hausse de pression dans l'oreillette gauche", "Obstruction bronchique", "Pneumothorax bilatéral"], "rb_scaillet"),
      q("i8", "ira", "Quels sont des critères du SDRA (cours 19/11/2026) ? (plusieurs réponses)", ["Contexte aigu", "Opacités bilatérales", "Hypoxémie non expliquée uniquement par le cœur"], ["Tiffeneau < 0,70", "Hypercapnie obligatoire"], "rb_cr1911"),
      q("i9", "ira", "Un P/F de 150 mmHg (avec PEP ≥ 5) correspond à :", ["Un SDRA modéré"], ["Un SDRA léger", "Un SDRA sévère", "Une valeur normale"], "rb_cr1911", "200-300 léger, 100-200 modéré, < 100 sévère."),
      q("i10", "ira", "Quel est le P/F normal ?", ["± 400 à 500 mmHg"], ["± 100 mmHg", "± 50 mmHg", "± 1000 mmHg"], "rb_cr1911"),
      q("i11", "ira", "Un P/F bas suffit-il pour dire SDRA ?", ["Non, il faut l'accumulation des critères"], ["Oui, toujours", "Oui si la FR > 20", "Oui si le patient est BPCO"], "rb_cr1911"),
      q("i12", "ira", "Que devient la compliance dans le SDRA ?", ["Elle s'effondre"], ["Elle augmente", "Elle est normale", "Elle double"], "rb_scaillet"),
      q("i13", "ira", "Quelle définition de l'IRC donne la fiche BPCO ?", ["PaO2 < 70 mmHg sur deux prélèvements à au moins 3 semaines d'intervalle"], ["PaO2 < 90 mmHg une fois", "PaCO2 > 60 mmHg une fois", "SpO2 < 96 % au repos"], "rb_fbpco"),
      q("s1", "synd", "Quel Tiffeneau définit l'obstruction ?", ["< 0,70"], ["> 0,80", "< 0,95", "> 1"], "rb_fbpco"),
      q("s2", "synd", "Dans un syndrome restrictif, le Tiffeneau est :", ["Normal (VEMS et CVF baissent ensemble)"], ["< 0,70", "Toujours < 0,40", "Impossible à calculer"], "rb_crombin"),
      q("s3", "synd", "Quel critère définit le syndrome restrictif ?", ["La baisse des volumes, surtout de la CPT"], ["La baisse du Tiffeneau", "La hausse de la CRF", "La hausse des débits"], "rb_patho"),
      q("s4", "synd", "« Bons débits, mauvais volumes » décrit :", ["Le syndrome restrictif"], ["Le syndrome obstructif", "L'asthme en crise", "L'emphysème"], "rb_efr"),
      q("s5", "synd", "Quelles pathologies donnent un syndrome obstructif ? (plusieurs réponses)", ["BPCO", "Asthme", "Mucoviscidose"], ["Scoliose", "SLA"], "rb_efr"),
      q("s6", "synd", "Quelles pathologies donnent un syndrome restrictif ? (plusieurs réponses)", ["Scoliose", "SLA", "Ascite importante"], ["Asthme", "Bronchiolite"], "rb_efr"),
      q("s7", "synd", "Quelles voies la BPCO touche-t-elle surtout selon M. Duprez ?", ["Les petites voies"], ["Les grandes voies", "La trachée", "Le larynx"], "rb_duprez", "L'asthme touche plutôt les grandes voies."),
      q("s8", "synd", "Pourquoi la chirurgie abdominale crée-t-elle une restriction ? (plusieurs réponses)", ["Les viscères refoulent le diaphragme", "L'anesthésie et les curares", "La douleur fait hypoventiler"], ["L'hyperinflation", "La baisse des résistances"], "rb_duprez"),
      q("s9", "synd", "Quelles cicatrices donnent le plus de complications respiratoires ?", ["Au-dessus de l'ombilic (laparotomie)"], ["Sous l'ombilic (cœlioscopie)", "Au membre inférieur", "Aucune différence"], "rb_duprez"),
      q("s10", "synd", "Que se passe-t-il pour l'obèse morbide couché ?", ["Pression pleurale positive aux bases : on verticalise"], ["Hyperventilation des bases", "Hausse de la compliance", "Rien de particulier"], "rb_cr1211"),
      q("s11", "synd", "Quelle complication résulte de l'hypoventilation post-opératoire ?", ["L'atélectasie"], ["L'emphysème", "L'asthme", "La polyglobulie"], "rb_cr1211"),
      q("s12", "synd", "Quelles sont les « pathologies de captation » selon M. Crombin ? (plusieurs réponses)", ["Asthme", "COVID", "Fibrose"], ["Scoliose", "Obésité"], "rb_crombin"),
      q("s13", "synd", "Quelle est la définition de la bronchite chronique ?", ["Toux et expectoration au moins 3 mois par an, 2 années consécutives"], ["Toux 1 semaine", "Dyspnée 6 mois", "Tiffeneau < 0,50"], "rb_duprez"),
      q("s14", "synd", "Dans l'obstruction légère, les techniques de désencombrement :", ["Gardent leur intérêt (volumes mobilisables corrects)"], ["Sont contre-indiquées", "Sont inutiles", "Doivent être remplacées par la VNI"], "rb_crombin"),
      q("s15", "synd", "Dans quel syndrome la CRF et le VR augmentent-ils ?", ["Obstructif (air trapping)"], ["Restrictif", "Aucun", "Les deux"], "rb_crombin"),
      q("d1", "dysp", "Qu'est-ce que la dyspnée ?", ["Une sensation subjective d'inadéquation entre commande ventilatoire et réponse mécanique"], ["Une FR > 20", "Une SpO2 < 90 %", "Une PaCO2 > 45 mmHg"], "rb_patho"),
      q("d2", "dysp", "Quel est le stimulus le plus fort de dyspnée ?", ["Le CO2 (hypercapnie)"], ["L'O2", "La douleur", "La chaleur"], "rb_patho"),
      q("d3", "dysp", "La dyspnée du BPCO est-elle corrélée à son VEMS ?", ["Non"], ["Oui, parfaitement", "Oui si le VEMS < 30 %", "Oui chez l'asthmatique seulement"], "rb_dysp"),
      q("d4", "dysp", "Quel mécanisme explique la dyspnée de l'obstructif ?", ["L'hyperinflation dynamique place les muscles inspiratoires en mauvaise position"], ["L'hyperventilation alvéolaire", "La baisse de l'espace mort", "La hausse de la compliance thoracique"], "rb_dysp"),
      q("d5", "dysp", "Qu'est-ce que l'orthopnée ?", ["Une dyspnée de décubitus soulagée en position assise"], ["Une dyspnée à l'effort seulement", "Une dyspnée nocturne en position assise", "Une dyspnée liée à l'anxiété"], "rb_trans"),
      q("d6", "dysp", "Quelles sont des causes cardio-vasculaires de dyspnée ? (plusieurs réponses)", ["Insuffisance ventriculaire gauche", "Embolie pulmonaire", "Troubles du rythme"], ["Pneumoconiose", "Scoliose"], "rb_trans"),
      q("d7", "dysp", "Quelles sont des causes métaboliques de dyspnée ? (plusieurs réponses)", ["Anémie", "Acidose métabolique"], ["Pleurésie", "Valvulopathie"], "rb_trans"),
      q("d8", "dysp", "Quel questionnaire utiliser si on suspecte un syndrome d'hyperventilation ?", ["Questionnaire de Nijmegen"], ["Score de Wang", "Échelle de Tinetti", "Index de Barthel"], "rb_trans"),
      q("d9", "dysp", "Quel signe distingue une détresse respiratoire d'une simple dyspnée ? (plusieurs réponses)", ["Difficulté à parler", "Troubles de la conscience", "Tangage thoraco-abdominal"], ["Sensation de gêne isolée à l'effort intense", "FR à 14 cpm"], "rb_trans"),
      q("d10", "dysp", "Selon les études citées, quelle position est spontanément préférée par les patients dyspnéiques ?", ["Le cocher de fiacre (penché en avant)"], ["Le décubitus dorsal strict", "Le Trendelenburg", "Le décubitus ventral"], "rb_dysp", "Le décubitus dorsal réduit l'hyperinflation mais pas la dyspnée."),
      q("d11", "dysp", "Pourquoi les vibrations manuelles diminuent-elles la dyspnée ?", ["Elles stimulent les fuseaux neuromusculaires des intercostaux"], ["Elles augmentent la PaCO2", "Elles ferment la glotte", "Elles augmentent l'air trapping"], "rb_bk2"),
      q("d12", "dysp", "Comment évolue la dyspnée du BPCO ?", ["D'abord à l'effort, puis au repos"], ["D'abord au repos, puis disparaît à l'effort", "Uniquement la nuit", "Elle ne varie jamais"], "rb_patho"),
      q("d13", "dysp", "Quel nerf stimule un ventilateur dirigé vers le visage ?", ["Le trijumeau (V2-V3)"], ["Le phrénique", "Le vague", "Le facial"], "rb_trans"),
      q("d14", "dysp", "Quels signes évoquent un syndrome d'hyperventilation ? (plusieurs réponses)", ["Soupirs et bâillements", "Respiration thoracique haute", "Vertiges et palpitations"], ["Bradypnée profonde", "Hippocratisme digital"], "rb_covid"),
      q("x1", "pieges", "Les lactates mesurent-ils l'hypoxémie ?", ["Non, ils reflètent l'hypoxie / l'hypoperfusion tissulaire"], ["Oui, c'est le meilleur marqueur d'hypoxémie", "Oui, ils remplacent la PaO2", "Ils mesurent la PaCO2"], "rb_recap", "Erreur présente dans un mini-cas : l'hypoxémie se lit sur la PaO2."),
      q("x2", "pieges", "Une atélectasie correspond à :", ["Un effet shunt"], ["Un effet espace mort", "Une hyperventilation", "Une hausse du V/Q"], "rb_vol"),
      q("x3", "pieges", "Chez le BPCO, que vise-t-on avec l'O2 ?", ["Une saturation (88 à 92 %), pas un débit"], ["Un débit fixe de 1 L/min", "Une SpO2 de 100 %", "Une PaCO2 de 20 mmHg"], "rb_lise1"),
      q("x4", "pieges", "Combien de questions comporte l'examen de physiologie de M. Crombin ?", ["23 (4 réponses courtes et 19 QCM)"], ["10 QCM", "50 QCM", "1 cas oral"], "rb_crombin"),
      q("x5", "pieges", "Pourquoi « un peu de mucus » suffit-il à faire exploser les résistances d'un BPCO ?", ["La résistance dépend du rayon à la puissance 4"], ["La résistance dépend de la longueur au carré", "Le mucus augmente la compliance", "Le mucus ferme la glotte"], "rb_lise1")
    ],
    patients: [
      { id: "rb_pp1", nom: "Illustration : emphysémateux « pink puffer » (thorax en tonneau, lèvres pincées)", origine: "invente", src: "rb_duprez", desc: "Patient mince, thorax distendu, expire lèvres pincées, penché en avant : hyperinflation, compliance augmentée, air trapping.", attrs: { tonneau: true, levres: true, dyspnee: true, flexion: true } },
      { id: "rb_pp2", nom: "Illustration : bronchiteux chronique « blue bloater » (cyanose, toux, œdèmes)", origine: "invente", src: "rb_duprez", desc: "Patient cyanosé qui tousse et crache, œdèmes des chevilles (cœur droit) : hypoxémie chronique, effet shunt, polyglobulie.", attrs: { cyanose: true, toux: true, oedeme: ["chevilleD", "chevilleG"], fatigue: true } },
      { id: "rb_pp3", nom: "Patient hypoventilé à gauche (cours du 12/11/2026)", origine: "cours", src: "rb_cr1211", desc: "À l'auscultation en ventilation spontanée : hypoventilation gauche. Raisonnement V/Q et position.", attrs: { dyspnee: true, o2: "lunettes" } }
    ],
    cas: [
      { id: "rb_c1", origine: "cours", src: ["rb_cr1211", "rb_crombin", "rb_cr0711"], patient: "rb_pp3", titre: "Hypoventilation gauche : raisonner avec la pression pleurale et le V/Q", fiche: "À l'auscultation d'un patient en ventilation spontanée, vous mettez en évidence une hypoventilation gauche. Que faites-vous et pourquoi ? Et s'il était intubé ?",
        etapes: [
          { type: "choix", titre: "Comprendre", consigne: "Coche les affirmations justes sur la physiologie.", src: "rb_cr1211", items: [
            { t: "La pression pleurale est moins négative aux bases (−2,5 cmH2O) qu'aux apex (−10 cmH2O).", ok: true },
            { t: "Les alvéoles des apex sont plus étirées que celles des bases.", ok: true },
            { t: "En ventilation spontanée, le poumon infra-latéral est le mieux ventilé.", ok: true },
            { t: "La vascularisation est meilleure aux apex.", ok: false, why: "Elle est meilleure aux bases (pesanteur)." },
            { t: "Il y a un effet shunt aux bases et un espace mort aux apex.", ok: true },
            { t: "Sous ventilation contrôlée, la pression pleurale reste négative.", ok: false, why: "Elle devient positive car on insuffle de l'air." }
          ] },
          { type: "choix", titre: "Que faire ?", consigne: "Coche la conduite du cours.", src: "rb_cr1211", items: [
            { t: "Installer le patient en décubitus latéral gauche (poumon gauche infra-latéral).", ok: true },
            { t: "Vérifier si la saturation varie après le changement de position.", ok: true },
            { t: "Demander son ressenti ; un ressenti négatif peut venir de l'anxiété ou de la mobilisation.", ok: true },
            { t: "Si les paramètres s'améliorent mais pas le ressenti, ne pas se baser uniquement sur les paramètres.", ok: true },
            { t: "S'il est intubé, mettre aussi le poumon gauche en infra-latéral.", ok: false, why: "Intubé : l'air va dans les zones de moindre résistance, on met le poumon gauche en supra-latéral." },
            { t: "Le DL droit (poumon gauche supra-latéral, aéré) peut aussi se défendre s'il est justifié, par exemple pour l'aération.", ok: true, why: "CR 07/11/2024 et 12/11/2026 : « il suffit de justifier correctement »." }
          ] },
          { type: "choix", titre: "Causes possibles", consigne: "Quelles causes d'hypoventilation unilatérale le cours évoque-t-il ?", src: "rb_lise1", items: [
            { t: "Atélectasie", ok: true }, { t: "Pneumothorax (on n'entend presque rien)", ok: true }, { t: "Bouchon muqueux ou encombrement proximal", ok: true },
            { t: "Embolie pulmonaire", ok: false, why: "L'embolie touche la perfusion : la ventilation et l'auscultation restent normales." }
          ] },
          { type: "lecture", titre: "Correction des profs", html: "<p>Le CR du 12/11/2026 conclut : mettre le patient en <b>DL gauche</b>, vérifier la saturation, demander son ressenti, et ne pas se fier uniquement aux paramètres. <b>Intubé</b> : l'air va dans les zones de moindre résistance, donc on met le poumon gauche en <b>supra-latéral</b>. Mini-cas de M. Crombin : patient encombré à droite installé sur le côté droit, SpO2 de 91 à 96 % ; si elle tombe à 87 %, on le remet dans la position initiale.</p>" }
        ] }
    ]
  };

  // ===================== FICHE 2 : BILAN CLINIQUE =====================
  const bilan = {
    id: "rb_bilan", cell: "respi", titre: "Bilan respiratoire : anamnèse et examen clinique", court: "Bilan clinique respi",
    statut: "CR MSP 2026-27 (auscultation 12/11, cas du 15/10, 22/10, 01/10), cours de bilan cardio-respiratoire (transversal), Examens-Bilans, Acronymes, trames des années précédentes, rapports de stage corrigés. L'oxygénothérapie, la VNI et les techniques de kiné respiratoire sont dans leurs fiches.",
    resume: [
      "Ordre de l'examen : <b>identifier le patient</b> (bracelet), <b>état de conscience</b> (Glasgow), <b>constat d'attitude</b>, <b>paramètres vitaux</b> (avec la FiO2), anamnèse si possible, puis inspection, toux et expectorations, palpation, percussion, <b>auscultation</b>, dyspnée (échelles), bilans fonctionnels, qualité de vie.",
      "Glasgow : Y4 + V5 + M6 = 3 à 15 ; <b>< 8 = coma</b>. Patient intubé : 10 ou 11 selon les supports (V noté « T »).",
      "Normes : FC 60 à 80 (100) bpm ; <b>FR 12 à 18 (20) cpm</b> ; TA 120/80 (max 140/90) ; <b>PAM = (PAS + 2 PAD) / 3</b>, sous 60 mmHg pas de verticalisation ; T° 36,5 à 37,5 °C ; <b>SpO2 94 à 98 %</b>, 88 à 92 % chez le BPCO. Toujours lier la SpO2 à la FiO2.",
      "Signes de lutte : tirage sus-sternal, intercostal, sous-costal ; signe de Campbell ; battement des ailes du nez ; muscles accessoires ; respiration paradoxale (tangage) ; signe de Hoover ; lèvres pincées ; cocher de fiacre.",
      "Signes de gravité : cyanose, marbrures, sueurs, troubles de la conscience (agitation = hypoxie, somnolence = hypercapnie), difficulté à parler, FR > 30 ou < 10, tachycardie ou bradycardie, hypotension.",
      "Auscultation : stéthoscope embouts vers l'avant, patient assis, bouche ouverte, faire tousser avant, <b>symétrique et comparative</b>, de haut en bas, avant et arrière. Trois questions : ventile-t-il ? est-il encombré ? où ?",
      "Bruits : <b>murmure vésiculaire</b> (normal) ; <b>crépitants</b> (discontinus, sécrétions ou alvéoles qui s'ouvrent) ; <b>sibilants</b> (continus, aigus, bronchospasme : pas de désencombrement, bronchodilatateur) ; <b>ronchi</b> (graves, encombrement proximal) ; frottement pleural ; souffle tubaire ; abolition.",
      "Expectorations : volume (kiné à partir de ± 30 mL/24 h ; bronchorrhée > 100 mL/24 h), couleur, aspect, odeur, moment. Hémoptysie = sang venant des poumons.",
      "Dyspnée : <b>Borg</b> ou EN en aigu (effort, séance), <b>mMRC</b> (0 à 4) ou <b>Sadoul</b> en chronique. Les correcteurs demandent une échelle numérique plutôt qu'une « EVA » sans réglette.",
      "Tests d'effort : <b>TM6</b> (couloir 25 à 35 m, sans encouragement libre, FC, SpO2 et Borg avant et après), lever de chaise 30 s ou 1 min, step test, TUG. Force respiratoire : PImax, PEmax, SNIP, peak cough flow (toux efficace > 160 L/min).",
      "Qualité de vie et score : CAT, VQ11, SGRQ ; index de <b>BODE</b> (BMI, VEMS, dyspnée mMRC, TM6)."
    ],
    pro: [
      { id: "anam", titre: "1. Anamnèse : la trame", src: ["rb_trans", "rb_acro", "rb_respi3", "rb_synthq", "rb_trame", "rb_cr1510", "rb_cr2210", "rb_bilans"], html:
        `<p>L'anamnèse respiratoire suit la trame habituelle, avec des questions spécifiques. En réanimation ou en urgence, on commence par l'<b>état de conscience</b> et les <b>paramètres vitaux</b> : l'anamnèse vient quand le patient est stable et capable de répondre (sinon dossier, équipe, famille).</p>
        ${T([
          ["Identité", "Nom, prénom, date de naissance (vérifier le bracelet), âge, sexe, taille, poids, BMI, poids idéal (pour la ventilation)."],
          ["Motif et diagnostic médical", "Prescription, date, nombre de séances, pourquoi le patient est là."],
          ["Histoire de la maladie", "Début (brutal ou progressif), évolution, exacerbations (nombre par an, dernière, hospitalisations), cause déclenchante, examens réalisés."],
          ["Antécédents", "Respiratoires (asthme, BPCO, tuberculose, pneumothorax, coqueluche…), cardiaques, chirurgicaux (abdominal, thoracique), neuro, ORL, reflux, apnée du sommeil. M. Duprez : les <b>antécédents avant la médication</b>, car la médication découle des antécédents."],
          ["Médication", "Bronchodilatateurs, corticoïdes (inhalés, oraux : peau, ostéoporose, myopathie), anticoagulants (risque d'hémorragie, d'hématomes), diurétiques, antihypertenseurs (dont IEC : toux sèche), O2 à domicile (débit, heures par jour, interface), CPAP ou VNI nocturne."],
          ["Examens complémentaires", "Radio, scanner, EFR, gazométrie, biologie, ECG, échographie (voir fiche examens)."],
          ["Hygiène de vie", "<b>Tabac</b> (actif, sevré depuis quand, paquets-années = index de Brinkman), alcool, autres substances, hydratation (fluidité des sécrétions), alimentation et poids (un BMI bas chez le BPCO est un facteur de mauvais pronostic), sommeil (nombre d'oreillers, dort assis = orthopnée), activité physique."],
          ["Exposition", "Profession (poussières, amiante, farine, peintures), animaux, environnement (humidité, pollution)."],
          ["Symptômes", "Dyspnée (quand, quel effort, depuis quand, échelle), toux (sèche ou grasse, moment), expectorations (quantité, couleur), douleur thoracique (type, inspiratoire), fièvre, fatigue, perte de poids, œdèmes, sifflements."],
          ["Social et environnement", "Logement (étages, escaliers, chambre en haut), aides, entourage, aides techniques, conduite."],
          ["Autonomie et objectifs", "Activités antérieures, AVJ, loisirs ; objectifs du patient (à reformuler de façon scientifique, sans citer ses paroles brutes). L'autonomie (capacité de décider) n'est pas l'indépendance (capacité de faire seul)."],
          ["Psycho-social", "Moral, anxiété, dépression, kinésiophobie, compréhension de la maladie, adhésion."]
        ], ["Rubrique", "Ce qu'on recherche"])}
        <p><b>Situation aiguë ou chronique</b> (fiche Acronymes) : en aigu, on cherche la cause, le début, la gravité, la tolérance ; en chronique, l'évolution, les exacerbations, le retentissement fonctionnel et la qualité de vie.</p>
        <p><b>Index de Brinkman</b> (paquets-années) = nombre de paquets par jour × nombre d'années de tabagisme (la fiche BPCO parle de cigarettes par jour, ce qui donne une autre unité : 20 cigarettes = 1 paquet). Exemple d'un rapport : 10 à 15 cigarettes par jour pendant 35 ans = 0,5 à 0,75 paquet × 35 ans, soit ± 17 à 26 paquets-années (le rapport avait compté 18 ans au lieu de 35).</p>
        <p><b>Réanimation</b> : avant d'entrer, regarder le dossier : dernière gazométrie, dernière radio, paramètres vitaux et leur tendance (dernière heure, 24 h), Glasgow, mode de ventilation, sédation, consignes de mobilisation. Acronymes du cours 2024-25 (M. Duprez, lettres reconstituées) : <b>MARC</b> en ventilation spontanée (Mobilisation, Auscultation, Radiographie, Collaboration), <b>MOVIES</b> en VNI et <b>MACROVIE</b> en ventilation invasive (détails dans les fiches de ventilation).</p>` },
      { id: "ca", titre: "2. Identifier, conscience et constat d'attitude", src: ["rb_pnrepsi", "rb_trame", "rb_cr1211", "rb_cr2210", "rb_bilans", "rb_lise1"], html:
        `<p><b>Première chose en entrant dans une chambre de réanimation</b> : demander le prénom, le nom et la date de naissance et vérifier le bracelet au poignet (identifier le patient). Ensuite : est-il conscient ? est-il ventilé ?</p>
        <p><b>Score de Glasgow</b> (GCS) : ouverture des yeux 1 à 4, réponse verbale 1 à 5, réponse motrice 1 à 6 ; total 3 à 15. <b>< 8 = coma</b> (critère d'intubation, protection des voies aériennes). Orientation spatio-temporelle : demander où il est et la date. ${W("Patient intubé : un support dit « 10/15 car pas de réponse verbale », un autre « 11, un point minimum pour la parole ». On note la réponse verbale « T » (tube) : demande la convention à ton prof.")}</p>
        <p><b>Constat d'attitude</b> : où est le patient (lit, fauteuil : au fauteuil il en est déjà capable, c'est bon signe), position (assis, demi-assis, DL, ventral), faciès (asthénique, anxieux, rubicond, cyanosé), dispositifs :</p>
        <ul><li>Interface d'O2 et débit (lunettes, masque simple, masque à réserve, Venturi, Optiflow), VNI, tube ou trachéotomie.</li>
        <li><b>Saturomètre</b>, scope (électrodes), <b>cathéter artériel</b> (prélèvements, TA continue), <b>voie centrale</b> (jugulaire interne ou sous-clavière : risque de pneumothorax à la pose), perfusions.</li>
        <li>Sondes : urinaire, gastrique ; <b>drains</b> (thoracique : bullage, liquide ; chirurgicaux), pansements, cicatrices.</li>
        <li>Cas du 12/11/2026 (patiente BPCO 63 ans en soins intensifs) : alitée, masque à O2, oxymètre de pouls, sonde urinaire, voie centrale, cathéter artériel.</li>
        <li>Cas du 22/10/2026 (patiente de 82 ans en OAP) : au lit, chaise roulante, lunettes à 2 L/min, sonde urinaire, cathéter artériel, voie centrale.</li></ul>` },
      { id: "vitaux", titre: "3. Paramètres vitaux et monitoring", src: ["rb_trans", "rb_bilans", "rb_cr1510", "rb_pnrepsi", "rb_lise1", "rb_trame", "rb_mesnotes", "rb_cr26v"], html:
        `${T([
          ["FC", "60 à 80 bpm (jusqu'à 100) ; tachycardie > 100, bradycardie < 60. Regarder aussi le rythme (scope). L'hypoxémie fait monter la FC ; une baisse de FC traduit une amélioration."],
          ["FR", "12 à 18 cpm (jusqu'à 20) ; amplitude et rythme. Tachypnée > 20, signe de gravité > 30 ; bradypnée < 10 (épuisement, sédation, hypercapnie)."],
          ["TA", "120/80 mmHg, hypertension au-delà de 140/90."],
          ["PAM", "(PAS + 2 × PAD) / 3 ; organe perfusé au-dessus de ± 60 à 65 mmHg ; pas de verticalisation si la PAM est trop basse (le seuil donné varie selon les cours : 60, 65, parfois 80 mmHg)."],
          ["Température", "36,5 à 37,5 °C ; fièvre > 38 °C (infection). Valeur étrange : vérifier où est le capteur."],
          ["SpO2", "94 à 98 % (96 à 98 % dans certains supports) ; <b>88 à 92 %</b> chez le BPCO. À interpréter avec la FiO2 : « un patient bien saturé sous FiO2 100 % n'est pas en bon état »."],
          ["Glycémie, diurèse", "Selon le contexte (réa, diabète, diurétiques)."]
        ], ["Paramètre", "Normes et interprétation"])}
        <p><b>Prise de TA</b> (cours transversal) : patient assis au repos, bras à hauteur du cœur, brassard adapté à 2 à 3 cm au-dessus du pli du coude, stéthoscope sur l'artère humérale, gonfler au-dessus de la disparition du pouls puis dégonfler lentement : premier bruit de Korotkoff = PAS, disparition = PAD. En réanimation la TA est souvent continue par cathéter artériel : « faire le zéro » à hauteur de l'oreillette droite si on change la hauteur du lit ; un poignet plié fausse la courbe.</p>
        <p><b>Saturomètre (oxymètre de pouls)</b> : mesure la SpO2 par absorption de deux longueurs d'onde (rouge et infrarouge) par l'Hb oxygénée et réduite. Pose : de préférence sur le majeur ou l'index de la main droite (selon les supports), ongle propre (pas de vernis foncé), main chaude. Il faut une bonne courbe pléthysmographique. « Attention à la fiabilité du saturomètre » : comparer la FC affichée et le pouls pris à la main. Limites : vasoconstriction, froid, hypotension, mouvements, vernis, lumière ambiante, carboxyhémoglobine (CO : SpO2 faussement normale), méthémoglobine ; décalage par rapport à la SaO2 de ± 2 à 3 % ; temps de réponse : une désaturation apparaît avec retard, la resaturation est plus rapide (voir fiche examens pour les chiffres).</p>
        <p><b>Fréquence respiratoire</b> : se compte sur une minute en regardant le thorax ou l'abdomen, sans prévenir le patient (sinon il la modifie). Types : <b>Kussmaul</b> (ample et profonde, acidose métabolique), <b>Cheyne-Stokes</b> (cycles croissants puis décroissants avec apnées : insuffisance cardiaque gauche, AVC, tronc cérébral, altitude), respiration de Biot (irrégulière, complément hors cours), apnées. M. Duprez : « savoir l'expliquer ».</p>
        <p><b>Tendances</b> : en réa, regarder l'évolution des paramètres sur la dernière heure et les dernières 24 heures plutôt qu'une valeur isolée. Exemple du cas du 22/10/2026 : SpO2 88 %, FC 115, FR 24, TA 136/82 sous 2 L/min.</p>` },
      { id: "insp", titre: "4. Inspection : morphologie, peau, cyanose, hippocratisme", src: ["rb_trans", "rb_bilans", "rb_duprez", "rb_patho", "rb_pnrepsi", "rb_respi3", "rb_fbpco"], html:
        `<p><b>Morphotype thoracique</b> :</p>
        <ul><li><b>Thorax en tonneau</b> (distendu, diamètre antéro-postérieur augmenté, côtes horizontales) : emphysème, hyperinflation.</li>
        <li><b>Pectus carinatum</b> (thorax en carène, sternum en avant) et <b>pectus excavatum</b> (thorax en entonnoir) : restriction possible.</li>
        <li><b>Cyphose, scoliose, cypho-scoliose</b> : syndrome restrictif ; hypercyphose et enroulement des épaules fréquents chez le BPCO.</li>
        <li>Asymétrie : pneumothorax, épanchement, atélectasie, chirurgie (thoracotomie, pneumectomie), volet costal.</li></ul>
        <p><b>Type de respiration</b> : abdominale (diaphragmatique), thoracique haute (accessoires, anxiété, hyperventilation), mixte ; nasale ou buccale ; amplitude, symétrie, rapport Ti/Te (1/2 au repos, 1/3 chez l'obstructif, expiration prolongée).</p>
        <p><b>Morphotypes historiques de la BPCO</b> : <b>pink puffer</b> (emphysémateux maigre, thorax en tonneau, essoufflé, lèvres pincées, peu de cyanose) et <b>blue bloater</b> (bronchiteux, plus corpulent, cyanosé, tousse et crache, œdèmes par insuffisance cardiaque droite).</p>
        <p><b>Cyanose</b> : coloration bleutée de la peau et des muqueuses, qui apparaît quand l'Hb réduite dépasse ± 5 g/dL (seuil : complément hors cours). Elle dépend donc du taux d'Hb : un anémique peut être très hypoxémique sans cyanose, un polyglobulique cyanose plus vite. <b>Centrale</b> (hypoxémie : langue, face interne des lèvres, muqueuses) ou <b>périphérique</b> (vasoconstriction, froid, bas débit : ongles, extrémités, langue rose). On regarde sous la langue et la face interne des lèvres.</p>
        <p><b>Hippocratisme digital</b> : bombement de l'ongle en verre de montre et élargissement de la dernière phalange en baguette de tambour ; signe d'hypoxie chronique (bronchectasies, mucoviscidose, cancer, fibrose, cardiopathie cyanogène). Test : les deux ongles des index face à face, la petite fenêtre en losange disparaît (signe de Schamroth, complément hors cours). Les cours le disent « fréquent chez les insuffisants respiratoires ou cardiaques ».</p>
        <p><b>Autres signes cutanés et généraux</b> :</p>
        <ul><li><b>Marbrures</b> (genoux) : signe de choc, mauvaise perfusion ; test de recoloration par vitropression (appuyer : la couleur revient normalement en moins de 3 à 5 s).</li>
        <li><b>Faciès rubicond</b>, sueurs, larmoiement, injection conjonctivale : hypercapnie.</li>
        <li><b>Turgescence jugulaire</b>, <b>œdèmes</b> des membres inférieurs (signe du godet), hépatomégalie : insuffisance cardiaque droite (cœur pulmonaire chronique).</li>
        <li>Signes de corticothérapie : peau fine, hématomes, peau luisante, amyotrophie.</li>
        <li>Ictère (jaune, d'abord dans le blanc de l'œil), dermite ocre (insuffisance veineuse), fistule de dialyse (on sent un thrill).</li>
        <li>Callosités ou rougeurs aux coudes (cocher de fiacre prolongé) ; amaigrissement, amyotrophie (BPCO, cachexie).</li>
        <li>Escarres (patients alités, réanimation).</li></ul>` },
      { id: "lutte", titre: "5. Signes de lutte et signes de détresse", src: ["rb_trans", "rb_bilans", "rb_pnrepsi", "rb_cr0110", "rb_respi3", "rb_duprez", "rb_patho"], html:
        `<p>Les <b>signes de lutte</b> traduisent une augmentation du travail respiratoire : le patient recrute des muscles accessoires (fibres rapides, glycolytiques) pour augmenter le débit inspiratoire et raccourcir le Ti, ce qui allonge le Te (Ti/Te → 1/3) et permet de vider le poumon. Il s'épuise vite.</p>
        ${T([
          ["Tirage sus-sternal / sus-claviculaire", "Dépression du creux sus-sternal et des creux sus-claviculaires à l'inspiration (forte dépression inspiratoire, obstruction)."],
          ["Tirage intercostal", "Les espaces intercostaux se creusent à l'inspiration."],
          ["Tirage sous-costal / xiphoïdien", "Dépression sous le rebord costal ou l'appendice xiphoïde."],
          ["Signe de Campbell", "Descente du cartilage thyroïde (larynx) à l'inspiration : le diaphragme aplati tire la trachée."],
          ["Battement des ailes du nez", "Surtout chez l'enfant ; signe de lutte."],
          ["Muscles accessoires", "SCOM, scalènes, trapèzes, petit pectoral visibles et palpables à l'inspiration ; abdominaux à l'expiration (expiration active)."],
          ["Signe de Hoover", "Rétraction inspiratoire de la partie inférieure du thorax (diamètre transversal qui diminue) : diaphragme aplati par la distension."],
          ["Respiration paradoxale", "Thorax et abdomen en opposition (<b>tangage thoraco-abdominal</b>, ventre qui rentre à l'inspiration) : épuisement ou paralysie du diaphragme ; volet costal (segment du thorax qui rentre à l'inspiration)."],
          ["Lèvres pincées", "Expiration à travers les lèvres serrées (freinage) chez l'obstructif."],
          ["Position du cocher de fiacre", "Assis penché en avant, avant-bras sur les cuisses : fixe la ceinture scapulaire pour les accessoires."],
          ["Geignement expiratoire", "Expiration contre glotte fermée (enfant surtout)."]
        ], ["Signe", "Description"])}
        <p><b>Signes de détresse respiratoire</b> (signes de gravité) : polypnée > 30 cpm ou bradypnée, difficulté à parler (phrases hachées), signes de lutte, respiration paradoxale, cyanose, sueurs, marbrures, troubles de la conscience (<b>agitation, confusion = hypoxie</b> ; <b>somnolence = hypercapnie</b> (astérixis : complément hors cours) ; coma), tachycardie puis bradycardie, hypertension puis hypotension, signes d'insuffisance cardiaque droite. Une bradypnée chez un patient qui luttait est un signe d'épuisement imminent, pas une amélioration.</p>
        <p>Exemple du cours du 01/10/2026 (patient BPCO GOLD 3) : enroulement des épaules, essoufflement, tirage sus-sternal, intercostal et sous-sternal, position du cocher de fiacre.</p>` },
      { id: "toux", titre: "6. Toux et expectorations", src: ["rb_trans", "rb_bilans", "rb_respi3", "rb_patho", "rb_mesnotes", "rb_crombin", "rb_rdysp"], html:
        `<p><b>Toux</b> : réflexe de défense (ou volontaire) qui expulse les sécrétions et corps étrangers des grosses voies. Trois phases : <b>inspiration</b> profonde (pré-remplissage), <b>compression</b> (fermeture de la glotte et contraction des expirateurs, hausse de pression), <b>expulsion</b> (ouverture brutale de la glotte, débit très élevé). Une toux efficace nécessite un bon volume inspiré, une glotte qui ferme et des abdominaux efficaces.</p>
        ${T([
          ["Sèche ou productive (grasse)", "Grasse : sécrétions, intérêt du désencombrement ; sèche : irritative (IEC, reflux, asthme, fibrose, pleurésie, corps étranger, tumeur)."],
          ["Efficace ou non", "Le patient remonte-t-il ses sécrétions ? (cas du 12/11/2026 : « n'arrive pas à tout remonter »). Mesure : peak cough flow."],
          ["Horaire", "Matinale (bronchite chronique, bronchectasies : accumulation nocturne), nocturne (asthme, insuffisance cardiaque, reflux), à l'effort, au changement de position, aux repas (fausse route)."],
          ["Durée", "Aiguë ou chronique (> 8 semaines selon les références courantes, complément hors cours)."],
          ["Déclencheurs", "Effort, froid, rire, poussières, décubitus."],
          ["Toux douloureuse", "Après chirurgie thoracique ou abdominale : soutenir la cicatrice."]
        ], ["Caractère", "Signification"])}
        <p><b>Expectorations</b> : on les fait cracher dans un pot ou un mouchoir et on décrit :</p>
        <ul><li><b>Volume</b> (sur 24 h) : la kiné de désencombrement se justifie à partir de ± 30 mL/24 h ; <b>bronchorrhée</b> > 100 mL/24 h (bronchectasies, mucoviscidose). Faibles expectorations < 30 mL/24 h dans le rapport de stage BPCO.</li>
        <li><b>Aspect</b> : séreuse (claire, liquide : OAP, mousseuse rosée), muqueuse (blanche, collante, visqueuse : bronchite chronique), muco-purulente, purulente (jaune ou verte : infection), fétide (odeur : anaérobies, abcès).</li>
        <li><b>Couleur</b> : blanche ou translucide (normale ou mucus), jaune ou verte (infection, surinfection), rouille (pneumonie à pneumocoque), rosée et mousseuse (OAP), rouge (hémoptysie), noire (fumeur, mineur, fumée d'incendie).</li>
        <li><b>Viscosité</b> (collante, fluide) : liée à l'hydratation.</li>
        <li><b>Sang</b> : <b>hémoptysie</b> = sang rouge vif aéré venant des voies respiratoires, émis en toussant ; massive au-delà de ± 100 mL ; contre-indication au désencombrement actif tant que l'origine n'est pas connue. Le distinguer d'un saignement ORL ou d'une hématémèse (vomissement, sang noir, débris alimentaires).</li></ul>
        <p>Exemples des cas : expectoration verte, visqueuse, productive (BPCO 63 ans, CR 12/11/2026) ; faibles expectorations translucides voire jaunâtres, collantes, surtout le matin (rapport BPCO).</p>` },
      { id: "palp", titre: "7. Palpation, ampliation et percussion", src: ["rb_trans", "rb_bilans", "rb_respi3", "rb_rdysp", "rb_rinsuf", "rb_duprez"], html:
        `<p><b>Palpation</b> :</p>
        <ul><li><b>Expansion thoracique</b> : mains posées à plat de part et d'autre du thorax (pouces vers la colonne ou le sternum) pour sentir la symétrie de l'expansion, en haut, au milieu et aux bases.</li>
        <li><b>Vibrations vocales</b> (le patient dit « 33 ») : augmentées dans une condensation (pneumonie), diminuées ou abolies dans un épanchement ou un pneumothorax.</li>
        <li><b>Frémissement</b> de sécrétions (encombrement proximal), palpation des muscles accessoires (contractures des petits pectoraux, diaphragme douloureux dans le rapport BPCO).</li>
        <li><b>Emphysème sous-cutané</b> : crépitation « neigeuse » sous les doigts (air sous la peau : pneumothorax, drain, trachéotomie, fracture de côte).</li>
        <li>Douleur pariétale, points douloureux costaux (fracture), cicatrices, œdèmes (godet), pouls, temps de recoloration capillaire (< 3 s).</li></ul>
        <p><b>Ampliation thoracique (périmétrie / cirtométrie)</b> : mètre ruban au niveau <b>axillaire</b>, <b>mamelonnaire</b> et <b>xiphoïdien</b> ; on mesure en inspiration maximale et en expiration maximale, la différence donne l'ampliation. Normes citées : ± 5 à 10 cm (homme ± 10, femme 5 à 10) ; « norme moyenne du sujet sain = 7 cm » dans un rapport corrigé. Exemples : rapport BPCO 92 − 88 = 4 cm ; rapport insuffisance respiratoire 124 − 120 = 4 cm. Pas de mesure forcée juste après une chirurgie thoracique (douleur, cicatrice). Indice de Brugsch (complément) = ampliation rapportée au périmètre.</p>
        <p><b>Bilan articulaire et musculaire du thorax</b> (rapports) : inclinaison latérale (majeur-sol), extension thoracique (distance sternum-mur), doigts-sol, extensibilité des pectoraux et trapèzes, testing des membres, endurance du tronc (Sorensen, Shirado).</p>
        <p><b>Percussion</b> (le doigt d'une main à plat sur l'espace intercostal, frappé par le majeur de l'autre main), comparative :</p>
        ${T([
          ["Sonorité normale (claire)", "Poumon aéré."],
          ["Matité", "Liquide ou tissu dense : épanchement pleural (matité déclive), condensation, atélectasie ; normale sur le foie et le cœur."],
          ["Hypersonorité / tympanisme", "Air en excès : pneumothorax (« ça sonne creux »), emphysème."]
        ], ["Son", "Signification"])}` },
      { id: "ausc", titre: "8. Auscultation : technique et repères", src: ["rb_cr1211", "rb_auscu", "rb_duprez", "rb_trans", "rb_bilans", "rb_respi3", "rb_cr0110", "rb_mesnotes"], html:
        `<p><b>Le stéthoscope</b> : embouts dirigés <b>vers l'avant</b> (dans l'axe du conduit auditif), <b>membrane</b> pour les sons aigus (poumons), cloche pour les sons graves (cœur) ; posé à <b>même la peau</b> (pas sur les vêtements : frottements), réchauffé ; éviter de toucher le tuyau. Désinfecter avant et après.</p>
        <p><b>Installation</b> : patient <b>assis</b> si possible (bord de lit, mains sur les cuisses), torse dégagé ; lui demander de respirer <b>bouche ouverte</b>, un peu plus profondément que d'habitude, sans bruit ; le faire <b>tousser avant</b> (pour libérer les sécrétions proximales qui masquent tout). Patient couché : ausculter l'avant, puis le tourner en DL pour la face postérieure.</p>
        <p><b>Méthode</b> : <b>symétrique et comparative</b> (un point à droite, le même à gauche), de <b>haut en bas</b>, face antérieure, latérale (axillaire) et postérieure, au moins un cycle complet (inspiration et expiration) par point. On décrit : présence et intensité du murmure, symétrie, bruits ajoutés (type, temps inspiratoire ou expiratoire, localisation), modification après la toux.</p>
        <p><b>Repères</b> :</p>
        <ul><li><b>Limites</b> : en antérieur, ne pas descendre sous l'appendice <b>xiphoïde</b> (à droite on écoute le foie) ; en postérieur, le poumon descend plus bas (± 10e vertèbre thoracique selon la respiration ; poumons jusqu'au 7e EIC en latéral). Apex au-dessus des clavicules.</li>
        <li><b>Carène</b> : en regard de l'<b>angle de Louis</b> (manubrio-sternal) en avant, de D4-D5 en arrière ; « 2 à 3 travers de doigt sous la fourchette sternale » ou « 3 TDD » selon les supports (± 5 cm), « 4 TDD (± 7 cm) » ailleurs. ${W("Les supports ne donnent pas tous le même nombre de travers de doigt : retiens l'angle de Louis comme repère.")}</li>
        <li><b>Lobes</b> : lobes supérieurs en sus- et sous-claviculaire (avant) et dans la partie haute du dos ; <b>lobe moyen</b> (droite) en avant sous le mamelon (sous-mamelonnaire) et en axillaire ; lobes inférieurs surtout en <b>postérieur</b> et aux bases (dorso-basal). La scissure oblique part de D3 en arrière vers la 6e côte en avant : de dos, on écoute surtout les lobes inférieurs.</li>
        <li><b>Timbre</b> : le murmure est plus « sombre » (grave) aux bases et plus « clair » vers le haut (CR 12/11/2026), plus fort près des grosses bronches.</li></ul>
        <p><b>Trois questions à se poser</b> (CR 12/11/2026) : le patient <b>ventile-t-il</b> (oui / non, hypoventilation) ? Est-il <b>encombré</b> (oui / non) ? <b>Où</b> (latéralisé, proximal ou distal) ? On réausculte après chaque technique pour juger l'effet. « L'auscultation guide le traitement, elle ne pose pas le diagnostic médical » : elle est thérapeutique, pas diagnostique.</p>` },
      { id: "bruits", titre: "9. Bruits respiratoires normaux et anormaux", src: ["rb_cr1211", "rb_auscu", "rb_duprez", "rb_trans", "rb_bilans", "rb_patho", "rb_recap", "rb_cr2210"], html:
        `${T([
          ["<b>Murmure vésiculaire</b>", "Normal : son doux, de basse fréquence, entendu pendant toute l'inspiration et le premier tiers de l'expiration, sur tout le parenchyme.", "Diminué : hypoventilation, obésité, emphysème, épanchement. Aboli : pneumothorax, gros épanchement, atélectasie complète, bouchon."],
          ["<b>Bruit trachéal / bronchique</b>", "Normal sur la trachée et les grosses bronches (fort, aigu, inspiration et expiration).", "Entendu en périphérie = transmission par un parenchyme condensé (souffle tubaire)."],
          ["<b>Crépitants</b>", "Bruits <b>discontinus</b>, brefs, « comme des cheveux frottés près de l'oreille » ; fins (haute fréquence, distaux, fin d'inspiration : alvéoles qui s'ouvrent, OAP, fibrose, pneumonie) ou gros (basse fréquence, proximaux : sécrétions, bulles).", "Sécrétions : kiné de désencombrement possible. Crépitants d'OAP : pas de sécrétions à drainer (traitement médical, CPAP)."],
          ["<b>Sibilants</b>", "Bruits <b>continus</b>, aigus, musicaux, surtout expiratoires ; rétrécissement des bronches.", "Bronchospasme (asthme, BPCO) : <b>bronchodilatateur</b> d'abord, pas de désencombrement en force ; le wheezing est un sifflement audible sans stéthoscope."],
          ["<b>Ronchi (ronflants)</b>", "Bruits continus graves, de basse fréquence, qui se modifient après la toux.", "Encombrement des <b>grosses</b> voies (proximal) : désencombrement, toux."],
          ["<b>Frottement pleural</b>", "Bruit de cuir neuf, rugueux, inspiratoire et expiratoire, ne change pas à la toux.", "Pleurésie (inflammation des feuillets)."],
          ["<b>Souffle tubaire</b>", "Bruit bronchique intense en périphérie.", "Condensation (pneumonie) avec bronches perméables."],
          ["<b>Stridor</b>", "Bruit inspiratoire aigu, fort, souvent audible à distance ; rapport I/E inversé.", "Obstruction des voies aériennes supérieures (laryngite, œdème, corps étranger) : urgence."],
          ["<b>Bronchophonie</b>", "La voix (« 33 ») est entendue nettement au stéthoscope.", "Condensation."]
        ], ["Bruit", "Caractéristiques", "Signification / conduite"])}
        <p><b>Silence auscultatoire</b> (diminution ou abolition) : atélectasie, pneumothorax (« on n'entend presque rien »), épanchement, bouchon muqueux, obésité, asthme très grave (« poumon silencieux », pas d'air qui passe : urgence). Une pneumonie non sécrétante donne surtout une hypoventilation localisée ; l'<b>embolie pulmonaire</b> donne une auscultation normale (problème de perfusion).</p>
        <p><b>Exemples des cas de cours</b> : hypoventilation gauche et encombrement droit (82 ans, OAP, CR 22/10/2026) ; hypoventilation par atélectasie probable due à l'obésité + encombrement (BPCO 63 ans, CR 12/11/2026) ; « RAS, murmures vésiculaires partout, a pris son Innovair avant la séance » (rapport BPCO : penser au bronchodilatateur qui modifie l'auscultation).</p>` },
      { id: "dyspech", titre: "10. Échelles de dyspnée et de perception de l'effort", src: ["rb_trans", "rb_fbpco", "rb_respi3", "rb_rdysp", "rb_rinsuf", "rb_bilans", "rb_dysp", "rb_cr0110"], html:
        `<p>La dyspnée est subjective : on la mesure par des échelles. On distingue l'évaluation <b>instantanée</b> (aiguë, à l'effort, pendant la séance) et le <b>retentissement chronique</b> sur les activités.</p>
        ${T([
          ["<b>EVA / EN</b>", "Aigu", "Ligne de 10 cm (EVA) ou note de 0 à 10 (échelle numérique, EN / ENS). Les correcteurs : « ne pas écrire EVA si on n'a pas de réglette, mettre échelle numérique »."],
          ["<b>Borg (CR10)</b>", "Aigu, effort", "0 (rien du tout) à 10 (maximal), avec des descripteurs verbaux ; utilisé avant, pendant et après un test d'effort (TM6) et pour doser l'entraînement (cible ± 4 à 6 « assez fort à fort » selon les supports de réentraînement). Il existe aussi l'échelle de Borg de perception de l'effort (RPE) de 6 à 20."],
          ["<b>mMRC</b> (modified Medical Research Council)", "Chronique", "5 stades de 0 à 4 : 0 = dyspnée seulement à l'effort intense ; 1 = en marchant vite ou en côte légère ; 2 = marche plus lentement que les gens de son âge ou doit s'arrêter à son propre pas ; 3 = s'arrête après ± 100 m ou quelques minutes à plat ; 4 = trop essoufflé pour quitter la maison ou en s'habillant. Utilisée dans GOLD et dans l'index BODE."],
          ["<b>Sadoul</b>", "Chronique", "Stades de dyspnée selon l'effort (de l'effort important jusqu'au repos) ; stade 2 dans le rapport BPCO ; « stade 5 = dyspnée au moindre effort, dès qu'il décolle le dos du lit » dans le rapport insuffisance respiratoire. Le nombre de stades diffère selon les supports."],
          ["Nombre d'oreillers / orthopnée", "Chronique", "Dyspnée de décubitus (insuffisance cardiaque, OAP) : le patient dort assis ou avec plusieurs oreillers."],
          ["Dyspnée en parlant", "Aigu", "Nombre de mots ou de phrases entre deux inspirations (« reprend son souffle en parlant longtemps »)."]
        ], ["Échelle", "Usage", "Contenu"])}
        ${W("La fiche BPCO écrit « SADOUL ou mMRC en 5 stades » : ce sont deux échelles différentes ; le BODE utilise la mMRC. Le cours transversal parle de Sadoul en 6 stades. Vérifie avec ton prof.")}
        <p><b>Autres questionnaires</b> : LCADL (dyspnée dans les AVJ), questionnaire de Nijmegen (hyperventilation), voir aussi la qualité de vie.</p>` },
      { id: "tests", titre: "11. Tests fonctionnels et tests de force respiratoire", src: ["rb_trans", "rb_bilans", "rb_respi3", "rb_rdysp", "rb_rinsuf", "rb_covid", "rb_fbpco", "rb_cr0110"], html:
        `<p><b>Test de marche de 6 minutes (TM6, 6MWT)</b> : distance maximale parcourue en marchant, sans courir, pendant 6 minutes.</p>
        <ul><li>Couloir plat de <b>25 à 35 m</b> (30 m), plots aux extrémités ; 2 à 3 tests d'habituation conseillés (effet d'apprentissage).</li>
        <li>Patient au repos 10 min avant ; mesurer <b>FC, SpO2, Borg (dyspnée et fatigue des jambes), TA</b> avant, à la fin et après récupération (± 2 min).</li>
        <li>Consignes standardisées ; on annonce le temps restant à chaque minute avec des phrases fixes, sans encouragement libre ; le patient peut s'arrêter et repartir (le chrono continue).</li>
        <li>S'il a de l'O2 à domicile, le faire avec son O2 (on peut augmenter le débit pour le test) et le noter.</li>
        <li><b>Arrêt</b> : douleur thoracique, dyspnée intolérable, crampes, vertige, pâleur, désaturation importante (seuil ± 75 à 80 % selon les supports).</li>
        <li>Résultat : distance (m), comparée à la norme prédite (selon âge, sexe, taille, poids) ; ± 600 m chez le sujet sain ; norme de 482 m pour une femme dans un rapport ; < 350 m = pronostic défavorable dans la BPCO et l'insuffisance cardiaque. Rapport BPCO : 623 m (FC 88 → 134, SpO2 96 → 95 %, dyspnée 6 → 8/10).</li>
        <li>Ne pas le faire si le patient désature déjà au moindre effort (rapport insuffisance respiratoire : SpO2 79 % après un TUG, 2 min 30 pour resaturer à 91 % : « pas de 6MWT »).</li></ul>
        ${T([
          ["Lever de chaise 30 s (30-s STS)", "Nombre de levers complets bras croisés sur une chaise de ± 43 cm ; norme ± 13 à 14 (Senior Fitness Test). Rapports : 15 (BPCO), 5 levers en 26 s, arrêté (insuffisance respiratoire)."],
          ["Lever de chaise 1 min (1-min STS)", "Utilisé en Covid / post-Covid : mesurer la SpO2 ; une désaturation sous 96 % ou de plusieurs points doit faire référer (selon le support Covid)."],
          ["Step test", "Montées-descentes d'une marche pendant un temps donné (ex. 18 montées de step en 30 s dans un rapport) ou test de step de 6 minutes (TS6) quand on n'a pas de couloir."],
          ["Marche sur place 2 min", "Nombre de montées de genou (norme ± 69) ; rapport BPCO 81."],
          ["Flexion des coudes 30 s", "Haltère de 2 kg (femme) ou 3 kg (homme) ; norme ± 13 à 16."],
          ["TUG, Tinetti", "Risque de chute : TUG > ± 13,5 s pathologique (norme ± 7 s, ± 5,5 s homme dans un rapport) ; Tinetti 16/28 = risque de chute multiplié par 5 (rapport)."],
          ["Nombre de pas / jour", "Activité physique : < 5000 = inactif ; 7000 à 13 000 recommandés (podomètre)."]
        ], ["Test", "Modalités et normes"])}
        <p><b>Force des muscles respiratoires</b> :</p>
        <ul><li><b>PImax</b> (pression inspiratoire maximale, force du diaphragme et des inspirateurs) : effort inspiratoire maximal contre un embout bouché, à partir du <b>VR</b> (ou de la CRF) ; <b>PEmax</b> (expirateurs) : effort expiratoire maximal à partir de la <b>CPT</b>. Plateau tenu au moins 1 s ; 3 essais au moins, garder le meilleur, les 3 meilleurs à moins de 20 % d'écart. Sert à doser l'entraînement des inspirateurs.</li>
        <li><b>SNIP</b> (sniff nasal inspiratory pressure) : reniflement maximal bref par une narine (l'autre avec un embout), ± 10 essais par narine, chaque reniflement < 500 ms ; utile chez le neuro-musculaire (pas d'embout buccal).</li>
        <li><b>Peak cough flow</b> (débit de pointe à la toux, au débitmètre de pointe avec masque) : <b>> 160 L/min = toux efficace</b> (en dessous, aide à la toux nécessaire ; neuro-musculaire).</li>
        <li><b>DEP / peak flow</b> : débit expiratoire de pointe (asthme), meilleur de 3 essais ; voir fiche examens.</li>
        <li><b>Spiromètre incitatif (Voldyne)</b> : donne une estimation du volume inspiratoire ; rapport BPCO : CV ± 3750 mL via Voldyne (norme 4000 à 4500 mL).</li></ul>` },
      { id: "qdv", titre: "12. Qualité de vie, index pronostiques et synthèse", src: ["rb_fbpco", "rb_respi3", "rb_rdysp", "rb_trans", "rb_bilans", "rb_rbpco"], html:
        `${T([
          ["<b>CAT</b> (COPD Assessment Test)", "Questionnaire de qualité de vie cité avec le St George (fiche PA). Complément hors cours : 8 items de 0 à 5, score de 0 à 40, ≥ 10 = retentissement important (GOLD)."],
          ["<b>VQ11</b>", "Questionnaire de qualité de vie spécifique à la BPCO, 11 items, score sur 55 (composantes fonctionnelle, psychologique, relationnelle) ; plus le score est haut, plus la qualité de vie est altérée. Rapport : 30/55 = mauvaise qualité de vie."],
          ["<b>SGRQ</b> (St George's)", "Questionnaire long de qualité de vie respiratoire (symptômes, activités, impact)."],
          ["<b>LCADL</b>", "Dyspnée dans les activités de la vie quotidienne."],
          ["Anxiété-dépression (HAD, complément hors cours)", "Fréquentes chez l'insuffisant respiratoire ; à repérer."],
          ["<b>Index de BODE</b>", "B = BMI (≤ 21 péjoratif), O = obstruction (VEMS % prédit), D = dyspnée (mMRC), E = exercice (distance au TM6) ; « pronostic de survie » ; complément hors cours : score de 0 à 10, plus il est haut, plus la mortalité est élevée."]
        ], ["Outil", "Contenu"])}
        <p><b>Faire la synthèse du bilan</b> (rapports corrigés) : déficiences (dyspnée, hypomobilité thoracique, encombrement, faiblesse musculaire, déconditionnement), limitations d'activité (marche, escaliers, AVJ), restrictions de participation (travail, loisirs), facteurs personnels et environnementaux (tabac, dépression, kinésiophobie, entourage). Les objectifs à court, moyen et long terme et le traitement sont dans les fiches de pathologie et de techniques.</p>
        <p><b>Conseils des correcteurs</b> : reformuler de façon scientifique (ne pas citer les paroles du patient entre guillemets), donner l'échelle exacte utilisée (EN plutôt qu'EVA), noter les conditions (O2, débit, position) de chaque mesure, comparer aux normes, vérifier la cohérence des dates et des calculs.</p>` },
      { id: "pieges", titre: "13. Pièges et conseils du jury", src: ["rb_cr1211", "rb_cr1510", "rb_rinsuf", "rb_rdysp", "rb_trame", "rb_pnrepsi"], html:
        `<ul><li>En réa : <b>identité, conscience, ventilation, paramètres vitaux</b> avant tout ; l'anamnèse vient après si le patient est stable.</li>
        <li>Une SpO2 n'a de sens qu'avec la FiO2 (et l'interface, le débit).</li>
        <li>Vérifier le saturomètre : courbe, pouls à la main.</li>
        <li>Faire tousser avant d'ausculter ; ausculter de façon symétrique et comparative ; réausculter après chaque technique.</li>
        <li>Sibilants : pas de désencombrement en force, bronchodilatateur d'abord. Crépitants d'OAP : pas de sécrétions à drainer.</li>
        <li>Un patient qui « se calme » en bradypnée après avoir lutté peut être en train de s'épuiser (hypercapnie, somnolence).</li>
        <li>Échelle numérique plutôt qu'« EVA » sans réglette ; Borg en aigu, mMRC / Sadoul en chronique.</li>
        <li>Ne pas faire de TM6 chez un patient qui désature déjà au moindre effort ; tenir compte de l'O2.</li>
        <li>Noter les médicaments qui modifient le bilan : bronchodilatateur pris avant la séance, bêtabloquant (FC qui ne monte pas), corticoïdes, anticoagulants.</li>
        <li>Calcul des paquets-années : paquets par jour × années de tabagisme (vérifier la durée).</li></ul>` }
    ],
    qcm: [
      q("an1", "anam", "Que fait-on en premier en entrant dans la chambre d'un patient de réanimation ?", ["Vérifier son identité (nom, prénom, date de naissance, bracelet)"], ["Ausculter", "Faire un TM6", "Prendre le CAT"], "rb_pnrepsi"),
      q("an2", "anam", "Selon M. Duprez, quel ordre respecte-t-on dans l'anamnèse ?", ["Antécédents avant médication"], ["Médication avant antécédents", "Médication seulement", "L'ordre n'a pas d'importance"], "rb_cr1510", "La médication découle des antécédents."),
      q("an3", "anam", "Que regarde-t-on dans le dossier avant de voir un patient de réa ? (plusieurs réponses)", ["La dernière gazométrie", "La dernière radio", "La tendance des paramètres vitaux"], ["Le CAT", "Le score de Tinetti"], "rb_trame"),
      q("an4", "anam", "Comment calcule-t-on l'index de Brinkman (paquets-années) ?", ["Paquets par jour × années de tabagisme"], ["Paquets par jour + années", "Années / paquets", "Cigarettes par semaine × âge"], "rb_fbpco"),
      q("an5", "anam", "20 cigarettes par jour pendant 30 ans donnent :", ["30 paquets-années"], ["600 paquets-années", "20 paquets-années", "50 paquets-années"], "rb_fbpco", "1 paquet = 20 cigarettes : 1 × 30 = 30."),
      q("an6", "anam", "Quel médicament peut provoquer une toux sèche ?", ["Les IEC (antihypertenseurs)"], ["Le paracétamol", "Les diurétiques de l'anse", "Les bronchodilatateurs"], "rb_trans"),
      q("an7", "anam", "Pourquoi demander l'hydratation du patient ?", ["Elle conditionne la fluidité des sécrétions"], ["Pour calculer le poids idéal", "Pour le score de Glasgow", "Pour régler la FiO2"], "rb_rdysp"),
      q("an8", "anam", "Que signifie « dort avec trois oreillers » ?", ["Une orthopnée (dyspnée de décubitus)"], ["Une hyperventilation", "Une apnée du sommeil centrale", "Un bon sommeil"], "rb_trans"),
      q("an9", "anam", "Quelle différence entre autonomie et indépendance ?", ["L'autonomie est la capacité de décider, l'indépendance celle de faire seul"], ["Ce sont des synonymes", "L'indépendance est la capacité de décider", "L'autonomie concerne seulement la marche"], "rb_synthq"),
      q("an10", "anam", "Pourquoi le BMI compte-t-il chez le BPCO ?", ["Un BMI bas est associé à une mortalité plus élevée"], ["Un BMI haut protège toujours", "Il ne compte pas", "Il sert à calculer le VEMS"], "rb_rdysp"),
      q("an11", "anam", "Quelles expositions professionnelles faut-il rechercher ? (plusieurs réponses)", ["Poussières", "Amiante", "Farine"], ["Lumière bleue", "Bruit"], "rb_trans"),
      q("an12", "anam", "Comment rédiger les objectifs du patient dans un rapport selon les correcteurs ?", ["Les reformuler de façon scientifique"], ["Citer ses paroles brutes", "Les omettre", "Les écrire en anglais"], "rb_rinsuf"),
      q("an13", "anam", "Quels éléments du traitement à domicile noter pour un insuffisant respiratoire ? (plusieurs réponses)", ["Débit et heures d'O2", "Interface", "VNI ou CPAP nocturne"], ["Couleur de sa voiture", "Pointure"], "rb_bilans"),
      q("an14", "anam", "En aigu, sur quoi l'anamnèse se concentre-t-elle ?", ["La cause, le début, la gravité et la tolérance"], ["Uniquement la qualité de vie", "Uniquement les loisirs", "Le nombre de paquets-années seulement"], "rb_acro"),
      q("an15", "anam", "Un rapport compte 10 à 15 cigarettes/jour depuis 35 ans comme « ½ paquet × 18 ans = 9 PA ». Quelle est l'erreur ?", ["La durée : il fallait compter 35 ans (± 17 à 26 PA)"], ["Il fallait additionner", "Le calcul est juste", "Il fallait diviser par 20"], "rb_rdysp"),
      q("ca1", "ca", "Quelle est la cotation du Glasgow ?", ["Yeux 1-4, verbal 1-5, moteur 1-6, total 3 à 15"], ["Yeux 0-4, verbal 0-5, moteur 0-6, total 0 à 15", "Total sur 20", "Yeux 1-6, verbal 1-4, moteur 1-5"], "rb_pnrepsi"),
      q("ca2", "ca", "Quel Glasgow définit le coma ?", ["< 8"], ["< 14", "< 3", "> 12"], "rb_pnrepsi"),
      q("ca3", "ca", "Que vaut au maximum le Glasgow d'un patient intubé selon les supports ?", ["10 ou 11 selon la convention (réponse verbale notée T)"], ["15", "3", "8"], "rb_trame"),
      q("ca4", "ca", "Pourquoi une voie centrale sous-clavière ou jugulaire est-elle notée ?", ["Sa pose expose au pneumothorax"], ["Elle mesure la SpO2", "Elle contre-indique l'auscultation", "Elle remplace la gazométrie"], "rb_cr1211"),
      q("ca5", "ca", "Que permet un cathéter artériel ? (plusieurs réponses)", ["Les prélèvements de gazométrie", "La TA en continu"], ["L'alimentation", "La mesure de la PImax"], "rb_cr2210"),
      q("ca6", "ca", "Un patient de réa déjà installé au fauteuil :", ["C'est bon signe, il en est capable"], ["C'est toujours une erreur", "Il faut le recoucher", "Il est forcément sédaté"], "rb_pnrepsi"),
      q("ca7", "ca", "Quels éléments relève-t-on au constat d'attitude ? (plusieurs réponses)", ["Interface et débit d'O2", "Drains et sondes", "Position du patient"], ["La distance au TM6", "Le VEMS"], "rb_bilans"),
      q("vi1", "vitaux", "Quelle est la FR normale de l'adulte ?", ["12 à 18 (20) cpm"], ["4 à 8 cpm", "25 à 35 cpm", "40 à 60 cpm"], "rb_trans"),
      q("vi2", "vitaux", "Quelle est la FC normale de repos selon le cours de bilan ?", ["60 à 80 bpm (jusqu'à 100)"], ["30 à 50 bpm", "100 à 140 bpm", "150 bpm"], "rb_trans"),
      q("vi3", "vitaux", "Comment calcule-t-on la PAM ?", ["(PAS + 2 PAD) / 3"], ["(PAS + PAD) / 2", "PAS − PAD", "(2 PAS + PAD) / 3"], "rb_bilans"),
      q("vi4", "vitaux", "TA 120/60 : quelle PAM ?", ["80 mmHg"], ["90 mmHg", "60 mmHg", "100 mmHg"], "rb_bilans", "(120 + 120) / 3 = 80."),
      q("vi5", "vitaux", "Quelle SpO2 vise-t-on chez un BPCO ?", ["88 à 92 %"], ["98 à 100 %", "80 à 85 %", "94 à 98 % obligatoirement"], "rb_lise1"),
      q("vi6", "vitaux", "Pourquoi « toujours lier la SpO2 à la FiO2 » ?", ["Une bonne SpO2 sous FiO2 100 % traduit un état grave"], ["La SpO2 dépend de la FR", "La FiO2 est toujours 21 %", "La FiO2 fausse le saturomètre"], "rb_pnrepsi"),
      q("vi7", "vitaux", "Quel est le premier bruit de Korotkoff ?", ["La PAS"], ["La PAD", "La PAM", "La FC"], "rb_trans"),
      q("vi8", "vitaux", "Où place-t-on le brassard ?", ["2 à 3 cm au-dessus du pli du coude, bras à hauteur du cœur"], ["Sur le poignet en flexion", "Sur l'avant-bras", "Au-dessus de l'épaule"], "rb_trans"),
      q("vi9", "vitaux", "Que faut-il faire quand on change la hauteur du lit d'un patient avec cathéter artériel ?", ["Refaire le zéro à hauteur de l'oreillette droite"], ["Rien", "Retirer le cathéter", "Augmenter la FiO2"], "rb_pnrepsi"),
      q("vi10", "vitaux", "Quelles situations faussent la SpO2 ? (plusieurs réponses)", ["Vasoconstriction / froid", "Vernis foncé", "Intoxication au CO"], ["Une FC à 70", "Une auscultation normale"], "rb_bilans"),
      q("vi11", "vitaux", "Comment vérifier la fiabilité du saturomètre ?", ["Comparer la FC affichée au pouls pris et regarder la courbe"], ["Le secouer", "Le mettre sur l'orteil uniquement", "Regarder la TA"], "rb_rdysp"),
      q("vi12", "vitaux", "Quelle respiration traduit une acidose métabolique ?", ["Kussmaul (ample et profonde)"], ["Cheyne-Stokes", "Biot", "Superficielle et lente"], "rb_bilans"),
      q("vi13", "vitaux", "Quelles situations donnent une respiration de Cheyne-Stokes ? (plusieurs réponses)", ["Insuffisance cardiaque gauche", "AVC / tronc cérébral", "Altitude"], ["Acidose métabolique diabétique", "Crise d'angoisse"], "rb_bilans"),
      q("vi14", "vitaux", "Pourquoi compter la FR sans prévenir le patient ?", ["Sinon il la modifie volontairement"], ["Pour ne pas réveiller le saturomètre", "C'est une règle d'hygiène", "Pour gagner du temps"], "rb_trans"),
      q("vi15", "vitaux", "Que signifie une bradypnée chez un patient qui luttait ?", ["Un épuisement possible (danger)"], ["Une guérison", "Une hyperventilation", "Un bon réglage de l'O2"], "rb_bilans"),
      q("vi16", "vitaux", "Quelle température définit la fièvre ?", ["> 38 °C"], ["> 36 °C", "> 37 °C", "> 40 °C seulement"], "rb_trans"),
      q("vi17", "vitaux", "Cas du 22/10/2026 : SpO2 88 %, FC 115, FR 24 sous 2 L/min. Que retenir ? (plusieurs réponses)", ["Tachycardie", "Tachypnée", "Désaturation pour une patiente non BPCO"], ["Paramètres normaux", "Bradycardie"], "rb_cr2210"),
      q("in1", "insp", "Que traduit un thorax en tonneau ?", ["Une distension (emphysème, hyperinflation)"], ["Une fibrose", "Un épanchement", "Une paralysie phrénique"], "rb_duprez"),
      q("in2", "insp", "Qu'est-ce qu'un pectus excavatum ?", ["Un thorax en entonnoir (sternum enfoncé)"], ["Un thorax en carène", "Un thorax en tonneau", "Une scoliose"], "rb_trans"),
      q("in3", "insp", "Quel profil correspond au « pink puffer » ?", ["Emphysémateux maigre, distendu, lèvres pincées, peu cyanosé"], ["Bronchiteux cyanosé avec œdèmes", "Asthmatique en crise", "Patient obèse hypoventilant"], "rb_duprez"),
      q("in4", "insp", "Quel profil correspond au « blue bloater » ?", ["Bronchiteux cyanosé, qui crache, avec signes de cœur droit"], ["Emphysémateux maigre", "Sujet sain sportif", "Patient en hyperventilation"], "rb_duprez"),
      q("in5", "insp", "Où rechercher une cyanose centrale ?", ["Sous la langue et à la face interne des lèvres"], ["Sur les ongles uniquement", "Sur la plante des pieds", "Sur le dos"], "rb_trans"),
      q("in6", "insp", "Pourquoi un patient anémique peut-il être hypoxémique sans cyanose ?", ["La cyanose dépend de la quantité d'Hb réduite"], ["L'anémie améliore la PaO2", "L'anémie augmente la SpO2", "La cyanose n'existe que chez le BPCO"], "rb_bilans"),
      q("in7", "insp", "Que traduit un hippocratisme digital ?", ["Une hypoxie chronique"], ["Une hypoxémie aiguë de 5 minutes", "Une alcalose", "Un pneumothorax récent"], "rb_trans"),
      q("in8", "insp", "Quelles pathologies donnent un hippocratisme ? (plusieurs réponses)", ["Bronchectasies / mucoviscidose", "Cancer pulmonaire", "Fibrose"], ["Entorse de cheville", "Asthme intermittent léger"], "rb_trans"),
      q("in9", "insp", "Comment tester les marbrures ?", ["Vitropression : la couleur doit revenir en quelques secondes"], ["Par l'auscultation", "Par la percussion", "Par le TM6"], "rb_pnrepsi"),
      q("in10", "insp", "Quels signes évoquent une insuffisance cardiaque droite ? (plusieurs réponses)", ["Turgescence jugulaire", "Œdèmes des MI avec godet", "Hépatomégalie"], ["Hippocratisme isolé", "Lèvres pincées"], "rb_bilans"),
      q("in11", "insp", "Quels signes cutanés évoquent une corticothérapie prolongée ? (plusieurs réponses)", ["Peau fine", "Hématomes", "Peau luisante"], ["Hippocratisme", "Cyanose"], "rb_rinsuf"),
      q("in12", "insp", "Quel est le rapport Ti/Te de l'obstructif ?", ["1/3 (expiration prolongée)"], ["1/2", "2/1", "1/1"], "rb_pnrepsi"),
      q("in13", "insp", "Où l'ictère apparaît-il d'abord ?", ["Dans le blanc des yeux"], ["Sur les ongles", "Sur les lèvres", "Sur les genoux"], "rb_pnrepsi"),
      q("in14", "insp", "Que signifie un faciès rubicond avec sueurs chez un insuffisant respiratoire ?", ["Une hypercapnie"], ["Une hypoglycémie", "Une alcalose", "Une hypocapnie"], "rb_duprez"),
      q("lu1", "lutte", "Qu'est-ce que le signe de Campbell ?", ["La descente du cartilage thyroïde à l'inspiration"], ["La rétraction du bas du thorax", "Le battement des ailes du nez", "L'expiration lèvres pincées"], "rb_bilans"),
      q("lu2", "lutte", "Qu'est-ce que le signe de Hoover ?", ["La rétraction inspiratoire de la partie inférieure du thorax"], ["La descente du larynx", "La cyanose des ongles", "Un frottement pleural"], "rb_pnrepsi"),
      q("lu3", "lutte", "Que signifie un ventre qui rentre à l'inspiration ?", ["Respiration paradoxale (diaphragme épuisé ou paralysé)"], ["Respiration normale", "Hyperventilation volontaire", "Hypertension"], "rb_cr1911"),
      q("lu4", "lutte", "Qu'est-ce qu'un volet costal ?", ["Un segment du thorax qui rentre à l'inspiration (fractures multiples)"], ["Un thorax en entonnoir", "Une cicatrice", "Un drain thoracique"], "rb_pnrepsi"),
      q("lu5", "lutte", "Quels tirages existe-t-il ? (plusieurs réponses)", ["Sus-sternal", "Intercostal", "Sous-costal"], ["Lombaire", "Fessier"], "rb_cr0110"),
      q("lu6", "lutte", "Pourquoi le patient recrute-t-il ses muscles accessoires ?", ["Pour augmenter le débit inspiratoire et raccourcir le Ti"], ["Pour allonger le Ti", "Pour diminuer la VM", "Pour fermer la glotte"], "rb_pnrepsi"),
      q("lu7", "lutte", "À quoi sert la position du cocher de fiacre ?", ["Fixer la ceinture scapulaire pour aider les accessoires"], ["Augmenter l'hyperinflation", "Bloquer le diaphragme", "Faire baisser la SpO2"], "rb_dysp"),
      q("lu8", "lutte", "Quels signes de conscience orientent vers l'hypercapnie ?", ["Somnolence"], ["Agitation pure", "Euphorie et hyperactivité", "Hypervigilance"], "rb_bilans", "Agitation et confusion évoquent plutôt l'hypoxie."),
      q("lu9", "lutte", "Quels sont des signes de détresse respiratoire ? (plusieurs réponses)", ["Difficulté à parler", "Cyanose et sueurs", "FR > 30"], ["FR à 14 cpm", "SpO2 97 % à l'air"], "rb_trans"),
      q("lu10", "lutte", "Quels muscles se contractent dans une expiration active ?", ["Les abdominaux"], ["Le SCOM", "Les scalènes", "Le diaphragme"], "rb_crombin"),
      q("lu11", "lutte", "Quels signes de lutte relevait le CR du 01/10/2026 chez le BPCO GOLD 3 ? (plusieurs réponses)", ["Tirage sus-sternal, intercostal et sous-sternal", "Enroulement des épaules"], ["Respiration de Kussmaul", "Stridor"], "rb_cr0110"),
      q("to1", "toux", "Quelles sont les trois phases de la toux ?", ["Inspiration, compression, expulsion"], ["Expiration, apnée, inspiration", "Compression, inspiration, repos", "Expulsion, inspiration, compression"], "rb_patho"),
      q("to2", "toux", "De quoi dépend une toux efficace ? (plusieurs réponses)", ["Un bon volume inspiré", "Une fermeture de la glotte", "Des abdominaux efficaces"], ["Une FR élevée", "Un Tiffeneau bas"], "rb_patho"),
      q("to3", "toux", "Que signifie une toux matinale productive ?", ["Accumulation nocturne de sécrétions (bronchite chronique, bronchectasies)"], ["Une crise d'asthme", "Un reflux", "Une toux d'IEC"], "rb_trans"),
      q("to4", "toux", "À partir de quel volume d'expectorations la kiné de désencombrement se justifie-t-elle ?", ["± 30 mL/24 h"], ["± 1 mL/24 h", "± 500 mL/24 h", "Jamais"], "rb_mesnotes"),
      q("to5", "toux", "Qu'est-ce qu'une bronchorrhée ?", ["Plus de 100 mL d'expectorations par 24 h"], ["Moins de 10 mL par 24 h", "Du sang dans les crachats", "Une toux sèche"], "rb_bilans"),
      q("to6", "toux", "Que signifient des expectorations vertes ?", ["Une infection / surinfection"], ["Un OAP", "Une hémoptysie", "Un état normal"], "rb_trans"),
      q("to7", "toux", "Quelles expectorations évoquent un OAP ?", ["Mousseuses et rosées"], ["Rouille", "Noires", "Vertes et épaisses"], "rb_bilans"),
      q("to8", "toux", "Quelles expectorations évoquent une pneumonie à pneumocoque ?", ["Rouille"], ["Rosées mousseuses", "Translucides", "Noires"], "rb_bilans"),
      q("to9", "toux", "Qu'est-ce qu'une hémoptysie ?", ["Du sang venant des voies respiratoires émis en toussant"], ["Du sang vomi", "Un saignement de nez seul", "Du sang dans les urines"], "rb_bilans"),
      q("to10", "toux", "Que signifie une odeur fétide des crachats ?", ["Une infection à anaérobies / abcès"], ["Un OAP", "Une toux d'IEC", "Un asthme"], "rb_trans"),
      q("to11", "toux", "Comment se présentent des sécrétions muqueuses ?", ["Blanches, collantes, visqueuses"], ["Rouges et aérées", "Jaunes et fétides", "Roses et mousseuses"], "rb_trans"),
      q("to12", "toux", "Cas du 12/11/2026 : expectoration verte, visqueuse ; « n'arrive pas à tout remonter ». Que conclure ? (plusieurs réponses)", ["Probable surinfection", "Toux inefficace"], ["Bronchospasme isolé", "OAP"], "rb_cr1211"),
      q("pa1", "palp", "Que deviennent les vibrations vocales dans un épanchement pleural ?", ["Diminuées ou abolies"], ["Augmentées", "Normales", "Doublées"], "rb_bilans"),
      q("pa2", "palp", "Que deviennent les vibrations vocales dans une condensation ?", ["Augmentées"], ["Abolies", "Normales", "Inversées"], "rb_bilans"),
      q("pa3", "palp", "Qu'est-ce qu'une crépitation neigeuse sous les doigts ?", ["Un emphysème sous-cutané (air sous la peau)"], ["Un œdème", "Un frottement pleural", "Une sibilance"], "rb_trans"),
      q("pa4", "palp", "Où mesure-t-on l'ampliation thoracique ? (plusieurs réponses)", ["Niveau axillaire", "Niveau mamelonnaire", "Niveau xiphoïdien"], ["Au niveau du genou", "Au niveau du cou"], "rb_trans"),
      q("pa5", "palp", "Quelle norme moyenne d'ampliation donne le rapport corrigé ?", ["± 7 cm"], ["± 1 cm", "± 20 cm", "± 30 cm"], "rb_rinsuf"),
      q("pa6", "palp", "Inspiration max 92 cm, expiration max 88 cm : ampliation ?", ["4 cm"], ["180 cm", "8 cm", "2 cm"], "rb_rdysp"),
      q("pa7", "palp", "Quel son de percussion trouve-t-on sur un pneumothorax ?", ["Tympanisme (« ça sonne creux »)"], ["Matité", "Son normal", "Aucun son"], "rb_trans"),
      q("pa8", "palp", "Quel son de percussion évoque un épanchement liquidien ?", ["Matité déclive"], ["Tympanisme", "Hypersonorité", "Sonorité normale"], "rb_trans"),
      q("pa9", "palp", "Quel temps de recoloration capillaire est normal ?", ["< 3 s"], ["< 30 s", "> 10 s", "1 minute"], "rb_rinsuf"),
      q("pa10", "palp", "Quand éviter une mesure d'ampliation forcée ?", ["Juste après une chirurgie thoracique"], ["Chez un sportif", "Le matin", "Chez un asthmatique stable"], "rb_trans"),
      q("au1", "ausc", "Comment orienter les embouts du stéthoscope ?", ["Vers l'avant"], ["Vers l'arrière", "Vers le haut", "Peu importe"], "rb_cr1211"),
      q("au2", "ausc", "Quelle face du stéthoscope pour les poumons ?", ["La membrane"], ["La cloche", "Le tuyau", "Peu importe"], "rb_auscu"),
      q("au3", "ausc", "Pourquoi faire tousser le patient avant d'ausculter ?", ["Pour libérer les sécrétions proximales qui masquent le reste"], ["Pour augmenter sa SpO2", "Pour mesurer la PImax", "C'est inutile"], "rb_cr1211"),
      q("au4", "ausc", "Comment le patient doit-il respirer pendant l'auscultation ?", ["Bouche ouverte, un peu plus profond que d'habitude"], ["Bouche fermée en apnée", "Très vite par le nez", "En toussant en continu"], "rb_cr1211"),
      q("au5", "ausc", "Comment conduire l'auscultation ?", ["Symétrique et comparative, de haut en bas, avant, côté et arrière"], ["Uniquement en avant à droite", "Au hasard", "Seulement sur la trachée"], "rb_duprez"),
      q("au6", "ausc", "Pourquoi ne pas descendre sous le xiphoïde en antérieur à droite ?", ["On écoute le foie"], ["On écoute le cœur", "C'est interdit par l'hygiène", "C'est le lobe supérieur"], "rb_cr1211"),
      q("au7", "ausc", "Où écoute-t-on le lobe moyen ?", ["En avant sous le mamelon droit et en axillaire droit"], ["Au-dessus de la clavicule gauche", "En postérieur à gauche", "Sur la trachée"], "rb_auscu"),
      q("au8", "ausc", "Où écoute-t-on surtout les lobes inférieurs ?", ["En postérieur, aux bases"], ["En sus-claviculaire", "Au niveau du manubrium", "Sur l'épaule"], "rb_auscu"),
      q("au9", "ausc", "Quel repère osseux correspond à la carène en avant ?", ["L'angle de Louis (manubrio-sternal)"], ["L'appendice xiphoïde", "La 10e côte", "L'ombilic"], "rb_duprez"),
      q("au10", "ausc", "Quelles sont les trois questions de l'auscultation (CR 12/11/2026) ? (plusieurs réponses)", ["Ventile-t-il ?", "Est-il encombré ?", "Où ?"], ["Quel est son VEMS ?", "Quel est son Glasgow ?"], "rb_cr1211"),
      q("au11", "ausc", "L'auscultation du kiné est :", ["Thérapeutique (elle guide le traitement), pas diagnostique"], ["Un diagnostic médical", "Inutile", "Réservée au médecin"], "rb_cr1211"),
      q("au12", "ausc", "Pourquoi réausculter après une technique ?", ["Pour juger son effet"], ["Pour réveiller le patient", "Pour gagner du temps", "C'est inutile"], "rb_duprez"),
      q("au13", "ausc", "Comment est le timbre du murmure selon le CR du 12/11/2026 ?", ["Plus sombre aux bases, plus clair vers le haut"], ["Plus aigu aux bases", "Identique partout", "Absent aux bases"], "rb_cr1211"),
      q("au14", "ausc", "Pourquoi ausculter à même la peau ?", ["Les vêtements créent des bruits de frottement"], ["Pour réchauffer le patient", "C'est plus rapide", "Pour mesurer la température"], "rb_auscu"),
      q("br1", "bruits", "Quand entend-on le murmure vésiculaire normal ?", ["Pendant l'inspiration et le premier tiers de l'expiration"], ["Uniquement en expiration", "Seulement après la toux", "Jamais chez le sujet sain"], "rb_auscu"),
      q("br2", "bruits", "Les crépitants sont des bruits :", ["Discontinus"], ["Continus et musicaux", "Toujours expiratoires et aigus", "Entendus seulement sur la trachée"], "rb_auscu"),
      q("br3", "bruits", "Les sibilants sont des bruits :", ["Continus, aigus, musicaux"], ["Discontinus", "Graves et ronflants", "Rugueux comme du cuir"], "rb_auscu"),
      q("br4", "bruits", "Conduite devant des sibilants (bronchospasme) ?", ["Bronchodilatateur d'abord, pas de désencombrement en force"], ["Toux forcée immédiate", "Percussions thoraciques", "Aspiration nasotrachéale systématique"], "rb_cr1211"),
      q("br5", "bruits", "Que traduisent des ronchi ?", ["Un encombrement des grosses voies (proximal)"], ["Un pneumothorax", "Une fibrose", "Un bronchospasme pur"], "rb_auscu"),
      q("br6", "bruits", "Des crépitants fins de fin d'inspiration aux bases évoquent : (plusieurs réponses)", ["OAP", "Fibrose"], ["Pneumothorax", "Stridor laryngé"], "rb_auscu"),
      q("br7", "bruits", "Crépitants d'OAP : faut-il faire un désencombrement ?", ["Non, il n'y a pas de sécrétions à drainer"], ["Oui, toujours", "Oui, avec toux dirigée", "Oui, en Trendelenburg"], "rb_recap"),
      q("br8", "bruits", "À quoi ressemble un frottement pleural ?", ["Un bruit de cuir neuf qui ne change pas à la toux"], ["Un sifflement musical", "Un ronflement qui disparaît à la toux", "Un silence"], "rb_auscu"),
      q("br9", "bruits", "Que traduit un souffle tubaire ?", ["Une condensation (pneumonie) avec bronches perméables"], ["Un pneumothorax", "Un emphysème", "Un état normal en périphérie"], "rb_auscu"),
      q("br10", "bruits", "Qu'est-ce qu'un stridor ?", ["Un bruit inspiratoire aigu d'obstruction des voies aériennes supérieures"], ["Un bruit expiratoire de bronchospasme distal", "Un frottement pleural", "Un crépitant fin"], "rb_auscu"),
      q("br11", "bruits", "Quelles causes de silence auscultatoire ? (plusieurs réponses)", ["Pneumothorax", "Atélectasie", "Bouchon muqueux"], ["Embolie pulmonaire", "Sujet sain"], "rb_cr1211"),
      q("br12", "bruits", "Que signifie un asthme « silencieux » à l'auscultation ?", ["Une crise très grave (l'air ne passe plus)"], ["Une guérison", "Un asthme léger", "Un OAP"], "rb_auscu"),
      q("br13", "bruits", "Qu'entend-on dans une embolie pulmonaire ?", ["Une auscultation normale"], ["Un souffle tubaire", "Des ronchi diffus", "Un silence complet"], "rb_recap"),
      q("br14", "bruits", "Qu'est-ce que le wheezing ?", ["Un sifflement audible sans stéthoscope"], ["Un frottement pleural", "Un crépitant fin", "Une toux sèche"], "rb_auscu"),
      q("br15", "bruits", "Pourquoi noter qu'un patient a pris son bronchodilatateur avant la séance ?", ["Il peut modifier l'auscultation (moins de sibilants)"], ["Il augmente les crépitants", "Il fausse le Glasgow", "Il n'a aucune importance"], "rb_rdysp"),
      q("br16", "bruits", "Cas du 22/10/2026 : hypoventilation gauche et encombrement droit. Que décrit-on ? (plusieurs réponses)", ["La latéralisation", "Le type de bruit"], ["Le VEMS", "Le CAT"], "rb_cr2210"),
      q("dy1", "dyspech", "Quelle échelle pour la dyspnée pendant un effort ou une séance ?", ["Borg (ou échelle numérique)"], ["mMRC", "Sadoul", "VQ11"], "rb_trans"),
      q("dy2", "dyspech", "Quelle échelle pour le retentissement chronique de la dyspnée ?", ["mMRC (ou Sadoul)"], ["Borg", "Glasgow", "Tinetti"], "rb_fbpco"),
      q("dy3", "dyspech", "Combien de stades comporte la mMRC ?", ["5 (0 à 4)"], ["10", "3", "6 (1 à 6)"], "rb_fbpco"),
      q("dy4", "dyspech", "mMRC 3 correspond à :", ["S'arrêter après ± 100 m ou quelques minutes à plat"], ["Dyspnée seulement à l'effort intense", "Trop essoufflé pour sortir de chez soi", "Aucune dyspnée"], "rb_fbpco"),
      q("dy5", "dyspech", "mMRC 4 correspond à :", ["Trop essoufflé pour quitter la maison ou en s'habillant"], ["Dyspnée en côte légère", "Aucune dyspnée", "Dyspnée à l'effort intense"], "rb_fbpco"),
      q("dy6", "dyspech", "Que reprochent les correcteurs à « EVA 4/10 » sans réglette ?", ["Il faut écrire échelle numérique"], ["Il faut écrire Borg 6-20", "Il faut écrire mMRC", "Rien"], "rb_rinsuf"),
      q("dy7", "dyspech", "Quelle échelle de Borg va de 6 à 20 ?", ["L'échelle de perception de l'effort (RPE)"], ["La CR10", "La mMRC", "Le CAT"], "rb_trans"),
      q("dy8", "dyspech", "Quelle échelle de dyspnée entre dans le BODE ?", ["La mMRC"], ["Le Borg", "Le Sadoul", "L'EVA"], "rb_fbpco"),
      q("dy9", "dyspech", "Le rapport note « Sadoul stade 5 : dyspnée dès qu'il décolle le dos du lit ». Que retenir ?", ["Dyspnée au moindre effort (stade très sévère)"], ["Dyspnée seulement en course", "Absence de dyspnée", "Une erreur d'échelle aiguë"], "rb_rinsuf"),
      q("dy10", "dyspech", "Que mesure le LCADL ?", ["La dyspnée dans les activités de la vie quotidienne"], ["La force du diaphragme", "Le risque de chute", "Le VEMS"], "rb_trans"),
      q("dy11", "dyspech", "Comment évaluer une dyspnée en parlant ?", ["Nombre de mots ou de phrases entre deux inspirations"], ["Par le Tinetti", "Par la PEmax", "Par la radio"], "rb_rinsuf"),
      q("te1", "tests", "Quelle longueur de couloir pour un TM6 ?", ["25 à 35 m (30 m)"], ["5 m", "100 m", "400 m"], "rb_trans"),
      q("te2", "tests", "Que mesure-t-on avant et après un TM6 ? (plusieurs réponses)", ["FC", "SpO2", "Borg"], ["VEMS", "Glasgow"], "rb_trans"),
      q("te3", "tests", "Pendant un TM6, peut-on encourager librement le patient ?", ["Non, on annonce le temps avec des phrases standardisées"], ["Oui, il faut crier", "Oui, en courant avec lui", "On ne parle jamais du tout"], "rb_trans"),
      q("te4", "tests", "Le patient s'arrête pendant le TM6 :", ["Le chrono continue, il peut repartir"], ["On arrête le chrono", "Le test est annulé", "On recommence à zéro"], "rb_trans"),
      q("te5", "tests", "Quelle distance au TM6 est de mauvais pronostic chez le BPCO ?", ["< 350 m"], ["< 800 m", "< 1000 m", "< 50 m seulement"], "rb_trans"),
      q("te6", "tests", "Pourquoi faire 2 à 3 tests d'habituation au TM6 ?", ["Effet d'apprentissage"], ["Pour fatiguer le patient", "Pour mesurer le VEMS", "Ce n'est jamais conseillé"], "rb_trans"),
      q("te7", "tests", "Rapport : SpO2 79 % après un TUG, 2 min 30 pour resaturer. Que fait-on ?", ["Pas de TM6"], ["TM6 sans O2", "TM6 en courant", "Step test de 6 minutes immédiat"], "rb_rinsuf"),
      q("te8", "tests", "Quelle hauteur de chaise pour le lever de chaise 30 s ?", ["± 43 cm"], ["± 20 cm", "± 70 cm", "Peu importe"], "rb_trans"),
      q("te9", "tests", "Quelle norme du lever de chaise 30 s citent les rapports ?", ["± 13 à 14 levers"], ["± 2 levers", "± 40 levers", "± 100 levers"], "rb_rdysp"),
      q("te10", "tests", "À partir de quel volume la PImax se mesure-t-elle ?", ["Du VR (ou de la CRF)"], ["De la CPT", "Du Vt", "Du VEMS"], "rb_bilans"),
      q("te11", "tests", "À partir de quel volume la PEmax se mesure-t-elle ?", ["De la CPT"], ["Du VR", "De la CRF uniquement", "Du VRE"], "rb_bilans"),
      q("te12", "tests", "Quelles règles de qualité pour la PImax ? (plusieurs réponses)", ["Plateau tenu au moins 1 s", "Au moins 3 essais, garder le meilleur"], ["Un seul essai suffit", "Essais à plus de 50 % d'écart acceptés"], "rb_bilans"),
      q("te13", "tests", "Qu'est-ce que le SNIP ?", ["La pression nasale lors d'un reniflement maximal bref"], ["Le débit de pointe à la toux", "La distance au TM6", "La pression pleurale"], "rb_bilans"),
      q("te14", "tests", "Quel peak cough flow définit une toux efficace ?", ["> 160 L/min"], ["> 10 L/min", "> 600 L/min", "> 1000 L/min"], "rb_bilans"),
      q("te15", "tests", "Chez qui le SNIP est-il particulièrement utile ?", ["Le patient neuro-musculaire (pas d'embout buccal)"], ["Le sportif", "Le nourrisson uniquement", "Le patient intubé"], "rb_bilans"),
      q("te16", "tests", "Quel nombre de pas par jour définit l'inactivité ?", ["< 5000"], ["< 15 000", "< 500", "< 50 000"], "rb_respi3"),
      q("te17", "tests", "Que montre un Tinetti à 16/28 selon le rapport ?", ["Un risque de chute multiplié par 5"], ["Un équilibre normal", "Une dyspnée sévère", "Une hypoxémie"], "rb_rinsuf"),
      q("te18", "tests", "Quel test faire sans couloir pour l'effort ?", ["Step test (ou lever de chaise)"], ["TM6 dans une chambre de 3 m", "PEmax", "Glasgow"], "rb_rdysp"),
      q("te19", "tests", "À quoi sert un spiromètre incitatif (Voldyne) en bilan ?", ["Estimer le volume inspiré"], ["Mesurer la PaCO2", "Mesurer la SpO2", "Mesurer le DEP"], "rb_rdysp"),
      q("qv1", "qdv", "Quels sont les composants de l'index BODE ? (plusieurs réponses)", ["BMI", "VEMS", "Dyspnée mMRC", "Distance au TM6"], ["Glasgow"], "rb_fbpco"),
      q("qv2", "qdv", "Plus l'index BODE est élevé :", ["Plus le risque de mortalité est grand"], ["Meilleur est le pronostic", "Plus la SpO2 est haute", "Plus le patient est jeune"], "rb_fbpco"),
      q("qv3", "qdv", "Quel score CAT traduit un retentissement important (complément hors cours, GOLD) ?", ["≥ 10"], ["≥ 1", "≥ 35 seulement", "< 5"], "rb_fbpco"),
      q("qv4", "qdv", "Combien d'items comporte le VQ11 ?", ["11"], ["8", "20", "36"], "rb_rdysp"),
      q("qv5", "qdv", "VQ11 à 30/55 :", ["Qualité de vie altérée"], ["Qualité de vie parfaite", "Score impossible", "Dyspnée nulle"], "rb_rdysp"),
      q("qv6", "qdv", "Que signifie un score SGRQ ?", ["La qualité de vie respiratoire"], ["La force du diaphragme", "La gazométrie", "La distance de marche"], "rb_fbpco"),
      q("qv7", "qdv", "Quel BMI est péjoratif dans le BODE ?", ["≤ 21 kg/m²"], ["≥ 30 kg/m²", "≤ 35 kg/m²", "Le BMI ne compte pas"], "rb_fbpco"),
      q("pi1", "pieges", "Quel est le bon ordre en urgence ?", ["Identité, conscience, ventilation, paramètres vitaux, puis anamnèse"], ["Anamnèse complète puis paramètres", "TM6 puis Glasgow", "Questionnaire de qualité de vie d'abord"], "rb_pnrepsi"),
      q("pi2", "pieges", "Quels médicaments modifient le bilan ? (plusieurs réponses)", ["Bronchodilatateur pris avant la séance", "Bêtabloquant", "Anticoagulant"], ["Vitamine C", "Crème hydratante"], "rb_rinsuf"),
      q("pi3", "pieges", "Quelles conditions faut-il noter pour chaque mesure ? (plusieurs réponses)", ["L'O2 et son débit", "La position"], ["La couleur des vêtements", "L'heure du dernier repas uniquement"], "rb_rinsuf")
    ],
    patients: [
      { id: "rb_pb1", nom: "Illustration : détresse respiratoire aiguë (tirage, cyanose, anxiété)", origine: "invente", src: "rb_trans", desc: "Patient assis, tirage sus-sternal et intercostal, cyanose des lèvres, sueurs, phrases hachées, sous masque à O2.", attrs: { tirage: true, cyanose: true, dyspnee: true, anxiete: true, o2: "masque" } },
      { id: "rb_pb2", nom: "Mme C. B., 61 ans · BPCO, dyspnée, douleurs pectorales (rapport de stage)", origine: "cours", src: "rb_rdysp", desc: "BPCO depuis 2019, post-Covid, fibromyalgie, dépression ; posture enroulée, douleur des pectoraux droits EVA 6/10 à l'inspiration.", attrs: { dyspnee: true, flexion: true, toux: true, douleurs: [{ zone: "thorax", type: "mecanique", eva: 6 }] } },
      { id: "rb_pb3", nom: "M. S. J., 78 ans · insuffisance respiratoire hypoxémiante (rapport de stage)", origine: "cours", src: "rb_rinsuf", desc: "Néo du plancher buccal, lunettes O2 4 L/min, désature au moindre effort, épaule droite douloureuse, œdèmes des MI.", attrs: { o2: "lunettes", dyspnee: true, fatigue: true, oedeme: ["molletD", "molletG", "chevilleD", "chevilleG"], douleurs: [{ zone: "epauleD", type: "mecanique", eva: 7 }] } }
    ],
    cas: [
      { id: "rb_c2", origine: "cours", src: ["rb_rdysp"], patient: "rb_pb2", titre: "Mme C. B., 61 ans, BPCO : faire un bilan respiratoire complet (rapport de stage)", fiche: "Patiente BPCO de 61 ans adressée pour remobilisation des 4 membres et prise en charge respiratoire. Réalise l'anamnèse et les bilans.",
        etapes: [
          { type: "anamnese", titre: "Anamnèse", consigne: "Choisis les questions à poser, dans l'ordre.", items: [
            { q: "Pourquoi venez-vous ? Qu'est-ce qui a été prescrit ?", r: "Remobilisation des 4 membres et prise en charge respiratoire, nombre de séances non défini.", p: 1 },
            { q: "Depuis quand avez-vous cette maladie ? Comment a-t-elle évolué ?", r: "BPCO diagnostiquée début 2019 (radio, scanner, spirométrie) ; Covid en février 2020, depuis dyspnée majorée ; exacerbations très fréquentes, la plus sévère en janvier 2022 (surinfection bactérienne).", p: 1 },
            { q: "Quels sont vos antécédents ?", r: "Coqueluche petite, polypes du côlon, apnée du sommeil (CPAP mal tolérée), hystérectomie (cancer du col), fibromyalgie, foie gras, dépression suivie.", p: 1 },
            { q: "Quels médicaments prenez-vous ?", r: "Paracétamol, néfopam, Innovair (bronchodilatateur longue durée + corticoïde) 3 × 2 bouffées, IPP, paroxétine, anxiolytique, doxylamine.", p: 1 },
            { q: "Fumez-vous ? Depuis combien de temps ?", r: "Fume depuis 35 ans, 10 à 15 cigarettes par jour, arrêt cette année.", p: 1 },
            { q: "Combien buvez-vous par jour ?", r: "2 à 2,5 L/j.", p: 2 },
            { q: "Avez-vous des examens (spirométrie, gazométrie) ?", r: "Réalisés mais résultats non disponibles au cabinet.", p: 2 },
            { q: "Comment est votre logement ? Qui vous aide ?", r: "Maison à étage, dort en bas (peur de tomber, manque de force) ; sa fille aide pour les courses ; pas d'aides techniques.", p: 1 },
            { q: "Quelles activités faisiez-vous avant ? Quels sont vos objectifs ?", r: "Très active (natation 3×/semaine, chef de salle en restaurant) ; veut une meilleure qualité de vie et se remuscler.", p: 1 },
            { q: "Quelle est votre couleur préférée ?", r: "Sans intérêt pour le bilan.", p: 3 }
          ] },
          { type: "bilans", titre: "Bilans", consigne: "Choisis les bilans à réaliser, dans l'ordre.", ordre: ["Constat d'attitude et morphostatique", "Paramètres vitaux", "Inspection respiratoire et ampliation", "Auscultation, toux et expectorations", "Dyspnée", "Palpation et douleur", "Bilan musculaire et articulaire", "Tests fonctionnels", "Qualité de vie"], items: [
            { b: "Constat d'attitude et morphostatique", ok: true, r: "Visage asthénique ; antépulsion et enroulement des épaules, hypercyphose dorsale." },
            { b: "Paramètres vitaux", ok: true, r: "FC 89 bpm au saturomètre, 82 au pouls (fiabilité du saturomètre) ; FR 17 ; T° 37,5 °C ; SpO2 96 % ; TA impossible (pas de tensiomètre)." },
            { b: "Inspection respiratoire et ampliation", ok: true, r: "Respiration thoracique nasale, pas de tirage ni de respiration paradoxale ; ampliation 92 − 88 = 4 cm ; CV au Voldyne ± 3750 mL (norme 4000 à 4500).", tests: ["rb_ampli"] },
            { b: "Auscultation, toux et expectorations", ok: true, r: "RAS, murmures vésiculaires partout (Innovair pris avant la séance) ; toux surtout le matin, faibles expectorations (< 30 mL/24 h) translucides à jaunâtres, collantes." },
            { b: "Dyspnée", ok: true, r: "Sadoul (chronique) stade 2 ; échelle numérique (aigu) 6/10.", tests: ["rb_sadoul", "rb_borg"] },
            { b: "Palpation et douleur", ok: true, r: "Diaphragme douloureux, rigidité thoracique ; douleur des pectoraux droits EVA 6/10 surtout à l'inspiration, diminuée en apnée ; petits pectoraux contracturés." },
            { b: "Bilan musculaire et articulaire", ok: true, r: "Quadriceps et moyen fessier gauches 4/5 ; hypoextensibilité pectoraux et trapèzes ; Sorensen 1 min 30, Shirado 20 s ; inclinaison majeur-sol 40 cm D / 44 cm G." },
            { b: "Tests fonctionnels", ok: true, r: "Lever de chaise 30 s : 15 (norme 13) ; TUG 4,1 s ; TM6 623 m (norme 482 m) avec FC 88 → 134, SpO2 96 → 95 %, dyspnée 6 → 8/10 ; marche sur place 2 min : 81 (norme 69) ; 18 montées de step en 30 s.", tests: ["rb_sts", "tug", "rb_tm6", "rb_step"] },
            { b: "Qualité de vie", ok: true, r: "VQ11 = 30/55 : qualité de vie spécifique altérée." },
            { b: "Gazométrie artérielle au cabinet", ok: false, r: "Examen médical invasif, non réalisable par le kiné au cabinet ; ici les résultats n'étaient même pas disponibles." },
            { b: "Score de Glasgow détaillé", ok: false, r: "Patiente consciente et orientée en ambulatoire : pas d'intérêt." }
          ] },
          { type: "choix", titre: "Interpréter", consigne: "Coche les conclusions justes.", src: "rb_rdysp", items: [
            { t: "L'endurance à l'effort est conservée (TM6 au-dessus de la norme).", ok: true },
            { t: "L'auscultation normale exclut tout encombrement à un autre moment de la journée.", ok: false, why: "Elle a pris son bronchodilatateur avant ; elle tousse surtout le matin." },
            { t: "L'hypomobilité thoracique (ampliation 4 cm) et la posture enroulée peuvent augmenter le travail respiratoire.", ok: true },
            { t: "Les facteurs psychosociaux (dépression, kinésiophobie, fibromyalgie) font partie du diagnostic kiné.", ok: true },
            { t: "L'écart FC saturomètre / pouls montre qu'il faut vérifier la fiabilité du saturomètre.", ok: true },
            { t: "Le calcul « ½ paquet × 18 ans = 9 PA » est juste.", ok: false, why: "Elle fume depuis 35 ans : ± 0,5 à 0,75 × 35 = 17 à 26 paquets-années." }
          ] },
          { type: "lecture", titre: "Ce que retient le rapport", html: "<p>Conclusion du rapport : BPCO de stade inconnu (pas d'accès à la spirométrie), dyspnée importante constante, posture en enroulement responsable d'une hypomobilité thoracique et probablement d'une baisse des volumes et d'une hausse du travail respiratoire (diaphragme douloureux, petits pectoraux contracturés) ; endurance musculaire et aérobie conservées ; facteurs psychosociaux importants ; qualité de vie altérée. Les objectifs et le traitement (éducation, renforcement, mobilité thoracique, revalidation) sont détaillés dans les fiches BPCO et techniques.</p>" }
        ] },
      { id: "rb_c3", origine: "cours", src: ["rb_rinsuf"], patient: "rb_pb3", titre: "M. S. J., 78 ans, insuffisance respiratoire hypoxémiante : adapter le bilan à la désaturation", fiche: "Patient de 78 ans hospitalisé (syndrome inflammatoire, néo du plancher buccal, insuffisance respiratoire hypoxémiante), sous lunettes à O2. Réalise les bilans en tenant compte de la désaturation.",
        etapes: [
          { type: "anamnese", titre: "Anamnèse", consigne: "Choisis les questions à poser, dans l'ordre.", items: [
            { q: "Pourquoi êtes-vous hospitalisé ?", r: "Arrivé aux urgences le 19/09 : perte d'appétit, dyspnée au moindre effort depuis une semaine, 3 chutes à domicile ; hospitalisé en oncologie.", p: 1 },
            { q: "Quels sont vos antécédents ?", r: "Diabète de type 2, rétinopathie, hypercholestérolémie, HTA, hernie inguinale, opération d'un néo du plancher buccal.", p: 1 },
            { q: "Quels médicaments prenez-vous ?", r: "Anticoagulant (Clexane), antihypertenseurs, antalgiques dont opioïdes, Lyrica, Medrol (corticoïde), insulines, laxatif.", p: 1 },
            { q: "Avez-vous mal quelque part ?", r: "Épaule droite très douloureuse au moindre mouvement, irradiant jusqu'au coude ; infiltration prévue.", p: 1 },
            { q: "Fumez-vous ?", r: "Sevré depuis 35 ans ; alcool ancien et occasionnel.", p: 2 },
            { q: "Comment vivez-vous ?", r: "Divorcé, vit seul dans une maison à étage, infirmière 2×/jour, pas d'aides techniques ; dormait à l'étage et conduisait.", p: 1 },
            { q: "Quels sont vos objectifs ?", r: "Reconduire ; retourner à la pêche en rivière.", p: 1 },
            { q: "Quel est votre film préféré ?", r: "Sans intérêt.", p: 3 }
          ] },
          { type: "bilans", titre: "Bilans", consigne: "Choisis les bilans à réaliser, dans l'ordre (le patient désature au moindre effort).", ordre: ["Constat d'attitude", "Paramètres vitaux", "Conscience", "Bilan respiratoire et dyspnée", "Cutané-trophique", "Musculaire", "Fonctionnel : transferts et TUG", "Équilibre"], items: [
            { b: "Constat d'attitude", ok: true, r: "Alité semi-assis à 30°, barrières, lunettes à O2, gros pansement à droite du cou." },
            { b: "Paramètres vitaux", ok: true, r: "T° 36,2 ; TA 133/74 ; FR 18 ; FC 90 ; SpO2 93 % sous lunettes." },
            { b: "Conscience", ok: true, r: "Glasgow 15/15, bien orienté.", tests: ["glasgow"] },
            { b: "Bilan respiratoire et dyspnée", ok: true, r: "Lunettes 4 L/min ; respiration thoracique ; Ti/Te 1/2 ; reprend son souffle en parlant ; Sadoul stade 5 ; pas de toux ni d'encombrement ; ampliation 124 − 120 = 4 cm (norme ± 7).", tests: ["rb_sadoul", "rb_ampli"] },
            { b: "Cutané-trophique", ok: true, r: "Peau fine avec hématomes (anticoagulant), peau luisante (cortisone), œdèmes des MI avec godet bilatéral, pas d'hippocratisme, recoloration < 3 s." },
            { b: "Musculaire", ok: true, r: "Quadriceps, moyens fessiers, tibial antérieur, triceps sural 4/5 ; triceps brachial 5/5." },
            { b: "Fonctionnel : transferts et TUG", ok: true, r: "TUG 16 s sous 4 L/min (risque de chute) ; après le test SpO2 79 %, 2 min 30 pour resaturer à 91 % ; lever de chaise 30 s arrêté à 26 s (5 levers).", tests: ["tug", "rb_sts"] },
            { b: "Équilibre", ok: true, r: "Tinetti 16/28 : risque de chute multiplié par 5." },
            { b: "Test de marche de 6 minutes", ok: false, r: "Pas de TM6 : il désature à 79 % après un simple TUG.", tests: ["rb_tm6"] }
          ] },
          { type: "choix", titre: "Remarques des correcteurs", consigne: "Coche les corrections faites sur ce rapport.", src: "rb_rinsuf", items: [
            { t: "Ne pas écrire « EVA » si on n'a pas de réglette : utiliser l'échelle numérique.", ok: true },
            { t: "Reformuler de façon scientifique, sans citer les paroles du patient.", ok: true },
            { t: "Préciser le débit d'O2 de chaque mesure (2 L/min aux paramètres, 4 L/min dans le bilan respi : incohérence).", ok: true },
            { t: "Faire le TM6 malgré la désaturation pour avoir une distance.", ok: false, why: "La désaturation sévère au moindre effort contre-indique le test." }
          ] },
          { type: "lecture", titre: "À retenir", html: "<p>Chez un patient qui désature au moindre effort, on <b>adapte</b> le bilan : pauses entre les tests, surveillance continue de la SpO2, temps de resaturation noté, pas de TM6. Les objectifs du rapport (diminuer la dyspnée d'effort, améliorer l'ampliation, sécuriser les transferts, sevrer l'O2 à long terme, retourner à la pêche) sont repris dans les fiches de pathologie.</p>" }
        ] }
    ]
  };

  // ===================== FICHE 3 : EXAMENS COMPLÉMENTAIRES =====================
  const examens = {
    id: "rb_examens", cell: "respi", titre: "Examens complémentaires : gazométrie, EFR, radiographie, biologie, ECG", court: "Examens complém.",
    statut: "Cours GAZOMÉTRIE, VNI_CAS_GAZO, RECAP, PREMIERS COURS, FONDAM, VOLUMES PULMONAIRES, EFR, Examens-Bilans, fiches radio (ABCDEFG), CR 2024-25 et 2026-27, rapports de stage. Les réglages d'O2 et de ventilation déduits des gazométries sont dans les fiches oxygénothérapie et VNI.",
    resume: [
      "Gazométrie artérielle (radiale, humérale, fémorale) : <b>pH 7,35 à 7,45</b> ; <b>PaCO2 35 à 45 mmHg</b> ; <b>PaO2 80 à 100 mmHg</b> ; <b>HCO3− 22 à 26</b> (20 à 29 selon les supports) mmol/L ; <b>BE 0 ± 2</b> ; SaO2 95 à 99 % ; lactates < 2 mmol/L.",
      "Lecture : (1) pH : acidose ou alcalose ; (2) PaCO2 : va-t-elle dans le sens du trouble (respiratoire) ? (3) HCO3− / BE : métabolique ? (4) compensation : pH normalisé ? (5) oxygénation : PaO2, SaO2, <b>P/F</b> ; (6) lactates, Hb.",
      "Acidose respiratoire : pH ↓, PaCO2 ↑ (hypoventilation) ; compensation rénale lente (HCO3− ↑). Acidose métabolique : pH ↓, HCO3− ↓ ; compensation respiratoire immédiate (hyperventilation, PaCO2 ↓, Kussmaul).",
      "Pour le kiné : une <b>acidose respiratoire</b> (hypercapnique) se traite par la ventilation (BiPAP) ; une hypoxémie avec pH et PaCO2 normaux par O2 ou CPAP ; une acidose métabolique « n'est pas de notre ressort » (on laisse le patient compenser).",
      "Henderson-Hasselbalch : pH = 6,1 + log (HCO3− / 0,03 × PaCO2) : plusieurs gazométries de cours sont incohérentes, ne les apprends pas comme modèles.",
      "SpO2 90 % ≈ PaO2 60 mmHg ; la SpO2 ne remplace pas la gazométrie (pas de PaCO2, ni de pH).",
      "EFR : Vt 500 mL, VRI 2500 à 3000, VRE 1000 à 1500, VR 1000 à 1500, CV ± 4500, CPT 5000 à 6000, CRF 2500 mL. VEMS ≥ 80 % de la théorique ; <b>Tiffeneau VEMS / CVF < 0,70</b> = obstruction ; restriction = CPT < 80 %.",
      "Réversibilité : VEMS + 12 % et + 200 mL après bronchodilatateur (asthme). GOLD 1 à 4 : VEMS ≥ 80, 50 à 79, 30 à 49, < 30 %.",
      "Radio du thorax : <b>ABCDEFG</b> (Airways, Bones, Cardiac, Diaphragm, Effusion, Found, Gastric). Bonne radio : clavicules sur K1, trachée dans l'axe des épineuses. <b>ICT < 0,5</b>.",
      "Atélectasie : opacité, rétraction, médiastin attiré <b>du même côté</b>, coupole ascensionnée. Pneumothorax : hyperclarté sans trame, médiastin refoulé <b>du côté opposé</b>. Épanchement : sinus costo-diaphragmatique comblé (blanc). Emphysème : coupoles aplaties, hyperclarté, cœur en goutte, côtes horizontales.",
      "Biologie : CRP (inflammation), globules blancs (infection), Hb (anémie, polyglobulie), plaquettes, D-dimères (embolie), BNP (cœur), lactates, créatinine. ECG : rythme, FC ; 5 électrodes au scope."
    ],
    pro: [
      { id: "gazo", titre: "1. La gazométrie artérielle : prélèvement et normes", src: ["rb_gazo", "rb_scaillet", "rb_fondam", "rb_vnigazo", "rb_cr2210", "rb_rcol", "rb_lise1502", "rb_fincours"], html:
        `<p>La <b>gazométrie artérielle</b> est un prélèvement de sang <b>artériel</b> (artère radiale le plus souvent, humérale ou fémorale ; ou sur le cathéter artériel en réanimation) analysé immédiatement. Elle seule donne le pH, la PaCO2 et la PaO2 : « Comment programmer une VNI ? En fonction de la gazométrie ! » Le kiné ne la prélève pas mais doit savoir la lire (examen MSP : « bien écrire les normes ou la conclusion »). La gazométrie veineuse donne pH et PCO2 utiles, mais pas une PaO2 interprétable.</p>
        ${T([
          ["pH", "7,35 à 7,45", "< 7,35 acidémie ; > 7,45 alcalémie ; < 6,80 ou > 7,80 incompatibles avec la vie."],
          ["PaCO2", "35 à 45 mmHg", "Reflet de la ventilation alvéolaire : > 45 hypercapnie (hypoventilation), < 35 hypocapnie (hyperventilation)."],
          ["PaO2", "80 à 100 mmHg (baisse avec l'âge)", "< 80 hypoxémie ; < 60 seuil d'insuffisance respiratoire ; < 55 retentissement tissulaire."],
          ["SaO2", "95 à 99 % (jamais 100 %)", "Saturation de l'Hb mesurée dans le sang artériel."],
          ["HCO3−", "22 à 26 mmol/L (20 à 29 dans le rapport Collier)", "Composante métabolique (rein) : ↑ alcalose métabolique ou compensation d'une acidose respiratoire ; ↓ acidose métabolique."],
          ["BE (excès de base)", "0 ± 2 mmol/L", "Négatif = acidose métabolique (déficit en bases) ; positif = alcalose métabolique ou compensation rénale."],
          ["Lactates", "< 2 mmol/L (0,3 à 1,3 dans le rapport Collier)", "↑ = métabolisme anaérobie (hypoxie, choc, hypoperfusion) ; ils ne mesurent pas l'hypoxémie."],
          ["Hb", "14 à 18 g/dL (homme), un peu moins chez la femme", "Anémie : transport de l'O2 ↓ ; baisse brutale : saignement ?"],
          ["P/F (PaO2 / FiO2)", "± 400 à 500", "< 300 : atteinte des échanges (SDRA selon Berlin : 200 à 300 léger, 100 à 200 modéré, < 100 sévère)."]
        ], ["Paramètre", "Norme", "Interprétation"])}
        <p><b>Rapport P/F</b> (appelé « PIF » dans les cours) : PaO2 divisée par la FiO2 en fraction. Exemple du rapport de stage : PaO2 78 mmHg sous FiO2 40 % → 78 / 0,4 = 195 = « ARDS modéré ». Cas Brady : « regarder la FiO2 (60 %) pour le rapport PIF ». Sans gazométrie, le rapport SpO2 / FiO2 peut approcher (seuil < 315 cité dans un cours).</p>
        <p><b>Autres valeurs</b> (cours de réa) : SvO2 (veineuse mêlée) ± 70 à 75 % ; différence artério-veineuse en O2 (DAV) 4 à 6 mL d'O2 / 100 mL de sang ; [H+] = 40 nmol/L à pH 7,40 (80 à pH 7,10, 20 à pH 7,70) : petite variation de pH = grosse variation d'acidité.</p>
        <p><b>Tampons</b> : le système bicarbonate (CO2 + H2O ⇌ H2CO3 ⇌ H+ + HCO3−) est le principal. <b>Henderson-Hasselbalch</b> : pH = 6,1 + log (HCO3− / (0,03 × PaCO2)) ; le pH reste normal tant que le rapport HCO3− / (0,03 × PaCO2) reste ± 20 (24 / 1,2).</p>
        <p><b>Deux régulateurs</b> : le poumon élimine le CO2 (réponse en quelques minutes, « instantanée ») ; le rein élimine les H+ et réabsorbe ou fabrique les HCO3− (réponse lente : début en quelques heures, efficace en 24 h à plusieurs jours selon les supports).</p>` },
      { id: "acidbase", titre: "2. Les quatre troubles acido-basiques et leur compensation", src: ["rb_gazo", "rb_fondam", "rb_fincours", "rb_scaillet", "rb_recap", "rb_lise1"], html:
        `${T([
          ["<b>Acidose respiratoire</b>", "↓", "↑ (primitif)", "↑ si compensée (rein, lent)", "Hypoventilation : BPCO, épuisement, sédation / opiacés, neuro-musculaire, obésité, obstruction, cage thoracique."],
          ["<b>Alcalose respiratoire</b>", "↑", "↓ (primitif)", "↓ si compensée", "Hyperventilation : stress, douleur, anxiété (spasmophilie), hypoxémie (pneumopathie, OAP, embolie), fièvre, ventilateur trop réglé."],
          ["<b>Acidose métabolique</b>", "↓", "↓ (compensation immédiate, Kussmaul)", "↓ (primitif), BE négatif", "Acidocétose diabétique, acidose lactique (choc), insuffisance rénale, diarrhées, intoxications (aspirine, méthanol, éthylène glycol)."],
          ["<b>Alcalose métabolique</b>", "↑", "↑ (hypoventilation compensatrice, limitée)", "↑ (primitif), BE positif", "Vomissements, aspiration gastrique, diurétiques (furosémide), excès de bicarbonates."]
        ], ["Trouble", "pH", "PaCO2", "HCO3− / BE", "Causes citées"])}
        <p><b>Règle</b> : le paramètre <b>primitif</b> est celui qui explique le sens du pH ; le paramètre de <b>compensation</b> varie dans le <b>même sens</b> que le primitif pour ramener le rapport vers 20.</p>
        <ul><li><b>Non compensé</b> : pH anormal, l'autre paramètre est normal.</li>
        <li><b>Partiellement compensé</b> : pH encore anormal, mais l'autre paramètre a commencé à varier.</li>
        <li><b>Compensé</b> : pH revenu dans les normes (souvent du côté du trouble primitif : 7,35 à 7,40 pour une acidose), les deux paramètres sont anormaux. Exemple : BPCO chronique avec PaCO2 élevée, HCO3− élevés et pH normal : « BPCO qui va bien, on ne fait rien (bicarbonates élevés car habitué à compenser) ».</li>
        <li><b>Mixte</b> : les deux composantes poussent dans le même sens (ex. PaCO2 ↑ et HCO3− ↓ : acidose mixte, arrêt cardio-respiratoire).</li></ul>
        <p>La compensation ne dépasse pas la normale : un pH alcalin chez un patient en hypercapnie traite plutôt une correction trop rapide (ventilation excessive d'un patient qui avait déjà compensé) qu'une « surcompensation ».</p>
        <p><b>Conséquences cliniques</b> : l'acidose déprime le système nerveux central (asthénie, léthargie, coma ; carbonarcose si l'acidose est hypercapnique aiguë) et favorise les troubles du rythme ; l'alcalose irrite le SNC (paresthésies, crampes, tétanie, vertiges).</p>` },
      { id: "lecture", titre: "3. Lire une gazométrie pas à pas, et ce que le kiné en fait", src: ["rb_gazo", "rb_vnigazo", "rb_recap", "rb_mode", "rb_lise1", "rb_cr2210", "rb_cr1911"], html:
        `<ol><li><b>Contexte</b> : patient, pathologie (BPCO ?), FiO2 et interface au moment du prélèvement, ventilation (spontanée, VNI, invasive), heure (tendance par rapport à la précédente).</li>
        <li><b>pH</b> : < 7,35 acidose, > 7,45 alcalose, normal (compensé ou rien).</li>
        <li><b>PaCO2</b> : si elle explique le pH (↑ avec acidose, ↓ avec alcalose) → <b>respiratoire</b>.</li>
        <li><b>HCO3− et BE</b> : s'ils expliquent le pH (↓ avec acidose, ↑ avec alcalose) → <b>métabolique</b>.</li>
        <li><b>Compensation</b> : l'autre paramètre a-t-il bougé dans le même sens ? pH normalisé ?</li>
        <li><b>Oxygénation</b> : PaO2, SaO2, P/F en tenant compte de la FiO2 ; hypoxémie ? hyperoxie (PaO2 trop haute chez un BPCO) ?</li>
        <li><b>Retentissement</b> : lactates (hypoxie tissulaire), Hb (anémie, saignement).</li>
        <li><b>Conclusion écrite</b> (ce que demande le jury) et <b>conduite</b>.</li></ol>
        ${T([
          ["Acidose respiratoire (pH < 7,35, PaCO2 > 45)", "Il faut augmenter la ventilation minute : BiPAP / VNI (principale indication : exacerbation de BPCO en acidose hypercapnique), désencombrer, réveiller et stimuler, verticaliser ; à défaut ballon de réanimation (augmenter FR et Vt). Détails : fiche VNI."],
          ["Hypoxémie avec pH et PaCO2 normaux", "Oxygène (augmenter le débit ou changer d'interface) ou <b>CPAP</b> (OAP, SDRA sans hypercapnie, atélectasie)."],
          ["Hypercapnie compensée (pH normal, HCO3− ↑)", "Pas d'urgence ventilatoire : BPCO habitué ; surveiller, ne pas suroxygéner."],
          ["Acidose métabolique", "« Pas de notre ressort » : le patient compense en hyperventilant ; ne pas toucher au ventilateur, ne pas l'empêcher d'hyperventiler ; traitement médical de la cause."],
          ["Alcalose respiratoire", "Chercher la cause (stress, douleur, hypoxémie) ; sous ventilateur : ventilation trop importante."],
          ["Hyperoxie chez un BPCO (PaO2 très haute, PaCO2 ↑)", "Baisser l'O2 (cible SpO2 88 à 92 %)."]
        ], ["Lecture", "Conduite (selon les cours)"])}
        <p>« Il faut d'abord ventiler le patient pour faire baisser le CO2 : on joue sur le <b>volume courant</b> plutôt que sur l'hyperventilation » (cas de désaturation au bloc). Les réglages (IPAP, PEP, Vt 6 à 8 mL/kg PCI…) sont dans la fiche VNI et ventilation.</p>` },
      { id: "exos", titre: "4. Gazométries des cours, corrigées", src: ["rb_mode", "rb_vnigazo", "rb_recap", "rb_cr2811", "rb_cr2703", "rb_lise1502", "rb_rcol", "rb_lise2504", "rb_lise1804", "rb_trame", "rb_cr1211", "rb_cr2210", "rb_cr1911", "rb_cr1303", "rb_cr1704", "rb_cr2609", "rb_cr0310"], html:
        `<p>Valeurs dans l'ordre pH / PaCO2 / PaO2 / (SaO2) / HCO3− sauf mention ; conclusion telle que donnée par le prof ou le CR.</p>
        ${T([
          ["PREMIERS COURS", "pH 7,28 ; PaCO2 55", "Acidose respiratoire (petite) : VNI oui."],
          ["PREMIERS COURS", "pH 7,40 ; PaCO2 70", "pH normal : compensé, VNI non."],
          ["PREMIERS COURS", "pH 7,36 ; PaCO2 57", "Compensé : VNI non."],
          ["PREMIERS COURS", "pH 7,25 ; PaCO2 80", "Acidose respiratoire : VNI oui."],
          ["PREMIERS COURS", "pH 7,25 ; PaCO2 40", "Acidose métabolique : « pas de notre ressort », on peut guider le patient à hyperventiler."],
          ["VNI_CAS_GAZO 1", "7,27 / 60 / 78 / 88 % / 33", "Acidose respiratoire (partiellement compensée) : BiPAP."],
          ["VNI_CAS_GAZO 2", "7,35 / 38 / 55 / 80 % / 28", "Hypoxémie sans hypercapnie (SDRA) : O2 ou CPAP."],
          ["VNI_CAS_GAZO 3", "7,40 / 80 / 80 / 93 % / 29", "Donné « compensé » (valeurs incohérentes, voir chapitre 5)."],
          ["CR 28/11/2024 (RECAP)", "7,28 / 78 / 58 / 33", "Acidose hypercapnique : BiPAP."],
          ["CR 28/11/2024 (RECAP)", "7,40 / 55 / 56 / 29", "Hypoxémie sans acidose : CPAP."],
          ["CR 28/11/2024 (RECAP)", "7,42 / 92 / 88 / 35", "BPCO qui va bien (compensé) : on ne fait rien."],
          ["CR 26/09/2024 (75 kg)", "7,22 / 60 / 60 / 85 % / 39", "Acidose respiratoire hypercapnique : VNI."],
          ["CR 03/10/2024 (OAP)", "7,40 / 45 / 50 / 85 %, FC 110, TA 160/110", "Hypoxémie avec pH et PaCO2 normaux, probable OAP : asseoir, CPAP (pas de VNI)."],
          ["CR 27/03/2025", "7,48 / 29 / 80 / 29", "Alcalose respiratoire (stress possible)."],
          ["CR 27/03/2025", "7,35 / 90 / 120 / 35", "BPCO qui a reçu trop d'O2 (vasoconstriction hypoxique levée, effet Haldane) : baisser l'O2."],
          ["CR 27/03/2025 (AI 7, PEP 5, Vt 1 L, FR 25)", "6,80 / 25 / 80 / 10", "Acidose métabolique (diabétique) : il hyperventile pour compenser, ne rien bouger au respirateur."],
          ["CR 12/03/2025 (60 kg PCI)", "7,22 / 68 / 60 / 85 % / 29", "Acidose respiratoire non compensée ; la VM agit sur le CO2 ; pour la SpO2 : FiO2 et PEEP."],
          ["CR 17/04/2025 (BPCO IV)", "7,26 / 72 / 50 / 80 %, BE −4, HCO3− 38", "Acidose respiratoire, hypoxémie ; SpO2 100 % sous FiO2 100 % est trop haute (viser 88 à 92 %)."],
          ["CR 17/04/2025 (6e cas)", "« 6,27 » / 20 / 60 / 98 % / 10", "Acidose métabolique avec hyperventilation compensatrice : ne rien faire."],
          ["Cas Brady (15/02/2024), 1re", "7,27 / 57 / 173, HCO3− 26,2, Hb 12,6, lactates 3,1", "Acidose respiratoire, PaO2 trop élevée (hyperoxie)."],
          ["Cas Brady, 2e", "7,42 / 52 / 59, HCO3− 31,5, Hb 10,9, lactates 0,7", "En train de compenser (bicarbonates ↑) ; Hb qui baisse : saignement possible."],
          ["Rapport de stage (13/02)", "7,30 / 74 / 78, BE 7,2, HCO3− 36,4, lactates 0,5, FiO2 40 % (P/F 195)", "Acidose respiratoire non compensée selon le rapport (HCO3− déjà élevés : partiellement compensée) ; ARDS modéré."],
          ["Désaturation au bloc (25/04/2024), 1re", "7,34 / 56 / 39, BE 6,2, HCO3− 33,7", "BPCO en légère hypercapnie et acidose, mais le plus inquiétant est la PaO2."],
          ["Désaturation au bloc, après ventilation", "7,46 / 46 / 71", "On l'a fait ventiler, peut-être trop (pH à tendance alcaline) : jouer sur le Vt."],
          ["18/04/2024", "7,36 / 29 / 64 sous lunettes", "Hypoxémie sans hypercapnie : CPAP."],
          ["Trame (Lise)", "7,28 / 58 / 60 / 87 % / 27, BE −2, lunettes 6 L/min", "Acidose respiratoire : augmenter l'O2 ou changer de matériel, désencombrer, BiPAP (sinon ballon)."],
          ["CR 22/10/2026 (BPCO stade 3, GCS 9)", "7,15 / 88 / 56 / 82 % / 37", "Acidose respiratoire sévère ; VNI puis intubation."],
          ["CR 19/11/2026 (BPCO stade 4, GCS 3)", "7,10 / 95 / 60 / 80 % / 35, BE 2", "Acidose respiratoire sévère, critère d'intubation (GCS 3)."],
          ["CR 12/11/2026 (BPCO GOLD 4, 63 ans)", "7,25 / 75 / 52 / 84 % / 32", "Acidose respiratoire partiellement compensée avec hypoxémie (le CR note « acidose ? »)."]
        ], ["Source", "Valeurs", "Conclusion du cours"])}
        <p><b>Exercices sans correction</b> (fin de cours) : (a) 7,32 / 29 / HCO3− 16 / BE −6 ; (b) 7,30 / 55 / 28 / BE +3 ; (c) 7,46 / 50 / 32 / BE +5 ; (d) 7,50 / 30 / 23 / BE 0 ; (e) 7,20 / 60 / 16 / BE −10. Lecture par la méthode (proposition, à valider) : (a) acidose métabolique partiellement compensée ; (b) acidose respiratoire, début de compensation ; (c) alcalose métabolique avec compensation respiratoire ; (d) alcalose respiratoire non compensée ; (e) acidose mixte (respiratoire et métabolique).</p>` },
      { id: "incoh", titre: "5. Gazométries incohérentes : vérifier avec Henderson-Hasselbalch", src: ["rb_fondam", "rb_vnigazo", "rb_recap", "rb_cr1704", "rb_cr2703"], html:
        `<p>Avec pH = 6,1 + log (HCO3− / (0,03 × PaCO2)), on peut vérifier qu'un trio pH / PaCO2 / HCO3− est possible. Plusieurs exemples de cours ne le sont pas : ils servent à travailler le raisonnement, pas à mémoriser des valeurs.</p>
        ${T([
          ["VNI gazo 2 : pH 7,35, PaCO2 38, HCO3− 28", "≈ 7,49"],
          ["VNI gazo 3 : pH 7,40, PaCO2 80, HCO3− 29", "≈ 7,18 : ce n'est pas « compensé »"],
          ["BPCO IV : pH 7,20, PaCO2 76, HCO3− 35", "≈ 7,29"],
          ["75 kg : pH 7,22, PaCO2 60, HCO3− 39", "≈ 7,44"],
          ["RECAP : pH 7,25, PaCO2 65, HCO3− 39", "≈ 7,40"],
          ["pH 7,48, PaCO2 29, HCO3− 29", "≈ 7,62"],
          ["pH 7,35, PaCO2 90, HCO3− 35", "≈ 7,21"],
          ["pH 6,80, PaCO2 25, HCO3− 10", "≈ 7,22"],
          ["CR 17/04/2025 : pH 6,27, PaCO2 20, HCO3− 10", "≈ 7,32 (sans doute 7,27) ; et une SaO2 de 98 % avec une PaO2 de 60 contredit la règle 90 % ≈ 60 mmHg"],
          ["CR 17/04/2025 : BE −4 avec HCO3− 38", "Un HCO3− élevé va avec un BE positif"]
        ], ["Gazométrie du cours", "pH calculé"])}
        <p>Autre impossibilité relevée : « pH 6,4 / PaCO2 27 / HCO3− 16 compensée » (un pH de 6,4 n'est ni compensé ni compatible avec la vie).</p>` },
      { id: "satur", titre: "6. Saturométrie : SpO2, SaO2 et leurs limites", src: ["rb_lise1", "rb_bilans", "rb_scaillet", "rb_trame", "rb_cr26v"], html:
        `<ul><li><b>SpO2</b> (pulsée, saturomètre) ≠ <b>SaO2</b> (gazométrie) : écart habituel de ± 2 à 3 % ; la SaO2 n'atteint jamais 100 % (le sang des veines bronchiques et de Thébésius rejoint le sang artérialisé).</li>
        <li>Correspondance utile : SpO2 90 % ≈ PaO2 60 mmHg (P90) ; sur le plateau de la courbe, de grosses variations de PaO2 changent peu la SpO2 (une SpO2 à 100 % ne dit pas si la PaO2 est à 100 ou à 300 mmHg).</li>
        <li>Cibles : 94 à 98 % (96 à 98 % dans certains supports), 88 à 92 % chez le BPCO.</li>
        <li><b>Délais</b> (cours de réa) : temps de réponse du capteur ± 10 s ; il faut ± 30 s pour voir une resaturation et ± 100 s pour qu'une désaturation apparaisse : attendre avant de conclure à l'effet d'un changement.</li>
        <li>Limites : mauvaise perfusion périphérique, froid, mouvement, vernis, <b>CO</b> (la carboxyhémoglobine est lue comme de l'oxyhémoglobine : SpO2 faussement normale), méthémoglobine. Elle ne dit rien de la PaCO2 ni du pH : « un patient peut être bien saturé et en carbonarcose » (sous O2).</li></ul>` },
      { id: "efr", titre: "7. EFR et spirométrie : volumes", src: ["rb_vol", "rb_efr", "rb_bilans", "rb_crombin", "rb_duprez", "rb_fbpco", "rb_bk2"], html:
        `<p>Les <b>épreuves fonctionnelles respiratoires</b> mesurent les volumes et les débits. Le <b>spiromètre</b> mesure les volumes mobilisables ; les volumes non mobilisables (VR, donc CRF et CPT) demandent la <b>pléthysmographie</b> (cabine) ou la <b>dilution à l'hélium</b> (qui sous-estime en cas d'air piégé non communiquant). La DLCO mesure la diffusion (± 25 mL/min/mmHg). Valeurs exprimées en % de la théorique (âge, sexe, taille, origine). « L'EFR suggère, elle ne pose pas seule le diagnostic. »</p>
        ${T([
          ["Vt (volume courant)", "± 500 mL (7 à 10 mL/kg PCI)", "Volume d'un cycle de repos."],
          ["VRI (volume de réserve inspiratoire)", "2500 à 3000 mL", "Inspiré en plus après une inspiration normale."],
          ["VRE (volume de réserve expiratoire)", "1000 à 1500 mL", "Expiré en plus après une expiration normale."],
          ["VR (volume résiduel)", "1000 à 1500 mL", "Reste après une expiration maximale (non mobilisable)."],
          ["CI (capacité inspiratoire)", "Vt + VRI ± 3000 à 3500 mL", "↓ en cas d'hyperinflation."],
          ["CRF (capacité résiduelle fonctionnelle)", "VRE + VR ± 2500 mL (± 50 % CPT)", "Position d'équilibre ; ↑ dans l'obstruction, ↓ dans la restriction et en décubitus, chez l'obèse."],
          ["CV (capacité vitale)", "Vt + VRI + VRE ± 4000 à 4500 mL (± 80 % CPT)", "Volume mobilisable maximal ; CVF si expiration forcée."],
          ["CPT (capacité pulmonaire totale)", "CV + VR ± 5000 à 6000 mL", "Critère du syndrome restrictif (< 80 %)."]
        ], ["Volume", "Norme", "Définition / variations"])}
        <p><b>Réaliser une spirométrie</b> : patient assis, pince-nez, embout bien serré ; respiration calme, puis inspiration maximale jusqu'à la CPT, puis expiration la plus forte, la plus rapide et la plus longue possible (au moins 6 s) ; au moins 3 essais reproductibles. Le pneumotachographe est l'appareil le plus fiable. Contre-indications relatives : pneumothorax récent, chirurgie récente, hémoptysie, instabilité cardiaque (complément hors cours).</p>
        <p><b>Interprétation des volumes</b> : obstruction = VR, CRF et parfois CPT augmentés (distension), rapport VR / CPT ↑ ; restriction = CPT < 80 %, CV ↓, VR ↓ ou normal. Le Voldyne au lit donne une estimation de la CV inspiratoire (ex. ± 3750 mL dans un rapport).</p>` },
      { id: "debits", titre: "8. Débits, courbe débit-volume et interprétation", src: ["rb_efr", "rb_vol", "rb_fbpco", "rb_crombin", "rb_bilans", "rb_bk2"], html:
        `${T([
          ["VEMS (FEV1)", "Volume expiré pendant la 1re seconde d'une expiration forcée ; ± 3500 à 4000 mL chez l'adulte jeune ; normal ≥ 80 % de la théorique ; ↓ dans l'obstruction (et un peu dans la restriction)."],
          ["Tiffeneau = VEMS / CV (ou CVF)", "Normal ≥ 0,75 à 0,80 (diminue avec l'âge) ; <b>< 0,70</b> = obstruction (critère GOLD, après bronchodilatateur)."],
          ["DEP (débit expiratoire de pointe, peak flow)", "Débit maximal en début d'expiration forcée ; reflète les gros troncs ; mesuré au débitmètre de pointe (meilleur de 3), ± 500 à 600 L/min chez l'homme jeune ; surveillance de l'asthme. Ce n'est pas le VEMS."],
          ["DEM 75, 50, 25 et DEM 25-75", "Débits à 75, 50, 25 % de la CV restante ; DEM 25-75 (débit médian) sensible aux petites voies (atteinte précoce du fumeur)."],
          ["VMM (ventilation maximale minute)", "Estimée à VEMS × 35 à 40."]
        ], ["Débit", "Définition et normes"])}
        <p><b>Courbe débit-volume</b> : en haut l'expiration (pic rapide = DEP, puis descente linéaire), en bas l'inspiration (demi-cercle).</p>
        <ul><li><b>Obstruction</b> : courbe expiratoire creusée, <b>concave vers le haut</b> ; légère (seule la fin de courbe est creusée), modérée (débits et volumes baissent), sévère (effondrement des débits, courbe aplatie).</li>
        <li><b>Restriction</b> : courbe de forme normale mais <b>plus étroite</b> (volume ↓) : « bons débits, mauvais volumes ».</li>
        <li>Une courbe <b>inspiratoire</b> aplatie oriente vers une obstruction extra-thoracique (voies aériennes supérieures).</li></ul>
        <p><b>Test de réversibilité</b> : VEMS avant et 15 à 20 min après un bronchodilatateur ; réversible si gain <b>> 12 % et > 200 mL</b> (asthme) ; la BPCO est peu ou pas réversible. ${W("Deux supports décrivent une inhalation d'allergène (aspirine) avant le bronchodilatateur : c'est un test de provocation, pas le test de réversibilité.")}</p>
        <p><b>Classification GOLD</b> de l'obstruction (Tiffeneau < 0,70) : GOLD 1 léger VEMS ≥ 80 % ; GOLD 2 modéré 50 à 79 % ; GOLD 3 sévère 30 à 49 % ; GOLD 4 très sévère < 30 %. Courbe de <b>Fletcher</b> : déclin du VEMS avec l'âge, accéléré chez le fumeur sensible ; l'arrêt du tabac ralentit le déclin (il ne récupère pas ce qui est perdu).</p>
        <p>Exemple d'un rapport : Tiffeneau 30 % (norme 75 %), VEMS 40 % (norme 80 %), résistances à 204 % de la norme, scanner : emphysème bilatéral.</p>` },
      { id: "radio", titre: "9. Radiographie du thorax : lecture systématique ABCDEFG", src: ["rb_acro", "rb_cr1211", "rb_cr1911", "rb_duprez", "rb_respi3", "rb_fbpco", "rb_cr0310", "rb_cr2703", "rb_lamotte"], html:
        `<p><b>Conventions</b> : cliché de face (postéro-antérieur debout, ou antéro-postérieur au lit en réa : le cœur paraît plus gros). La <b>droite du patient est à gauche de l'image</b>. Noir = air (radio-transparent), blanc = os, liquide, tissu dense. <b>Critères d'une bonne radio</b> : clavicules superposées aux premières côtes (K1), trachée dans le prolongement des épineuses cervicales (épineuses au milieu des têtes claviculaires : pas de rotation), inspiration suffisante.</p>
        ${T([
          ["<b>A</b> Airways", "Trachée (noire, centrée), carène, bronches souches (droite verticale, gauche horizontale à cause du cœur), parenchyme : foyers (haut, moyen, bas). Trachée déviée : du même côté si atélectasie, du côté opposé si pneumothorax ou gros épanchement."],
          ["<b>B</b> Bones", "Clavicules, côtes (fractures, surtout après réanimation cardio-pulmonaire ou traumatisme), sternum, scapulas (ne pas confondre leur bord avec un pneumothorax), têtes humérales, vertèbres. Côtes horizontales = distension."],
          ["<b>C</b> Cardiac", "Silhouette cardiaque et médiastin ; <b>index cardio-thoracique</b> = largeur du cœur / largeur du thorax, <b>< 0,5</b> (au-delà : cardiomégalie : insuffisance cardiaque, HTA chronique) ; cœur en goutte (vertical, étroit) = emphysème ; crosse aortique calcifiée."],
          ["<b>D</b> Diaphragm", "Coupoles en dôme ; <b>droite plus haute</b> que la gauche (foie) ; insertion K6 à K12 ; angle costo-diaphragmatique normalement aigu et noir. Aplatissement = emphysème (ou inspiration bloquée) ; coupole ascensionnée = paralysie phrénique, atélectasie, distension abdominale, post-opératoire abdominal."],
          ["<b>E</b> Effusion", "Épanchement : sinus costo-diaphragmatique comblé, blanc, ligne bordante concave (le liquide s'accumule en bas, au maximum en postérieur chez le patient debout). Angles flous : épanchement ou atélectasie basale → échographie pour trancher."],
          ["<b>F</b> Found (Field, Forme)", "Matériel : sonde d'intubation (extrémité ± 2 à 3 cm au-dessus de la carène ; trop bas = intubation sélective droite), trachéotomie, voie centrale (sous-clavière ou jugulaire jusqu'à l'oreillette droite), drain thoracique, sonde gastrique, électrodes, pacemaker, fils de sternotomie, masque de VNI, câbles, ECMO."],
          ["<b>G</b> Gastric", "Poche à air gastrique : tache noire sous la coupole gauche (patient debout)."]
        ], ["Lettre", "Ce qu'on regarde"])}
        <p>La lecture structurée sert au kiné à repérer ce qui guide le traitement (zone à ventiler, encombrement, épanchement, drain, matériel) et à suivre l'évolution d'un jour à l'autre (radio quotidienne en réanimation). Hauteur du poumon : ± 20 cm (plus de 25 cm évoque une distension).</p>` },
      { id: "signes", titre: "10. Les grands signes radiologiques", src: ["rb_cr1911", "rb_duprez", "rb_respi3", "rb_fbpco", "rb_cr2703", "rb_rzam", "rb_cr1211", "rb_lamotte", "rb_cr2409"], html:
        `${T([
          ["<b>Atélectasie</b>", "Opacité (blanc) d'un segment, d'un lobe ou d'un poumon qui se rétracte : <b>médiastin et trachée attirés du même côté</b> (homolatéral), coupole ascensionnée, côtes rapprochées.", "Bouchon muqueux, compression (obésité, anesthésie, chirurgie abdominale, déclive), hypoventilation ; effet shunt."],
          ["<b>Condensation / pneumonie</b>", "Opacité dense, souvent systématisée (lobaire, triangulaire), avec <b>bronchogramme aérique</b> (bronches noires visibles dans le blanc), sans rétraction. Pneumonie franche lobaire : « nuages blancs ».", "Infection ; rapport de stage : condensation du lobe supérieur droit avec bronchogramme aérique au scanner."],
          ["<b>Signe de la silhouette</b>", "Une opacité au contact du cœur ou du diaphragme efface son bord : elle est dans le même plan (ex. lobe moyen et bord droit du cœur, lingula et bord gauche) (complément hors cours).", "Localiser l'opacité."],
          ["<b>Épanchement pleural</b>", "Comblement du sinus, opacité déclive à bord supérieur concave ; gros épanchement : médiastin refoulé du côté opposé.", "Liquide (pleurésie, insuffisance cardiaque) ; échographie pour confirmer."],
          ["<b>Pneumothorax</b>", "<b>Hyperclarté sans trame vasculaire</b> en périphérie, ligne pleurale (bord du poumon) décollée de la paroi ; compressif : médiastin <b>refoulé du côté opposé</b>, coupole abaissée.", "Air dans la plèvre ; drain (introduit au bord supérieur de la côte inférieure)."],
          ["<b>OAP</b>", "Cardiomégalie et épanchement (cours) ; opacités bilatérales péri-hilaires « en ailes de papillon » et redistribution vasculaire vers les sommets (complément hors cours).", "Insuffisance cardiaque gauche ; SDRA : opacités bilatérales sans cardiomégalie obligatoire."],
          ["<b>Distension / emphysème</b>", "Hyperclarté, coupoles <b>aplaties</b>, côtes horizontales, espaces intercostaux élargis, poumon haut (> 25 cm), cœur en goutte, médiastin affiné, bulles, angle costo-diaphragmatique ouvert.", "Air trapping, PEP intrinsèque."],
          ["<b>Paralysie phrénique</b>", "Coupole surélevée du côté paralysé (ne pas confondre avec un épanchement ou un hémothorax).", "Bloc anesthésique interscalénique (chirurgie de l'épaule), lésion C3-C4-C5, chirurgie cardiaque."],
          ["<b>Fibrose / infiltrat</b>", "Opacités réticulaires ou en verre dépoli (scanner), poumons petits.", "Pneumopathie interstitielle, COVID."]
        ], ["Signe", "Aspect", "Signification"])}
        <p><b>Retenir le sens du médiastin</b> (CR 19/11/2026) : l'atélectasie <b>tire</b> (shift homolatéral, dépression), le pneumothorax et le gros épanchement <b>poussent</b> (shift controlatéral).</p>
        ${W("Sinus et emphysème : un cours cite l'« effacement des sinus » parmi les signes d'emphysème, d'autres parlent d'angle « ouvert » ou « augmenté ». L'effacement (comblement blanc) du sinus évoque d'abord un épanchement ; l'emphysème donne un angle ouvert par aplatissement des coupoles.")}` },
      { id: "echo", titre: "11. Scanner et échographie pulmonaire", src: ["rb_cr2703", "rb_rzam", "rb_cr1911", "rb_bilans"], html:
        `<p><b>Scanner thoracique (CT)</b> : coupes fines ; précise ce que la radio suggère (condensation, verre dépoli, emphysème, bulles, bronchectasies, nodules, épanchement, ganglions) ; <b>angioscanner</b> (avec produit de contraste) pour l'embolie pulmonaire. Exemple : « condensation systématisée du lobe supérieur droit avec bronchogramme aérique, infiltrats en verre dépoli disséminés » (pneumopathie bilatérale, rapport de stage).</p>
        <p><b>Échographie pleuro-pulmonaire</b> : au lit, sans irradiation ; distingue un <b>épanchement</b> (zone anéchogène, noire) d'une atélectasie ou d'une condensation basale quand les angles sont flous sur la radio ; repère un pneumothorax (absence de glissement pleural) et l'œdème interstitiel (lignes B) (détails hors cours). Elle fait partie des examens acceptés pour les opacités bilatérales du SDRA (définition de Berlin). Échographie cardiaque / ETO : fonction cardiaque (FE), valves.</p>` },
      { id: "bio", titre: "12. Biologie utile en respiratoire", src: ["rb_bilans", "rb_scaillet", "rb_fbpco", "rb_lise1502", "rb_rcol", "rb_cr1211"], html:
        `${T([
          ["CRP", "< 6 mg/L (< 5 selon les labos)", "↑ inflammation, infection ; suivre son évolution."],
          ["Globules blancs", "4000 à 10 000 /mm³", "↑ infection (pneumonie, surinfection) ; ↓ immunodépression."],
          ["Globules rouges / Hb / hématocrite", "Hb 14 à 18 g/dL (homme), un peu moins chez la femme", "Anémie (transport d'O2 ↓, dyspnée, tachycardie) ; polyglobulie (Hb > 18 homme, > 16 femme) dans l'hypoxémie chronique ; baisse brutale : saignement."],
          ["Plaquettes", "150 000 à 400 000 /mm³", "↓ risque hémorragique (prudence avec les techniques et l'aspiration)."],
          ["Coagulation (INR, TCA), anticoagulants", "", "Risque hémorragique : hématomes, hémoptysie, aspiration prudente."],
          ["D-dimères", "", "Normaux : embolie peu probable ; élevés : non spécifiques (angioscanner)."],
          ["BNP / NT-proBNP (complément hors cours)", "", "↑ insuffisance cardiaque (dyspnée cardiaque)."],
          ["Lactates", "< 2 mmol/L", "↑ hypoperfusion, hypoxie tissulaire, choc."],
          ["Ionogramme, créatinine, urée", "", "Fonction rénale (compensation acido-basique), potassium (troubles du rythme), déshydratation."],
          ["Glycémie", "", "Diabète, corticoïdes, acidocétose (acidose métabolique)."],
          ["Hémocultures, ECBC (examen des crachats)", "", "Germe en cause ; prélever les crachats bien profonds (rôle du kiné)."],
          ["Albumine, état nutritionnel", "", "Dénutrition du BPCO (pronostic)."]
        ], ["Paramètre", "Normes (indicatives)", "Intérêt"])}
        <p>Les normes de biologie sont des repères des cours de bilan ; les laboratoires donnent leurs propres valeurs de référence.</p>` },
      { id: "ecg", titre: "13. ECG et monitoring cardiaque", src: ["rb_trans", "rb_bilans", "rb_pnrepsi", "rb_cr2210", "rb_lamotte"], html:
        `<p>L'<b>ECG</b> enregistre l'activité électrique du cœur : rythme (sinusal ou non), FC, troubles du rythme (fibrillation auriculaire, tachycardie), signes d'ischémie, surcharge droite (cœur pulmonaire, embolie). Le kiné regarde surtout le <b>scope</b> pendant la séance : FC, rythme, apparition d'extrasystoles ou d'une arythmie à l'effort ou pendant une technique (critère d'arrêt).</p>
        <p><b>Électrodes du scope à 5 brins</b> (cours transversal : rouge sous la clavicule droite, jaune à gauche, noir et vert en bas, blanc au centre ; répartition noir / vert précisée en complément hors cours) : <b>rouge</b> sous la clavicule droite, <b>jaune</b> sous la clavicule gauche, <b>vert</b> en bas à gauche, <b>noir</b> en bas à droite, <b>blanc</b> au centre (précordial) ; 3 brins (rouge, jaune, vert) ou 12 dérivations pour l'ECG complet. Sur la radio, on voit les électrodes dans la lettre F.</p>
        <p><b>Foyers d'auscultation cardiaque</b> : aortique 2e EIC droit, pulmonaire 2e EIC gauche, tricuspide 4e (ou 5e selon les supports) EIC au bord gauche ou droit du sternum, mitral 5e EIC gauche sur la ligne médio-claviculaire (apex).</p>
        <p>Liens avec le respiratoire : l'hypoxémie et l'hypercapnie favorisent tachycardie et arythmies ; les bronchodilatateurs (bêta-2 mimétiques) accélèrent le cœur ; les bêtabloquants empêchent la FC de monter à l'effort (en tenir compte au TM6).</p>` }
    ],
    qcm: [
      q("gz1", "gazo", "Quel est le pH artériel normal ?", ["7,35 à 7,45"], ["7,00 à 7,20", "7,50 à 7,60", "6,80 à 7,80"], "rb_gazo"),
      q("gz2", "gazo", "Quelle est la PaCO2 normale ?", ["35 à 45 mmHg"], ["80 à 100 mmHg", "20 à 30 mmHg", "45 à 60 mmHg"], "rb_gazo"),
      q("gz3", "gazo", "Quelle est la PaO2 normale ?", ["80 à 100 mmHg"], ["35 à 45 mmHg", "150 à 200 mmHg", "40 à 60 mmHg"], "rb_gazo"),
      q("gz4", "gazo", "Quelle est la norme des bicarbonates retenue habituellement ?", ["22 à 26 mmol/L"], ["2 à 6 mmol/L", "35 à 45 mmol/L", "80 à 100 mmol/L"], "rb_gazo", "Le rapport Collier donne 20 à 29."),
      q("gz5", "gazo", "Quelle est la norme du BE ?", ["0 ± 2 mmol/L"], ["10 ± 5 mmol/L", "−10 ± 2 mmol/L", "24 mmol/L"], "rb_rcol"),
      q("gz6", "gazo", "Quelles valeurs de pH sont incompatibles avec la vie ?", ["< 6,80 ou > 7,80"], ["< 7,30 ou > 7,50", "< 7,00 ou > 7,60", "< 7,35 ou > 7,45"], "rb_scaillet"),
      q("gz7", "gazo", "Où prélève-t-on habituellement une gazométrie artérielle ?", ["Artère radiale"], ["Veine du pli du coude", "Artère carotide", "Capillaire du doigt"], "rb_scaillet"),
      q("gz8", "gazo", "Que reflète la PaCO2 ?", ["La ventilation alvéolaire"], ["La diffusion de l'O2", "La fonction rénale", "La quantité d'Hb"], "rb_gazo"),
      q("gz9", "gazo", "Que reflètent les bicarbonates ?", ["La composante métabolique (rénale)"], ["La ventilation", "L'oxygénation", "La compliance"], "rb_gazo"),
      q("gz10", "gazo", "Que traduit une hausse des lactates ?", ["Un métabolisme anaérobie (hypoxie tissulaire, hypoperfusion)"], ["Une hypoxémie à coup sûr", "Une alcalose respiratoire", "Une bonne oxygénation"], "rb_scaillet"),
      q("gz11", "gazo", "PaO2 78 mmHg sous FiO2 40 % : rapport P/F ?", ["195"], ["31", "118", "312"], "rb_rcol", "78 / 0,4 = 195 : ARDS modéré."),
      q("gz12", "gazo", "PaO2 100 mmHg à l'air (FiO2 21 %) : P/F ?", ["≈ 476"], ["≈ 21", "≈ 121", "≈ 2100"], "rb_cr1911"),
      q("gz13", "gazo", "Quel est le principal système tampon ?", ["Le système bicarbonate"], ["Le système phosphate seul", "Les lactates", "L'hémoglobine seule"], "rb_fondam"),
      q("gz14", "gazo", "Quelle est l'équation d'Henderson-Hasselbalch des cours ?", ["pH = 6,1 + log (HCO3− / 0,03 × PaCO2)"], ["pH = 7,4 − PaCO2 / 40", "pH = HCO3− × PaCO2", "pH = 6,1 × log (PaO2)"], "rb_fondam"),
      q("gz15", "gazo", "Quel organe compense le plus vite ?", ["Le poumon (quelques minutes)"], ["Le rein (instantané)", "Le foie", "Le cœur"], "rb_gazo"),
      q("gz16", "gazo", "Quelle est la [H+] à pH 7,40 ?", ["40 nmol/L"], ["7,4 nmol/L", "400 nmol/L", "4 nmol/L"], "rb_fincours"),
      q("gz17", "gazo", "Le kiné prélève-t-il la gazométrie ?", ["Non, mais il doit savoir la lire"], ["Oui, toujours", "Oui, en ambulatoire", "Elle ne le concerne pas"], "rb_mode"),
      q("gz18", "gazo", "Pourquoi la SaO2 n'atteint-elle jamais 100 % ?", ["Du sang veineux (veines bronchiques, Thébésius) rejoint le sang artérialisé"], ["Parce que l'O2 dissous est trop important", "Parce que l'Hb ne fixe que 2 O2", "Parce que le saturomètre est imprécis"], "rb_crombin"),
      q("ab1", "acidbase", "pH ↓ et PaCO2 ↑ : quel trouble ?", ["Acidose respiratoire"], ["Alcalose respiratoire", "Acidose métabolique", "Alcalose métabolique"], "rb_gazo"),
      q("ab2", "acidbase", "pH ↓ et HCO3− ↓ : quel trouble ?", ["Acidose métabolique"], ["Acidose respiratoire", "Alcalose métabolique", "Alcalose respiratoire"], "rb_gazo"),
      q("ab3", "acidbase", "pH ↑ et PaCO2 ↓ : quel trouble ?", ["Alcalose respiratoire"], ["Acidose respiratoire", "Alcalose métabolique", "Acidose métabolique"], "rb_gazo"),
      q("ab4", "acidbase", "pH ↑ et HCO3− ↑ : quel trouble ?", ["Alcalose métabolique"], ["Acidose métabolique", "Alcalose respiratoire", "Acidose respiratoire"], "rb_gazo"),
      q("ab5", "acidbase", "Comment se compense une acidose respiratoire ?", ["Par le rein : HCO3− ↑ (lent)"], ["Par hyperventilation", "Par HCO3− ↓", "Elle ne se compense pas"], "rb_gazo"),
      q("ab6", "acidbase", "Comment se compense une acidose métabolique ?", ["Par hyperventilation (PaCO2 ↓), immédiate"], ["Par hypoventilation", "Par HCO3− ↑ en 5 secondes", "Par la toux"], "rb_gazo"),
      q("ab7", "acidbase", "Quelle respiration traduit la compensation d'une acidose métabolique ?", ["Kussmaul"], ["Cheyne-Stokes", "Biot", "Bradypnée superficielle"], "rb_gazo"),
      q("ab8", "acidbase", "Quelles sont des causes d'acidose métabolique ? (plusieurs réponses)", ["Acidocétose diabétique", "Choc (lactates)", "Diarrhées"], ["Vomissements", "Hyperventilation anxieuse"], "rb_gazo"),
      q("ab9", "acidbase", "Quelles sont des causes d'alcalose métabolique ? (plusieurs réponses)", ["Vomissements", "Diurétiques (furosémide)"], ["Diarrhées", "Acidocétose"], "rb_gazo"),
      q("ab10", "acidbase", "Quelles sont des causes d'alcalose respiratoire ? (plusieurs réponses)", ["Stress / anxiété", "Hypoxémie (embolie, OAP)", "Ventilateur trop réglé"], ["Opiacés", "Épuisement du BPCO"], "rb_gazo"),
      q("ab11", "acidbase", "Quelles sont des causes d'acidose respiratoire ? (plusieurs réponses)", ["Épuisement d'un BPCO", "Sédation / opiacés", "Atteinte neuro-musculaire"], ["Vomissements", "Anxiété"], "rb_gazo"),
      q("ab12", "acidbase", "Un trouble est compensé quand :", ["Le pH est revenu dans les normes"], ["La PaCO2 est normale", "Les HCO3− sont normaux", "La SpO2 est à 100 %"], "rb_recap"),
      q("ab13", "acidbase", "Que signifie un BE négatif ?", ["Une acidose métabolique (déficit en bases)"], ["Une alcalose métabolique", "Une acidose respiratoire pure", "Une hyperoxie"], "rb_fincours"),
      q("ab14", "acidbase", "PaCO2 ↑ et HCO3− ↓ avec pH très bas :", ["Acidose mixte"], ["Alcalose compensée", "Acidose respiratoire compensée", "Gazométrie normale"], "rb_gazo"),
      q("ab15", "acidbase", "Que provoque l'alcalose sur le SNC ?", ["Irritation (paresthésies, crampes, tétanie)"], ["Coma par dépression", "Aucun effet", "Somnolence profonde"], "rb_scaillet"),
      q("ab16", "acidbase", "Que provoque l'acidose sur le SNC ?", ["Dépression (asthénie, léthargie, coma)"], ["Tétanie", "Hyperactivité", "Aucun effet"], "rb_scaillet"),
      q("ab17", "acidbase", "Dans quel sens varie le paramètre de compensation ?", ["Dans le même sens que le paramètre primitif"], ["Dans le sens opposé", "Il ne varie pas", "Au hasard"], "rb_fondam", "Pour garder le rapport HCO3− / 0,03 × PaCO2 proche de 20."),
      q("le1", "lecture", "Quelle est la première étape de lecture d'une gazométrie ?", ["Regarder le pH"], ["Regarder la PaO2", "Regarder les lactates", "Regarder l'Hb"], "rb_gazo"),
      q("le2", "lecture", "Que faut-il connaître pour interpréter la PaO2 ?", ["La FiO2 au moment du prélèvement"], ["La couleur des crachats", "Le Tiffeneau", "Le BMI"], "rb_vnigazo"),
      q("le3", "lecture", "Acidose respiratoire aiguë : quelle prise en charge selon les cours ?", ["Augmenter la ventilation (BiPAP / VNI)"], ["CPAP seule", "Augmenter seulement l'O2 à 15 L", "Ne rien faire"], "rb_recap"),
      q("le4", "lecture", "Hypoxémie avec pH et PaCO2 normaux : prise en charge ?", ["O2 ou CPAP"], ["BiPAP obligatoire", "Intubation immédiate", "Rien"], "rb_recap"),
      q("le5", "lecture", "Acidose métabolique chez un patient ventilé qui hyperventile : que fait le kiné ?", ["Ne rien bouger au respirateur, le laisser compenser"], ["Baisser la FR pour normaliser la PaCO2", "Mettre une CPAP", "Le sédater"], "rb_cr2703"),
      q("le6", "lecture", "Pourquoi « jouer sur le Vt plutôt que sur l'hyperventilation » ?", ["Augmenter le Vt ventile mieux les alvéoles (moins d'espace mort)"], ["Le Vt n'a aucun effet", "Pour augmenter la PaCO2", "Pour baisser la SpO2"], "rb_lise2504"),
      q("le7", "lecture", "Quelle est la principale indication de la BiPAP ?", ["Exacerbation de BPCO en acidose hypercapnique (pH < 7,35)"], ["OAP isolé", "Acidose métabolique", "Alcalose respiratoire"], "rb_mode"),
      q("le8", "lecture", "Un BPCO a PaCO2 élevée, HCO3− élevés, pH normal :", ["Compensé : pas d'urgence ventilatoire"], ["Acidose aiguë à ventiler", "Alcalose métabolique primitive", "Gazométrie impossible"], "rb_recap"),
      q("le9", "lecture", "Que faut-il toujours écrire à l'examen après une gazométrie ?", ["Les normes ou la conclusion (trouble, compensation, oxygénation)"], ["Seulement le pH", "Rien", "Le nom du laboratoire"], "rb_cr1704"),
      q("ex1", "exos", "pH 7,28, PaCO2 55 : VNI ?", ["Oui (acidose respiratoire)"], ["Non, c'est compensé", "Non, c'est métabolique", "Non, c'est une alcalose"], "rb_mode"),
      q("ex2", "exos", "pH 7,40, PaCO2 70 : VNI ?", ["Non (compensé)"], ["Oui, acidose aiguë", "Oui, alcalose", "Oui, toujours si PaCO2 > 45"], "rb_mode"),
      q("ex3", "exos", "pH 7,25, PaCO2 40 :", ["Acidose métabolique, pas de notre ressort"], ["Acidose respiratoire, VNI", "Alcalose respiratoire", "Gazométrie normale"], "rb_mode"),
      q("ex4", "exos", "pH 7,36, PaCO2 57 :", ["Compensé, pas de VNI"], ["Acidose aiguë sévère", "Alcalose", "Acidose métabolique"], "rb_mode"),
      q("ex5", "exos", "pH 7,28 / PaCO2 78 / PaO2 58 / HCO3− 33 (CR 28/11/2024) :", ["BiPAP"], ["CPAP", "Rien", "Lunettes 1 L/min seulement"], "rb_cr2811"),
      q("ex6", "exos", "pH 7,40 / PaCO2 55 / PaO2 56 / HCO3− 29 (CR 28/11/2024) :", ["CPAP"], ["BiPAP", "Intubation", "Rien"], "rb_cr2811", "Hypoxémie sans acidose hypercapnique."),
      q("ex7", "exos", "pH 7,42 / PaCO2 92 / PaO2 88 / HCO3− 35 (CR 28/11/2024) :", ["BPCO qui va bien : on ne fait rien"], ["BiPAP en urgence", "CPAP", "Intubation"], "rb_cr2811"),
      q("ex8", "exos", "pH 7,40 / PaCO2 45 / PaO2 50, FC 110, TA 160/110, encombré sans expectoration :", ["Probable OAP : asseoir, CPAP"], ["BiPAP pour hypercapnie", "Désencombrement par toux forcée", "Acidose métabolique"], "rb_cr0310"),
      q("ex9", "exos", "pH 7,48 / PaCO2 29 / PaO2 80 / HCO3− 29 :", ["Alcalose respiratoire"], ["Acidose respiratoire", "Alcalose métabolique compensée", "Normal"], "rb_cr2703"),
      q("ex10", "exos", "pH 7,35 / PaCO2 90 / PaO2 120 / HCO3− 35 chez un BPCO :", ["Il a reçu trop d'O2 : baisser l'O2"], ["Il manque d'O2", "Acidose métabolique", "Tout va bien"], "rb_cr2703"),
      q("ex11", "exos", "pH 7,22 / PaCO2 60 / PaO2 60 / SpO2 85 % (75 kg) :", ["Acidose respiratoire hypercapnique : VNI"], ["Alcalose", "CPAP seule", "Rien"], "rb_recap"),
      q("ex12", "exos", "pH 7,27 / PaCO2 57 / PaO2 173 (cas Brady) : que dit le prof ?", ["Acidose respiratoire, PaO2 trop élevée"], ["Alcalose métabolique", "Tout est normal", "Hypoxémie sévère"], "rb_lise1502"),
      q("ex13", "exos", "2e gazométrie Brady : pH 7,42, HCO3− 31,5, Hb de 12,6 à 10,9 : que retenir ? (plusieurs réponses)", ["Il est en train de compenser", "La baisse d'Hb peut traduire un saignement"], ["Acidose aiguë non compensée", "Anémie impossible"], "rb_lise1502"),
      q("ex14", "exos", "Désaturation au bloc : pH 7,34 / PaCO2 56 / PaO2 39. Le plus inquiétant ?", ["La PaO2"], ["Le pH", "La PaCO2", "Les bicarbonates"], "rb_lise2504"),
      q("ex15", "exos", "Après ventilation : pH 7,46, PaCO2 46. Que conclure ?", ["On l'a peut-être trop ventilé (tendance alcaline)"], ["Acidose persistante", "Il faut augmenter encore la FR", "Gazométrie impossible"], "rb_lise2504"),
      q("ex16", "exos", "Trame : pH 7,28 / PaCO2 58 / PaO2 60 sous lunettes 6 L/min : conduite ? (plusieurs réponses)", ["Augmenter l'O2 ou changer de matériel", "Désencombrer", "BiPAP pour augmenter la VM"], ["Ne rien faire", "Diminuer l'O2 à 1 L/min"], "rb_trame"),
      q("ex17", "exos", "pH 7,36 / PaCO2 29 / PaO2 64 sous lunettes (18/04/2024) :", ["CPAP"], ["BiPAP", "Acidose respiratoire", "Rien"], "rb_lise1804"),
      q("ex18", "exos", "Rapport : pH 7,30, PaCO2 74, HCO3− 36,4, P/F 195. Que conclure ? (plusieurs réponses)", ["Acidose respiratoire", "Atteinte modérée des échanges (P/F 100 à 200)"], ["Alcalose métabolique", "Gazométrie normale"], "rb_rcol"),
      q("ex19", "exos", "CR 12/11/2026 : pH 7,25 / PaCO2 75 / HCO3− 32 / PaO2 52 :", ["Acidose respiratoire partiellement compensée avec hypoxémie"], ["Alcalose", "Acidose métabolique pure", "Normal pour un BPCO"], "rb_cr1211"),
      q("ex20", "exos", "CR 19/11/2026 : pH 7,10, PaCO2 95, GCS 3 :", ["Acidose respiratoire sévère, critère d'intubation (GCS 3)"], ["Alcalose", "Gazométrie normale", "Acidose métabolique"], "rb_cr1911"),
      q("ex21", "exos", "CR 12/03/2025 : pH 7,22, PaCO2 68, HCO3− 29 :", ["Acidose respiratoire non compensée"], ["Compensée", "Alcalose", "Métabolique"], "rb_cr1303"),
      q("ex22", "exos", "Pour augmenter la SpO2 d'un patient ventilé (CR 12/03/2025), on agit sur : (plusieurs réponses)", ["La FiO2", "La PEEP"], ["La couleur du circuit", "Le BE"], "rb_cr1303"),
      q("ex23", "exos", "BPCO IV sous FiO2 100 % avec SpO2 100 % (CR 17/04/2025) :", ["Trop haut : viser 88 à 92 %"], ["Parfait", "Il faut encore monter", "Sans importance"], "rb_cr1704"),
      q("ex24", "exos", "Exercice : pH 7,50 / PaCO2 30 / HCO3− 23 / BE 0 :", ["Alcalose respiratoire non compensée"], ["Acidose métabolique", "Alcalose métabolique", "Normal"], "rb_fincours"),
      q("ex25", "exos", "Exercice : pH 7,20 / PaCO2 60 / HCO3− 16 / BE −10 :", ["Acidose mixte"], ["Alcalose", "Acidose respiratoire pure compensée", "Normal"], "rb_fincours"),
      q("ex26", "exos", "Exercice : pH 7,32 / PaCO2 29 / HCO3− 16 / BE −6 :", ["Acidose métabolique partiellement compensée"], ["Acidose respiratoire", "Alcalose respiratoire", "Normal"], "rb_fincours"),
      q("ex27", "exos", "Exercice : pH 7,46 / PaCO2 50 / HCO3− 32 / BE +5 :", ["Alcalose métabolique avec compensation respiratoire"], ["Acidose respiratoire", "Acidose métabolique", "Alcalose respiratoire"], "rb_fincours"),
      q("in1", "incoh", "pH 7,40 / PaCO2 80 / HCO3− 29 donné « compensé » : vrai ?", ["Non, le pH calculé serait ≈ 7,18"], ["Oui, parfaitement", "Oui si le patient est BPCO", "Oui car le pH est normal"], "rb_fondam"),
      q("in2", "incoh", "pH 6,80 / PaCO2 25 / HCO3− 10 : pH calculé ?", ["≈ 7,22"], ["≈ 6,80", "≈ 7,60", "≈ 6,40"], "rb_fondam"),
      q("in3", "incoh", "« pH 6,4 compensé » est-il possible ?", ["Non"], ["Oui", "Oui chez le BPCO", "Oui en altitude"], "rb_fondam"),
      q("in4", "incoh", "HCO3− 38 avec BE −4 : que penser ?", ["Incohérent : HCO3− élevés vont avec un BE positif"], ["Normal", "Signe d'acidose métabolique pure", "Signe d'hyperoxie"], "rb_cr1704"),
      q("in5", "incoh", "Pourquoi certaines gazométries de cours sont-elles incohérentes ?", ["Valeurs approximatives ou mal recopiées"], ["Le corps n'obéit pas à la chimie", "Les labos se trompent toujours", "Elles sont veineuses"], "rb_fondam"),
      q("sa1", "satur", "Écart habituel entre SpO2 et SaO2 :", ["± 2 à 3 %"], ["± 20 %", "0 %", "± 10 %"], "rb_lise1"),
      q("sa2", "satur", "Combien de temps faut-il pour voir une désaturation au saturomètre ?", ["± 100 s"], ["± 1 s", "± 10 min", "± 1 h"], "rb_scaillet"),
      q("sa3", "satur", "Combien de temps pour voir une resaturation ?", ["± 30 s"], ["± 5 min", "± 2 s", "± 30 min"], "rb_scaillet"),
      q("sa4", "satur", "Que ne donne pas le saturomètre ? (plusieurs réponses)", ["La PaCO2", "Le pH"], ["La FC", "Une estimation de la saturation"], "rb_lise1"),
      q("sa5", "satur", "Intoxication au CO : la SpO2 est :", ["Faussement normale"], ["Effondrée", "Toujours à 50 %", "Non mesurable"], "rb_bilans"),
      q("sa6", "satur", "Une SpO2 à 100 % sous O2 :", ["Ne dit pas si la PaO2 est à 100 ou 300 mmHg"], ["Garantit une PaO2 de 100", "Garantit une PaCO2 normale", "Est la cible chez le BPCO"], "rb_lise1"),
      q("ef1", "efr", "Quel est le Vt normal ?", ["± 500 mL"], ["± 50 mL", "± 1500 mL", "± 4500 mL"], "rb_vol"),
      q("ef2", "efr", "Quel volume ne se mesure pas au spiromètre ?", ["Le volume résiduel"], ["Le Vt", "Le VRI", "Le VRE"], "rb_efr"),
      q("ef3", "efr", "Comment mesure-t-on le VR ? (plusieurs réponses)", ["Pléthysmographie", "Dilution à l'hélium"], ["Débitmètre de pointe", "Saturomètre"], "rb_efr"),
      q("ef4", "efr", "La CRF est égale à :", ["VRE + VR"], ["Vt + VRI", "CV + VR", "VRI + VRE"], "rb_vol"),
      q("ef5", "efr", "La CV est égale à :", ["Vt + VRI + VRE"], ["VR + VRE", "CPT + VR", "Vt seul"], "rb_vol"),
      q("ef6", "efr", "La CPT est égale à :", ["CV + VR"], ["CV − VR", "CRF + VRE", "Vt × FR"], "rb_vol"),
      q("ef7", "efr", "Quelle est la CPT normale ?", ["5000 à 6000 mL"], ["500 mL", "2000 mL", "10 000 mL"], "rb_vol"),
      q("ef8", "efr", "Quelle est la CV normale citée ?", ["4000 à 4500 mL"], ["1000 mL", "500 mL", "8000 mL"], "rb_rdysp"),
      q("ef9", "efr", "Que devient la CRF dans un syndrome obstructif ?", ["Elle augmente (distension)"], ["Elle diminue", "Elle s'annule", "Elle ne change pas"], "rb_efr"),
      q("ef10", "efr", "Que devient la CI en cas d'hyperinflation ?", ["Elle diminue"], ["Elle augmente", "Elle double", "Elle ne change pas"], "rb_bk2"),
      q("ef11", "efr", "Que mesure la DLCO ?", ["La capacité de diffusion"], ["Le VEMS", "Le pH", "La PImax"], "rb_efr"),
      q("ef12", "efr", "L'hélium dans la mesure des volumes :", ["Sous-estime le VR s'il y a de l'air piégé non communiquant"], ["Surestime toujours le VR", "Mesure le VEMS", "Mesure la DLCO"], "rb_efr"),
      q("ef13", "efr", "Combien d'essais reproductibles faut-il en spirométrie ?", ["Au moins 3"], ["1", "10", "Aucun"], "rb_efr"),
      q("ef14", "efr", "L'EFR :", ["Suggère, mais ne pose pas seule le diagnostic"], ["Pose toujours le diagnostic", "Remplace la gazométrie", "Mesure la PaCO2"], "rb_efr"),
      q("db1", "debits", "Qu'est-ce que le VEMS ?", ["Le volume expiré en 1 seconde d'expiration forcée"], ["Le volume courant", "Le débit maximal inspiratoire", "Le volume résiduel"], "rb_efr"),
      q("db2", "debits", "Qu'est-ce que le rapport de Tiffeneau ?", ["VEMS / CV (ou CVF)"], ["CV / CPT", "VR / CPT", "DEP / VEMS"], "rb_efr"),
      q("db3", "debits", "Quel Tiffeneau définit l'obstruction (GOLD) ?", ["< 0,70"], ["< 0,90", "> 0,80", "< 0,30 seulement"], "rb_fbpco"),
      q("db4", "debits", "Quel critère de réversibilité ?", ["VEMS + 12 % et + 200 mL"], ["VEMS + 2 %", "CV + 50 mL", "DEP + 1 %"], "rb_fbpco"),
      q("db5", "debits", "Quel est le VEMS en GOLD 3 ?", ["30 à 49 %"], ["≥ 80 %", "50 à 79 %", "< 30 %"], "rb_fbpco"),
      q("db6", "debits", "Quel est le VEMS en GOLD 4 ?", ["< 30 %"], ["30 à 49 %", "≥ 80 %", "50 à 79 %"], "rb_fbpco"),
      q("db7", "debits", "Quel est le VEMS en GOLD 2 ?", ["50 à 79 %"], ["< 30 %", "30 à 49 %", "> 100 %"], "rb_fbpco"),
      q("db8", "debits", "Que reflète surtout le DEP ?", ["Les gros troncs (surveillance de l'asthme)"], ["Les petites voies", "La diffusion", "Le VR"], "rb_efr"),
      q("db9", "debits", "Quel débit est sensible aux petites voies ?", ["DEM 25-75"], ["DEP", "VMM", "Vt"], "rb_efr"),
      q("db10", "debits", "Forme de la courbe expiratoire dans l'obstruction ?", ["Concave vers le haut (creusée)"], ["Normale mais étroite", "Rectangulaire", "Convexe agrandie"], "rb_crombin"),
      q("db11", "debits", "Forme de la courbe dans la restriction ?", ["Normale mais plus étroite"], ["Très creusée", "Plateau inspiratoire", "Inversée"], "rb_crombin"),
      q("db12", "debits", "Une courbe inspiratoire aplatie évoque :", ["Une obstruction extra-thoracique (VAS)"], ["Un emphysème", "Une fibrose", "Un asthme léger"], "rb_efr"),
      q("db13", "debits", "Que montre la courbe de Fletcher ?", ["Le déclin du VEMS avec l'âge, accéléré chez le fumeur"], ["La courbe de Barcroft", "La compliance", "Le pH selon la PaCO2"], "rb_fbpco"),
      q("db14", "debits", "L'arrêt du tabac permet-il de récupérer le VEMS perdu ?", ["Non, il ralentit le déclin"], ["Oui, totalement", "Oui en 1 semaine", "Il accélère le déclin"], "rb_fbpco"),
      q("db15", "debits", "Comment estime-t-on la VMM ?", ["VEMS × 35 à 40"], ["Vt × 2", "CV / 2", "DEP × 100"], "rb_efr"),
      q("db16", "debits", "Le DEP est-il égal au VEMS ?", ["Non : c'est un débit de pointe, le VEMS est un volume en 1 s"], ["Oui", "Oui chez l'enfant", "Oui en restrictif"], "rb_efr"),
      q("rx1", "radio", "Sur une radio de face, la droite du patient est :", ["À gauche de l'image"], ["À droite de l'image", "En haut", "Cela dépend"], "rb_respi3"),
      q("rx2", "radio", "Quels critères d'une bonne radio ? (plusieurs réponses)", ["Clavicules superposées à K1", "Trachée dans l'axe des épineuses"], ["Cœur invisible", "Coupoles au niveau de K2"], "rb_cr2703"),
      q("rx3", "radio", "Que signifie l'acronyme ABCDEFG ?", ["Airways, Bones, Cardiac, Diaphragm, Effusion, Found, Gastric"], ["Air, Blood, Cough, Dyspnea, ECG, FiO2, Glasgow", "Alvéoles, Bronches, Carène, Diaphragme, EFR, FC, Gazo", "Aucune signification"], "rb_acro"),
      q("rx4", "radio", "Quelle est la norme de l'index cardio-thoracique ?", ["< 0,5"], ["< 1,5", "> 0,8", "= 1"], "rb_acro"),
      q("rx5", "radio", "Quelle coupole est normalement la plus haute ?", ["La droite (foie)"], ["La gauche (cœur)", "Elles sont au même niveau", "Cela dépend de l'heure"], "rb_duprez"),
      q("rx6", "radio", "Que voit-on dans la lettre G ?", ["La poche à air gastrique sous la coupole gauche"], ["Le Glasgow", "La glotte", "Les ganglions"], "rb_acro"),
      q("rx7", "radio", "Que cherche-t-on dans la lettre F ? (plusieurs réponses)", ["Sonde d'intubation", "Drain", "Voie centrale"], ["Bulles d'emphysème", "Fracture de côte"], "rb_cr1211"),
      q("rx8", "radio", "Où doit se trouver l'extrémité d'une sonde d'intubation ?", ["± 2 à 3 cm au-dessus de la carène"], ["Dans la bronche droite", "Dans le larynx", "Sous la carène"], "rb_lamotte"),
      q("rx9", "radio", "Que traduit un cœur « en goutte » ?", ["Un emphysème (distension)"], ["Une cardiomégalie", "Un épanchement", "Un pneumothorax"], "rb_respi3"),
      q("rx10", "radio", "Quel est l'aspect normal de l'angle costo-diaphragmatique ?", ["Aigu et noir"], ["Comblé et blanc", "Ouvert et plat", "Invisible"], "rb_respi3"),
      q("rx11", "radio", "Que voit le kiné dans la radio d'un patient de réa ?", ["Ce qui guide le traitement (zone à ventiler, épanchement, matériel) et l'évolution"], ["Le diagnostic médical définitif", "Le pH", "La PImax"], "rb_cr1211"),
      q("rx12", "radio", "Que représente le noir sur une radio ?", ["L'air"], ["L'os", "Le liquide", "Le muscle"], "rb_acro"),
      q("sg1", "signes", "Dans une atélectasie, où est attiré le médiastin ?", ["Du même côté (homolatéral)"], ["Du côté opposé", "Il ne bouge pas", "Vers le bas"], "rb_cr1911"),
      q("sg2", "signes", "Dans un pneumothorax compressif, où est refoulé le médiastin ?", ["Du côté opposé"], ["Du même côté", "Vers le haut", "Il ne bouge pas"], "rb_cr1911"),
      q("sg3", "signes", "Quel est l'aspect d'un pneumothorax ?", ["Hyperclarté sans trame vasculaire avec ligne pleurale décollée"], ["Opacité dense avec bronchogramme", "Comblement du sinus", "Cœur en goutte"], "rb_duprez"),
      q("sg4", "signes", "Quels signes radiologiques d'emphysème ? (plusieurs réponses)", ["Coupoles aplaties", "Hyperclarté", "Côtes horizontales"], ["Cardiomégalie obligatoire", "Coupole ascensionnée"], "rb_fbpco"),
      q("sg5", "signes", "Qu'est-ce que le bronchogramme aérique ?", ["Des bronches noires visibles dans une opacité (condensation)"], ["Un épanchement", "Une bulle d'emphysème", "Un drain"], "rb_rzam"),
      q("sg6", "signes", "Quel est l'aspect d'un épanchement pleural ?", ["Comblement blanc du sinus costo-diaphragmatique"], ["Hyperclarté apicale", "Cœur en goutte", "Coupoles aplaties"], "rb_cr2703"),
      q("sg7", "signes", "Angles flous à la base : épanchement ou atélectasie ?", ["Échographie pour trancher"], ["Toujours épanchement", "Toujours atélectasie", "Spirométrie"], "rb_cr2703"),
      q("sg8", "signes", "Quel aspect radiologique pour une paralysie phrénique ?", ["Coupole surélevée"], ["Coupole aplatie", "Hyperclarté", "Cœur en goutte"], "rb_vnigazo"),
      q("sg9", "signes", "Après quel geste anesthésique peut-on observer une paralysie phrénique aiguë ?", ["Bloc anesthésique pour chirurgie de l'épaule"], ["Anesthésie du pied", "Péridurale lombaire basse", "Anesthésie dentaire"], "rb_vnigazo"),
      q("sg10", "signes", "Quels signes radiologiques d'OAP ? (plusieurs réponses)", ["Cardiomégalie", "Épanchement"], ["Hyperclarté unilatérale", "Coupoles aplaties"], "rb_cr2409"),
      q("sg11", "signes", "Où introduit-on un drain thoracique ?", ["Au bord supérieur de la côte inférieure"], ["Au bord inférieur de la côte supérieure", "Dans le sternum", "Sous le diaphragme"], "rb_cr2409", "Le paquet vasculo-nerveux passe sous chaque côte."),
      q("sg12", "signes", "Que voit-on chez l'opéré de l'abdomen ? (plusieurs réponses)", ["Coupoles hautes", "Petits poumons", "Atélectasies basales"], ["Coupoles aplaties", "Hyperclarté"], "rb_cr1211"),
      q("sg13", "signes", "Une atélectasie correspond à quel trouble V/Q ?", ["Un effet shunt"], ["Un espace mort", "Une hyperventilation", "Aucun"], "rb_vol"),
      q("ec1", "echo", "Quel examen pour une embolie pulmonaire ?", ["L'angioscanner"], ["La radio simple seule", "La spirométrie", "Le DEP"], "rb_bilans"),
      q("ec2", "echo", "Avantages de l'échographie pulmonaire ? (plusieurs réponses)", ["Au lit du patient", "Sans irradiation", "Distingue épanchement et atélectasie"], ["Mesure le VEMS", "Remplace la gazométrie"], "rb_cr2703"),
      q("ec3", "echo", "Qu'est-ce que le verre dépoli au scanner ?", ["Une opacité légère qui laisse voir les vaisseaux (infiltrat)"], ["Un pneumothorax", "Une fracture", "Une bulle"], "rb_rzam"),
      q("bi1", "bio", "Que traduit une CRP élevée ?", ["Une inflammation / infection"], ["Une anémie", "Une alcalose", "Une bonne santé"], "rb_bilans"),
      q("bi2", "bio", "Norme des globules blancs ?", ["4000 à 10 000 /mm³"], ["150 000 à 400 000", "40 à 100", "1 million"], "rb_bilans"),
      q("bi3", "bio", "Norme des plaquettes ?", ["150 000 à 400 000 /mm³"], ["4000 à 10 000", "14 à 18", "1000 à 2000"], "rb_bilans"),
      q("bi4", "bio", "Pourquoi surveiller les plaquettes et la coagulation ?", ["Risque hémorragique (aspiration, techniques)"], ["Pour le TM6", "Pour le Tiffeneau", "Pour la SpO2"], "rb_bilans"),
      q("bi5", "bio", "Que signifient des D-dimères normaux ?", ["Embolie peu probable"], ["Embolie certaine", "Infection", "Anémie"], "rb_bilans"),
      q("bi6", "bio", "Quel marqueur oriente vers une dyspnée cardiaque (complément hors cours) ?", ["BNP / NT-proBNP"], ["CRP", "Plaquettes", "Albumine"], "rb_bilans"),
      q("bi7", "bio", "Quel rôle peut avoir le kiné pour l'ECBC ?", ["Aider à obtenir des crachats bien profonds"], ["Lire la culture", "Prescrire l'antibiotique", "Aucun"], "rb_bilans"),
      q("bi8", "bio", "Que traduit une polyglobulie chez l'insuffisant respiratoire ?", ["Une adaptation à l'hypoxémie chronique"], ["Une infection aiguë", "Une alcalose", "Un pneumothorax"], "rb_fbpco"),
      q("eg1", "ecg", "Où place-t-on l'électrode rouge du scope à 5 brins ?", ["Sous la clavicule droite"], ["Sous la clavicule gauche", "En bas à gauche", "Au centre"], "rb_trans"),
      q("eg2", "ecg", "Où place-t-on l'électrode jaune ?", ["Sous la clavicule gauche"], ["Sous la clavicule droite", "En bas à droite", "Sur le sternum"], "rb_trans"),
      q("eg3", "ecg", "Où se situe le foyer aortique ?", ["2e EIC droit"], ["2e EIC gauche", "5e EIC gauche", "Xiphoïde"], "rb_trans"),
      q("eg4", "ecg", "Où se situe le foyer mitral ?", ["5e EIC gauche, ligne médio-claviculaire"], ["2e EIC droit", "2e EIC gauche", "4e EIC droit"], "rb_trans"),
      q("eg5", "ecg", "Pourquoi tenir compte d'un bêtabloquant au TM6 ?", ["La FC ne monte pas normalement à l'effort"], ["Il fait désaturer", "Il augmente le VEMS", "Il fausse la radio"], "rb_trans"),
      q("eg6", "ecg", "Quel effet cardiaque ont les bêta-2 mimétiques (bronchodilatateurs) ?", ["Ils accélèrent le cœur"], ["Ils ralentissent le cœur", "Aucun", "Ils arrêtent le cœur"], "rb_bilans")
    ],
    patients: [
      { id: "rb_pe1", nom: "Patiente 63 ans · BPCO GOLD 4 obèse en soins intensifs (CR 12/11/2026)", origine: "cours", src: "rb_cr1211", desc: "Amenée par le SMUR pour détresse respiratoire ; masque à O2 6 L/min, FC 112, FR 22, SpO2 86 %, encombrée, expectoration verte.", attrs: { o2: "masque", dyspnee: true, toux: true, cyanose: true } },
      { id: "rb_pe2", nom: "Patient en acidose hypercapnique sous VNI (exercices de gazométrie)", origine: "invente", src: "rb_recap", desc: "Illustration des exercices de gazométrie du cours : patient BPCO somnolent sous VNI.", attrs: { o2: "vni", dyspnee: true, fatigue: true } },
      { id: "rb_pe3", nom: "Patient désaturant en salle de réveil après chirurgie de l'épaule", origine: "cours", src: "rb_vnigazo", desc: "Bloc anesthésique de l'épaule : dyspnée, muscles accessoires, SpO2 84 %, somnolent ; radio : coupole surélevée.", attrs: { o2: "masque", dyspnee: true, tirage: true, fatigue: true } }
    ],
    cas: [
      { id: "rb_c4", origine: "cours", src: ["rb_cr1211"], patient: "rb_pe1", titre: "BPCO GOLD 4 obèse, 63 ans : lire les paramètres, la gazométrie et la radio", fiche: "Patiente de 63 ans amenée par le SMUR en soins intensifs pour détresse respiratoire. BPCO GOLD 4, obèse (125 kg pour 1,60 m), 2 L d'O2 à domicile.",
        etapes: [
          { type: "anamnese", titre: "Anamnèse (dossier et compagne)", consigne: "Choisis les informations à chercher, dans l'ordre.", items: [
            { q: "Pourquoi est-elle là ?", r: "SMUR appelé par sa compagne pour malaise ; détresse respiratoire.", p: 1 },
            { q: "Antécédents ?", r: "BPCO GOLD 4, exacerbations, cardiopathie.", p: 1 },
            { q: "Examens réalisés ?", r: "Radio, gazométrie, prise de sang.", p: 1 },
            { q: "Médication ?", r: "Lasix, L-thyroxine, antihypertenseur.", p: 1 },
            { q: "Tabac ?", r: "Arrêt il y a 5 ans, 1 paquet par jour.", p: 2 },
            { q: "État antérieur ?", r: "2 L d'O2 à la maison, marche dans la maison, dort assise.", p: 1 },
            { q: "A-t-elle déjà fait un TM6 l'an dernier ?", r: "Sans intérêt en urgence.", p: 3 }
          ] },
          { type: "bilans", titre: "Bilans", consigne: "Choisis les bilans, dans l'ordre.", ordre: ["Constat d'attitude", "Paramètres vitaux", "Dyspnée", "Auscultation et toux", "Gazométrie", "Radio du thorax"], items: [
            { b: "Constat d'attitude", ok: true, r: "Alitée, masque à O2, oxymètre, sonde urinaire, voie centrale, cathéter artériel." },
            { b: "Paramètres vitaux", ok: true, r: "FC 112, FR 22, SpO2 86 % sous masque 6 L/min, TA 110/82, T° 37,7 °C." },
            { b: "Dyspnée", ok: true, r: "Échelle 7 à 8/10.", tests: ["rb_borg"] },
            { b: "Auscultation et toux", ok: true, r: "Hypoventilation (atélectasie probable due à l'obésité) et encombrement ; toux qui n'arrive pas à tout remonter ; expectoration verte, visqueuse, productive." },
            { b: "Gazométrie", ok: true, r: "pH 7,25 ; PaCO2 75 ; HCO3− 32 ; PaO2 52 ; SaO2 84 %." },
            { b: "Radio du thorax", ok: true, r: "À lire en ABCDEF." },
            { b: "Test de marche de 6 minutes", ok: false, r: "Patiente en détresse respiratoire en soins intensifs : contre-indiqué.", tests: ["rb_tm6"] }
          ] },
          { type: "choix", titre: "Lire la gazométrie", consigne: "pH 7,25 ; PaCO2 75 ; HCO3− 32 ; PaO2 52 ; SaO2 84 %. Coche les affirmations justes.", src: "rb_cr1211", items: [
            { t: "Il y a une acidose (pH < 7,35).", ok: true },
            { t: "Elle est d'origine respiratoire (PaCO2 > 45).", ok: true },
            { t: "Les HCO3− élevés montrent un début de compensation rénale (chronique sous-jacente).", ok: true },
            { t: "Il y a une hypoxémie (PaO2 < 60).", ok: true },
            { t: "C'est une acidose métabolique, pas de notre ressort.", ok: false, why: "Les HCO3− sont élevés : le trouble primitif est respiratoire." },
            { t: "La gazométrie oriente vers une aide ventilatoire (VNI / BiPAP).", ok: true, why: "Acidose hypercapnique d'une BPCO : indication principale de la BiPAP (fiche VNI)." }
          ] },
          { type: "choix", titre: "Signes associés", consigne: "Coche les interprétations justes.", src: "rb_cr1211", items: [
            { t: "Expectoration verte : probable surinfection.", ok: true },
            { t: "Voie centrale jugulaire ou sous-clavière : penser au pneumothorax à la pose.", ok: true },
            { t: "SpO2 86 % chez une BPCO : cible 88 à 92 %, encore trop basse.", ok: true },
            { t: "Hypoventilation par l'obésité : la masse abdominale refoule le diaphragme (atélectasie compressive).", ok: true },
            { t: "On peut ignorer la FiO2 pour interpréter la PaO2.", ok: false, why: "Toujours lier l'oxygénation à la FiO2 (masque 6 L/min ici)." }
          ] },
          { type: "lecture", titre: "Ce que dit le CR", html: "<p>Le CR du 12/11/2026 note les bilans ci-dessus, la gazométrie avec « acidose ? » et la radio à lire en ABCDEF ; le traitement n'y est pas noté. La lecture : acidose respiratoire partiellement compensée avec hypoxémie, chez une BPCO GOLD 4 obèse, encombrée et hypoventilée.</p>" }
        ] },
      { id: "rb_c5", origine: "invente", src: ["rb_mode", "rb_vnigazo", "rb_recap", "rb_cr2811", "rb_cr2703", "rb_cr0310"], patient: "rb_pe2", titre: "Atelier gazométrie : faut-il ventiler ? (exercices des cours)", fiche: "Série d'exercices des cours : pour chaque gazométrie, choisis la bonne interprétation et la conduite.",
        etapes: [
          { type: "choix", titre: "Faut-il une VNI ?", consigne: "PREMIERS COURS : coche les gazométries qui justifient une VNI.", src: "rb_mode", items: [
            { t: "pH 7,28 ; PaCO2 55", ok: true, why: "Acidose respiratoire (petite)." },
            { t: "pH 7,40 ; PaCO2 70", ok: false, why: "pH normal : compensé." },
            { t: "pH 7,36 ; PaCO2 57", ok: false, why: "Compensé." },
            { t: "pH 7,25 ; PaCO2 80", ok: true, why: "Acidose respiratoire." },
            { t: "pH 7,25 ; PaCO2 40", ok: false, why: "Acidose métabolique : pas de notre ressort." }
          ] },
          { type: "choix", titre: "BiPAP, CPAP ou rien ?", consigne: "CR 28/11/2024 et VNI_CAS_GAZO : coche les associations justes.", src: "rb_cr2811", items: [
            { t: "pH 7,28 / PaCO2 78 / PaO2 58 / HCO3− 33 → BiPAP", ok: true },
            { t: "pH 7,40 / PaCO2 55 / PaO2 56 / HCO3− 29 → CPAP", ok: true },
            { t: "pH 7,42 / PaCO2 92 / PaO2 88 / HCO3− 35 → BiPAP en urgence", ok: false, why: "BPCO compensé qui va bien : on ne fait rien." },
            { t: "pH 7,27 / PaCO2 60 / PaO2 78 / HCO3− 33 → BiPAP", ok: true },
            { t: "pH 7,35 / PaCO2 38 / PaO2 55 → O2 ou CPAP", ok: true }
          ] },
          { type: "choix", titre: "Quel trouble ?", consigne: "CR 27/03/2025 : coche les interprétations justes.", src: "rb_cr2703", items: [
            { t: "pH 7,48 / PaCO2 29 / HCO3− 29 → alcalose respiratoire (stress possible)", ok: true },
            { t: "pH 7,35 / PaCO2 90 / PaO2 120 chez un BPCO → trop d'O2", ok: true },
            { t: "pH 6,80 / PaCO2 25 / HCO3− 10 sous ventilateur → baisser la FR pour remonter la PaCO2", ok: false, why: "Acidose métabolique : il hyperventile pour compenser, ne rien bouger au respirateur." },
            { t: "pH 6,80 / PaCO2 25 / HCO3− 10 → acidose métabolique (diabétique)", ok: true }
          ] },
          { type: "choix", titre: "Le patient OAP", consigne: "pH 7,40 ; PaCO2 45 ; PaO2 50 ; SaO2 85 % ; FC 110 ; TA 160/110 ; encombré sans expectoration. Coche ce qui est juste.", src: "rb_cr0310", items: [
            { t: "Hypoxémie avec pH et PaCO2 normaux.", ok: true },
            { t: "Probable OAP.", ok: true },
            { t: "Asseoir le patient et proposer une CPAP.", ok: true },
            { t: "BiPAP pour faire baisser la PaCO2.", ok: false, why: "La PaCO2 est normale : pas besoin de deux niveaux de pression." },
            { t: "La TA 160/110 est normale.", ok: false, why: "C'est une hypertension (le CR écrit « tension normale » : erreur relevée)." }
          ] },
          { type: "choix", titre: "Vérifier la cohérence", consigne: "Avec pH = 6,1 + log (HCO3− / 0,03 × PaCO2), coche les gazométries de cours incohérentes.", src: "rb_fondam", items: [
            { t: "pH 7,40 ; PaCO2 80 ; HCO3− 29 (« compensé »)", ok: true, why: "pH calculé ≈ 7,18." },
            { t: "pH 7,22 ; PaCO2 60 ; HCO3− 39", ok: true, why: "≈ 7,44." },
            { t: "pH 7,25 ; PaCO2 75 ; HCO3− 32", ok: false, why: "≈ 7,25 : cohérent." },
            { t: "pH 7,28 ; PaCO2 58 ; HCO3− 27", ok: false, why: "≈ 7,29 : cohérent." }
          ] },
          { type: "lecture", titre: "Méthode", html: "<p>pH → PaCO2 → HCO3− / BE → compensation → oxygénation (avec la FiO2) → lactates, Hb. Acidose respiratoire aiguë : ventiler (BiPAP). Hypoxémie sans hypercapnie : O2 ou CPAP. Compensé : surveiller. Métabolique : laisser compenser, traitement médical.</p>" }
        ] },
      { id: "rb_c6", origine: "cours", src: ["rb_vnigazo", "rb_lise2504", "rb_cr1303"], patient: "rb_pe3", titre: "Appelé en salle de réveil : un patient désature", fiche: "Vous êtes appelé en salle de réveil : patient avec FR élevée (« 119 » dans le cours, sans doute 19), SpO2 84 %, TA 163/66 mmHg, somnolent, qui dit avoir du mal à respirer.",
        etapes: [
          { type: "anamnese", titre: "Questions à poser", consigne: "Choisis les questions, dans l'ordre.", items: [
            { q: "Pourquoi le patient est-il là ? Quelle opération ?", r: "Chirurgie de l'épaule avec bloc anesthésiant.", p: 1 },
            { q: "Quelle est la gazométrie ?", r: "pH et PaCO2 normaux, légère baisse de la SpO2 et de la PaO2.", p: 1 },
            { q: "Antécédents ?", r: "Aucun.", p: 1 },
            { q: "Quel O2 reçoit-il ?", r: "À adapter : augmenter le débit ou changer d'interface.", p: 1 },
            { q: "Quel est son score CAT ?", r: "Sans intérêt en salle de réveil.", p: 3 }
          ] },
          { type: "choix", titre: "Hypothèse et examen", consigne: "Coche ce qui est juste.", src: "rb_vnigazo", items: [
            { t: "Le bloc de l'épaule peut paralyser le nerf phrénique (C3-C4-C5) du même côté.", ok: true },
            { t: "Sur la radio, une paralysie diaphragmatique donne une coupole surélevée.", ok: true },
            { t: "Proposer une radio pour confirmer.", ok: true },
            { t: "Le redresser (position assise) aide la mécanique.", ok: true },
            { t: "Une paralysie phrénique donne une coupole aplatie.", ok: false, why: "L'aplatissement est un signe de distension (emphysème)." }
          ] },
          { type: "choix", titre: "Autre cas de désaturation au bloc (BPCO)", consigne: "pH 7,34 ; PaCO2 56 ; PaO2 39 ; BE 6,2 ; HCO3− 33,7. Puis après ventilation : pH 7,46 ; PaCO2 46 ; PaO2 71. Coche ce qui est juste.", src: "rb_lise2504", items: [
            { t: "Le plus inquiétant est la PaO2 (39 mmHg).", ok: true },
            { t: "Légère hypercapnie et acidose chez un BPCO aux bicarbonates élevés.", ok: true },
            { t: "Après ventilation, le pH à 7,46 suggère qu'on l'a peut-être trop ventilé.", ok: true },
            { t: "Il vaut mieux jouer sur le volume courant que sur l'hyperventilation.", ok: true },
            { t: "Le pH à 7,46 prouve une alcalose métabolique primitive.", ok: false, why: "C'est la correction rapide de la PaCO2 chez un patient qui avait compensé (HCO3− élevés)." }
          ] },
          { type: "choix", titre: "Femme obèse après chirurgie du petit bassin (CR 13/03/2025)", consigne: "Patiente obèse en DD, somnolente, qui désature en salle de réveil. Coche la conduite du cours.", src: "rb_cr1303", items: [
            { t: "Stimuler la patiente (somnolence).", ok: true },
            { t: "Changer de position et desserrer la gaine si on en a le droit (oui).", ok: true },
            { t: "Penser à l'atélectasie installée pendant l'opération en position déclive (tête en bas).", ok: true },
            { t: "Ne rien faire tant qu'on n'a pas l'EFR.", ok: false, why: "Urgence : l'EFR n'a aucune place ici ; une CPAP peut être proposée (fiche VNI)." }
          ] },
          { type: "lecture", titre: "À retenir", html: "<p>En salle de réveil, une désaturation se raisonne avec l'opération (bloc de l'épaule → paralysie phrénique : coupole surélevée à la radio ; chirurgie abdominale ou pelvienne en déclive → atélectasie), la gazométrie (hypoxémie isolée ou hypercapnie), la conscience (stimuler) et la position (redresser).</p>" }
        ] }
    ]
  };

  // ===================== ENREGISTREMENT =====================
  for (const p of [physio, bilan, examens]) M.PATHOS[p.id] = p;
  const respi = M.CELLS.find(c => c.id === "respi");
  if (respi) {
    for (const id of [physio.id, bilan.id, examens.id]) if (!respi.pathos.includes(id)) respi.pathos.push(id);
    if (Array.isArray(respi.bientot)) respi.bientot = respi.bientot.filter(x => !/bases respi|bilan respi|examens compl/i.test(x));
  }

  // ===================== TESTS ET ÉCHELLES =====================
  Object.assign(M.TESTS, {
    rb_tm6: { nom: "Test de marche de 6 minutes (TM6, 6MWT)", cat: "Respiratoire", but: "Évaluer la capacité fonctionnelle à l'effort sous-maximal (BPCO, insuffisance respiratoire, insuffisance cardiaque) et la désaturation d'effort.",
      deroul: "Couloir plat de 25 à 35 m ; FC, SpO2, TA et Borg au repos ; le patient marche le plus loin possible en 6 min sans courir ; temps annoncé chaque minute avec des phrases standardisées, sans encouragement libre ; il peut s'arrêter (le chrono continue) ; mesures à la fin et après récupération.",
      faux: ["Le patient court le plus vite possible sur 400 m et on note le temps.", "Le patient monte et descend une marche pendant 30 s.", "Le patient se lève d'une chaise le plus de fois possible en 6 min."],
      cot: "Distance en mètres, comparée à la distance prédite (âge, sexe, taille, poids) ; variations de FC, SpO2 et Borg.", positif: "< 350 m : pronostic défavorable (BPCO) ; désaturation importante à l'effort.", diag: "Déconditionnement, désaturation d'effort, suivi de la revalidation ; composante E de l'index BODE.", incl: "Test fonctionnel standardisé.", src: ["rb_trans", "rb_rdysp", "rb_rinsuf"] },
    rb_borg: { nom: "Échelle de Borg (CR10)", cat: "Respiratoire", but: "Mesurer la dyspnée (ou la fatigue) ressentie à un instant donné : à l'effort, pendant une séance, avant et après un test.",
      deroul: "On montre l'échelle de 0 (rien du tout) à 10 (maximal) avec ses descripteurs verbaux et on demande au patient d'indiquer son essoufflement du moment.",
      faux: ["On classe la dyspnée chronique en 5 stades selon les activités.", "On mesure la distance parcourue en 6 minutes.", "On compte le nombre d'oreillers utilisés la nuit."],
      cot: "0 à 10 (variante RPE de 6 à 20 pour la perception de l'effort).", positif: "Score élevé : dyspnée intense ; sert aussi à doser l'intensité de l'entraînement.", diag: "Dyspnée aiguë, tolérance à l'effort.", incl: "Échelle d'auto-évaluation.", src: ["rb_trans", "rb_bilans"] },
    rb_mmrc: { nom: "Échelle mMRC (modified Medical Research Council)", cat: "Respiratoire", but: "Évaluer le retentissement chronique de la dyspnée sur les activités (BPCO, GOLD, index BODE).",
      deroul: "Le patient choisit la phrase qui décrit le mieux son essoufflement habituel : stade 0 (effort intense) à 4 (trop essoufflé pour quitter la maison ou en s'habillant).",
      faux: ["Le patient note son essoufflement instantané de 0 à 10.", "On mesure le débit expiratoire de pointe.", "On compte la FR sur une minute."],
      cot: "Stades 0 à 4.", positif: "Stade ≥ 2 : dyspnée gênante (catégorie symptomatique dans GOLD).", diag: "Dyspnée chronique, suivi, pronostic (BODE).", incl: "Échelle d'auto-évaluation.", src: ["rb_fbpco", "rb_respi3"] },
    rb_sadoul: { nom: "Échelle de dyspnée de Sadoul", cat: "Respiratoire", but: "Classer la dyspnée chronique selon l'effort qui la déclenche.",
      deroul: "On interroge le patient sur l'effort qui le rend essoufflé (efforts importants, marche en côte, marche à plat, moindre effort, repos) et on attribue un stade.",
      faux: ["On mesure la pression inspiratoire maximale.", "On note la dyspnée de 0 à 10 pendant le test.", "On fait marcher le patient 6 minutes."],
      cot: "Stades croissants selon la gravité (le nombre de stades diffère selon les supports).", positif: "Stade élevé : dyspnée au moindre effort ou au repos (ex. stade 5 « dès qu'il décolle le dos du lit » dans un rapport).", diag: "Dyspnée chronique et son retentissement.", incl: "Échelle d'hétéro-évaluation.", src: ["rb_trans", "rb_rdysp", "rb_rinsuf"] },
    rb_sts: { nom: "Lever de chaise (30 s ou 1 min)", cat: "Fonctionnel", but: "Évaluer la force et l'endurance des membres inférieurs et la tolérance à l'effort (Senior Fitness Test ; 1 min en post-Covid avec la SpO2).",
      deroul: "Chaise de ± 43 cm contre un mur, bras croisés sur la poitrine ; le patient se lève complètement et se rassoit le plus de fois possible en 30 s (ou 1 min) ; SpO2 et FC surveillées.",
      faux: ["Le patient marche 10 m le plus vite possible.", "Le patient fait des flexions de coude avec un haltère.", "Le patient tient debout sur un pied 30 s."],
      cot: "Nombre de levers complets.", positif: "En dessous de la norme (± 13 à 14 en 30 s) ; désaturation pendant le test.", diag: "Faiblesse des membres inférieurs, déconditionnement, désaturation d'effort.", incl: "Test fonctionnel.", src: ["rb_trans", "rb_covid", "rb_rdysp", "rb_rinsuf"] },
    rb_step: { nom: "Step test (montées de marche)", cat: "Fonctionnel", but: "Évaluer la tolérance à l'effort quand on ne dispose pas d'un couloir (alternative au TM6).",
      deroul: "Le patient monte et descend une marche à son rythme pendant un temps donné (30 s, 6 min pour le TS6) ; FC, SpO2 et Borg surveillés.",
      faux: ["Le patient marche dans un couloir de 30 m pendant 6 min.", "Le patient souffle dans un débitmètre de pointe.", "Le patient fait un reniflement maximal."],
      cot: "Nombre de montées.", positif: "Peu de montées, désaturation, dyspnée importante.", diag: "Déconditionnement, suivi de la revalidation.", incl: "Test fonctionnel.", src: ["rb_rdysp", "rb_trans"] },
    rb_pimax: { nom: "PImax et PEmax (pressions respiratoires maximales)", cat: "Respiratoire", but: "Mesurer la force des muscles inspiratoires (PImax) et expiratoires (PEmax).",
      deroul: "Embout buccal bouché, pince-nez : effort inspiratoire maximal à partir du VR (ou de la CRF) pour la PImax, effort expiratoire maximal à partir de la CPT pour la PEmax ; plateau d'au moins 1 s ; au moins 3 essais, garder le meilleur (écart < 20 %).",
      faux: ["Expiration forcée de 6 s pour mesurer le VEMS.", "Reniflement bref par une narine.", "Toux forte dans un débitmètre avec masque."],
      cot: "cmH2O, comparés aux valeurs prédites.", positif: "Valeurs basses : faiblesse des muscles respiratoires.", diag: "Faiblesse diaphragmatique, maladie neuro-musculaire, dosage de l'entraînement des inspirateurs.", incl: "Mesure instrumentale.", src: ["rb_bilans"] },
    rb_sniff: { nom: "SNIP (sniff nasal inspiratory pressure)", cat: "Respiratoire", but: "Mesurer la force inspiratoire sans embout buccal (utile chez le neuro-musculaire).",
      deroul: "Bouchon nasal dans une narine relié au capteur ; reniflements maximaux brefs par l'autre narine (< 500 ms chacun), ± 10 essais par narine ; on garde le meilleur.",
      faux: ["Effort inspiratoire maximal soutenu sur un embout buccal.", "Expiration forcée dans un spiromètre.", "Inspiration lente dans un spiromètre incitatif."],
      cot: "cmH2O.", positif: "Valeur basse : faiblesse des inspirateurs.", diag: "Atteinte neuro-musculaire, paralysie diaphragmatique.", incl: "Mesure instrumentale.", src: ["rb_bilans"] },
    rb_dep: { nom: "Débit expiratoire de pointe (DEP, peak flow)", cat: "Respiratoire", but: "Mesurer le débit maximal en début d'expiration forcée (gros troncs) ; surveillance de l'asthme.",
      deroul: "Debout, inspiration maximale puis expiration la plus rapide et brève possible dans le débitmètre de pointe ; 3 essais, garder le meilleur.",
      faux: ["Expiration lente et complète pendant 6 s pour mesurer la CV.", "Reniflement bref par une narine.", "Marche de 6 minutes."],
      cot: "L/min, comparé à la théorique ou au meilleur personnel.", positif: "Baisse (et variabilité) : obstruction des grosses voies, crise d'asthme.", diag: "Suivi de l'asthme ; ne remplace pas le VEMS.", incl: "Mesure instrumentale.", src: ["rb_efr", "rb_bilans"] },
    rb_pcf: { nom: "Peak cough flow (débit de pointe à la toux)", cat: "Respiratoire", but: "Évaluer l'efficacité de la toux.",
      deroul: "Débitmètre de pointe avec masque facial ; le patient tousse le plus fort possible ; plusieurs essais, garder le meilleur.",
      faux: ["Le patient expire lentement pendant 6 s.", "On ausculte pendant la toux.", "On compte les quintes de toux sur 24 h."],
      cot: "L/min.", positif: "< 160 L/min : toux inefficace (aide à la toux nécessaire).", diag: "Toux inefficace (neuro-musculaire, post-opératoire).", incl: "Mesure instrumentale.", src: ["rb_bilans"] },
    rb_ampli: { nom: "Ampliation thoracique (cirtométrie)", cat: "Respiratoire", but: "Mesurer la mobilité de la cage thoracique.",
      deroul: "Mètre ruban aux niveaux axillaire, mamelonnaire et xiphoïdien ; périmètre en inspiration maximale puis en expiration maximale ; on fait la différence.",
      faux: ["On mesure la distance doigts-sol.", "On mesure le débit de pointe.", "On compte la FR sur 30 s."],
      cot: "cm (différence inspiration - expiration).", positif: "Inférieure à la norme (± 5 à 10 cm, ± 7 cm en moyenne selon un rapport) : hypomobilité thoracique.", diag: "Raideur thoracique, restriction pariétale, suivi.", incl: "Mesure clinique.", src: ["rb_trans", "rb_rdysp", "rb_rinsuf"] },
    rb_bode: { nom: "Index de BODE", cat: "Respiratoire", but: "Estimer le pronostic (mortalité) du patient BPCO.",
      deroul: "Combine 4 éléments : BMI, obstruction (VEMS % prédit), dyspnée (mMRC) et exercice (distance au TM6), chacun converti en points.",
      faux: ["Somme de la FR, de la FC et de la SpO2.", "Questionnaire de 11 items sur la qualité de vie.", "Score de conscience de 3 à 15."],
      cot: "0 à 10 points.", positif: "Score élevé : risque de mortalité élevé.", diag: "Pronostic et suivi de la BPCO.", incl: "Score composite.", src: ["rb_fbpco", "rb_respi3"] }
  });

  // ===================== REMARQUES =====================
  M.REMARQUES = M.REMARQUES || [];
  M.REMARQUES.push(
    { g: "Contradictions entre supports", t: "Glasgow du patient intubé", s: "rb_trame", txt: "La trame donne 10/15 (pas de réponse verbale), un autre cours 11 (« un point minimum pour la parole »), un rapport « 9/15 sans la réponse verbale ». Note la réponse verbale « T » et demande la convention à ton prof." },
    { g: "Contradictions entre supports", t: "Repère de la carène", s: "rb_duprez", txt: "2 à 3, 3 ou 4 travers de doigt sous la fourchette sternale selon les supports ; un CR rappelle que ce n'est « pas systématiquement 3 travers de doigts ». Retiens l'angle de Louis (et D4-D5 en arrière)." },
    { g: "Contradictions entre supports", t: "Sadoul et mMRC", s: "rb_fbpco", txt: "La fiche BPCO écrit « SADOUL ou mMRC en 5 stades » (liste mMRC 0 à 4), le cours transversal parle de Sadoul en 6 stades, un rapport cote Sadoul stade 5. Ce sont deux échelles différentes ; le BODE utilise la mMRC." },
    { g: "Contradictions entre supports", t: "EVA ou échelle numérique", s: "rb_rinsuf", txt: "Les rapports écrivent « EVA » pour la dyspnée ou la douleur ; les correcteurs demandent « échelle numérique » quand on n'a pas de réglette." },
    { g: "Contradictions entre supports", t: "Cible de SpO2", s: "rb_lise1", txt: "94 à 98 % dans la plupart des cours, 96 à 98 % dans d'autres ; 88 à 92 % chez le BPCO partout." },
    { g: "Contradictions entre supports", t: "Seuil de PAM", s: "rb_pnrepsi", txt: "60 mmHg (valeur critique), 65, 80, voire « 100 = la référence » selon les supports ; le passage sur la PAM dans le cours de M. Duprez est difficile à interpréter." },
    { g: "Contradictions entre supports", t: "Définition de l'IRC", s: "rb_fbpco", txt: "PaO2 < 60 mmHg à l'état stable à l'air (cours de réa, Examens-Bilans) contre PaO2 < 70 mmHg sur deux prélèvements à 3 semaines d'intervalle (fiche BPCO)." },
    { g: "Contradictions entre supports", t: "Délai de compensation rénale", s: "rb_gazo", txt: "3 à 4 h pour débuter, 24 h, ou plusieurs jours selon les supports ; tous s'accordent : le rein est lent, le poumon immédiat." },
    { g: "Contradictions entre supports", t: "Norme des bicarbonates", s: "rb_rcol", txt: "22 à 26 mmol/L dans la plupart des supports, 20 à 29 dans un rapport de stage." },
    { g: "Contradictions entre supports", t: "Index cardio-thoracique", s: "rb_cr1211", txt: "< 0,5 dans la majorité des supports, 0,55 parfois ; « indice cardiaque < 1,5 » dans le CR du 12/11/2026 est une erreur probable." },
    { g: "Contradictions entre supports", t: "Emphysème et sinus costo-diaphragmatique", s: "rb_fbpco", txt: "« Effacement des sinus » (un cours), « angle ouvert » ou « augmenté » (autres). Le comblement blanc du sinus évoque un épanchement ; l'emphysème ouvre l'angle en aplatissant les coupoles." },
    { g: "Contradictions entre supports", t: "Valeurs de compliance", s: "rb_crombin", txt: "± 200 mL/cmH2O (Crombin, système sain), 60 à 200 en réanimation, « acceptable au-dessus de 30 » dans une synthèse. Vérifie toujours l'unité (mL/cmH2O ou L/mmHg)." },
    { g: "Contradictions entre supports", t: "Ampliation thoracique", s: "rb_rinsuf", txt: "Normes de 5 à 10 cm (homme ± 10, femme 5 à 10) ou « moyenne 7 cm » selon les supports." },
    { g: "Contradictions entre supports", t: "Foyer tricuspide", s: "rb_trans", txt: "4e ou 5e espace intercostal selon les supports." },
    { g: "Contradictions entre supports", t: "Effets Bohr et Haldane", s: "rb_cr1704", txt: "Un cours appelle « Aldhane/Bohr » l'effet de l'hyperoxie sur le CO2 : c'est l'effet Haldane (O2 → libération du CO2) ; l'effet Bohr est l'inverse (CO2 / acidose → libération de l'O2)." },
    { g: "Contradictions entre supports", t: "« PIF »", s: "rb_vnigazo", txt: "« PIF » désigne le rapport PaO2 / FiO2 dans les cours de ventilation mais semble désigner un débit inspiratoire de pointe dans une trame de bilan." },
    { g: "Erreurs repérées", t: "Calcul de compliance", s: "rb_vnigazo", txt: "« 17 cmH2O d'aide, Vt 420 mL → 18 mL/cmH2O » : 420 / 17 ≈ 24,7 mL/cmH2O." },
    { g: "Erreurs repérées", t: "Gazométries incohérentes", s: "rb_fondam", txt: "Avec Henderson-Hasselbalch : VNI gazo 2 (≈ 7,49), gazo 3 (≈ 7,18, donc pas « compensé »), BPCO IV 7,20/76/35 (≈ 7,29), 75 kg (≈ 7,44), 7,25/65/39 (≈ 7,40), 7,48/29/29 (≈ 7,62), 7,35/90/35 (≈ 7,21), 6,80/25/10 (≈ 7,22), 6,27/20/10 (≈ 7,32), BE −4 avec HCO3− 38, SaO2 98 % avec PaO2 60. Ne les apprends pas comme modèles." },
    { g: "Erreurs repérées", t: "OAP et diurétiques", s: "rb_cr0310", txt: "Le cas OAP conclut « pas de diurétiques car tension normale » alors que la TA est à 160/110 (hypertension) et que le cours dit ailleurs OAP → CPAP + diurétique." },
    { g: "Erreurs repérées", t: "Lactates et hypoxémie", s: "rb_recap", txt: "Un mini-cas utilise les lactates pour juger l'hypoxémie : l'hypoxémie se lit sur la PaO2 ; les lactates reflètent l'hypoxie / hypoperfusion tissulaire." },
    { g: "Erreurs repérées", t: "Test de réversibilité", s: "rb_bk2", txt: "Deux supports décrivent une inhalation d'allergène (aspirine) avant le bronchodilatateur : c'est un test de provocation bronchique ; la réversibilité se mesure avant / après bronchodilatateur seul (+ 12 % et + 200 mL)." },
    { g: "Erreurs repérées", t: "Brinkman du rapport BPCO", s: "rb_rdysp", txt: "Tabac depuis 35 ans mais calcul sur 18 ans (½ paquet × 18 = 9 PA) ; 10 à 15 cigarettes/j pendant 35 ans donnent ± 17 à 26 paquets-années. La fiche BPCO multiplie des cigarettes (et non des paquets) par les années." },
    { g: "Erreurs repérées", t: "Foie et coupole gauche", s: "rb_fbpco", txt: "La fiche BPCO écrit qu'un foie gonflé fait remonter la coupole « vers le haut à gauche » : le foie est à droite." },
    { g: "Erreurs repérées", t: "BPCO « obstructive et restrictive »", s: "rb_cr1303", txt: "Un CR cite la BPCO comme pathologie mixte à l'origine d'un syndrome restrictif ; la BPCO est définie comme obstructive (Tiffeneau < 0,70)." },
    { g: "Erreurs repérées", t: "Valeurs douteuses", s: "rb_vnigazo", txt: "« FR = 119 cpm » (sans doute 19) ; « DAV 4 à 6 mL/100 L » (sans doute /100 mL) ; « gradient de pression osmotique » dans l'OAP hémodynamique (c'est la pression hydrostatique)." },
    { g: "À vérifier avec tes profs", t: "Glasgow < 8 « 15 = seuil du coma »", s: "rb_trame", txt: "Formulation confuse d'un support : 15 est le score normal, le coma est sous 8." },
    { g: "À vérifier avec tes profs", t: "Exercices de gazométrie non corrigés", s: "rb_fincours", txt: "Les 5 gazométries de fin de cours (a à e) n'ont pas de correction : la lecture proposée dans la fiche (méthode pas à pas) est à valider." },
    { g: "À vérifier avec tes profs", t: "Position du saturomètre", s: "rb_pnrepsi", txt: "Majeur, index ou pouce de la main droite selon les supports." },
    { g: "À vérifier avec tes profs", t: "Lettre F de ABCDEFG", s: "rb_cr1211", txt: "« Found », « Field » ou « Forme » selon les années ; le contenu (matériel, corps étrangers) est le même." }
  );
})();
