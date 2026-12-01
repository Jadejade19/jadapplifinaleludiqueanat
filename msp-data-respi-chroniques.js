"use strict";
// MSP Respi : pathologies respiratoires chroniques (BPCO, asthme, mucoviscidose, DDB et pathologies restrictives / SAS / obésité-hypoventilation, cancer du poumon et chirurgie thoracique).
// Sources : CR MSP respi 2026-27 (01/10, 15/10, 22/10, 12/11, 19/11), cours PATHO RESPI 2025, RESPI DUPREZ, RESPI PEDIA, FICHE RESPI, cardio Lamotte,
// CR des années précédentes (Lise, groupes 2024-25), synthèses d'étudiants (Fiche BPCO, BPCO MSP, Mucoviscidose MSP, BK2...), rapports de stage.
(function () {
  const M = window.MSPDATA; if (!M) return;
  const LIB = "Bibliothèque MSP › ";
  const S = (k, t, f, kind) => (M.SRC[k] = { t, k: kind || "Cours respi", f: f ? LIB + f : undefined });
  const RA = "03_RESPI › A_Comptes rendus MSP 2026-27 (cette annee) › ";
  const RB = "03_RESPI › B_Comptes rendus MSP annees precedentes › ";
  const RC = "03_RESPI › C_Cours de base et fiches de cours › ";
  const RD = "03_RESPI › D_Syntheses et fiches d'etudiants › ";
  const RE = "03_RESPI › E_Rapports de stage (exemples) › ";
  // CR 2026-27
  S("rc_cr0110", "MSP respi 01/10/2026 (cours 2) : pneumothorax, médicaments, OAP, embolie, cas BPCO GOLD 3 (59 ans, banquier, ancien cavalier)", RA + "2026-10-01 - Respi - Cours 2 pneumothorax.docx", "CR 2026-27");
  S("rc_cr1510", "MSP respi 15/10/2026 : cas BPCO GOLD 4 hospitalisé (homme de 56 ans, lunettes 3 L/min)", RA + "2026-10-15 - Respi - Cas BPCO gold 4 hospitalise.pdf", "CR 2026-27");
  S("rc_cr2210", "MSP respi 22/10/2026 (cours 1) : OAP/ARDS (82 ans) et cas 2 BPCO stade 3 en exacerbation, GCS 9, intubé", RA + "2026-10-22 - Respi - Cas OAP - ARDS (82 ans).odt", "CR 2026-27");
  S("rc_cr1211", "MSP respi 12/11/2026 : auscultation, pression pleurale, positions, cas BPCO GOLD 4 obèse (63 ans, SMUR)", RA + "2026-11-12 - Respi - Auscultation.pdf", "CR 2026-27");
  S("rc_cr1911", "MSP respi 19/11/2026 : ventilation à pression positive + cas BPCO stade 4, GCS 3, réglage en VC", RA + "2026-11-19 - Respi - Ventilation positive + cas.docx", "CR 2026-27");
  S("rc_vm1911", "MSP respi 19/11/2026 : ventilation mécanique (cours structuré) + cas BPCO intubé en carbonarcose", RA + "2026-11-19 - Respi - Ventilation mecanique (cours).pdf", "CR 2026-27");
  S("rc_cours2", "MSP respi 2026-27, cours 2 : ventilation (physiologie), O2 chez le BPCO, radio de l'emphysème", RA + "2026 - Respi - Cours 2 ventilation (physiologie).pdf", "CR 2026-27");
  // Cours de base
  S("rc_patho", "Cours « MSP respi 2025 » (PATHO RESPI) : symptômes, BPCO, asthme, bronchiectasies, mucoviscidose, restrictif, néo, SAOS", RC + "PATHO RESPI.docx", "Cours respi");
  S("rc_duprez", "Cours de M. Duprez (RESPI DUPREZ) : physiologie, O2, BPCO, radio, atélectasie", RC + "RESPI DUPREZ.docx", "Cours du professeur");
  S("rc_pedia", "RESPI PEDIA : kiné respiratoire pédiatrique (mucoviscidose, asthme, bronchiolite)", RC + "RESPI PEDIA.docx", "Cours respi");
  S("rc_ficheR", "FICHE RESPI : acronymes de réa (BODE), O2, VNI, VI, radio, cas gazométriques", RC + "FICHE RESPI.docx", "Cours respi");
  S("rc_acro", "Fiche « Acronymes » : Glasgow, MARC, BODE, radio, MOVIES, MACROVIE", RC + "Acronymes.docx", "Cours respi");
  S("rc_lamotte", "Cours de M. Lamotte (cardio) : réadaptation, entraînement, renforcement, interval training, cas", RC + "cardio lamotte.pdf", "Cours du professeur");
  S("rc_crombin", "Physiologie respiratoire, cours de M. Crombin (notes)", RC + "Physio respi crombin EVA.pdf", "Cours du professeur");
  S("rc_ventart", "VENTILATION ARTIFICIELLE (fiche de cours)", RC + "VENTILATION ARTIFICIELLE.docx", "Cours respi");
  S("rc_techkr", "Techniques de KR (fiches : ELTGOL, ACBT, DA, ELPr, AFE, drainage postural, EDIC)", RC + "techniques de KR.docx", "Cours respi");
  S("rc_exabil", "Examens-Bilans : conception, mise au point du traitement (cours de réa)", RC + "Examens-Bilans - Conception mise au point TTT.docx", "Cours respi");
  S("rc_scaillet", "Synthèse du cours « bilan en réanimation » (fichier scaillet jado) : matériel, drains, lobectomie", RC + "scaillet jado.docx", "Synthèse d'étudiant");
  S("rc_recap", "RECAP CAS : mini-cas corrigés de réa et de pneumologie", RC + "RECAP CAS.docx", "Cours respi");
  S("rc_efr", "Explorations fonctionnelles respiratoires (fiche)", RC + "EXPLORATIONS FONCTIONNELLES RESPIRATOIRES.docx", "Cours respi");
  // CR années précédentes
  S("rc_premiers", "Notes de Lise (2023-24) « PREMIERS COURS » : cas 1, 2 et 4 (BPCO GOLD 3, coma hypercapnique, 09/11/23)", RB + "Notes de cours MSP de Lise (annee anterieure) › PREMIERS COURS .docx", "CR années précédentes");
  S("rc_lise3011", "Notes de Lise, cours du 30/11 : BPCO stade III en maison de repos, chirurgie abdominale, intubé", RB + "Notes de cours MSP de Lise (annee anterieure) › 3011 BPCO + chirurgie abdo + intubé.docx", "CR années précédentes");
  S("rc_lise2103", "Notes de Lise, 21/03 et 28/03 : pratique simulée BPCO, extubation, cas gazo, adénocarcinome en réa", RB + "Notes de cours MSP de Lise (annee anterieure) › 2103 dyspnée BPCO.docx", "CR années précédentes");
  S("rc_lise0404", "Notes de Lise, 04/04 : VI et VNI, cas lobectomie inférieure droite (de l'USI au cabinet)", RB + "Notes de cours MSP de Lise (annee anterieure) › 0404 la VI et la VNI.docx", "CR années précédentes");
  S("rc_lise1804", "Notes de Lise, 18/04 : détresse respiratoire aiguë, 60 ans, oncologie", RB + "Notes de cours MSP de Lise (annee anterieure) › 1804 détresse respi.docx", "CR années précédentes");
  S("rc_cr241121", "CR pratique simulée respi 21-22/11/2024 (cas BPCO stade 4 en réa ; cas post-op avec BPCO 2)", RB + "Notes de cours MSP 2024-25 › 24.11.21_Groupe C_Pratique Simulée respi.pdf", "CR années précédentes");
  S("rc_cr241205", "CR MSP respi 05/12/2024 : radio et cas d'exacerbation de BPCO stade 4", RB + "Notes de cours MSP 2024-25 › 24.12.05_Groupe B_ Radio et cas clinique.pdf", "CR années précédentes");
  S("rc_cr250424", "CR MSP respi 24/04/2025 : réa, graphiques, extubation, BPCO stade 3 aux urgences", RB + "Notes de cours MSP 2024-25 › 25.04.24_Groupe A_Cas clinique réa.pdf", "CR années précédentes");
  S("rc_cr250220", "CR MSP respi 20/02/2025 (MACROVIE) : mises en situation (BPCO qui désature, BPCO aux urgences)", RB + "Notes de cours MSP 2024-25 › 25.02.20 - Groupe D - Cas cliniques MACROVIE.pdf", "CR années précédentes");
  S("rc_cr250417", "CR MSP respi 17/04/2025 : cas réa (obésité-hypoventilation, BPCO IV sur Covid sous VNI)", RB + "Notes de cours MSP 2024-25 › 25.04.17_Groupe A_Cas clinique réa et urgence + théorie.pdf", "CR années précédentes");
  S("rc_cr250313", "CR MSP respi 13/03/2025 : syndrome restrictif, mucoviscidose, rappels", RB + "Notes de cours MSP 2024-25 › 25.03.13_Groupe B_Syndrome Restrictif _ Mucoviscidose _ Rappels.pdf", "CR années précédentes");
  S("rc_cr241128", "CR MSP respi 28/11/2024 : VNI et VI (BPCO et O2, effet Haldane)", RB + "Notes de cours MSP 2024-25 › 24.11.28_Groupe B_Ventilation non invasive et invasive.pdf", "CR années précédentes");
  S("rc_msprespi", "Notes 2024-25 « MSP RESPI » : mises en situation (BPCO qui désature, BPCO aux urgences, OAP)", RB + "Mes notes 2024-25 › MSP RESPI.docx", "CR années précédentes");
  S("rc_notesmuco", "Prise de notes « MSP RESPI » (trame d'anamnèse et de bilan, mucoviscidose)", RB + "Prises de notes diverses › MSP RESPI.docx", "CR années précédentes");
  // Synthèses d'étudiants
  S("rc_fbpco", "Fiche théorique BPCO (synthèse d'étudiant : GOLD, Brinkman, Fletcher, mMRC, auto-PEEP, dyspnée)", RD + "Fiche BPCO.pdf", "Synthèse d'étudiant");
  S("rc_bpcomsp", "BPCO MSP (synthèse d'étudiant : définitions, IRC, exacerbation, revalidation Langer 2009, Casaburi 2009, Garcia-Aymerich 2006)", RD + "BPCO MSP.pdf", "Synthèse d'étudiant");
  S("rc_muco", "Mucoviscidose MSP (synthèse d'étudiant, d'après le cours de Mme Daubechies)", RD + "Mucoviscidose_MSP.pdf", "Synthèse d'étudiant");
  S("rc_bk2", "Résumé kiné respi BK2 (synthèse d'étudiant : EFR, DEP, Fletcher, Brinkman, péri-opératoire)", RD + "Résumé kiné respi BK2_MSP.pdf", "Synthèse d'étudiant");
  S("rc_postop", "Spécificité post-op (synthèse d'étudiant : chirurgie abdominale et thoracique)", RD + "Spécificité post-op.pdf", "Synthèse d'étudiant");
  S("rc_med", "Médicaments et modes d'administration (synthèse d'étudiant)", RD + "Médicaments et modes d'administration_RESPI_MSP.pdf", "Synthèse d'étudiant");
  S("rc_medic", "Médication (synthèse d'étudiant : aérosolthérapie, 3 classes, mucoviscidose)", RD + "Médication.pdf", "Synthèse d'étudiant");
  S("rc_respi3", "RESPI3 (synthèse d'étudiant : trame de bilan, BODE, radio)", RD + "RESPI3.pdf", "Synthèse d'étudiant");
  S("rc_fincours", "Fin de cours 2024-25 (diapositives d'exposés : mini-cas BPCO et fibrose)", RD + "Fin-cours-24-25.pdf", "Synthèse d'étudiant");
  S("rc_synthq", "MSP RESPI synthèse des questions (trame d'anamnèse et de bilans)", RD + "MSP RESPI synthèse des questions.pdf", "Synthèse d'étudiant");
  S("rc_dysp", "Dyspnée MSP (synthèse d'étudiant : mécanismes, évaluation, traitement)", RD + "Dyspnée_MSP.pdf", "Synthèse d'étudiant");
  S("rc_techkrD", "Fiches techniques de KR (version synthèse d'étudiant)", RD + "techniques de KR.docx", "Synthèse d'étudiant");
  // Rapports de stage
  S("rc_rapbpco", "Rapport de stage corrigé : BPCO stade II en cabinet (femme de 56 ans, 2023)", RE + "rapport BPCO.docx", "Rapport de stage");
  S("rc_rapdysp", "Rapport de stage : BPCO, dyspnée, réhabilitation en centre (Mme C.B., 61 ans, 2023)", RE + "rapport dyspnée.pdf", "Rapport de stage");
  S("rc_collier", "Rapport de stage USI : BPCO décompensée par la grippe, emphysème sévère, 76 ans (2024)", RE + "RAPPORT DE STAGE_P4_COLLIER_CÉLIA 2.pdf", "Rapport de stage");
  S("rc_casrap", "CAS RAPPORT (exercices corrigés : pneumonie, pancréatite en USI, mises en situation)", RE + "CAS RAPPORT .docx", "Rapport de stage");
  S("rc_rapinsuf", "Rapport de stage : insuffisance respiratoire hypoxémiante, 78 ans, oncologie (2023)", RE + "rapport insuffisance respi.pdf", "Rapport de stage");
  // Hors cours
  S("rc_hors", "Complément hors cours : connaissances médicales standard (GOLD 2023 groupes ABE, CAT, mMRC, BODE, Sadoul, critères usuels)", undefined, "Référence (hors de tes cours)");

  const T = (rows, head) => `<table class="mt">${head ? `<tr>${head.map(h => `<th>${h}</th>`).join("")}</tr>` : ""}${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</table>`;
  const W = t => `<p class="small warn">⚠️ ${t}</p>`;
  const H = t => `<p class="small">ℹ️ Complément hors cours : ${t}</p>`;
  const q = (id, part, txt, a, d, src, expl) => ({ id, part, q: txt, a, d, src, expl });
  // Aides pour les cas
  const A = (qq, r, p) => ({ q: qq, r, p });
  const B = (b, r, ok) => ({ b, r, ok });
  const C = (t, ok, why) => (why ? { t, ok, why } : { t, ok });
  const anam = items => ({ type: "anamnese", titre: "Anamnèse", consigne: "Choisis les questions à poser, dans l'ordre.", items });
  const bil = (ordre, items) => ({ type: "bilans", titre: "Bilans", consigne: "Choisis les bilans à réaliser, dans l'ordre.", ordre, items });
  const obj = (src, items, titre) => ({ type: "choix", titre: titre || "Objectifs", consigne: "Coche les objectifs justes (du plus au moins prioritaire).", src, items });
  const ttt = (src, items, titre) => ({ type: "choix", titre: titre || "Traitement", consigne: "Coche les propositions de traitement justes.", src, items });
  const lec = (html, titre) => ({ type: "lecture", titre: titre || "Correction des profs", html });

  // =====================================================================
  // FICHE 1 : BPCO
  // =====================================================================
  const bpcoPro = [
    { id: "def", titre: "1. Définition, épidémiologie, tabac", src: ["rc_bpcomsp", "rc_fbpco", "rc_patho", "rc_duprez", "rc_bk2"], html: `
<p><b>BPCO</b> (bronchopneumopathie chronique obstructive) : maladie respiratoire chronique définie par une <b>obstruction permanente et progressive des voies aériennes</b>. Le terme regroupe la <b>bronchite chronique obstructive</b> et l'<b>emphysème</b> ; les deux formes aboutissent à l'insuffisance respiratoire chronique. L'obstruction limite les débits et rend les échanges gazeux moins efficaces.</p>
<ul>
<li>En France, la BPCO touche environ <b>5 %</b> de la population (chiffre de la synthèse BPCO MSP).</li>
<li>Cause principale : le <b>tabac</b> (85 % des cas selon le cours PATHO RESPI). Tous les fumeurs ne deviennent pas BPCO : environ <b>1 fumeur sur 5</b> (« roulette russe 1/5 »).</li>
<li>La cigarette contient environ <b>40 substances cancérigènes</b> qui agissent directement sur le système mucociliaire : l'activité des cils vibratiles est altérée et la production de mucus augmente.</li>
<li>Autre cause : le <b>déficit en alpha-1 antitrypsine</b> (protéine qui protège le poumon contre les enzymes qui détruisent le tissu élastique).</li>
<li>« La BPCO touche les petites voies, alors que l'asthme touche les grandes » (cours Duprez) : diminution du calibre des bronchioles (résistances) et destruction des alvéoles (échanges).</li>
</ul>
${W("Le cours PATHO RESPI écrit « la trypsine phagocyte le tissu respiratoire ». C'est l'élastase des neutrophiles qui détruit le tissu ; l'alpha-1 antitrypsine est l'inhibiteur de cette élastase. Voir REMARQUES.")}
<p><b>Déclin du VEMS (graphique de Fletcher)</b> : le VEMS est maximal vers <b>25 ans</b> (maturité respiratoire), puis il diminue lentement : <b>moins de 30 mL par an</b> chez le non-fumeur. Chez le fumeur sensible, la pente s'accélère (le cours PATHO RESPI cite une baisse de <b>100 mL par an</b>). Vers <b>50 %</b> du VEMS apparaissent les symptômes de dyspnée ; vers <b>25 à 30 %</b>, handicap sévère puis « zone de mort ». Si un fumeur arrête, il retrouve la pente d'une personne saine (on ne récupère pas le VEMS perdu) ; plus il arrête tard, plus la perte est grande. Limites de l'étude de Fletcher : petit échantillon, pas de femmes, travailleurs sains, suivi bref.</p>
<p><b>Quantifier le tabac</b> :</p>
${T([["Paquets-années (PA)", "nombre de paquets par jour × nombre d'années de tabagisme", "1 paquet/j pendant 40 ans = 40 PA ; 4 paquets/j pendant 5 ans = 20 PA"], ["Index de Brinkman (tel qu'écrit dans la fiche BPCO)", "nombre de cigarettes par jour (ou de paquets par jour) × nombre d'années", "C'est un produit, pas un rapport : on ne dit pas « paquets par année »"]], ["Index", "Calcul", "Exemple"])}
${H("l'index de Brinkman d'origine se calcule en cigarettes par jour × années (ex. 20 cigarettes × 40 ans = 800). Les cours et le correcteur des rapports l'utilisent souvent pour désigner les paquets-années : précise toujours l'unité au jury.")}
<p><b>Bronchite chronique</b> (définition <b>clinique</b>) : toux et expectoration chroniques <b>au moins 3 mois par an, depuis au moins 2 années consécutives</b>. Sa présence doit faire rechercher une BPCO par <b>spirométrie</b> ; son absence n'exclut pas une BPCO. Tous les BPCO ne sont pas bronchiteux chroniques, et plus la BPCO est sévère, moins la bronchite chronique domine.</p>
<p><b>Emphysème</b> (définition <b>anatomique</b>) : <b>élargissement anormal et permanent des espaces aériens au-delà des bronchioles terminales</b>, associé à la <b>destruction des parois alvéolaires</b>. Il se situe plus loin que l'asthme (bronchioles respiratoires et alvéoles). Une BPCO dominée par une dyspnée qui limite l'activité doit faire rechercher un emphysème, surtout avant <b>65 ans</b>.</p>
<p><b>Trois niveaux d'évolution</b> (fiche BPCO) et leur évaluation :</p>
${T([["Déficience de la ventilation pulmonaire (obstruction)", "EFR"], ["Incapacité à se mouvoir normalement (dyspnée, fatigue musculaire)", "Test de marche de 6 minutes, échelles visuelles analogiques, échelles de dyspnée"], ["Handicap (qualité de vie diminuée)", "Questionnaires et échelles de qualité de vie"]], ["Niveau", "Évaluation"])}
<p><b>Évolution</b> : déclin accéléré de la fonction respiratoire, risque d'exacerbations (pronostic vital), réduction de l'activité physique à cause de la dyspnée (cercle vicieux du déconditionnement), évolution possible vers l'<b>insuffisance respiratoire chronique</b>. Les <b>comorbidités</b> doivent être recherchées : elles aggravent les symptômes et le pronostic.</p>` },

    { id: "physio", titre: "2. Physiopathologie : obstruction, emphysème, air trapping", src: ["rc_patho", "rc_fbpco", "rc_bpcomsp", "rc_duprez", "rc_dysp", "rc_vm1911", "rc_cours2", "rc_bk2"], html: `
<p><b>Trois mécanismes</b> (cours PATHO RESPI) :</p>
<ol>
<li><b>Hypersécrétion et inflammation des glandes sous-muqueuses</b> des grandes bronches (partie réversible).</li>
<li><b>Installation progressive de tissu fibreux</b> au niveau des bronchioles (partie irréversible).</li>
<li><b>Emphysème</b> : perte de recul élastique et piégeage de l'air (air trapping).</li>
</ol>
<p>La lumière des petites bronches diminue par <b>œdème</b>, <b>sécrétions bronchiques</b> et <b>bronchoconstriction</b>. Loi de Poiseuille : la résistance dépend du rayon à la puissance 4, donc un petit rétrécissement donne une grosse résistance.</p>
<p><b>Mécanisme de l'emphysème</b> : substances toxiques du tabac → réaction des macrophages → cytokines qui attirent les neutrophiles → élastase et protéases → destruction du parenchyme élastique → <b>augmentation de la compliance</b> (jusqu'à environ 200 mL/cmH2O chez l'emphysémateux selon le cours 2 de 2026-27).</p>
${T([["Centrolobulaire (centro-acinaire)", "Dilatation des bronchioles terminales, disparition des structures élastiques : les bronches se ferment et l'air ne sort plus. Rapport V/Q diminué.", "Forme du fumeur"], ["Panlobulaire (pan-acinaire)", "Destruction des alvéoles ET des capillaires (membrane alvéolo-capillaire) : V et Q diminuent ensemble, rapport V/Q « normal ». Risque de collapsus des voies aériennes à l'expiration ; hypercapnie et hypoxie.", "Forme du déficit en alpha-1 antitrypsine (complément hors cours)"]], ["Type d'emphysème", "Ce qui se passe", "Remarque"])}
<p><b>Air trapping et hyperinflation dynamique</b> : le patient n'arrive pas à expirer tout son air ; à chaque cycle, un peu d'air reste dans l'alvéole (schéma demandé à l'examen). Il ventile alors dans son <b>VRI</b>, à haut volume, là où la compliance est mauvaise, et ses muscles inspiratoires sont en position défavorable (courbe tension-longueur). Le diaphragme est aplati : à l'inspiration, au lieu d'écarter les côtes, il les attire vers l'intérieur : c'est le <b>signe de Hoover</b> (diminution du diamètre de la partie basse du thorax à l'inspiration).</p>
<p><b>Auto-PEP (PEP intrinsèque)</b> : pression positive qui reste dans le thorax en fin d'expiration. Elle maintient les voies aériennes ouvertes mais <b>diminue le retour veineux</b>, ce qui peut faire chuter la pression artérielle systolique.</p>
${T([["Hyperinflation dynamique avec limitation intrinsèque du débit expiratoire", "BPCO"], ["Hyperinflation dynamique sans limitation du débit expiratoire", "Réglage inadapté du ventilateur"], ["Activité excessive des muscles expiratoires sans hyperinflation", "Toux"]], ["3 types d'auto-PEP (fiche BPCO)", "Exemple"])}
<p>Conséquences : augmentation du travail respiratoire, altération des échanges gazeux (rapport Vd/Vt), effets hémodynamiques délétères (baisse du retour veineux), et augmentation du risque d'exacerbation par diminution de la capacité inspiratoire à l'effort.</p>
<p><b>Comment diminuer l'air trapping et l'auto-PEP</b> : allonger le temps expiratoire (diminuer la FR, ou diminuer le temps inspiratoire : I/E de 1/2 vers 1/3) ; diminuer la demande ventilatoire (fièvre, stress, douleur) ; diminuer les résistances (aérosols bronchodilatateurs avant et pendant l'exercice) ; en revalidation, <b>arrêter ou diminuer l'exercice</b> pour faire baisser la FR ; expiration à <b>lèvres pincées</b>.</p>
<p><b>Constante de temps expiratoire</b> : l'expiration est normalement passive, son moteur est le recul élastique. Temps expiratoire = R × C. Chez l'emphysémateux, C augmente beaucoup, donc le temps nécessaire pour vider le poumon aussi : il faut environ <b>4 × R × C</b> pour 98 % de vidange. À l'effort, la FR monte, le temps expiratoire raccourcit et l'air se piège davantage : ces patients ne savent pas expirer plus vite et doivent limiter leur effort.</p>
<p><b>Point d'égale pression</b> : une contraction trop forte des expirateurs accessoires peut écraser (collaber) les bronches, surtout chez l'emphysémateux dont l'élastance est basse. L'expiration à <b>lèvres pincées</b> (pursed lips) augmente la pression à la bouche donc dans les bronches : bronchodilatation « naturelle », recul du point d'égale pression vers la bouche, allongement du temps expiratoire.</p>
<p><b>Dyspnée du BPCO</b> : perception consciente d'un désaccord entre la demande ventilatoire et les possibilités mécaniques du système thoraco-pulmonaire. C'est la <b>principale plainte</b> ; elle <b>n'est pas corrélée au degré d'obstruction</b> (VEMS) : certains patients très dyspnéiques ont un VEMS presque normal et inversement. Trois causes : <b>hyperinflation dynamique</b> (la plus fréquente), <b>limitation des débits expiratoires</b>, <b>fatigue musculaire</b>. Elle est perçue par les mécanorécepteurs pulmonaires et les propriocepteurs musculaires ; les facteurs psychoaffectifs (cortex limbique) la modulent : « pensez à calmer vos patients ». Le CO2 (hypercapnie) est le stimulus le plus fort de dyspnée.</p>
<p><b>Atteinte musculaire</b> : les désaturations libèrent des interleukines qui détruisent les fibres rouges (amyotrophie) ; inflammation systémique, stress oxydatif, testostérone plus basse, hypoxie chronique qui réduit la force (Casaburi 2009). Trois dysfonctions : diminution de la section musculaire ; diminution de la force du grand pectoral, du grand dorsal et du quadriceps ; manque de force du quadriceps corrélé à l'obstruction (mais il vient de l'atrophie). La <b>force musculaire périphérique est un facteur prédictif important de mortalité</b> (cours de M. Lamotte). Attention à la perte de poids : « <b>le gros maigrit, le maigre meurt</b> ».</p>
<p><b>Insuffisance respiratoire chronique (IRC)</b> : incapacité permanente de l'appareil respiratoire à assurer une hématose normale au repos (hypoxémie chronique). Diagnostic : <b>PaO2 &lt; 60 mmHg</b> sur <b>2 gazométries artérielles</b>, à l'état stable, à l'air ambiant, à <b>au moins 3 semaines d'intervalle</b>. IRC grave : PaO2 &lt; 55 mmHg, ou &lt; 60 mmHg avec insuffisance ventriculaire droite ou polyglobulie.</p>
${W("La fiche BPCO (synthèse d'étudiant) écrit « PaO2 &lt; 70 mmHg » pour l'IRC ; la synthèse BPCO MSP donne 60 mmHg, ce qui correspond au seuil d'hypoxémie des CR 2026-27. Retiens 60 mmHg.")}
<p><b>Polyglobulie</b> : en cas d'hypoxémie chronique, le rein sécrète de l'EPO et l'hémoglobine augmente : <b>Hb &gt; 18 g/dL chez l'homme, &gt; 16 g/dL chez la femme</b> ; GR &gt; 6,2 millions/mm³ (homme), &gt; 5,4 millions/mm³ (femme). Inconvénient : le sang devient plus visqueux, les résistances augmentent. En dessous de 90 % de saturation, le contenu artériel en O2 chute fortement.</p>
<p><b>Cœur pulmonaire chronique (insuffisance cardiaque droite)</b> : les résistances vers le poumon augmentent, le sang s'accumule en amont : <b>jugulaires dilatées</b>, <b>œdèmes des membres inférieurs</b>. L'air trapping augmente aussi la pression thoracique et dilate les jugulaires. Autres signes possibles : toux, dyspnée permanente, épanchements, vergetures (corticoïdes), risque d'œdème pulmonaire.</p>` },

    { id: "types", titre: "3. Pink puffer et blue bloater", src: ["rc_patho", "rc_fbpco", "rc_bpcomsp", "rc_cr0110", "rc_cr1510"], html: `
${T([
  ["Atteinte", "Alvéoles (emphysème)", "Bronches (bronchite chronique)"],
  ["Morphologie", "Grand, maigre, BMI bas, amyotrophie des MI, abdominaux dessinés (expiration active)", "« Petit gros tout bleu », surpoids, souvent syndrome métabolique (diabète, HTA, obésité)"],
  ["Couleur", "Rose, bien coloré : espace mort (ventilé, peu perfusé), pas de shunt, ne désature pas au repos", "Cyanosé ou rouge (le CO2 est vasodilatateur périphérique) : shunt, bas rapport V/Q, tendance à l'hypoxémie"],
  ["Respiration", "Lèvres pincées, position du cocher de fiacre, appui sur les coudes (cals aux coudes) pour fixer la ceinture scapulaire", "Encombré, sibilances, dort souvent assis au fauteuil"],
  ["Toux, crachats", "Tousse et crache peu", "Tousse et crache beaucoup"],
  ["CPT", "Augmentée (hyperinflation) ; DLCO diminuée", "Plus faible (non augmentée) ; DLCO mieux préservée"],
  ["Gaz du sang", "PaO2 normale au repos, baisse à l'effort ; peu hypercapnique", "PaO2 basse au repos, s'élève à l'effort (la ventilation alvéolaire augmente) ; hypercapnie fréquente"],
  ["Cœur", "Peu d'insuffisance cardiaque ; cœur en goutte à la radio", "Insuffisance cardiaque droite fréquente, OMI"],
  ["Radio", "Signes d'emphysème (grands poumons, coupoles plates, bulles)", "Pas de signes radio d'emphysème"],
  ["Évolution", "Meurt d'insuffisance respiratoire", "Meurt souvent d'infarctus et de complications cardiovasculaires"]
], ["", "Pink puffer (emphysémateux)", "Blue bloater (bronchiteux chronique)"])}
<p><b>Pourquoi le pink puffer est maigre</b> : son effort respiratoire est énorme, il consomme beaucoup d'énergie, et pour manger il doit arrêter de respirer. <b>Pourquoi il pince les lèvres</b> : en accélérant le débit, la pression dans la bronche baisse et elle s'écrase ; la résistance des lèvres maintient la pression en amont, donc dans les bronches, et empêche leur collapsus. Il réfléchit à son expiration.</p>
<p><b>Pourquoi le blue bloater grossit</b> : la sténose est interne ; s'il force, la bronche s'écrase davantage, donc il réduit ses efforts, ne bouge plus et grossit. L'inflammation de ses bronches « déborde » dans tout le corps (syndrome métabolique).</p>
<p><b>Rapport V/Q</b> (cours PATHO RESPI) : emphysème pur (pink puffer) = V/Q élevé (la perfusion diminue, la ventilation reste) ; bronchiteux = V/Q abaissé (la ventilation diminue).</p>
<p><b>Repérer le profil dès l'anamnèse</b> (CR 01/10/2026 et 15/10/2026) : BMI bas, maigreur et amyotrophie des MI = pink puffer ; position pour dormir (blue bloater ou obèse : dort souvent au fauteuil).</p>
<p><b>Position du cocher de fiacre</b> (assis penché en avant, avant-bras appuyés sur les cuisses ou une table) : détend les muscles respiratoires accessoires, fixe la ceinture scapulaire, facilite le travail du diaphragme et soulage la dyspnée ; souvent adoptée par les pink puffers (O'Neil 1983 : position préférée des dyspnéiques).</p>` },

    { id: "diag", titre: "4. Diagnostic et examens : EFR, radio, gazométrie, biologie", src: ["rc_patho", "rc_fbpco", "rc_bk2", "rc_duprez", "rc_cr241205", "rc_cours2", "rc_cr250424", "rc_vm1911", "rc_premiers", "rc_collier"], html: `
<p><b>Spirométrie</b> (pneumotachographe = appareil le plus fiable). Le diagnostic de BPCO repose sur un <b>rapport de Tiffeneau VEMS/CVF &lt; 0,70 après bronchodilatateur</b>. Normal : Tiffeneau &gt; 0,80. Quand le Tiffeneau est &lt; 0,70, c'est le <b>VEMS</b> (en % de la valeur prédite) qui donne la sévérité (classification GOLD).</p>
<ul>
<li><b>VEMS</b> (FEV1) : volume expiré pendant la 1<sup>re</sup> seconde d'une expiration forcée. Normalement 70 à 80 % de la CV sont expirés en 1 s. Il dépend de l'<b>âge</b> (baisse), de la <b>taille</b> (plus grand = plus élevé) et du <b>sexe</b> (plus élevé chez l'homme). Il faut toujours le rapporter à la CV ; la CV peut être remplacée par le VEM6 (volume expiré en 6 s).</li>
<li><b>Obstructif</b> : VEMS diminué, CV normale → Tiffeneau abaissé. <b>Restrictif</b> (ex. pneumonectomie) : VEMS et CV diminués → Tiffeneau normal mais poumon pas sain ; le restrictif se définit par une <b>CPT diminuée</b>.</li>
<li><b>Test de réversibilité</b> : on mesure le VEMS, on fait inhaler un bronchodilatateur de courte durée (SABA, salbutamol), on remesure. Réversible (asthme) si le VEMS gagne <b>plus de 12 % ET plus de 200 mL</b>. La BPCO est <b>non réversible</b> (ou incomplètement).</li>
<li><b>Courbe débit-volume</b> : la courbe expiratoire est abaissée et « s'écrase » ; plus elle se casse tôt, plus l'obstruction est haute. DEM75 = grosses voies (comme le DEP) ; DEM50 = petites voies. Partie inspiratoire anormale = obstruction extrathoracique ; partie expiratoire = obstruction intrathoracique.</li>
<li><b>Pléthysmographie</b> : objective l'air trapping (VR et CPT augmentés). <b>DLCO</b> : altération des échanges (diminuée dans l'emphysème).</li>
<li><b>DEP</b> (peak flow) : <b>pas utile dans la BPCO</b> car il ne mesure que les grosses bronches ; un BPCO peut avoir un DEP normal. C'est un outil de l'asthme.</li>
</ul>
${W("La fiche BPCO décrit le test de réversibilité comme « provoquer une crise d'asthme avec un allergène (aspirine) puis donner un bronchodilatateur ». Ce n'est pas un test de réversibilité (c'est un test de provocation, réservé au laboratoire). Voir REMARQUES.")}
<p><b>Exemple du cours (cas 4, 09/11/23)</b> : Tiffeneau à 30 % (norme VEMS/CV 75 %), VEMS à 40 % (norme 80 %), résistances augmentées de 204 % : écris toujours la norme ou la conclusion à côté des valeurs.</p>
<p><b>Radiographie de l'emphysème</b> (la méthode de lecture ABCDEFG est dans la fiche « Radio du thorax ») :</p>
${T([["A Airways", "Hauteur des poumons augmentée (norme ± 20 cm ; 27 cm dans le rapport USI ; « jusqu'à 10 cm de plus » selon la fiche respi) : grands poumons"], ["B Bones", "Côtes horizontales, clavicules horizontales, espaces intercostaux élargis"], ["C Cardiac", "Cœur vertical, étroit, « en goutte », médiastin affiné ; parfois cardiomégalie (fraction d'éjection parfois à 30 %) ; distension des artères pulmonaires"], ["D Diaphragme", "Coupoles abaissées et aplaties (l'auto-PEP pousse le poumon et le diaphragme vers le bas), angle costo-diaphragmatique ouvert"], ["Destruction", "Hyperclarté, raréfaction de la vascularisation, bulles à parois fines ; de profil : espaces clairs rétrosternal et rétrocardiaque augmentés"], ["F Found", "Cerclage sternal si thoracotomie, voie centrale, sonde, électrodes"]], ["Lettre", "Signe d'emphysème"])}
${W("Le cours 2 de 2026-27 cite « effacement des sinus costo-diaphragmatiques » comme signe d'emphysème ; d'autres supports parlent d'angle « ouvert » et réservent l'effacement du sinus à l'épanchement. Voir REMARQUES.")}
<p>Le <b>scanner thoracique</b> montre l'emphysème (ex. emphysème sévère à prédominance apicale) ; l'<b>échographie</b> peut confirmer un OAP associé.</p>
<p><b>Gazométrie</b> (interprétation de base : fiche « Gazométrie ») : le BPCO évolué vit avec une PaCO2 élevée et des <b>bicarbonates élevés</b> (compensation rénale) : « pour lui ce sont des bicarbonates normaux ». Exemple (CR 24/04/2025) : pH 7,40, PaCO2 70 mmHg, PaO2 60 mmHg, HCO3- 39 mmol/L = BPCO stade 3 <b>compensé chroniquement</b>. En exacerbation, la PaCO2 monte plus vite que les reins ne compensent : <b>acidose respiratoire</b> (pH &lt; 7,35) malgré des HCO3- élevés.</p>
<p>Objectif en réanimation (CR 19/11/2026) : <b>corriger le pH (≥ 7,30 à 7,35), pas normaliser la PaCO2</b>. Faire baisser trop vite la PaCO2 à 40 chez un patient qui a des HCO3- à 37 donnerait une <b>alcalose métabolique post-hypercapnique</b>.</p>
<p><b>Biologie</b> : polyglobulie (Hb, GR), CRP en cas d'infection ; en cas de doute d'embolie, D-dimères.</p>` },

    { id: "gold", titre: "5. Classification GOLD, traitement médical et échelles", src: ["rc_fbpco", "rc_patho", "rc_bpcomsp", "rc_cr1510", "rc_cr0110", "rc_cr2210", "rc_cr1911", "rc_cr250424", "rc_med", "rc_acro", "rc_respi3", "rc_hors"], html: `
<p><b>Classification GOLD spirométrique</b> (Tiffeneau &lt; 0,70 dans tous les stades ; VEMS en % de la valeur prédite) :</p>
${T([
  ["GOLD 1 : léger", "VEMS ≥ 80 %", "En général pas dyspnéique", "Bronchodilatateur de courte durée (aérosol doseur) + vaccination contre la grippe"],
  ["GOLD 2 : modéré", "50 % ≤ VEMS &lt; 80 %", "Souvent dyspnée d'effort non reconnue", "Idem + bronchodilatateur de longue durée + <b>rééducation à l'effort</b>"],
  ["GOLD 3 : sévère", "30 % ≤ VEMS &lt; 50 %", "Dyspnée avec diminution de la capacité d'exercice, fatigue, parfois exacerbations répétées : handicap important", "Idem + corticoïdes inhalés (ex. Symbicort, Pulmicort)"],
  ["GOLD 4 : très sévère", "VEMS &lt; 30 % (ou &lt; 50 % avec insuffisance respiratoire chronique)", "Qualité de vie très altérée, dyspnée au moindre effort ou au repos, parfois insuffisance cardiaque droite", "Idem + <b>oxygénothérapie</b>"]
], ["Stade", "VEMS", "Symptômes", "Traitement (fiche BPCO)"])}
<ul>
<li>« L'intensité des symptômes est <b>mal corrélée</b> avec les stades » : un GOLD 2 peut être très gêné, un GOLD 4 peut être actif.</li>
<li>Plus de <b>2 exacerbations par an</b> = risque de sévérité.</li>
<li>CR 22/10/2026 : un BPCO stade 3 reçoit en principe des <b>bronchodilatateurs de courte et longue durée + une corticothérapie</b>. CR 19/11/2026 : un BPCO stade 4 a <b>oxygénothérapie, exercice physique, glucocorticoïdes, bronchodilatateurs</b>.</li>
<li>CR 15/10/2026 : GOLD 4 (VEMS 13 % dans le cas) : O2 au minimum <b>19 h par jour</b> ; attente de greffe de poumons. CR 24/04/2025 : « un stade 4 serait oxygénodépendant ».</li>
</ul>
${W("Le cours de réa (Examens-Bilans) donne 16 h sur 24 pour l'O2 de l'insuffisant respiratoire chronique ; le CR du 15/10/2026 dit 19 h par jour. Garde le chiffre du CR 2026-27 et sache que l'O2 de longue durée dépend de la gazométrie (IRC), pas seulement du stade.")}
<p><b>Groupes de risque GOLD</b> (absents de tes notes de cours) :</p>
${H("depuis GOLD 2023, on combine les symptômes et les exacerbations de l'année écoulée en 3 groupes : <b>A</b> = 0 ou 1 exacerbation modérée sans hospitalisation et peu de symptômes (mMRC 0-1 ou CAT &lt; 10) ; <b>B</b> = même risque d'exacerbation mais symptômes importants (mMRC ≥ 2 ou CAT ≥ 10) ; <b>E</b> = 2 exacerbations modérées ou plus, ou au moins 1 hospitalisation, quels que soient les symptômes. L'ancienne grille <b>ABCD</b> (2011-2022) séparait le haut risque en C (peu symptomatique) et D (très symptomatique). Le grade spirométrique (1 à 4) et le groupe (A, B, E) s'écrivent ensemble, par exemple « GOLD 3 E ».")}
<p><b>Médicaments cités dans les cours</b> (la pharmacologie détaillée et les techniques d'inhalation sont dans la fiche « Médicaments et aérosols ») :</p>
${T([
  ["Bronchodilatateurs bêta-2 mimétiques de courte durée (SABA)", "Ventolin (salbutamol), Airomir", "En crise ou à la demande ; tachycardie, tremblements, énervement"],
  ["Anticholinergiques", "Atrovent ; Spiriva (tiotropium, longue durée)", "Casaburi 2009 : le tiotropium 1 fois par jour améliore la dyspnée d'effort et l'endurance"],
  ["Association", "Duovent (bêta-2 + anticholinergique)", "Aérosol"],
  ["Bêta-2 longue durée + corticoïde inhalé", "Symbicort, Innovair", "Traitement de fond GOLD 3-4"],
  ["Corticoïde inhalé", "Pulmicort (budésonide)", "« Corticoïde bronchique, BPCO GOLD 3 et 4 » ; mycose buccale (se rincer la bouche)"],
  ["Triple association ou inhalateur à poudre", "Elebrato (1 inhalation le matin)", "Cas du rapport BPCO stade II"],
  ["Mucolytique", "Lysomucil (orthographié aussi isomusine, lisomucyle)", "Fluidifie : le kiné doit passer après ; danger chez celui qui tousse mal (« on risque de le noyer dans ses sécrétions »)"],
  ["Antibiotique", "Augmentin (large spectre)", "Exacerbation infectieuse ; attention au choc anaphylactique"],
  ["Diurétique", "Lasix", "OMI, OAP associé"]
], ["Classe", "Exemples", "À retenir"])}
<p><b>Corticoïdes inhalés seuls</b> (synthèse médicaments) : ils réduisent la fréquence des exacerbations (preuve faible) ; leur arrêt augmente les symptômes et le risque d'exacerbation (preuve modérée) ; ils n'ont <b>aucun effet sur la mortalité</b> (preuve élevée). Les corticoïdes au long cours donnent une <b>peau fine et fragile</b>, des hématomes, une ostéoporose et une amyotrophie (seul le renforcement musculaire les combat).</p>
<p><b>Échelles et index</b> :</p>
${T([
  ["mMRC (modified Medical Research Council)", "Dyspnée chronique en 5 stades (0 à 4) : 0 = efforts soutenus (monter 2 étages) ; 1 = marche rapide ou en pente ; 2 = marche à plat derrière une personne de son âge ; 3 = doit s'arrêter après quelques minutes ou une centaine de mètres à plat (mesurer la distance) ; 4 = au moindre effort"],
  ["Sadoul", "Dyspnée chronique (utilisée en stage et dans les rapports) : stade 2 dans les cas BPCO de cabinet ; stade 5 = dyspnée au moindre effort"],
  ["Borg (CR10)", "Dyspnée en aigu et pendant l'effort ; cible d'entraînement 5-6/10"],
  ["Échelle numérique (EN) ou EVA 0-10", "Dyspnée aiguë, en urgence, pour suivre l'évolution (EN demandée par les correcteurs si on n'a pas de vraie réglette EVA)"],
  ["CAT, St George (SGRQ), VQ11", "Qualité de vie (CAT ou St George selon le cours PATHO RESPI ; VQ11 utilisé dans un rapport : 30/55 = mauvaise qualité de vie)"],
  ["BODE", "Index pronostique de survie (mortalité) du BPCO : B = Body (BMI, seuil 21 kg/m²), O = Obstruction (VEMS en % du prédit), D = Dyspnée, E = Exercice (6MWT, de &lt; 149 m à &gt; 350 m)"],
  ["Test de marche de 6 minutes", "Capacité d'exercice ; « n = 600 m » (cours PATHO RESPI) ; normes seniors citées dans les rapports : 482 m (femme) ; 550 m (homme) selon la fiche MK1"]
], ["Outil", "Contenu"])}
${H("grades de Sadoul : 1 = dyspnée pour des efforts importants ou au-delà du 2e étage ; 2 = au 1er étage, à la marche rapide ou en légère pente ; 3 = à la marche normale sur terrain plat ; 4 = à la marche lente ; 5 = au moindre effort. Le CAT (COPD Assessment Test) comporte 8 items cotés de 0 à 5 (total 0 à 40) ; ≥ 10 = symptômes importants. Points du BODE (total 0 à 10) : VEMS ≥ 65 % = 0, 50-64 = 1, 36-49 = 2, ≤ 35 = 3 ; 6MWT ≥ 350 m = 0, 250-349 = 1, 150-249 = 2, ≤ 149 = 3 ; mMRC 0-1 = 0, 2 = 1, 3 = 2, 4 = 3 ; BMI &gt; 21 = 0, ≤ 21 = 1. Plus le score est haut, plus la mortalité est élevée.")}
${W("La fiche BPCO écrit « Sadoul ou mMRC en 5 stades » et décrit la mMRC ; la fiche Acronymes met « Sadoul » dans le D du BODE. Ce sont deux échelles différentes (le BODE d'origine utilise la mMRC). Voir REMARQUES.")}` },

    { id: "exac", titre: "6. Exacerbation : définition, gravité, prise en charge (étage, urgences, réa)", src: ["rc_bpcomsp", "rc_patho", "rc_cr1510", "rc_cr1911", "rc_vm1911", "rc_cr2210", "rc_lise3011", "rc_cr250220", "rc_cr250424", "rc_cr241205", "rc_msprespi", "rc_ficheR", "rc_exabil"], html: `
<p><b>Définition</b> : majoration des symptômes respiratoires au-delà des variations quotidiennes, <b>durant plus de 48 h ou nécessitant une modification du traitement</b>. Elle peut mettre en jeu le pronostic vital : on parle alors d'<b>exacerbation sévère ou de décompensation</b>. Le patient cumule sa symptomatologie et celle d'un facteur déclenchant (infection virale ou bactérienne, grippe, Covid, pneumonie, allergie) : plus de sécrétions, plus de toux, plus de dyspnée.</p>
<p><b>Signes de gravité</b> (cours PATHO RESPI et CR 2026-27) :</p>
<ul>
<li><b>Cyanose</b> ; saturation trop basse pour la cible (le cours PATHO RESPI dit « si saturation &lt; 92 %, O2 ») ;</li>
<li><b>Muscles accessoires</b> (tirage des scalènes, SCOM) et <b>mouvement paradoxal</b> (désynchronisation thoraco-abdominale : le ventre rentre à l'inspiration) ;</li>
<li><b>OMI</b> (insuffisance cardiaque droite) ;</li>
<li><b>Confusion, somnolence</b> : hypercapnie qui s'installe, risque de <b>carbonarcose</b> (coma hypercapnique : élévation rapide de la PaCO2 qui intoxique le cerveau) ; le bilan de conscience est « très lié au bilan respiratoire » ;</li>
<li><b>Instabilité hémodynamique</b> (tachycardie, hypotension) ; FR élevée ; impossibilité de tousser efficacement.</li>
</ul>
<p><b>À l'étage (hospitalisé, non intubé)</b> : voir le cas du 15/10/2026. Priorités : <b>diminuer la dyspnée</b>, <b>diminuer l'encombrement</b>, <b>éduquer à la toux</b>, <b>renforcer</b>, <b>diminuer les œdèmes</b>. Moyens : ACBT et lèvres pincées (allonger le temps expiratoire), proclive au lit (pompe des chevilles, « squat » au lit), perroquet (travail des MS), mobilisations, marche. Le <b>bulling</b> (souffler dans une bouteille d'eau) ne se fait plus : risque infectieux par l'eau stagnante. Chez un patient <b>qui retient son CO2</b>, le traitement de choix est la <b>VNI à 2 niveaux de pression</b> : on ventile les alvéoles et on diminue le CO2.</p>
<p><b>Désaturation à la marche</b> (patient BPCO en pneumologie, lunettes à 6 L/min, SpO2 88 % au repos) : <b>anticiper</b> (augmenter le débit avant de partir, prévoir des pauses et des chaises dans le couloir) ; on peut mettre un <b>masque par-dessus les lunettes</b> (chirurgical, à aérosol type DTM) pour limiter la dilution ; si SpO2 70 % avec dyspnée : arrêt sur une chaise, augmenter fortement le débit, contrôler la saturation ; si 80 % malgré tout : ajouter un masque, appeler à l'aide pour un masque à réservoir sur une 2<sup>e</sup> bouteille. CR 19/11/2026 : « ne pas avoir peur de l'O2 » : quelques minutes d'O2 en plus pour corriger une désaturation ne posent pas problème ; ce qu'il faut éviter, c'est de laisser durablement un BPCO à 95 % et plus. Une fois corrigé, on redescend.</p>
<p><b>Aux urgences</b> (exemples des cours) :</p>
<ul>
<li><b>BPCO stade III de maison de repos</b>, SpO2 80 % sous 2 L/min, somnolent (Lise 30/11) : augmenter l'O2 franchement (en urgence on ne monte pas progressivement ; resaturation en 30 s, désaturation en 100 s), viser 88-92 %, aspirer avec une canule de Guedel, réausculter, demander une gazométrie (acidose hypercapnique) puis <b>ventiler</b> (BAVU, VNI) : le patient trop somnolent ne peut pas augmenter sa FR, on agit sur le Vt.</li>
<li><b>BPCO « glissé dans son lit »</b>, 6 L/min, SpO2 85 % : le réinstaller (86 %), ausculter, toux contrôlée. Encombrement à l'auscultation, toux efficace qui ne ramène rien et TA 150/85 : penser à un <b>OAP</b> (confirmé à l'échographie) → <b>CPAP</b>. Pour une hypoventilation de la base droite, décubitus latéral gauche ou droit : les deux se justifient.</li>
<li><b>« On t'appelle pour faire cracher un BPCO stade 3 »</b> (CR 24/04/2025) : voir le cas ; bronchodilatateurs, sérum physiologique, AFE, ELTGOL en décubitus latéral, O2 pour revenir à 88 %.</li>
</ul>
<p><b>Ventilation non invasive</b> : indiquée dans la décompensation hypercapnique (acidose respiratoire) ; elle peut échouer (gazométrie qui s'aggrave, Glasgow qui baisse) : on intube. Les réglages de la VNI sont dans la fiche « VNI ».</p>
<p><b>En réanimation, le BPCO intubé</b> (CR 22/10 et 19/11/2026, CR 05/12/2024) : critère d'intubation = Glasgow qui chute (GCS 3/15 : risque de reflux gastrique, il faut protéger les voies aériennes). Le piège : le patient est souvent <b>hypotendu</b> (76/34, 76/32) et tachycarde. La pression positive diminue le retour veineux, la précharge, le débit cardiaque et la TA. <b>Priorité : le maintenir en vie</b>, donc pression intrathoracique la plus basse possible : <b>petit Vt</b> (4 mL/kg de poids idéal ou moins), <b>PEP à 0</b>, FiO2 100 % au départ puis viser 88-92 %, I/E 1/2 ou plus long en expiration, FR augmentée pour la ventilation minute mais en surveillant l'auto-PEP. Une fois la TA stabilisée (remplissage, vasopresseurs), on remonte la PEP et on corrige l'acidose. Avec une PEP de 10-12 et un Vt de 6-8 mL/kg, le patient du 22/10/2026 « est décédé ». Les principes généraux des réglages sont dans la fiche « Ventilation invasive ».</p>
<p><b>Trachéotomie</b> chez le BPCO : réduit l'espace mort (environ 150 mL) et les résistances ; on ne peut pas laisser un patient intubé indéfiniment.</p>
<p><b>Rôle du kiné en réa</b> (BPCO intubé) : surveiller les paramètres ventilatoires (pression plateau &lt; 30 cmH2O, auto-PEP), localiser et aspirer l'encombrement, positions (en ventilation invasive, le poumon à ventiler en <b>supra-latéral</b>), prévenir les complications d'alitement, mobiliser et verticaliser dès que possible, participer au sevrage (passage en aide inspiratoire, critères d'extubation), rassurer.</p>` },

    { id: "o2", titre: "7. Oxygène chez le BPCO : cible 88-92 % et pourquoi", src: ["rc_cr1911", "rc_vm1911", "rc_cours2", "rc_cr0110", "rc_cr1510", "rc_cr1211", "rc_lise3011", "rc_cr250424", "rc_fbpco", "rc_dysp", "rc_exabil", "rc_cr241205", "rc_cr250417"], html: `
<p><b>Cible SpO2 chez le BPCO : 88 à 92 %</b> (patient sain : 96-98 %). « Ne pas suroxygéner un patient BPCO. » Au-dessus de 92 %, on peut provoquer une <b>hypercapnie induite par l'hyperoxygénation</b>.</p>
<p><b>Mécanisme 1 : vasoconstriction hypoxique (effet Euler-Liljestrand)</b>. Dans une alvéole remaniée ou mal ventilée, la PAO2 baisse et la PACO2 monte ; quand la PAO2 alvéolaire est &lt; 60 mmHg, les capillaires autour se contractent et le sang est redirigé vers les alvéoles saines (on ne perfuse pas une zone mal ventilée). Si on donne trop d'O2, la PAO2 remonte aussi dans ces alvéoles, la vasoconstriction est levée, ces zones sont reperfusées alors qu'elles échangent mal : le sang y reste chargé en CO2 (PCO2 veineuse ± 45 mmHg) → le déséquilibre V/Q s'aggrave et la <b>PaCO2 monte</b>. C'est la raison principale.</p>
<p><b>Mécanisme 2 : effet Haldane</b>. L'hémoglobine a une affinité variable pour l'O2 et le CO2 selon le milieu ; dans un milieu très riche en O2, elle augmente son affinité pour l'O2 et <b>libère le CO2</b> → la capnie augmente. L'effet n'est pas propre au BPCO : à l'effort, il joue dans l'autre sens (au muscle, riche en CO2, l'Hb lâche l'O2). Les cours l'appellent aussi « Haldane/Bohr ».</p>
<p>« Tous les patients BPCO ne réagissent pas à ça, mais comme on ne peut pas prédire, on prend nos précautions. »</p>
<p><b>Mais l'hypoxémie est l'urgence</b> : en désaturation (à la marche, en exacerbation), on augmente l'O2 jusqu'à revenir dans la cible ; « ce qui doit t'inquiéter, c'est la saturation, pas le débit ». L'hypercapnie induite demande une exposition prolongée. Au jury, on dit : « le patient est oxygéné avec tel dispositif, à tel débit, SpO2 de tant » ; on ne parle pas de débit au patient, on vise une saturation. CR 05/12/2024 : chez un BPCO intubé en choc et hypoxémique, « ici suroxygéner le BPCO est utile » (FiO2 100 % d'abord).</p>
<p><b>Repères pratiques</b> :</p>
<ul>
<li>Toujours demander la <b>quantité d'O2</b> administrée après avoir lu la saturation : une SpO2 n'a de sens qu'avec la FiO2.</li>
<li>SpO2 = reflet moins précis de la SaO2 (différence de 2-3 %, dans un sens ou dans l'autre) ; la SaO2 (gazométrie) prend en compte toutes les formes d'hémoglobine.</li>
<li>Lunettes : max théorique 6 L/min (lésions des fosses nasales, humidification imparfaite) ; en urgence on peut monter plus. 3 L/min aux lunettes ≈ FiO2 30 % (CR 15/10/2026).</li>
<li>Si l'augmentation du débit ne suffit pas : <b>DTM</b> ou masque chirurgical par-dessus les lunettes (étanchéité, réserve d'O2) ; puis masque à réservoir ; en cas de VNI, régler la FiO2 sur la cible 88-92 %.</li>
<li>Optiflow (haut débit nasal) chez le BPCO du 15/10/2026 : 60 L/min, FiO2 30 % ; petite PEP de 3-4 cmH2O max si bouche fermée ; gaz humidifié et réchauffé.</li>
<li>Un BPCO sous VNI à <b>SpO2 100 %</b> est trop oxygéné (cas du 17/04/2025) : risque de carbonarcose.</li>
<li>L'oxygénothérapie diminue la dyspnée uniquement si la dyspnée est <b>hypoxémiante</b> (PaO2 &lt; 60 mmHg, SpO2 ≈ 90 %).</li>
</ul>
<p><b>Précautions et contre-indications relatives</b> (cours de réa) : la suroxygénation est dangereuse chez le BPCO et dans le syndrome obésité-hypoventilation (hypercapnie, coma) ; « certains BPCO (pink puffer, blue bloater) » sont listés comme contre-indications relatives : il ne s'agit pas de refuser l'O2 mais de le <b>titrer</b>.</p>
<p>Les interfaces, débits et FiO2 sont détaillés dans la fiche « Oxygénothérapie ».</p>` },

    { id: "anam", titre: "8. Anamnèse ciblée du BPCO", src: ["rc_cr0110", "rc_cr1510", "rc_cr1211", "rc_premiers", "rc_rapbpco", "rc_rapdysp", "rc_ficheR", "rc_synthq", "rc_fbpco"], html: `
<p>Adapte l'anamnèse au contexte : on ne fait pas le même interrogatoire chez un BPCO intubé en réa (dossier, famille) que chez un BPCO suivi en cabinet. Questions types tirées des cas de cours :</p>
${T([
  ["Identité, BMI", "Âge, taille, poids, BMI avec unité : profil pink puffer (BMI bas, amyotrophie) ou blue bloater ; perte de poids récente (« le gros maigrit, le maigre meurt »)"],
  ["Histoire de la maladie", "Depuis quand est-il diagnostiqué ? Stade GOLD, VEMS, dernière EFR ; motif d'hospitalisation (exacerbation, désaturation) ; évolution depuis l'admission"],
  ["Exacerbations", "Combien par an ? La dernière ? Hospitalisations, passage en réa, intubation ? Facteur déclenchant (grippe, Covid, pneumonie)"],
  ["Tabac", "Fume-t-il encore ? Depuis quand, combien (paquets-années) ? Date d'arrêt ; exposition professionnelle et polluants"],
  ["Médication", "Inhalateurs (bronchodilatateurs courte et longue durée, corticoïdes), aérosols, mucolytique, antibiotique, diurétique, anticoagulant (fibrillation auriculaire, embolie, stent), corticoïdes oraux"],
  ["Oxygène à domicile", "Oui ? Débit, interface, combien d'heures par jour ? (GOLD 4 : au moins 19 h/j selon le CR 15/10/2026)"],
  ["Antécédents", "Cardiopathie, insuffisance cardiaque droite, HTA, diabète, ostéoporose, SAS, anxiété ou dépression, cancer, opérations (bulles, lobectomie)"],
  ["Examens complémentaires", "Radio, scanner, EFR, gazométrie, prise de sang (avec normes ou conclusion)"],
  ["Symptômes", "Dyspnée : au repos ou à l'effort, depuis quand, ce qui la soulage ou l'aggrave ; toux (matin), expectorations (quantité, couleur) ; encombrement"],
  ["Sommeil", "Dort-il à plat, avec combien d'oreillers, au fauteuil (blue bloater, obèse) ? Réveils par la dyspnée ?"],
  ["Activité et autonomie", "Périmètre de marche, escaliers, AVJ, sport, aides techniques ; autonomie avant l'hospitalisation (chez une personne âgée intubée : regarder les pieds, déformés si sédentaire depuis longtemps)"],
  ["Logement, entourage", "Étages, ascenseur, chambre en haut ou en bas ; vit seul ou en couple ; aides à domicile (infirmière, repas), maison de repos"],
  ["Profession, loisirs", "Métier actuel ou ancien (manuel ?), passions (le cas du 01/10/2026 : banquier, équitation)"],
  ["Hygiène de vie", "Hydratation (combien et comment), alcool, alimentation, vaccins (grippe)"],
  ["Psychologique", "Moral, anxiété (fréquente), kinésiophobie"],
  ["Objectifs du patient", "Être moins essoufflé, arrêter de fumer, rentrer chez soi, remarcher"],
  ["Kiné antérieure", "A-t-il déjà fait de la revalidation, de la kiné respiratoire ?"]
], ["Thème", "Questions"])}
${W("Un piège classique : poser des questions sans intérêt pour le cas (groupe sanguin, détails sans conséquence sur le traitement). Chaque question doit servir le bilan ou le traitement.")}` },

    { id: "bilans", titre: "9. Bilans du BPCO, dans l'ordre de l'examen", src: ["rc_cr1510", "rc_cr0110", "rc_cr1211", "rc_cr2210", "rc_premiers", "rc_rapbpco", "rc_rapdysp", "rc_cr250424", "rc_cr241121", "rc_fbpco", "rc_patho"], html: `
<ol>
<li><b>Constat d'attitude</b> : où et comment est le patient (lit semi-assis, fauteuil), conscient ou non, dispositifs (lunettes, masque, VNI, Optiflow, sonde nasogastrique, voie centrale sous-clavière ou jugulaire avec risque de pneumothorax, cathéter artériel radial pour TA continue et gazométrie, sonde urinaire, pousse-seringue). Signes typiques : <b>thorax en tonneau</b>, <b>lèvres pincées</b>, <b>cocher de fiacre</b>, <b>cals aux coudes</b>, enroulement des épaules, hyperventilation, <b>tirage</b> (sus-sternal, intercostal, sous-sternal ; scalènes, SCOM), <b>signe de Hoover</b>, désynchronisation thoraco-abdominale, cyanose.</li>
<li><b>Paramètres vitaux</b> : SpO2 (avec le débit et l'interface !), FC, FR, TA (systolique, diastolique, moyenne), température. Norme TA citée : 120/90 (CR 01/10/2026). La SpO2 utilise une lumière rouge (oxyhémoglobine) et infrarouge (désoxyhémoglobine). Attention à la fiabilité du saturomètre (comparer avec le pouls).</li>
<li><b>Conscience</b> : Glasgow (OVM, 3 à 15 ; &lt; 8 = coma ; intubé = max 11/15) ; confusion, apathie, somnolence = hypercapnie qui s'installe ?</li>
<li><b>Bilan respiratoire</b> :
<ul>
<li><b>Auscultation</b> symétrique, antérieure et postérieure, membrane sur la peau, branches du stéthoscope vers l'avant ; bronches souches (encombrement : sous l'angle de Louis, 2 travers de doigts en latéral ; carène) ; sommets (dômes rétroclaviculaires si amyotrophie) ; bases : en avant pas plus bas que l'appendice xiphoïde, en arrière jusqu'aux dernières côtes. Bruit diminué (hypoventilation), sibilants (bronchospasme : bronchodilatateur), crépitants, bruits d'encombrement.</li>
<li><b>Toux</b> : sèche ou grasse, productive, efficace ? Bonne sangle abdominale (diastasis des grands droits) ? Aide : coussin serré contre le ventre.</li>
<li><b>Expectorations</b> : couleur, viscosité, quantité (<b>&gt; 30 mL par 24 h = encombrement</b>, indication de désencombrement), sang. Trop visqueuses : mucolytique.</li>
<li><b>Dyspnée</b> : Borg en aigu, Sadoul ou mMRC en chronique, échelle numérique 0-10 en urgence ; facteurs qui soulagent (orthopnée, position) ; nombre d'oreillers.</li>
<li><b>Pattern respiratoire</b> : type (thoracique, abdominal), rapport Ti/Te, mobilité thoracique (périmétrie : inspiration max - expiration max, norme moyenne ± 7 cm ; 4 cm dans 2 rapports), spirométrie incitative (CV, ex. Voldyne).</li>
<li>Gazométrie, radio, EFR si disponibles.</li>
</ul></li>
<li><b>Bilan cutané-trophique</b> : cyanose (hypoxémie : teint bleuté ; anémie : teint pâle), <b>couperose</b> (vaisseaux du visage), <b>peau fine et fragile</b>, hématomes (corticoïdes, anticoagulants), <b>OMI</b> (godet), marbrures (choc), escarres (talons, sacrum), TVP, hippocratisme digital (fréquent chez l'insuffisant respiratoire ou cardiaque), dermite ocre.</li>
<li><b>Bilan de la douleur</b> : souvent pas de douleur mais une « gêne respiratoire » (vue au bilan de dyspnée) ; douleurs pectorales, diaphragme, contractures des petits pectoraux chez le BPCO chronique.</li>
<li><b>Bilan psychologique</b> : anxiété très fréquente (relaxation, massage), dépression, kinésiophobie.</li>
<li><b>Bilan musculaire</b> : <b>signes d'amyotrophie</b> : vaste médial, loge antérieure de jambe (crête tibiale saillante, tibial antérieur), <b>1<sup>er</sup> interosseux dorsal</b> de la main, <b>temporal</b> et <b>intercostaux</b> (stade avancé, malnutrition), masse rétroclaviculaire (tachypnéique, BPCO). Testing ciblé : <b>quadriceps</b> (verrouillage du genou) et <b>triceps brachial</b> (transferts) : « les deux muscles à cibler si peu de temps ».</li>
<li><b>Bilan fonctionnel</b> : transferts (lit-fauteuil), marche, <b>lever de chaise 30 s</b>, <b>6MWT</b> (SpO2, FC, dyspnée avant et après ; ne pas le faire sans la place nécessaire), Timed Up and Go, montées de genoux 2 min, step test, escaliers. Exemples de normes utilisées dans les rapports : lever de chaise 30 s : 13 ; flexion de coude 30 s : 13 ; montées de genoux 2 min : 69 ; 6MWT femme : 482 m ; TUG : 7 s.</li>
<li><b>Bilan articulaire</b> : <b>pas pertinent</b> en MSP respi sauf antécédent (prothèse, limitation) ; chez le BPCO chronique de cabinet, la mobilité thoracique et des épaules peut être utile.</li>
</ol>
${W("CR 01/10/2026 : « Si il n'y a pas écrit antécédent prothèse de genou ou limitation, ne pas faire de bilan articulaire en MSP respi. »")}` },

    { id: "kine", titre: "10. Traitement kiné : dyspnée, encombrement, toux, muscles", src: ["rc_fbpco", "rc_dysp", "rc_cr1510", "rc_bk2", "rc_techkr", "rc_lise2103", "rc_cr250424", "rc_lise3011", "rc_cr0110", "rc_collier"], html: `
<p><b>Lutter contre la dyspnée</b> :</p>
<ol>
<li><b>Expiration à lèvres pincées</b> (pursed lips) : recule le point d'égale pression, dilate les bronches, allonge le temps expiratoire, diminue l'air trapping. Consigne : inspirer par le nez, expirer lentement bouche pincée, environ 2 fois plus longtemps.</li>
<li><b>Positions</b> : cocher de fiacre (penché en avant, appui de la ceinture scapulaire : améliore l'efficacité ventilatoire) ; le décubitus dorsal réduit le plus l'hyperinflation (Perez Bogerd 2009) mais ne réduit pas la dyspnée et n'est pas choisi par les patients (souvent orthopnéiques).</li>
<li><b>Vibrations manuelles douces</b> sur le thorax (stimulent les fuseaux neuromusculaires des intercostaux) : soulagement de courte durée, le cerveau s'habitue et l'air trapping reste.</li>
<li><b>Air froid sur la joue</b> (territoires V2-V3 du trijumeau) : réduit beaucoup la sensation de dyspnée (Freedman 1988), surtout en cas d'hypercapnie et de résistances augmentées ; <b>menthol inhalé</b> (Nishino 1997).</li>
<li><b>Oxygène</b> seulement si la dyspnée est hypoxémiante ; <b>revalidation à l'effort</b> (le meilleur traitement à long terme) ; tiotropium ; morphine systémique et héliox (médical).</li>
<li><b>Facteurs psychoaffectifs</b> : calmer, rassurer, relaxation, musique, empathie, hypnose ; faire comprendre au patient qu'il progresse.</li>
</ol>
<p><b>Lutter contre l'air trapping à l'effort</b> : expiration active avec les abdominaux (augmente l'élastance), diminuer le temps inspiratoire (I/E 1/3, mais travail du diaphragme augmenté), diminuer la FR (ralentir ou arrêter l'exercice), bronchodilatateurs avant et pendant l'exercice, lèvres pincées.</p>
<p><b>Désencombrement</b> (indiqué si sputum <b>&gt; 30 mL/24 h</b> ou encombrement à l'auscultation ; 3 buts : réduire l'encombrement, éviter les atélectasies, éviter l'hyperinflation ; une toux efficace est le but final). Techniques citées pour le BPCO : <b>ACBT</b> (indiqué dans la décompensation du BPCO et la bronchectasie ; contre-indiqué dans l'<b>emphysème</b> : risque de collapsus bronchique à l'expiration forcée), <b>ELTGOL</b> (poumon à désencombrer en infralatéral ; encombrement distal ; contre-indiqué si dyspnée, décompensation cardio-respiratoire), <b>drainage autogène</b>, <b>AFE</b> lentes (« pas validé mais efficace », conscientise la phase expiratoire). Les étapes, positions et dosages sont dans la fiche « Techniques de désencombrement ». Après un mucolytique ou un aérosol de sérum physiologique, le kiné passe désencombrer.</p>
${W("Les supports semblent se contredire : ACBT « indiquée dans la décompensation du BPCO » mais « contre-indiquée dans l'emphysème ». La logique : chez l'emphysémateux (pink puffer), l'expiration forcée écrase les bronches ; on privilégie des expirations lentes (ELTGOL, DA, AFE lentes, lèvres pincées).")}
<p><b>Éducation à la toux</b> : toux contrôlée (huffing), coussin serré contre l'abdomen, position qui rend la toux moins pénible, ne pas tousser « pour rien ».</p>
<p><b>Encombrement chez l'intubé</b> : aspiration endotrachéale (ne pas descendre plus loin que la carène, aspirer en remontant), changements de position (poumon encombré orienté pour drainer), mobilisations avant l'aspiration (elles mobilisent les sécrétions). Les AFE sur un intubé sont « pas terribles » (surpression qui interfère avec le respirateur) ; on récolte souvent les sécrétions le matin à la toilette (toux spontanée). Patient somnolent non intubé : aspiration avec canule de Guedel.</p>
<p><b>Ventilation</b> : chez le patient hypercapnique, la VNI est le traitement kiné de choix ; au BAVU en urgence si le patient est trop somnolent. Chez l'intubé : supra-latéral pour la zone à ventiler.</p>
<p><b>Lutte contre l'amyotrophie et le déconditionnement</b> (dès l'hospitalisation) : mobilisations actives, proclive avec pompe des chevilles et « squats » au lit, écrase-coussin (quadriceps), perroquet et poulies (MS), Motomed, ballon de baudruche, ballon en bout de lit (triple extension), lever, fauteuil, marche avec O2 adapté. MIRE : Motivation, Intensité, Répétition, Encouragements.</p>
<p><b>Œdèmes</b> : contractions répétées du triceps sural, massage circulatoire, déclive ; signaler au médecin (diurétique).</p>
<p><b>Anxiété</b> : relaxation, massage, explications, présence.</p>` },

    { id: "reval", titre: "11. Revalidation (réhabilitation) du BPCO", src: ["rc_bpcomsp", "rc_lamotte", "rc_rapbpco", "rc_rapdysp", "rc_fbpco"], html: `
<p><b>Pourquoi</b> : la <b>fatigue musculaire est la première limite à l'exercice</b> du BPCO, plus que la limitation ventilatoire (Casaburi 2009) ; dans 70 % des cas, l'épreuve d'effort du BPCO est limitée par la fatigue périphérique et/ou la dyspnée (cours de M. Lamotte) ; en réadaptation cardiaque, la fatigue périphérique est la cause d'arrêt dans 86 % des cas. « Un entraînement qui ne vise pas la force est voué à l'échec. »</p>
<p><b>Activité physique et survie</b> (Garcia-Aymerich, Thorax 2006, 2386 BPCO suivis 20 ans) : une activité physique moyenne ou élevée diminue le risque d'hospitalisation ; association positive entre activité et survie ; marcher ou faire du vélo <b>2 h par semaine ou plus</b> réduit de <b>30 à 40 %</b> le risque d'admission pour BPCO et la mortalité respiratoire.</p>
<p><b>Entraînement aérobie</b> (Langer 2009) : effets positifs sur la capacité d'exercice, la qualité de vie et la dyspnée d'effort. La haute intensité apporte plus de bénéfices physiologiques, mais beaucoup de patients en sont incapables ; un entraînement modéré donne des effets comparables sur la qualité de vie.</p>
${T([["Intensité", "50-60 % de la VO2max ; Borg 5-6/10 (ou FC 70-85 % de la FCmax atteinte à l'épreuve d'effort, cours de M. Lamotte)"], ["Durée", "20 à 60 min"], ["Fréquence", "3 à 5 fois par semaine (idéal 3 ; entretien 2)"], ["Interval training", "Même efficacité que l'endurance à travail total égal : 30-60 s à 90-100 % de la VO2max, ratio effort/récupération 1/2 (ex. 1 min à 90 % / 2 min à 60-70 %) ; progression en réduisant la récupération (2/4, 2/3, 2/2, 1/1). Première application en 1982 chez des insuffisants respiratoires (Gimenez)."], ["Programme", "Minimum 20 séances ; 2/3 à 3/4 du temps en dynamique, le reste en renforcement ; échauffement et retour au calme"]], ["Paramètre", "Recommandation"])}
<p><b>Renforcement musculaire</b> (Langer 2009) : améliore la force et la capacité d'exercice ; exercices des bras avec poids libres : moins de dyspnée et de fatigue dans les activités qui sollicitent les bras. Endurance + renforcement &gt; endurance seule (M. Lamotte). Dosage : <b>2-3 fois par semaine, 60-80 % de la 1RM, 8-15 répétitions</b>, 3 séries, récupération ≥ 1 min entre séries ; <b>éviter le Valsalva</b> (expirer pendant l'effort) ; chez le patient sous corticoïdes, le renforcement est le seul moyen de restaurer masse musculaire et densité osseuse (Braith 2003 : 2 fois par semaine à 15 RM).</p>
<p><b>Surveillance pendant l'effort</b> : SpO2 (cible 88-92 % chez le BPCO, ajuster l'O2), FC, dyspnée (Borg) ; si l'air trapping augmente (dyspnée qui monte, FR élevée), ralentir ou arrêter pour diminuer la FR ; bronchodilatateur avant l'effort si prescrit.</p>
<p><b>Phases</b> : phase 1 à l'hôpital (limiter les effets de l'alitement : muscle -1 % par jour, VO2max -1 à 2 % par jour) ; phase 2 en centre, cabinet ou domicile ; phase 3 d'entretien. 50 % du bénéfice acquis en 5 mois est perdu en 3 mois d'inactivité.</p>
<p><b>Équipe pluridisciplinaire</b> : nutrition, aérosols, arrêt du tabac, éducation. Points d'éducation : arrêt du tabac (préserve la fonction respiratoire), hydratation (1,5 à 2 L/j pour fluidifier), alimentation (un BMI bas est associé à une mortalité augmentée chez le BPCO ; l'état nutritionnel est lié à la fréquence des exacerbations), connaissance de la maladie et des signes d'exacerbation, prise correcte des inhalateurs, vaccination, activité physique quotidienne (marche).</p>` },

    { id: "cabinet", titre: "12. BPCO stable en cabinet : objectifs court, moyen et long terme", src: ["rc_rapbpco", "rc_rapdysp", "rc_lamotte", "rc_bpcomsp"], html: `
<p>Synthèse des deux rapports de stage corrigés (BPCO stade II en cabinet ; BPCO avec dyspnée en centre de rééducation) et du cours de revalidation :</p>
${T([
  ["Court terme", "Éducation : tabac, hydratation, alimentation (risque de perte de poids), connaissance de la maladie ; maintenir l'activité physique (marche) ; réentraînement à l'effort (tapis, vélo) ; endurance dans les escaliers (augmenter progressivement le nombre de marches) ; endurance des quadriceps (chaise contre le mur, squats, fentes) ; diminuer douleurs et contractures (pectoraux, diaphragme : massage, étirements) ; diminuer la kinésiophobie (refamiliarisation aux escaliers en sécurité)"],
  ["Moyen terme", "Renforcement MS et MI (élastiques, squats, fentes, steps, assis-debout, haltères) ; endurance des extenseurs du tronc et des abdominaux (gainage) ; augmenter l'ampliation thoracique et diminuer la rigidité (postures, mobilité thoracique, ouverture) ; désencombrer si sécrétions ; augmenter la CV (spiromètre incitatif type Voldyne, pause télé-inspiratoire, PEP) ; diminuer la dyspnée (revalidation, lèvres pincées, relaxation) ; programme d'exercices à domicile"],
  ["Long terme", "Augmenter l'endurance (tapis incliné, vélo, rameur, interval training) ; reprise d'un sport (natation, marche) ; intensifier (charges, durée) ; entretenir les volumes et les acquis ; autonomie à long terme (auto-rééducation)"]
], ["Terme", "Objectifs et moyens"])}
<p><b>Exemple de conclusion kiné</b> (rapport stade II) : patiente de 56 ans, BPCO stade II post-tabagique, très autonome, qui travaille, répond bien à la réhabilitation à l'effort ; Sadoul stade 2 ; quasiment pas de gêne dans la vie quotidienne.</p>
<p><b>Remarques du correcteur</b> sur ces rapports : écrire « RAS » plutôt que « ventilation fluide » ; ne pas mettre EVA si on n'utilise pas une vraie EVA (échelle numérique) ; paramètres vitaux complets (TA) ; préciser qu'une dyspnée attribuée aux jambes est une « pénibilité des MI » ; ne pas faire un 6MWT sans la place nécessaire (vent, extérieur) ; reformuler les paroles du patient de façon scientifique ; écrire le BMI avec son unité.</p>` },

    { id: "pieges", titre: "13. Pièges du jury, red flags et critères d'arrêt", src: ["rc_cr0110", "rc_cr1510", "rc_cr1911", "rc_vm1911", "rc_cr1211", "rc_cr241205", "rc_lise2103", "rc_cr250424", "rc_patho", "rc_fbpco"], html: `
<ul>
<li><b>Ne pas suroxygéner</b> (cible 88-92 %) <b>mais ne jamais laisser désaturer</b> : l'hypoxémie est l'urgence ; corriger puis redescendre.</li>
<li>Toujours donner la SpO2 <b>avec</b> l'interface et le débit (ou la FiO2).</li>
<li>Chez le BPCO intubé hypotendu : <b>d'abord l'hémodynamique</b> (petit Vt, PEP 0), ensuite la capnie. « Ce qui va tuer le patient, c'est sa tension basse. »</li>
<li>Viser un <b>pH ≥ 7,30-7,35</b>, pas une PaCO2 à 40 (alcalose post-hypercapnique).</li>
<li>Les bicarbonates élevés sont « normaux pour lui » (compensation chronique).</li>
<li><b>Pas de bilan articulaire</b> sans antécédent ; bilan musculaire ciblé (quadriceps, triceps brachial).</li>
<li><b>Pas de bulling</b> (risque infectieux) ; chez l'emphysémateux, éviter les expirations forcées (collapsus) : ACBT contre-indiqué.</li>
<li>Dyspnée : Borg ou échelle numérique en aigu, Sadoul ou mMRC en chronique ; ne pas confondre Sadoul et mMRC.</li>
<li>La dyspnée n'est pas corrélée au VEMS ; l'intensité des symptômes est mal corrélée aux stades GOLD.</li>
<li>Le DEP ne sert pas au suivi du BPCO.</li>
<li>Un BPCO encombré dont la toux est efficace mais ne ramène rien, hypertendu, orthopnéique : penser <b>OAP</b> (CPAP, pas désencombrement).</li>
<li>Somnolence, confusion chez un BPCO : hypercapnie (gazométrie, ventiler) ; ne pas mettre en décubitus latéral un patient en détresse et trop somnolent.</li>
<li>Le profil pink puffer se repère dès le BMI : penser dénutrition, amyotrophie, éducation nutritionnelle.</li>
</ul>
<p><b>Red flags / arrêter ou adapter la séance</b> (d'après les cas de cours) : SpO2 qui reste sous la cible malgré l'augmentation de l'O2 ; dyspnée qui s'aggrave avec tirage, mouvement paradoxal, FR élevée ; somnolence ou confusion (hypercapnie, carbonarcose) ; tachycardie importante, hypotension, marbrures (choc) ; douleur thoracique ; hémoptysie (massive si &gt; 100 mL/j : urgence) ; OMI qui s'aggravent ou jugulaires turgescentes (cœur droit) ; signes de TVP ; fièvre (exacerbation infectieuse). Prévenir le médecin. La douleur intense d'un patient se signale toujours au médecin.</p>` }
  ];

  const bpcoQ = [
    // ---- def
    q("b1", "def", "La BPCO se définit par :", ["une obstruction permanente et progressive des voies aériennes"], ["une obstruction intermittente et totalement réversible", "une diminution isolée de la CPT", "une inflammation aiguë des alvéoles d'origine bactérienne"], "rc_bpcomsp"),
    q("b2", "def", "Quelle proportion de la population française la synthèse BPCO MSP attribue-t-elle à la BPCO ?", ["Environ 5 %"], ["Environ 0,5 %", "Environ 20 %", "Environ 40 %"], "rc_bpcomsp"),
    q("b3", "def", "Selon le cours PATHO RESPI, quelle part des BPCO est due au tabac ?", ["85 %"], ["25 %", "50 %", "100 %"], "rc_patho"),
    q("b4", "def", "Quelle proportion de fumeurs développe une BPCO selon le cours ?", ["Environ 1 sur 5"], ["Tous les fumeurs", "1 sur 100", "9 sur 10"], "rc_patho", "La « roulette russe 1/5 » : tous les fumeurs ne deviennent pas BPCO."),
    q("b5", "def", "Combien de substances cancérigènes la cigarette contient-elle selon le cours ?", ["Environ 40"], ["Environ 4", "Environ 400", "Aucune, seule la nicotine est toxique"], "rc_patho"),
    q("b6", "def", "Quels effets la fumée de cigarette a-t-elle sur le système mucociliaire ? (plusieurs réponses)", ["Altération de l'activité des cils vibratiles", "Augmentation de la production de mucus"], ["Augmentation de la vitesse de battement ciliaire", "Diminution de la production de mucus"], "rc_patho"),
    q("b7", "def", "Hors tabac, quelle cause génétique de BPCO (emphysème) les cours citent-ils ?", ["Le déficit en alpha-1 antitrypsine"], ["La mutation du gène CFTR", "La trisomie 21", "Le déficit en surfactant"], "rc_patho"),
    q("b8", "def", "Quel est le rôle de l'alpha-1 antitrypsine ?", ["Inhiber l'élastase (protéases) qui détruit le tissu élastique pulmonaire"], ["Phagocyter le tissu pulmonaire", "Fabriquer le surfactant", "Transporter l'oxygène dans le sang"], "rc_patho", "Le cours PATHO RESPI écrit « la trypsine phagocyte le tissu » : c'est une erreur ; l'antitrypsine protège le tissu contre l'élastase."),
    q("b9", "def", "Selon le cours de M. Duprez, la BPCO touche surtout :", ["les petites voies aériennes"], ["uniquement la trachée", "les grandes bronches comme l'asthme", "la plèvre"], "rc_duprez", "« La BPCO touche les petites voies, alors que l'asthme touche les grandes. »"),
    q("b10", "def", "À quel âge le VEMS est-il maximal (graphique de Fletcher) ?", ["Vers 25 ans"], ["Vers 10 ans", "Vers 45 ans", "Vers 60 ans"], "rc_fbpco"),
    q("b11", "def", "Quel déclin annuel du VEMS est considéré comme normal chez le non-fumeur ?", ["Moins de 30 mL par an"], ["Environ 100 mL par an", "Environ 300 mL par an", "Aucun déclin avant 70 ans"], "rc_fbpco"),
    q("b12", "def", "Quel déclin du VEMS le cours PATHO RESPI cite-t-il chez le fumeur ?", ["100 mL par an"], ["10 mL par an", "30 mL par an", "1 L par an"], "rc_patho"),
    q("b13", "def", "Selon le graphique de Fletcher, à partir de quel VEMS apparaît la dyspnée ?", ["Vers 50 % du VEMS"], ["Vers 90 %", "Vers 75 %", "Vers 10 %"], "rc_fbpco"),
    q("b14", "def", "Que se passe-t-il quand un fumeur sensible arrête de fumer (Fletcher) ?", ["Il retrouve une pente de déclin comparable à celle d'un sujet sain"], ["Il récupère tout le VEMS perdu", "Son VEMS continue de chuter à 100 mL par an", "Son VEMS augmente de 12 % par an"], "rc_fbpco", "On ne récupère pas le VEMS perdu ; plus on arrête tard, plus la perte est grande."),
    q("b15", "def", "Quelles sont les limites de l'étude de Fletcher citées dans la fiche BPCO ? (plusieurs réponses)", ["Petit échantillon", "Pas de femmes", "Suivi bref"], ["Étude réalisée uniquement chez des enfants"], "rc_fbpco"),
    q("b16", "def", "Un patient a fumé 4 paquets par jour pendant 5 ans. Combien de paquets-années ?", ["20 PA"], ["9 PA", "1,25 PA", "54 PA"], "rc_fbpco", "4 paquets/j × 5 ans = 20 paquets-années."),
    q("b17", "def", "Une patiente a fumé 1 paquet par jour pendant 40 ans. Combien de paquets-années ?", ["40 PA"], ["4 PA", "20 PA", "400 PA"], "rc_premiers"),
    q("b18", "def", "Un patient a fumé un demi-paquet par jour pendant 18 ans. Combien de paquets-années ?", ["9 PA"], ["18 PA", "36 PA", "4,5 PA"], "rc_rapdysp", "0,5 × 18 = 9 paquets-années."),
    q("b19", "def", "La bronchite chronique se définit par une toux et une expectoration :", ["au moins 3 mois par an, au moins 2 années consécutives"], ["au moins 3 semaines, une seule fois", "au moins 1 mois par an pendant 5 ans", "chaque matin pendant 1 semaine"], "rc_bpcomsp"),
    q("b20", "def", "La définition de la bronchite chronique est :", ["clinique"], ["anatomique", "spirométrique", "radiologique"], "rc_bpcomsp"),
    q("b21", "def", "Que faire chez un patient présentant une bronchite chronique ?", ["Rechercher une BPCO par spirométrie"], ["Conclure qu'il est forcément BPCO", "Conclure qu'il n'est pas BPCO", "Faire un test de la sueur"], "rc_bpcomsp", "Sa présence doit faire rechercher une BPCO ; son absence n'exclut pas une BPCO. La fiche BPCO qui écrit « tous les bronchiteux chroniques sont BPCO » se trompe."),
    q("b22", "def", "L'emphysème se définit :", ["anatomiquement, par un élargissement permanent des espaces aériens au-delà des bronchioles terminales avec destruction des parois alvéolaires"], ["cliniquement, par une toux 3 mois par an", "par un Tiffeneau supérieur à 0,80", "par une hyperréactivité bronchique réversible"], "rc_bpcomsp"),
    q("b23", "def", "Quand faut-il rechercher un emphysème chez un BPCO selon la synthèse BPCO MSP ?", ["Dyspnée qui limite l'activité, surtout avant 65 ans"], ["Toux sèche isolée après 80 ans", "Toujours avant toute séance de kiné", "Uniquement en cas de fièvre"], "rc_bpcomsp"),
    q("b24", "def", "Associe chaque niveau d'évolution à son évaluation : l'incapacité (dyspnée, fatigue) s'évalue par :", ["le test de marche de 6 minutes et les échelles de dyspnée"], ["les EFR seules", "le questionnaire de qualité de vie seul", "la radiographie du thorax"], "rc_fbpco", "Déficience → EFR ; incapacité → 6MWT, échelles ; handicap → qualité de vie."),
    q("b25", "def", "Quelles complications ou évolutions de la BPCO cite la synthèse BPCO MSP ? (plusieurs réponses)", ["Exacerbations", "Insuffisance respiratoire chronique", "Réduction de l'activité physique (déconditionnement)"], ["Guérison spontanée après 60 ans"], "rc_bpcomsp"),
    // ---- physio
    q("b30", "physio", "Quels sont les 3 mécanismes de la BPCO selon le cours PATHO RESPI ? (plusieurs réponses)", ["Hypersécrétion et inflammation des glandes sous-muqueuses", "Fibrose progressive des bronchioles", "Emphysème"], ["Bronchospasme totalement réversible", "Épanchement pleural"], "rc_patho"),
    q("b31", "physio", "Quelle partie de l'atteinte bronchique de la BPCO est irréversible ?", ["La fibrose des bronchioles"], ["L'hypersécrétion des glandes", "Le bronchospasme", "L'œdème de muqueuse"], "rc_patho"),
    q("b32", "physio", "Selon la loi de Poiseuille, la résistance des voies aériennes dépend :", ["du rayon à la puissance 4"], ["du rayon au carré", "de la longueur à la puissance 4", "uniquement de la viscosité du gaz"], "rc_patho"),
    q("b33", "physio", "Dans l'emphysème, quelle cellule libère l'élastase qui détruit le parenchyme ?", ["Le polynucléaire neutrophile, attiré par les cytokines des macrophages"], ["Le globule rouge", "Le pneumocyte de type II", "Le lymphocyte B producteur d'IgE"], "rc_patho"),
    q("b34", "physio", "Quel est l'effet de l'emphysème sur la compliance pulmonaire ?", ["Elle augmente"], ["Elle diminue", "Elle ne change pas", "Elle devient nulle"], "rc_cours2", "Jusqu'à environ 200 mL/cmH2O chez l'emphysémateux selon le cours 2."),
    q("b35", "physio", "Dans l'emphysème centrolobulaire, le rapport V/Q est :", ["diminué"], ["normal", "infini", "toujours égal à 1"], "rc_patho"),
    q("b36", "physio", "Dans l'emphysème panlobulaire, pourquoi le rapport V/Q reste-t-il « normal » ?", ["Les alvéoles et les capillaires sont détruits ensemble : V et Q baissent en même temps"], ["Parce qu'il n'y a aucune lésion alvéolaire", "Parce que la ventilation augmente beaucoup", "Parce que les bronches sont dilatées"], "rc_patho"),
    q("b37", "physio", "Qu'est-ce que l'air trapping ?", ["De l'air qui reste dans les alvéoles à chaque cycle parce que l'expiration est incomplète"], ["L'entrée d'air dans la plèvre", "Une apnée volontaire en fin d'inspiration", "L'air expiré par le nez"], "rc_fbpco"),
    q("b38", "physio", "Dans l'hyperinflation, le BPCO ventile :", ["dans son VRI, à haut volume, là où la compliance est mauvaise"], ["dans son VRE, à bas volume", "à la CRF normale", "uniquement avec ses expirateurs"], "rc_fbpco"),
    q("b39", "physio", "Qu'est-ce que le signe de Hoover ?", ["La diminution du diamètre de la partie basse du thorax à l'inspiration, le diaphragme aplati tirant les côtes vers l'intérieur"], ["Une augmentation du diamètre thoracique à l'expiration", "Une cyanose des lèvres", "Un sifflement inspiratoire"], "rc_fbpco"),
    q("b40", "physio", "Quel est le principal effet hémodynamique de l'auto-PEP ?", ["Une diminution du retour veineux, qui peut faire chuter la TA"], ["Une augmentation du retour veineux", "Une bradycardie réflexe constante", "Aucun effet"], "rc_fbpco"),
    q("b41", "physio", "Une auto-PEP par hyperinflation dynamique AVEC limitation intrinsèque du débit expiratoire se voit :", ["dans la BPCO"], ["avec un réglage inadapté du ventilateur seul", "dans la toux sans hyperinflation", "chez le sujet sain au repos"], "rc_fbpco"),
    q("b42", "physio", "Une auto-PEP par activité excessive des muscles expiratoires sans hyperinflation se voit :", ["lors de la toux"], ["dans la BPCO", "avec un réglage inadapté du ventilateur", "dans l'emphysème au repos"], "rc_fbpco"),
    q("b43", "physio", "Comment diminuer l'air trapping et l'auto-PEP ? (plusieurs réponses)", ["Allonger le temps expiratoire (I/E 1/3)", "Diminuer la FR (ralentir ou arrêter l'exercice)", "Bronchodilatateurs avant et pendant l'effort", "Expiration à lèvres pincées"], ["Augmenter la FR"], "rc_fbpco"),
    q("b44", "physio", "Le temps expiratoire nécessaire dépend de la constante de temps :", ["R × C (résistance × compliance)"], ["R / C", "Vt × FR", "PEP × FiO2"], "rc_cours2"),
    q("b45", "physio", "Combien de constantes de temps faut-il pour vider environ 98 % du volume ?", ["4"], ["1", "2", "10"], "rc_cours2"),
    q("b46", "physio", "Pourquoi le BPCO piège-t-il plus d'air à l'effort ?", ["La FR augmente, le temps expiratoire raccourcit alors que sa constante de temps est longue"], ["Parce que sa compliance diminue à l'effort", "Parce que le CO2 baisse", "Parce que ses bronches se dilatent"], "rc_cours2"),
    q("b47", "physio", "Que se passe-t-il au point d'égale pression lors d'une expiration trop forte chez l'emphysémateux ?", ["Les bronches peuvent s'écraser (collapsus) car la pression extérieure dépasse la pression intrabronchique"], ["Les bronches se dilatent davantage", "L'alvéole se remplit de liquide", "Le diaphragme se contracte"], "rc_fbpco"),
    q("b48", "physio", "Quels sont les effets de l'expiration à lèvres pincées ? (plusieurs réponses)", ["Recul du point d'égale pression vers la bouche", "Bronchodilatation « naturelle » par pression en amont", "Allongement du temps expiratoire"], ["Augmentation de l'air trapping", "Augmentation de la FR"], "rc_fbpco"),
    q("b49", "physio", "La dyspnée du BPCO est-elle corrélée au VEMS ?", ["Non : certains patients très dyspnéiques ont un VEMS presque normal et inversement"], ["Oui, parfaitement", "Oui, mais seulement au stade GOLD 1", "Seulement chez la femme"], "rc_fbpco"),
    q("b50", "physio", "Quelles sont les 3 causes de dyspnée du BPCO citées dans la fiche ? (plusieurs réponses)", ["Hyperinflation dynamique", "Limitation des débits expiratoires", "Fatigue musculaire"], ["Hypocapnie", "Hypertrophie du diaphragme"], "rc_fbpco"),
    q("b51", "physio", "Quelle est la cause la plus fréquente de dyspnée chez le BPCO ?", ["L'hyperinflation dynamique"], ["L'anémie", "L'obstruction de la trachée", "L'épanchement pleural"], "rc_fbpco"),
    q("b52", "physio", "Quel est le stimulus de dyspnée le plus fort selon la synthèse Dyspnée ?", ["Le CO2 (hypercapnie)"], ["L'hyperoxie", "L'alcalose", "Le froid sur le visage"], "rc_dysp"),
    q("b53", "physio", "Quelles causes d'amyotrophie du BPCO les cours citent-ils ? (plusieurs réponses)", ["Interleukines libérées lors des désaturations", "Inflammation systémique et stress oxydatif", "Testostérone plus basse", "Hypoxie chronique"], ["Excès d'activité physique"], "rc_bpcomsp"),
    q("b54", "physio", "Que signifie « le gros maigrit, le maigre meurt » ?", ["La perte de poids est un signe d'alarme : un BMI bas aggrave le pronostic"], ["Il faut faire maigrir tous les BPCO", "Les obèses BPCO ne risquent rien", "La maigreur protège de l'exacerbation"], "rc_bpcomsp"),
    q("b55", "physio", "Quelle force musculaire est un facteur prédictif important de mortalité selon le cours de M. Lamotte ?", ["La force musculaire périphérique"], ["La force des muscles oculaires", "La force de préhension de la main uniquement chez l'enfant", "La force des masséters"], "rc_lamotte"),
    q("b56", "physio", "Le diagnostic d'insuffisance respiratoire chronique (IRC) repose sur :", ["une PaO2 &lt; 60 mmHg sur 2 gazométries à l'état stable, à l'air ambiant, à au moins 3 semaines d'intervalle"], ["une SpO2 &lt; 95 % une seule fois", "une PaCO2 &lt; 35 mmHg", "un VEMS &lt; 80 %"], "rc_bpcomsp", "La fiche BPCO dit 70 mmHg : on retient 60 (synthèse BPCO MSP et seuil d'hypoxémie des CR)."),
    q("b57", "physio", "Une IRC est dite grave si : (plusieurs réponses)", ["PaO2 &lt; 55 mmHg", "PaO2 &lt; 60 mmHg avec insuffisance ventriculaire droite", "PaO2 &lt; 60 mmHg avec polyglobulie"], ["PaO2 &lt; 80 mmHg isolée"], "rc_bpcomsp"),
    q("b58", "physio", "Quels seuils d'hémoglobine définissent la polyglobulie ? (plusieurs réponses)", ["Hb &gt; 18 g/dL chez l'homme", "Hb &gt; 16 g/dL chez la femme"], ["Hb &gt; 12 g/dL chez l'homme", "Hb &gt; 10 g/dL chez la femme"], "rc_patho"),
    q("b59", "physio", "Par quel mécanisme l'hypoxémie chronique entraîne-t-elle une polyglobulie ?", ["Sécrétion d'EPO par le rein"], ["Destruction des globules rouges par la rate", "Déshydratation volontaire", "Excès de corticoïdes inhalés"], "rc_patho"),
    q("b60", "physio", "Quel est l'inconvénient de la polyglobulie ?", ["Le sang devient plus visqueux et les résistances vasculaires augmentent"], ["Le sang transporte moins d'O2", "Elle provoque une hypocapnie", "Elle fait chuter la TA"], "rc_patho"),
    q("b61", "physio", "Quels signes évoquent un cœur pulmonaire chronique (insuffisance cardiaque droite) ? (plusieurs réponses)", ["Jugulaires dilatées", "Œdèmes des membres inférieurs"], ["Bradypnée isolée", "Hyperclarté localisée à la radio"], "rc_patho"),
    // ---- types
    q("b70", "types", "Quelles caractéristiques décrivent le pink puffer ? (plusieurs réponses)", ["Maigre, BMI bas", "Lèvres pincées", "Tousse et crache peu"], ["Cyanosé, œdèmes, crache beaucoup", "Meurt souvent d'infarctus"], "rc_patho"),
    q("b71", "types", "Quelles caractéristiques décrivent le blue bloater ? (plusieurs réponses)", ["Surpoids, syndrome métabolique", "Tousse et crache beaucoup", "Insuffisance cardiaque droite fréquente"], ["Grand et maigre avec amyotrophie", "CPT très augmentée et DLCO effondrée"], "rc_patho"),
    q("b72", "types", "Pourquoi le pink puffer reste-t-il rose ?", ["Il a surtout de l'espace mort (alvéoles détruites peu perfusées), sans shunt : il ne désature pas au repos"], ["Il a un shunt important", "Il est en hypercapnie sévère permanente", "Il est polyglobulique"], "rc_patho"),
    q("b73", "types", "Le rapport V/Q du pink puffer (emphysème pur) est :", ["élevé"], ["abaissé", "nul", "toujours égal à 0,8"], "rc_patho"),
    q("b74", "types", "Le rapport V/Q du bronchiteux (blue bloater) est :", ["abaissé"], ["élevé", "infini", "normal"], "rc_patho"),
    q("b75", "types", "Pourquoi le pink puffer est-il maigre ?", ["Son effort respiratoire consomme énormément d'énergie et il doit arrêter de respirer pour manger"], ["Parce qu'il prend des diurétiques", "Parce qu'il a une malabsorption pancréatique", "Parce qu'il ne fume plus"], "rc_patho"),
    q("b76", "types", "Selon la fiche BPCO, la CPT du pink puffer est :", ["augmentée"], ["diminuée", "normale", "impossible à mesurer"], "rc_fbpco"),
    q("b77", "types", "Selon la fiche BPCO, la DLCO est diminuée surtout chez :", ["le pink puffer (emphysème)"], ["le blue bloater", "l'asthmatique contrôlé", "le sujet sain sportif"], "rc_fbpco"),
    q("b78", "types", "De quoi meurt classiquement le pink puffer selon le cours PATHO RESPI ?", ["D'insuffisance respiratoire"], ["D'infarctus", "De fracture du col du fémur", "D'hémorragie digestive"], "rc_patho"),
    q("b79", "types", "Pourquoi le BPCO pose-t-il ses coudes sur la table (cals aux coudes) ?", ["Pour fixer la ceinture scapulaire et utiliser ses muscles respiratoires accessoires"], ["Pour soulager une douleur lombaire", "Parce que ses coudes sont arthrosiques", "Pour augmenter son retour veineux"], "rc_patho"),
    q("b80", "types", "Selon le CR du 01/10/2026, quels éléments de l'anamnèse orientent vers un pink puffer ? (plusieurs réponses)", ["BMI bas", "Amyotrophie des membres inférieurs"], ["Dort au fauteuil avec œdèmes", "Surpoids important"], "rc_cr0110"),
    q("b81", "types", "Le cocher de fiacre est une position :", ["assise penchée en avant, avant-bras appuyés, qui soulage la dyspnée"], ["couchée à plat ventre", "debout en extension du tronc", "de Trendelenburg"], "rc_cr0110"),
    q("b82", "types", "Le blue bloater a une PaO2 qui, à l'effort :", ["peut s'élever, car sa ventilation alvéolaire augmente"], ["s'effondre toujours", "reste à 100 mmHg", "ne change jamais"], "rc_fbpco"),
    // ---- diag
    q("b90", "diag", "Le diagnostic de BPCO repose sur :", ["un Tiffeneau VEMS/CVF &lt; 0,70 après bronchodilatateur"], ["un Tiffeneau &gt; 0,80", "une CPT diminuée", "un DEP &gt; 80 %"], "rc_bpcomsp"),
    q("b91", "diag", "Une fois le Tiffeneau &lt; 0,70, quelle valeur donne la sévérité ?", ["Le VEMS en % de la valeur prédite"], ["La CVF absolue", "La DLCO", "La FR"], "rc_fbpco"),
    q("b92", "diag", "Le VEMS dépend de : (plusieurs réponses)", ["L'âge", "La taille", "Le sexe"], ["La couleur des yeux", "Le groupe sanguin"], "rc_bk2"),
    q("b93", "diag", "Un test de réversibilité est positif (asthme) si le VEMS augmente de :", ["plus de 12 % ET plus de 200 mL"], ["plus de 5 % ou 50 mL", "plus de 30 % et 1 L", "plus de 2 %"], "rc_patho"),
    q("b94", "diag", "Comment se fait un test de réversibilité ?", ["VEMS, inhalation d'un bronchodilatateur de courte durée (salbutamol), puis nouveau VEMS"], ["Provocation d'une crise avec de l'aspirine puis bronchodilatateur", "Mesure de la sueur", "Gazométrie avant et après O2"], "rc_patho", "La fiche BPCO décrit un test de provocation (aspirine) : c'est une erreur."),
    q("b95", "diag", "Dans un syndrome obstructif :", ["le VEMS baisse, la CV est normale : le Tiffeneau baisse"], ["le VEMS et la CV baissent : le Tiffeneau est normal", "la CPT est diminuée", "le VEMS augmente"], "rc_bk2"),
    q("b96", "diag", "Le syndrome restrictif se définit par :", ["une CPT diminuée"], ["un Tiffeneau &lt; 0,70", "un DEP variable", "une CPT augmentée"], "rc_bk2"),
    q("b97", "diag", "Pourquoi le DEP n'est-il pas utile dans la BPCO ?", ["Il mesure surtout les grosses bronches : un BPCO peut avoir un DEP normal"], ["Parce qu'il est trop dangereux", "Parce qu'il mesure la CPT", "Parce qu'il ne mesure que l'inspiration"], "rc_bk2"),
    q("b98", "diag", "Sur la courbe débit-volume, le DEM50 explore :", ["les petites voies aériennes"], ["la trachée seulement", "le larynx", "la plèvre"], "rc_bk2"),
    q("b99", "diag", "Une anomalie de la partie inspiratoire de la courbe débit-volume évoque :", ["une obstruction extrathoracique"], ["une obstruction intrathoracique", "un emphysème", "une BPCO stade 1"], "rc_bk2"),
    q("b100", "diag", "Quel examen objective l'air trapping (VR et CPT augmentés) ?", ["La pléthysmographie"], ["Le DEP", "L'ECG", "Le test de la sueur"], "rc_fbpco"),
    q("b101", "diag", "Quels sont des signes radiologiques d'emphysème ? (plusieurs réponses)", ["Côtes horizontales", "Coupoles aplaties et abaissées", "Cœur en goutte", "Hyperclarté et bulles"], ["Coupoles surélevées et cœur élargi horizontal"], "rc_cours2"),
    q("b102", "diag", "Quelle est la hauteur normale approximative d'un poumon à la radio selon le cours ?", ["Environ 20 cm"], ["Environ 10 cm", "Environ 35 cm", "Environ 5 cm"], "rc_cours2"),
    q("b103", "diag", "De profil, quels signes d'emphysème voit-on ? (plusieurs réponses)", ["Espace clair rétrosternal augmenté", "Espace clair rétrocardiaque augmenté"], ["Opacité rétrosternale", "Disparition de l'espace rétrocardiaque"], "rc_cours2"),
    q("b104", "diag", "Pourquoi les coupoles sont-elles abaissées dans l'emphysème ?", ["L'air piégé (auto-PEP) pousse le poumon et le diaphragme vers le bas"], ["Le foie remonte", "Le diaphragme est paralysé par le tabac", "Un épanchement les écrase"], "rc_cours2"),
    q("b105", "diag", "Normalement, quelle coupole est la plus haute ?", ["La droite, à cause du foie"], ["La gauche, à cause du foie", "La gauche, à cause du cœur", "Elles sont toujours à la même hauteur"], "rc_duprez", "La fiche BPCO écrit « foie → coupole à gauche » : c'est faux, le foie est à droite."),
    q("b106", "diag", "Chez un BPCO chronique stable, une gazométrie pH 7,40, PaCO2 70 mmHg, PaO2 60 mmHg, HCO3- 39 mmol/L correspond à :", ["une acidose respiratoire chronique compensée par les reins"], ["une alcalose métabolique aiguë", "une gazométrie normale", "une acidose métabolique décompensée"], "rc_cr250424"),
    q("b107", "diag", "En exacerbation, pourquoi le BPCO devient-il acidosique malgré des HCO3- élevés ?", ["La PaCO2 monte plus vite que les reins ne peuvent compenser"], ["Parce qu'il perd ses bicarbonates par les selles", "Parce que la PaO2 monte", "Parce que les bicarbonates sont toujours acides"], "rc_cr1911"),
    q("b108", "diag", "En réa, quel est l'objectif gazométrique chez le BPCO intubé (CR 19/11/2026) ?", ["Corriger le pH (≥ 7,30-7,35), pas normaliser la PaCO2"], ["Ramener la PaCO2 à 40 mmHg en 1 h", "Obtenir une PaO2 à 150 mmHg", "Ramener les HCO3- à 24 immédiatement"], "rc_cr1911"),
    q("b109", "diag", "Que risque-t-on en faisant chuter trop vite la PaCO2 d'un BPCO dont les HCO3- sont à 37 ?", ["Une alcalose métabolique post-hypercapnique"], ["Une acidose métabolique", "Une hypocalcémie isolée sans lien", "Rien"], "rc_vm1911"),
    q("b110", "diag", "Dans le cas 4 du 09/11/23, quelles valeurs d'EFR sont données ? (plusieurs réponses)", ["Tiffeneau 30 %", "VEMS 40 %"], ["Tiffeneau 90 %", "VEMS 110 %"], "rc_premiers", "Les profs demandent de noter la norme à côté (VEMS/CV normal 75 %, VEMS 80 %)."),
    // ---- gold
    q("b120", "gold", "GOLD 1 correspond à un VEMS :", ["≥ 80 %"], ["50-80 %", "30-50 %", "&lt; 30 %"], "rc_fbpco"),
    q("b121", "gold", "GOLD 2 correspond à un VEMS :", ["entre 50 et 80 %"], ["≥ 80 %", "entre 30 et 50 %", "&lt; 30 %"], "rc_fbpco"),
    q("b122", "gold", "GOLD 3 correspond à un VEMS :", ["entre 30 et 50 %"], ["≥ 80 %", "entre 50 et 80 %", "&lt; 10 %"], "rc_fbpco"),
    q("b123", "gold", "GOLD 4 correspond à : (plusieurs réponses)", ["VEMS &lt; 30 %", "VEMS &lt; 50 % avec insuffisance respiratoire chronique"], ["VEMS entre 50 et 80 % sans IRC", "Tiffeneau &gt; 0,70"], "rc_patho"),
    q("b124", "gold", "Dans tous les stades GOLD, le Tiffeneau est :", ["&lt; 0,70"], ["&gt; 0,80", "&gt; 0,70", "égal à 1"], "rc_fbpco"),
    q("b125", "gold", "Selon la fiche BPCO, quel traitement est ajouté au stade GOLD 2 ? (plusieurs réponses)", ["Bronchodilatateur de longue durée", "Rééducation à l'effort"], ["Oxygénothérapie de longue durée", "Greffe pulmonaire"], "rc_fbpco"),
    q("b126", "gold", "Selon la fiche BPCO, quel traitement est ajouté au stade GOLD 4 ?", ["L'oxygénothérapie"], ["Le premier bronchodilatateur de courte durée", "Le vaccin contre la grippe", "L'arrêt de toute activité physique"], "rc_fbpco"),
    q("b127", "gold", "Selon la fiche BPCO, au stade GOLD 1 on donne :", ["un bronchodilatateur de courte durée et le vaccin contre la grippe"], ["de l'O2 de longue durée", "une triple association et une greffe", "rien du tout"], "rc_fbpco"),
    q("b128", "gold", "L'intensité des symptômes est-elle bien corrélée aux stades GOLD ?", ["Non, elle est mal corrélée"], ["Oui, parfaitement", "Oui, sauf au stade 4", "Oui, chez la femme uniquement"], "rc_fbpco"),
    q("b129", "gold", "Combien d'exacerbations par an signent un risque de sévérité ?", ["Plus de 2 par an"], ["Une tous les 10 ans", "Exactement 1 par an", "Aucune importance"], "rc_fbpco"),
    q("b130", "gold", "Selon le CR du 15/10/2026, combien d'heures d'O2 par jour au minimum pour le GOLD 4 du cas ?", ["19 h par jour"], ["2 h par jour", "8 h la nuit seulement", "Uniquement à l'effort"], "rc_cr1510", "Le cours de réa (Examens-Bilans) donne 16 h sur 24 : on retient le CR 2026-27."),
    q("b131", "gold", "Selon le CR du 22/10/2026, un BPCO stade 3 reçoit en principe :", ["des bronchodilatateurs de courte et longue durée et une corticothérapie"], ["uniquement de l'O2", "aucun traitement", "des anticoagulants seuls"], "rc_cr2210"),
    q("b132", "gold", "Que signifie le B de BODE ?", ["Body mass index (BMI)"], ["Bronchodilatateur", "Borg", "Bicarbonates"], "rc_acro"),
    q("b133", "gold", "Que signifie le O de BODE ?", ["Obstruction (VEMS en % du prédit)"], ["Oxygène", "Œdème", "Orthopnée"], "rc_acro"),
    q("b134", "gold", "Que signifie le E de BODE ?", ["Exercice (test de marche de 6 minutes)"], ["Expectoration", "Exacerbation", "EVA"], "rc_acro"),
    q("b135", "gold", "Quel seuil de BMI est utilisé dans le BODE ?", ["21 kg/m²"], ["30 kg/m²", "18 kg/m²", "25 kg/m²"], "rc_acro"),
    q("b136", "gold", "À quoi sert l'index BODE ?", ["Évaluer le pronostic de survie (mortalité) du BPCO"], ["Classer l'asthme", "Régler la VNI", "Mesurer la force du quadriceps"], "rc_patho"),
    q("b137", "gold", "Quelles échelles de qualité de vie le cours PATHO RESPI cite-t-il pour la BPCO ? (plusieurs réponses)", ["CAT", "St George"], ["Glasgow", "Ashworth"], "rc_patho"),
    q("b138", "gold", "En mMRC, un patient qui doit s'arrêter pour respirer après une centaine de mètres à plat est au stade :", ["3"], ["0", "1", "4"], "rc_fbpco"),
    q("b139", "gold", "En mMRC, le stade 0 correspond à une dyspnée :", ["pour des efforts soutenus (monter 2 étages)"], ["au moindre effort", "à la marche à plat", "au repos"], "rc_fbpco"),
    q("b140", "gold", "En mMRC, une dyspnée au moindre effort (s'habiller) correspond au stade :", ["4"], ["0", "2", "1"], "rc_fbpco"),
    q("b141", "gold", "Combien de stades compte la mMRC ?", ["5 stades (0 à 4)"], ["10 stades", "3 stades", "15 stades"], "rc_fbpco"),
    q("b142", "gold", "Quelle échelle utilise-t-on pour la dyspnée en aigu et pendant l'effort ?", ["Borg"], ["Sadoul", "BODE", "VQ11"], "rc_dysp"),
    q("b143", "gold", "Quelle cible de Borg vise-t-on pendant l'entraînement d'un BPCO ?", ["5-6/10"], ["0-1/10", "9-10/10", "2/20"], "rc_bpcomsp"),
    q("b144", "gold", "Dans le groupe GOLD E (complément hors cours), on classe un patient qui a eu :", ["au moins 2 exacerbations modérées ou 1 hospitalisation dans l'année"], ["aucune exacerbation et peu de symptômes", "un VEMS &gt; 80 %", "un CAT &lt; 10 sans exacerbation"], "rc_hors"),
    q("b145", "gold", "Dans les groupes GOLD (complément hors cours), quels seuils séparent A et B ? (plusieurs réponses)", ["mMRC ≥ 2", "CAT ≥ 10"], ["VEMS &lt; 30 %", "Tiffeneau &lt; 0,50"], "rc_hors"),
    q("b146", "gold", "Le CAT (complément hors cours) comporte :", ["8 items cotés de 0 à 5 (total sur 40)"], ["5 items cotés de 0 à 4 (total sur 20)", "15 items cotés de 1 à 10", "un seul item de 0 à 10"], "rc_hors"),
    q("b147", "gold", "Quels effets indésirables des bêta-2 mimétiques de courte durée (Ventolin) sont cités ? (plusieurs réponses)", ["Tachycardie", "Tremblements", "Énervement"], ["Bradycardie", "Constipation"], "rc_cr0110"),
    q("b148", "gold", "Qu'a montré Casaburi (2009) avec le tiotropium (Spiriva) ?", ["1 prise par jour améliore la dyspnée d'effort et l'endurance"], ["Il guérit la BPCO", "Il est contre-indiqué au stade 3", "Il augmente l'air trapping"], "rc_bpcomsp"),
    q("b149", "gold", "Quel est l'effet des corticoïdes inhalés seuls sur la mortalité du BPCO (synthèse médicaments) ?", ["Aucun effet (preuve élevée)"], ["Ils la divisent par 2", "Ils l'augmentent fortement", "Ils la suppriment"], "rc_med"),
    q("b150", "gold", "Quel effet indésirable local du corticoïde inhalé faut-il prévenir ?", ["La mycose buccale (se rincer la bouche)"], ["La tachycardie majeure", "La surdité", "L'hémoptysie"], "rc_patho"),
    q("b151", "gold", "Pourquoi le kiné doit-il passer après le mucolytique ?", ["Le mucolytique fluidifie les sécrétions : sans désencombrement, un patient qui tousse mal risque d'être « noyé » dans ses sécrétions"], ["Parce que le mucolytique est un bronchoconstricteur", "Parce qu'il endort le patient", "Ce n'est pas nécessaire"], "rc_cr1510"),
    q("b152", "gold", "Le Pulmicort est :", ["un corticoïde inhalé (budésonide)"], ["un antibiotique", "un mucolytique", "un diurétique"], "rc_cr0110"),
    q("b153", "gold", "Quels effets des corticoïdes au long cours faut-il rechercher au bilan ? (plusieurs réponses)", ["Peau fine et fragile, hématomes", "Amyotrophie", "Ostéoporose"], ["Hypertrophie musculaire"], "rc_lamotte"),
    q("b154", "gold", "Quelle échelle de qualité de vie a donné 30/55 chez Mme C.B. ?", ["VQ11"], ["Sadoul", "BODE", "Glasgow"], "rc_rapdysp"),
    q("b155", "gold", "Quelle confusion trouve-t-on dans les synthèses d'étudiants ?", ["Sadoul et mMRC présentées comme la même échelle"], ["Borg et Glasgow confondus", "BODE et Apgar confondus", "Tiffeneau et DEP confondus"], "rc_fbpco"),
    // ---- exac
    q("b160", "exac", "L'exacerbation de BPCO se définit par une majoration des symptômes :", ["de plus de 48 h ou qui nécessite une modification du traitement"], ["de moins de 1 h", "uniquement la nuit", "sans changement de traitement"], "rc_bpcomsp"),
    q("b161", "exac", "Quels facteurs déclenchants d'exacerbation sont cités ? (plusieurs réponses)", ["Infection virale (grippe, Covid)", "Pneumonie", "Allergie"], ["Arrêt du tabac", "Vaccination contre la grippe"], "rc_bpcomsp"),
    q("b162", "exac", "Quels signes de gravité d'une exacerbation le cours PATHO RESPI cite-t-il ? (plusieurs réponses)", ["Cyanose", "Mise en jeu des muscles accessoires", "Mouvement paradoxal", "Confusion"], ["Bradypnée à 14 avec teint rose"], "rc_patho"),
    q("b163", "exac", "Quels sont les 3 signes de détresse respiratoire cités au CR du 19/11/2026 ? (plusieurs réponses)", ["Activation des scalènes", "Asynchronie thoraco-abdominale", "Volet costal"], ["Bradycardie", "Hypothermie"], "rc_cr1911"),
    q("b164", "exac", "Qu'est-ce que la carbonarcose ?", ["Un coma dû à une élévation rapide de la PaCO2"], ["Une intoxication au monoxyde de carbone", "Une hypocapnie sévère", "Une infection pulmonaire"], "rc_cr2210"),
    q("b165", "exac", "Un BPCO devient somnolent et confus. À quoi penser en premier ?", ["Une hypercapnie (gazométrie, ventilation)"], ["Une simple fatigue normale", "Une hypoglycémie certaine", "Un effet des lèvres pincées"], "rc_lise3011"),
    q("b166", "exac", "Quel est le traitement kiné de choix d'un BPCO qui retient son CO2 ?", ["La VNI à 2 niveaux de pression"], ["Le bulling", "Le drainage postural tête en bas", "Le renforcement à 80 % de la 1RM"], "rc_cr1510"),
    q("b167", "exac", "Pourquoi ne fait-on plus de bulling (souffler dans une bouteille d'eau) ?", ["Risque infectieux lié à l'eau stagnante"], ["Parce que c'est trop fatigant", "Parce que cela diminue la PEP", "Parce que c'est interdit chez l'enfant seulement"], "rc_cr1510"),
    q("b168", "exac", "Quels objectifs le CR du 15/10/2026 retient-il pour le GOLD 4 hospitalisé ? (plusieurs réponses)", ["Diminuer la dyspnée", "Diminuer l'encombrement", "Éduquer à la toux", "Renforcer, diminuer les œdèmes"], ["Augmenter la SpO2 à 98 %"], "rc_cr1510"),
    q("b169", "exac", "Un BPCO sous lunettes 6 L/min (SpO2 88 %) doit marcher. Que faire ? (plusieurs réponses)", ["Anticiper : augmenter le débit avant de partir", "Prévoir des pauses et des chaises", "Ajouter un masque par-dessus les lunettes si besoin"], ["Couper l'O2 pour éviter l'hypercapnie"], "rc_cr250220"),
    q("b170", "exac", "Pendant la marche, la SpO2 chute à 70 % avec dyspnée. Que faire ?", ["Arrêter sur une chaise, augmenter fortement l'O2, contrôler la saturation"], ["Continuer la marche pour l'endurance", "Diminuer l'O2", "Faire tousser fort en marchant"], "rc_cr250220"),
    q("b171", "exac", "Un BPCO encombré à l'auscultation, toux efficace qui ne ramène rien, TA 150/85, orthopnée. À quoi penser ?", ["Un OAP (CPAP plutôt que désencombrement)"], ["Un simple encombrement : ELTGOL", "Une hypotension", "Une crise d'asthme d'effort"], "rc_cr250220"),
    q("b172", "exac", "Pourquoi le BPCO intubé est-il souvent hypotendu ?", ["La pression positive diminue le retour veineux, la précharge et le débit cardiaque"], ["Parce que la sédation augmente la TA", "Parce que le CO2 est vasoconstricteur", "Parce qu'il a trop de bicarbonates"], "rc_cr1911"),
    q("b173", "exac", "Chez un BPCO intubé avec TA 76/34, quels réglages initiaux ? (plusieurs réponses)", ["Petit Vt (4 mL/kg de poids idéal ou moins)", "PEP à 0", "FiO2 100 % au départ"], ["PEP à 12 cmH2O", "Vt 10 mL/kg"], "rc_cr1911"),
    q("b174", "exac", "Avec une PEP à 10-12 et un Vt de 6-8 mL/kg, que se passe-t-il pour le patient du 22/10/2026 (TA 76/32) ?", ["Il décède : la PEP diminue encore le retour veineux"], ["Il s'améliore immédiatement", "Sa TA monte à 120/80", "Il est extubé"], "rc_cr2210"),
    q("b175", "exac", "Quel critère a conduit à l'intubation du BPCO stade 4 du 19/11/2026 ?", ["Un Glasgow à 3/15 (protection des voies aériennes, risque de reflux)"], ["Une SpO2 à 97 %", "Une FR à 16", "Une demande de la famille"], "rc_cr1911"),
    q("b176", "exac", "Quel est l'intérêt de la trachéotomie chez le BPCO ?", ["Réduire l'espace mort (environ 150 mL) et les résistances"], ["Augmenter l'espace mort", "Permettre le drainage pleural", "Remplacer l'O2"], "rc_exabil"),
    q("b177", "exac", "Dans quel cas le cours de réa cite-t-il un pouls paradoxal ?", ["L'exacerbation de BPCO"], ["La bronchiolite du nourrisson guérie", "La fracture de cheville", "La lombalgie"], "rc_exabil"),
    q("b178", "exac", "BPCO stade III en maison de repos, SpO2 80 % sous 2 L/min, somnolent : quelle 1re action ?", ["Augmenter franchement l'O2 pour revenir à 88-92 %"], ["Le coucher à plat et partir", "Diminuer l'O2 à 1 L/min", "Faire un 6MWT"], "rc_lise3011"),
    q("b179", "exac", "Combien de temps faut-il pour resaturer et pour désaturer selon le cours ?", ["Environ 30 s pour resaturer, 100 s pour désaturer"], ["5 min pour les deux", "1 s et 1 s", "1 h et 10 min"], "rc_lise3011"),
    q("b180", "exac", "Le patient de maison de repos reste somnolent avec pH 7,27 et PaCO2 67. Que faire ?", ["Ventiler (BAVU, VNI) : il ne peut pas augmenter sa FR lui-même"], ["Lui demander de respirer plus vite", "Faire un ELTGOL", "Monter l'O2 à 15 L/min et partir"], "rc_lise3011"),
    q("b181", "exac", "En ventilation invasive, le poumon à ventiler se place en :", ["supra-latéral"], ["infra-latéral", "Trendelenburg", "procubitus obligatoire"], "rc_cr241205"),
    q("b182", "exac", "Quelle pression plateau ne faut-il pas dépasser chez l'intubé ?", ["30 cmH2O"], ["60 cmH2O", "10 cmH2O", "100 cmH2O"], "rc_ficheR"),
    q("b183", "exac", "Dans le cas du 19/11/2026 (version structurée), quels traitements médicaux ont corrigé la TA ? (plusieurs réponses)", ["Remplissage", "Noradrénaline"], ["Lasix à forte dose", "Morphine"], "rc_vm1911"),
    // ---- o2
    q("b190", "o2", "Quelle est la cible de SpO2 chez le BPCO ?", ["88-92 %"], ["96-98 %", "80-84 %", "100 %"], "rc_cr1911"),
    q("b191", "o2", "Quel mécanisme est la raison principale de l'hypercapnie induite par l'O2 chez le BPCO ?", ["La levée de la vasoconstriction hypoxique (Euler-Liljestrand), qui aggrave le déséquilibre V/Q"], ["La diminution du drive respiratoire uniquement", "La bronchodilatation", "L'augmentation de la FR"], "rc_cr1911"),
    q("b192", "o2", "En dessous de quelle PAO2 alvéolaire la vasoconstriction hypoxique se déclenche-t-elle ?", ["60 mmHg"], ["100 mmHg", "20 mmHg", "150 mmHg"], "rc_cours2"),
    q("b193", "o2", "L'effet Haldane signifie que :", ["dans un milieu riche en O2, l'hémoglobine libère le CO2"], ["l'hémoglobine fixe plus de CO2 quand l'O2 augmente", "l'O2 bloque les reins", "le CO2 se transforme en O2"], "rc_cr1911"),
    q("b194", "o2", "Un BPCO désature à 82 % à la marche. Quelle attitude ?", ["Augmenter l'O2 jusqu'à revenir dans la cible, puis redescendre"], ["Ne jamais toucher au débit pour éviter l'hypercapnie", "Arrêter l'O2", "Attendre 30 min"], "rc_cr1911", "« Ne pas avoir peur de l'O2 » : ce qu'on évite, c'est de laisser durablement un BPCO à 95 % et plus."),
    q("b195", "o2", "Au jury, que faut-il toujours donner avec une SpO2 ?", ["L'interface et le débit (ou la FiO2)"], ["La couleur des yeux", "La température de la chambre", "Le groupe sanguin"], "rc_cr0110"),
    q("b196", "o2", "Quelle différence entre SpO2 et SaO2 cite le cours ?", ["2-3 %, dans un sens ou dans l'autre"], ["20 %", "Aucune, toujours identiques", "50 %"], "rc_cours2"),
    q("b197", "o2", "Quel est le débit maximal théorique aux lunettes ?", ["6 L/min"], ["15 L/min", "1 L/min", "60 L/min"], "rc_cr1211"),
    q("b198", "o2", "3 L/min aux lunettes correspondent environ à quelle FiO2 (CR 15/10/2026) ?", ["30 %"], ["21 %", "60 %", "100 %"], "rc_cr1510"),
    q("b199", "o2", "Si l'augmentation du débit des lunettes ne suffit pas, que peut-on ajouter ?", ["Un masque (DTM ou chirurgical) par-dessus les lunettes"], ["Un deuxième jeu de lunettes", "Un sac en papier", "Rien, on accepte la désaturation"], "rc_cr250220"),
    q("b200", "o2", "Un BPCO sous VNI est à SpO2 100 % (cas du 17/04/2025). Que conclure ?", ["Il est trop oxygéné : diminuer la FiO2 vers 88-92 %"], ["C'est parfait", "Il faut augmenter la FiO2", "Il faut retirer la VNI"], "rc_cr250417"),
    q("b201", "o2", "L'O2 diminue la dyspnée :", ["seulement si la dyspnée est hypoxémiante (PaO2 &lt; 60 mmHg)"], ["toujours, chez tous les patients", "jamais", "seulement chez l'asthmatique"], "rc_dysp"),
    q("b202", "o2", "Quelles situations le cours de réa liste-t-il comme contre-indications relatives à l'O2 non titré ? (plusieurs réponses)", ["Certains BPCO", "Le syndrome obésité-hypoventilation"], ["La bronchiolite", "La fracture du poignet"], "rc_exabil"),
    q("b203", "o2", "Au CR du 05/12/2024, chez un BPCO intubé en choc et hypoxémique, que disent les profs ?", ["Ici suroxygéner est utile au départ (FiO2 100 %)"], ["Il faut garder une FiO2 à 21 %", "Il faut retirer l'O2", "Il faut viser 70 %"], "rc_cr241205"),
    q("b204", "o2", "Quel réglage d'Optiflow était donné au BPCO GOLD 4 du 15/10/2026 ?", ["60 L/min, FiO2 30 %"], ["3 L/min, FiO2 21 %", "15 L/min au masque", "100 L/min, FiO2 100 %"], "rc_cr1510"),
    q("b205", "o2", "Quelle PEP l'Optiflow peut-il générer bouche fermée selon le CR ?", ["3-4 cmH2O au maximum"], ["15 cmH2O", "0 toujours", "25 cmH2O"], "rc_cr1510"),
    // ---- anam
    q("b210", "anam", "Quelles questions sont prioritaires dans l'anamnèse d'un BPCO ? (plusieurs réponses)", ["Tabac (actif, paquets-années, arrêt)", "Oxygène à domicile (débit, heures)", "Nombre d'exacerbations par an"], ["Groupe sanguin", "Couleur préférée"], "rc_cr1510"),
    q("b211", "anam", "Pourquoi demander comment le patient dort (oreillers, fauteuil) ?", ["Pour évaluer l'orthopnée et la dyspnée chronique"], ["Pour choisir son matelas", "Pour calculer le BMI", "Pour savoir s'il ronfle uniquement"], "rc_dysp"),
    q("b212", "anam", "Chez une personne âgée intubée dont on ignore l'autonomie, quel indice regarder ?", ["Les pieds (déformés si sédentaire depuis longtemps)"], ["La couleur des cheveux", "Les dents", "Les oreilles"], "rc_cr2210"),
    q("b213", "anam", "Pourquoi demander les médicaments anticoagulants ?", ["Risque d'hématomes et de saignements (aspirations, mobilisations)"], ["Parce qu'ils fluidifient le mucus", "Parce qu'ils sont bronchodilatateurs", "Ce n'est pas utile"], "rc_synthq"),
    q("b214", "anam", "Pourquoi s'intéresser au logement (étages, chambre) d'un BPCO ?", ["Pour fixer des objectifs fonctionnels (escaliers) et préparer le retour à domicile"], ["Pour lui conseiller un déménagement systématique", "Pour connaître son loyer", "Ce n'est jamais utile"], "rc_cr0110"),
    q("b215", "anam", "Quel est un piège de l'anamnèse selon les correcteurs ?", ["Poser des questions sans intérêt pour le bilan ou le traitement"], ["Demander le tabac", "Demander les objectifs du patient", "Demander l'O2 à domicile"], "rc_synthq"),
    // ---- bilans
    q("b220", "bilans", "Quels signes rechercher au constat d'attitude d'un BPCO ? (plusieurs réponses)", ["Thorax en tonneau", "Lèvres pincées", "Tirage des muscles accessoires", "Cals aux coudes"], ["Pied bot"], "rc_cr0110"),
    q("b221", "bilans", "Selon le CR du 01/10/2026, faut-il faire un bilan articulaire en MSP respi ?", ["Non, sauf antécédent (prothèse, limitation)"], ["Oui, toujours complet", "Oui, uniquement des chevilles", "Oui, mais seulement le rachis"], "rc_cr0110"),
    q("b222", "bilans", "Quels muscles tester en priorité chez le BPCO si l'on a peu de temps ? (plusieurs réponses)", ["Quadriceps", "Triceps brachial"], ["Muscles de la main", "Muscles du visage"], "rc_cr1510", "Quadriceps (verrouillage du genou, marche) et triceps (transferts)."),
    q("b223", "bilans", "Quels sites révèlent une amyotrophie chez le BPCO ? (plusieurs réponses)", ["Crête tibiale saillante (loge antérieure)", "1er interosseux dorsal", "Temporal", "Vaste médial"], ["Lobe de l'oreille"], "rc_cr1510"),
    q("b224", "bilans", "À partir de quelle quantité d'expectorations parle-t-on d'encombrement (indication de désencombrement) ?", ["Plus de 30 mL par 24 h"], ["Plus de 1 mL par 24 h", "Plus de 300 mL par heure", "Plus de 1 L par 24 h"], "rc_bk2"),
    q("b225", "bilans", "Quelle échelle de dyspnée choisir en chronique ?", ["Sadoul ou mMRC"], ["Borg uniquement", "Glasgow", "EVA de la douleur"], "rc_dysp"),
    q("b226", "bilans", "Pourquoi les correcteurs préfèrent-ils parler d'« échelle numérique » plutôt que d'EVA ?", ["Parce qu'on n'utilise pas une vraie réglette visuelle analogique"], ["Parce que l'EVA est interdite", "Parce que l'EVA ne va que jusqu'à 5", "Parce que c'est plus long"], "rc_rapbpco"),
    q("b227", "bilans", "Dans un rapport, quelle norme du lever de chaise en 30 s est utilisée ?", ["13 répétitions"], ["3 répétitions", "50 répétitions", "100 répétitions"], "rc_rapdysp"),
    q("b228", "bilans", "Quelle norme du 6MWT chez la femme senior est citée dans un rapport ?", ["482 m"], ["150 m", "1000 m", "60 m"], "rc_rapdysp"),
    q("b229", "bilans", "Quand ne pas faire un 6MWT selon le correcteur ?", ["Sans la place nécessaire (par exemple dehors avec du vent)"], ["Jamais chez un BPCO stable", "Toujours le faire en 2 min", "Uniquement avec 15 L d'O2"], "rc_rapbpco"),
    q("b230", "bilans", "Quels paramètres mesurer avant et après un test de marche ? (plusieurs réponses)", ["SpO2", "FC", "Dyspnée"], ["Glycémie capillaire systématique", "Température rectale"], "rc_rapdysp"),
    q("b231", "bilans", "Que signifie une couperose chez le BPCO du 15/10/2026 ?", ["Une dilatation visible des petits vaisseaux du visage, notée au bilan cutané"], ["Une infection bactérienne", "Une escarre", "Une cyanose centrale"], "rc_cr1510"),
    q("b232", "bilans", "Quelle mobilité thoracique moyenne (périmétrie inspiration-expiration) est citée comme norme ?", ["Environ 7 cm"], ["Environ 30 cm", "0 cm", "Environ 1 mm"], "rc_rapdysp"),
    q("b233", "bilans", "Pour ausculter la base pulmonaire en avant, on ne descend pas plus bas que :", ["l'appendice xiphoïde"], ["l'ombilic", "le pubis", "la clavicule"], "rc_cr1211"),
    q("b234", "bilans", "Des sibilants chez un BPCO évoquent :", ["un bronchospasme (bronchodilatateur)"], ["un pneumothorax", "un épanchement", "un poumon sain"], "rc_cr1211"),
    q("b235", "bilans", "Quel bilan de conscience faire chez un BPCO somnolent ?", ["Le Glasgow"], ["Le Tinetti", "Le Berg", "Le Fugl-Meyer"], "rc_cr2210"),
    q("b236", "bilans", "Un patient intubé a au maximum quel score de Glasgow ?", ["11/15 (pas de réponse verbale)"], ["15/15", "3/15 toujours", "8/15"], "rc_acro"),
    // ---- kine
    q("b240", "kine", "Que montre Perez Bogerd (2009) sur les positions ?", ["Le décubitus dorsal réduit le plus l'hyperinflation, mais pas la dyspnée"], ["Le décubitus dorsal est la position préférée des dyspnéiques", "La position assise aggrave toujours l'hyperinflation", "Le procubitus guérit la BPCO"], "rc_dysp"),
    q("b241", "kine", "Quelle position les dyspnéiques préfèrent-ils (O'Neil 1983) ?", ["Le cocher de fiacre (penché en avant)"], ["Le décubitus dorsal strict", "Le Trendelenburg", "Debout en extension"], "rc_dysp"),
    q("b242", "kine", "Pourquoi l'air froid sur la joue diminue-t-il la dyspnée ?", ["Stimulation des territoires V2-V3 du trijumeau (Freedman 1988)"], ["Il augmente la PaO2", "Il dilate les bronches par effet direct", "Il diminue la PaCO2"], "rc_dysp"),
    q("b243", "kine", "Quel est l'effet des vibrations manuelles sur la dyspnée ?", ["Un soulagement de courte durée (le cerveau s'habitue, l'air trapping reste)"], ["Une guérison définitive", "Une augmentation de l'air trapping", "Aucun effet du tout"], "rc_dysp"),
    q("b244", "kine", "Pourquoi l'ACBT est-elle contre-indiquée dans l'emphysème ?", ["L'expiration forcée peut écraser les bronches (collapsus)"], ["Parce qu'elle donne de la fièvre", "Parce qu'elle augmente la CPT", "Elle n'est pas contre-indiquée"], "rc_techkr"),
    q("b245", "kine", "Dans quelles situations l'ACBT est-elle indiquée selon les fiches ? (plusieurs réponses)", ["Décompensation du BPCO", "Bronchectasie"], ["Emphysème sévère", "Bronchospasme aigu"], "rc_techkr"),
    q("b246", "kine", "En ELTGOL, le poumon à désencombrer est placé :", ["en infralatéral"], ["en supralatéral", "en procubitus", "tête en bas obligatoirement"], "rc_techkr"),
    q("b247", "kine", "Quelles contre-indications de l'ELTGOL sont citées ? (plusieurs réponses)", ["Dyspnée importante", "Décompensation cardio-respiratoire"], ["Encombrement distal", "Patient coopérant"], "rc_techkr"),
    q("b248", "kine", "Chez l'intubé, pourquoi mobiliser avant d'aspirer ?", ["Les mobilisations font remonter les sécrétions"], ["Pour faire baisser la TA", "Pour éviter l'aspiration", "Ce n'est pas recommandé"], "rc_cr2210"),
    q("b249", "kine", "Jusqu'où descendre la sonde lors d'une aspiration endotrachéale ?", ["Pas plus loin que la carène ; on aspire en remontant"], ["Jusqu'aux alvéoles", "Le plus loin possible en aspirant en descendant", "Jusqu'à l'estomac"], "rc_cr2210"),
    q("b250", "kine", "Comment aspirer un patient somnolent non intubé encombré (maison de repos) ?", ["Avec une canule de Guedel"], ["Avec une sonde urinaire", "Avec un drain thoracique", "En lui faisant faire un 6MWT"], "rc_lise3011"),
    q("b251", "kine", "Quels exercices au lit conviennent au BPCO hospitalisé ? (plusieurs réponses)", ["Pompe des chevilles en proclive", "« Squats » au lit et écrase-coussin", "Perroquet pour les MS"], ["Course sur tapis à 12 km/h au lit"], "rc_cr1510"),
    q("b252", "kine", "Que signifie MIRE ?", ["Motivation, Intensité, Répétition, Encouragements"], ["Mobilisation, Inspiration, Relaxation, Expiration", "Masse, Index, Rapport, Effort", "Muscle, Intercostal, Rachis, Épaule"], "rc_cr1510"),
    q("b253", "kine", "Quelle aide à la toux peut-on proposer ?", ["Un coussin serré contre le ventre et la toux contrôlée (huffing)"], ["Le bulling", "Tousser le plus souvent possible sans raison", "Le décubitus ventral tête en bas"], "rc_cr1510"),
    q("b254", "kine", "Que faire pour les OMI d'un BPCO alité ?", ["Contractions répétées du triceps sural, massage circulatoire, déclive, prévenir le médecin"], ["Garrot", "Chaleur intense", "Rien"], "rc_cr1510"),
    // ---- reval
    q("b260", "reval", "Quelle est la première limite à l'exercice chez le BPCO (Casaburi 2009) ?", ["La fatigue musculaire"], ["La limitation ventilatoire seule", "La douleur articulaire", "La vision"], "rc_bpcomsp"),
    q("b261", "reval", "Dans quelle proportion l'épreuve d'effort du BPCO est-elle limitée par la fatigue périphérique ou la dyspnée (cours de M. Lamotte) ?", ["70 %"], ["5 %", "20 %", "100 %"], "rc_lamotte"),
    q("b262", "reval", "Selon Garcia-Aymerich (2006), marcher ou faire du vélo au moins combien d'heures par semaine réduit le risque d'admission de 30 à 40 % ?", ["2 h"], ["10 min", "20 h", "1 h par mois"], "rc_bpcomsp"),
    q("b263", "reval", "Combien de BPCO l'étude de Garcia-Aymerich a-t-elle suivis, et pendant combien de temps ?", ["2386 patients pendant 20 ans"], ["20 patients pendant 1 an", "100 patients pendant 6 mois", "50 000 patients pendant 2 semaines"], "rc_bpcomsp"),
    q("b264", "reval", "Quelle intensité d'entraînement aérobie recommande Langer (2009) ?", ["50-60 % de la VO2max"], ["10 % de la VO2max", "100 % en continu", "150 % de la VO2max"], "rc_bpcomsp"),
    q("b265", "reval", "Quelle durée et fréquence pour l'entraînement aérobie du BPCO ? (plusieurs réponses)", ["20 à 60 min", "3 à 5 fois par semaine"], ["5 min une fois par mois", "4 h par jour"], "rc_bpcomsp"),
    q("b266", "reval", "Quels paramètres d'interval training sont cités ? (plusieurs réponses)", ["30-60 s à 90-100 % de la VO2max", "Ratio effort/récupération 1/2"], ["10 min à 150 %", "Pas de récupération"], "rc_bpcomsp"),
    q("b267", "reval", "Quel dosage du renforcement musculaire (Langer 2009) ? (plusieurs réponses)", ["60-80 % de la 1RM", "8-15 répétitions", "2-3 fois par semaine"], ["120 % de la 1RM", "1 répétition par mois"], "rc_bpcomsp"),
    q("b268", "reval", "Quel est l'intérêt des exercices des bras avec poids libres ?", ["Moins de dyspnée et de fatigue dans les activités qui sollicitent les bras"], ["Augmenter l'air trapping", "Remplacer l'O2", "Éviter tout effort des jambes"], "rc_bpcomsp"),
    q("b269", "reval", "Quel phénomène éviter pendant le renforcement ?", ["Le Valsalva (bloquer la respiration)"], ["L'expiration pendant l'effort", "La récupération entre séries", "L'échauffement"], "rc_lamotte"),
    q("b270", "reval", "Combien de séances minimum dans un programme de revalidation (cours de M. Lamotte) ?", ["20 séances"], ["2 séances", "5 séances", "200 séances"], "rc_lamotte"),
    q("b271", "reval", "Combien du bénéfice acquis est perdu après 3 mois d'inactivité ?", ["50 %"], ["0 %", "10 %", "100 %"], "rc_lamotte"),
    q("b272", "reval", "Pendant l'effort, quelle zone de FC le cours de M. Lamotte propose-t-il ?", ["70-85 % de la FCmax atteinte à l'épreuve d'effort"], ["30-40 %", "100-110 %", "Aucune surveillance"], "rc_lamotte"),
    q("b273", "reval", "Chez le BPCO sous corticoïdes, pourquoi le renforcement est-il indispensable ?", ["C'est le seul moyen de restaurer masse musculaire et densité osseuse"], ["Parce qu'il remplace les corticoïdes", "Parce qu'il diminue la TA", "Il est contre-indiqué"], "rc_lamotte"),
    q("b274", "reval", "Quels éléments d'éducation fait-on au BPCO ? (plusieurs réponses)", ["Arrêt du tabac", "Hydratation (1,5-2 L/j)", "Alimentation (éviter la perte de poids)", "Reconnaître les signes d'exacerbation"], ["Arrêter toute activité physique"], "rc_rapbpco"),
    q("b275", "reval", "Combien perd-on de masse musculaire par jour d'alitement ?", ["Environ 1 % par jour"], ["Environ 20 % par jour", "Rien avant 1 mois", "50 % par semaine"], "rc_lamotte"),
    q("b276", "reval", "En interval training, comment progresse-t-on ?", ["En réduisant la récupération (2/4, 2/3, 2/2, 1/1)"], ["En augmentant la récupération", "En supprimant l'échauffement", "En arrêtant l'O2"], "rc_lamotte"),
    // ---- cabinet
    q("b280", "cabinet", "Dans le rapport BPCO stade II en cabinet, quel stade de Sadoul a la patiente ?", ["Stade 2"], ["Stade 5", "Stade 0", "Stade 10"], "rc_rapbpco"),
    q("b281", "cabinet", "Quels objectifs à long terme pour le BPCO de cabinet ? (plusieurs réponses)", ["Augmenter l'endurance (tapis, vélo, rameur)", "Reprendre un sport (natation, marche)", "Entretenir les acquis et l'autonomie"], ["Intubation de sécurité"], "rc_rapbpco"),
    q("b282", "cabinet", "Quel outil aide à augmenter la CV et à faire travailler l'inspiration lente ?", ["Le spiromètre incitatif (type Voldyne) avec pause télé-inspiratoire"], ["Le BAVU", "Le drain thoracique", "Le Glasgow"], "rc_rapdysp"),
    q("b283", "cabinet", "Une dyspnée que le patient attribue à ses jambes s'écrit au bilan :", ["« pénibilité des MI »"], ["« dyspnée cardiaque »", "« douleur neuropathique »", "« asthme d'effort »"], "rc_rapdysp"),
    q("b284", "cabinet", "Au lieu de « ventilation fluide », le correcteur demande d'écrire :", ["RAS"], ["Ventilation parfaite", "Normoventilé à 100 %", "Rien du tout"], "rc_rapbpco"),
    // ---- pieges
    q("b290", "pieges", "BPCO intubé, hypotendu et en acidose : quelle est la priorité ?", ["L'hémodynamique (pression intrathoracique basse), puis la capnie"], ["Faire baisser la PaCO2 à 40 immédiatement", "Monter la PEP à 15", "Mettre une Vt de 10 mL/kg"], "rc_cr1911", "« Ce qui va tuer le patient, c'est sa tension basse. »"),
    q("b291", "pieges", "Quels éléments sont des red flags pendant une séance chez un BPCO ? (plusieurs réponses)", ["Somnolence ou confusion", "SpO2 qui reste sous la cible malgré l'O2", "Hypotension et marbrures"], ["SpO2 à 90 % sous 2 L au repos chez un patient stable"], "rc_patho"),
    q("b292", "pieges", "À partir de quelle quantité parle-t-on d'hémoptysie massive ?", ["Plus de 100 mL par jour"], ["Plus de 1 mL", "Plus de 5 L", "Dès un filet de sang"], "rc_patho"),
    q("b293", "pieges", "Les bicarbonates à 37 d'un BPCO chronique sont :", ["« normaux pour lui » (compensation rénale chronique)"], ["une urgence à corriger tout de suite", "une erreur de laboratoire", "le signe d'une acidose métabolique"], "rc_cr1911"),
    q("b294", "pieges", "Quelles affirmations sur le DEP et la BPCO sont justes ? (plusieurs réponses)", ["Le DEP ne sert pas au suivi du BPCO", "C'est un outil de l'asthme"], ["Un DEP normal exclut la BPCO", "Le DEP mesure la CPT"], "rc_bk2"),
    q("b295", "pieges", "Un BPCO très somnolent en détresse : faut-il le mettre en décubitus latéral pour désencombrer ?", ["Non, on sécurise d'abord la ventilation (O2, ventilation, appel médical)"], ["Oui, c'est la priorité", "Oui, tête en bas", "Oui, et faire un ELTGOL"], "rc_lise3011")
  ];

  const bilA = (items, titre) => { const e = bil(items.filter(i => i.ok).map(i => i.b), items); if (titre) e.titre = titre; return e; };
  const Bt = (b, r, ok, tests) => ({ b, r, ok, tests });

  const bpcoPat = [
    { id: "rc_p1", nom: "Homme de 59 ans · BPCO GOLD 3, banquier, ancien cavalier (cas du 01/10/2026)", origine: "cours", src: "rc_cr0110", desc: "Pink puffer : maigre, amyotrophie des MI, épaules enroulées, tirage sus-sternal et intercostal, essoufflé à l'effort, fume encore 3-4 cigarettes par jour.", attrs: { tonneau: true, levres: true, dyspnee: true, tirage: true, flexion: true } },
    { id: "rc_p2", nom: "Homme de 56 ans · BPCO GOLD 4 hospitalisé, VEMS 13 % (cas du 15/10/2026)", origine: "cours", src: "rc_cr1510", desc: "Grand, BMI bas, semi-assis, hyperventile, lunettes 3 L/min, très anxieux, OMI légers, couperose, amyotrophies ; en attente de greffe.", attrs: { o2: "lunettes", tonneau: true, levres: true, dyspnee: true, tirage: true, anxiete: true, oedeme: ["chevilleD", "chevilleG"] } },
    { id: "rc_p3", nom: "Patient BPCO stade 3, PCI 70 kg · exacerbation, GCS 9, intubé (cas du 22/10/2026)", origine: "cours", src: "rc_cr2210", desc: "Échec de VNI, acidose hypercapnique sévère, TA 76/32, intubé.", attrs: { intube: true, cyanose: true, tonneau: true } },
    { id: "rc_p4", nom: "Femme de 63 ans · BPCO GOLD 4 obèse (125 kg pour 1,60 m), SMUR (cas du 12/11/2026)", origine: "cours", src: "rc_cr1211", desc: "Alitée, masque à O2 6 L/min, SpO2 86 %, dyspnée 7-8/10, toux inefficace, expectorations vertes, dort assise.", attrs: { o2: "masque", dyspnee: true, toux: true, cyanose: true, fatigue: true } },
    { id: "rc_p5", nom: "Patient BPCO stade 4, PCI 70 kg · GCS 3, ventilation contrôlée (cas du 19/11/2026)", origine: "cours", src: "rc_cr1911", desc: "Détresse respiratoire aiguë, coma, intubé, hypotendu et tachycarde, acidose hypercapnique.", attrs: { intube: true, cyanose: true, tonneau: true } },
    { id: "rc_p6", nom: "Résident de maison de repos · BPCO stade III, somnolent (cours du 30/11)", origine: "cours", src: "rc_lise3011", desc: "SpO2 80 % sous lunettes 2 L/min, somnolent, encombré.", attrs: { o2: "lunettes", dyspnee: true, tirage: true, toux: true, fatigue: true, cyanose: true } },
    { id: "rc_p7", nom: "Femme de 56 ans · BPCO stade II en cabinet (rapport de stage 2023)", origine: "cours", src: "rc_rapbpco", desc: "Souriante, autonome, travaille ; dyspnée Sadoul 2 ; aucun signe clinique particulier.", attrs: {} },
    { id: "rc_p8", nom: "Mme C.B., 61 ans · BPCO, dyspnée et douleurs pectorales (rapport de stage 2023)", origine: "cours", src: "rc_rapdysp", desc: "Visage asthénique, enroulement des épaules, hypercyphose, douleur pectorale droite EVA 6/10.", attrs: { flexion: true, fatigue: true, anxiete: true, douleurs: [{ zone: "thorax", type: "mecanique", eva: 6 }] } },
    { id: "rc_p9", nom: "M. E., 76 ans · BPCO décompensée par la grippe, emphysème sévère, USI (rapport de stage 2024)", origine: "cours", src: "rc_collier", desc: "Intubé en VC, thorax en tonneau, œdème des deux MS (mains), rougeurs aux talons, amyotrophie.", attrs: { intube: true, tonneau: true, oedeme: ["mainD", "mainG", "poignetD", "poignetG"], escarre: ["talonD", "talonG"] } },
    { id: "rc_p10", nom: "Patiente BPCO GOLD 3 · coma hypercapnique, intubée (cas 4 du 09/11/2023)", origine: "cours", src: "rc_premiers", desc: "Retrouvée au sol, Glasgow 3, intubée par le SAMU ; fièvre à 39 °C ; anxio-dépression.", attrs: { intube: true, tonneau: true, anxiete: true } },
    { id: "rc_p11", nom: "Femme BPCO stade 4 O2-dépendante, obésité morbide (BMI 58) · réa (cas 1, cours 2023-24)", origine: "cours", src: "rc_premiers", desc: "Descendue de pneumologie en réa, cathéter artériel radial, voie centrale.", attrs: { o2: "masque", dyspnee: true, fatigue: true, cyanose: true } },
    { id: "rc_p12", nom: "Femme de 77 ans · O2-dépendante, obésité morbide, pneumothorax (cas 2, cours 2023-24)", origine: "cours", src: "rc_premiers", desc: "USI sans intubation, toux sèche, OMI, signes de corticoïdes, douleur aux fesses 2-3/10.", attrs: { o2: "lunettes", dyspnee: true, oedeme: ["chevilleD", "chevilleG"], douleurs: [{ zone: "sacrum", type: "mecanique", eva: 3 }] } },
    { id: "rc_p13", nom: "Homme de 58 ans · BPCO stade 4, arrêt cardiaque sur fausse déglutition, réa (pratique simulée 21/11/2024)", origine: "cours", src: "rc_cr241121", desc: "Intubé en VC, sédaté, sous noradrénaline, atélectasie du poumon gauche.", attrs: { intube: true, cyanose: true } },
    { id: "rc_p14", nom: "Homme de 60 ans · valvuloplastie mitrale J2, ATCD BPCO stade 2 (pratique simulée 21/11/2024)", origine: "cours", src: "rc_cr241121", desc: "Cicatrice sternale récente, lunettes 2 L/min, encombré.", attrs: { o2: "lunettes", toux: true, cicatrices: [{ zone: "thorax", recent: true, horiz: false, long: 20, note: "sternotomie" }] } },
    { id: "rc_p15", nom: "Patient BPCO stade 4 en exacerbation · réglage en VC (cours du 05/12/2024)", origine: "cours", src: "rc_cr241205", desc: "Glasgow 8, TA 72/34, fièvre 38 °C, intubé.", attrs: { intube: true, cyanose: true } },
    { id: "rc_p16", nom: "Patient BPCO stade 3 aux urgences · « fais-le cracher » (CR 24/04/2025)", origine: "cours", src: "rc_cr250424", desc: "Semi-assis, lunettes 2 L/min, FR 25, tirage des SCOM, encombrement de la bronche souche gauche, dyspnée 6/10.", attrs: { o2: "lunettes", dyspnee: true, tirage: true, toux: true } },
    { id: "rc_p17", nom: "Patiente BPCO stade 3 · pneumonie lobaire droite, choc anaphylactique, intubée (pratique simulée 21/03)", origine: "cours", src: "rc_lise2103", desc: "Intubée après un œdème de Quincke à l'Augmentin ; question d'extubation le lendemain.", attrs: { intube: true } },
    { id: "rc_p18", nom: "Patient BPCO GOLD 3, PCI 70 kg · choc et acidose, réglage du ventilateur (pratique simulée 21/03)", origine: "cours", src: "rc_lise2103", desc: "TA 70/40, FC 140, SpO2 82 %.", attrs: { intube: true, cyanose: true } },
    { id: "rc_p19", nom: "Patiente BPCO stade IV sur Covid · VNI au fauteuil (CR 17/04/2025)", origine: "cours", src: "rc_cr250417", desc: "Retrouvée somnolente à terre la nuit ; en réa sous VNI, au fauteuil, voie centrale.", attrs: { o2: "vni", dyspnee: true, aide: "fauteuil" } },
    { id: "rc_p20", nom: "Patient BPCO en pneumologie · désaturation à la marche (mises en situation 20/02/2025)", origine: "cours", src: "rc_cr250220", desc: "Lunettes 6 L/min, SpO2 88 % au repos, chute à 70 % à la marche.", attrs: { o2: "lunettes", dyspnee: true, levres: true, tonneau: true, aide: "deamb" } },
    { id: "rc_p21", nom: "Patient BPCO stade IV · exercice gazométrique (FICHE RESPI)", origine: "cours", src: "rc_ficheR", desc: "Acidose hypercapnique, TA 70/50, FC 150.", attrs: { intube: true, cyanose: true } },
    { id: "rc_p22", nom: "M. D., 68 ans · BPCO « modérée », 40 paquets-années (mini-cas de fin de cours)", origine: "cours", src: "rc_fincours", desc: "Thorax en tonneau, expiration prolongée, toux chronique productive, dyspnée dans les escaliers.", attrs: { tonneau: true, toux: true, dyspnee: true, levres: true } }
  ];

  const bpcoCas = [
    // ---------------------------------------------------------------- c1
    { id: "rc_c1", origine: "cours", src: ["rc_cr0110"], patient: "rc_p1", titre: "BPCO GOLD 3, 59 ans, banquier et ancien cavalier (CR 01/10/2026)",
      fiche: "Homme de 59 ans, BPCO GOLD 3, difficultés respiratoires à l'effort, tirage costal. Il vient au cabinet. Anamnèse, bilans, objectifs et traitement.",
      etapes: [
        anam([A("Depuis quand êtes-vous diagnostiqué ?", "Depuis 10 ans.", 1), A("Fumez-vous encore ? Combien ?", "Oui, 3 à 4 cigarettes par jour.", 1), A("Quels médicaments prenez-vous ?", "Un bronchodilatateur.", 1), A("Avez-vous d'autres antécédents ?", "Aucun.", 1), A("Où habitez-vous ?", "En appartement au rez-de-chaussée.", 2), A("Quel est votre métier, vos loisirs ?", "Banquier ; ancien cavalier.", 2), A("Taille, poids ?", "Maigre, BMI bas, amyotrophie des MI : profil pink puffer.", 1), A("Quels sont vos objectifs ?", "Être moins essoufflé et arrêter de fumer.", 1), A("Quel est votre groupe sanguin ?", "Sans intérêt pour la prise en charge.", 3)]),
        bilA([B("Constat d'attitude", "Enroulement des épaules, essoufflement, tirage sus-sternal, intercostal et sous-sternal ; position du cocher de fiacre.", true), B("Paramètres vitaux", "SpO2 à interpréter avec la cible 88-92 % (BPCO), FR, FC, TA 120/90.", true), B("Bilan respiratoire : auscultation, toux, dyspnée", "Auscultation symétrique, branches du stéthoscope vers l'avant, pas plus bas que le xiphoïde en avant ; toux ; dyspnée (EVA ou échelle numérique) ; spirométrie.", true), B("Conscience, douleur, bilan cutané", "À faire rapidement.", true), B("Bilan musculaire", "Recherche des amyotrophies (MI), testing ciblé.", true), Bt("Bilan fonctionnel", "Lever de chaise, 6MWT, transferts.", true, ["rc_chaise30", "rc_tm6"]), B("Bilan articulaire complet", "Pas d'antécédent de prothèse ni de limitation : pas de bilan articulaire en MSP respi.", false), B("Gazométrie artérielle au cabinet", "Ce n'est pas un bilan kiné de cabinet chez un patient stable.", false)]),
        obj("rc_cr0110", [C("Diminuer la dyspnée d'effort", true), C("Accompagner l'arrêt du tabac (éducation)", true), C("Réentraîner à l'effort et lutter contre l'amyotrophie des MI", true), C("Éducation nutritionnelle (pink puffer, BMI bas)", true), C("Viser une SpO2 de 98 % au repos", false, "Cible BPCO 88-92 % ; on ne suroxygène pas."), C("Restaurer les amplitudes articulaires de toutes les articulations", false, "Pas de déficit articulaire décrit.")]),
        ttt("rc_fbpco", [C("Expiration à lèvres pincées et position du cocher de fiacre en cas de dyspnée", true), C("Revalidation aérobie (Borg 5-6/10, 20-60 min, 3-5 fois par semaine) et renforcement des MI", true), C("Éducation : tabac, hydratation, signes d'exacerbation, prise des inhalateurs", true), C("ACBT avec expirations forcées répétées", false, "Pas d'encombrement décrit, et profil emphysémateux : l'expiration forcée risque d'écraser les bronches."), C("Bulling", false, "Ne se fait plus (risque infectieux).")]),
        lec(`<p>Le CR du 01/10/2026 donne l'anamnèse et les bilans ; il ne donne pas d'objectifs ni de traitement : ceux proposés ici sont tirés des chapitres de la fiche (fiche BPCO, synthèse BPCO MSP). Points des profs : repérer le <b>pink puffer</b> dès le BMI (maigreur, amyotrophie des MI) ; la position du cocher de fiacre est surtout celle du pink puffer ; <b>pas de bilan articulaire</b> sans antécédent ; la SpO2 s'interprète avec la cible 88-92 %.</p>`)
      ] },
    // ---------------------------------------------------------------- c2
    { id: "rc_c2", origine: "cours", src: ["rc_cr1510"], patient: "rc_p2", titre: "BPCO GOLD 4 hospitalisé, 56 ans, VEMS 13 % (CR 15/10/2026)",
      fiche: "Homme de 56 ans, BPCO GOLD 4, hospitalisé depuis 6 jours pour exacerbation, non intubé, lunettes 3 L/min.",
      etapes: [
        anam([A("Fumez-vous ?", "Fumeur pendant 34 ans, arrêt depuis 1 an.", 1), A("Pourquoi êtes-vous hospitalisé ?", "Exacerbation de BPCO ; dyspnée au repos ; antécédent emphysémateux.", 1), A("Quels médicaments ?", "Bêta-2 de courte et de longue durée, corticoïdes.", 1), A("Avez-vous de l'O2 à domicile ?", "3 L/min depuis le GOLD 4, au minimum 19 h par jour.", 1), A("Avez-vous fait un coma ? Comment évoluez-vous ?", "Pas de coma ; évolution stable.", 2), A("Quel est votre VEMS ?", "13 %.", 1), A("Quel métier faisiez-vous ?", "Un métier manuel.", 2), A("Où et avec qui vivez-vous ?", "Maison de plain-pied, avec son épouse, sans animaux, sans aide technique.", 2), A("Un projet médical ?", "En attente d'une greffe de poumons.", 1), A("Taille, poids ?", "Grand, BMI bas : pink puffer.", 1)]),
        bilA([B("Constat d'attitude", "Semi-assis, hyperventile, ventilateur dirigé vers lui, éveillé, sonde nasogastrique, voie centrale sous-clavière (risque de pneumothorax).", true), B("Paramètres vitaux", "SpO2 91 % sous lunettes 3 L/min, FR élevée (hyperventile) ; TA notée « 95/BTM » ; TA par cathéter radial ou brassard.", true), B("Bilan respiratoire", "Auscultation symétrique (angle de Louis, carène) ; tirage léger des scalènes ; signe de Hoover ; toux et expectorations (&gt; 30 mL/j ?) ; dyspnée (Borg, Sadoul, EVA) ; interface d'O2.", true), B("Bilan cutané-trophique", "Hématomes, œdème léger des MI, couperose, pas d'escarre, pas de TVP.", true), B("Douleur, conscience, psychologique", "Aucune douleur ; conscience liée au bilan respiratoire ; très anxieux.", true), B("Bilan musculaire", "Atrophie du vaste interne, du tibial antérieur, des intercostaux, du 1er interosseux dorsal ; testing du quadriceps et du triceps brachial.", true), B("Bilan fonctionnel", "Transferts lit-fauteuil pas seul (anxieux).", true), B("Bilan articulaire", "Non pertinent.", false)]),
        obj("rc_cr1510", [C("Diminuer la dyspnée", true), C("Diminuer l'encombrement", true), C("Éduquer à la toux", true), C("Renforcement musculaire", true), C("Diminuer les œdèmes", true), C("Sevrer complètement l'O2 avant la sortie", false, "GOLD 4 avec O2 au long cours au moins 19 h/j.")]),
        ttt("rc_cr1510", [C("ACBT et lèvres pincées (allonger le temps expiratoire)", true), C("Proclive au lit : pompe des chevilles, « squats » au lit", true), C("Perroquet (travail des MS), mobilisations, marche", true), C("VNI si le patient retient son CO2", true), C("Bulling", false, "Ne se fait plus : on peut infecter le patient."), C("Diminuer l'O2 dès que la SpO2 est à 91 %", false, "91 % est dans la cible 88-92 %.")]),
        lec(`<p>Optiflow si besoin : 3 L/min aux lunettes ↔ 60 L/min au haut débit ; FiO2 30 % ↔ 30 % ; PEEP 3-4 cmH2O au maximum bouche fermée ; gaz humidifié et réchauffé. Patient qui retient son CO2 : <b>VNI</b>. Pour la dyspnée : augmenter le temps expiratoire (pursed lips). Le bulling ne se fait plus. Bilan musculaire : quadriceps et triceps brachial ; lysomucil : le kiné passe après, sinon on risque de « noyer » le patient.</p>`)
      ] },
    // ---------------------------------------------------------------- c3
    { id: "rc_c3", origine: "cours", src: ["rc_cr2210"], patient: "rc_p3", titre: "BPCO stade 3 en exacerbation, GCS 9, intubé (CR 22/10/2026)",
      fiche: "Patient BPCO stade 3, PCI 70 kg, exacerbation, GCS 9/15. Gazométrie : pH 7,15, PaCO2 88, PaO2 56, SaO2 82 %, HCO3- 37. La VNI aggrave les valeurs : FC 134, TA 76/32, SpO2 81 %. On l'intube. Règle le ventilateur.",
      etapes: [
        bilA([B("Gazométrie", "Acidose respiratoire (pH 7,15, PaCO2 88) avec bicarbonates chroniquement élevés (37) et hypoxémie (PaO2 56).", true), B("Paramètres vitaux", "FC 134, TA 76/32 (hypotension sévère), SpO2 81 %.", true), B("Conscience (Glasgow)", "9/15 puis baisse : critère d'intubation.", true), B("Test de marche de 6 minutes", "Impossible et absurde chez un patient intubé.", false)]),
        ttt("rc_cr2210", [C("FiO2 100 % au départ puis diminuer vers la cible", true), C("Petit Vt et PEP basse pour ne pas diminuer le retour veineux", true, "Ce que le cas montre a contrario."), C("Vt 6-8 mL/kg PCI (420-560 mL) et PEP 10-12 cmH2O", false, "C'est le réglage du cas : « le patient est décédé » (la PEP diminue le retour veineux, la précharge et la TA)."), C("Monter la PEP pour corriger l'hypoxémie avant tout", false, "Avec une TA à 76/32, la priorité est l'hémodynamique.")], "Réglages du ventilateur"),
        lec(`<p>Réglages choisis en cours : FiO2 100 % puis diminuer, Vt 6-8 mL/kg PCI = 420-560 mL, Ti 1/2, FR 15-20, PEP 10-12 → <b>« le patient est décédé »</b> : la PEP diminue le retour veineux, donc la précharge et la TA. Bonne logique (voir aussi le cas du 19/11/2026) : Vt 4 mL/kg ou moins, PEP 0, d'abord stabiliser la TA. Le traitement médical d'un BPCO stade 3 comprend normalement des bronchodilatateurs de courte et de longue durée et une corticothérapie.</p>`)
      ] },
    // ---------------------------------------------------------------- c4
    { id: "rc_c4", origine: "cours", src: ["rc_cr1211"], patient: "rc_p4", titre: "BPCO GOLD 4 obèse, 63 ans, amenée par le SMUR (CR 12/11/2026)",
      fiche: "Femme de 63 ans amenée par le SMUR aux soins intensifs pour détresse respiratoire. 125 kg pour 1,60 m. BPCO GOLD 4.",
      etapes: [
        anam([A("Qui a appelé et pourquoi ?", "Sa compagne, à cause d'un malaise.", 2), A("Quels antécédents ?", "BPCO GOLD 4, exacerbations antérieures, cardiopathie.", 1), A("Quels examens sont faits ?", "Radio, gazométrie, prise de sang.", 1), A("Quels médicaments ?", "Lasix, L-thyroxine, antihypertenseur.", 1), A("Fumez-vous ?", "Ancienne fumeuse, 1 paquet par jour, arrêt il y a 5 ans.", 1), A("Comment dormez-vous ?", "Assise.", 1), A("Quel était votre état avant ?", "2 L d'O2 à la maison ; marche dans la maison.", 1)]),
        bilA([B("Constat d'attitude", "Alitée, masque à O2, oxymètre, sonde urinaire, voie centrale, cathéter artériel.", true), B("Paramètres vitaux", "FC 112, FR 22, SpO2 86 % au masque 6 L/min, TA 110/82, T° 37,7 °C.", true), B("Dyspnée", "Échelle 7-8/10.", true), B("Toux et expectorations", "N'arrive pas à tout remonter ; expectorations vertes, visqueuses, productives.", true), B("Auscultation", "Hypoventilation (atélectasie probable due à l'obésité) et encombrement.", true), B("Gazométrie", "pH 7,25, PaCO2 75, HCO3- 32, PaO2 52, SaO2 84 % : acidose respiratoire (hypercapnique) partiellement compensée, hypoxémie.", true), B("Radio du thorax (ABCDEF)", "À lire avec la méthode ABCDEF.", true), B("Bilan articulaire", "Non pertinent.", false)]),
        obj("rc_cr1211", [C("Corriger l'hypoxémie et l'hypercapnie (ventilation)", true), C("Lutter contre l'hypoventilation des bases (obésité)", true), C("Désencombrer", true), C("Renforcement à 80 % de la 1RM dès aujourd'hui", false, "Patiente en détresse aux soins intensifs.")]),
        ttt("rc_cr1211", [C("Verticaliser pour réduire la pression aux bases (obèse)", true), C("VNI (acidose hypercapnique) selon le médecin", true, "Complément tiré de la fiche (VNI = traitement de choix du BPCO qui retient son CO2) ; le CR ne note pas le traitement."), C("Désencombrement adapté et aide à la toux", true), C("Mettre la patiente à plat pour ausculter longuement", false, "Elle dort assise ; à plat, le diaphragme est repoussé.")]),
        lec(`<p>Le traitement de ce cas n'a pas été noté dans le CR. Ce qu'il faut retenir : SpO2 à 86 % sous masque 6 L/min = hypoxémie ; pH 7,25 avec PaCO2 75 = acidose respiratoire ; HCO3- 32 = compensation partielle (BPCO). L'obèse doit être <b>verticalisé</b> pour réduire la pression sur les bases (syndrome restrictif associé à l'obésité morbide).</p>`)
      ] },
    // ---------------------------------------------------------------- c5
    { id: "rc_c5", origine: "cours", src: ["rc_cr1911", "rc_vm1911"], patient: "rc_p5", titre: "BPCO stade 4, GCS 3, réglage en ventilation contrôlée (CR 19/11/2026)",
      fiche: "BPCO stade 4 (O2, exercice, glucocorticoïdes, bronchodilatateurs), détresse respiratoire aiguë, GCS 3/15, FC 134, SpO2 82 %, PCI 70 kg, TA 76/35. Gazométrie : pH 7,10, PaO2 60, PaCO2 95, SaO2 80, HCO3- 35, BE 2. Règle le ventilateur en VC.",
      etapes: [
        bilA([B("Conscience", "GCS 3/15 : critère d'intubation (risque de reflux gastrique, protection des voies aériennes).", true), B("Paramètres vitaux", "FC 134, TA 76/35 : hypotension, tachycardie ; SpO2 82 %.", true), B("Gazométrie", "Acidose respiratoire sévère (pH 7,10, PaCO2 95) ; HCO3- 35 = compensation chronique dépassée ; hypoxémie.", true)]),
        ttt("rc_cr1911", [C("FiO2 100 %", true), C("Vt 280 mL (4 mL/kg PCI) pour limiter la pression positive et maximiser le retour veineux", true), C("PEEP 0", true), C("Ti 1/2, FR 25", true), C("PEEP 10 et Vt 8 mL/kg pour faire baisser la PaCO2 au plus vite", false, "« Ce qui va tuer le patient, c'est sa tension basse. »"), C("Objectif : PaCO2 à 40 mmHg", false, "Objectif : pH ≥ 7,30-7,35 ; une PaCO2 à 40 avec des HCO3- à 35 donnerait une alcalose.")], "Réglages du ventilateur"),
        lec(`<p><b>Version du CR « Ventilation positive + cas »</b> : FiO2 100 % ; Vt 280 mL (4 mL/kg PCI) ; Ti 1/2 ; FR 25 ; PEEP 0. Justification : « Ce qui va tuer le patient c'est sa tension basse » ; 4 mL/kg et FR haute « car ARDS » (rapport PaO2/FiO2 = 60/100 : sévère).</p><p><b>Version du cours structuré du même jour</b> (valeurs différentes : pH 7,18, PaCO2 83, PaO2 60, SaO2 88, HCO3- 37, FC 155, TA 76/34, SpO2 86 %) : Vt 420 mL au départ puis « correction 200 mL », FR 20-22, PEP 0, objectif pH ≥ 7,30-7,35 sans viser une PaCO2 normale ; remplissage et noradrénaline pour la TA. Voir REMARQUES (deux versions).</p><p>Rôle du kiné : expliquer l'O2 (cible 88-92 % ensuite ; « ne pas avoir peur de l'O2 »), Euler-Liljestrand et Haldane.</p>`)
      ] },
    // ---------------------------------------------------------------- c6
    { id: "rc_c6", origine: "cours", src: ["rc_lise3011"], patient: "rc_p6", titre: "BPCO stade III en maison de repos, somnolent, SpO2 80 % (cours du 30/11)",
      fiche: "On t'appelle en maison de repos : patient BPCO stade III, SpO2 80 % sous lunettes 2 L/min, somnolent.",
      etapes: [
        bilA([B("Paramètres vitaux et O2", "SpO2 80 % sous 2 L/min.", true), B("Conscience", "Somnolent : hypercapnie ?", true), B("Auscultation", "Encombré.", true), B("Gazométrie", "pH 7,27, PaCO2 67, PaO2 62, HCO3- 30 : acidose respiratoire.", true), B("6MWT", "Hors de propos chez un patient somnolent en détresse.", false)]),
        ttt("rc_lise3011", [C("Monter franchement l'O2 (ex. 6 L/min) pour revenir à 88-92 %, puis redescendre (4 L/min → 88 %)", true), C("Aspirer avec une canule de Guedel et réausculter", true), C("Ventiler (BAVU, puis VNI) car il ne peut pas augmenter sa FR", true), C("Après, si conscient : DL, AFE, ELTGOL ; DTM ou Boussignac", true), C("Baisser l'O2 à 1 L/min pour éviter l'hypercapnie", false, "L'hypoxémie à 80 % est l'urgence."), C("Le mettre en décubitus latéral tout de suite pour un ELTGOL", false, "Trop somnolent ; il faut d'abord ventiler.")]),
        lec(`<p>Déroulé du cours : SpO2 80 % sous 2 L → monter à 6 L → 88 % ; aspiration par canule de Guedel ; 4 L → 88 %. Gazométrie 7,27 / 67 / 62 / 30 : le patient trop somnolent ne peut pas augmenter sa FR, on agit sur le Vt → <b>BAVU</b>. Ensuite DTM, Boussignac ; si conscient : DL, AFE, ELTGOL. En urgence on ne monte pas l'O2 progressivement : resaturation en environ 30 s, désaturation en 100 s.</p><p>Suite du cours (cas 3) : patient intubé qui désature → aspiration → la SpO2 remonte. Une semaine plus tard, le médecin envisage l'extubation : O2 4 L/min ; patient conscient (« serrez-moi la main », « ouvrez les yeux », « tirez la langue ») ; toux (capable, qualité) ; échographie diaphragmatique ; mode ventilatoire (contrôlé, assisté, assisté-contrôlé) ; séance en mode assisté, exercices pour renforcer le diaphragme, assis bord de lit.</p>`)
      ] },
    // ---------------------------------------------------------------- c7
    { id: "rc_c7", origine: "cours", src: ["rc_rapbpco"], patient: "rc_p7", titre: "BPCO stade II en cabinet, femme de 56 ans (rapport de stage corrigé)",
      fiche: "Patiente de 56 ans, 1,57 m, 65 kg, BPCO stade II diagnostiquée en septembre 2023, suivie en cabinet pour réhabilitation.",
      etapes: [
        anam([A("Histoire de la maladie ?", "Dyspnée il y a 2-3 ans, Spiriva prescrit avec amélioration ; « bloquée » depuis l'été ; scanner : tache minime (PET-scan négatif) et emphysème ; diagnostic de BPCO.", 1), A("Médication ?", "Elebrato 1 inhalation le matin ; Airomir en cas de crise ; cortisone 3 jours lors de la dernière exacerbation.", 1), A("Exacerbations ?", "En janvier-février : n'a pas su rentrer chez elle en voiture, spray sans effet, cortisone 3 jours.", 1), A("EFR ?", "VEMS 67 % du prédit, CV 92 %, pas d'hyperinflation dynamique.", 1), A("Tabac ?", "40 ans, arrêt en mars 2023, 60 paquets-années.", 1), A("Hydratation, alcool ?", "0,5 L d'eau, soupe le soir, 3-4 cafés ; apéritif le week-end.", 2), A("Sommeil ?", "Ne se réveille pas à cause de la dyspnée.", 2), A("Logement, famille, activités ?", "Escaliers sans difficulté ; mariée, 2 filles, 5 petits-enfants ; travaille à temps plein, conduit.", 2), A("Marche ?", "8000 pas en 1 h 40 en parlant.", 1), A("Objectif ?", "Mieux respirer.", 1), A("Kiné antérieure ?", "Moins dyspnéique depuis les séances.", 2)]),
        bilA([B("Constat d'attitude", "Souriante, assise correctement ; pas de lèvres pincées ni de cocher de fiacre.", true), B("Bilan respiratoire", "Auscultation RAS ; plus de toux depuis l'arrêt du tabac ; pas d'expectorations ; dyspnée échelle numérique 7/10, Sadoul stade 2 (attribuée à une pénibilité des MI).", true), B("Paramètres vitaux", "SpO2 96 %, FC 98 (le correcteur demande des paramètres complets : TA, FR).", true), B("Bilan cutané-trophique, douleur", "RAS.", true), Bt("Endurance musculaire", "Lever de chaise 30 s : 17 (norme 13 ; FC 90 → 130) ; flexion de coude 2 kg 30 s : 15 (norme 13) ; montées de genoux 2 min : 75 (norme 69).", true, ["rc_chaise30"]), Bt("Bilan fonctionnel", "6MWT 480 m (norme 482 m), fait dehors par vent ; escaliers : arrêt au 2e étage ; TUG 7,20 s (norme 7 s).", true, ["rc_tm6"]), B("Bilan articulaire complet", "Non pertinent ici.", false)]),
        obj("rc_rapbpco", [C("Éducation (perte de poids, hydratation, maladie)", true), C("Maintenir une activité physique régulière (marche)", true), C("Réentraînement à l'effort (tapis, vélo)", true), C("Endurance dans les escaliers et des quadriceps", true), C("Long terme : augmenter l'intensité et la durée", true), C("Sevrage de l'O2", false, "Elle n'a pas d'O2.")]),
        ttt("rc_rapbpco", [C("Marche sur tapis, vélo", true), C("Chaise contre le mur, squats, fentes", true), C("Augmenter progressivement le nombre de marches", true), C("Désencombrement quotidien", false, "Aucune expectoration.")]),
        lec(`<p>Conclusion : 56 ans, BPCO stade II post-tabagique, très autonome, travaille, répond bien à la réhabilitation ; Sadoul 2 ; quasiment pas de gêne. Remarques du correcteur : écrire « RAS » et non « ventilation fluide » ; paramètres vitaux « pas complets » ; « à cause d'une pénibilité des MI » ; ne pas faire de 6MWT sans la place ; « Brinkman index = 60 paquets-années » ; la récolte suit un enchaînement cohérent.</p>`)
      ] },
    // ---------------------------------------------------------------- c8
    { id: "rc_c8", origine: "cours", src: ["rc_rapdysp"], patient: "rc_p8", titre: "Mme C.B., 61 ans : BPCO, dyspnée, réhabilitation en centre (rapport de stage)",
      fiche: "Mme C.B., 61 ans, BMI 25,85 kg/m², BPCO depuis 2019 ; prescription : remobilisation des 4 membres et prise en charge respiratoire.",
      etapes: [
        anam([A("Histoire de la maladie ?", "BPCO diagnostiquée en 2019 (radio, scanner, spirométrie) ; Covid en 2020 avec exacerbations ; exacerbation sévère en janvier 2022 (surinfection bactérienne).", 1), A("Antécédents ?", "SAS (CPAP mal tolérée puis prothèse maxillaire), hystérectomie, fibromyalgie, NASH, dépression suivie.", 1), A("Médication ?", "Innovair 3 × 2 bouffées, paracétamol, néfopam, IPP, paroxétine, anxiolytique, doxylamine.", 1), A("Tabac ?", "35 ans à 10-15 cigarettes/j, arrêt cette année ; calcul du rapport : ½ paquet × 18 ans = 9 PA.", 1), A("Hydratation, sommeil, alimentation ?", "2 à 2,5 L/j ; 9 h ; équilibrée.", 2), A("Logement, entourage ?", "Maison à étage, dort en bas (peur de tomber) ; une fille qui aide pour les courses.", 1), A("Activités ?", "Natation arrêtée ; promène son chien ; en arrêt de travail.", 2), A("Moral, objectifs ?", "En a marre de ses maladies ; veut une meilleure qualité de vie et se remuscler.", 1)]),
        bilA([B("Constat d'attitude et morphostatique", "Visage asthénique, antépulsion et enroulement des épaules, hypercyphose dorsale.", true), B("Paramètres vitaux", "FC 89 au saturomètre / 82 au pouls (fiabilité !), FR 17, T° 37,5 °C, SpO2 96 %.", true), B("Bilan respiratoire", "Respiration thoracique ; pas de tirage ; ampliation 4 cm ; CV au Voldyne ± 3750 mL ; auscultation RAS (Innovair avant la séance) ; toux le matin, expectorations &lt; 30 mL/24 h ; Sadoul 2, échelle numérique 6/10 ; diaphragme douloureux.", true), B("Douleur", "Pectoraux droits EVA 6/10, à l'inspiration ; petits pectoraux contracturés.", true), B("Bilan articulaire et musculaire", "Inclinaisons 40/44 cm, extension 33 cm ; quadriceps et moyen fessier G 4/5 ; hypoextensibilité des pectoraux et des trapèzes ; Sorensen 1 min 30, Shirado 20 s.", true), Bt("Bilan fonctionnel (Senior fitness test)", "Lever de chaise 30 s : 15 (norme 13) ; TUG 4,1 s (norme 7) ; 6MWT 623 m (norme 482 m) : FC 88 → 134, SpO2 96 → 95 %, dyspnée 6 → 8/10 ; marche sur place 2 min : 81 (norme 69).", true, ["rc_chaise30", "rc_tm6"]), B("Qualité de vie", "VQ11 30/55 (mauvaise qualité de vie).", true)]),
        obj("rc_rapdysp", [C("Éducation : tabac, hydratation 1,5-2 L/j, pathologies, alimentation", true), C("Diminuer la kinésiophobie (escaliers sécurisés)", true), C("Diminuer les douleurs pectorales et les tensions diaphragmatiques", true), C("Renforcer quadriceps et moyen fessier G ; endurance du tronc", true), C("Augmenter l'ampliation et la CV ; diminuer la dyspnée", true), C("Long terme : endurance à l'effort et reprise de la natation", true), C("Désencombrement intensif quotidien", false, "Expectorations &lt; 30 mL/24 h : seulement lorsqu'il y a des sécrétions.")]),
        ttt("rc_rapdysp", [C("TENS, massage décontracturant, pression glissée profonde, étirements des pectoraux", true), C("Massage du diaphragme en DD (piliers, pourtour du xiphoïde)", true), C("Élastiques, squats, fentes, steps ; gainage", true), C("Voldyne, pause télé-inspiratoire, lèvres pincées, relaxation", true), C("Tapis incliné, vélo, rameur, interval training", true)]),
        lec(`<p>Conclusion : BPCO de stade inconnu (pas d'accès à la spirométrie), dyspnée importante constante ; posture enroulée → hypomobilité thoracique ; endurance conservée ; facteurs psychosociaux importants (dépression, kinésiophobie, fibromyalgie). Points de méthode : « attention à la fiabilité du saturomètre » (comparer au pouls) ; Sadoul en chronique et échelle numérique en aigu. Le calcul de Brinkman du rapport (9 PA sur 18 ans alors que l'anamnèse dit 35 ans) est incohérent : voir REMARQUES.</p>`)
      ] },
    // ---------------------------------------------------------------- c9
    { id: "rc_c9", origine: "cours", src: ["rc_collier"], patient: "rc_p9", titre: "M. E., 76 ans : BPCO décompensée par la grippe, emphysème sévère, intubé en USI (rapport de stage)",
      fiche: "Homme de 76 ans admis en USI le 31/01 pour insuffisance respiratoire avec acidose respiratoire sévère (PaCO2 119, pH 7,11), NSTEMI, emphysème, décompensation de BPCO sur grippe. Bilan du 13/02.",
      etapes: [
        anam([A("BMI, nutrition ?", "21 kg/m² (61,5 kg, 1,71 m) ; à risque de dénutrition.", 1), A("Histoire ?", "Retrouvé en détresse par sa fille ; SpO2 50 %, cyanose ; grippe ; intubé ; stent coronaire le 05/02 ; sédations arrêtées le 09/02 après un sevrage difficile.", 1), A("Examens ?", "Radio : remaniements emphysémateux des lobes supérieurs ; scanner : emphysème sévère apical, bande d'atélectasie du lobe supérieur droit.", 1), A("Antécédents ?", "IRC, emphysème non suivi, ulcère, stent en 2004, hyperlipidémie ; ne se soigne pas.", 1), A("Tabac ?", "Actif, « fume comme un pompier », quantité inconnue.", 1), A("État antérieur, logement ?", "Vit seul, autonome, conduit ; maison à étage, chambre et salle de bain en haut.", 1)]),
        bilA([B("Constat d'attitude", "Lit à 30°, coussin au bout du lit, thorax en tonneau, intubé en VC, sonde nasogastrique, cathéter radial, voie centrale jugulaire.", true), B("Paramètres vitaux", "FR 25, FC 74, SpO2 95 % (cible 88-92 %), T° 36,6 °C, TA 155/51, TAM 86.", true), B("Glasgow", "Yeux 3, moteur 6, verbal non évaluable (intubé).", true), B("Ventilateur (MACROVIE)", "Vt 350, FR 25, air trapping sur la courbe de débit, compliance 23,4 mL/cmH2O, FiO2 40 %, VM 8,75 L/min (hyperventilation), I/E 1/2, PEEP 5, AI 15.", true), B("Gazométrie", "pH 7,30, PaCO2 74, PaO2 78, HCO3- 36,4, BE 7,2, SaO2 96,4 %, PaO2/FiO2 195 : acidose respiratoire non compensée.", true), B("Auscultation, encombrement, toux", "Crépitements aux bronches souches (droite &gt; gauche), sécrétions abondantes fluides, incapable de tousser.", true), B("Radio ABCDEF", "Hauteur 27 cm, côtes horizontales, cœur en goutte, coupoles aplaties.", true), B("Cutané, musculaire, articulaire", "Œdème des deux MS (godet +), hématomes, amyotrophie (vaste interne, crête tibiale, temporaux), rougeurs aux talons ; équin réductible ; quadriceps 1/5, mains 2/5.", true)]),
        obj("rc_collier", [C("Maintenir les paramètres dans les normes et améliorer la conscience", true), C("Prévenir les complications d'alitement et l'amyotrophie", true), C("Améliorer la gazométrie, diminuer l'air trapping et l'encombrement", true), C("Réduire l'équin et l'œdème des MS", true), C("Moyen terme : sevrage du ventilateur et de l'O2", true), C("Long terme : fauteuil, transferts, marche, vélo, escaliers", true)]),
        ttt("rc_collier", [C("Aspirations, aérosols bronchodilatateurs", true), C("Diminuer le Ti (I/E 1/2 → 1/3), calmer pour diminuer la FR", true), C("Mobilisations, Motomed, écrase-coussin, changements de position", true), C("Sevrage : VS-PEP, nez artificiel 15-30 min, CPAP de Boussignac 30 min", true), C("Optiflow puis lunettes jusqu'au sevrage de l'O2", true), C("Augmenter la PEEP à 15 pour éliminer le CO2", false, "Pas dans le rapport ; une PEEP haute aggrave l'hyperinflation et le retour veineux.")]),
        lec(`<p>Objectifs du rapport : Vt cible 6-8 mL/kg PCI (65,8 kg) soit 395-526 mL ; trachéotomie pour diminuer l'espace mort ; frein mécanique sur le ventilateur (effet lèvres pincées) ; éducation du patient et de sa famille. Le rapport écrit « position des MS en déclive » pour un œdème : on surélève (proclive) pour drainer. Le Glasgow « 9/15 sans la verbale » est trompeur (9/10). Voir REMARQUES.</p>`)
      ] },
    // ---------------------------------------------------------------- c10
    { id: "rc_c10", origine: "cours", src: ["rc_premiers"], patient: "rc_p10", titre: "BPCO GOLD 3 en coma hypercapnique, intubée (cas 4 du 09/11/2023)",
      fiche: "Dame retrouvée au sol chez elle, inconsciente, Glasgow 3/15, détresse respiratoire aiguë ; intubée par le SAMU ; coma hypercapnique sur poussée de BPCO.",
      etapes: [
        anam([A("Exacerbations, hospitalisations ?", "3 épisodes en 2021 ; 2020 : pneumonie sur Covid sous corticoïdes, diagnostic de GOLD 3.", 1), A("Tabac ?", "1 paquet/j pendant 40 ans = 40 PA ; arrêt en 2020.", 1), A("Examens ?", "Radio : cœur en goutte, poumon allongé ; Tiffeneau 30 % (norme 75 %), VEMS 40 % (norme 80 %), résistances +204 % ; scanner : emphysème bilatéral ; angioscanner cérébral normal.", 1), A("Médication ?", "Symbicort 2 inhalations matin et soir, Ventoline, Spiriva, hypnotique, antidépresseur, Xanax.", 1), A("Autonomie, activités ?", "Autonome, conduisait ; marche 2 km en 40 min 3 fois par semaine.", 1), A("Logement ?", "Appartement au 4e sans ascenseur, dyspnéique dès le 1er étage.", 1), A("Moral ?", "Très anxieuse depuis le diagnostic.", 2), A("BMI, hydratation ?", "56 kg pour 1,65 m = 20,6 kg/m² ; 1,5 L/j ; pas d'alcool.", 2), A("Profession ?", "Manutentionnaire, arrêt en 2022 pour crises d'angoisse.", 3)]),
        bilA([B("Constat d'attitude", "Intubée ; dossier à 30° « pour éviter les VAP » (45° dans la littérature actuelle).", true), B("Paramètres vitaux", "FR 15, FC 102, SpO2 92 %, T° 39 °C, TA 140/85.", true), B("Glasgow", "Patiente intubée : réponse verbale non évaluable.", true), B("Bilan respiratoire et ventilateur", "Pression plateau, auscultation, encombrement.", true), B("Cutané, musculaire, douleur", "À faire.", true)]),
        obj("rc_premiers", [C("Ventilation : paramètres, pression plateau &lt; 30 cmH2O, positions, sevrage en aide inspiratoire", true), C("Encombrement : localiser, aspirer, changer de position", true), C("Prévenir les complications d'alitement et entretenir les amplitudes", true), C("Prévenir les risques liés à la ventilation (paramètres, ballonnet)", true), C("Stimuler l'éveil et la musculation précoce", true), C("Diminuer la température (poches de glace) et l'anxiété", true)]),
        lec(`<p>Ordre des objectifs du cours (du plus au moins prioritaire) : ventilation → encombrement → complications d'alitement → amplitudes → risques de la ventilation → éveil et musculation précoce (parler, verticaliser, fauteuil, vélo, ballon) → température → anxiété. Écris toujours la norme à côté d'une valeur d'EFR ou de gazométrie.</p>`)
      ] },
    // ---------------------------------------------------------------- c11
    { id: "rc_c11", origine: "cours", src: ["rc_premiers"], patient: "rc_p11", titre: "BPCO stade 4 O2-dépendante, obésité morbide, en réa (cas 1, cours 2023-24)",
      fiche: "Femme née en 1953 admise en pneumologie pour exacerbation de BPCO puis descendue en réanimation. BPCO stade 4 O2-dépendante.",
      etapes: [
        anam([A("Antécédents ?", "Diabète insulinodépendant, obésité morbide, HTA ; 2 passages en réa (2020, 2023).", 1), A("BMI ?", "Noté 58 (1,55 m, 145 kg ; le calcul donne 60,4).", 1), A("Infection ?", "Pneumocoque stabilisé.", 1), A("Vie à domicile ?", "Retraitée, vit avec son mari, lit en bas, infirmière le soir, repas du CPAS ; transferts lit-fauteuil-chaise percée.", 1), A("Hydratation ?", "De l'eau.", 3)]),
        bilA([B("Constat d'attitude", "Cathéter artériel radial, voie centrale.", true), B("Bilan respiratoire", "Auscultation, signes de lutte, expectorations (couleur, volume, consistance).", true), B("Bilan musculaire", "Quadriceps et triceps : « les plus importants ».", true)]),
        lec(`<p>Kiné 2 fois par jour en réa. Muscles à tester en priorité : quadriceps et triceps. Le BMI du cours est mal calculé (voir REMARQUES).</p>`)
      ] },
    // ---------------------------------------------------------------- c12
    { id: "rc_c12", origine: "cours", src: ["rc_premiers"], patient: "rc_p12", titre: "Femme de 77 ans O2-dépendante, obèse, avec pneumothorax (cas 2, cours 2023-24)",
      fiche: "Femme de 77 ans, BMI 54, non-fumeuse, O2-dépendante à domicile (évoque un stade 4), admise pour détresse respiratoire, en USI sans intubation.",
      etapes: [
        bilA([B("Constat et paramètres vitaux", "FR 23.", true), B("Radio et échographie", "Pneumothorax et « tous petits poumons » ; regarder les sinus costo-diaphragmatiques ; écho : « le parenchyme baigne dans l'eau », sinusoïde = épanchement.", true), B("Gazométrie", "pH 7,41, PaCO2 75, PaO2 53 : hypercapnie compensée, hypoxémie.", true), B("Bilan respiratoire", "Toux sèche sans encombrement.", true), B("Cutané-trophique", "Taches et aspect luisant (corticoïdes), œdème, hippocratisme digital, amyotrophie.", true), B("Musculaire et douleur", "Quadriceps, triceps ; fesses 2-3/10.", true)]),
        obj("rc_premiers", [C("1. Stabiliser le plan respiratoire (désencombrement, ventilation)", true), C("2. Sevrer l'O2 ou revenir aux doses du domicile", true), C("3. Prévenir les complications (escarres)", true), C("4. Lutter contre le déconditionnement", true)]),
        lec(`<p>Objectifs du cours dans cet ordre. Hippocratisme digital : « fréquent chez les insuffisants respiratoires ou cardiaques ». La non-fumeuse O2-dépendante obèse rappelle que l'insuffisance respiratoire n'est pas toujours tabagique (obésité, restrictif).</p>`)
      ] },
    // ---------------------------------------------------------------- c13
    { id: "rc_c13", origine: "cours", src: ["rc_cr241121"], patient: "rc_p13", titre: "BPCO stade 4, 58 ans, réa après arrêt cardiaque sur fausse déglutition (pratique simulée 21/11/2024)",
      fiche: "Exacerbation de BPCO sur grippe, arrêt cardiaque sur fausse déglutition, insuffisance cardiaque. Intubé en VC : Vt 380, FiO2 80 %, Ti 1,2, FR 20, PEEP 8. Noradrénaline, Augmentin. Atélectasie du poumon gauche. Gazométrie : pH 7,30, PaO2 58, PaCO2 80, SaO2 86 %, HCO3- 33.",
      etapes: [
        bilA([B("Paramètres vitaux", "FC 120 ; SpO2 86 % sous FiO2 80 % : fortement hypoxémique ; TA 12/8 sous noradrénaline ; température.", true), B("Glasgow", "3-4/15.", true), B("Auscultation", "Ventile beaucoup moins à gauche : confirme l'atélectasie.", true), B("Ventilateur", "Pression plateau 32 cmH2O (&gt; 30).", true), B("Bilan articulaire détaillé du pouce", "On mobilise globalement, sans s'attarder.", false)]),
        ttt("rc_cr241121", [C("Diminuer la PEEP, puis le Vt si besoin, et augmenter la FR en vérifiant Ti/Te 1/2", true), C("Décubitus latéral droit pour mieux ventiler le poumon gauche", true), C("Mobiliser avant d'aspirer ; aspirer sans dépasser la carène, en remontant", true), C("Si rien ne change : penser à une intubation sélective (radio) ou un bouchon, prévenir le médecin", true), C("AFE vigoureuses sur le thorax de l'intubé", false, "« Pas ouf » : surpression qui interfère avec le respirateur.")]),
        lec(`<p>Chez l'intubé on parle d'amélioration de la <b>ventilation</b>, pas d'« aération ». Quadriceps et triceps brachial = les 2 muscles à cibler. Le cours décrit aussi le passage en <b>décubitus ventral</b> à 5 personnes (le kiné gère l'épaule) et le sevrage (T-tube). « Souvent en MSP finale : décompensation cardiaque, TVP, oxygénothérapie et FiO2, cœur pulmonaire chronique » ; 15 minutes pour l'anamnèse, le bilan, les objectifs et le traitement.</p>`)
      ] },
    // ---------------------------------------------------------------- c14
    { id: "rc_c14", origine: "cours", src: ["rc_cr241121"], patient: "rc_p14", titre: "Valvuloplastie mitrale à J2 chez un BPCO stade 2 encombré (pratique simulée 21/11/2024)",
      fiche: "Homme de 60 ans, retraité, opéré d'une valvulopathie mitrale (sternotomie), J2, encombré ; le médecin demande de désencombrer. ATCD : BPCO stade 2.",
      etapes: [
        anam([A("Tabac ?", "Ancien fumeur, 1 paquet/j pendant 30 ans, arrêt depuis 10 ans.", 1), A("Médication ?", "O2 2 L/min aux lunettes, aérosols bronchodilatateurs, antalgique en perfusion.", 1), A("Kiné antérieure ?", "Après des exacerbations de bronchite.", 2), A("Logement ?", "Maison avec escalier, dort à l'étage, vit avec son épouse.", 1), A("Autonomie, activités ?", "Tour du pâté de maisons avec son chien ; jardinage, bricolage.", 2), A("Objectif ?", "Rentrer au plus vite voir son chien.", 1)]),
        bilA([B("Constat d'attitude", "Matériel sur et autour du patient.", true), B("Paramètres vitaux et Glasgow", "Normaux sauf FR un peu élevée (dyspnéique).", true), B("Bilan respiratoire", "Auscultation, toux (&gt; 30 mL ?), dyspnée (EVA, Borg), ventilation à bas volume, spirométrie incitative (valeur pré-op).", true), B("Douleur et cutané", "Pansement, signes inflammatoires, œdème des MI.", true), B("Psychologique", "Anxiété (chirurgie cardiaque).", true), B("Bilan articulaire et musculaire", "Pas pertinents à J2 chez un patient en forme avant.", false)]),
        ttt("rc_cr241121", [C("ELTGOL, DA, ACBT ; AFE lentes (pas rapides, douloureuses)", true), C("Protéger la cicatrice pendant la toux (main sur la cicatrice)", true), C("Spiromètre incitatif contre l'hypoventilation et les atélectasies", true), C("Travailler les deux MS en même temps ; marche", true), C("Coucher latéral prolongé", false, "Déconseillé avec une cicatrice sternale.")]),
        lec(`<p>S'appuyer sur les antalgiques (à J2, bas volumes à cause de la douleur). Travail en infradouloureux. La chirurgie thoracique est traitée dans la fiche « Cancer du poumon et chirurgie thoracique » ; la kiné post-opératoire en général a sa propre fiche.</p>`)
      ] },
    // ---------------------------------------------------------------- c15
    { id: "rc_c15", origine: "cours", src: ["rc_cr241205"], patient: "rc_p15", titre: "Exacerbation de BPCO stade 4 : réglage en VC, puis variante avec HTAP (CR 05/12/2024)",
      fiche: "Gazométrie : pH 7,26, PaCO2 78, PaO2 54, SaO2 80 %, HCO3- 32. FC 120, TA 72/34, SpO2 93 %, T° 38 °C, Glasgow 8/15. Règle le ventilateur en VC.",
      etapes: [
        ttt("rc_cr241205", [C("Vt 4-6 mL/kg PCI (hypoventiler)", true), C("Pas de PEEP", true), C("FiO2 100 % : ici suroxygéner est utile", true), C("FR 12-18", true), C("Vt 6-8 mL/kg et PEEP 5", false, "Proposition des élèves : choc de reventilation, arrêt cardiaque, « le patient meurt de nos réglages ».")], "Cas 1 : réglages"),
        ttt("rc_cr241205", [C("Ne pas majorer la PEEP", true, "L'alvéole gonflée comprime encore le capillaire et abîme le cœur droit."), C("Majorer la FiO2", true), C("Mettre le patient sur le ventre pour améliorer le rapport V/Q", true), C("Augmenter la PEEP à 12", false)], "Cas 2 : même patient, FE 25 %, HTAP, FiO2 80 %, PEEP 5"),
        lec(`<p>Le patient est tachycarde parce qu'il est hypotendu ; la ventilation minute a un impact hémodynamique. « Travailler comme un SDRA. » But : éviter au maximum la pression positive intrapulmonaire (Vt et PEEP sont les paramètres les plus importants). Modifier I/E en cas d'air trapping (le débit ne revient pas à 0 en fin d'expiration). Le CR écrit aussi Ti/Te 1/3 dans la correction.</p>`)
      ] },
    // ---------------------------------------------------------------- c16
    { id: "rc_c16", origine: "cours", src: ["rc_cr250424"], patient: "rc_p16", titre: "« On t'appelle pour faire cracher un BPCO stade 3 » aux urgences (CR 24/04/2025)",
      fiche: "Patient semi-assis, cathéter artériel, lunettes 2 L/min, FC 130, TA 10/6, SpO2 88 %. ATCD BPCO stade 3 (O2 seulement depuis l'hôpital). On t'appelle pour le faire cracher.",
      etapes: [
        bilA([B("Paramètres vitaux et O2", "FC 130, TA 100/60, SpO2 88 % sous 2 L/min : dans la cible BPCO ; FR 25.", true), B("Gazométrie", "pH 7,40, PaCO2 70, PaO2 60, HCO3- 39 : « normale » pour un BPCO stade 3 compensé chroniquement.", true), B("Auscultation", "Encombrement de la bronche souche gauche.", true), B("Toux et expectorations", "Toux grasse, &gt; 30 mL/24 h : indication de KR.", true), B("Glasgow", "15/15.", true), B("Dyspnée", "En urgence, juste une EVA 0-10 et son évolution : 6/10.", true), B("Cutané-trophique", "Cyanose ?, marbrures (choc) ?, TVP ?, peau fragile (corticodépendant).", true), B("Mécanique ventilatoire", "Tirage des SCOM et des scalènes, désynchronisation thoraco-abdominale.", true), B("St George complet", "Trop long en urgence.", false)]),
        ttt("rc_cr250424", [C("Bronchodilatateurs (surveiller la FC)", true), C("Sérum physiologique pour fluidifier", true), C("AFE pour conscientiser la phase expiratoire", true), C("Décubitus latéral gauche et ELTGOL (poumon encombré en infralatéral)", true), C("Si DL gauche mal toléré : revenir assis, sans tester tout de suite l'autre côté", true), C("Si désaturation légère (88 → 85 %) : rester en DL et augmenter l'O2 pour revenir à 88 % ; masque chirurgical ou DTM si besoin", true), C("Viser 96 % pour être tranquille", false, "Risque de carbonarcose (Euler, Haldane).")]),
        lec(`<p>Récapitulatif du CR : détresse respiratoire, EVA 6/10, FR 25, SCOM, encombrement de la bronche souche gauche. « Un stade 4 serait oxygénodépendant : ici O2 seulement depuis l'hôpital. » On vise une SpO2, on ne parle pas de débit au patient. Cyanose = hypoxémie (rôle du kiné) ; pâleur = anémie (pas le rôle du kiné).</p>`)
      ] },
    // ---------------------------------------------------------------- c17
    { id: "rc_c17", origine: "cours", src: ["rc_lise2103"], patient: "rc_p17", titre: "BPCO stade 3, pneumonie lobaire, choc anaphylactique et extubation (pratique simulée 21/03)",
      fiche: "Patiente BPCO 3, arrivée hier aux urgences pour dyspnée ; radio : pneumonie franche lobaire droite. Après l'Augmentin IV, elle désature à 50 % avec un bruit aigu inspiratoire : intubation en urgence. Le lendemain, le médecin veut extuber.",
      etapes: [
        bilA([B("Glasgow", "Intubée : pas de réponse verbale.", true), B("Auscultation lobe par lobe", "Vérifier l'encombrement et la ventilation.", true), B("FiO2", "30 % (à 60 % on ne peut pas extuber).", true), B("Mode ventilatoire", "Pas en ventilation contrôlée ; passer en aide inspiratoire si le patient déclenche des cycles.", true), B("Toux", "Efficace.", true), B("Test de fuite", "Dégonfler le ballonnet, boucher le tube et écouter si elle respire autour (perméabilité après l'œdème de Quincke).", true)]),
        ttt("rc_lise2103", [C("PEEP 8 et AI 5 donnent un Vt de 280 mL : majorer l'aide", true), C("Essayer 0 de PEEP avant d'extuber (une PEEP peut cacher un OAP)", true), C("Prévoir l'O2 à côté, aspirer, dégonfler le ballonnet (seringue ≥ 10 mL), aspirer et retirer", true), C("Extuber à FiO2 60 % en ventilation contrôlée", false)], "Extubation"),
        lec(`<p>« Les BPCO ont un risque d'hypoventiler si on les oxygène de trop. S'il est à 98 % intubé ça va, mais en ventilation spontanée pas bon. » Après l'aspiration, la patiente désature (atélectasies). Pas de réintubation dans les 48 h = extubation réussie. Le tube posé sur un œdème de Quincke est plus étroit : résistances augmentées.</p>`)
      ] },
    // ---------------------------------------------------------------- c18
    { id: "rc_c18", origine: "cours", src: ["rc_lise2103"], patient: "rc_p18", titre: "BPCO GOLD 3 en choc avec acidose : régler Vt, FR, Ti, FiO2, PEEP (pratique simulée 21/03)",
      fiche: "BPCO GOLD 3. pH 7,18, PaCO2 70, PaO2 58, SaO2 87 %, HCO3- 32, FC 140, TA 70/40, SpO2 82 %, PCI 70 kg. Règle Vt, FR, Ti, FiO2 et PEEP.",
      etapes: [
        ttt("rc_lise2103", [C("D'abord la TA : diminuer le Vt (environ 4 mL/kg PCI), pas de PEEP, NaCl pour remplir", true), C("Quand la TA est bonne : Vt 420-500 mL, FR 20 (VM &gt; 7 L/min), Ti/Te 1/2 (1/3 si air trapping)", true), C("FiO2 100 % (hypoxémie)", true), C("Hyperventiler tout de suite pour corriger le pH", false, "La TA chuterait encore.")], "Réglages"),
        lec(`<p>PIÈGE du cours : s'occuper d'abord de la TA. Hypoventiler et non hyperventiler au départ. Ensuite la PEEP sert au recrutement. Techniques de KR pour la suite : ELTGOL, DA, ACBT si sputum &gt; 30 mL/j.</p>`)
      ] },
    // ---------------------------------------------------------------- c19
    { id: "rc_c19", origine: "cours", src: ["rc_cr250417"], patient: "rc_p19", titre: "Décompensation de BPCO stade IV sur Covid, sous VNI (CR 17/04/2025)",
      fiche: "Patiente admise en pneumologie pour décompensation de BPCO stade IV sur Covid, retrouvée somnolente à terre la nuit, puis en réa. Gazométrie : pH 7,26, PaCO2 72, PaO2 50, SaO2 80 %, BE −4, HCO3- 38.",
      etapes: [
        bilA([B("Est-elle ventilée ? consciente ?", "Oui, VNI ; consciente : l'anamnèse est possible.", true), B("Constat d'attitude", "Au fauteuil sous VNI, voie centrale.", true), B("Glasgow", "15/15.", true), B("Paramètres vitaux", "SpO2 100 % : trop élevée (cible 88-92 %).", true), B("Bilan VNI", "PEEP 5, EPAP 25, Vt 600 mL pour 70 kg PCI, FR machine 26 pour une FR spontanée de 18.", true)]),
        ttt("rc_cr250417", [C("Diminuer la FiO2 vers 88-92 %", true), C("EPAP trop élevée (limite de l'insufflation gastrique) et Vt trop élevé pour le poids", true), C("Régler la FR machine juste en dessous de la FR spontanée (asynchronie)", true), C("Garder 100 % de SpO2 pour la sécurité", false, "Risque de carbonarcose.")], "Analyse de la VNI"),
        lec(`<p>Ventilation minute minimale pour moduler la capnie : 5-7 L/min au repos, dépasser 7 L/min. Notions de Haldane et Bohr. Les réglages de VNI sont détaillés dans la fiche « VNI ».</p>`)
      ] },
    // ---------------------------------------------------------------- c20
    { id: "rc_c20", origine: "cours", src: ["rc_cr250220", "rc_msprespi"], patient: "rc_p20", titre: "BPCO qui désature à la marche, puis BPCO « glissé dans son lit » (mises en situation 20/02/2025)",
      fiche: "1) Patient BPCO en pneumologie, lunettes 6 L/min, SpO2 88 % ; tu le fais marcher. 2) Aux urgences, BPCO sous 6 L/min, SpO2 85 %, glissé dans son lit.",
      etapes: [
        ttt("rc_cr250220", [C("Anticiper : augmenter le débit avant de partir, prévoir pauses et chaises", true), C("Masque chirurgical ou DTM par-dessus les lunettes", true), C("SpO2 70 % avec dyspnée : arrêt sur une chaise, augmenter fortement l'O2", true), C("SpO2 80 % malgré tout : appeler à l'aide pour un masque à réservoir sur une 2e bouteille", true), C("Continuer la marche à 70 % pour l'endurance", false)], "Situation 1 : désaturation à la marche"),
        ttt("rc_cr250220", [C("Le réinstaller (SpO2 86 %), ausculter, toux contrôlée", true), C("Toux efficace qui ne ramène rien, TA 150/85 : penser à un OAP (écho) → CPAP", true), C("Hypoventilation de la base droite : DL gauche ou droit se justifient", true), C("Désencombrer à tout prix par ELTGOL", false, "C'est un OAP, pas un encombrement bronchique.")], "Situation 2 : BPCO aux urgences"),
        lec(`<p>Le patient qui désature à la marche ne doit pas faire peur : on corrige la saturation avec l'O2 (« ne pas avoir peur de l'O2 », CR 19/11/2026), puis on redescend. Un BPCO encombré qui ne crache rien malgré une toux efficace, hypertendu et orthopnéique : penser à l'OAP.</p>`)
      ] },
    // ---------------------------------------------------------------- c21
    { id: "rc_c21", origine: "cours", src: ["rc_ficheR"], patient: "rc_p21", titre: "Exercice « BPCO IV » : gazométrie et réglage en deux étapes (FICHE RESPI)",
      fiche: "BPCO IV : pH 7,20, PaCO2 76, HCO3- 35, BE 2, FC 150, TA 70/50. Que faire ?",
      etapes: [
        ttt("rc_ficheR", [C("Étape 1 (TA basse) : Vt 4 mL/kg, PEP 0", true), C("Étape 2 (TA corrigée) : corriger l'acidose (ventilation minute)", true), C("Étape 1 : PEP 12 pour recruter", false)], "Conduite"),
        lec(`<p>Acidose respiratoire avec bicarbonates élevés (BPCO). Même logique que les CR 2024-2026 : d'abord l'hémodynamique. Remarque : avec pH 7,20, PaCO2 76 et HCO3- 35, l'équation d'Henderson-Hasselbalch donnerait environ 7,29 ; les valeurs de l'exercice sont approximatives.</p>`)
      ] },
    // ---------------------------------------------------------------- c22
    { id: "rc_c22", origine: "cours", src: ["rc_fincours"], patient: "rc_p22", titre: "M. D., 68 ans, BPCO « modérée » depuis 10 ans (mini-cas de fin de cours)",
      fiche: "M. D., 68 ans, BPCO depuis 10 ans, ancien fumeur 40 PA ; toux chronique avec expectorations importantes ; dyspnée d'effort, peine à monter les escaliers ; thorax en tonneau, expiration prolongée, bruits respiratoires diminués ; VEMS/CVF = 60 %.",
      etapes: [
        obj("rc_fbpco", [C("Désencombrer (expectorations importantes)", true), C("Diminuer la dyspnée d'effort (lèvres pincées, revalidation)", true), C("Améliorer la tolérance aux escaliers (endurance des quadriceps)", true), C("Viser la guérison de l'obstruction", false, "L'obstruction de la BPCO est permanente.")]),
        lec(`<p>Le mini-cas ne donne pas de prise en charge. Attention : un Tiffeneau à 60 % confirme l'obstruction, mais c'est le <b>VEMS</b> qui donne le stade (« modérée » = GOLD 2, VEMS 50-80 %) ; le Tiffeneau seul ne permet pas de dire « modérée ». Objectifs proposés à partir de la fiche.</p>`)
      ] }
  ];

  const ficheBpco = {
    id: "rc_bpco", cell: "respi", titre: "BPCO : définition, GOLD, exacerbation, réa, revalidation", court: "BPCO",
    statut: "Contenu tiré des CR 2026-27 (01/10, 15/10, 22/10, 12/11, 19/11), des cours des profs (PATHO RESPI, Duprez, Lamotte, réa), des CR 2023-2025 et des synthèses d'étudiants ; les groupes GOLD ABE/ABCD, le CAT et les points du BODE sont des compléments hors cours ; plusieurs cas de 2026 n'ont pas de traitement noté.",
    resume: [
      "BPCO = <b>obstruction permanente et progressive</b> ; diagnostic par un <b>Tiffeneau &lt; 0,70 après bronchodilatateur</b> ; le <b>VEMS</b> donne le stade GOLD (1 ≥ 80 %, 2 50-80 %, 3 30-50 %, 4 &lt; 30 %).",
      "Tabac dans 85 % des cas ; 1 fumeur sur 5 ; paquets-années = paquets/j × années ; arrêt du tabac = retour à une pente de déclin normale.",
      "Bronchite chronique (clinique : 3 mois/an, 2 ans) ; emphysème (anatomique) ; <b>pink puffer</b> (maigre, lèvres pincées, V/Q élevé) vs <b>blue bloater</b> (surpoids, cyanosé, crache, cœur droit).",
      "Air trapping, hyperinflation dynamique, auto-PEP (↓ retour veineux), signe de Hoover ; la dyspnée n'est pas corrélée au VEMS.",
      "IRC : PaO2 &lt; 60 mmHg sur 2 gazométries à 3 semaines ; polyglobulie (Hb &gt; 18 H / &gt; 16 F) ; cœur pulmonaire (jugulaires, OMI).",
      "<b>Cible SpO2 88-92 %</b> : Euler-Liljestrand et Haldane ; mais <b>« ne pas avoir peur de l'O2 »</b> en désaturation ; toujours donner l'interface et le débit.",
      "Exacerbation : &gt; 48 h ou changement de traitement ; gravité : cyanose, accessoires, mouvement paradoxal, OMI, confusion, instabilité hémodynamique.",
      "Rétention de CO2 : <b>VNI</b>. BPCO intubé hypotendu : <b>petit Vt (4 mL/kg), PEP 0, FiO2 100 %</b>, d'abord la TA, puis le pH (≥ 7,30-7,35), pas une PaCO2 normale.",
      "Bilans : constat (tonneau, lèvres pincées, tirage), vitaux avec O2, respiratoire (&gt; 30 mL/24 h = encombrement), amyotrophie, quadriceps et triceps, lever de chaise, 6MWT ; <b>pas de bilan articulaire</b> sans antécédent.",
      "Dyspnée : lèvres pincées, cocher de fiacre, air froid sur le visage, vibrations, revalidation ; pas de bulling ; ACBT contre-indiquée dans l'emphysème.",
      "Revalidation : la fatigue musculaire est la 1re limite ; aérobie 50-60 % VO2max / Borg 5-6, 20-60 min, 3-5×/sem ; interval 30-60 s à 90-100 % (1/2) ; renforcement 60-80 % 1RM, 8-15 répétitions, 2-3×/sem ; ≥ 20 séances.",
      "Échelles : mMRC 0-4, Sadoul (chronique), Borg (aigu), CAT/St George/VQ11 (qualité de vie), BODE (pronostic)."
    ],
    pro: bpcoPro, qcm: bpcoQ, patients: bpcoPat, cas: bpcoCas
  };

  // =====================================================================
  // FICHE 2 : ASTHME
  // =====================================================================
  const ficheAsthme = {
    id: "rc_asthme", cell: "respi", titre: "Asthme de l'adulte et de l'enfant", court: "Asthme",
    statut: "Contenu tiré du cours PATHO RESPI, de RESPI PEDIA, de la physiologie de M. Crombin, des fiches de techniques de KR, de la ventilation artificielle et des synthèses (BK2, fiche BPCO). Les notes ne contiennent aucun cas clinique d'asthme ni de cours sur l'asthme d'effort : les cas sont inventés à partir des données de cours et les compléments sont signalés.",
    resume: [
      "Asthme = <b>obstruction bronchique variable et réversible</b> avec sifflements, dyspnée et toux qui varient dans le temps ; inflammation chronique.",
      "Asthme allergique : allergène → lymphocytes TH2 → IgE → éosinophiles → <b>spasme du muscle péribronchique, œdème, bouchon muqueux</b> ; l'histamine donne un spasme réversible.",
      "Toux nocturne vers 2-3 h (prodrome), crise le matin ; facteurs : RGO, sinusite, tabac, hormones, stress, SAS, froid, effort, allergènes.",
      "Diagnostic : <b>réversibilité du VEMS &gt; 12 % et &gt; 200 mL</b> après SABA ; variabilité du DEP de 10 % chez l'adulte ; TVO variable indispensable.",
      "Signes de gravité : polypnée, SpO2 &lt; 92 %, bradypnée, rythme irrégulier, lutte intense, <b>impossibilité de parler</b>, cyanose, sueurs, troubles de conscience.",
      "Exacerbation = crise de plusieurs heures ou jours malgré le traitement de crise répété ; état de mal asthmatique en réa : crête élevée, plateau normal ; PEP indiquée ; I/E allongé.",
      "Crise : SABA (tachycardie possible) ; fond : corticoïdes inhalés (mycose buccale : rincer) ; LABA dans l'asthme sévère.",
      "Contrôlé si : ≤ 2 symptômes diurnes/semaine, pas de limitation, pas de réveil nocturne, pas d'exacerbation.",
      "En crise : rassurer, prendre la main ; l'asthmatique respire à haut volume (mauvaise compliance) ; respiration abdominale, lèvres pincées.",
      "Techniques : drainage autogène indiqué (bronchospasme) ; <b>ACBT contre-indiquée</b> ; DEP pour le suivi.",
      "Enfant : EFR dès 5-7 ans ; asthme du nourrisson = au moins 3 épisodes de sifflements ; bronchite asthmatiforme 7-10 jours.",
      "Éducation : traitement de fond, inhalateurs, facteurs déclenchants, plan de crise, réentraînement à l'effort (rassurer pour le sport)."
    ],
    pro: [
      { id: "def", titre: "1. Définition et physiopathologie", src: ["rc_patho", "rc_pedia", "rc_crombin"], html: `
<p><b>Asthme</b> (cours PATHO RESPI) : <b>obstruction bronchique d'intensité variable</b> associée à des symptômes respiratoires caractéristiques (sifflement, dyspnée, toux) dont la fréquence varie dans le temps ; hypersécrétion des petites bronches (sécrétions collantes, crache difficilement) ; symptômes amplifiés par un facteur déclenchant (tabac, stress, froid, effort, allergène). Prévalence en augmentation (pollution, milieux aseptisés).</p>
<p><b>Définition pédiatrique</b> (RESPI PEDIA) : atteinte inflammatoire chronique réversible des bronches avec symptômes paroxystiques de brève durée (quelques heures), sibilants plus souvent nocturnes que diurnes, résolutifs spontanément ou sous traitement. La mise en évidence d'un <b>trouble ventilatoire obstructif (TVO) variable et réversible</b> à un moment ou un autre est indispensable au diagnostic.</p>
<p><b>Physiopathologie de l'asthme allergique</b> (phénotype classique, sujet atopique, IgE et éosinophiles) : l'allergène est reconnu comme antigène et présenté aux <b>lymphocytes TH2</b> (trop performants chez l'allergique) ; ils font sécréter des <b>IgE</b> en excès et activent les <b>éosinophiles</b> → <b>spasme du muscle péribronchique</b> et <b>œdème de la muqueuse</b> (bouchon muqueux). Le bronchospasme est dû à l'<b>histamine</b> (demi-vie courte : spasme réversible).</p>
${W("Le cours PATHO RESPI écrit « le macrophage dégrade l'antigène en anticorps ». C'est faux : la cellule présentatrice dégrade l'antigène en peptides et les anticorps (IgE) sont produits par les plasmocytes (lymphocytes B). Voir REMARQUES.")}
<p><b>Mécanique</b> (cours de M. Crombin) : l'asthme touche les grandes voies et le muscle lisse bronchique ; c'est aussi une pathologie de « captation ». En crise, l'asthmatique <b>ventile à haut volume</b> : ses résistances diminuent mais sa compliance est moins bonne (meilleure à bas volume) ; pour la même variation de pression, il mobilise un plus petit volume ou doit recruter ses muscles accessoires. D'où le conseil : le <b>calmer</b> (prendre la main, rassurer) pour qu'il revienne à des volumes plus bas, où compliance et échanges sont meilleurs. L'air trapping existe aussi : allonger le temps expiratoire (lèvres pincées).</p>
<p><b>Forme classique</b> : asymptomatique hors crise (le traitement stabilise) ; la toux est un prodrome (tousse la nuit, crise le matin). <b>Formes particulières</b> : asthme lié à l'<b>obésité</b> (inflammation systémique : perdre du poids) ; asthme à l'<b>aspirine</b> (syndrome de Widal).</p>
${T([["Facteurs favorisants (PATHO RESPI)", "RGO, sinusite chronique, tabagisme, facteurs hormonaux, trouble psychiatrique, SAS"], ["Facteurs de l'hôte (RESPI PEDIA)", "Développement : sexe, génotype, antécédents familiaux, groupe ethnique ; aggravation : susceptibilité individuelle, RGO, facteurs anté- et périnataux"], ["Facteurs environnementaux (RESPI PEDIA)", "Développement : allergènes, tabagisme, irritants et polluants, facteurs socio-économiques ; aggravation : stress, changements climatiques, allergènes, tabac, polluants, <b>activité sportive</b>"]], ["Type", "Exemples"])}` },
      { id: "clin", titre: "2. Signes cliniques, crise, exacerbation, gravité", src: ["rc_pedia", "rc_patho", "rc_ventart", "rc_vm1911", "rc_scaillet"], html: `
<ul>
<li><b>Symptômes</b> : dyspnée ; <b>toux nocturne</b>, souvent à la même heure (vers <b>2-3 h</b> ou au réveil), parfois avec gêne et sifflements, qui disparaît souvent spontanément en une demi-heure à une heure ; respiration <b>sifflante à l'expiration</b> (à l'ouïe : sifflement = asthme ; stridor = obstruction d'une grosse voie). Expectorations « perlées » possibles (asthme, aspergillose).</li>
<li><b>Crise</b> : épisode aigu de bronchospasme, réversible.</li>
<li><b>Exacerbation</b> (RESPI PEDIA) : crise qui dure plusieurs heures voire plusieurs jours <b>malgré la prise répétée du traitement de crise</b>.</li>
<li><b>État de mal asthmatique</b> (réanimation) : bronchospasme sévère ; sur le ventilateur, <b>pression de crête élevée avec pression plateau normale</b> (résistances) ; la PEP fait partie des indications de la ventilation artificielle (fiche ventilation artificielle) ; allonger le temps expiratoire (I/E 1/3). Pouls paradoxal possible (variations de la PAS sous pression positive).</li>
</ul>
<p><b>Signes de gravité</b> (RESPI PEDIA) :</p>
${T([["Polypnée", "&gt; 60/min (chez l'enfant)"], ["Saturation", "&lt; 92 %"], ["Bradypnée, rythme irrégulier", "Épuisement : signe très grave"], ["Signes de lutte intenses", "Tirage, muscles accessoires"], ["Parole", "Impossibilité de parler"], ["Peau", "Cyanose, pâleur, sueurs"], ["Neurologique", "Troubles de la conscience"]], ["Signe", "Détail"])}
${H("chez l'adulte, une crise grave s'accompagne classiquement d'un DEP &lt; 50 % de la meilleure valeur et d'une FR &gt; 25-30/min ; un thorax « silencieux » (plus de sibilants) est un signe d'alarme.")}
<p><b>Bronchite asthmatique (asthmatiforme)</b> : bronchite aiguë avec symptômes de crise d'asthme ; dure <b>7 à 10 jours</b>, toux irritative qui peut persister ; toux grasse, légère fièvre, expectorations. Étiologie : infection virale (hiver), bactérienne (pollution, tabac), RGO sévère non traité, insuffisance respiratoire ou cardiaque, asthme non diagnostiqué, bronchite chronique prolongée.</p>
<p><b>Asthme du nourrisson</b> : depuis la naissance, au moins <b>3 épisodes</b> d'essoufflement ou de toux avec sifflements ; à partir de 3 épisodes de bronchiolite ou de sifflements dans la première année = facteur de risque important (voir la fiche « Bronchiolite »).</p>` },
      { id: "diag", titre: "3. Diagnostic, EFR, DEP, contrôle", src: ["rc_patho", "rc_bk2", "rc_pedia", "rc_fbpco"], html: `
<ul>
<li><b>Anamnèse</b> : caractère paroxystique, récidivant, génétique (antécédents familiaux d'asthme et d'allergie), facteurs déclenchants, aggravants et favorisants.</li>
<li><b>Test cutané allergique</b> (IgE).</li>
<li><b>Réversibilité</b> : VEMS amélioré de <b>plus de 12 % et plus de 200 mL</b> après bêta-2 mimétique de courte durée.</li>
<li><b>DEP</b> : une <b>variabilité de 10 %</b> confirme le diagnostic chez l'adulte (cours PATHO RESPI). Le DEP sert au diagnostic et au <b>suivi</b> de l'asthme (pas de la BPCO).</li>
<li><b>Radio</b> : distension thoracique, foyer infectieux associé.</li>
<li><b>EFR chez l'enfant</b> : dès <b>5-7 ans</b>, l'enfant fait souvent les manœuvres forcées comme l'adulte ; elles servent à apprécier la sévérité, contrôler l'efficacité du traitement et objectiver la crise. Sévérité : score PRAM, degré de sévérité de l'ANDEM (non détaillés dans les notes).</li>
</ul>
<p><b>Mesure du DEP</b> (BK2, fiche BPCO) : en L/min ; assis bien droit ou debout ; expirer à fond et vite (sur environ 1 s) ; répéter <b>3 fois</b> et retenir la <b>plus élevée</b> ; toujours le <b>même débitmètre</b> ; valeurs prédites selon âge, taille, sexe, origine ethnique ; DEP moyen de l'homme ± 600 L/min. Le DEP reflète les grosses bronches et les muscles expiratoires.</p>
<p><b>Critères de contrôle</b> (cours PATHO RESPI) : au maximum <b>2 symptômes diurnes par semaine</b> (donc 2 puffs), pas de limitation dans les AVJ, pas de réveil nocturne, pas d'exacerbation. Asthme <b>non contrôlé si 3 critères</b> sont mauvais.</p>` },
      { id: "med", titre: "4. Traitement médical et aérosols", src: ["rc_patho", "rc_medic", "rc_med", "rc_scaillet", "rc_bk2"], html: `
${T([["Crise", "SABA (bêta-2 mimétique de courte durée, salbutamol) : se fixe sur le récepteur adrénergique et relâche le muscle péribronchique", "Tachycardie possible, tremblements"], ["Fond", "Corticoïdes inhalés (topiques)", "Mycose buccale et autres effets de la cortisone : se rincer la bouche"], ["Asthme sévère", "LABA (bêta-2 de longue durée) associé", "Toujours avec le corticoïde"]], ["Moment", "Médicament", "À retenir"])}
<p><b>Aérosolthérapie</b> : voie la plus rapide (le produit arrive directement sur le site d'action) : bronchodilatation rapide en crise. <b>MDI</b> (aérosol doseur, « puff ») avec <b>chambre d'inhalation</b> (tout le produit part à l'inspiration, meilleur dépôt) ; <b>poudre sèche</b> (l'énergie vient de l'inspiration du patient) ; nébuliseur pneumatique ou ultrasonique. Le kiné doit savoir administrer un aérosol efficacement ; de préférence <b>avant</b> la séance (bronchodilatateur). Le détail des dispositifs est dans la fiche « Médicaments et aérosols ».</p>
<p><b>VNI</b> : l'asthme fait partie des indications citées en cours (la pression mécanique dilate les bronches).</p>` },
      { id: "anam", titre: "5. Anamnèse et bilans de l'asthmatique", src: ["rc_pedia", "rc_patho", "rc_synthq", "rc_notesmuco"], html: `
<p><b>Anamnèse</b> : âge de début, fréquence des crises, horaire (nuit, matin), facteurs déclenchants (allergènes, animaux, tabac, froid, effort, stress), antécédents familiaux d'asthme et d'allergie, eczéma, RGO, sinusite ; traitement de crise et de fond (lequel, combien de puffs par semaine ? technique d'inhalation ?), hospitalisations et passages en réa, sport et limitation, sommeil (réveils nocturnes), tabagisme actif ou passif, logement (humidité, animaux), objectifs.</p>
<ol>
<li><b>Constat</b> : position (assis penché en avant ?), capacité à parler, tirage, cyanose, sueurs.</li>
<li><b>Paramètres vitaux</b> : FR, FC (tachycardie aussi due au SABA), SpO2 (seuil de gravité 92 %), TA.</li>
<li><b>Conscience</b>.</li>
<li><b>Respiratoire</b> : auscultation (sibilants expiratoires ; silence = gravité), DEP (à comparer à la meilleure valeur), dyspnée (Borg ou échelle numérique en crise), pattern (haut volume, accessoires, rapport Ti/Te), toux et expectorations.</li>
<li>Selon le contexte : mobilité thoracique et des épaules, tolérance à l'effort (réentraînement), qualité de vie.</li>
</ol>` },
      { id: "kine", titre: "6. Objectifs et traitement kiné", src: ["rc_pedia", "rc_crombin", "rc_techkr", "rc_lise2103", "rc_scaillet"], html: `
${T([["Court terme (crise)", "Rassurer, calmer (prendre la main) ; s'assurer de la prise du SABA ; respiration abdominale lente, expiration allongée (lèvres pincées) ; position assise penchée en avant ; O2 si SpO2 &lt; 92 % ; alerter si signes de gravité"], ["Moyen terme", "Éducation thérapeutique : comprendre la maladie, traitement de fond, technique d'inhalation (chambre), plan de crise, facteurs déclenchants ; <b>apprendre la gestion de la crise par la respiration abdominale</b> (le stress aggrave les symptômes) ; désencombrement si sécrétions (drainage autogène)"], ["Long terme", "Contrôle de l'asthme ; <b>réentraînement à l'effort</b> (rassurer pour la pratique sportive) ; suivi par DEP et EFR"]], ["Terme", "Objectifs et moyens"])}
<p><b>Choix des techniques de désencombrement</b> (fiches de KR) :</p>
<ul>
<li><b>Drainage autogène</b> : indiqué dans le <b>bronchospasme</b> et la mucoviscidose (expirations lentes, sans compression des bronches) ; contre-indiqué si dyspnée importante ou manque de coopération ; vers 5 ans si coopération.</li>
<li><b>ACBT</b> : <b>contre-indiquée dans l'asthme</b> (l'expiration forcée peut déclencher ou aggraver le bronchospasme ; les fiches citent aussi l'emphysème, le manque de coopération et la myasthénie).</li>
<li>Le détail des techniques est dans la fiche « Techniques de désencombrement ».</li>
</ul>
${H("asthme d'effort (non traité dans tes cours) : bronchospasme qui survient pendant ou surtout dans les minutes après un effort, favorisé par l'air froid et sec ; prévention par un échauffement progressif, un SABA 10-15 min avant l'effort si prescrit, l'inspiration nasale par temps froid ; il ne contre-indique pas le sport (les cours disent de rassurer pour la pratique sportive).")}` },
      { id: "pieges", titre: "7. Pièges et red flags", src: ["rc_pedia", "rc_patho", "rc_techkr", "rc_vm1911"], html: `
<ul>
<li>Ne pas confondre asthme (réversible, grandes voies, DEP utile) et BPCO (permanente, petites voies, DEP inutile).</li>
<li>Pas d'ACBT chez l'asthmatique ; préférer des expirations lentes.</li>
<li>Un enfant qui ne parle plus, se fatigue, ralentit sa FR ou devient somnolent n'« s'améliore » pas : c'est l'épuisement.</li>
<li>Une SpO2 &lt; 92 % est un signe de gravité ; donner l'O2 et prévenir le médecin.</li>
<li>Un SABA fait monter la FC : ne pas l'interpréter seul comme une aggravation.</li>
<li>En ventilation invasive : crête élevée et plateau normal = bronchospasme (ou sonde mordue, coudée, sécrétions).</li>
<li>Le stress aggrave la crise : calmer fait partie du traitement.</li>
</ul>` }
    ],
    qcm: [
      q("a1", "def", "L'asthme se définit par une obstruction bronchique :", ["d'intensité variable, réversible"], ["permanente et progressive", "uniquement inspiratoire", "toujours due au tabac"], "rc_patho"),
      q("a2", "def", "Quel élément est indispensable au diagnostic d'asthme chez l'enfant (RESPI PEDIA) ?", ["La mise en évidence d'un TVO variable et réversible à un moment donné"], ["Un test de la sueur positif", "Une radio normale", "Une SpO2 &lt; 85 %"], "rc_pedia"),
      q("a3", "def", "Dans l'asthme allergique, quelles cellules sont trop performantes ?", ["Les lymphocytes TH2"], ["Les globules rouges", "Les pneumocytes de type I", "Les plaquettes"], "rc_patho"),
      q("a4", "def", "Quelle immunoglobuline est sécrétée en excès dans l'asthme allergique ?", ["IgE"], ["IgA", "IgM", "IgD"], "rc_patho"),
      q("a5", "def", "Quelles conséquences bronchiques de la réaction allergique ? (plusieurs réponses)", ["Spasme du muscle péribronchique", "Œdème de la muqueuse", "Bouchon muqueux"], ["Destruction des alvéoles", "Fibrose pleurale"], "rc_patho"),
      q("a6", "def", "Quel médiateur est responsable du bronchospasme réversible selon le cours ?", ["L'histamine"], ["L'insuline", "L'EPO", "L'élastase"], "rc_patho"),
      q("a7", "def", "Que produit réellement les anticorps ?", ["Les plasmocytes (lymphocytes B)"], ["Le macrophage en dégradant l'antigène", "Le pneumocyte", "Le globule rouge"], "rc_patho", "Le cours écrit « le macrophage dégrade l'antigène en anticorps » : c'est une erreur."),
      q("a8", "def", "Quels facteurs favorisants de l'asthme cite le cours PATHO RESPI ? (plusieurs réponses)", ["RGO", "Sinusite chronique", "Tabagisme", "Syndrome d'apnées du sommeil"], ["Vaccination contre la grippe"], "rc_patho"),
      q("a9", "def", "Le syndrome de Widal correspond à :", ["un asthme à l'aspirine"], ["un asthme lié à l'obésité", "une mucoviscidose", "un pneumothorax"], "rc_patho"),
      q("a10", "def", "Que conseiller dans l'asthme lié à l'obésité ?", ["Perdre du poids (inflammation systémique)"], ["Arrêter tout sport", "Prendre de l'aspirine", "Dormir à plat"], "rc_patho"),
      q("a11", "def", "En crise, à quel volume l'asthmatique ventile-t-il ?", ["À haut volume, là où la compliance est moins bonne"], ["À bas volume, là où la compliance est meilleure", "Au VR", "À volume nul"], "rc_crombin"),
      q("a12", "def", "Pourquoi calmer l'asthmatique en crise (prendre la main) ?", ["Pour qu'il revienne à des volumes plus bas où compliance et échanges sont meilleurs"], ["Pour qu'il s'endorme", "Pour faire baisser sa SpO2", "Ce n'est pas utile"], "rc_crombin"),
      q("a13", "def", "Quels facteurs environnementaux aggravent l'asthme de l'enfant ? (plusieurs réponses)", ["Stress", "Changements climatiques", "Activité sportive", "Tabac"], ["Le port de lunettes"], "rc_pedia"),
      q("a14", "def", "L'asthme touche surtout :", ["les grandes voies aériennes et le muscle lisse bronchique"], ["uniquement les alvéoles", "la plèvre", "le diaphragme"], "rc_duprez"),
      q("a15", "def", "La prévalence de l'asthme est :", ["en augmentation (pollution, milieux aseptisés)"], ["en forte diminution", "nulle chez l'enfant", "stable depuis 1900"], "rc_patho"),
      q("a16", "def", "Quelle est la forme classique de l'asthme hors crise ?", ["Asymptomatique quand le traitement stabilise"], ["Toujours dyspnéique au repos", "Toujours fébrile", "Toujours cyanosé"], "rc_patho"),
      q("a20", "clin", "À quelle heure survient typiquement la toux nocturne de l'asthme de l'enfant ?", ["Vers 2-3 h ou au réveil"], ["Vers 14 h", "Uniquement après les repas", "Jamais la nuit"], "rc_pedia"),
      q("a21", "clin", "Selon le cours PATHO RESPI, la toux est :", ["un prodrome : tousse la nuit, crise le matin"], ["toujours absente", "le signe d'une guérison", "uniquement productive"], "rc_patho"),
      q("a22", "clin", "Le sifflement de l'asthme est surtout :", ["expiratoire"], ["inspiratoire seulement", "absent", "un stridor laryngé"], "rc_pedia"),
      q("a23", "clin", "Une exacerbation d'asthme est une crise :", ["qui dure plusieurs heures ou jours malgré le traitement de crise répété"], ["qui cède en 1 min", "sans sifflements", "uniquement nocturne et brève"], "rc_pedia"),
      q("a24", "clin", "Quels sont des signes de gravité d'une crise d'asthme ? (plusieurs réponses)", ["Saturation &lt; 92 %", "Impossibilité de parler", "Bradypnée ou rythme irrégulier", "Troubles de la conscience"], ["Parle facilement par phrases complètes"], "rc_pedia"),
      q("a25", "clin", "Quel seuil de polypnée est cité comme signe de gravité chez l'enfant ?", ["&gt; 60/min"], ["&gt; 12/min", "&gt; 20/min", "&gt; 150/min"], "rc_pedia"),
      q("a26", "clin", "Pourquoi une bradypnée est-elle inquiétante chez un asthmatique en crise ?", ["Elle traduit l'épuisement"], ["Elle signe la fin de la crise", "Elle est due au SABA", "Elle est normale"], "rc_pedia"),
      q("a27", "clin", "Quels signes cutanés de gravité cite RESPI PEDIA ? (plusieurs réponses)", ["Cyanose", "Pâleur", "Sueurs"], ["Peau rose et sèche"], "rc_pedia"),
      q("a28", "clin", "L'asthme du nourrisson se définit par :", ["au moins 3 épisodes d'essoufflement ou de toux avec sifflements depuis la naissance"], ["1 seul épisode de fièvre", "un test de la sueur positif", "une toux d'1 jour"], "rc_pedia"),
      q("a29", "clin", "Combien de temps dure une bronchite asthmatiforme ?", ["7 à 10 jours"], ["1 heure", "6 mois", "Toute la vie"], "rc_pedia"),
      q("a30", "clin", "Quelles causes de bronchite asthmatique cite RESPI PEDIA ? (plusieurs réponses)", ["Infection virale hivernale", "RGO sévère non traité", "Asthme non diagnostiqué"], ["Excès de vitamine C"], "rc_pedia"),
      q("a31", "clin", "En ventilation invasive, un bronchospasme donne :", ["une pression de crête élevée avec une pression plateau normale"], ["une pression plateau élevée avec une crête normale", "des pressions nulles", "une PEP négative"], "rc_vm1911"),
      q("a32", "clin", "L'état de mal asthmatique en ventilation artificielle est cité comme :", ["une indication de PEP"], ["une contre-indication absolue à toute ventilation", "une indication de Vt à 12 mL/kg", "une indication de bulling"], "rc_ventart"),
      q("a33", "clin", "Quel rapport I/E privilégier pour vider le poumon en cas d'air trapping ?", ["1/3"], ["2/1", "1/1", "3/1"], "rc_ventart"),
      q("a34", "clin", "Quel signe hémodynamique l'asthmatique sous pression positive peut-il présenter ?", ["Un pouls paradoxal (variations cycliques de la PAS)"], ["Une hypertension fixe", "Une bradycardie à 30", "Aucun changement"], "rc_scaillet"),
      q("a35", "clin", "Un stridor évoque :", ["une obstruction d'une grosse voie (haute)"], ["un asthme typique", "un épanchement", "un poumon sain"], "rc_patho"),
      q("a40", "diag", "Quel critère de réversibilité confirme l'asthme ?", ["VEMS &gt; 12 % ET &gt; 200 mL après SABA"], ["VEMS +5 %", "VEMS −200 mL", "Tiffeneau &lt; 0,50"], "rc_patho"),
      q("a41", "diag", "Quelle variabilité du DEP confirme le diagnostic chez l'adulte selon le cours ?", ["10 %"], ["1 %", "50 %", "100 %"], "rc_patho"),
      q("a42", "diag", "Comment mesurer le DEP ? (plusieurs réponses)", ["Assis bien droit ou debout", "3 essais, garder la meilleure valeur", "Toujours le même débitmètre"], ["Garder la plus basse des 3", "Couché à plat ventre"], "rc_bk2"),
      q("a43", "diag", "Le DEP est exprimé en :", ["L/min"], ["mmHg", "cmH2O", "mL/kg"], "rc_bk2"),
      q("a44", "diag", "Le DEP sert au diagnostic et au suivi :", ["de l'asthme"], ["de la BPCO", "de la mucoviscidose seule", "de la fibrose"], "rc_bk2"),
      q("a45", "diag", "Quel DEP moyen chez l'homme est cité ?", ["± 600 L/min"], ["± 60 L/min", "± 6 L/min", "± 6000 L/min"], "rc_bk2"),
      q("a46", "diag", "À partir de quel âge l'enfant fait-il souvent les manœuvres forcées des EFR ?", ["5-7 ans"], ["6 mois", "12-14 ans uniquement", "18 ans"], "rc_pedia"),
      q("a47", "diag", "Quels sont les critères d'un asthme contrôlé ? (plusieurs réponses)", ["Au maximum 2 symptômes diurnes par semaine", "Pas de réveil nocturne", "Pas de limitation des AVJ", "Pas d'exacerbation"], ["3 puffs par jour"], "rc_patho"),
      q("a48", "diag", "À partir de combien de critères mauvais l'asthme est-il non contrôlé ?", ["3"], ["1", "10", "Aucun"], "rc_patho"),
      q("a49", "diag", "Quel test cherche la composante allergique ?", ["Le test cutané allergique (IgE)"], ["Le test de la sueur", "Le Glasgow", "Le test de Homans"], "rc_patho"),
      q("a50", "diag", "Quels signes radiologiques peut-on voir dans l'asthme de l'enfant ? (plusieurs réponses)", ["Distension thoracique", "Foyer infectieux associé"], ["Cardiomégalie systématique", "Pneumothorax constant"], "rc_pedia"),
      q("a51", "diag", "Quels scores de sévérité de l'asthme cite RESPI PEDIA ? (plusieurs réponses)", ["PRAM", "ANDEM"], ["BODE", "Glasgow"], "rc_pedia"),
      q("a52", "diag", "Quelles mesures le DEP reflète-t-il ? (plusieurs réponses)", ["Les grosses bronches", "La force des muscles expiratoires"], ["Les alvéoles uniquement", "La CPT"], "rc_bk2"),
      q("a60", "med", "Le traitement de la crise d'asthme repose sur :", ["un SABA (bêta-2 mimétique de courte durée)"], ["un corticoïde inhalé seul", "un mucolytique", "un antibiotique"], "rc_patho"),
      q("a61", "med", "Comment agit le SABA ?", ["Il se fixe sur le récepteur adrénergique et relâche le muscle péribronchique"], ["Il tue les bactéries", "Il fluidifie le mucus", "Il diminue l'EPO"], "rc_patho"),
      q("a62", "med", "Quel effet indésirable du SABA faut-il connaître ?", ["La tachycardie"], ["La bradycardie", "L'hypertension intracrânienne", "La surdité"], "rc_patho"),
      q("a63", "med", "Le traitement de fond de l'asthme repose sur :", ["les corticoïdes inhalés"], ["le SABA seul tous les jours", "la morphine", "l'O2 de longue durée"], "rc_patho"),
      q("a64", "med", "Quel effet local des corticoïdes inhalés prévenir ?", ["La mycose buccale (rincer la bouche)"], ["La conjonctivite", "Les varices", "La tendinite"], "rc_patho"),
      q("a65", "med", "Quand ajoute-t-on un LABA ?", ["Dans l'asthme sévère"], ["Jamais", "Seulement en crise légère", "Avant le diagnostic"], "rc_patho"),
      q("a66", "med", "Pourquoi l'aérosol est-il la voie la plus rapide ?", ["Le produit arrive directement sur le site d'action"], ["Il passe par le foie", "Il est injecté dans le muscle", "Il agit sur le rein"], "rc_scaillet"),
      q("a67", "med", "Quel est l'intérêt de la chambre d'inhalation ?", ["Tout le produit part à l'inspiration : meilleur dépôt"], ["Elle remplace le médicament", "Elle sert à mesurer le DEP", "Elle chauffe l'air"], "rc_scaillet"),
      q("a68", "med", "Dans l'inhalateur à poudre sèche, d'où vient l'énergie ?", ["De l'inspiration du patient"], ["D'un compresseur", "D'une pile", "De l'O2 mural"], "rc_scaillet"),
      q("a69", "med", "Quand faire l'aérosol bronchodilatateur par rapport à la séance ?", ["De préférence avant"], ["Toujours 6 h après", "Jamais le même jour", "Pendant l'aspiration"], "rc_lamotte"),
      q("a70", "med", "Pourquoi la VNI peut-elle aider dans l'asthme selon le cours ?", ["La pression mécanique dilate les bronches"], ["Elle supprime l'allergie", "Elle diminue les IgE", "Elle remplace le SABA"], "rc_scaillet"),
      q("a80", "anam", "Quelles questions sont utiles dans l'anamnèse d'un asthmatique ? (plusieurs réponses)", ["Fréquence des crises et réveils nocturnes", "Facteurs déclenchants (allergènes, animaux, effort)", "Traitement de crise et de fond, technique d'inhalation"], ["Pointure de chaussures"], "rc_pedia"),
      q("a81", "anam", "À l'auscultation d'une crise grave, un thorax « silencieux » signifie :", ["une obstruction très sévère (peu d'air circule) : signe d'alarme"], ["une guérison", "un poumon normal", "une erreur de stéthoscope"], "rc_hors"),
      q("a82", "anam", "Quelle échelle de dyspnée utiliser pendant une crise ?", ["Borg ou échelle numérique"], ["Sadoul", "BODE", "VQ11"], "rc_dysp"),
      q("a83", "anam", "La tachycardie d'un asthmatique qui vient de prendre du salbutamol :", ["peut être due au médicament"], ["prouve toujours une aggravation", "est impossible", "signe une hypothermie"], "rc_patho"),
      q("a90", "kine", "Quelle technique respiratoire apprend-on à l'enfant pour gérer la crise ?", ["La respiration abdominale"], ["L'hyperventilation volontaire", "L'apnée prolongée", "La toux forcée répétée"], "rc_pedia"),
      q("a91", "kine", "Pourquoi apprendre à gérer le stress pendant la crise ?", ["Le stress aggrave les symptômes"], ["Le stress dilate les bronches", "Le stress est sans effet", "Pour augmenter la FR"], "rc_pedia"),
      q("a92", "kine", "Quelle technique de désencombrement est indiquée chez le bronchospastique ?", ["Le drainage autogène"], ["L'ACBT avec huffing répété", "Le bulling", "Le clapping vigoureux"], "rc_techkr"),
      q("a93", "kine", "L'ACBT dans l'asthme est :", ["contre-indiquée"], ["la technique de choix", "obligatoire en crise", "indiquée dès 6 mois"], "rc_techkr"),
      q("a94", "kine", "Quels objectifs RESPI PEDIA fixe-t-il pour l'enfant asthmatique ? (plusieurs réponses)", ["Rassurer", "Éducation thérapeutique", "Contrôle de l'asthme", "Réentraînement à l'effort"], ["Interdire le sport"], "rc_pedia"),
      q("a95", "kine", "Faut-il interdire le sport à l'enfant asthmatique ?", ["Non : on le rassure et on le réentraîne à l'effort"], ["Oui, définitivement", "Oui, jusqu'à 18 ans", "Seulement la natation est permise"], "rc_pedia"),
      q("a96", "kine", "Quelle prévention de l'asthme d'effort est usuelle (complément hors cours) ? (plusieurs réponses)", ["Échauffement progressif", "SABA 10-15 min avant l'effort si prescrit"], ["Faire l'effort à jeun dans l'air glacé sans échauffement"], "rc_hors"),
      q("a97", "kine", "Quand l'asthme d'effort survient-il typiquement (complément hors cours) ?", ["Pendant ou surtout dans les minutes après l'effort"], ["Uniquement 24 h après", "Seulement au repos complet", "Jamais chez l'enfant"], "rc_hors"),
      q("a98", "kine", "À partir de quel âge peut-on faire du drainage autogène si l'enfant coopère ?", ["Vers 5 ans"], ["Dès la naissance", "Vers 15 ans", "Jamais"], "rc_lise2103"),
      q("a99", "kine", "Quelles positions et consignes aident en crise ? (plusieurs réponses)", ["Assis penché en avant", "Expiration lente lèvres pincées"], ["Décubitus dorsal strict tête basse", "Hyperventilation rapide"], "rc_scaillet"),
      q("a100", "pieges", "Quelle différence clé entre asthme et BPCO ?", ["L'asthme est réversible ; la BPCO est permanente"], ["L'asthme est toujours dû au tabac", "La BPCO se diagnostique au DEP", "Aucune différence"], "rc_patho"),
      q("a101", "pieges", "Un enfant en crise devient somnolent et sa FR ralentit. Que conclure ?", ["Épuisement : urgence"], ["Il va mieux", "C'est l'effet du sommeil normal", "Il faut faire une ACBT"], "rc_pedia"),
      q("a102", "pieges", "Une crête élevée et un plateau normal en VC évoquent : (plusieurs réponses)", ["Un bronchospasme", "Une sonde mordue ou coudée", "Des sécrétions"], ["Un SDRA (compliance basse)"], "rc_vm1911")
    ],
    patients: [
      { id: "rc_pa1", nom: "Lucas, 9 ans · crise d'asthme aux urgences (cas inventé)", origine: "invente", src: "rc_pedia", desc: "Assis penché en avant, tirage, sifflements, parle par mots, anxieux.", attrs: { dyspnee: true, tirage: true, anxiete: true, flexion: true, o2: "masque" } },
      { id: "rc_pa2", nom: "Mme L., 34 ans · asthme mal contrôlé, en cabinet (cas inventé)", origine: "invente", src: "rc_patho", desc: "Asthme allergique, réveils nocturnes, utilise son spray 4 fois par semaine.", attrs: { toux: true } }
    ],
    cas: [
      { id: "rc_ca1", origine: "invente", src: ["rc_pedia", "rc_patho"], patient: "rc_pa1", titre: "Crise d'asthme de l'enfant aux urgences (cas inventé)",
        fiche: "Lucas, 9 ans, asthmatique connu, arrive aux urgences pour une crise depuis 3 h malgré plusieurs prises de son spray. FR 32, SpO2 91 %, parle par mots, tirage.",
        etapes: [
          anam([A("Depuis quand dure la crise ? Combien de prises de spray ?", "3 h, plusieurs prises sans effet : exacerbation.", 1), A("Facteur déclenchant ?", "Rhume depuis 2 jours.", 1), A("Traitement de fond ?", "Corticoïde inhalé, mal pris.", 1), A("Antécédents d'hospitalisation ?", "Une fois l'an dernier.", 2), A("Groupe sanguin ?", "Inutile.", 3)]),
          bilA([B("Constat", "Assis penché en avant, tirage, parle par mots.", true), B("Paramètres vitaux", "FR 32, SpO2 91 % (&lt; 92 % = gravité), FC élevée (SABA ?).", true), B("Conscience", "Éveillé, anxieux.", true), Bt("Auscultation et DEP si possible", "Sibilants expiratoires diffus.", true, ["rc_dep"]), B("Test de marche de 6 minutes", "Contre-indiqué en crise.", false)]),
          ttt("rc_pedia", [C("Rassurer, calmer, respiration abdominale lente", true), C("O2 et prévenir le médecin (signes de gravité)", true), C("Position assise penchée en avant", true), C("ACBT avec huffing", false, "Contre-indiquée dans l'asthme."), C("Le faire courir pour « ouvrir les bronches »", false)]),
          lec(`<p>Cas inventé à partir de RESPI PEDIA et du cours PATHO RESPI : crise prolongée malgré le traitement = exacerbation ; SpO2 &lt; 92 % et parole impossible = gravité. Le kiné calme et ne fait pas d'expirations forcées.</p>`)
        ] },
      { id: "rc_ca2", origine: "invente", src: ["rc_patho", "rc_bk2"], patient: "rc_pa2", titre: "Asthme mal contrôlé en cabinet : éducation (cas inventé)",
        fiche: "Mme L., 34 ans, asthme allergique (chat), se réveille 2 nuits par semaine, prend son spray 4 fois par semaine. Prescription : kiné respiratoire et éducation.",
        etapes: [
          anam([A("Combien de symptômes diurnes par semaine ?", "4 : plus de 2 = mauvais critère.", 1), A("Réveils nocturnes ?", "Oui, 2 nuits par semaine.", 1), A("Limitation des activités ?", "Arrête de courir.", 1), A("Technique d'inhalation ?", "Spray sans chambre, inspire trop vite.", 1)]),
          bilA([Bt("DEP (3 essais, meilleure valeur)", "Variable selon les jours.", true, ["rc_dep"]), B("Auscultation", "Quelques sibilants.", true), B("Tolérance à l'effort", "Limitée par la peur de la crise.", true)]),
          obj("rc_patho", [C("Atteindre le contrôle de l'asthme", true), C("Éducation thérapeutique (fond, inhalation, plan de crise, allergènes)", true), C("Réentraînement à l'effort", true), C("Arrêter le corticoïde inhalé", false)]),
          lec(`<p>3 critères mauvais (symptômes &gt; 2/semaine, réveils, limitation) : asthme non contrôlé selon le cours PATHO RESPI. Cas inventé.</p>`)
        ] }
    ]
  };

  // =====================================================================
  // FICHE 3 : MUCOVISCIDOSE
  // =====================================================================
  const ficheMuco = {
    id: "rc_mucovisc", cell: "respi", titre: "Mucoviscidose : génétique, atteintes, kiné quotidienne, activité physique", court: "Mucoviscidose",
    statut: "Contenu tiré de RESPI PEDIA, du cours PATHO RESPI, de la synthèse Mucoviscidose (cours de Mme Daubechies), du CR 13/03/2025 et des fiches de techniques de KR. Les notes ne contiennent aucun cas clinique de mucoviscidose : le cas est inventé à partir de ces données. Une partie manuscrite du CR 13/03/2025 était illisible.",
    resume: [
      "Maladie génétique <b>autosomique récessive</b> (mutation sur les deux chromosomes 7) de la protéine <b>CFTR</b>, canal à chlore ; 1re cause de morbidité et de mortalité : l'atteinte pulmonaire.",
      "Canal défaillant → sécrétions mal hydratées → viscosité ↑ → stase → obstruction et surinfection (cercle hypersécrétion-inflammation-infection).",
      "Atteintes : pansinusite (95 %), digestif (85 % : iléus méconial, insuffisance pancréatique, selles grasses), diabète, cirrhose biliaire, RGO (30 %), ostéoporose, stérilité chez 98 % des hommes.",
      "Diagnostic : dépistage néonatal (goutte de sang au talon, J3), <b>test de la sueur</b> (&gt; 60 mEq/L ou &gt; 59 mmol/L selon les supports), génétique.",
      "Kiné <b>1 à 2 h par jour</b>, 5 à 6 h en surinfection ; aérosols et nombreux médicaments.",
      "Technique préférée : <b>drainage autogène</b> (peu de toux, autonomie, ne favorise pas le RGO comme les postures déclives) ; DA assisté avec bouncing chez l'enfant ; PEP et PEP oscillante (flutter).",
      "Ordre : bronchodilatateur, mucolytique (RhDNase) ou sérum hypertonique, puis kiné, puis antibiotique inhalé.",
      "<i>Pseudomonas aeruginosa</i> : tobramycine inhalée 28 jours ; O2 si VEMS &lt; 40 %.",
      "Activité physique au moins <b>30 min 3 fois par semaine</b> dès le jeune âge : elle aide au désencombrement, améliore la DMO, la glycémie et le moral.",
      "Prévenir l'hypercyphose (étirer la chaîne antérieure, renforcer les extenseurs) ; hydratation ++ ; hygiène : nez matin et soir, mains, matériel ; les patients muco doivent s'éviter entre eux.",
      "Chambre à 18-20 °C, aérée ; fratrie, crèche et tabac = risques d'infection."
    ],
    pro: [
      { id: "def", titre: "1. Génétique et physiopathologie", src: ["rc_pedia", "rc_patho", "rc_muco"], html: `
<p><b>Mucoviscidose</b> : maladie génétique dont la <b>première cause de morbidité et de mortalité est l'atteinte pulmonaire</b> ; elle touche aussi l'appareil digestif et génital ; c'est la plus fréquente des maladies génétiques potentiellement graves dès l'enfance (RESPI PEDIA).</p>
<ul>
<li><b>Transmission autosomique récessive</b> : le gène muté vient du père ET de la mère ; mutation sur les <b>deux chromosomes 7</b>.</li>
<li>Gène de la protéine <b>CFTR</b> (Cystic Fibrosis Transmembrane conductance Regulator), qui sert de <b>canal pour le chlore</b>.</li>
<li>Tableau variable selon les mutations ; alternance de périodes de stabilité et d'exacerbations.</li>
</ul>
<p><b>Mécanisme</b> : la couche gel du cil est modulée par la quantité de chlore, qui attire le sodium, qui attire l'eau. Le canal est défaillant (le plus souvent mal orienté) → <b>sécrétions mal hydratées</b> → mauvais drainage → <b>surinfection</b>. Chaîne : perturbation de l'équilibre ionique → déshydratation des sécrétions (« il faut que les patients boivent ») → augmentation de la viscosité → accumulation → augmentation de l'obstruction bronchique. Le mucus n'est pas forcément abondant, mais beaucoup plus épais, visqueux et collant ; s'il stagne : infection et surinfection.</p>` },
      { id: "clin", titre: "2. Atteintes, diagnostic et complications", src: ["rc_patho", "rc_muco", "rc_pedia", "rc_cr250313"], html: `
${T([
  ["Respiratoire", "Chez l'enfant : symptômes frustes (toux, wheezing, infections à répétition ; l'enfant sain fait en moyenne 7 bronchites par an) ; bronchiectasies ; insuffisance respiratoire progressive (O2 si VEMS &lt; 40 % du prédit)"],
  ["ORL", "Pansinusite dans 95 % des cas"],
  ["Digestif (85 %)", "Iléus méconial (1 cas sur 6 : méconium mal hydraté) ; insuffisance pancréatique exocrine (graisses non digérées, selles malodorantes) ; occlusion, prolapsus anal ; constipation ; RGO fréquent (30 %)"],
  ["Pancréas", "Fibrose kystique ; manque d'amylases, protéases, lipases → carences ; <b>diabète</b> fréquent (le cours et la synthèse écrivent « type I »)"],
  ["Foie", "Cirrhose biliaire (bouchons de mucus, accumulation de bile)"],
  ["Sueur", "Concentration augmentée en NaCl : sueur très salée, risque de déshydratation"],
  ["Os", "Densité minérale osseuse diminuée (calcium, vitamine D, biphosphonates au cas par cas)"],
  ["Reproduction", "Stérilité chez 98 % des hommes"],
  ["Général", "Fatigue, amaigrissement malgré un appétit correct ; hypercyphose dorsale avec l'espérance de vie plus longue ; baisses de moral et dépressions fréquentes"]
], ["Atteinte", "Détail"])}
<p><b>Diagnostic</b> : <b>dépistage néonatal</b> (goutte de sang au talon le <b>3<sup>e</sup> jour</b>), <b>test de la sueur</b> (chlore &gt; 60 mEq/L selon le cours PATHO RESPI ; positif si &gt; 59 mmol/L selon la synthèse et le CR 13/03/2025), analyse génétique, confirmation par le pneumopédiatre. Symptômes évocateurs : toux prolongée, infections bronchopulmonaires récurrentes, douleurs abdominales, lithiase biliaire, diarrhée graisseuse, constipation, amaigrissement, déshydratation, sueur salée.</p>
<p><b>Infections</b> : toute infection non traitée peut devenir chronique ; 25 % des patients ayant fait une exacerbation gardent un déclin persistant de la fonction pulmonaire. <i>Pseudomonas aeruginosa</i> : <b>tobramycine inhalée 28 jours</b>, parfois 14 jours d'antibiothérapie IV (2 molécules). Flucloxacilline prophylactique les premières années contre <i>Staphylococcus aureus</i> (indication controversée). Les patients muco doivent <b>s'éviter</b> entre eux (transmission de bactéries).</p>` },
      { id: "med", titre: "3. Traitements médicaux et aérosols", src: ["rc_patho", "rc_muco", "rc_cr250313", "rc_medic"], html: `
<ul>
<li><b>Bronchodilatateurs</b> : contrecarrent la bronchoconstriction induite par les antibiotiques, les mucolytiques et les agents osmotiques.</li>
<li><b>Mucolytique</b> : <b>RhDNase</b>, nébulisée seule, à heure fixe, avec un appareil qui ne chauffe pas (la chaleur dégrade la molécule) ; <b>avant la kiné</b>.</li>
<li><b>Solutions hypertoniques</b> : améliorent la clairance mucociliaire.</li>
<li><b>Antibiotiques</b> inhalés (nébulisés ou poudre sèche) : éradication de <i>Pseudomonas</i>.</li>
<li><b>Corticoïdes</b> inhalés (inflammation précoce).</li>
<li>Nouveaux nébuliseurs : nébulisation synchronisée sur l'inspiration, moins de perte, meilleur dépôt dans les petites voies. <b>Hygiène du matériel</b> indispensable.</li>
<li>Traitement général : alimentation hypercalorique, vitamines A, D, E, K, enzymes pancréatiques (gélules) ; thérapies ciblées en développement ; greffe pulmonaire (traitement pré- et post-greffe).</li>
</ul>
${H("ordre habituel d'une séance : bronchodilatateur → mucolytique ou sérum hypertonique → kiné de désencombrement → antibiotique inhalé (sur des bronches dégagées) → corticoïde inhalé. Tes notes disent seulement « mucolytiques avant la kiné » et « bronchodilatateurs pour contrecarrer la bronchoconstriction » des autres produits.")}` },
      { id: "anam", titre: "4. Anamnèse et bilans", src: ["rc_pedia", "rc_cr250313", "rc_synthq"], html: `
<p><b>Anamnèse</b> (RESPI PEDIA et CR 13/03/2025) : âge ; BMI et perte de poids récente ; prescription ; date et circonstances du diagnostic (dépistage J3, test de la sueur, mutation) ; antécédents familiaux ; dernière hospitalisation ; autres atteintes (digestive, ORL, pancréas, diabète, constipation, RGO, reproduction) ; dernier test d'<b>ostéodensitométrie</b>, dernière <b>HGPO</b> (glucose), dernière EFR ; allergies ; médicaments et horaires des aérosols ; entourage (fratrie, fumeur à la maison, crèche ou école = foyers d'infection) ; chambre (18-20 °C, aérée) ; sport ; hygiène (lavage quotidien de l'enfant) ; sommeil (RGO, constipation, toux ?) ; <b>hydratation</b> (« un des axes majeurs de la prise en charge ») ; alimentation.</p>
<ol>
<li><b>Constat</b> : comment l'enfant arrive (dans les bras, à pied), somnolent ou agité, fatigue (cernes, yeux rouges), nez propre ?</li>
<li><b>Paramètres vitaux</b> : FC, FR, SpO2, T°.</li>
<li><b>Respiratoire</b> : sibilants, crépitants, wheezing (sibilants audibles à l'oreille), encombrement des VAS, toux, sécrétions, signes de détresse ; DEP (peak flow) ; ampliation thoracique.</li>
<li><b>Cutané-trophique</b> : coloration, hypertélorisme possible, cicatrices, amyotrophie (dénutrition ?), marbrures, sudation, œdèmes.</li>
<li><b>Morphostatique et articulaire</b> : <b>cyphose</b>, mobilité thoracique et des épaules.</li>
<li><b>Musculaire</b> : endurance (test de la chaise) ; force « normalement OK » selon RESPI PEDIA (affirmation non étayée).</li>
<li><b>Effort</b> : test cardio-pulmonaire avec échanges gazeux (plutôt fait par le médecin) : hématose d'effort (désaturation), VO2 pic et PMA diminuées, seuil ventilatoire plus précoce ; la capacité d'effort n'est pas prédictible par le VEMS seul ; l'hyperventilation à effort sous-maximal aide à programmer la transplantation.</li>
<li><b>Psychologique</b> chez l'enfant plus âgé et l'adulte.</li>
</ol>
<p>L'auscultation n'est pas systématique chez le muco stable (synthèse des questions) : elle s'impose en cas de dégradation soudaine.</p>` },
      { id: "kine", titre: "5. Objectifs et traitement kiné", src: ["rc_muco", "rc_pedia", "rc_cr250313", "rc_techkr", "rc_lise2103", "rc_patho"], html: `
<p><b>Objectifs</b> (cours de Mme Daubechies) : améliorer la ventilation ; <b>rompre le cercle vicieux hypersécrétion-inflammation-infection</b> ; améliorer la clairance mucociliaire et les échanges gazeux ; diminuer l'obstruction et les résistances ; ralentir la détérioration du tissu pulmonaire ; maintenir la fonction respiratoire et la capacité physique ; prévenir les troubles musculosquelettiques ; éducation.</p>
<p><b>Rythme</b> : <b>1 à 2 h de kiné par jour</b> ; <b>5 à 6 h</b> en surinfection (cures d'antibiotiques IV à domicile ou à l'hôpital).</p>
${T([
  ["Hygiène du nez", "Douche nasale et rinçage, au minimum matin et soir"],
  ["Drainage autogène (technique préférée)", "Peu d'épisodes de toux, grande autonomie, limite les effets du RGO (contrairement aux postures déclives). Chez l'enfant : « on descend proche du VR, puis on maintient, et on monte progressivement » ; ne pas remonter d'un coup car les sécrétions sont trop collantes"],
  ["Drainage autogène assisté", "Chez l'enfant, sur un ballon avec mouvements de haut en bas (bouncing)"],
  ["PEP", "Facilite l'élimination des sécrétions, améliore la ventilation"],
  ["PEP oscillante (flutter)", "Diminue la viscosité des sécrétions"],
  ["ACBT, ELTGOL", "Indiqués dans la mucoviscidose selon les fiches de KR"],
  ["Drainage postural", "À éviter : RGO chez le bébé muco, hypoxie chez le muco ; inefficace sur sécrétions visqueuses"],
  ["Activité physique", "30 min de vélo = une séance de désencombrement (cours PATHO RESPI)"]
], ["Moyen", "Détail"])}
<p>Le détail des techniques (positions, consignes, dosage) est dans la fiche « Techniques de désencombrement ». Le cours PATHO RESPI précise que le drainage bronchique <b>préserve la fonction respiratoire uniquement chez le muco</b> (il ne diminue ni la fréquence des infections ni les surinfections).</p>
<p><b>Activité physique</b> : au moins <b>30 min, 3 fois par semaine</b>, dès le jeune âge ; sports d'endurance, sans impact (RESPI PEDIA) ou avec « chocs » contre l'ostéoporose (synthèse), sports qui utilisent les MS (handball) ; surveiller la saturation ; période critique : l'<b>adolescence</b>. Effets : moins de dyspnée, meilleure clairance (le mucus s'enrichit en eau), plus d'expectorations, meilleure fonction cardio-respiratoire, muscles respiratoires plus forts, capacité aérobie et qualité de vie améliorées, DMO augmentée, plus de mitochondries, contrôle de la glycémie, valorisation psychosociale.</p>
<p><b>Prévention de la cyphose</b> : étirer les muscles courts (chaîne antérieure, pectoraux, abdominaux), renforcer les muscles allongés (rhomboïdes, érecteurs du rachis, deltoïde postérieur), mobilisations du rachis en extension, postures sur ballon, ouverture de la cage thoracique ; massage si douleurs ; relaxation.</p>
<p><b>Éducation du patient et des parents</b> : pas de tabac, alimentation, <b>hydratation</b>, activité physique, prise correcte des médicaments et des aérosols, lavage du nez et des mains, hygiène du matériel, chambre à 18-20 °C aérée.</p>` },
      { id: "pieges", titre: "6. Pièges et red flags", src: ["rc_muco", "rc_patho", "rc_techkr", "rc_pedia"], html: `
<ul>
<li>Pas de drainage postural tête en bas chez le bébé muco (RGO) ni chez le muco hypoxique.</li>
<li>Le mucolytique (RhDNase) se fait <b>avant</b> la kiné ; l'appareil ne doit pas chauffer.</li>
<li>Deux patients muco ne doivent pas se croiser (salle d'attente, fratrie).</li>
<li>Le VEMS ne prédit pas la capacité d'effort : surveiller la SpO2 à l'effort.</li>
<li>Signes d'alerte : fièvre, augmentation ou changement de couleur des crachats, hémoptysie, dyspnée nouvelle, chute de la SpO2, perte de poids : exacerbation probable, prévenir le médecin.</li>
<li>Seuil du test de la sueur : 60 (PATHO RESPI) ou 59 (synthèse, CR) : voir REMARQUES.</li>
</ul>` }
    ],
    qcm: [
      q("m1", "def", "La mucoviscidose se transmet sur un mode :", ["autosomique récessif"], ["autosomique dominant", "lié à l'X dominant", "mitochondrial"], "rc_pedia"),
      q("m2", "def", "Sur quel chromosome se trouve la mutation ?", ["Le chromosome 7 (les deux copies)"], ["Le chromosome 21", "Le chromosome X", "Le chromosome 1"], "rc_patho"),
      q("m3", "def", "Quelle protéine est anormale ?", ["CFTR"], ["L'alpha-1 antitrypsine", "L'insuline", "La dystrophine"], "rc_pedia"),
      q("m4", "def", "Quelle est la fonction de la protéine CFTR ?", ["Canal pour le chlore"], ["Pompe à calcium", "Récepteur bêta-2", "Transporteur d'O2"], "rc_patho"),
      q("m5", "def", "Quelle est la 1re cause de morbidité et de mortalité de la mucoviscidose ?", ["L'atteinte pulmonaire"], ["L'atteinte cutanée", "L'atteinte oculaire", "L'atteinte auditive"], "rc_pedia"),
      q("m6", "def", "Quelle chaîne physiopathologique est juste ?", ["Canal défaillant → sécrétions mal hydratées → viscosité ↑ → stase → obstruction et infection"], ["Excès d'eau → mucus liquide → noyade", "Fibrose pleurale → épanchement", "Excès de surfactant → atélectasie"], "rc_patho"),
      q("m7", "def", "Le mucus du muco est surtout :", ["épais, visqueux et collant, pas forcément abondant"], ["très liquide et abondant", "absent", "mousseux et rosé"], "rc_pedia"),
      q("m8", "def", "Pourquoi l'hydratation est-elle si importante ?", ["Pour liquéfier le mucus et mieux le drainer"], ["Pour faire baisser la TA", "Pour diminuer la sueur", "Elle n'a pas d'importance"], "rc_cr250313"),
      q("m9", "def", "Quel cercle vicieux la kiné cherche-t-elle à rompre ?", ["Hypersécrétion, inflammation, infection"], ["Hypertension, tachycardie, œdème", "Douleur, peur, immobilité", "Hypoglycémie, malaise, chute"], "rc_muco"),
      q("m10", "def", "La mucoviscidose est la plus fréquente des maladies génétiques potentiellement graves :", ["dès l'enfance"], ["uniquement après 60 ans", "chez la femme enceinte seulement", "chez l'animal"], "rc_pedia"),
      q("m20", "clin", "Quelle proportion de mucos a une pansinusite ?", ["95 %"], ["5 %", "30 %", "50 %"], "rc_patho"),
      q("m21", "clin", "Quelle proportion a des symptômes digestifs ?", ["85 %"], ["10 %", "25 %", "100 %"], "rc_patho"),
      q("m22", "clin", "Quelles atteintes digestives sont citées ? (plusieurs réponses)", ["Iléus méconial", "Insuffisance pancréatique exocrine", "Cirrhose biliaire", "RGO (30 %)"], ["Appendicite systématique"], "rc_muco"),
      q("m23", "clin", "Pourquoi les selles sont-elles grasses et malodorantes ?", ["Manque de lipases (insuffisance pancréatique) : graisses non digérées"], ["Excès d'insuline", "Infection urinaire", "Excès de calcium"], "rc_patho"),
      q("m24", "clin", "Quelle proportion d'hommes muco est stérile ?", ["98 %"], ["2 %", "50 %", "10 %"], "rc_muco"),
      q("m25", "clin", "Quelles vitamines faut-il supplémenter ? (plusieurs réponses)", ["A", "D", "E", "K"], ["C uniquement"], "rc_patho"),
      q("m26", "clin", "Quand se fait le dépistage néonatal ?", ["Au 3e jour (goutte de sang au talon)"], ["À 6 ans", "À la naissance par radio", "À 18 ans"], "rc_pedia"),
      q("m27", "clin", "Quel seuil de chlore dans la sueur donne le cours PATHO RESPI ?", ["&gt; 60 mEq/L"], ["&gt; 6 mEq/L", "&gt; 200 mEq/L", "&lt; 20 mEq/L"], "rc_patho", "La synthèse et le CR 13/03/2025 écrivent « positif si &gt; 59 mmol/L » : voir REMARQUES."),
      q("m28", "clin", "Quels symptômes évoquent une mucoviscidose ? (plusieurs réponses)", ["Infections bronchopulmonaires récurrentes", "Amaigrissement malgré un bon appétit", "Sueur très salée", "Diarrhée graisseuse"], ["Hypersudation sans sel"], "rc_pedia"),
      q("m29", "clin", "Quel traitement contre Pseudomonas aeruginosa cite la synthèse ?", ["Tobramycine inhalée pendant 28 jours"], ["Paracétamol 3 jours", "Insuline", "Lasix"], "rc_muco"),
      q("m30", "clin", "À partir de quel VEMS donne-t-on de l'O2 selon la synthèse ?", ["VEMS &lt; 40 % du prédit"], ["VEMS &lt; 90 %", "VEMS &lt; 80 %", "Jamais"], "rc_muco"),
      q("m31", "clin", "Quelle proportion des patients ayant fait une exacerbation garde un déclin persistant ?", ["25 %"], ["1 %", "75 %", "100 %"], "rc_muco"),
      q("m32", "clin", "Pourquoi les patients muco doivent-ils « s'éviter » ?", ["Pour ne pas se transmettre des bactéries"], ["Parce qu'ils sont allergiques entre eux", "Pour une raison légale", "Ce n'est pas nécessaire"], "rc_muco"),
      q("m33", "clin", "Quelle antibioprophylaxie précoce est citée (indication controversée) ?", ["La flucloxacilline contre Staphylococcus aureus"], ["La tobramycine à vie dès la naissance", "L'Augmentin quotidien", "Aucune"], "rc_muco"),
      q("m34", "clin", "Quelle déformation posturale apparaît avec l'allongement de l'espérance de vie ?", ["L'hypercyphose dorsale"], ["Le genu recurvatum", "L'hallux valgus", "La lordose cervicale"], "rc_muco"),
      q("m35", "clin", "Combien de bronchites par an fait en moyenne un enfant sain selon le cours ?", ["7"], ["0", "1", "30"], "rc_patho"),
      q("m36", "clin", "Quel diabète la synthèse associe-t-elle à la mucoviscidose ?", ["Diabète (écrit « de type I ») par atteinte du pancréas"], ["Diabète insipide", "Aucun diabète", "Diabète gestationnel uniquement"], "rc_muco"),
      q("m40", "med", "Quand donner la RhDNase par rapport à la kiné ?", ["Avant la kiné"], ["Après la kiné", "Le soir uniquement sans kiné", "Jamais"], "rc_cr250313"),
      q("m41", "med", "Pourquoi nébuliser la RhDNase avec un appareil qui ne chauffe pas ?", ["La chaleur dégrade la molécule"], ["Pour éviter les brûlures", "Pour augmenter la dose", "Sans raison"], "rc_cr250313"),
      q("m42", "med", "Pourquoi associer un bronchodilatateur ?", ["Pour contrecarrer la bronchoconstriction induite par les antibiotiques, mucolytiques et agents osmotiques"], ["Pour remplacer la kiné", "Pour soigner le pancréas", "Pour faire dormir"], "rc_cr250313"),
      q("m43", "med", "Quel est l'effet des solutions hypertoniques ?", ["Amélioration de la clairance mucociliaire"], ["Bronchoconstriction thérapeutique", "Diminution de la sueur", "Aucun"], "rc_cr250313"),
      q("m44", "med", "Quel avantage ont les nébuliseurs de nouvelle génération ? (plusieurs réponses)", ["Nébulisation synchronisée sur l'inspiration", "Meilleur dépôt dans les petites voies"], ["Ils chauffent le produit", "Ils évitent tout nettoyage"], "rc_cr250313"),
      q("m45", "med", "Que donne-t-on pour l'insuffisance pancréatique ?", ["Des enzymes pancréatiques en gélules"], ["De l'insuline seule", "Des diurétiques", "Des bêta-bloquants"], "rc_muco"),
      q("m46", "med", "Quelle alimentation recommande le cours PATHO RESPI ?", ["Hypercalorique"], ["Hypocalorique", "Sans graisse", "Jeûne intermittent"], "rc_patho"),
      q("m50", "anam", "Quels examens de suivi demander à l'anamnèse ? (plusieurs réponses)", ["Dernière ostéodensitométrie", "Dernière HGPO (glucose)", "Dernière EFR"], ["Dernier test de la vue uniquement"], "rc_pedia"),
      q("m51", "anam", "Quelle température de chambre recommande le CR 13/03/2025 ?", ["18-20 °C avec aération"], ["25-28 °C fenêtres fermées", "10 °C", "Peu importe"], "rc_cr250313"),
      q("m52", "anam", "Quels éléments de l'entourage sont des sources d'infection ? (plusieurs réponses)", ["Frères et sœurs", "Crèche ou école", "Fumeur à la maison"], ["Les grands-parents qui ne fument pas, en bonne santé"], "rc_cr250313"),
      q("m53", "anam", "Quels signes observer au constat chez l'enfant muco ? (plusieurs réponses)", ["Fatigue (cernes, yeux rouges)", "Nez propre ou non", "Somnolent ou agité"], ["Couleur des chaussures"], "rc_cr250313"),
      q("m54", "anam", "Quel test d'endurance musculaire RESPI PEDIA propose-t-il ?", ["Le test de la chaise"], ["Le Glasgow", "Le test de Lasègue", "Le Tinetti"], "rc_pedia"),
      q("m55", "anam", "La capacité d'effort du muco est-elle prédictible par le VEMS seul ?", ["Non"], ["Oui, parfaitement", "Oui chez l'enfant", "Oui si VEMS &gt; 80 %"], "rc_muco"),
      q("m56", "anam", "Que montre le test d'effort du muco ? (plusieurs réponses)", ["VO2 pic et PMA diminuées", "Seuil ventilatoire plus précoce", "Désaturation possible à l'effort"], ["VO2 pic toujours supérieure aux sujets sains"], "rc_muco"),
      q("m57", "anam", "Quand ausculter un muco selon la synthèse des questions ?", ["Surtout en cas de dégradation soudaine"], ["Jamais", "Toutes les 10 min", "Uniquement après une greffe"], "rc_synthq"),
      q("m58", "anam", "Quel signe morphologique facial peut se retrouver chez le muco (CR 13/03/2025) ?", ["L'hypertélorisme"], ["Le ptosis bilatéral", "La paralysie faciale", "Le strabisme constant"], "rc_cr250313"),
      q("m60", "kine", "Combien de temps de kiné par jour pour un muco stable ?", ["1 à 2 h"], ["5 min", "10 h", "1 h par semaine"], "rc_pedia"),
      q("m61", "kine", "Combien de temps en surinfection ?", ["5 à 6 h"], ["0 h", "30 min", "24 h"], "rc_pedia"),
      q("m62", "kine", "Quelle technique de désencombrement est préférée chez le muco ?", ["Le drainage autogène"], ["Le drainage postural tête en bas", "Le clapping seul", "Le bulling"], "rc_muco"),
      q("m63", "kine", "Pourquoi préférer le drainage autogène ? (plusieurs réponses)", ["Peu d'épisodes de toux", "Grande autonomie", "Limite les effets du RGO"], ["Il nécessite une posture déclive"], "rc_muco"),
      q("m64", "kine", "Chez l'enfant muco, comment fait-on le drainage autogène assisté ?", ["On descend près du VR, on maintient, puis on remonte progressivement"], ["On remonte d'un coup à la CPT", "On fait une apnée de 1 min", "On le fait tête en bas"], "rc_pedia", "Les sécrétions sont trop collantes pour remonter d'un coup."),
      q("m65", "kine", "Qu'est-ce que le bouncing ?", ["Le DA assisté sur un ballon avec mouvements de haut en bas"], ["Un saut sur trampoline à l'effort maximal", "Une percussion thoracique", "Un aérosol"], "rc_muco"),
      q("m66", "kine", "Quel est l'effet de la PEP oscillante (flutter) ?", ["Diminuer la viscosité des sécrétions"], ["Augmenter la viscosité", "Diminuer la SpO2", "Remplacer le mucolytique"], "rc_muco"),
      q("m67", "kine", "Pourquoi éviter le drainage postural chez le bébé muco ?", ["Risque de RGO"], ["Risque de fracture", "Risque d'hypertension", "Aucune raison"], "rc_techkr"),
      q("m68", "kine", "Quelle autre contre-indication au drainage postural cite la fiche ?", ["L'hypoxie chez le muco"], ["L'hyperthermie légère", "L'âge de 10 ans", "La toux"], "rc_techkr"),
      q("m69", "kine", "Selon le cours PATHO RESPI, 30 min de vélo équivalent à :", ["une séance de désencombrement"], ["rien", "une cure d'antibiotique", "un aérosol"], "rc_patho"),
      q("m70", "kine", "Quelle dose d'activité physique recommande le CR 13/03/2025 ?", ["Au moins 30 min, 3 fois par semaine, dès le jeune âge"], ["5 min par mois", "4 h par jour à haute intensité", "Aucune avant 18 ans"], "rc_cr250313"),
      q("m71", "kine", "Quels sont des effets de l'activité physique chez le muco ? (plusieurs réponses)", ["Amélioration de la clairance mucociliaire", "Augmentation de la DMO", "Contrôle de la glycémie", "Diminution de la dyspnée"], ["Augmentation de la viscosité du mucus"], "rc_muco"),
      q("m72", "kine", "Quelle est la période critique pour l'activité physique selon RESPI PEDIA ?", ["L'adolescence"], ["La petite enfance", "La retraite", "Le 1er mois de vie"], "rc_pedia"),
      q("m73", "kine", "Que faut-il surveiller pendant l'activité physique ?", ["La saturation"], ["La glycémie seulement", "La température rectale", "Rien"], "rc_pedia"),
      q("m74", "kine", "Comment prévenir l'hypercyphose ? (plusieurs réponses)", ["Étirer la chaîne antérieure et les pectoraux", "Renforcer rhomboïdes et érecteurs du rachis", "Mobiliser le rachis en extension"], ["Renforcer uniquement les pectoraux"], "rc_muco"),
      q("m75", "kine", "À quelle fréquence l'hygiène du nez au minimum ?", ["Matin et soir"], ["1 fois par mois", "Jamais", "Uniquement en été"], "rc_pedia"),
      q("m76", "kine", "Le drainage bronchique, selon le cours PATHO RESPI :", ["préserve la fonction respiratoire uniquement chez le muco"], ["diminue la fréquence des infections chez tous", "guérit la maladie", "est inutile chez le muco"], "rc_patho"),
      q("m77", "kine", "Quelles techniques les fiches de KR indiquent-elles dans la mucoviscidose ? (plusieurs réponses)", ["Drainage autogène", "ACBT", "ELTGOL"], ["Drainage postural tête en bas chez le bébé"], "rc_techkr"),
      q("m78", "kine", "Quels points d'éducation pour les parents ? (plusieurs réponses)", ["Lavage du nez et des mains", "Hydratation", "Prise correcte des médicaments", "Pas de tabac"], ["Supprimer toute activité physique"], "rc_cr250313"),
      q("m79", "kine", "Quels sports RESPI PEDIA conseille-t-il ? (plusieurs réponses)", ["Sports d'endurance sans impact", "Sports utilisant les MS (ex. handball)"], ["Apnée en profondeur"], "rc_pedia"),
      q("m80", "pieges", "Quels signes doivent faire suspecter une exacerbation ? (plusieurs réponses)", ["Fièvre et crachats plus abondants ou colorés", "Chute de la SpO2", "Perte de poids"], ["Amélioration de l'appétit"], "rc_muco"),
      q("m81", "pieges", "Le seuil du test de la sueur diffère entre les supports. Lesquels sont cités ? (plusieurs réponses)", ["&gt; 60 mEq/L (PATHO RESPI)", "&gt; 59 mmol/L (synthèse, CR 13/03/2025)"], ["&gt; 5 mmol/L", "&gt; 200 mEq/L"], "rc_cr250313")
    ],
    patients: [
      { id: "rc_pm1", nom: "Emma, 12 ans · mucoviscidose, suivi en cabinet (cas inventé)", origine: "invente", src: "rc_muco", desc: "Fine, toux grasse le matin, début de cyphose, fatiguée.", attrs: { toux: true, fatigue: true, flexion: true } },
      { id: "rc_pm2", nom: "Nourrisson muco de 8 mois · désencombrement (cas inventé)", origine: "invente", src: "rc_cr250313", desc: "Encombré, RGO.", attrs: { bebe: true, toux: true } }
    ],
    cas: [
      { id: "rc_cm1", origine: "invente", src: ["rc_muco", "rc_pedia", "rc_cr250313"], patient: "rc_pm1", titre: "Adolescente muco en exacerbation débutante (cas inventé)",
        fiche: "Emma, 12 ans, mucoviscidose ; kiné quotidienne à domicile. Depuis 3 jours, crachats plus abondants, fatigue, a arrêté le handball.",
        etapes: [
          anam([A("Crachats : quantité, couleur ?", "Plus abondants, verdâtres.", 1), A("Fièvre ?", "37,9 °C.", 1), A("Aérosols et horaires ?", "RhDNase le matin, puis kiné ; antibiotique inhalé.", 1), A("Hydratation ?", "Boit peu depuis 3 jours.", 1), A("Poids ?", "A perdu 1 kg.", 1), A("Dernier ECBC (germe) ?", "<i>Pseudomonas</i> connu.", 2), A("Pointure ?", "Inutile.", 3)]),
          bilA([B("Paramètres vitaux", "SpO2 94 %, FR 22, T° 37,9 °C.", true), B("Auscultation", "Crépitants aux bases (dégradation : auscultation justifiée).", true), Bt("DEP", "Plus bas que sa meilleure valeur.", true, ["rc_dep"]), B("Morphostatique", "Début d'hypercyphose.", true), B("Test d'effort maximal aujourd'hui", "Pas en exacerbation.", false)]),
          obj("rc_muco", [C("Désencombrer (augmenter les séances, jusqu'à 5-6 h/j en surinfection)", true), C("Hydrater", true), C("Prévenir le médecin (exacerbation probable)", true), C("Reprendre l'activité physique dès que possible", true), C("Arrêter les aérosols", false)]),
          ttt("rc_muco", [C("Drainage autogène après la RhDNase", true), C("PEP oscillante (flutter)", true), C("Exercices d'ouverture et étirements de la chaîne antérieure (cyphose)", true), C("Drainage postural tête en bas prolongé", false, "RGO, hypoxie : à éviter.")]),
          lec(`<p>Cas inventé à partir de la synthèse Mucoviscidose, de RESPI PEDIA et du CR 13/03/2025.</p>`)
        ] },
      { id: "rc_cm2", origine: "invente", src: ["rc_cr250313", "rc_muco"], patient: "rc_pm2", titre: "Nourrisson muco avec RGO (cas inventé)",
        fiche: "Nourrisson de 8 mois, mucoviscidose dépistée à J3, encombré, RGO. Les parents demandent comment faire à la maison.",
        etapes: [
          ttt("rc_muco", [C("Drainage autogène assisté (bouncing sur ballon)", true), C("Lavage du nez avant les repas et le coucher", true), C("Éducation des parents : mains, matériel, hydratation, chambre 18-20 °C", true), C("Postures déclives tête en bas", false, "RGO.")]),
          lec(`<p>Cas inventé : le RGO est fréquent (30 %) et oriente vers le drainage autogène plutôt que les postures déclives.</p>`)
        ] }
    ]
  };

  S("rc_cr250327", "CR MSP respi 27/03/2025 : cas cliniques (détresse hypercapnique post-hystérectomie chez une obèse)", RB + "Notes de cours MSP 2024-25 › 25.03.27_Groupe C_ Cas cliniques.pdf", "CR années précédentes");
  // =====================================================================
  // FICHE 4 : DDB ET PATHOLOGIES RESTRICTIVES / HYPOVENTILATION
  // =====================================================================
  const ficheAutres = {
    id: "rc_autres", cell: "respi", titre: "Bronchiectasies (DDB), syndromes restrictifs, fibrose, SAOS et obésité-hypoventilation", court: "DDB et restrictif",
    statut: "Contenu tiré du cours PATHO RESPI, de la physiologie de M. Crombin, du cours de réa (Examens-Bilans), des CR 13/03, 17/04 et 27/03/2025 et du mini-cas de fin de cours ; le cas de fibrose ne contient pas de prise en charge dans les notes.",
    resume: [
      "<b>Bronchiectasies (DDB)</b> : dilatation <b>irréversible</b> des bronches ; bronchorrhée (100-125 mL/j), hémoptysie, atélectasie (lobe moyen) ; scanner « en canon de fusil ».",
      "DDB : drainage bronchique +++ (auto-drainage toutes les 2-3 h) ; pas d'antibiotique systématique sauf pyocyanique ou surinfections répétées.",
      "<b>Syndrome restrictif</b> = <b>CPT diminuée</b> (pas un Tiffeneau bas) : causes pariétales (scoliose), pleurales, pulmonaires (fibrose), musculaires, cardiaques, abdominales (obésité, chirurgie, ascite).",
      "Pneumopathies infiltratives et <b>FPI</b> : restrictif + DLCO basse, hypoxémie à l'effort, crépitants secs, hippocratisme ; FPI : survie ≈ 2,5 ans.",
      "<b>Sarcoïdose</b> : granulomatose d'origine inconnue, sujet jeune non fumeur ; atteinte cardiaque = red flag ; souvent rémission spontanée.",
      "Fibrose pleurale : plèvre épaissie qui empêche le poumon de s'ouvrir ; souvent après pneumothorax ou pleurésie.",
      "<b>SAOS</b> : apnées/hypopnées obstructives nocturnes ; <b>SOH (Pickwick)</b> : PaCO2 diurne élevée chez l'obèse, découvert lors d'une décompensation ; traitement CPAP ou VNI.",
      "Obèse : atélectasie compressive des bases ; <b>verticaliser</b> (fauteuil, marche) avant même de toucher la VNI ; prudence avec l'O2 (hypercapnie).",
      "Restrictif : exercices inspiratoires à haut volume (spirométrie incitative, EDIC, pause télé-inspiratoire), mobilité thoracique ; pente de BiPAP plus douce."
    ],
    pro: [
      { id: "ddb", titre: "1. Bronchiectasies (dilatation des bronches)", src: ["rc_patho", "rc_scaillet", "rc_techkr"], html: `
<p><b>Définition</b> : dilatation <b>irréversible</b> des bronches secondaire à une altération de leur paroi. <b>Cercle vicieux</b> : la bronche ne se contracte plus à la toux, les résistances sont insuffisantes pour mobiliser les sécrétions vers le pharynx → stagnation → surinfection → inflammation qui lèse l'épithélium et détruit l'escalator mucociliaire.</p>
<ul>
<li>Conséquences : cicatrice fibreuse péribronchique (moins d'échanges) ; destruction de l'escalator (métaplasie) ; <b>surinfection</b> ; destruction du cartilage et du parenchyme = <b>dyskinésie bronchique</b> (la bronche s'écrase si la pression augmente) ; hypervascularisation de la paroi (risque de saignement).</li>
<li>Clinique : <b>bronchorrhée</b> de 100 à 125 mL/j (handicap social ; bronchorrhée = plus de 100 mL/j), crachats parfois fétides, <b>hémoptysie</b> (massive si &gt; 100 mL/j : urgence), atélectasie segmentaire (le <b>lobe moyen</b> est le plus fréquent).</li>
<li>Scanner : image en « <b>canon de fusil</b> » (bronche plus grande que le vaisseau qui l'accompagne).</li>
<li>Traitement : <b>drainage bronchique +++</b>, auto-drainage toutes les 2-3 h ; ACBT indiquée (fiches de KR) ; drainage postural possible ; pas d'antibiotique systématique, sauf <i>Pseudomonas</i> (pyocyanique, qui « fait cracher bleu ») et surinfections répétées symptomatiques.</li>
</ul>
<p>Le détail des techniques est dans la fiche « Techniques de désencombrement ».</p>` },
      { id: "restr", titre: "2. Syndrome restrictif : définition et causes", src: ["rc_patho", "rc_cr250313", "rc_crombin", "rc_bk2"], html: `
<p><b>Syndrome restrictif</b> : <b>diminution de la capacité pulmonaire totale</b> (c'est la CPT qui le définit, pas le Tiffeneau, qui reste normal car VEMS et CV baissent ensemble), due à une perte de compliance ou à une limitation de l'expansion. Conséquence : hypoventilation alvéolaire ; les territoires moins bien ventilés peuvent s'atélectasier. Mécanisme d'hypercapnie : hypoventilation alvéolaire.</p>
${T([
  ["Paroi thoracique", "Scoliose, cyphoscoliose grave, hypercyphose, spondylarthrite ankylosante ; atteinte des côtes"],
  ["Plèvre", "Pleurésie, pachypleurite (hémothorax, tuberculose, amiante), fibrose pleurale"],
  ["Poumon", "Pneumopathie interstitielle, fibrose (recul élastique trop élevé, compliance basse, CPT abaissée, CRF petite)"],
  ["Muscles", "Myopathie (CPT abaissée, VR augmenté car expirateurs insuffisants) ; atteinte du nerf phrénique (bloc d'une chirurgie d'épaule)"],
  ["Cœur", "Œdème pulmonaire (perte d'élastance), cardiomégalie"],
  ["Abdomen", "Obésité (compression du diaphragme), ascite, chirurgie abdominale en déclive, gaine"],
  ["Autres (CR 13/03/2025)", "Douleur, contentions, cicatrices, anesthésie générale ; la BPCO peut être « mixte obstructive et restrictive »"]
], ["Origine", "Exemples"])}` },
      { id: "fibrose", titre: "3. Fibrose pulmonaire, pneumopathies infiltratives, sarcoïdose, fibrose pleurale", src: ["rc_patho", "rc_crombin", "rc_fincours", "rc_med"], html: `
<p><b>Pneumopathies infiltratives diffuses</b> : épaississement diffus du poumon ; dyspnée d'effort puis progressive ; opacités pulmonaires diffuses ; <b>déficit restrictif et baisse de la DLCO</b> (épaississement de la membrane alvéolo-capillaire) → <b>hypoxémie à l'effort</b>.</p>
<p><b>Fibrose pulmonaire idiopathique (FPI)</b> : évolutive (survie ≈ 2,5 ans), prédominance masculine, évolue par poussées ; plaies alvéolaires et cicatrisation anormale (fibrose collagène) ; dyspnée, <b>toux sèche</b>, <b>râles crépitants</b> (fins, aux bases), <b>hippocratisme digital</b>, syndrome restrictif avec DLCO abaissée. Compliance diminuée : pression plateau élevée en ventilation (poumon raide). Médicament à connaître : l'amiodarone (Cordarone) à haute dose peut donner une alvéolite puis une fibrose.</p>
<p><b>Sarcoïdose</b> : granulomatose d'étiologie inconnue ; sujet jeune, plus fréquente chez les non-fumeurs ; tous les organes (bronche : toux sèche ; peau ; foie ; œil : attention cécité ; muscle ; <b>cœur : drapeau rouge</b>) ; forte fatigue, érythème noueux ; diagnostic : granulome et exclusion d'une autre cause ; non traitée (rémission spontanée) sauf atteinte systémique (œil, cœur, SNC).</p>
<p><b>Fibrose pleurale diffuse</b> : tissu cicatriciel qui épaissit la plèvre et empêche le poumon de s'ouvrir ; atélectasie ronde à la radio ; insuffisance respiratoire restrictive ; généralement secondaire à un pneumothorax ou une pleurésie.</p>
${H("en kiné, la fibrose se traite surtout par la réadaptation à l'effort avec O2 adapté à la désaturation d'effort, le travail de la mobilité thoracique et des exercices ventilatoires lents ; tes notes ne donnent pas de prise en charge pour le mini-cas de fibrose.")}` },
      { id: "sas", titre: "4. SAOS et syndrome obésité-hypoventilation (Pickwick)", src: ["rc_patho", "rc_exabil", "rc_cr250417", "rc_cr250327", "rc_cr241205", "rc_scaillet"], html: `
<ul>
<li><b>SAOS</b> : répétition d'apnées et d'hypopnées obstructives pendant le sommeil avec retentissement symptomatique (somnolence diurne) ; la PCO2 peut rester élevée le jour. Traitement : <b>CPAP</b> (maintient les voies aériennes ouvertes). Une patiente du rapport de stage a mal toléré la CPAP (aérophagie, assèchement) et a eu une prothèse d'avancée mandibulaire. Les génio-glosse et génio-hyoïdien avancent la langue et diminuent les résistances.</li>
<li><b>Syndrome obésité-hypoventilation (SOH), ou syndrome de Pickwick</b> : élévation de la PaCO2 <b>diurne</b> chez l'obèse ; IRC chez un obèse <b>sans pathologie respiratoire</b> ; souvent diagnostiqué lors d'une première décompensation (soins intensifs) ; l'IRC entraîne une insuffisance cardiaque droite ; risque d'hypoventilation → hypercapnie → coma. Traitement : CPAP ou VNI (BiPAP).</li>
<li><b>O2</b> : le SOH figure parmi les contre-indications relatives de l'O2 non titré (risque d'hypercapnie, comme chez le BPCO).</li>
<li><b>Atélectasie compressive de l'obèse</b> : la masse abdominale repousse le diaphragme, la pression pleurale des bases devient positive : les bases sont moins ventilées, surtout couché et après une chirurgie en Trendelenburg.</li>
</ul>
<p><b>Rôle du kiné</b> (CR 17/04/2025, 27/03/2025, 12/11/2026) : <b>verticaliser au maximum</b> (fauteuil, bord de lit, marche) <b>avant même de toucher aux réglages de la VNI</b> : la masse abdominale redescend, la pression pleurale redevient négative, les bases ventilent ; mobilisation active (augmente la ventilation minute et agit sur la PCO2) ; surveiller la SpO2 au fauteuil et augmenter l'O2 si besoin ; chez l'intubé : mobilisation, contrôle des pressions (plateau &lt; 30).</p>` },
      { id: "kine", titre: "5. Bilans et traitement kiné des restrictifs", src: ["rc_cr250313", "rc_recap", "rc_cr241205", "rc_postop", "rc_bk2", "rc_vm1911"], html: `
<ul>
<li><b>Bilans</b> : constat (déformations thoraciques : scoliose, cyphose, carène, entonnoir ; obésité ; gaine abdominale), paramètres vitaux et O2, auscultation (hypoventilation des bases), pattern (superficiel, FR élevée), ampliation thoracique (périmétrie), spirométrie incitative, gazométrie (hypercapnie ?), radio (coupoles surélevées, atélectasies), tolérance à l'effort (désaturation d'effort dans la fibrose).</li>
<li><b>Scoliose grave hypoventilante</b> (cas de cabinet) : travail de la mobilité thoracique, prise en charge de la scoliose, <b>travail ventilatoire à haut volume en insistant sur la phase inspiratoire</b>.</li>
<li><b>Exercices inspiratoires</b> : spirométrie incitative (bon exercice ; pas de bulling car on veut favoriser l'inspiration), EDIC avec le poumon atélectasié en supralatéral, pause télé-inspiratoire, CPAP (recrutement alvéolaire à environ 5 cmH2O, 3 × 30 min/j en post-opératoire).</li>
<li><b>Atélectasie qui s'aggrave de jour en jour</b> (CR 05/12/2024) : mettre au fauteuil ; exercice physique pour recruter plus de territoires.</li>
<li><b>VNI</b> : pente (rampe) plus faible dans le syndrome restrictif et chronique pour laisser le temps au poumon de se déformer.</li>
<li>Ventilation invasive : une pression plateau élevée signe une compliance basse (fibrose, SDRA).</li>
</ul>` }
    ],
    qcm: [
      q("o1", "ddb", "Les bronchiectasies sont une dilatation des bronches :", ["irréversible"], ["toujours réversible sous bronchodilatateur", "transitoire de 48 h", "du nouveau-né uniquement"], "rc_patho"),
      q("o2", "ddb", "Quels éléments font partie du cercle vicieux des bronchiectasies ? (plusieurs réponses)", ["Stagnation des sécrétions", "Surinfection", "Destruction de l'escalator mucociliaire"], ["Hyperproduction de surfactant"], "rc_patho"),
      q("o3", "ddb", "Quelle bronchorrhée cite le cours PATHO RESPI ?", ["100 à 125 mL/j"], ["1 à 2 mL/j", "2 L/j", "Aucune"], "rc_patho"),
      q("o4", "ddb", "Quel lobe est le plus souvent atélectasié dans les bronchiectasies ?", ["Le lobe moyen"], ["Le lobe supérieur gauche", "La lingula seulement", "Aucun"], "rc_patho"),
      q("o5", "ddb", "Quelle image donne le scanner ?", ["Image en « canon de fusil »"], ["Image en « verre dépoli » uniquement", "Image en « aile de papillon »", "Image en « cœur en goutte »"], "rc_patho"),
      q("o6", "ddb", "À quelle fréquence l'auto-drainage dans les bronchiectasies ?", ["Toutes les 2-3 h"], ["1 fois par semaine", "1 fois par mois", "Jamais"], "rc_patho"),
      q("o7", "ddb", "Quand donner un antibiotique dans les bronchiectasies ? (plusieurs réponses)", ["Infection à Pseudomonas (pyocyanique)", "Surinfections répétées symptomatiques"], ["Systématiquement pour tout crachat purulent"], "rc_patho"),
      q("o8", "ddb", "Pourquoi la bronche s'écrase-t-elle dans les bronchiectasies ?", ["Dyskinésie bronchique : cartilage et parenchyme détruits"], ["Excès de cartilage", "Hypertrophie du muscle lisse", "Excès de surfactant"], "rc_patho"),
      q("o9", "ddb", "Pourquoi l'hémoptysie est-elle fréquente ?", ["Hypervascularisation de la paroi bronchique"], ["Thrombopénie constante", "Excès d'O2", "Fracture costale"], "rc_patho"),
      q("o10", "ddb", "L'ACBT dans la bronchectasie est :", ["indiquée"], ["contre-indiquée", "dangereuse", "inutile"], "rc_techkr"),
      q("o11", "ddb", "Une hémoptysie massive correspond à :", ["plus de 100 mL/j : urgence"], ["1 mL/j", "un filet de sang une fois", "5 mL par an"], "rc_patho"),
      q("o20", "restr", "Le syndrome restrictif se définit par :", ["une CPT diminuée"], ["un Tiffeneau &lt; 0,70", "un DEP variable", "un VR augmenté seul"], "rc_patho"),
      q("o21", "restr", "Dans un syndrome restrictif, le Tiffeneau est :", ["normal (VEMS et CV baissent ensemble)"], ["très abaissé", "toujours &lt; 0,50", "impossible à calculer"], "rc_bk2"),
      q("o22", "restr", "Quelles causes de restriction sont pariétales ? (plusieurs réponses)", ["Scoliose", "Spondylarthrite ankylosante", "Hypercyphose"], ["Fibrose pulmonaire idiopathique"], "rc_patho"),
      q("o23", "restr", "Dans une myopathie, quel profil volumétrique ?", ["CPT abaissée, VR augmenté"], ["CPT augmentée, VR abaissé", "Tout normal", "CPT et VR augmentés"], "rc_patho"),
      q("o24", "restr", "Quelles causes abdominales de restriction ? (plusieurs réponses)", ["Obésité", "Ascite", "Chirurgie abdominale en déclive"], ["Constipation simple d'un jour"], "rc_patho"),
      q("o25", "restr", "Quel mécanisme d'hypercapnie prédomine dans le restrictif ?", ["L'hypoventilation alvéolaire"], ["L'espace mort", "Le shunt cardiaque", "La polyglobulie"], "rc_scaillet"),
      q("o26", "restr", "Selon le CR 13/03/2025, la BPCO peut être une pathologie :", ["mixte obstructive et restrictive"], ["uniquement restrictive", "purement cardiaque", "neurologique"], "rc_cr250313"),
      q("o27", "restr", "Une chirurgie d'épaule sous bloc peut donner une restriction par :", ["paralysie du nerf phrénique"], ["fracture de côte", "pneumothorax systématique", "allergie"], "rc_cr250313"),
      q("o28", "restr", "Dans la fibrose, la CRF est :", ["petite"], ["très grande", "infinie", "inchangée"], "rc_crombin"),
      q("o30", "fibrose", "Quelles caractéristiques de la FPI cite le cours ? (plusieurs réponses)", ["Toux sèche", "Râles crépitants", "Hippocratisme digital", "DLCO abaissée"], ["Bronchorrhée de 100 mL/j"], "rc_patho"),
      q("o31", "fibrose", "Quelle survie le cours donne-t-il pour la FPI ?", ["≈ 2,5 ans"], ["≈ 25 ans", "≈ 2 mois", "Normale"], "rc_patho"),
      q("o32", "fibrose", "Pourquoi le patient infiltratif désature-t-il à l'effort ?", ["Membrane alvéolo-capillaire épaissie : DLCO basse"], ["Air trapping majeur", "Bronchospasme", "Excès d'O2"], "rc_patho"),
      q("o33", "fibrose", "Mme S. (FPI) désature à 85 % au 6MWT sous O2 2 L/min. Que montre ce résultat ?", ["Une hypoxémie d'effort typique des pneumopathies infiltratives"], ["Une BPCO", "Un asthme d'effort", "Un résultat normal"], "rc_fincours"),
      q("o34", "fibrose", "La sarcoïdose touche plutôt :", ["le sujet jeune non fumeur"], ["le fumeur de 80 ans", "le nourrisson", "uniquement la femme enceinte"], "rc_patho"),
      q("o35", "fibrose", "Quelle atteinte de la sarcoïdose est un drapeau rouge ?", ["L'atteinte cardiaque"], ["L'érythème noueux", "La fatigue", "La toux sèche"], "rc_patho"),
      q("o36", "fibrose", "Traite-t-on toujours la sarcoïdose ?", ["Non : rémission spontanée fréquente, traitement si atteinte systémique (œil, cœur, SNC)"], ["Oui, toujours par antibiotique", "Oui, par greffe", "Oui, par drainage"], "rc_patho"),
      q("o37", "fibrose", "La fibrose pleurale diffuse est souvent secondaire à :", ["un pneumothorax ou une pleurésie"], ["un asthme", "une sinusite", "une entorse"], "rc_patho"),
      q("o38", "fibrose", "Quel médicament peut provoquer une fibrose à haute dose ?", ["L'amiodarone (Cordarone)"], ["Le paracétamol", "Le salbutamol", "La vitamine D"], "rc_scaillet"),
      q("o39", "fibrose", "Quelle image radio donne la fibrose pleurale ?", ["Une atélectasie ronde"], ["Un cœur en goutte", "Une hyperclarté", "Une bulle d'emphysème"], "rc_patho"),
      q("o40", "sas", "Le SAOS se caractérise par :", ["des apnées et hypopnées obstructives répétées pendant le sommeil"], ["une obstruction permanente diurne", "une toux grasse", "une fibrose"], "rc_patho"),
      q("o41", "sas", "Le syndrome obésité-hypoventilation se définit par :", ["une PaCO2 diurne élevée chez l'obèse sans autre pathologie respiratoire"], ["une SpO2 normale la nuit", "une hypocapnie", "un asthme allergique"], "rc_patho"),
      q("o42", "sas", "Quel autre nom porte le SOH ?", ["Syndrome de Pickwick"], ["Syndrome de Widal", "Syndrome de Pancoast", "Syndrome de Horner"], "rc_exabil"),
      q("o43", "sas", "Quand le SOH est-il souvent diagnostiqué ?", ["Lors d'une première décompensation, aux soins intensifs"], ["À la naissance", "Lors d'un test de la sueur", "Jamais"], "rc_exabil"),
      q("o44", "sas", "Quel traitement du SAOS ?", ["CPAP"], ["Drainage postural", "Bulling", "Corticoïdes oraux seuls"], "rc_patho"),
      q("o45", "sas", "Pourquoi l'O2 doit-il être titré dans le SOH ?", ["Risque d'hypercapnie et de coma"], ["Risque d'hypocapnie", "Il n'y a aucun risque", "Risque d'hypoglycémie"], "rc_exabil"),
      q("o46", "sas", "Patiente obèse en réa sous VNI : que faire en premier selon le CR 17/04/2025 ?", ["La verticaliser au fauteuil avant même de toucher aux paramètres VNI"], ["Monter l'IPAP à 30", "La coucher à plat", "Augmenter la FiO2 à 100 % sans autre geste"], "rc_cr250417"),
      q("o47", "sas", "Pourquoi verticaliser l'obèse ? (plusieurs réponses)", ["La masse abdominale redescend", "La pression pleurale des bases redevient négative"], ["Pour augmenter la pression abdominale", "Pour diminuer la ventilation des bases"], "rc_cr250327"),
      q("o48", "sas", "Pourquoi une chirurgie du petit bassin favorise-t-elle l'atélectasie ?", ["Position tête en bas (Trendelenburg) : les viscères compriment les bases"], ["Parce qu'elle dure 5 min", "Parce qu'elle est faite debout", "Elle ne la favorise pas"], "rc_cr250417"),
      q("o49", "sas", "Le SOH peut entraîner :", ["une insuffisance cardiaque droite"], ["une hypertrophie musculaire", "une hyperventilation chronique", "une alcalose"], "rc_exabil"),
      q("o50", "kine", "Chez un patient scoliotique grave hypoventilant, on travaille surtout :", ["à haut volume, en insistant sur la phase inspiratoire"], ["en expiration forcée répétée", "en apnée prolongée", "uniquement en relaxation"], "rc_recap"),
      q("o51", "kine", "Pourquoi éviter le bulling dans l'atélectasie ?", ["On veut favoriser les exercices inspiratoires, pas expiratoires"], ["Parce qu'il est trop facile", "Parce qu'il est contre-indiqué chez l'enfant seul", "Il est recommandé"], "rc_cr241205"),
      q("o52", "kine", "Quelle pente de BiPAP en syndrome restrictif ?", ["Plus faible, pour laisser le temps au poumon de se déformer"], ["Maximale", "Nulle", "Peu importe"], "rc_vm1911"),
      q("o53", "kine", "Quels paramètres de CPAP en post-opératoire cite BK2 ?", ["≈ 5 cmH2O, 3 × 30 min/j"], ["25 cmH2O en continu", "1 cmH2O 1 min/semaine", "15 cmH2O 24 h/24"], "rc_bk2"),
      q("o54", "kine", "Une pression plateau élevée en ventilation signe :", ["une compliance basse (poumon raide : fibrose, SDRA)"], ["des résistances élevées seules", "une fuite", "un poumon normal"], "rc_vm1911"),
      q("o55", "kine", "Que faire contre une atélectasie qui s'aggrave chaque jour ? (plusieurs réponses)", ["Mettre au fauteuil", "Exercice physique pour recruter des territoires", "Spirométrie incitative"], ["Repos strict au lit à plat"], "rc_cr241205")
    ],
    patients: [
      { id: "rc_po1", nom: "Mme S., 55 ans · fibrose pulmonaire idiopathique, O2 2 L/min (mini-cas de fin de cours)", origine: "cours", src: "rc_fincours", desc: "Dyspnée croissante, difficulté à marcher et à se pencher ; crépitants fins aux bases.", attrs: { o2: "lunettes", dyspnee: true, fatigue: true } },
      { id: "rc_po2", nom: "Femme de 68 ans, 165 kg · obésité-hypoventilation en réa (CR 17/04/2025)", origine: "cours", src: "rc_cr250417", desc: "Semi-assise, masque à O2 5 L/min, érysipèle des MI.", attrs: { o2: "masque", dyspnee: true, fatigue: true, oedeme: ["molletD", "molletG"] } },
      { id: "rc_po3", nom: "Patiente obèse née en 1959 · détresse hypercapnique après hystérectomie (CR 27/03/2025)", origine: "cours", src: "rc_cr250327", desc: "Semi-assise, masque, déambulateur, ne se lève plus seule ; jambes douloureuses (érysipèle).", attrs: { o2: "masque", dyspnee: true, aide: "deamb", douleurs: [{ zone: "molletD", type: "inflammatoire", eva: 4 }, { zone: "molletG", type: "inflammatoire", eva: 4 }] } },
      { id: "rc_po4", nom: "Adulte avec scoliose grave hypoventilante · cabinet (cas de cours)", origine: "cours", src: "rc_recap", desc: "Thorax asymétrique, respiration superficielle.", attrs: { dyspnee: true, flexion: true } }
    ],
    cas: [
      { id: "rc_co1", origine: "cours", src: ["rc_fincours"], patient: "rc_po1", titre: "Mme S., 55 ans : fibrose pulmonaire idiopathique (mini-cas de fin de cours)",
        fiche: "Mme S., 55 ans, FPI ; dyspnée croissante depuis plusieurs mois ; difficulté à marcher et à se pencher ; O2 à domicile 2 L/min ; aérosolthérapie 2 fois par jour.",
        etapes: [
          bilA([B("Auscultation", "Crépitants fins aux bases.", true), B("Spirométrie", "CV à 60 % des valeurs prédites : restrictif.", true), Bt("6MWT avec SpO2", "Désaturation à l'effort (SpO2 85 %).", true, ["rc_tm6"]), B("Test de réversibilité au salbutamol", "Hors sujet : ce n'est pas une obstruction.", false)]),
          obj("rc_patho", [C("Améliorer la tolérance à l'effort avec O2 adapté", true), C("Diminuer la dyspnée dans les AVJ", true), C("Entretenir la mobilité thoracique", true), C("Guérir la fibrose par le désencombrement", false, "La FPI est évolutive ; pas d'encombrement décrit.")]),
          lec(`<p>Le mini-cas ne donne aucune prise en charge : les objectifs proposés sont tirés du chapitre (complément). Retiens le profil : restrictif (CV 60 %), crépitants fins, désaturation d'effort (DLCO basse).</p>`)
        ] },
      { id: "rc_co2", origine: "cours", src: ["rc_cr250417"], patient: "rc_po2", titre: "Femme de 68 ans, 165 kg : obésité-hypoventilation en réa (CR 17/04/2025)",
        fiche: "Femme de 68 ans admise en réa cette nuit ; paramètres stables ; masque à O2 5 L/min ; 165 kg pour 1,60 m ; semi-assise, sonde urinaire, éveillée ; pas d'O2 à domicile. De quoi souffre-t-elle ?",
        etapes: [
          anam([A("Antécédent récent ?", "Hystérectomie le 31 janvier, tête inclinée vers le bas pendant l'opération : atélectasie compressive.", 1), A("Complication ?", "Érysipèle des MI.", 2), A("O2 à domicile ?", "Non.", 1)]),
          ttt("rc_cr250417", [C("Lever la VNI, ausculter (bases peu ventilées)", true), C("Mettre au fauteuil (verticaliser) avant de toucher aux paramètres VNI", true), C("Si intubée ensuite : mobilisation, contrôle des pressions (plateau &lt; 30)", true), C("Coucher la patiente à plat pour la reposer", false)]),
          lec(`<p>Diagnostic : syndrome d'hypoventilation de l'obèse. Évolution : après le fauteuil, O2 réduit, lunettes, gazométrie améliorée ; dans la nuit détérioration → intubation ; 2 tentatives d'extubation ratées puis extubation réussie au fauteuil ; peu après, elle marche seule dans le service.</p>`)
        ] },
      { id: "rc_co3", origine: "cours", src: ["rc_cr250327"], patient: "rc_po3", titre: "Détresse respiratoire hypercapnique après hystérectomie chez une obèse (CR 27/03/2025)",
        fiche: "Patiente née le 19/05/1959, détresse respiratoire subaiguë hypercapnique après une hystérectomie laparoscopique (31/01/25). Obésité.",
        etapes: [
          anam([A("Antécédents ?", "Obésité, PTH bilatérale, diabète, laminectomie, adénocarcinome de l'endomètre, érysipèle bilatéral ; oligurie sous Lasix.", 1), A("Sommeil ?", "Mauvais, hypersomnolence diurne.", 1), A("Autonomie ?", "Déambulateur, ne se lève plus du lit sans aide ; maison sans étage, mari, aide-ménagère et infirmière.", 1), A("Tabac ?", "Non.", 2)]),
          bilA([B("Conscience", "15/15.", true), B("Paramètres vitaux", "SpO2 96 % sous 2 L, FC 120-130, FR 22, PAM 73 (basse).", true), B("Gazométries", "Minuit sous VNI : pH 7,19, PaCO2 73, PaO2 64, HCO3- 31 ; 13 h sans masque : pH 7,31, PaCO2 53, PaO2 69, HCO3- 27.", true), B("Auscultation", "Hypoventilation attendue (bases) et encombrement.", true), B("Douleur", "Jambes (érysipèle) 4/10.", true)]),
          ttt("rc_cr250327", [C("BiPAP", true), C("Mise au fauteuil avec l'accord du médecin, vérifier la SpO2 au fauteuil", true), C("Exercices actifs ; verticaliser pour ventiler les bases", true), C("Rester couchée en Trendelenburg", false)]),
          lec(`<p>Détresse due à l'obésité et à l'opération (anesthésie, relâchement musculaire, Trendelenburg, CO2 insufflé). Questions du cours : « que se passe-t-il couchée ? », médicaments à connaître (Lasix, Lysomucil, noradrénaline, budésonide, Augmentin, Biclar).</p>`)
        ] },
      { id: "rc_co4", origine: "cours", src: ["rc_cr250313", "rc_recap"], patient: "rc_po4", titre: "Scoliose grave hypoventilante en cabinet (CR 13/03/2025, RECAP)",
        fiche: "Patient avec une scoliose grave qui hypoventile, adressé en cabinet.",
        etapes: [
          ttt("rc_cr250313", [C("Travail de la mobilité thoracique", true), C("Prise en charge de la scoliose", true), C("Travail ventilatoire à haut volume, en insistant sur la phase inspiratoire", true), C("Expirations forcées répétées", false)]),
          lec(`<p>Restrictif pariétal : CPT diminuée ; on ouvre le thorax et on favorise l'inspiration (spirométrie incitative, pause télé-inspiratoire).</p>`)
        ] }
    ]
  };

  // =====================================================================
  // FICHE 5 : CANCER DU POUMON ET CHIRURGIE THORACIQUE
  // =====================================================================
  const ficheCancer = {
    id: "rc_cancer", cell: "respi", titre: "Cancer du poumon et chirurgie thoracique", court: "Cancer et thorax",
    statut: "Contenu tiré du cours PATHO RESPI (néoplasie), de la synthèse du cours de réa (drains, lobectomie), de BK2 et de la fiche Spécificité post-op, et des notes de cours (lobectomie 04/04, oncologie 18/04, adénocarcinome 28/03). Les notes ne détaillent ni les types histologiques ni la prise en charge oncologique ; le cas du 18/04 s'arrête avant les objectifs.",
    resume: [
      "Signes : souvent asymptomatique ; toux qui change, <b>hémoptysie</b> (consultation systématique), sibilance unilatérale.",
      "Envahissement : stridor, dysphonie (récurrent gauche), <b>Claude Bernard-Horner</b> (ptosis, myosis), hoquet (phrénique), <b>syndrome cave supérieur</b>, dysphagie ; <b>Pancoast-Tobias</b> (plexus brachial, faux « mal d'épaule »).",
      "TNM : T = tumeur (T4 = envahissement d'organe), N = ganglion, M = métastase.",
      "Lobectomie : 2 drains (air en haut, liquide en bas) ; pneumonectomie : pas de drain ; bullage du Pleurevac arrêté + radio = poumon accolé.",
      "Facteurs de risque opératoires : âge &gt; 60 ans, obésité, dénutrition, BPCO (×3-5), tabac (arrêt ≥ 8 semaines), durée &gt; 3 h, anesthésie générale, incision proche du diaphragme.",
      "Post-op : J0 fauteuil selon douleur, exercices inspiratoires, toux protégée ; J1 marche ; ensuite désencombrement ciblé (AFE, ELTGOL).",
      "Au cabinet : adhérences cicatricielles (restrictif), hypoventilation (EDIC), tests sous-maximaux (lever de chaise, step).",
      "Oncologie en détresse : CPAP si hypoxémie persistante ; ROX &lt; 4,88 = intubation (avec la clinique) ; neutropénie et choc septique possibles."
    ],
    pro: [
      { id: "neo", titre: "1. Néoplasie bronchopulmonaire : signes et extension", src: ["rc_patho", "rc_cr241205", "rc_hors"], html: `
<p><b>Signes dus à la tumeur</b> (cours PATHO RESPI) : souvent <b>asymptomatique</b> ; <b>toux</b> (attention à une <b>modification</b> des symptômes chez un fumeur) ; <b>hémoptysie</b> (consultation systématique ; massive si &gt; 100 mL/j) ; sibilance unilatérale en DD ; atélectasie active (obstruction) ou passive (compression).</p>
${T([
  ["Médiastin", "Stridor, wheezing (compression d'une grosse voie) ; dysphonie (nerf récurrent gauche) ; myosis et ptosis (<b>syndrome de Claude Bernard-Horner</b>, compression orthosympathique homolatérale, avec troubles de la sudation) ; hoquet (nerf phrénique) ; <b>syndrome cave supérieur</b> (tout ce qui est au-dessus est gonflé) ; dysphagie (œsophage)"],
  ["Paroi", "Douleur pleurale ou osseuse ; <b>syndrome de Pancoast-Tobias</b> (cancer de l'apex, du « dôme pulmonaire », qui comprime le plexus brachial : douleur confondue avec une douleur d'épaule)"],
  ["Plèvre", "Épanchement (exsudat), chylothorax (liquide lymphatique lactescent)"]
], ["Envahissement", "Signes"])}
<p><b>TNM</b> : T = taille et extension de la tumeur (T4 = envahissement d'organe) ; N = nœud lymphatique atteint ; M = métastase.</p>
${H("les deux grands groupes sont le cancer bronchique à petites cellules et les cancers non à petites cellules (adénocarcinome, épidermoïde) ; le tabac est le facteur de risque principal. Tes notes ne détaillent pas ces types.")}
<p>Pour le kiné : une douleur d'épaule chez un fumeur, avec ptosis-myosis du même côté, doit faire penser à un Pancoast (red flag : avis médical).</p>` },
      { id: "chir", titre: "2. Chirurgie thoracique : lobectomie, drains, risques", src: ["rc_scaillet", "rc_bk2", "rc_postop", "rc_patho"], html: `
<ul>
<li><b>Lobectomie</b> : on draine le sang et l'air de l'espace libéré (en ouvrant le thorax, le chirurgien crée un pneumothorax qu'il faut vider). Deux drains avec plaies chirurgicales = probablement une lobectomie.</li>
<li><b>Pneumonectomie</b> : pas de drain ; grosse cicatrice latérale sans drain = poumon entier retiré.</li>
<li><b>Drains</b> : physiologiquement, l'<b>air monte</b> (drain du haut) et le <b>liquide descend</b> (drain du bas).</li>
<li><b>Pleurevac</b> : le bullage montre que de l'air est encore aspiré ; l'<b>arrêt du bullage</b> (avec la radio) signifie que le poumon est accolé à la paroi : on retirera le drain. Trop de bulles : fuite ou machine qui ne fonctionne pas. Le témoin d'aspiration est géré par l'infirmière.</li>
</ul>
${W("La synthèse du cours de réa donne d'abord « drain du bas = liquides, drain du haut = gaz », puis l'inverse quelques lignes plus loin. Retiens : air en haut, liquide en bas. Voir REMARQUES.")}
<p><b>Complications respiratoires post-opératoires</b> : atélectasies, <b>hypoventilation (90 %)</b>, encombrement, épanchements, pneumothorax, œdème pulmonaire, infection. Causes : douleur, absence d'inspirations profondes, anesthésie, position chirurgicale ; plus l'incision est proche du diaphragme, plus le risque est grand. Arozullah (2001) : les 3 interventions les plus à risque de pneumonie post-op sont la cure d'anévrisme aortique abdominal, la <b>chirurgie thoracique non cardiaque</b> et la chirurgie abdominale haute.</p>
${T([["Âge &gt; 60 ans", ""], ["Obésité", "Preuve B (Brooks-Brunn 1997)"], ["Dénutrition", "Immunité, contractilité du diaphragme"], ["BPCO", "Risque × 3 à 5 (preuve A, Arozullah 2001)"], ["Tabac", "Moins de complications si arrêt ≥ 8 semaines avant (preuve A, Warner 1984)"], ["Durée &gt; 3 h, CEC, anesthésie générale, site proche du diaphragme", ""]], ["Facteur de risque (BK2)", "Précision"])}
<p><b>CPAP post-opératoire</b> : recrutement alvéolaire à environ 5 cmH2O, 3 × 30 min/j ; efficace sur la récupération et la prévention des complications après chirurgie abdominale et thoracique.</p>` },
      { id: "postop", titre: "3. Kiné après lobectomie : de l'USI au cabinet", src: ["rc_lise0404", "rc_postop", "rc_cr241121", "rc_bk2"], html: `
${T([
  ["J0 (salle de réveil, extubé, drain)", "Restrictif par la douleur : vérifier l'ampliation ; fauteuil selon la douleur (mieux ventiler) ; exercices inspiratoires (risque d'atélectasie) ; exercices d'augmentation des volumes (glaires après l'extubation) ; position qui rend la toux moins douloureuse, appui pour soulager ; pause télé-inspiratoire ; jouer sur le débit et l'interface d'O2"],
  ["J1", "Marche"],
  ["J4", "Désencombrement : AFE (« pas validé mais efficace »), auscultation pour cibler un ELTGOL ; décubitus latéral pour aérer le poumon opéré"],
  ["Cabinet", "Bilan cutané (adhérences cicatricielles qui peuvent donner un syndrome restrictif), auscultation (hypoventilation → EDIC pour ouvrir), bilan musculaire, tests sous-maximaux (lever de chaise, step test), travail fonctionnel"]
], ["Moment", "Prise en charge"])}
<p><b>Principes post-op</b> (pratique simulée 21/11/2024, BK2) : s'appuyer sur les antalgiques ; travail en infradouloureux ; protéger la cicatrice pendant la toux ; spiromètre incitatif (séances pré-op pour apprendre l'appareil et avoir une valeur de départ) ; AFE lentes plutôt que rapides ; verticalisation et marche précoces.</p>
<p>La spécificité de la kiné post-opératoire (abdominale et thoracique) a sa propre fiche ; les techniques de désencombrement aussi.</p>` },
      { id: "onco", titre: "4. Le patient oncologique en détresse respiratoire", src: ["rc_lise1804", "rc_lise2103", "rc_rapinsuf"], html: `
<ul>
<li>Cas du 18/04 (60 ans, oncologie, SAOS, BMI élevé) : conscience d'abord, puis paramètres et auscultation ; encombrement de la bronche souche droite ; AFE en retirant le masque à réservoir au moment d'évacuer et en mettant des lunettes (jusqu'à 15 L/min en urgence) ; gazométrie avec hypoxémie persistante aux lunettes → <b>CPAP</b> (le lendemain FiO2 50 %, PEEP 10, SpO2 90 % : recrutement alvéolaire).</li>
<li>Cas du 28/03 (adénocarcinome pulmonaire droit métastatique, neutropénie, pneumonie bilatérale, CRP 452 = choc septique) : haut débit FiO2 100 %, 60 L/min ; <b>ROX index</b> = (SpO2/FiO2)/FR &lt; 4,88 → intubation, mais la clinique compte (M. Crombin) ; si la SpO2 ne remonte pas après l'intubation : décubitus ventral ; noradrénaline : marbrures, risque de nécrose des pieds.</li>
<li>Rapport de stage (78 ans, néo du plancher buccal, insuffisance respiratoire hypoxémiante) : désaturation au moindre effort, Sadoul 5, TUG 16 s puis SpO2 79 % (2 min 30 pour resaturer : pas de 6MWT), objectifs de confiance, douleur, dyspnée, ampliation, œdème, force, équilibre ; sevrer l'O2 à long terme.</li>
</ul>` }
    ],
    qcm: [
      q("k1", "neo", "Quel signe de cancer bronchique impose une consultation systématique ?", ["L'hémoptysie"], ["Un rhume de 2 jours", "Une crampe du mollet", "Un bâillement"], "rc_patho"),
      q("k2", "neo", "Chez un fumeur, quelle évolution de la toux doit alerter ?", ["Une modification des symptômes habituels"], ["Une toux identique depuis 20 ans", "L'absence de toux après l'arrêt", "Une toux d'effort isolée chez le sportif"], "rc_patho"),
      q("k3", "neo", "Le syndrome de Claude Bernard-Horner associe : (plusieurs réponses)", ["Ptosis", "Myosis", "Troubles de la sudation du même côté"], ["Mydriase", "Exophtalmie"], "rc_patho"),
      q("k4", "neo", "Le syndrome de Pancoast-Tobias correspond à :", ["un cancer de l'apex qui comprime le plexus brachial"], ["un cancer de la base qui comprime le foie", "une infection pleurale", "une embolie"], "rc_patho"),
      q("k5", "neo", "Pourquoi le Pancoast est-il un piège pour le kiné ?", ["La douleur est confondue avec une douleur d'épaule"], ["Il donne une douleur de cheville", "Il est toujours visible", "Il n'existe pas"], "rc_patho"),
      q("k6", "neo", "Quel nerf comprimé donne une dysphonie ?", ["Le nerf récurrent gauche"], ["Le nerf phrénique", "Le nerf sciatique", "Le nerf facial"], "rc_patho"),
      q("k7", "neo", "Quel signe donne la compression du nerf phrénique ?", ["Le hoquet"], ["La dysphonie", "Le ptosis", "La diarrhée"], "rc_patho"),
      q("k8", "neo", "Qu'est-ce que le syndrome cave supérieur ?", ["Un gonflement de tout ce qui est au-dessus de l'obstacle (visage, cou, MS)"], ["Un gonflement des pieds seuls", "Une hypotension", "Une hypoglycémie"], "rc_patho"),
      q("k9", "neo", "Dans TNM, que signifie M ?", ["Métastase"], ["Muscle", "Médiastin", "Mucus"], "rc_patho"),
      q("k10", "neo", "Dans TNM, que signifie N ?", ["Nœud lymphatique (ganglion) atteint"], ["Nécrose", "Nerf", "Nodule cutané"], "rc_patho"),
      q("k11", "neo", "Que désigne T4 ?", ["Une tumeur qui envahit un organe"], ["Une tumeur de 4 mm sans extension", "4 métastases", "4 ganglions"], "rc_patho"),
      q("k12", "neo", "Quels signes traduisent une compression médiastinale ? (plusieurs réponses)", ["Stridor", "Dysphagie", "Dysphonie"], ["Hallux valgus"], "rc_patho"),
      q("k13", "neo", "Quel type de liquide est un chylothorax ?", ["Lymphatique, lactescent"], ["Sang pur", "Air", "Pus vert"], "rc_patho"),
      q("k20", "chir", "Deux drains avec plaies chirurgicales évoquent :", ["une lobectomie"], ["une pneumonectomie", "une appendicectomie", "une sternotomie sans geste pulmonaire"], "rc_scaillet"),
      q("k21", "chir", "Après une pneumonectomie :", ["pas de drain"], ["toujours 4 drains", "un drain abdominal", "une trachéotomie systématique"], "rc_scaillet"),
      q("k22", "chir", "Quel drain évacue l'air après lobectomie ?", ["Le drain du haut"], ["Le drain du bas", "Aucun", "La sonde urinaire"], "rc_scaillet", "La synthèse se contredit ; physiologiquement l'air monte."),
      q("k23", "chir", "Que signifie l'arrêt du bullage du Pleurevac ?", ["Le poumon est accolé à la paroi (à confirmer par la radio)"], ["Le drain est à changer d'urgence", "Le patient fait un pneumothorax", "La machine aspire trop"], "rc_scaillet"),
      q("k24", "chir", "Pourquoi draine-t-on après une lobectomie ?", ["En ouvrant le thorax, le chirurgien crée un pneumothorax et l'espace libéré se remplit de sang et d'air"], ["Pour nourrir le patient", "Pour mesurer la TA", "Ce n'est pas nécessaire"], "rc_scaillet"),
      q("k25", "chir", "Quelle complication post-op est la plus fréquente selon BK2 ?", ["L'hypoventilation (90 %)"], ["La fracture", "L'AVC", "L'asthme"], "rc_bk2"),
      q("k26", "chir", "Quelles interventions sont les plus à risque de pneumonie post-op (Arozullah 2001) ? (plusieurs réponses)", ["Chirurgie thoracique non cardiaque", "Chirurgie abdominale haute", "Cure d'anévrisme aortique abdominal"], ["Arthroscopie du genou"], "rc_bk2"),
      q("k27", "chir", "Combien de temps avant l'opération faut-il arrêter de fumer pour réduire les complications ?", ["Au moins 8 semaines"], ["La veille", "1 heure", "Inutile d'arrêter"], "rc_bk2"),
      q("k28", "chir", "La BPCO multiplie le risque de complications post-op par :", ["3 à 5"], ["1,1", "100", "0,5"], "rc_bk2"),
      q("k29", "chir", "Quels facteurs de risque opératoires cite BK2 ? (plusieurs réponses)", ["Âge &gt; 60 ans", "Obésité", "Dénutrition", "Durée &gt; 3 h"], ["Taille &gt; 1,80 m"], "rc_bk2"),
      q("k30", "chir", "Quels paramètres de CPAP post-op ?", ["≈ 5 cmH2O, 3 × 30 min/j"], ["20 cmH2O en continu", "1 cmH2O 5 min", "Aucune CPAP"], "rc_bk2"),
      q("k31", "chir", "Plus l'incision est proche du diaphragme :", ["plus le risque respiratoire est grand"], ["moins il y a de risque", "plus la douleur disparaît vite", "rien ne change"], "rc_bk2"),
      q("k40", "postop", "À J0 après lobectomie, que fait le kiné ? (plusieurs réponses)", ["Fauteuil selon la douleur", "Exercices inspiratoires", "Recherche d'une position de toux moins douloureuse"], ["Marche de 6 minutes chronométrée"], "rc_lise0404"),
      q("k41", "postop", "Quand la marche est-elle prévue dans le cas de lobectomie ?", ["J1"], ["J30", "Jamais", "J0 avant le réveil"], "rc_lise0404"),
      q("k42", "postop", "À J4, quelles techniques de désencombrement ? (plusieurs réponses)", ["AFE", "ELTGOL ciblé par l'auscultation"], ["Bulling", "Clapping vigoureux sur la cicatrice"], "rc_lise0404"),
      q("k43", "postop", "Au cabinet, que rechercher au bilan cutané après lobectomie ?", ["Des adhérences cicatricielles (syndrome restrictif)"], ["Une couperose", "Un hippocratisme", "Une escarre talonnière"], "rc_lise0404"),
      q("k44", "postop", "Hypoventilation droite au cabinet après lobectomie : quelle technique pour ouvrir ?", ["L'EDIC"], ["L'ACBT en expiration forcée", "Le drainage postural tête en bas", "La toux répétée"], "rc_lise0404"),
      q("k45", "postop", "Quels tests fonctionnels sous-maximaux au cabinet ? (plusieurs réponses)", ["Levers de chaise", "Step test"], ["Test d'effort maximal triangulaire dès J2"], "rc_lise0404"),
      q("k46", "postop", "Pourquoi faire des séances pré-op de spirométrie incitative ?", ["Apprendre l'appareil et avoir une valeur de départ"], ["Pour remplacer l'opération", "Pour augmenter la douleur", "Ce n'est pas utile"], "rc_cr241121"),
      q("k47", "postop", "Après une chirurgie thoracique, quelles AFE préférer ?", ["Des AFE lentes (les rapides sont douloureuses)"], ["Des AFE rapides et fortes", "Aucune AFE de toute la vie", "Des AFE tête en bas"], "rc_cr241121"),
      q("k50", "onco", "Que vaut le ROX index ?", ["(SpO2/FiO2)/FR"], ["FR × FiO2", "PaO2 × FR", "SpO2 + FiO2"], "rc_lise2103"),
      q("k51", "onco", "Quel seuil de ROX conduit à l'intubation ?", ["&lt; 4,88"], ["&gt; 10", "&lt; 0,5", "&gt; 50"], "rc_lise2103"),
      q("k52", "onco", "Le ROX suffit-il seul à décider ?", ["Non, la clinique compte (exemple de M. Crombin)"], ["Oui, toujours", "Oui, chez l'enfant", "Oui s'il est &gt; 3"], "rc_lise2103"),
      q("k53", "onco", "Pendant les AFE chez un patient au masque à réservoir, que faire quand il doit cracher ?", ["Remplacer le masque par des lunettes à haut débit pour éviter la chute de SpO2"], ["Couper l'O2", "Garder le masque et le faire cracher dedans", "Arrêter la séance"], "rc_lise1804"),
      q("k54", "onco", "Hypoxémie persistante aux lunettes dans le cas du 18/04 : quelle solution ?", ["CPAP"], ["Bulling", "Drainage postural", "Retirer l'O2"], "rc_lise1804"),
      q("k55", "onco", "Pieds marbrés mauve-noir chez un patient sous noradrénaline évoquent :", ["la vasoconstriction (risque de nécrose)"], ["une TVP", "une cyanose centrale isolée", "une allergie"], "rc_lise2103"),
      q("k56", "onco", "Pourquoi éviter un 6MWT chez le patient du rapport (TUG 16 s puis SpO2 79 %) ?", ["Il désature fortement et met 2 min 30 à resaturer"], ["Parce qu'il est trop jeune", "Parce qu'il n'a pas d'O2", "Le test est recommandé"], "rc_rapinsuf")
    ],
    patients: [
      { id: "rc_pk1", nom: "Patient opéré d'une lobectomie inférieure droite · de l'USI au cabinet (cours du 04/04)", origine: "cours", src: "rc_lise0404", desc: "Extubé en salle de réveil, drain pleural droit, SpO2 90 %, douloureux.", attrs: { o2: "lunettes", drain: "D", cicatrices: [{ zone: "thorax", recent: true, horiz: true, long: 15, note: "thoracotomie droite" }], douleurs: [{ zone: "thorax", type: "mecanique", eva: 6 }] } },
      { id: "rc_pk2", nom: "Homme de 60 ans en oncologie · détresse respiratoire aiguë, puis CPAP (cours du 18/04)", origine: "cours", src: "rc_lise1804", desc: "Masque à réservoir, SpO2 80 %, encombré à droite, BMI élevé.", attrs: { o2: "reservoir", dyspnee: true, toux: true, cyanose: true } },
      { id: "rc_pk3", nom: "Homme né en 1966 · adénocarcinome pulmonaire métastatique, choc septique, réa (cours du 28/03)", origine: "cours", src: "rc_lise2103", desc: "Haut débit puis intubé, sous noradrénaline, pieds marbrés.", attrs: { intube: true, cyanose: true } }
    ],
    cas: [
      { id: "rc_ck1", origine: "cours", src: ["rc_lise0404"], patient: "rc_pk1", titre: "Lobectomie inférieure droite : de l'USI au cabinet (cours du 04/04)",
        fiche: "Patient extubé en salle de réveil, drain pleural, lobectomie inférieure droite ; SpO2 90 % ; en DD. Que faire ?",
        etapes: [
          bilA([B("Douleur", "Douleur qui limite la ventilation (restrictif).", true), B("Ampliation thoracique", "À vérifier.", true), B("SpO2 et interface", "90 %.", true), B("Auscultation", "Hypoventilation, encombrement après l'extubation ?", true), B("Test de marche de 6 minutes à J0", "Inapproprié.", false)]),
          ttt("rc_lise0404", [C("J0 : fauteuil selon la douleur, exercices inspiratoires, pause télé-inspiratoire", true), C("Position de toux moins douloureuse, appui pour soulager", true), C("J1 : marche", true), C("J4 : AFE, ELTGOL ciblé", true), C("Cabinet : adhérences, EDIC, levers de chaise, step test", true), C("Laisser le patient en DD toute la journée", false)]),
          lec(`<p>Le cours écrit « décubitus latéral gauche pour aérer le poumon droit » (tel quel). La douleur post-op donne un syndrome restrictif : le contrôle de la douleur conditionne la ventilation.</p>`)
        ] },
      { id: "rc_ck2", origine: "cours", src: ["rc_lise1804"], patient: "rc_pk2", titre: "Détresse respiratoire aiguë en oncologie, 60 ans (cours du 18/04)",
        fiche: "Patient de 60 ans hospitalisé en oncologie, dégradation respiratoire depuis 4 jours, toux grasse, SpO2 65 % à l'air ambiant.",
        etapes: [
          anam([A("Antécédents ?", "SAOS, HTA, hypercholestérolémie, éthylisme, infarctus, FA, polyarthrite rhumatoïde ; contexte oncologique.", 1), A("Tabac ?", "Ancien fumeur (pas BPCO).", 1), A("Examens ?", "Radio, scanner.", 2), A("Autonomie ?", "Autonome, pensionné, relativement sédentaire.", 2)]),
          bilA([B("Conscience", "En premier.", true), B("Paramètres vitaux", "FC notée 40 (probable erreur), TA 150/80, SpO2 80 % au masque à réservoir.", true), B("Auscultation", "Encombrement de la bronche souche droite.", true), B("Toux et expectorations", "Toux efficace, collaborant ; expectorations collantes verdâtres.", true), B("Gazométrie", "pH 7,36, PaCO2 29, PaO2 64 sous lunettes.", true)]),
          ttt("rc_lise1804", [C("AFE ; au moment de cracher, remplacer le masque par des lunettes (jusqu'à 15 L/min en urgence)", true), C("Poumon à désencombrer en infralatéral si possible (BMI élevé)", true), C("CPAP si l'hypoxémie persiste", true), C("Couper l'O2 pendant les AFE", false)]),
          lec(`<p>Après tout cela, resaturation à 90 %. Le lendemain : CPAP, FiO2 50 %, PEEP 10 cmH2O (recrutement), SpO2 90 %, toux plutôt sèche. Les notes s'arrêtent avant les objectifs.</p>`)
        ] },
      { id: "rc_ck3", origine: "cours", src: ["rc_lise2103"], patient: "rc_pk3", titre: "Adénocarcinome métastatique, neutropénie et choc septique en réa (cours du 28/03)",
        fiche: "Homme né en 1966, en oncologie depuis le 25/03 pour neutropénie sur adénocarcinome pulmonaire droit métastatique. Hier : masque à réservoir 15 L, SpO2 79 % → soins intensifs.",
        etapes: [
          bilA([B("Constat", "Pieds marbrés mauve-noir (noradrénaline), sondes, cathéters, aide ventilatoire.", true), B("Paramètres", "T° 39,6 °C ; FiO2 95 %, PEEP 8, FR 24, Vt 500, Ti/Te 1/1,6 ; AI 11 cmH2O.", true), B("Biologie et scanner", "CRP 452 mg/L (choc septique), pneumonie bilatérale.", true), B("ROX index", "(SpO2/FiO2)/FR &lt; 4,88 → intubation.", true)]),
          ttt("rc_lise2103", [C("Haut débit FiO2 100 %, 60 L/min, bouche fermée (effet PEEP)", true), C("Intubation si ROX &lt; 4,88 et clinique défavorable", true), C("Décubitus ventral si la SpO2 ne remonte pas", true), C("Mobilisations vigoureuses pendant le décubitus ventral", false, "On ne les mobilise pas en prone position.")]),
          lec(`<p>Maintien inspiratoire → pression plateau ; maintien expiratoire → PEP intrinsèque. Plus l'aide inspiratoire nécessaire est grande, plus la compliance est mauvaise (&gt; 15 cmH2O : mauvais signe).</p>`)
        ] }
    ]
  };

  // QCM supplémentaires pour les chapitres courts
  ficheBpco.qcm.push(
    q("b300", "anam", "Chez le BPCO GOLD 4 du 15/10/2026, quel projet médical apprend-on à l'anamnèse ?", ["Une attente de greffe de poumons"], ["Une prothèse de hanche", "Une sortie à domicile sans O2", "Une chirurgie bariatrique"], "rc_cr1510"),
    q("b301", "anam", "Pourquoi demander la position de sommeil d'un BPCO obèse (cas du 12/11/2026) ?", ["Elle dort assise : orthopnée, hypoventilation des bases couchée"], ["Pour choisir son oreiller préféré", "C'est sans intérêt", "Pour savoir si elle ronfle seulement"], "rc_cr1211"),
    q("b302", "anam", "Quelles informations de l'anamnèse orientent le choix des objectifs fonctionnels ? (plusieurs réponses)", ["Étages et escaliers du logement", "Périmètre de marche", "Objectifs du patient"], ["Couleur de la voiture"], "rc_rapbpco"),
    q("b303", "anam", "Que demander toujours à propos de l'O2 à domicile ? (plusieurs réponses)", ["Le débit", "L'interface", "Le nombre d'heures par jour"], ["La marque du concentrateur uniquement"], "rc_cr1510"),
    q("b304", "anam", "Un BMI se note au bilan :", ["avec son unité (kg/m²) et son interprétation"], ["sans unité", "en cm", "en %"], "rc_rapbpco"),
    q("b305", "anam", "Le patient du 01/10/2026 fume 3-4 cigarettes par jour. Quel objectif d'éducation en découle ?", ["Accompagner l'arrêt du tabac (son propre objectif)"], ["Lui conseiller de passer à 1 paquet", "Aucun", "Lui prescrire du Lysomucil"], "rc_cr0110"),
    q("b306", "anam", "Chez un patient intubé, d'où viennent les informations de l'anamnèse ?", ["Du dossier, de l'équipe et de la famille"], ["Uniquement du patient", "De la radio seule", "On n'en fait pas"], "rc_cr2210"),
    q("b307", "anam", "Combien de temps dure l'épreuve de la MSP finale selon la pratique simulée du 21/11/2024 ?", ["15 minutes pour l'anamnèse, le bilan, les objectifs et le traitement"], ["2 heures", "3 minutes", "1 journée"], "rc_cr241121"),
    q("b308", "anam", "Quelles questions sur l'hygiène de vie sont utiles chez le BPCO ? (plusieurs réponses)", ["Hydratation", "Alcool", "Alimentation et perte de poids"], ["Marque de dentifrice"], "rc_rapbpco"),
    q("b310", "cabinet", "Quels exercices pour l'endurance des quadriceps du BPCO stade II ? (plusieurs réponses)", ["Chaise contre le mur", "Squats", "Fentes"], ["Repos complet"], "rc_rapbpco"),
    q("b311", "cabinet", "Pourquoi avertir la patiente BPCO stade II du risque de perte de poids ?", ["Un BMI faible diminue l'espérance de vie du BPCO"], ["Pour qu'elle maigrisse", "Parce qu'elle est obèse morbide", "Sans raison"], "rc_rapbpco"),
    q("b312", "cabinet", "Mme C.B. a des contractures des petits pectoraux. Quels moyens ? (plusieurs réponses)", ["Pression glissée profonde", "Étirements", "Massage décontracturant"], ["Immobilisation stricte des épaules"], "rc_rapdysp"),
    q("b313", "cabinet", "Comment diminuer la kinésiophobie des escaliers de Mme C.B. ?", ["La refamiliariser aux marches en sécurité et lui montrer sa force"], ["Lui interdire les escaliers", "La faire dormir à l'étage de force", "Ne rien faire"], "rc_rapdysp"),
    q("b314", "cabinet", "Quel est l'intérêt d'un programme à domicile ?", ["L'autonomie et l'entretien des acquis à long terme"], ["Remplacer le médecin", "Éviter tout effort", "Arrêter les inhalateurs"], "rc_rapdysp"),
    q("b315", "cabinet", "Mme C.B. fait 623 m au 6MWT (norme 482 m). Que conclure ?", ["Endurance aérobie conservée malgré une dyspnée importante"], ["Elle est en insuffisance respiratoire terminale", "Le test est invalide", "Elle doit être intubée"], "rc_rapdysp"),
    q("b316", "cabinet", "Le correcteur reproche quoi aux paroles du patient recopiées telles quelles ?", ["Il faut les reformuler de façon scientifique"], ["Rien, c'est parfait", "Il faut les mettre en anglais", "Il faut les supprimer toutes"], "rc_rapinsuf"),
    q("b317", "cabinet", "Quelles postures et mobilités servent à ouvrir le thorax ? (plusieurs réponses)", ["Sphinx", "Cobra", "Dos rond / dos creux"], ["Position fœtale prolongée"], "rc_rapdysp"),
    q("b318", "cabinet", "Combien de séances par semaine faisait Mme C.B. en centre ?", ["3"], ["1 par mois", "7", "14"], "rc_rapdysp"),
    q("b320", "pieges", "Un BPCO stable à 90 % sous 2 L/min au repos : que faire ?", ["Rien sur l'O2 : il est dans la cible 88-92 %"], ["Monter à 6 L/min pour viser 98 %", "Couper l'O2", "Appeler le SMUR"], "rc_cr1911"),
    q("b321", "pieges", "Faut-il parler de débit d'O2 au patient selon le CR 24/04/2025 ?", ["Non : on vise une saturation"], ["Oui, en L/min précis", "Oui, en FiO2", "Oui, en mmHg"], "rc_cr250424"),
    q("b322", "pieges", "Le patient BPCO tachycarde vient de recevoir du Ventolin. Que penser ?", ["La tachycardie peut être un effet du bêta-2 mimétique : surveiller"], ["C'est forcément une embolie", "Il faut doubler la dose", "C'est impossible"], "rc_cr0110"),
    q("b323", "pieges", "Un BPCO intubé ne s'améliore pas après DL, mobilisations et aspiration. À quoi penser ? (plusieurs réponses)", ["Intubation sélective (bronche souche droite)", "Bouchon muqueux : prévenir le médecin"], ["Tout va bien, arrêter la surveillance"], "rc_cr241121"),
    q("b324", "pieges", "Qu'est-ce qui distingue la cyanose et la pâleur pour le kiné ?", ["Cyanose = hypoxémie (rôle du kiné) ; pâleur = anémie (pas le rôle du kiné)"], ["Les deux sont des signes d'hypercapnie", "La pâleur indique un excès d'O2", "Aucune différence"], "rc_cr250424"),
    q("b325", "pieges", "Pourquoi signaler une douleur intense au médecin ?", ["Elle limite la ventilation et la toux (ex. fractures de côtes chez un gros fumeur)"], ["Ce n'est pas utile", "Pour arrêter l'O2", "Pour éviter les antalgiques"], "rc_cr241121"),
    q("b326", "pieges", "Quels sujets reviennent souvent en MSP finale selon la pratique simulée ? (plusieurs réponses)", ["Décompensation cardiaque", "TVP et ses conséquences", "Oxygénothérapie et FiO2", "Cœur pulmonaire chronique"], ["Entorse de cheville"], "rc_cr241121"),
    q("b327", "pieges", "En ventilation spontanée, un BPCO à 98 % de SpO2 est :", ["trop oxygéné (risque d'hypoventilation et d'hypercapnie)"], ["parfaitement réglé", "hypoxémique", "en alcalose métabolique certaine"], "rc_lise2103"),
    q("b328", "pieges", "L'ordre des bilans a-t-il une importance ?", ["Pas d'ordre imposé, mais une logique (pas la conscience et les paramètres en dernier)"], ["Oui, un ordre unique obligatoire", "Non, aucune logique", "On commence par l'articulaire"], "rc_cr241121")
  );
  ficheAsthme.qcm.push(
    q("a110", "anam", "Pourquoi demander les animaux au domicile ?", ["Ce sont des allergènes possibles (facteur déclenchant)"], ["Pour savoir qui garde l'enfant", "Sans intérêt", "Pour calculer le BMI"], "rc_pedia"),
    q("a111", "anam", "Combien de puffs de secours par semaine signent un asthme non contrôlé ?", ["Plus de 2"], ["0", "Exactement 1", "Moins de 2"], "rc_patho"),
    q("a112", "anam", "Quelles questions sur les antécédents familiaux posent-on ? (plusieurs réponses)", ["Asthme", "Allergie"], ["Couleur des yeux des parents"], "rc_pedia"),
    q("a113", "anam", "Quel signe de constat est un critère de gravité ?", ["L'enfant ne peut plus parler"], ["L'enfant joue", "L'enfant rit", "L'enfant dort calmement avec une SpO2 à 98 %"], "rc_pedia"),
    q("a114", "anam", "Pourquoi comparer le DEP à la meilleure valeur du patient ?", ["Pour juger la sévérité de l'obstruction du jour"], ["Pour calculer le BMI", "Pour régler la VNI", "Ce n'est pas utile"], "rc_bk2"),
    q("a115", "anam", "Quel facteur hormonal ou psychique favorise l'asthme selon le cours ? (plusieurs réponses)", ["Facteurs hormonaux", "Trouble psychiatrique"], ["Port de lunettes"], "rc_patho"),
    q("a116", "pieges", "Un DEP normal chez un BPCO :", ["n'exclut pas la BPCO"], ["exclut la BPCO", "prouve un asthme", "prouve une fibrose"], "rc_bk2"),
    q("a117", "pieges", "Un asthmatique en crise ventile à haut volume. Que faire en premier ?", ["Le calmer et le rassurer"], ["Le faire tousser fort", "Lui faire une ACBT", "Le coucher à plat"], "rc_crombin"),
    q("a118", "pieges", "Les corticoïdes inhalés traitent :", ["le fond (inflammation)"], ["la crise en 1 min", "l'infection", "le pancréas"], "rc_patho"),
    q("a119", "pieges", "Une crise de plus de quelques heures malgré le traitement de crise est :", ["une exacerbation"], ["une crise banale", "une bronchiolite", "une guérison"], "rc_pedia"),
    q("a120", "pieges", "L'activité sportive est citée dans les facteurs :", ["aggravants, mais on rassure et on réentraîne"], ["qui guérissent l'asthme", "interdits", "sans rapport"], "rc_pedia"),
    q("a121", "pieges", "Le stridor est :", ["inspiratoire, d'une obstruction haute (pas typique de l'asthme)"], ["le sifflement expiratoire typique de l'asthme", "un bruit cardiaque", "un crépitant"], "rc_patho")
  );
  ficheMuco.qcm.push(
    q("m90", "med", "Pourquoi l'hygiène du matériel de nébulisation est-elle essentielle ?", ["Risque d'infection (patient fragile, Pseudomonas)"], ["Pour éviter la casse", "Pour diminuer le bruit", "Sans importance"], "rc_cr250313"),
    q("m91", "med", "À quoi servent les antibiotiques inhalés ?", ["À éradiquer Pseudomonas aeruginosa"], ["À fluidifier le mucus", "À dilater les bronches", "À traiter le diabète"], "rc_cr250313"),
    q("m92", "med", "Pourquoi donner des corticoïdes inhalés dans la mucoviscidose ?", ["Inflammation précoce"], ["Pour la croissance", "Pour l'infection virale", "Pour le RGO"], "rc_cr250313"),
    q("m93", "pieges", "Deux enfants muco dans la même salle d'attente :", ["à éviter (transmission bactérienne)"], ["recommandé pour le moral", "obligatoire", "sans importance"], "rc_muco"),
    q("m94", "pieges", "Le VEMS normal d'un muco garantit-il une bonne tolérance à l'effort ?", ["Non"], ["Oui, toujours", "Oui chez l'adolescent", "Oui sans O2"], "rc_muco"),
    q("m95", "pieges", "Quel est le piège du drainage postural chez le bébé muco ?", ["Le RGO"], ["La fracture", "L'hyperthermie", "La surdité"], "rc_techkr"),
    q("m96", "pieges", "Les dépressions chez le muco sont :", ["très fréquentes : bilan psychologique chez le grand enfant et l'adulte"], ["inexistantes", "rares", "sans conséquence"], "rc_cr250313"),
    q("m97", "pieges", "Quel est le rôle de l'activité physique dans la glycémie du muco ?", ["Elle aide à contrôler et diminuer la glycémie"], ["Elle l'augmente toujours", "Aucun", "Elle cause un diabète"], "rc_muco")
  );
  ficheAutres.qcm.push(
    q("o60", "kine", "Quels bilans orientent vers un restrictif pariétal ? (plusieurs réponses)", ["Déformations thoraciques au constat", "Ampliation thoracique diminuée"], ["DEP très variable"], "rc_cr250313"),
    q("o61", "kine", "Chez un patient hospitalisé qui hypoventile à gauche, que proposer ?", ["Le faire marcher pour augmenter la ventilation"], ["Le laisser au lit à plat", "Lui couper l'O2", "Faire du bulling"], "rc_cr250313"),
    q("o62", "kine", "L'EDIC place le poumon atélectasié en :", ["supralatéral"], ["infralatéral", "procubitus obligatoire", "Trendelenburg"], "rc_techkr"),
    q("o63", "kine", "Comment choisir entre EDIC et ELTGOL chez l'hypoventilant ?", ["Selon l'amélioration de la SpO2 et les préférences du patient"], ["Au hasard", "Toujours ELTGOL", "Toujours EDIC"], "rc_cr250313"),
    q("o64", "kine", "Que faire avant tout chez une obèse sous VNI au lit ?", ["Verticaliser"], ["Monter la FiO2 à 100 %", "Mettre en Trendelenburg", "Retirer la VNI et partir"], "rc_cr250417")
  );
  ficheCancer.qcm.push(
    q("k60", "onco", "Dans le cas du 18/04, quels sont les 2 premiers temps du bilan ?", ["1. Conscience ; 2. paramètres vitaux et auscultation"], ["1. Articulaire ; 2. musculaire", "1. 6MWT ; 2. TUG", "1. Radio ; 2. scanner"], "rc_lise1804"),
    q("k61", "onco", "Quel est le but de la PEEP de 10 sous CPAP le lendemain ?", ["Recruter des territoires alvéolaires"], ["Diminuer la FiO2 à 21 %", "Augmenter le retour veineux", "Faire tousser"], "rc_lise1804"),
    q("k62", "onco", "Jusqu'à quel débit peut-on monter les lunettes en urgence selon le cours du 18/04 ?", ["15 L/min"], ["2 L/min", "60 L/min", "100 L/min"], "rc_lise1804"),
    q("k63", "onco", "Une CRP à 452 mg/L avec hypotension sous noradrénaline évoque :", ["un choc septique"], ["une crise d'asthme", "un pneumothorax simple", "une hypoglycémie"], "rc_lise2103"),
    q("k64", "postop", "Pourquoi le patient opéré d'une lobectomie hypoventile-t-il ?", ["La douleur limite l'ampliation (restrictif)"], ["Il a trop de surfactant", "Il est hyperventilé", "Il est hypercalcémique"], "rc_lise0404"),
    q("k65", "postop", "Que conseiller au patient pour la ventilation après lobectomie ?", ["Une pause télé-inspiratoire"], ["Une apnée expiratoire de 1 min", "Le bulling", "L'hyperventilation rapide"], "rc_lise0404")
  );

  // =====================================================================
  // ENREGISTREMENT
  // =====================================================================
  const fiches = [ficheBpco, ficheAsthme, ficheMuco, ficheAutres, ficheCancer];
  for (const p of fiches) M.PATHOS[p.id] = p;
  const respi = M.CELLS.find(c => c.id === "respi");
  if (respi) {
    respi.pathos.push(...fiches.map(p => p.id));
    respi.bientot = (respi.bientot || []).filter(x => !/BPCO|Mucoviscidose/i.test(x));
  }

  const R = (g, t, s, txt) => M.REMARQUES.push({ g, t, s, txt });
  const CS = "Contradictions entre supports", ER = "Erreurs repérées", AV = "À vérifier avec tes profs";
  R(CS, "Cible et seuils de SpO2 chez le BPCO", "rc_cr1911", "CR 2026-27 : cible 88-92 % chez le BPCO. Le cours PATHO RESPI écrit « si saturation &lt; 92 %, O2 » dans les signes de gravité ; l'O2 ne diminue la dyspnée que si PaO2 &lt; 60 mmHg (SpO2 ≈ 90 %). Un rapport de stage applique 88-92 % à une « suspicion » de BPCO. Retiens 88-92 % chez le BPCO connu, et corrige d'abord toute désaturation (« ne pas avoir peur de l'O2 »).");
  R(CS, "Seuil de l'insuffisance respiratoire chronique", "rc_bpcomsp", "Synthèse BPCO MSP : PaO2 &lt; 60 mmHg (2 gazométries à 3 semaines). Fiche BPCO : &lt; 70 mmHg. Retiens 60 mmHg (seuil des CR et des autres cours).");
  R(CS, "Durée de l'O2 chez le GOLD 4", "rc_cr1510", "CR 15/10/2026 : au minimum 19 h par jour. Cours de réa (Examens-Bilans) : 16 h sur 24 pour l'IRC. Garde le chiffre du CR 2026-27 et précise que l'O2 de longue durée repose sur la gazométrie.");
  R(CS, "GOLD 4 « oxygénodépendant »", "rc_cr250424", "CR 24/04/2025 : « un stade 4 serait oxygénodépendant ». PATHO RESPI : GOLD 4 = VEMS &lt; 30 % ou &lt; 50 % avec IRC. Le stade GOLD est spirométrique ; l'O2 dépend de l'IRC, pas du stade seul.");
  R(CS, "Sadoul et mMRC confondues", "rc_fbpco", "La fiche BPCO présente « Sadoul ou mMRC en 5 stades » puis décrit la mMRC (0 à 4) ; la fiche Acronymes met Sadoul dans le D du BODE. Ce sont deux échelles différentes (Sadoul 1 à 5 ; le BODE utilise la mMRC).");
  R(AV, "EVA, échelle numérique et Borg pour la dyspnée", "rc_rapbpco", "Les correcteurs refusent « EVA » sans vraie réglette (écrire échelle numérique) ; le CR 24/04/2025 dit « en urgence juste une EVA 0-10 » ; la synthèse Dyspnée met l'EVA en aigu et le Borg à l'effort. Demande à tes profs le terme attendu à l'examen.");
  R(ER, "« Tous les bronchiteux chroniques sont BPCO »", "rc_fbpco", "Faux : la synthèse BPCO MSP dit que la bronchite chronique doit faire rechercher une BPCO par spirométrie, et que son absence ne l'exclut pas.");
  R(ER, "Test de réversibilité « à l'aspirine »", "rc_fbpco", "La fiche BPCO décrit un test où l'on provoque une crise avec de l'aspirine. Le test de réversibilité consiste à mesurer le VEMS avant et après un bronchodilatateur de courte durée (gain &gt; 12 % et &gt; 200 mL).");
  R(ER, "« La trypsine phagocyte le tissu »", "rc_patho", "C'est l'élastase des neutrophiles qui détruit le tissu ; l'alpha-1 antitrypsine est son inhibiteur. Un déficit en alpha-1 antitrypsine laisse l'élastase agir.");
  R(ER, "« Le macrophage dégrade l'antigène en anticorps »", "rc_patho", "La cellule présentatrice dégrade l'antigène en peptides ; les anticorps (IgE) sont produits par les plasmocytes (lymphocytes B) sous l'influence des TH2.");
  R(ER, "Foie et coupole gauche", "rc_fbpco", "La fiche BPCO associe le foie à la coupole gauche. Le foie est à droite : la coupole droite est normalement la plus haute (PREMIERS COURS, CR 05/12/2024).");
  R(CS, "CPT du bronchiteux chronique", "rc_bpcomsp", "La synthèse BPCO MSP écrit « CPT diminuée » chez le blue bloater ; la fiche BPCO dit « CPT plus faible » que chez le pink puffer (non augmentée). Une CPT diminuée définit le restrictif : dis plutôt « CPT non augmentée ».");
  R(CS, "Angle costo-diaphragmatique dans l'emphysème", "rc_cours2", "CR 05/12/2024 : angle ouvert (coupoles aplaties). Cours 2 de 2026-27 : « effacement des sinus costo-diaphragmatiques ». L'effacement (comblement) du sinus évoque surtout un épanchement ; demande la formulation attendue.");
  R(ER, "Calcul de Brinkman du rapport Mme C.B.", "rc_rapdysp", "Anamnèse : tabac depuis 35 ans, 10-15 cigarettes/j ; calcul : ½ paquet × 18 ans = 9 PA. Avec 0,5-0,75 paquet sur 35 ans, on obtient environ 17 à 26 PA. Rappel : l'index de Brinkman d'origine se calcule en cigarettes × années.");
  R(CS, "Deux versions du cas du 19/11/2026", "rc_vm1911", "CR « Ventilation positive + cas » : pH 7,10, PaCO2 95, FC 134, TA 76/35 ; Vt 280 (4 mL/kg), FR 25, PEEP 0. Cours structuré du même jour : pH 7,18, PaCO2 83, FC 155, TA 76/34 ; Vt 420 « correction 200 mL », FR 20-22, PEP 0. Le principe est le même (petit Vt, PEP 0, la TA d'abord) ; les valeurs diffèrent.");
  R(ER, "« Vasopresseur pour calmer l'HTA » (OAP du 22/10/2026)", "rc_cr2210", "Un vasopresseur fait monter la TA. Pour calmer une poussée hypertensive on donne un vasodilatateur ou un antihypertenseur (et un diurétique).");
  R(CS, "Seuil du test de la sueur", "rc_muco", "PATHO RESPI : chlore &gt; 60 mEq/L. Synthèse Mucoviscidose et CR 13/03/2025 : positif si &gt; 59 mmol/L. Pour le chlore, 1 mEq = 1 mmol : les deux disent en pratique ≥ 60.");
  R(CS, "Drains après lobectomie : haut ou bas ?", "rc_scaillet", "La synthèse du cours de réa dit d'abord « drain du bas = liquides, drain du haut = gaz », puis l'inverse. Physiologiquement l'air monte et le liquide descend : drain du haut = air, drain du bas = liquide.");
  R(AV, "ACBT : indiquée ou contre-indiquée chez le BPCO ?", "rc_techkr", "Fiches de KR : ACBT indiquée dans la décompensation du BPCO et la bronchectasie, mais contre-indiquée dans l'emphysème (collapsus) et l'asthme. Chez le pink puffer, préfère les expirations lentes (ELTGOL, DA, AFE lentes, lèvres pincées).");
  R(CS, "Normes du TUG et du 6MWT", "rc_rapbpco", "TUG : 7 s (rapports BPCO) vs ≈ 5,5 s chez l'homme (rapport insuffisance respiratoire). 6MWT : « n = 600 m » (PATHO RESPI) vs 482 m femme (rapports) et 550 m homme (fiche MK1). Les normes dépendent de l'âge, du sexe et de la taille : cite ta référence.");
  R(ER, "Signe de Hoover défini comme un volet costal", "rc_patho", "PATHO RESPI : « à l'inspiration le diamètre diminue (volet costal) ». Le signe de Hoover vient du diaphragme aplati qui tire les côtes basses vers l'intérieur à l'inspiration ; le volet costal est une fracture de plusieurs côtes, autre mécanisme.");
  R(ER, "Le Tiffeneau ne donne pas le stade", "rc_fincours", "Mini-cas M. D. : « VEMS/CVF = 60 % confirmant la BPCO modérée ». Le Tiffeneau &lt; 0,70 confirme l'obstruction ; c'est le VEMS en % du prédit qui donne le stade (modéré = GOLD 2, VEMS 50-80 %).");
  R(ER, "BMI mal calculés (cas 1 et 2 des premiers cours)", "rc_premiers", "Cas 1 : « BMI 58, 1,55 m, 145 kg » donne 60,4 ; cas 2 : « 54, 1,50 m, 130-140 kg » donne 57,8 à 62,2.");
  R(ER, "Œdème des MS « en déclive » (rapport USI)", "rc_collier", "Le rapport propose une position des MS en déclive pour drainer un œdème : on surélève (proclive) pour drainer. Le Glasgow « 9/15 sans la verbale » vaut en fait 9/10 (Y3 + M6).");
  R(AV, "Exercice « BPCO IV » : gazométrie incohérente", "rc_ficheR", "pH 7,20 avec PaCO2 76 et HCO3- 35 donnerait environ 7,29 (Henderson-Hasselbalch) et un BE de 2 paraît faible pour des HCO3- à 35. Valeurs probablement approximatives.");
  R(AV, "Asthme, état de mal et ventilation", "rc_ventart", "La fiche de ventilation artificielle cite l'état de mal asthmatique comme indication de PEP ; une PEP élevée peut aussi aggraver l'hyperinflation. Le réglage relève du médecin : retiens surtout l'allongement de l'expiration.");

  Object.assign(M.TESTS, {
    rc_mmrc: { nom: "Échelle de dyspnée mMRC", cat: "Respiratoire", but: "Évaluer la dyspnée chronique dans les activités (BPCO, BODE, groupes GOLD).", deroul: "On demande au patient quelle phrase décrit le mieux son essoufflement : 0 = seulement pour des efforts soutenus (2 étages) ; 1 = marche rapide ou en pente ; 2 = marche à plat plus lentement que les gens de son âge ou doit s'arrêter ; 3 = doit s'arrêter après une centaine de mètres ou quelques minutes à plat ; 4 = trop essoufflé pour sortir ou au moindre effort (s'habiller).", faux: ["On mesure la FR pendant 1 min et on la convertit en stade.", "On fait courir le patient jusqu'à l'épuisement puis on note le Borg.", "On demande une note de 0 à 10 pendant une crise aiguë."], cot: "0 à 4.", positif: "≥ 2 = dyspnée importante (groupe B ou E, complément hors cours).", diag: "Chronique ; ne remplace pas le Borg en aigu.", incl: "BPCO, IRC.", src: ["rc_fbpco", "rc_hors"] },
    rc_cat: { nom: "CAT (COPD Assessment Test)", cat: "Respiratoire", but: "Mesurer l'impact de la BPCO sur la qualité de vie.", deroul: "8 items (toux, crachats, oppression, essoufflement en montée, activités à domicile, confiance pour sortir, sommeil, énergie), chacun coté de 0 à 5 par le patient.", faux: ["10 items cotés 0-1 par le kiné après observation.", "Mesure du VEMS en 6 s.", "3 questions sur la douleur thoracique."], cot: "0 à 40.", positif: "≥ 10 = symptômes importants (complément hors cours).", diag: "Qualité de vie ; cité dans le cours PATHO RESPI avec le St George.", incl: "BPCO.", src: ["rc_patho", "rc_hors"] },
    rc_bode: { nom: "Index BODE", cat: "Respiratoire", but: "Estimer le pronostic de survie du BPCO.", deroul: "B : BMI (seuil 21 kg/m²) ; O : VEMS en % du prédit ; D : dyspnée (mMRC) ; E : distance au 6MWT. Points (complément hors cours) : VEMS ≥ 65 = 0, 50-64 = 1, 36-49 = 2, ≤ 35 = 3 ; 6MWT ≥ 350 = 0, 250-349 = 1, 150-249 = 2, ≤ 149 = 3 ; mMRC 0-1 = 0, 2 = 1, 3 = 2, 4 = 3 ; BMI &gt; 21 = 0, ≤ 21 = 1.", faux: ["B = Borg, O = oxygène, D = DEP, E = expectorations.", "Score de gravité de l'asthme de l'enfant.", "Mesure de la force des muscles respiratoires."], cot: "0 à 10.", positif: "Plus le score est haut, plus la mortalité est élevée.", diag: "Pronostic ; à calculer avec un 6MWT valide.", incl: "BPCO.", src: ["rc_patho", "rc_acro", "rc_hors"] },
    rc_dep: { nom: "Débit expiratoire de pointe (DEP, peak flow)", cat: "Respiratoire", but: "Diagnostic et suivi de l'asthme (obstruction des grosses bronches).", deroul: "Assis bien droit ou debout ; inspiration maximale ; expiration la plus forte et rapide possible dans le débitmètre ; 3 essais ; garder la meilleure valeur ; toujours le même appareil.", faux: ["On garde la plus basse des 3 valeurs.", "Expiration lente de 6 s couché à plat.", "On l'utilise pour classer la BPCO en GOLD."], cot: "L/min, comparé aux valeurs prédites (âge, taille, sexe, origine) ou à la meilleure valeur du patient.", positif: "Variabilité de 10 % : confirme l'asthme chez l'adulte (PATHO RESPI).", diag: "Inutile dans la BPCO (un BPCO peut avoir un DEP normal).", incl: "Asthme, mucoviscidose (suivi).", src: ["rc_bk2", "rc_patho"] },
    rc_tm6: { nom: "Test de marche de 6 minutes (6MWT)", cat: "Respiratoire", but: "Mesurer la capacité d'exercice et la désaturation d'effort.", deroul: "Couloir plat d'une longueur suffisante (pas dehors par vent) ; le patient marche le plus loin possible en 6 min, pauses permises ; SpO2, FC et dyspnée avant et après ; O2 noté.", faux: ["Le patient court le plus vite possible sur 100 m.", "On le fait dans une petite pièce en tournant autour du lit.", "On mesure uniquement la FC au repos."], cot: "Distance en mètres.", positif: "Normes citées : 482 m (femme), 550 m (homme) ; BODE : ≤ 149 m à ≥ 350 m.", diag: "Ne pas le faire si désaturation majeure au moindre effort ou sans la place.", incl: "BPCO, fibrose, réhabilitation.", src: ["rc_rapbpco", "rc_rapdysp", "rc_patho"] },
    rc_chaise30: { nom: "Lever de chaise en 30 secondes", cat: "Respiratoire", but: "Évaluer l'endurance et la force fonctionnelle des MI.", deroul: "Assis au milieu d'une chaise, bras croisés sur la poitrine ; se lever complètement et se rasseoir le plus de fois possible en 30 s ; SpO2 et FC avant et après.", faux: ["Avec appui des mains sur les accoudoirs.", "Compter pendant 2 minutes.", "Mesurer seulement le temps d'un seul lever."], cot: "Nombre de levers complets.", positif: "Norme utilisée dans les rapports : 13 (femme senior) ; 14 chez l'homme.", diag: "Utile quand le 6MWT est impossible.", incl: "BPCO, insuffisance respiratoire, post-op.", src: ["rc_rapbpco", "rc_rapdysp"] }
  });
})();
