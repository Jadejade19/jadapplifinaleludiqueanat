"use strict";
// MSP Gériatrie : orthopédie du sujet âgé (coxarthrose et PTH, gonarthrose et PTG, algodystrophie, omarthrose et prothèses d'épaule / PTEI,
// fractures de l'extrémité supérieure du fémur, fractures du bassin / branches ilio- et ischio-pubiennes, fractures du poignet, de l'humérus
// proximal et de la cheville chez la personne âgée, arthrose en général).
// Sources : CR MSP géria 2026-27 (01/10, 08/10, 15/10, 22/10, 05/11, 12/11 + oral Teams), CR 2024-25 (PTEI, ilio-pubienne, chute sur PTG,
// cas cliniques 20/02, 27/02, 13/03, 27/03, 24/04, 15/05), cours de base géria (ARTHROSE, COXARTHROSE, PROTHÈSE DE HANCHE, GONARTHROSE,
// OMARTHROSE, fiches 4-5-6), notes de Lise (OTR 2), rapports de stage corrigés (PTH, PTG, PTEI), synthèses OTR (coxarthrose, gonarthrose),
// synthèse du cours de traumatologie du Pr Rousseau, cas inventé DI R de Wallace.
(function () {
  const M = window.MSPDATA; if (!M) return;
  const LIB = "Bibliothèque MSP › ";
  const S = (k, t, f, kind) => (M.SRC[k] = { t, k: kind || "Cours géria", f: f ? LIB + f : undefined });
  const G = "06_GERIATRIE › ", A26 = G + "A_Comptes rendus MSP 2026-27 (cette annee) › ", B25 = G + "B_Comptes rendus MSP annees precedentes › Notes de cours MSP 2024-25 › ",
    GC = G + "C_Cours de base et fiches de cours › ", O = "04_OTR (ortho - rachis - membres) › ", OL = O + "B_Comptes rendus MSP annees precedentes › Notes de cours MSP de Lise (annee anterieure) › ",
    OR = O + "E_Rapports de stage (exemples) › ", OD = O + "D_Syntheses et fiches d'etudiants › ";
  S("go_cr0110", "MSP géria 01/10/2026 (cours 1 + 2) : cas d'épaule douloureuse, omarthrose excentrée sur rupture de coiffe (homme 68 ans)", A26 + "2026-10-01 - Geria - Cours 1 + 2.pdf", "CR 2026-27");
  S("go_cr0810", "MSP géria 08/10/2026 : anamnèse, cas reprise de PTG droite (femme 70 ans), début des bilans", A26 + "2026-10-08 - Geria - Anamnese.pdf", "CR 2026-27");
  S("go_cr1510", "MSP géria 15/10/2026 : bilans articulaire, musculaire, fonctionnel et traitement du cas reprise de PTG droite", A26 + "2026-10-15 - Geria - CR.pdf", "CR 2026-27");
  S("go_cr2210", "MSP géria 22/10/2026 : méthodologie de l'anamnèse, cas PTH gauche avec trochantérite (homme 68 ans)", A26 + "2026-10-22 - Geria - Methodologie anamnese.pdf", "CR 2026-27");
  S("go_cr0511", "MSP géria 05/11/2026 (cours 6) : bilans et traitement du cas PTH gauche / trochantérite", A26 + "2026-11-05 - Geria - Cours 6 bilans.pdf", "CR 2026-27");
  S("go_cr1211", "MSP géria 12/11/2026 (+ suite du 19/11) : anamnèse par blocs, cas PTG droite à 2 mois avec suspicion d'algodystrophie (SDRC)", A26 + "2026-11-12 - Geria - CR anamnese par blocs.pdf", "CR 2026-27");
  S("go_or1211", "MSP géria 12/11/2026 (Teams) : déroulement de l'examen oral, même cas PTG / algodystrophie (autre rédacteur)", A26 + "2026-11-12 - Geria - Examen oral (Teams).pdf", "CR 2026-27");
  S("go_arth", "Cours ARTHROSE (géria) : définition, diagnostic, traitements, bilans, rééducation de l'arthrose fémoro-tibiale, sport", GC + "ARTHROSE.pdf", "Cours de base");
  S("go_coxa", "Cours COXARTHROSE (géria) : facteurs de risque, chirurgie conservatrice, voies d'abord, rééducation post-PTH", GC + "COXARTHROSE.pdf", "Cours de base");
  S("go_pthc", "Cours PROTHÈSE DE HANCHE : voies d'abord, luxations, couples de friction, rééducation, éducation, béquilles, escaliers, délais", GC + "PROTHÈSE DE HANCHE.docx", "Cours de base");
  S("go_fiche4", "FICHE 4 - Coxarthrose : anamnèse, bilans, objectifs, tableaux voies d'abord et ciment", GC + "FICHE 4 - Coxarthrose.docx", "Cours de base");
  S("go_fiche5", "FICHE 5 - Gonarthrose : anamnèse, bilans, types de prothèses de genou, objectifs", GC + "FICHE 5 - Gonarthrose.docx", "Cours de base");
  S("go_fiche6", "FICHE 6 - Omarthrose / prothèse d'épaule : types, anamnèse, bilans, phases I-III", GC + "FICHE 6 - Omarthrose.docx", "Cours de base");
  S("go_gona", "Cours GONARTHROSE (géria) : clinique, rééducation de la PTG, amplitudes cibles par type de prothèse", GC + "GONARTHROSE.pdf", "Cours de base");
  S("go_omar", "Cours OMARTHROSE (géria) : prothèses d'épaule, évaluation, avis du chirurgien, phases de rééducation, reprises", GC + "OMARTHROSE.pdf", "Cours de base");
  S("go_transf", "Synthèse « Conseils patients transferts » (gériatrie et neuro)", G + "D_Syntheses et fiches d'etudiants › Conseils patients transferts.pdf", "Synthèse d'étudiants");
  S("go_2410_11", "MSP géria 11/10/2024 : cas PTEI (femme 80 ans), anamnèse et début des bilans", B25 + "24.10.11_PTEI.pdf", "CR années précédentes");
  S("go_2410_17", "MSP géria 17/10/2024 : suite et fin du cas PTEI (bilans, objectifs, traitement)", B25 + "24.10.17_Suite et fin PTEI.pdf", "CR années précédentes");
  S("go_2410_24", "MSP géria 24/10/2024 : fracture non déplacée de la branche ilio-pubienne G (homme 82 ans)", B25 + "24.10.24_Fracture de la branche ilio-pubienne.pdf", "CR années précédentes");
  S("go_2411_07", "MSP géria 07/11/2024 : suite du cas fracture de la branche ilio-pubienne (musculaire, fonctionnel, objectifs, traitement)", B25 + "24.11.07_Suite fracture branche ilio-pubienne.pdf", "CR années précédentes");
  S("go_2412_12", "MSP géria 12/12/2024 : cheville G opérée (arthrose), 70 ans, 6 semaines post-op", B25 + "24.12.12_Opération cheville géria OTR.pdf", "CR années précédentes");
  S("go_2412_19", "MSP géria 19/12/2024 : chute sur PTG avec clou Gamma (femme 80 ans)", B25 + "24.12.19_Chute sur PTG.pdf.pdf", "CR années précédentes");
  S("go_2502_20", "MSP géria 20/02/2025 : 3 cas (clou centro-médullaire d'épaule, rupture du sus-épineux, PTH + fracture fémorale)", B25 + "25.02.20_Cas cliniques.pdf", "CR années précédentes");
  S("go_2502_27", "MSP géria 27/02/2025 groupe A : cas PTG J23 (Manon), steppage (Charles), cervicalgie sur PTEI ancienne", B25 + "25.02.27_groupe A_PTG-Cervicalgie-infection pulmonaire .pdf", "CR années précédentes");
  S("go_2503_13", "MSP géria 13/03/2025 groupe A : rapports détaillés Charles (chute, PTH D), Hugo (95 ans, PTH G), Manon (PTG J23)", B25 + "25.03.13_Groupe A_PTG et Chutes .pdf", "CR années précédentes");
  S("go_2503_27", "MSP géria 27/03/2025 groupe B : fracture bimalléolaire 95 ans et autres cas d'anamnèse", B25 + "25.03.27_Groupe B_Préparation examen.pdf", "CR années précédentes");
  S("go_2504_24", "MSP géria 24/04/2025 groupe C : récapitulatif de la pratique simulée (PTH 82 ans, post-fall 90 ans, PTG 65 ans)", B25 + "25.04.24_Groupe C_PS récap.pdf", "CR années précédentes");
  S("go_2505_15", "MSP géria 15/05/2025 : questions/réponses sur l'examen final", B25 + "25.05.15_Résumé MSP final + Notes sur webinaire céphalées.pdf", "CR années précédentes");
  S("go_rouss", "Synthèse complète du cours de traumatologie-orthopédie du Pr Rousseau (bassin, hanche, fémur, humérus, poignet, consignes d'examen)", O + "C_Cours de base et fiches de cours › General › synthèse complète d'OTR Rousseau.docx", "Synthèse d'étudiants");
  S("go_lise2202", "Notes de Lise, MSP OTR 2 (février 2024) : revalidation à la marche 90 ans (PTH D 2014) et PTG G à J6", OL + "2202 revalidation marche + PTG.docx", "CR années précédentes");
  S("go_lise2311", "Notes de Lise, MSP OTR 2 du 23/11/2023 : fracture de la branche ischio-pubienne sur chute (J6)", OL + "2311 fracture branche ischio-pubienne chute.docx", "CR années précédentes");
  S("go_lisepth", "Notes de Lise, pratique simulée (correction 09/11/2023) : PTH D à 7 semaines avec steppage", OL + "PTH droite.docx", "CR années précédentes");
  S("go_rs_faid", "Rapport de stage P4 OTR2 : PTG D cimentée (gonarthrose IV, obésité), bilan à la 29e séance", OR + "RAPPORT_OTR2_P4_FAIDHERBE_HUGO (1).pdf", "Rapport de stage");
  S("go_rs_crom", "Rapport de stage P4 OTR2 : PTG G à J6 post-op en centre de rééducation", OR + "Rapport-de-stage-P4.docx", "Rapport de stage");
  S("go_rs_wag", "Rapport de stage corrigé : suites de PTG D + gonarthrose G (femme 73 ans)", OR + "rapport PTG Wagnon Marie.docx", "Rapport de stage");
  S("go_rs_bauw", "Rapport de stage corrigé : PTG D à 7 semaines, flexion bloquée à 35-45°", OR + "rapport PTG.docx", "Rapport de stage");
  S("go_rs_coll", "Rapport de stage P2 OTR2 corrigé : PTG G à la 52e séance (homme 75 ans)", OR + "rapport-de-stage-P2-OTR2 (1).pdf", "Rapport de stage");
  S("go_rs_char", "Rapport de stage P2 OTR2 corrigé : revalidation à la marche, PTH D révisée (homme 90 ans)", OR + "Rapport revalidation marche PTH.docx", "Rapport de stage");
  S("go_rs_pth", "Cas type « OTR 2 : PTH 03-10 » : PTH reprise après chute et fracture fémorale (dame 79 ans, BPCO), techniques détaillées", OR + "rapport PTH.docx", "Rapport de stage");
  S("go_rs_ptei", "Canevas commenté de bilan d'une prothèse totale d'épaule inversée (PTEI)", OR + "rapport de stage prothèse inversée.docx", "Rapport de stage");
  S("go_coxmsp", "Synthèse « Coxarthrose et PTH MSP » (composants, ciment, voies d'abord, cicatrisation)", OD + "Hanche-bassin › Coxarthrose et PTH MSP.pdf", "Synthèse d'étudiants");
  S("go_trcox", "Synthèse « Traitement chirurgical de la coxarthrose » (chirurgie conservatrice, PTH, anamnèse et bilans PTH)", OD + "Hanche-bassin › Traitement chir coxarthrose.pdf", "Synthèse d'étudiants");
  S("go_edupth", "Fiche « Éducation du patient PTH » (lit, assise, escaliers, béquilles, vélo)", OD + "Hanche-bassin › Éducation du patient PTH.pdf", "Synthèse d'étudiants");
  S("go_trgon", "Synthèse « Traitement chirurgical de la gonarthrose » (ostéotomies, prothèses, rééducation PTG)", OD + "Genou › Traitement chirurgical gonarthrose.pdf", "Synthèse d'étudiants");
  S("go_gonptg", "Synthèse « Gonarthrose et PTG MSP » (épidémiologie, facteurs, radio, indications, chiffres de rééducation)", OD + "Genou › Gonarthrose et PTG_MSP.pdf", "Synthèse d'étudiants");
  S("go_dir", "Cas inventé « DI R » de Wallace : 76 ans, fracture des branches ilio-ischio-pubiennes droites", "09_Mes travaux et cas inventes › Cas inventes › Fracture branches ischio-pubiennes › DI R.docx", "Cas inventé (Wallace)");
  S("go_carte", "Carte MSP : cas possibles en gériatrie et exemples de raisonnement", "01_EXAMEN - fonctionnement, grilles, planning › Carte_MSP.md", "Examen");

  const T = (rows, head) => `<table class="mt">${head ? `<tr>${head.map(h => `<th>${h}</th>`).join("")}</tr>` : ""}${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</table>`;
  const W = t => `<p class="small warn">⚠️ ${t}</p>`;
  const UL = a => `<ul>${a.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const q = (id, part, txt, a, d, src, expl) => ({ id, part, q: txt, a, d, src, expl });
  // Constructeur de cas : anamnèse [q, r, p], bilans [b, r, ok], objectifs/traitement [t, ok, why]
  const CAS = (o) => ({
    id: o.id, origine: o.origine || "cours", src: o.src, patient: o.patient, titre: o.titre, fiche: o.fiche,
    etapes: [
      { type: "anamnese", titre: "Anamnèse", consigne: "Choisis les questions à poser, dans l'ordre.", items: o.anam.map(([q, r, p]) => ({ q, r, p })) },
      { type: "bilans", titre: "Bilans", consigne: "Choisis les bilans à réaliser, dans l'ordre.", ordre: o.bil.filter(x => x[2]).map(x => x[0]), items: o.bil.map(([b, r, ok]) => ({ b, r, ok })) },
      { type: "choix", titre: "Objectifs", consigne: "Coche les objectifs justes (court, moyen et long terme).", src: o.src[0], items: o.obj.map(([t, ok, why]) => (why ? { t, ok, why } : { t, ok })) },
      { type: "choix", titre: "Traitement", consigne: "Coche les techniques adaptées à ce patient.", src: o.src[0], items: o.ttt.map(([t, ok, why]) => (why ? { t, ok, why } : { t, ok })) },
      { type: "lecture", titre: "Correction et remarques des profs", html: o.corr }
    ]
  });
  const FICHES = [];

  // =====================================================================================
  // FICHE 1 : COXARTHROSE ET PTH
  // =====================================================================================
  const pth = {
    id: "go_pth", cell: "geria", titre: "Coxarthrose et prothèse totale de hanche (PTH) du sujet âgé", court: "PTH / coxarthrose",
    statut: "Cours de base géria (COXARTHROSE, PROTHÈSE DE HANCHE, fiche 4), synthèses OTR, CR géria 2026-27 (cas PTH G + trochantérite) et 2024-25, notes de Lise et rapports de stage corrigés. Il manque une fiche d'exercices détaillée à 3 mois (le fichier « Exercices 3MPO PTH » ne contient que deux lignes).",
    resume: [
      "La PTH <b>supprime la douleur et la raideur</b> mais <b>ne redonne ni l'extensibilité, ni la force, ni l'endurance, ni le schéma de marche</b> : l'objectif de la rééducation est FONCTIONNEL (marche sans boiterie et distance).",
      "Voie <b>postérieure</b> (Moore) : section des pelvi-trochantériens, risque de luxation <b>postérieure</b> ; mouvements luxants <b>flexion (dès 90°) + adduction + rotation interne</b>.",
      "Voies <b>antérieure / antéro-externe</b> (Hueter, Hardinge, Watson-Jones) : risque de luxation <b>antérieure</b> ; mouvements luxants <b>extension + abduction + rotation externe</b>. L'antéro-externe touche le moyen fessier : boiterie longue.",
      "Trochantérotomie (voie latérale) : reprises, hanches raides ou luxées ; risque de pseudarthrose trochantérienne ; <b>appui complet après consolidation, vers 3 mois</b>.",
      "Délais : cicatrisation des tissus mous <b>6 semaines</b> ; sutures (capsule, pelvi-trochantériens) <b>3 mois</b>. Pas de travail en force ni en endurance des muscles lésés pendant 6 semaines.",
      "<b>Mobilisation en décoaptation CONTRE-INDIQUÉE</b> dans la PTH (même la cheville genou tendu).",
      "Lever précoce dès J1-J2 avec bas de contention ; appui le plus souvent autorisé d'emblée (sauf butée, greffe, trochantérotomie : consignes du chirurgien).",
      "Béquilles : 2 béquilles 3 à 4 semaines, le MI opéré n'est jamais seul ; 1 seule béquille = du côté SAIN.",
      "Escaliers : <b>monter avec la jambe saine, descendre avec la jambe opérée</b> (« le bon monte au paradis, le mauvais descend en enfer »).",
      "Conduite 4 à 6 semaines ; bain pas avant 8 semaines ; natation 4-6 semaines (nage normale à 3 mois) ; autres sports après 3 mois. Résultat final 3 à 6 mois (≥ 1 an si PTH complexe).",
      "Le moyen fessier est le muscle prioritaire (stabilité latérale, boiterie de Duchenne) ; ne pas le mettre en unipodal s'il est à 3/5.",
      "En géria, la prothèse est un <b>antécédent</b> : le motif s'écrit souvent « revalidation à la marche » ; cherche chute, état antérieur, aide technique, peur de tomber.",
      "Une douleur qui réapparaît ou s'aggrave après une PTH doit faire penser à une complication : phlébite, descellement, infection (sepsis), luxation."
    ],
    pro: [
      { id: "coxa", titre: "1. Coxarthrose : facteurs de risque, clinique, chirurgie conservatrice", src: ["go_coxa", "go_fiche4", "go_coxmsp", "go_trcox"], html: `
<p>La coxarthrose est l'arthrose de la hanche (coxo-fémorale). Elle est le plus souvent <b>bilatérale</b>. Voir aussi la fiche « Arthrose : généralités ».</p>
<p><b>Facteurs de risque de survenue</b> (cours COXARTHROSE et fiche 4) :</p>
${UL(["Âge (± 56 ans dans le cours) ; quand l'âge est le seul facteur, on parle de coxarthrose <b>primitive</b> (10 à 12 % selon la fiche 4, 10 % selon la synthèse OTR).",
"Sexe : pas de différence nette entre hommes et femmes.",
"Malformations luxantes de hanche : la <b>dysplasie congénitale</b> représente 30 % des coxarthroses secondaires ; subluxation.",
"<b>Protrusion acétabulaire</b> : tête fémorale trop incluse dans un cotyle trop profond, prédominance féminine (5-8 % selon la fiche 4).",
"<b>Caput varum</b> (rétroversion) : déplacement de la tête fémorale vers le bas, le dedans et l'arrière (40 % selon la fiche 4).",
"Traumatismes de hanche (3 %) ; inégalité de longueur des MI (1 à 2 % si plus de 3 à 4 cm après 30 ans d'évolution).",
"Génétique, antécédents familiaux.",
"Sports intensifs (foot, volley, basket, rugby, tennis) ; professions à impacts répétés sur les MI ou port de charges lourdes (> 50 kg pendant > 10 ans).",
"Surcharge pondérale : facteur discuté, mais si présente, coxarthrose plutôt bilatérale."])}
<p><b>Clinique</b> : douleur mécanique localisée au pli de l'aine, à la cuisse, au genou ou à la fesse, sourde et diffuse, provoquée par la charge et l'utilisation, calmée par la décharge et le repos ; raideur ; boiterie. Radio : <b>pincement articulaire supéro-externe</b> (+ ostéophytes, géodes, condensation). Indice algo-fonctionnel de <b>Lequesne</b> : au-delà de 10, facteur de risque de PTH (fiche 4). Autres scores cités : HOOS, WOMAC.</p>
<p>Progression : pas de seuil symptomatique validé, on la juge sur l'évolution radiologique, lente en général ; formes destructrices rapides ou semi-rapides = 7 à 10 % des cas.</p>
<p><b>Chirurgie conservatrice</b> (extra-articulaire) : réservée aux patients <b>jeunes</b> avec vice architectural (dysplasie) objectivé par coxométrie. Pas indiquée chez la personne âgée (consolide moins bien, risque de nécrose de la tête, articulation déjà abîmée).</p>
${T([
["Butée ostéoplastique", "Greffe osseuse prélevée sur l'aile iliaque qui prolonge le toit du cotyle (plus de surface, moins de pression). Voie antérieure.", "Appui suspendu 6 semaines puis progressif (balance) ; flexion de hanche limitée les premières semaines (ne pas solliciter la butée) ; pas de massage profond (hématome)."],
["Ostéotomie fémorale de <b>varisation</b>", "Région intertrochantérienne ; diminue l'angle cervico-diaphysaire ; indication coxa valga (cliché de recentrage en abduction).", "Appui après consolidation (± 3 mois) ; <b>boiterie</b> plusieurs mois (moyen fessier raccourci, bras de levier plus petit) ; inégalité de longueur aux dépens du MI opéré ; renfo du moyen fessier +++."],
["Ostéotomie fémorale de <b>valgisation</b>", "Augmente l'angle cervico-diaphysaire ; indication coxa vara (cliché en adduction).", "Appui après consolidation (± 3 mois) ; pas de boiterie ni d'inégalité de longueur."]
], ["Technique", "Principe", "Suites"])}
<p>Rééducation après chirurgie conservatrice : 1er temps = entretien de la mobilité, marche en <b>appui partiel de 15-20 kg</b> (celui qui limite le plus les contraintes sur la hanche), verrouillage du genou (co-contraction quadriceps / ischios), renfo du moyen fessier et du triceps sural, transferts sur assise haute ; vers J10-J15 marche en décharge avec aide technique, barres parallèles, balnéo. 2e temps = appui complet, marche, renforcement important (« les dysplasies sont souvent accompagnées de déficits des fléchisseurs et des fessiers »).</p>
<p><b>Indication de la PTH</b> : coxarthrose douloureuse et invalidante ; fracture du col fémoral chez la personne âgée (voir fiche Fracture du col). Durée de vie de la prothèse : 20 à 25 ans.</p>` },

      { id: "prot", titre: "2. La prothèse : composants, ciment, couples de friction", src: ["go_coxmsp", "go_trcox", "go_fiche4", "go_pthc", "go_rouss"], html: `
<p><b>Composants</b> : pièce fémorale = tige métallique + col + tête (métal, céramique ou polyéthylène) ; pièce cotyloïdienne = cupule (métal si non cimentée, polyéthylène si cimentée).</p>
${T([
["Cimentée", "Le ciment (résine) n'a aucun pouvoir adhésif : c'est un mortier qui comble l'espace entre l'os et la prothèse.", "Stabilité primaire (court terme) excellente, immédiate. Indiquée chez la <b>personne âgée</b> et en cas de mauvaise qualité osseuse.", "Reprise plus difficile (extraction du ciment, souvent trochantérotomie). Renfo musculaire +++ pour stabiliser à long terme."],
["Non cimentée", "Ancrage par <b>ostéo-intégration</b> (repousse osseuse dans les rugosités de la pièce).", "Stabilité primaire dépend de l'ajustage prothèse / fût fémoral ; stabilité secondaire (long terme) meilleure. Plutôt chez le <b>sujet jeune</b>.", "Prudence avec l'<b>appui monopodal</b> en post-op immédiat (l'appui monopodal charge la hanche de plusieurs fois le poids du corps)."]
], ["Fixation", "Principe", "Stabilité / indication", "En rééducation"])}
<p><b>Couples de friction</b> (cours PROTHÈSE DE HANCHE) : but = moins de débris d'usure, moins de descellement et d'ostéolyse. Céramique-céramique : usure très faible, débris bio-inertes, patients jeunes et actifs. Métal-métal : excellente résistance à l'usure, jeunes actifs. Polyéthylène réticulé : le plus utilisé (faible coût), usure d'autant plus précoce que le sujet est actif.</p>
<p><b>Autres arthroplasties</b> (surtout en traumatologie, Pr Rousseau) : prothèse céphalique (hémi-arthroplastie, tête + col, cotyle conservé) ; prothèse intermédiaire à double mobilité ; PTH d'emblée. Voir la fiche Fracture du col du fémur.</p>
<p>Le protocole opératoire à demander : date, voie d'abord, mode de fixation (ciment ou non), couple de friction, complications, reprise éventuelle, <b>consignes du chirurgien</b> (appui, amplitudes).</p>` },

      { id: "voies", titre: "3. Voies d'abord, mouvements luxants et délais", src: ["go_pthc", "go_fiche4", "go_coxa", "go_coxmsp", "go_trcox"], html: `
<p>Cahier des charges d'une voie d'abord : bonne exposition du cotyle, accès facile au canal fémoral, traumatisme musculaire minimal, respect des vaisseaux et nerfs. Le choix dépend surtout du chirurgien. Les voies mini-invasives réduisent l'incision (parfois 2 petites incisions).</p>
<p><b>Règle</b> : la tête prothétique se luxe du côté où les parties molles ont été fragilisées.</p>
${T([
["<b>Antérieure</b> (Hueter)", "Aucune section musculaire (passe entre les muscles) ; très technique, mini-invasive.", "Antérieure", "<b>Extension, abduction, rotation externe</b> (amplitudes extrêmes ou association des 3)", "Meilleures suites ; douleur post-op ; limiter l'appui monopodal au début (moyen fessier sollicité)."],
["<b>Antéro-externe</b> (Hardinge)", "Désinsertion du <b>moyen fessier</b> et du <b>vaste externe</b> (puis suture) + capsule.", "Antérieure", "<b>Extension, abduction, rotation externe</b>", "Risque de luxation faible ; reprise d'appui protégée par 2 cannes-béquilles quelques semaines ; <b>boiterie</b> (moyen fessier) ; risque de lésion du nerf glutéal supérieur (10 % selon une synthèse)."],
["<b>Antéro-externe</b> (Watson-Jones)", "Désinsertion de la partie antérieure du moyen fessier.", "Antérieure", "<b>Extension, abduction, rotation externe</b>", "Boiterie longue voire définitive ; rééducation plus difficile ; risque de luxation plus faible."],
["<b>Postérieure</b> (Moore et dérivées)", "Contourne le bord postérieur du moyen fessier ; <b>section des pelvi-trochantériens</b> et de la capsule postérieure (suturés).", "<b>Postérieure</b>", "<b>Flexion (dès 90°), adduction, rotation interne</b>", "Fessiers intacts : pas de boiterie, rééducation rapide, appui complet dans les premiers jours ; luxation plus fréquente les 3 premiers mois ; luxations récidivantes < 1 % depuis la suture systématique."],
["<b>Latérale</b> (trochantérotomie)", "Section du grand trochanter et du vaste externe ; réinsertion par fils d'acier ; voie la plus large.", "Selon le cas", "Selon le chirurgien", "Hanches luxées, raides, arthrodésées, <b>reprises</b> ; pseudarthrose trochantérienne (4-5 %) ; appui interdit ou partiel au début, <b>appui complet à consolidation (~3 mois)</b> ; stabilisateurs du bassin très sollicités en monopodal."]
], ["Voie", "Muscles touchés", "Instabilité", "Mouvements luxants", "Conséquences en rééducation"])}
<p><b>Chaque mouvement est dangereux dans son amplitude extrême ; la combinaison de 2 ou 3 mouvements augmente le risque.</b> Exemples de gestes luxants en voie postérieure : s'asseoir dans un fauteuil bas, croiser les jambes, ramasser un objet au sol en flexion du tronc, se tourner vers la table de nuit couché sur le dos. En voie antérieure : grand pas en arrière, pivot en rotation externe sur le pied opéré.</p>
<p><b>Délais</b> :</p>
${UL(["Cicatrisation des tissus mous lésés : <b>± 6 semaines</b> : délai minimum de précautions, à expliquer au patient (mouvements, conséquences, fréquence dans les AVJ) ; un « livret résumé » est indispensable.",
"Cicatrisation des <b>sutures</b> (capsule, pelvi-trochantériens, moyen fessier réinséré) : <b>3 mois</b> ; après ce délai, pratiquement plus de risque de luxation (voie postérieure).",
"Trochantérotomie, butée, greffe : appui et renforcement après consolidation osseuse (± 3 mois)."])}
${W("Les supports donnent deux délais (6 semaines et 3 mois). À l'examen : 6 semaines = tissus mous (pas de force ni d'endurance pour les muscles lésés) ; 3 mois = sutures et risque de luxation (surtout voie postérieure). Dis les deux.")}` },

      { id: "proto", titre: "4. Protocole de rééducation après PTH, phase par phase", src: ["go_pthc", "go_coxa", "go_trcox", "go_coxmsp", "go_rouss"], html: `
<p><b>Principes</b> : la PTH remplace l'articulation (suppression des douleurs, mobilité presque normale) mais la voie d'abord est une lésion supplémentaire à respecter. La rééducation est axée sur l'aspect <b>sensori-moteur</b> (proprioception, contrôle) plutôt que sur la force pendant la cicatrisation : le travail en force fragilise la suture, le travail en endurance favorise un <b>hématome péri-prothétique</b> (néfaste pour la stabilité passive, risque d'ossification). La récupération rapide des amplitudes maximales n'est <b>pas</b> un objectif : elle peut causer une luxation tardive par distension capsulaire (« la stabilité passive de l'implant est très fragile en post-op »).</p>
<p><b>Phase 1 : hospitalisation, J1 à J3-J4</b> (drains de Redon, perfusion, soins infirmiers : possibilités limitées)</p>
${UL(["Entretien articulaire (articulations sus- et sous-jacentes incluses), en respectant les mouvements luxants.",
"<b>Prévention des phlébites</b> : HBPM, installation au lit, légère déclive des MI, contractions isométriques, pompe du mollet, surveillance (Homans, ballant du mollet), <b>lever précoce dès J1-J2 avec bas de contention</b>.",
"Surveillance des escarres si le patient bouge peu.",
"Après ablation des drains et de la perfusion : reprise progressive de la marche selon les <b>consignes d'appui du chirurgien</b>.",
"<b>Prévention des luxations</b> (période la plus à risque) : bonne installation au lit, sonnette, table de nuit et téléphone bien placés (éviter les rotations), éducation aux transferts (lever, coucher, s'asseoir, se relever), coussin anti-adduction.",
"Autonomie dans les AVJ (toilette, habillage). Escaliers possibles dès J1 avec une béquille selon une synthèse.",
"Au premier lever, prévenir le patient de l'impression de jambe plus longue (Pr Rousseau). On ne met pas debout avant que la position assise soit acquise."])}
<p><b>Bilan de sortie</b> : données administratives et mode de vie ; antécédents ayant une incidence ; histoire (ancienneté, progression, symptômes pré-op : douleur, raideur, impotence) ; objectif du patient ; date, technique et consignes ; douleur ; trophique (cicatrice, œdème, hématome) ; articulaire (3 DDL) ; musculaire (« la 2e semaine, c'est trop tôt pour un bilan de force ; si pas de contre-indication (butée, trochantérotomie, greffe) : mobilité active sans résistance, surtout des stabilisateurs latéraux ») ; fonctionnel (équilibre debout, transfert du poids, transferts et marche avec aides techniques, AVJ) ; <b>connaissances du patient sur la prévention des luxations</b>.</p>
<p><b>Phase 2 : à domicile ou au cabinet (à partir de la 2e-3e semaine)</b></p>
${UL(["<b>Douleur</b> : disparaît presque totalement après PTH. Si elle persiste : cicatrice ? hématome ? douleur musculaire ou neurologique ? Si elle réapparaît ou s'aggrave : complication (phlébite, descellement, sepsis).",
"<b>Trophique</b> : assouplissement de la cicatrice, adhérences péri-cicatricielles ; pas de massage profond (hématome).",
"<b>Articulaire</b> : si limitation, la cause est péri-articulaire (muscles, capsule), pas la prothèse ; objectif = amplitudes idéales pour les AVJ ; mobilisation passive, actif-aidée, active, contracter-relâcher (sans résistance en post-op immédiat) ; exercices globaux en charge. <b>Décoaptation contre-indiquée.</b>",
"<b>Flessum de hanche</b> = attitude vicieuse la plus fréquente ; peut être entretenu par un flessum de genou sous-jacent ou de la hanche controlatérale ; s'il est < 10°, retentissement fonctionnel faible (pas postérieur raccourci, compensé par une hyperlordose lombaire). Le test d'extensibilité du droit fémoral se fait après cicatrisation (6 semaines)."])}
<p><b>Récupération musculaire par groupe</b> (cours PROTHÈSE DE HANCHE) :</p>
${T([
["Tous les muscles lésés", "Déficit non évaluable les <b>4 premières semaines</b> (plus si trochantérotomie ou greffe) ; pas de testing des muscles touchés les 6 premières semaines."],
["Fléchisseurs et extenseurs de hanche (stabilité antéro-postérieure)", "Réveil musculaire rarement utile (pas de sidération comme au quadriceps) ; <b>renforcement à 2-3 mois</b> (cicatrisation et consolidation obtenues)."],
["Rotateurs externes (pelvi-trochantériens)", "Réparés dans les voies postérieures : <b>à ménager les 3 premières semaines</b> (6 semaines, voire 3 mois si suture, selon une synthèse) ; renforcement ensuite pour stabiliser et prévenir la luxation."],
["Stabilisateurs latéraux (moyen fessier)", "1) prise de conscience de l'abduction en DD, sans résistance, MI soutenu par le kiné ; 2) en DL, travail <b>excentrique aidé</b> ; 3) dès que la contraction est perçue : charge partielle puis complète, transferts latéraux (marche latérale), unipodal, équilibre et proprioception, marche. La meilleure sollicitation du moyen fessier est la marche en appui complet."]
], ["Groupe", "Conduite"])}
<p><b>Marche</b> : progression conditionnée par l'autorisation d'appui complet (butée, greffe, trochantérotomie) ; appui le plus souvent autorisé d'emblée ; si appui différé : canne-béquille. Dès l'appui complet : qualité de marche (longueur, hauteur, symétrie, rythme, qualité de l'appui et de la stabilité, ballant des bras), puis terrains variés, escaliers, endurance. « La qualité de la marche est le jugement du résultat de l'intervention par le patient. » Sevrage des cannes progressif (barres parallèles, déambulateur, 2 cannes simultanées puis en croisé) : un sevrage trop rapide ou une seule canne trop tôt donne une boiterie sévère (Pr Rousseau). Le pèse-personne (idéalement deux) aide à doser l'appui.</p>
<p><b>Résultat final</b> : 3 à 6 mois pour une PTH sur coxarthrose primitive ; au moins 1 an pour une PTH complexe ; « si on n'a pas tout récupéré après environ 1 an, on ne récupérera pas plus ».</p>` },

      { id: "edu", titre: "5. Éducation du patient : transferts, lit, béquilles, escaliers, AVJ, reprises", src: ["go_pthc", "go_edupth", "go_coxa", "go_transf"], html: `
<p>L'éducation est « très importante !!! » : statique, transferts, marche, escaliers, AVJ, sport. Toujours adapter à la voie d'abord.</p>
${T([
["Debout", "Éviter la station debout prolongée ; appui bipodal pieds légèrement écartés ; se retourner à petits pas et pivoter de préférence sur le MI sain."],
["Assis", "Éviter de croiser les jambes (surtout voie postérieure) ; éviter les assises trop basses et profondes (flexion > 90°) ; rehausseur de WC ; lit haut."],
["Assis → debout", "1) fesses à l'avant du siège ; 2) reculer les pieds ; 3) pencher le tronc en avant ; 4) mains sur les accoudoirs, pieds au sol ; 5) pousser sur MS et MI ; 6) se redresser ; 7) seulement alors prendre le déambulateur (ne jamais se lever en tirant sur la tribune)."],
["Debout → assis", "1) reculer avec le déambulateur jusqu'à sentir le siège derrière les jambes ; 2) lâcher le déambulateur ; 3) mains sur les accoudoirs ; 4) pencher le tronc et reculer les fesses ; 5) freiner la descente (on peut garder le MI opéré tendu devant)."],
["Coucher", "Coussin anti-adduction, ou coussin entre les jambes en décubitus latéral ; possibilité de dormir sur le côté opéré ; voie postérieure : dormir sur le dos ou sur le côté sain avec coussin entre les jambes ; entrer et sortir du lit du côté opéré sans croiser le MI opéré."],
["Béquilles", "<b>3-4 premières semaines : 2 béquilles</b>, le MI opéré n'est jamais seul : avancer les 2 béquilles, puis le MI opéré entre elles, puis le MI sain à côté ou un peu devant (ou béquilles et MI opéré ensemble). Quand la douleur diminue, avancer le sain plus loin (pas normal). Si problème d'équilibre : 1 béquille du côté sain avec le MI opéré. Avec une seule béquille : toujours côté <b>sain</b> (inconvénient : inclinaison du tronc)."],
["Sevrage des béquilles", "Plus de douleur, plus d'appréhension, bon équilibre à la marche (verrouillage du genou, stabilité antéro-postérieure et latérale du bassin), et si le patient n'avait pas de béquille avant l'opération."],
["Escaliers", "Monter : MI <b>sain</b> d'abord, puis le MI opéré avec la béquille. Descendre : MI <b>opéré</b> + béquille d'abord, puis le sain. Béquille du côté opposé à la rampe."],
["Ramasser un objet", "Pas de flexion antérieure importante (pince de préhension, fente avec jambe opérée en arrière selon la voie)."],
["Bain", "Pas avant <b>8 semaines</b> ; tabouret haut à côté de la baignoire, MI opéré du côté de la baignoire."],
["Conduite", "Permise après <b>4-6 semaines</b> (se renseigner auprès de l'assurance)."],
["Sport", "Natation à 4-6 semaines, nage normale à 3 mois ; vélo d'appartement les 6 premières semaines puis vélo de dame (cadre bas, moins de flexion) ; autres sports après 3 mois."]
], ["Situation", "Consigne"])}
<p>Selon la fiche éducation : on met en appui le MI <b>opéré</b> si l'on veut éviter l'extension (voie antérieure) et le MI <b>sain</b> si l'on veut éviter la flexion (voie postérieure).</p>
<p>Escaliers avec n'importe quelle prothèse de MI (CR 12/11/2026) : la jambe saine monte en premier ; la jambe opérée descend en premier.</p>` },

      { id: "anam", titre: "6. Anamnèse ciblée PTH en gériatrie", src: ["go_trcox", "go_fiche4", "go_cr2210", "go_rs_char", "go_lise2202", "go_rs_pth"], html: `
<p>Suis la trame géria de l'année (identité, motif / histoire, antécédents, médication, examens, chutes, aides techniques, habitat, entourage et aides, AVJ et loisirs, hygiène de vie, objectifs). Points propres à la PTH :</p>
${UL(["<b>BMI</b> (et variation de poids : dénutrition ?) ; sexe ; latéralité.",
"<b>Histoire</b> : coxarthrose ou fracture du col ? ancienneté, progression vers la PTH, symptômes pré-op (gêne fonctionnelle → objectifs réalistes).",
"<b>État antérieur</b> : limitations ou rétractions avant l'opération ? positions vicieuses (RE, flessum) ? aide technique avant (douleur, faiblesse, trouble vestibulaire) ? boiterie ? distance de marche ? Normalement on récupère toutes les amplitudes ; sinon, prothèse mal positionnée ?",
"<b>Protocole opératoire</b> : date, voie d'abord, fixation, complications, reprise, consignes du chirurgien (appui !).",
"Kiné après l'opération ? (cas 2026 : pas de kiné → boiterie entretenue). Sevrage des aides techniques : comment et quand ?",
"<b>Chutes</b> : depuis l'opération ? nombre, circonstances, temps au sol, relevé seul ? (« Est-ce qu'il a commencé à chuter depuis la hanche ? »). L'aide technique était-elle utilisée au moment de la chute ?",
"Habitation : escaliers, baignoire, hauteur du lit et des sièges, tapis ; entourage et aides.",
"Profession, sport, AVJ (port de charge, grandes amplitudes, conduite automobile).",
"Médication : antalgique (quand ? dernière prise avant la séance ?), anticoagulant (hématomes), antihypertenseurs (hypotension orthostatique).",
"Objectifs du patient."])}
<p><b>Conseils des profs</b> :</p>
${UL(["Une prothèse est un <b>antécédent</b>, pas l'histoire de la pathologie : chez un patient opéré il y a des années, écrire « revalidation à la marche » et chercher depuis quand il se dégrade (rapport 90 ans, Lise 2202 : « inutile de faire l'anamnèse au passé si le passé remonte à 10 ans »).",
"« Anamnèse au passé, bilans au présent » ; l'aide technique actuelle se décrit dans le bilan fonctionnel ; l'hygiène de vie se met à la fin (moins importante en géria).",
"À l'examen, la médication et les antécédents sont souvent donnés sur la fiche : ne pas les redemander inutilement.",
"Cas PTH G + trochantérite (2026) : informations à aller chercher = voie d'abord (antérieure), kiné post-op (aucune), examens complémentaires (aucun), traumatisme (aucun), depuis quand la douleur de trochanter (2 mois : demander des repères temporels)."])}` },

      { id: "bilans", titre: "7. Bilans après PTH (dans l'ordre de l'examen géria)", src: ["go_trcox", "go_fiche4", "go_cr0511", "go_cr2210", "go_pthc", "go_rs_pth"], html: `
${T([
["Constat d'attitude", "Position vicieuse (flessum hanche et genou, rotation externe, pied en équin), aide technique (à portée de main ?), faciès, bas de contention, perfusion, drains, chaussures, boiterie (Duchenne : épaule qui monte du côté opéré à l'appui)."],
["Psycho-cognitif", "Orienté ? MMSE si doute (anesthésie, hospitalisation, alcool peuvent révéler une démence) ; Hamilton si dépression suspectée ; COVI si anxiété ; peur de la luxation ou de tomber ; motivation, attentes (cas 2026 : « beaucoup d'attentes »). Fatigue ici ou à part."],
["Douleur", "Post-op direct : inflammatoire, diffuse ; ensuite quasi disparue. Localisation précise + palpation (trochanter, psoas, cicatrice), EVA repos / effort (quel effort ? après combien de temps ou de mètres ?), nuit (se rendort-il ? oui = positionnelle ; non = plutôt inflammatoire), facteurs, médication, douleur lombaire associée (cause possible de douleur de hanche)."],
["Cutané-trophique", "Cicatrice (pansement, adhérences, chéloïde, boursouflure), hématome (parfois invisible : articulation profonde), œdème (aller voir les <b>chevilles</b>, périmétrie, godet), TVP (Homans, ballant du mollet, Wells), escarres (talon, sacrum), état de la peau, amyotrophie. Rappeler les mouvements luxants pendant les manipulations."],
["Sensitif", "Si chute, diabète, alcool, cicatrice (hypoesthésie péri-cicatricielle normale), ou trouble neurologique : nerf cutané latéral de la cuisse (voie antérieure : déficit sensitif antéro-externe de cuisse, méralgie paresthésique), nerf glutéal supérieur (voies antéro-externe et latérale : fessiers), sciatique / fibulaire (steppage). Superficiel (pic-touche) et profond (3 positions)."],
["Respiratoire", "Seulement si antécédent (BPCO) ou essoufflement : dyspnée (Sadoul), SpO2, FC ; à l'effort dans le fonctionnel."],
["Articulaire", "Membre sain d'abord ; actif puis passif si limitation ; 3 DDL de la hanche, genou, cheville ; ne pas forcer les mouvements luxants (voie antérieure : prudence en extension, abduction, RE ; voie postérieure : flexion max 90°, adduction, RI), un DDL à la fois ; extension en DL (bassin bloqué) ou debout buste sur la table. MS en fonctionnel (béquillage)."],
["Musculaire", "Pas de testing des muscles lésés avant 6 semaines ; mobilité active sans résistance possible tôt. Ensuite : moyen fessier (« il faut mettre de la force : utile à la marche et en unipodal »), grand fessier (debout en extension, ou pont plus fonctionnel), psoas et ischios (triple flexion contre résistance), quadriceps assis, verrouillage du genou, pelvi-trochantériens et petit fessier (RI/RE assis, à justifier), triceps sural et releveurs, triceps brachial et préhension (aides techniques). Extensibilité : psoas (Thomas, après cicatrisation ; pas en bord de table trop tôt), droit fémoral. Palpation : contractures (moyen fessier, TFL, piriforme...)."],
["Fonctionnel", "Transferts (y compris lit : entrée côté opéré), équilibre assis (si utile), debout (bipodal, base réduite, yeux fermés, poussées, unipodal seulement si moyen fessier ≥ 3+/5 et pas trop tôt), marche (qualité puis quantité, aide technique bien réglée), Tinetti (pour voir la boiterie et le risque), TUG si Tinetti correct, lever de chaise (déclenche-t-il la douleur ?), 2MWT ou 6MWT, escaliers, relevé du sol (en dernier, justifié)."]
], ["Bilan", "Contenu spécifique"])}
<p>Cas 2026 (PTH G + trochantérite) : articulaire = <b>extension de hanche G limitée</b> (tissus péri-articulaires antérieurs jamais remis en tension, tissu cicatriciel résiduel) ; adduction G non testée (douloureuse : on le sait par la palpation et la douleur nocturne) ; musculaire = <b>faiblesse du moyen fessier et du psoas</b>. Équilibre assis : inutile chez ce patient ; unipodal : « pas si post-op hanche… mais pour ce patient c'est OK, il va bien mais n'a suivi aucune rééducation ».</p>
<p>Le Pr de géria : « Un bilan c'est toujours la même chose, on modifie une position ou on retire un mouvement » ; « on teste par positions » (déplacer le moins possible le patient) ; « on regarde hanche, genou, cheville dans tous les DDL des 2 membres EN FONCTION du cas ».</p>` },

      { id: "obj", titre: "8. Problèmes et objectifs court, moyen et long terme", src: ["go_fiche4", "go_trcox", "go_rs_char", "go_lise2202", "go_rs_pth", "go_2503_13"], html: `
<p>Règles géria : objectifs tirés des bilans, priorisés, sans mélanger les termes ; court terme = durée de l'hospitalisation ou des premières semaines ; « diminuer la douleur » n'est pas un objectif en soi (objectif global, tout le traitement y contribue) ; d'abord les objectifs « augmenter / améliorer », à la fin ceux d'« entretien » ; relevé du sol en dernier ; objectif final = retrouver l'état antérieur.</p>
${T([
["Court terme", "Éducation : prévention des luxations (selon la voie), transferts sécurisés, utilisation des béquilles, escaliers, prévention des chutes et de la TVP, hydratation ; rassurer ; trophicité de la cicatrice ; œdème (déroulé du pas, déclive, drainage) ; transferts autonomes et sécurisés (dont le lit) ; verrouillage du genou ; réveil et contrôle du moyen fessier (sans résistance) ; amplitudes fonctionnelles sans forcer les secteurs luxants ; flessum (postures < 2 min sous le seuil douloureux) ; marche avec aides techniques, déroulé du pas."],
["Moyen terme", "Poursuite des objectifs non atteints ; force fonctionnelle (moyen fessier +++, grand fessier, psoas, quadriceps) en charge ; extensibilité (psoas, droit fémoral) après 6 semaines ; équilibre debout et unipodal, proprioception ; qualité de marche (boiterie) ; sevrage progressif des aides techniques ; escaliers alternés."],
["Long terme", "Distance et endurance de marche, terrains variés ; prévention des chutes et relevé du sol ; reprise des activités (conduite, natation, vélo, club de marche...) ; autonomie complète, état antérieur."]
], ["Terme", "Objectifs types"])}
<p>Exemple chiffré du cas Hugo (95 ans, PTH G, chute) : court terme (hospitalisation) = diminuer la douleur du grand trochanter (froid, massage), améliorer flexion, RI et adduction de hanche G, renforcer ischios, psoas, grand et moyen fessier G, extensibilité ischios et psoas, dyspnée aux transferts, maintenir les transferts autonomes ; moyen terme (domicile) = stabilité debout (plan stable puis instable), unipodal progressif ; long terme = demi-tours, vitesse de marche, force de préhension.</p>` },

      { id: "ttt", titre: "9. Traitement pratique : exercices et techniques du cours", src: ["go_2504_24", "go_2502_20", "go_cr0511", "go_rs_pth", "go_pthc", "go_rouss", "go_lise2202"], html: `
<p><b>Principes géria</b> : première séance = contact, travail avec les mains, sans matériel ; installation semi-assise (dossier relevé à 30°, coussins), jamais en DD strict prolongé chez la personne âgée ni en DV / 4 pattes ; travailler dans la position où se trouve le patient ; expliquer le but fonctionnel de chaque exercice ; sécurité (pieds au sol, kiné bien placé).</p>
<p><b>PTH, 82 ans, faiblesse psoas, grand et moyen fessier (TU 3/5)</b> (pratique simulée 24/04/2025) :</p>
${UL(["Psoas : assis, lever le genou vers le plafond une dizaine de fois ; ou DD dossier relevé, triple flexion contre résistance à la cuisse ou à la cheville (active aussi les ischios). Flexion jambe tendue limitée à 20° alors que le patient lève la jambe genou fléchi : travailler genou fléchi.",
"Moyen fessier en DL : lever la jambe vers le plafond, progression, contraction isométrique en fin de mouvement.",
"Pont : grand fessier + ischios + pelvi-trochantériens + érecteurs du rachis (progression).",
"Quadriceps assis au bord de la table : tendre la jambe contre légère résistance.",
"Lever de chaise (fonctionnel)."])}
<p><b>PTH + fracture fémorale reprise (79 ans), semi-assise sur table</b> (20/02/2025) : ischios = freiner la flexion de genou, résistance au talon ; moyen fessier = écarter la jambe avec une résistance inférieure à la pesanteur, ou sur le côté en actif aidé ; grand fessier = pont ; quadriceps assis contre résistance. « Savoir comment installer le patient, comment on travaille et quel est le testing des muscles. »</p>
<p><b>PTH G + trochantérite (2026)</b> : renforcement musculaire + traitement de la tendinopathie du moyen fessier ; psoas assis sur chaise, lever la cuisse contre résistance ; tendinopathie : patient en DL, détente des contractures (pression statique) ; palper le psoas en comparatif (rétraction fréquente après une boiterie prolongée).</p>
<p><b>Techniques détaillées du cas type « PTH 03-10 »</b> :</p>
${UL(["Mobilisations passives avec prises rassurantes. Flexion : prise « berceau », MI contre le thorax du kiné, bloquer l'EIAS opposée.",
"Extension / réduction du flessum : DL (ou DV si supporté), rapprocher le patient, bloquer le bassin, aller jusqu'à la barrière motrice et travailler à ce niveau ; étirement du psoas jambe en dehors de la table ; pression statique sur le psoas hanche fléchie.",
"Abduction en DD jusqu'à la barrière motrice puis accentuer.",
"Renfo du moyen fessier : DD en concentrique (moment résistant nul au départ) → DL isométrique puis excentrique puis concentrique → chaîne fermée debout (aller chercher un objet en haut à droite avec le bras gauche, transferts de poids).",
"Équilibre au fauteuil : se redresser, chercher des objets à droite et à gauche (stabilisation latérale), coussin sous les fesses ; vers l'avant : le patient pousse un bâton tenu par le kiné (travail vers l'avant car peur de chuter en avant) ; puis debout bipodal, unipodal, avec tribune puis canne.",
"Quadriceps : faire travailler le côté opposé, contraction du tibial antérieur contre résistance pour « réveiller » le quadriceps (chaîne d'extension).",
"Antalgie : cryothérapie, TENS conventionnel, interférentiel."])}
<p><b>Pr Rousseau</b> : travailler d'abord le moyen fessier puis les synergies globales ; l'excentrique est plus intéressant que le concentrique ; isométrique précoce au lit ; élastiques à domicile ; éviter les stations debout prolongées en décharge (schéma « hanché »).</p>
<p><b>Patient 90 ans, PTH ancienne, chutes</b> (Lise 2202) : moyen fessier +++ (écraser la main du kiné en DD, pont, extension de hanche debout, transfert assis-debout) ; « jamais en DD strict ni en DL si le patient est âgé et inconfortable » ; on ne lui enlève pas sa canne ; transferts assis-couché avec la jambe saine qui soulève l'autre.</p>
${W("Contre-indications à garder en tête : décoaptation ; résistance et endurance des muscles lésés avant 6 semaines ; mouvements luxants combinés ; massage profond sur hématome ; unipodal si moyen fessier < 3+ ; testing du moyen fessier contre résistance à 1 mois d'une reprise avec cerclage du trochanter.")}` },

      { id: "step", titre: "10. PTH avec steppage et complications neurologiques", src: ["go_lisepth", "go_2503_13", "go_2502_27", "go_trcox", "go_rs_pth"], html: `
<p>Les complications neurologiques après PTH sont <b>rares</b> mais tombent en MSP (« PTH avec steppage »).</p>
${T([
["Nerf cutané latéral de la cuisse (fémoro-cutané)", "Voie antérieure ; compression", "Déficit purement <b>sensitif</b> de la face antéro-externe de la cuisse : <b>méralgie paresthésique</b> (paresthésies, brûlures)."],
["Nerf(s) glutéal(aux)", "Voies antéro-externe et latérale", "Perte d'innervation de la partie antérieure des fessiers : faiblesse du moyen fessier, boiterie de Duchenne."],
["Nerf sciatique / fibulaire commun", "Rare (étirement, compression, positionnement)", "Déficit des releveurs du pied : <b>steppage</b> (le pied tombe en flexion plantaire, le patient lève haut le genou), troubles sensitifs du dos du pied."],
["Nerfs cutanés de la cicatrice", "Toutes les voies", "Diminution de sensibilité autour de la cicatrice : <b>normale</b>."]
], ["Nerf", "Contexte", "Signes"])}
<p><b>Cas de cours : Marie-Reine, 78 ans, PTH D à 7 semaines</b> (pratique simulée, correction 09/11) : lève haut le genou D à la marche, douleur du pied 7/10 (5/10 au repos), pas de douleur de hanche, douleur de type neurologique, face dorsale du pied insensible (pic-touche), 3 positions correctes, <b>releveur du pied 0/5</b>, moyen fessier 4/5, psoas 4/5, le reste 5/5, Tinetti 26/28, unipodal D très difficile, steppage sans orthèse. Objectifs : renforcer les muscles déficitaires, équilibre, périmètre de marche, <b>prévention liée au problème neurologique</b> (risque d'accrochage du pied, chute, orthèse releveur), réentraînement à l'effort.</p>
<p><b>Cas Charles, 79 ans (PTH D 2019, chutes)</b> : pied D qui accroche les obstacles, attaque du talon difficile à D (pied presque à plat), éversion incomplète, <b>tibial antérieur / fibulaires D 3/5</b> contre 5/5 à G, boiterie de Duchenne D, sensibilité profonde diminuée à D (orteils 5/10). Traitement : stimulation des fibulaires et du tibial antérieur (exercice fonctionnel, Bobath, Perfetti, électrostimulation), déroulé du pas sur parcours. Correction du 27/02 : ne pas tester que le tibial antérieur, tester les autres muscles du MI ; l'endurance au métronome n'était pas nécessaire ici.</p>
<p><b>Conduite à tenir en MSP</b> : bilan sensitif (dos du pied, jambe, cicatrice) et moteur (releveurs, fibulaires, extenseur de l'hallux, moyen fessier), recherche de l'origine (hanche ? lombaire ? polynévrite ?), orthèse releveur (attelle anti-équin) pour la sécurité, électrostimulation et renfo des releveurs, travail du déroulé et de la hauteur du pas, éducation (chaussures fermées, éclairage, obstacles), prévention des chutes, et signaler au médecin un déficit nouveau.</p>
${W("Dans les notes de Lise, l'orthèse est appelée « GODIVILLA » : nom non standard, probablement une orthèse releveur du pied. À faire confirmer.")}` },

      { id: "pieges", titre: "11. Pièges du jury, red flags et critères d'arrêt", src: ["go_cr0511", "go_cr2210", "go_rs_char", "go_rs_pth", "go_trcox", "go_2505_15"], html: `
${UL(["<b>Red flags après PTH</b> : douleur qui réapparaît ou augmente (descellement, infection), fièvre, cicatrice rouge chaude qui coule (sepsis), mollet douloureux et chaud, perte du ballant (TVP → risque d'embolie pulmonaire), douleur thoracique ou dyspnée brutale (embolie), raccourcissement + rotation du MI avec douleur brutale après un mouvement (<b>luxation</b>), déficit neurologique nouveau.",
"Ne jamais faire de décoaptation ; ne pas aller chercher les amplitudes extrêmes dans les secteurs luxants.",
"Ne pas mettre en unipodal un patient dont le moyen fessier est à 3/5 : le dire et justifier.",
"Ne pas faire tous les tests : « ne pas faire de test plus dur si le test précédent n'est pas OK » (Tinetti mauvais → pas de TUG ni 6MWT) ; à 2 jours post-op, un Tinetti ou un 6MWT n'a pas de sens.",
"Toujours justifier un bilan des MS (béquilles, tribune, transferts) ; « en pratique, pour ce patient actif de 68 ans, on ne ferait pas les MS ».",
"Une douleur de hanche peut venir du rachis lombaire : poser la question.",
"Après une boiterie prolongée post-PTH : rétraction du psoas et tendinopathie du moyen fessier (trochantérite) fréquentes.",
"Préciser la position de chaque bilan et la raison du choix (« attention à la manière de justifier »).",
"Hématome important (anticoagulant) : pas de massage profond, pas de crochetage.",
"Rassurer le patient anxieux qui craint sa prothèse (cas Hugo : « très anxieux, craint des complications liées à sa prothèse »)."])}` }
    ],
    qcm: [], patients: [], cas: []
  };
  FICHES.push(pth);

  pth.qcm.push(
    q("h01", "coxa", "La coxarthrose est le plus souvent :", ["Bilatérale"], ["Toujours unilatérale", "Limitée au sujet de moins de 40 ans", "Inflammatoire"], "go_coxmsp"),
    q("h02", "coxa", "Quelle part des coxarthroses secondaires est due à une dysplasie congénitale de hanche selon le cours ?", ["30 %"], ["3 %", "60 %", "90 %"], "go_coxa"),
    q("h03", "coxa", "La protrusion acétabulaire correspond à :", ["Une tête fémorale trop incluse dans un cotyle trop profond"], ["Une tête fémorale déplacée vers le bas, le dedans et l'arrière", "Un toit du cotyle trop court", "Une fracture du fond du cotyle"], "go_coxa"),
    q("h04", "coxa", "Le caput varum correspond à :", ["Un déplacement de la tête fémorale vers le bas, le dedans et l'arrière"], ["Une tête trop incluse dans le cotyle", "Une augmentation de l'angle cervico-diaphysaire", "Une dysplasie du toit"], "go_coxa"),
    q("h05", "coxa", "Signe radiologique typique de la coxarthrose cité dans la fiche 4 :", ["Pincement articulaire supéro-externe"], ["Pincement inféro-interne isolé", "Ostéopénie mouchetée", "Liseré de descellement"], "go_fiche4"),
    q("h06", "coxa", "Localisations possibles de la douleur de coxarthrose (plusieurs réponses) :", ["Aine / cuisse", "Genou", "Fesse"], ["Talon exclusivement", "Épaule homolatérale"], "go_fiche4", "Une douleur de genou peut être une douleur projetée de la hanche."),
    q("h07", "coxa", "Selon la fiche 4, un indice de Lequesne supérieur à 10 :", ["Est un facteur de risque de PTH"], ["Signifie une hanche normale", "Contre-indique la PTH", "Signe une coxarthrose inflammatoire"], "go_fiche4"),
    q("h08", "coxa", "La chirurgie conservatrice de hanche (butée, ostéotomie) est indiquée :", ["Chez le patient jeune avec vice architectural (dysplasie)"], ["Chez la personne âgée avec coxarthrose évoluée", "En cas de fracture du col", "Après une luxation de PTH"], "go_trcox", "Chez la personne âgée : consolidation moins bonne, risque de nécrose de la tête, articulation déjà abîmée."),
    q("h09", "coxa", "Après une butée ostéoplastique, l'appui est :", ["Suspendu 6 semaines puis progressif"], ["Complet dès J1", "Interdit 6 mois", "Partiel 15 jours puis complet"], "go_coxa"),
    q("h10", "coxa", "Quelle ostéotomie entraîne une boiterie durable et une inégalité de longueur aux dépens du MI opéré ?", ["Ostéotomie de varisation"], ["Ostéotomie de valgisation", "Butée ostéoplastique", "PTH par voie postérieure"], "go_coxa", "La varisation raccourcit le bras de levier du moyen fessier."),
    q("h11", "coxa", "Appui partiel qui limite le plus les contraintes sur la hanche selon le cours COXARTHROSE :", ["15 à 20 kg"], ["5 kg", "40 kg", "50 % du poids du corps"], "go_coxa"),
    q("h12", "prot", "La prothèse cimentée :", ["A une stabilité primaire immédiate assurée par le ciment"], ["Repose sur l'ostéo-intégration", "Est réservée aux sujets jeunes", "Interdit l'appui pendant 3 mois"], "go_fiche4"),
    q("h13", "prot", "Le ciment de la PTH :", ["N'a aucun pouvoir adhésif : c'est un mortier qui comble l'espace"], ["Colle chimiquement la prothèse à l'os", "Se résorbe en 6 semaines", "Remplace le cartilage"], "go_coxmsp"),
    q("h14", "prot", "La PTH non cimentée (plusieurs réponses) :", ["Repose sur l'ostéo-intégration", "Impose de la prudence avec l'appui monopodal au début", "Est plutôt indiquée chez le sujet jeune"], ["Est la règle chez la personne âgée ostéoporotique", "N'a aucune stabilité à long terme"], "go_trcox"),
    q("h15", "prot", "Le couple de friction le plus utilisé (faible coût) est :", ["Le polyéthylène réticulé"], ["La céramique-céramique", "Le métal-métal", "Le titane-titane"], "go_pthc"),
    q("h16", "prot", "La durée de vie annoncée d'une PTH est d'environ :", ["20 à 25 ans"], ["5 ans", "50 ans", "Illimitée"], "go_trcox"),
    q("h17", "voies", "Mouvements luxants après PTH par voie postérieure (plusieurs réponses) :", ["Flexion au-delà de 90°", "Adduction", "Rotation interne"], ["Extension", "Rotation externe"], "go_pthc"),
    q("h18", "voies", "Mouvements luxants après PTH par voie antérieure ou antéro-externe (plusieurs réponses) :", ["Extension", "Abduction", "Rotation externe"], ["Flexion", "Rotation interne"], "go_pthc"),
    q("h19", "voies", "Quels muscles sont sectionnés dans la voie postérieure de Moore ?", ["Les pelvi-trochantériens"], ["Le moyen fessier", "Le psoas", "Le droit fémoral"], "go_pthc"),
    q("h20", "voies", "Quels muscles sont désinsérés dans la voie antéro-externe de Hardinge ?", ["Moyen fessier et vaste externe"], ["Pelvi-trochantériens", "Grand fessier et ischio-jambiers", "Aucun muscle"], "go_pthc"),
    q("h21", "voies", "Principal inconvénient de la voie antéro-externe :", ["Boiterie (moyen fessier touché), parfois longue voire définitive"], ["Luxation postérieure très fréquente", "Pseudarthrose du trochanter", "Paralysie du nerf sciatique fréquente"], "go_coxa"),
    q("h22", "voies", "Principal inconvénient de la voie postérieure :", ["Risque de luxation postérieure plus élevé les premiers mois"], ["Boiterie définitive", "Appui interdit 3 mois", "Section du moyen fessier"], "go_pthc"),
    q("h23", "voies", "La voie antérieure de Hueter :", ["Ne sectionne aucun muscle"], ["Sectionne les pelvi-trochantériens", "Nécessite une trochantérotomie", "Interdit la flexion à 90°"], "go_trcox"),
    q("h24", "voies", "Indications de la trochantérotomie (plusieurs réponses) :", ["Reprise de prothèse", "Hanche raide ou arthrodésée", "Hanche luxée"], ["Coxarthrose primitive simple du sujet de 70 ans", "Fracture du poignet"], "go_pthc"),
    q("h25", "voies", "Complication majeure de la trochantérotomie :", ["Pseudarthrose trochantérienne"], ["Luxation antérieure", "Algodystrophie du pied", "Paralysie du nerf radial"], "go_pthc"),
    q("h26", "voies", "Après trochantérotomie, l'appui complet est autorisé :", ["À la consolidation, vers 3 mois post-op"], ["Dès J1", "À 15 jours", "Jamais"], "go_fiche4"),
    q("h27", "voies", "Temps de cicatrisation des tissus mous lésés après PTH :", ["Environ 6 semaines"], ["10 jours", "1 an", "3 jours"], "go_pthc"),
    q("h28", "voies", "Après PTH par voie postérieure, le risque de luxation devient faible après :", ["Environ 3 mois (cicatrisation des sutures)"], ["48 heures", "10 jours", "2 ans"], "go_pthc"),
    q("h29", "voies", "Une flexion de hanche est déjà considérée comme dangereuse en voie postérieure à partir de :", ["90°"], ["30°", "45°", "130°"], "go_pthc"),
    q("h30", "voies", "Le risque de luxation augmente surtout quand :", ["On combine 2 ou 3 mouvements luxants en amplitude extrême"], ["Le patient marche en appui complet", "On fait des contractions isométriques", "On mobilise la cheville"], "go_pthc"),
    q("h31", "voies", "Geste luxant typique après PTH postérieure :", ["S'asseoir dans un fauteuil bas en croisant les jambes"], ["Faire un pas en arrière jambe tendue", "Marcher en terrain plat", "Écarter la jambe en DD de 20°"], "go_pthc", "Flexion > 90° + adduction + rotation interne."),
    q("h32", "proto", "La PTH redonne (plusieurs réponses) :", ["Une articulation indolore", "Une mobilité proche de la normale"], ["La force musculaire perdue", "Le schéma de marche normal", "L'extensibilité musculaire"], "go_pthc", "La PTH ne redonne ni la force, ni l'endurance, ni l'extensibilité, ni le schéma de marche."),
    q("h33", "proto", "Le lever précoce après PTH a lieu :", ["Dès J1-J2, avec bas de contention"], ["Après ablation des fils à J15", "Après 6 semaines", "Après la consolidation à 3 mois"], "go_pthc"),
    q("h34", "proto", "Prévention des phlébites après PTH (plusieurs réponses) :", ["HBPM", "Légère déclive des MI et contractions isométriques", "Lever précoce avec bas de contention"], ["Massage profond du mollet", "Immobilisation stricte au lit 10 jours"], "go_pthc"),
    q("h35", "proto", "La mobilisation en décoaptation de la hanche après PTH est :", ["Contre-indiquée"], ["Recommandée dès J3", "Indiquée pour gagner l'extension", "Autorisée après 15 jours"], "go_pthc"),
    q("h36", "proto", "Pendant combien de temps éviter la résistance et l'endurance pour les muscles lésés ?", ["6 semaines"], ["1 semaine", "6 mois", "Aucune restriction"], "go_pthc"),
    q("h37", "proto", "Pourquoi éviter le travail en endurance de la hanche en post-op ?", ["Risque d'hématome péri-prothétique, néfaste pour la stabilité"], ["Risque de pseudarthrose du col", "Risque d'algodystrophie", "Il n'y a aucune raison"], "go_pthc"),
    q("h38", "proto", "Après PTH, la récupération des amplitudes maximales :", ["N'est pas un objectif principal (risque de luxation tardive par distension capsulaire)"], ["Doit être obtenue en 10 jours", "Se fait par décoaptation", "Est le premier objectif du court terme"], "go_pthc"),
    q("h39", "proto", "Le déficit musculaire après PTH n'est pas évaluable pendant :", ["Les 4 premières semaines (plus si trochantérotomie ou greffe)"], ["Les 2 premiers jours", "Les 6 premiers mois", "Il est évaluable dès J1 au testing"], "go_pthc"),
    q("h40", "proto", "Renforcement des fléchisseurs et extenseurs de hanche après PTH :", ["À 2-3 mois post-op"], ["Dès J2 contre résistance maximale", "Jamais", "Seulement après 1 an"], "go_pthc"),
    q("h41", "proto", "Les pelvi-trochantériens réparés en voie postérieure sont à ménager :", ["Les 3 premières semaines (cours PROTHÈSE DE HANCHE)"], ["2 jours", "1 an", "Ils ne sont jamais touchés"], "go_pthc"),
    q("h42", "proto", "Ordre de progression du travail du moyen fessier (cours) :", ["Prise de conscience de l'abduction en DD sans résistance → excentrique aidé en DL → charge partielle puis complète, unipodal"], ["Unipodal d'emblée → DL contre résistance → DD", "Résistance maximale en DL dès J2", "Pas de travail du moyen fessier"], "go_pthc"),
    q("h43", "proto", "La meilleure sollicitation du moyen fessier après PTH, quand c'est permis, est :", ["La marche en appui complet"], ["L'isocinétisme à J5", "Le DV jambe tendue", "Le vélo couché"], "go_coxmsp"),
    q("h44", "proto", "L'attitude vicieuse la plus fréquente après PTH est :", ["Le flessum de hanche"], ["Le recurvatum de genou", "La rotation interne de hanche", "L'abduction fixée"], "go_pthc"),
    q("h45", "proto", "Un flessum de hanche inférieur à 10° :", ["A peu de retentissement (pas postérieur raccourci, hyperlordose compensatrice)"], ["Empêche toute marche", "Impose une reprise chirurgicale", "N'existe jamais après PTH"], "go_pthc"),
    q("h46", "proto", "Si une limitation articulaire persiste après PTH, la cause est en général :", ["Les structures péri-articulaires (muscles, capsule)"], ["La prothèse elle-même", "Le cartilage restant", "Le ciment"], "go_pthc"),
    q("h47", "proto", "Résultat final d'une PTH sur coxarthrose primitive :", ["3 à 6 mois"], ["2 semaines", "5 ans", "Il n'y a pas de résultat final"], "go_pthc"),
    q("h48", "proto", "Une douleur qui réapparaît ou s'aggrave à distance d'une PTH doit faire penser à (plusieurs réponses) :", ["Descellement", "Infection (sepsis)", "Phlébite"], ["Évolution normale", "Simple courbature"], "go_pthc"),
    q("h49", "proto", "Selon le Pr Rousseau, avant le premier lever après PTH, il faut prévenir le patient :", ["Qu'il aura l'impression d'avoir une jambe plus longue"], ["Qu'il ne marchera plus", "Qu'il doit garder la jambe croisée", "Qu'il ne doit pas s'asseoir pendant 3 mois"], "go_rouss"),
    q("h50", "proto", "Le sevrage des cannes trop rapide ou le passage trop tôt à une seule canne entraîne :", ["Une boiterie sévère"], ["Une luxation postérieure systématique", "Une algodystrophie", "Rien de particulier"], "go_rouss"),
    q("h51", "edu", "Après PTH, pendant combien de temps utilise-t-on 2 béquilles selon le cours ?", ["Les 3-4 premières semaines"], ["2 jours", "6 mois", "Jamais : une seule suffit"], "go_pthc"),
    q("h52", "edu", "Avec une seule canne ou béquille, on la tient :", ["Du côté sain"], ["Du côté opéré", "Indifféremment", "Devant soi à deux mains"], "go_edupth"),
    q("h53", "edu", "Dans les escaliers après PTH (plusieurs réponses) :", ["On monte avec la jambe saine en premier", "On descend avec la jambe opérée en premier"], ["On monte avec la jambe opérée en premier", "On descend avec la jambe saine en premier"], "go_pthc", "« Le bon monte au paradis, le mauvais descend en enfer »."),
    q("h54", "edu", "Conditions de sevrage des béquilles (plusieurs réponses) :", ["Plus de douleur ni d'appréhension", "Bon équilibre (verrouillage du genou, stabilité du bassin)", "Pas de béquille avant l'opération"], ["Dès J3 si le patient le souhaite", "Quand la cicatrice est fermée, peu importe le reste"], "go_pthc"),
    q("h55", "edu", "Reprise de la conduite après PTH :", ["Après 4 à 6 semaines"], ["Après 3 jours", "Après 6 mois", "Jamais"], "go_pthc"),
    q("h56", "edu", "Le bain en baignoire après PTH est autorisé :", ["Pas avant 8 semaines"], ["Dès la sortie de l'hôpital", "Après 1 an", "Après 2 semaines"], "go_pthc"),
    q("h57", "edu", "Reprise de la natation après PTH :", ["4 à 6 semaines (nage normale à 3 mois)"], ["Dès J3", "Après 1 an", "Jamais"], "go_pthc"),
    q("h58", "edu", "Pourquoi conseiller un vélo de dame après PTH ?", ["Le cadre bas demande moins de flexion de hanche"], ["Il est plus léger", "Il évite l'extension de hanche", "Il permet de garder les jambes croisées"], "go_edupth"),
    q("h59", "edu", "Pour se lever d'une chaise après PTH, en dernier on :", ["Prend appui sur le déambulateur une fois redressé"], ["Tire sur le déambulateur pour se lever", "Croise les jambes", "Avance les pieds loin devant"], "go_pthc", "Ne jamais se lever en tirant sur la tribune."),
    q("h60", "edu", "Après PTH par voie postérieure, on conseille au lit :", ["Dormir sur le dos ou sur le côté sain avec un coussin entre les jambes"], ["Dormir sur le ventre jambes croisées", "Dormir en chien de fusil genoux à la poitrine", "Supprimer tout coussin"], "go_trcox"),
    q("h61", "edu", "Autres sports (que natation et vélo) après PTH :", ["Après 3 mois"], ["Après 2 semaines", "Après 2 ans", "Jamais"], "go_pthc"),
    q("h62", "anam", "En géria, chez un patient opéré d'une PTH il y a 10 ans, le motif s'écrit plutôt :", ["Revalidation à la marche (la PTH est un antécédent)"], ["Histoire de la PTH", "Coxarthrose aiguë", "Luxation de PTH"], "go_rs_char"),
    q("h63", "anam", "Éléments du protocole opératoire à demander (plusieurs réponses) :", ["Voie d'abord", "Mode de fixation", "Consignes du chirurgien (appui)"], ["Nom de l'anesthésiste", "Couleur de la prothèse"], "go_trcox"),
    q("h64", "anam", "Selon le rapport corrigé, à l'examen on évite de redemander :", ["La médication et les antécédents, qui seront donnés sur la fiche"], ["Les chutes", "L'objectif du patient", "Le type d'habitation"], "go_rs_pth"),
    q("h65", "bilans", "Douleur nocturne de hanche : si le patient se rendort facilement, on pense plutôt à :", ["Une douleur positionnelle / de compression"], ["Une douleur inflammatoire", "Un descellement", "Une TVP"], "go_cr2210"),
    q("h66", "bilans", "Dans le cas PTH G + trochantérite (2026), l'extension de hanche G est limitée par :", ["Les tissus péri-articulaires antérieurs et le tissu cicatriciel résiduel"], ["La prothèse mal posée", "Une luxation postérieure", "Le moyen fessier contracturé"], "go_cr0511"),
    q("h67", "bilans", "Conclusion musculaire du cas PTH G + trochantérite (2026) :", ["Faiblesse du moyen fessier et du psoas"], ["Faiblesse du quadriceps et du triceps sural", "Force normale partout", "Paralysie des releveurs"], "go_cr0511"),
    q("h68", "bilans", "Chez ce même patient, on ne teste pas l'adduction de hanche G parce que :", ["Elle est douloureuse (on le sait par la palpation et la douleur nocturne)"], ["C'est un mouvement luxant en voie antérieure", "Elle est toujours normale", "Le patient refuse"], "go_cr0511"),
    q("h69", "bilans", "Pourquoi faire un Tinetti chez un patient PTH actif sans risque de chute (cas 2026) ?", ["Pour analyser la boiterie et d'autres éléments de la marche"], ["Parce qu'il est obligatoire à l'INAMI pour tout patient", "Pour remplacer le bilan articulaire", "Pour mesurer la force du moyen fessier"], "go_cr0511"),
    q("h70", "bilans", "But du lever de chaise chez le patient PTH avec trochantérite (2026) :", ["Voir si le mouvement déclenche la douleur"], ["Mesurer la VO2max", "Tester les MS", "Évaluer la cognition"], "go_cr0511"),
    q("h71", "bilans", "Après une boiterie prolongée post-PTH, quel muscle faut-il palper en comparatif (rétraction fréquente) ?", ["Le psoas"], ["Le biceps brachial", "Le soléaire", "Le carré des lombes"], "go_cr2210"),
    q("h72", "bilans", "Après PTH, pourquoi aller voir les chevilles au bilan trophique ?", ["La pompe circulatoire fonctionne moins : œdème déclive"], ["Pour chercher une entorse", "Pour mesurer la longueur du MI", "Ce n'est pas utile"], "go_trcox"),
    q("h73", "bilans", "Un moyen fessier coté 3/5 implique :", ["De ne pas tester l'unipodal et de l'expliquer"], ["De faire un unipodal yeux fermés", "De faire un 6MWT", "Un relevé du sol immédiat"], "go_2503_27"),
    q("h74", "step", "Le steppage traduit :", ["Un déficit des releveurs du pied"], ["Un déficit du moyen fessier", "Un flessum de hanche", "Une raideur du genou"], "go_lisepth"),
    q("h75", "step", "Lésion du nerf cutané latéral de la cuisse (voie antérieure) :", ["Déficit sensitif pur de la face antéro-externe de la cuisse (méralgie paresthésique)"], ["Paralysie du quadriceps", "Steppage", "Perte du réflexe achilléen"], "go_trcox"),
    q("h76", "step", "Les voies antéro-externe et latérale peuvent léser :", ["Le(s) nerf(s) glutéal(aux) : faiblesse des fessiers"], ["Le nerf radial", "Le nerf ulnaire", "Le nerf phrénique"], "go_trcox"),
    q("h77", "step", "Une hypoesthésie autour de la cicatrice de PTH est :", ["Normale (nerfs cutanés sectionnés)"], ["Un signe de luxation", "Un signe d'infection", "Une indication à réopérer"], "go_trcox"),
    q("h78", "step", "Cas Marie-Reine (PTH D, 7 semaines) : cotation du releveur du pied D ?", ["0/5"], ["3/5", "4/5", "5/5"], "go_lisepth"),
    q("h79", "step", "Objectif ajouté par les profs dans le cas PTH avec steppage :", ["La prévention liée au problème neurologique"], ["La décoaptation de hanche", "L'arrêt de la marche", "Le travail en DV"], "go_lisepth"),
    q("h80", "step", "Cas Charles : boiterie observée à droite (côté de la PTH) :", ["Boiterie de Duchenne (l'épaule D monte au passage du pas)"], ["Boiterie d'esquive pure", "Fauchage", "Marche en ciseaux"], "go_2503_13"),
    q("h81", "ttt", "Psoas faible chez un patient PTH de 82 ans : exercice proposé par les profs :", ["Assis, lever le genou vers le plafond une dizaine de fois"], ["DV, extension de hanche contre résistance", "4 pattes, bird dog", "Squat profond"], "go_2504_24"),
    q("h82", "ttt", "Le pont fessier renforce (plusieurs réponses) :", ["Grand fessier", "Ischio-jambiers", "Pelvi-trochantériens et érecteurs du rachis"], ["Biceps brachial", "Tibial antérieur"], "go_2504_24"),
    q("h83", "ttt", "Prise conseillée pour mobiliser la hanche en flexion (cas type PTH) :", ["Prise « berceau », MI contre le thorax du kiné, EIAS opposée bloquée"], ["Prise en pince sur la cicatrice", "Traction axiale en décoaptation", "Prise unique au pied"], "go_rs_pth"),
    q("h84", "ttt", "Pour réveiller un quadriceps très faible (cas type PTH), on peut (plusieurs réponses) :", ["Faire travailler le côté opposé", "Faire une contraction du tibial antérieur contre résistance (chaîne d'extension)"], ["Faire un testing en DV à 1 mois", "Masser profondément l'hématome"], "go_rs_pth"),
    q("h85", "ttt", "À 1 mois d'une reprise de PTH avec cerclage du trochanter, le testing contre résistance du moyen fessier est :", ["Contre-indiqué"], ["Obligatoire", "Fait en unipodal", "Sans importance"], "go_rs_pth"),
    q("h86", "ttt", "Positions à éviter pour les exercices en gériatrie (plusieurs réponses) :", ["Couché ventral", "4 pattes"], ["Semi-assis dossier relevé", "Assis pieds au sol"], "go_2504_24"),
    q("h87", "pieges", "Signe d'appel d'une luxation de PTH :", ["Douleur brutale avec raccourcissement et rotation du MI après un mouvement"], ["Hypoesthésie péri-cicatricielle", "Fatigue en fin de séance", "Courbatures du quadriceps"], "go_pthc"),
    q("h88", "pieges", "Chez un patient sous anticoagulant avec un gros hématome de hanche, on évite :", ["Le massage profond et le crochetage"], ["La marche", "Les contractions isométriques", "La cryothérapie"], "go_2502_27")
  );

  pth.patients.push(
    { id: "go_p_troch", nom: "M. 68 ans · PTH G (05/2026, voie antérieure) + trochantérite G (cas des 22/10 et 05/11/2026)", origine: "cours", src: "go_cr2210", desc: "Très actif, ancien ouvrier du bâtiment, vient seul en voiture. Pas de kiné après la PTH : sevrage rapide des béquilles puis boiterie. Douleur du trochanter G la nuit (dort sur le côté G) et à la marche (6-7/10).", attrs: { cicatrices: [{ zone: "hancheG", recent: false, long: true, note: "PTH voie antérieure" }], douleurs: [{ zone: "hancheG", type: "inflammatoire", eva: 7 }] } },
    { id: "go_p_charles", nom: "Charles, 79 ans · chute à domicile, PTH D 2019, steppage partiel D (cas du 13/03/2025)", origine: "cours", src: "go_2503_13", desc: "Ancien professeur des écoles, veuf, canne tripode, cyphosé, pied D qui accroche les obstacles. Douleurs épaule et poignet G après la chute, hématome de l'hémiface G.", attrs: { flexion: true, aide: "quadri", aideCote: "G", chute: true, steppage: "D", fatigue: true, cicatrices: [{ zone: "hancheD", recent: false, long: true, note: "PTH D 2019" }], douleurs: [{ zone: "epauleG", type: "mecanique", eva: 6 }, { zone: "poignetG", type: "mecanique", eva: 5 }] } },
    { id: "go_p_hugo", nom: "Hugo, 95 ans · chute nocturne, prothèse intermédiaire cimentée de hanche G (cas 2024-25)", origine: "cours", src: "go_2503_13", desc: "Hospitalisé en gériatrie ; hématome important du grand trochanter G ; déambulateur depuis 10 ans ; très anxieux pour sa prothèse ; BMI 19,4.", attrs: { aide: "deamb", chute: true, anxiete: true, cicatrices: [{ zone: "hancheG", recent: false, long: true, note: "voie antéro-externe 2022" }], douleurs: [{ zone: "hancheG", type: "mecanique", eva: 7 }], escarre: ["sacrum"] } },
    { id: "go_p_marie", nom: "Marie-Reine, 78 ans · PTH D à 7 semaines avec steppage (pratique simulée)", origine: "cours", src: "go_lisepth", desc: "Lève haut le genou D à la marche, face dorsale du pied D insensible, releveur 0/5, douleur neurologique du pied 7/10. Pieds gonflés.", attrs: { steppage: "D", anxiete: true, oedeme: ["piedD", "piedG"], cicatrices: [{ zone: "hancheD", recent: true, long: true, note: "PTH latérale, 7 semaines" }], douleurs: [{ zone: "piedD", type: "neuropathique", eva: 7 }] } },
    { id: "go_p_90", nom: "M. O., 90 ans · revalidation à la marche, PTH D révisée (fracture fémorale + cerclage, 2014)", origine: "cours", src: "go_rs_char", desc: "Ancien pilote de chasse, béquille G en permanence depuis la PTH, chutes régulières, marche très lente, jambe D en rotation externe.", attrs: { aide: "beq", aideCote: "G", chute: true, cicatrices: [{ zone: "hancheD", recent: false, long: true, note: "postéro-latérale jusqu'à mi-cuisse" }, { zone: "cuisseD", recent: false, long: true }], douleurs: [{ zone: "hancheD", type: "mecanique", eva: 4 }, { zone: "genouD", type: "mecanique", eva: 5 }] } },
    { id: "go_p_bpco", nom: "Mme 79 ans · reprise de PTH G après chute (fracture pertrochantérienne et diaphysaire, cerclage), BPCO", origine: "cours", src: "go_rs_pth", desc: "Arrive en chaise roulante avec 2 béquilles, avachie, cyphosée, peu motivée, anxieuse ; appui partiel autorisé ; 1 mois après la 2e prothèse.", attrs: { aide: "fauteuil", flexion: true, anxiete: true, dyspnee: true, fatigue: true, oedeme: ["cuisseG"], cicatrices: [{ zone: "hancheG", recent: true, long: true, note: "reprise postéro-externe" }, { zone: "cuisseG", recent: true, note: "cerclage 2 cm" }], douleurs: [{ zone: "cuisseG", type: "mecanique", eva: 8 }] } },
    { id: "go_p_inv1", nom: "Mme L., 74 ans · PTH D par voie postérieure à J4 (cas inventé)", origine: "invente", src: "go_pthc", desc: "Hospitalisée, drains retirés, déambulateur, bas de contention, craint de « déboîter » sa hanche.", attrs: { aide: "deamb", anxiete: true, cicatrices: [{ zone: "hancheD", recent: true, long: true, note: "voie postérieure J4" }], oedeme: ["cuisseD"], douleurs: [{ zone: "hancheD", type: "inflammatoire", eva: 4 }] } }
  );

  pth.cas.push(
    CAS({ id: "go_c_troch", src: ["go_cr2210", "go_cr0511"], patient: "go_p_troch", titre: "PTH G + trochantérite, homme de 68 ans (MSP 2026-27)",
      fiche: "Homme de 68 ans, 1,70 m, 70 kg, PTH gauche en mai 2026, consulte au cabinet pour une trochantérite gauche. Médication : paracétamol et anti-inflammatoires.",
      anam: [["Quelle voie d'abord a été utilisée ?", "Voie antérieure.", 1], ["Avez-vous eu de la kiné après l'opération ?", "Non, aucune.", 1], ["Comment avez-vous arrêté les béquilles ?", "2 semaines avec 2 béquilles, 1 semaine avec 1 béquille, puis marche avec boiterie.", 1],
        ["Depuis quand avez-vous mal au trochanter ? (repères temporels)", "Depuis environ 2 mois, progressivement, sans pic.", 1], ["Avez-vous eu un traumatisme ou une chute ?", "Non, pas de chute ni de traumatisme.", 1], ["Avez-vous des examens complémentaires ?", "Non.", 2],
        ["Quelles sont vos activités ?", "Très actif, il « n'arrête jamais » ; marche 5-10 km 3 fois par semaine ; a travaillé dans le bâtiment.", 1], ["Avec qui vivez-vous ? Comment êtes-vous venu ?", "En couple, plus d'enfants à la maison ; vient seul en voiture.", 2],
        ["Utilisez-vous une aide technique ?", "Non.", 2], ["Avez-vous mal au dos ?", "À investiguer : une douleur lombaire peut donner une douleur de hanche.", 2], ["Quel est votre groupe sanguin ?", "Aucun intérêt ici.", 3]],
      bil: [["Constat d'attitude", "Faciès non douloureux, boiterie, volontaire, beaucoup d'attentes.", true], ["Psycho-cognitif", "Orienté ; pas de trouble attendu ; MMSE et Hamilton seulement si doute.", true],
        ["Douleur + palpation", "Hanche G, type inflammatoire / brûlure, 2-3/10 au repos et 6-7/10 à la marche, la nuit sur le côté G ; trochanter douloureux à la palpation.", true], ["Articulaire comparatif", "Extension de hanche G limitée (tissus antérieurs, cicatrice) ; adduction G non testée car douloureuse.", true],
        ["Musculaire", "Faiblesse du moyen fessier et du psoas ; palpation du psoas en comparatif (rétraction possible) ; MS pas utiles en pratique.", true], ["Fonctionnel", "Debout puis unipodal (possible ici), Tinetti pour analyser la boiterie, TUG, lever de chaise (déclenche-t-il la douleur ?), escaliers.", true],
        ["Équilibre assis", "Inutile pour ce patient (aucun problème attendu).", false], ["Bilan respiratoire complet", "Aucun antécédent ni plainte : pas pertinent.", false], ["Morphostatique", "Pas de réel bilan morphostatique en gériatrie.", false]],
      obj: [["Renforcer le moyen fessier et le psoas G", true], ["Traiter la tendinopathie du moyen fessier (détente des contractures, pression statique)", true], ["Récupérer l'extension de hanche G", true], ["Corriger la boiterie et la qualité de marche", true], ["Éduquer : position de sommeil, dosage de la marche, rôle de la boiterie", true],
        ["Diminuer la douleur (objectif isolé)", false, "Objectif global : tout le traitement y contribue ; formule plutôt la cause à traiter."], ["Récupérer la flexion maximale par décoaptation", false, "Décoaptation contre-indiquée dans la PTH."]],
      ttt: [["Psoas : assis sur une chaise, lever la cuisse contre résistance", true], ["Moyen fessier en DL : abduction progressive, isométrique en fin de course", true], ["Patient en DL : pression statique sur les contractures du moyen fessier / TFL", true], ["Travail de la marche (pas postérieur, boiterie)", true], ["Étirement du psoas sans forcer l'extension combinée à la RE (voie antérieure)", true],
        ["Massage transversal profond agressif sur le trochanter à chaque séance", false, "Non proposé ; la tendinopathie se traite d'abord par la charge progressive et la détente."], ["Interdire la marche", false]],
      corr: `<p>Correction des CR du 22/10 et du 05/11/2026 : conclusion des bilans = <b>faiblesse du moyen fessier et du psoas</b> ; traitement = renforcement musculaire + traitement de la tendinopathie du moyen fessier. Le sevrage trop rapide des aides techniques sans rééducation (2 semaines à 2 béquilles, 1 semaine à 1 béquille, puis boiterie) est une cause probable du déclenchement de la trochantérite.</p><p>Douleur nocturne : vérifier si le patient se rendort (oui = plutôt positionnelle). Distinguer douleur mécanique (diminue après les premiers mouvements) et inflammatoire (persiste ou augmente).</p>${W("Le CR écrit « le nerf fémoro-cutané traverse le psoas » : c'est anatomiquement discutable (il émerge du bord latéral du psoas). Retiens surtout : palper le psoas en comparatif après une boiterie prolongée.")}` }),

    CAS({ id: "go_c_charles", src: ["go_2503_13", "go_2502_27"], patient: "go_p_charles", titre: "Charles, 79 ans : chute à domicile, PTH D 2019, pied D qui accroche",
      fiche: "M. C., 79 ans, ancien professeur des écoles, chute à domicile le 05/02 (trébuché sur le tapis, vers l'avant) ; douleurs épaule et poignet G, saignement de l'arcade ; MMSE et radio sans particularité. ATCD : insuffisance cardiaque (2012), HTA (2023), PTH D (2019). Coversyl 5 mg, bisoprolol 2,5 mg.",
      anam: [["Avez-vous déjà chuté ? Comment ?", "Chutes multiples : le pied D se prend dans les obstacles, dedans et dehors.", 1], ["Comment marchiez-vous avant ? Quelle distance ?", "Groupe de marche et bénévolat ; depuis la PTH, diminué ; canne tripode, pas plus de 50 m/jour dans la maison.", 1],
        ["Qui vous aide ?", "Aide-ménagère ; ses 2 enfants font les courses et viennent le dimanche ; veuf, seul.", 1], ["Habitation ?", "Plain-pied, une marche devant la maison et une vers le jardin.", 1], ["Hygiène de vie ?", "6 h de sommeil, 1 L d'eau/jour, 6-7 cafés, un verre de vin rouge chaque soir, ne fume pas.", 2],
        ["Lunettes, appareil auditif ?", "Myopie corrigée, pas d'appareil auditif.", 2], ["Conduisez-vous ?", "Plus depuis 10 ans (ne se sent pas en sécurité).", 3], ["Quel est votre objectif ?", "Retourner à son club de marche et faire ses courses à pied à la supérette à 250 m.", 1]],
      bil: [["Constat d'attitude", "Cyphosé, canne tripode, légère boiterie D, souriant, chaussures lacées.", true], ["Psycho-cognitif et fatigue", "MMSE 26/30 ; pas de dépression ni d'anxiété ; fatigue ENA 8/10 (se dit pourtant reposé).", true],
        ["Douleur", "Poignet G 5/10 et épaule G 6/10, mécaniques.", true], ["Cutané-trophique", "Hématome de l'hémiface G, cicatrices refermées, pas d'œdème.", true],
        ["Sensitif", "Pic-touche 10/10 sauf autour de la cicatrice de hanche D (8/10) ; 3 positions : orteils D 5/10, cheville D 7/10, genou et hanche D 8/10.", true], ["Articulaire fonctionnel assis", "FD D limitée en actif, complète en passif ; MS non testable (douleur).", true],
        ["Musculaire", "Psoas hypoextensibles des 2 côtés, pont et stabilisation latérale OK, verrouillage des genoux OK, tibial antérieur / fibulaires G 5/5, D 3/5.", true],
        ["Fonctionnel", "Transferts autonomes ; bipodal yeux fermés : appréhension ; unipodal 2 s ; 2MWT 103 m (base élargie, pied D presque à plat, Duchenne D) ; Tinetti 17/28 (10/16 + 7/12) ; Berg 36/56 ; TUG 13 s ; lever de chaise 30 s : 8 ; escaliers sans alterner, Sadoul 2/5.", true],
        ["Bilan respiratoire complet", "Pas pertinent (seulement dyspnée légère en haut des escaliers).", false]],
      obj: [["Court terme : éduquer à l'hydratation (quantité et raisons)", true], ["Court terme : apprendre le relevé du sol (étapes)", true], ["Court terme : améliorer le déroulé du pas et l'éversion", true], ["Court terme : extensibilité des psoas (étirements, CR, CRAC)", true], ["Court terme : stimuler fibulaires et tibial antérieur D", true],
        ["Moyen-long terme : autonomie, distance de marche, équilibre bi- et unipodal (base, appuis, Airex), supérette et club de marche", true], ["Supprimer la canne dès la première séance", false, "Objectifs cohérents avec l'état antérieur ; la sécurité prime."]],
      ttt: [["Stimulation des releveurs et fibulaires D : exercice fonctionnel, Bobath / Perfetti, électrostimulation", true], ["Parcours de marche : attaque du talon, déroulé, éversion", true], ["Étirements des psoas, contracter-relâcher", true], ["Équilibre : réduire la base, yeux fermés, plan instable progressif", true], ["Apprentissage du relevé du sol", true],
        ["Endurance du tibial antérieur au métronome jusqu'à épuisement comme seul bilan", false, "Correction du 27/02 : tester les autres muscles du MI ; l'endurance n'était pas nécessaire ici."]],
      corr: `<p>Rapport du 13/03/2025. Tinetti 17/28 = risque de chute multiplié par 5 ; Berg 36/56 < 45 = risque élevé ; TUG 13 s > 10 s ; lever de chaise 8 (norme 13) ; 2MWT légèrement sous les normes (110-130 m dans ces conditions). La boiterie de Duchenne D signe un moyen fessier insuffisant à l'appui ; le pied presque à plat et l'accrochage orientent vers un déficit des releveurs et fibulaires D, avec trouble de la sensibilité profonde D.</p>${W("Fatigue ENA 8/10 alors qu'il se dit reposé (6 h de sommeil, pas de sieste) : incohérence du rapport.")}` }),

    CAS({ id: "go_c_hugo", src: ["go_2503_13"], patient: "go_p_hugo", titre: "Hugo, 95 ans : chute nocturne sur prothèse de hanche G, hospitalisation en gériatrie",
      fiche: "Homme de 95 ans, 52,7 kg, 165 cm (BMI 19,4), admis pour chute à domicile la nuit (en allant à la chaise percée), chute du côté G, 5 min au sol, sans perte de connaissance. Douleur hanche G 7/10, hématome important du grand trochanter G. ATCD : FA, arythmie, HTA, prothèse intermédiaire cimentée de hanche G (voie antéro-externe, 2022). Bisoprolol, Xarelto, Coveram, Tradonal, Triplixam, Burinex. Radios et CT : pas de lésion.",
      anam: [["Combien de chutes ? Quand ?", "Moins de 10 par an depuis 4-5 ans, surtout la nuit ; moins depuis la prothèse ; sensation de perte d'équilibre sans peur de chuter.", 1], ["Aide technique ? Depuis quand ?", "Déambulateur depuis 10 ans (stabilité).", 1],
        ["Autonomie avant la chute ?", "Lessive, repas de midi, se déplace dans la maison et le petit jardin ; courses et ménage par ses enfants ; infirmière tous les jours depuis 15 ans pour la toilette ; kiné 2x/semaine.", 1], ["Habitation, entourage ?", "Maison à étage, rez aménagé (lit médical avec perroquet), télévigilance ; vit seul ; repas livrés le soir.", 1],
        ["Hygiène de vie ?", "800 ml d'eau/jour, petit appétit, sommeil 7 h, alcool 1x/semaine.", 2], ["Objectif ?", "Améliorer sa stabilité à la marche et ne plus avoir mal.", 1], ["Profession antérieure ?", "Administrateur d'études ; à 95 ans, peu d'impact.", 3]],
      bil: [["Constat d'attitude", "Allongé, pantoufles fermées au pied du lit, appareils auditifs, chaise percée et déambulateur à côté.", true], ["Psycho-cognitif", "MMSE 25/30 (neurologue), COVI 4/15, pas de signe dépressif.", true],
        ["Douleur + palpation", "Trochanter G 5/10 au repos (antalgique 1 h avant), 7/10 à la palpation ; augmentée par la pression et les contractions.", true], ["Cutané-trophique", "Cicatrice latérale non adhérente, hématome latéral hanche G, TVP négative, légère rougeur sacrée, signes de dénutrition (tempes, tibias).", true],
        ["Sensitif", "Pic-touche 10/10, sens des positions 9/10.", true], ["Respiratoire", "SpO2 96 %, FC 81, Sadoul 3/5 aux transferts.", true],
        ["Articulaire (goniomètre)", "Hanche G limitée en flexion (45° contre 60° à D), ADD et RI douloureuses ; genou et cheville sans déficit.", true], ["Musculaire", "Amyotrophie ; ischios et psoas hypoextensibles ; GF G 4/5, MF G 3,5/5 ; handgrip 12,3 kg G.", true],
        ["Fonctionnel", "Unipodal impossible ; décharge G ; transferts seuls et sécurisés (douleur 6/10) ; Schellong négatif ; Tinetti 16/28 ; Get Up and Go 33 s ; 10 m à 0,7 m/s ; lever de chaise impossible sans accoudoirs.", true],
        ["6MWT d'emblée", "Pas pertinent avec un Tinetti à 16/28 et un unipodal impossible.", false]],
      obj: [["Court terme : douleur du trochanter (froid, massage), flexion, RI et ADD de hanche G", true], ["Court terme : renforcer ischios, psoas, grand et moyen fessier G ; extensibilité ischios et psoas", true], ["Court terme : dyspnée aux transferts ; maintenir les transferts autonomes", true],
        ["Moyen terme : stabilité debout (plan stable puis instable), unipodal progressif avec soutien", true], ["Long terme : demi-tours, vitesse de marche, force de préhension (squeeze ball, dynamomètre)", true], ["Abandonner le déambulateur à la sortie", false, "Il l'utilise depuis 10 ans : objectif irréaliste et dangereux."]],
      ttt: [["Poche de froid et massage doux à distance de l'hématome", true], ["Mobilisations activo-passives douces de hanche G sans forcer l'extension combinée (voie antéro-externe)", true], ["Renfo progressif en semi-assis : triple flexion, pont, abduction aidée", true], ["Exercices respiratoires pendant l'effort", true], ["Équilibre devant un plan stable, avec le kiné", true],
        ["Massage profond de l'hématome du trochanter", false, "Anticoagulé (Xarelto) : pas de massage profond."]],
      corr: `<p>Tinetti 16/28 (7/16 équilibre, 9/12 marche) = risque de chute multiplié par 5 ; Get Up and Go 33 s : risque très élevé ; handgrip < 15 kg : risque de dénutrition et de dépendance ; 0,7 m/s : risque de chute et de perte d'autonomie.</p>${W("Le rapport note une amyotrophie (jambe, cuisse, bras) avec plusieurs groupes à 5/5 et un handgrip très bas : incohérence entre testing et mesures. Au jury, interprète tes chiffres de façon cohérente.")}` }),

    CAS({ id: "go_c_marie", src: ["go_lisepth"], patient: "go_p_marie", titre: "Marie-Reine, 78 ans : PTH D à 7 semaines avec steppage",
      fiche: "Femme de 78 ans, 1,60 m, 55 kg (perte de 5 kg), PTH D il y a 7 semaines (21 août), cicatrice latérale. Opérée pour arthrose. Kiné 2x/jour à l'hôpital puis 4x/semaine au cabinet. Douleur au pied depuis l'opération. ATCD : embolie pulmonaire il y a 30 ans. Vitamine B12, antidouleurs, Lyrica 2x/j.",
      anam: [["Depuis quand avez-vous mal au pied ? Comment ?", "Depuis l'opération ; douleur neurologique.", 1], ["Comment vivez-vous ? Escaliers ?", "Seule ; escaliers, salle de bain à l'étage (monte sans problème) ; le fils aide pour le chien et les charges.", 1],
        ["Avez-vous peur de tomber ?", "Oui, appréhension de tomber.", 1], ["Sommeil ?", "4 h cette nuit.", 2], ["Conduisez-vous ?", "Oui.", 3], ["Objectif ?", "Faire ses courses comme avant et promener le chien 30-45 minutes.", 1]],
      bil: [["Constat d'attitude", "Assise droite, lève haut le genou D à la marche, souriante, pas de bas de contention.", true], ["Psycho-cognitif", "Un peu inquiète.", true], ["Douleur", "Pied 7/10 (5/10 au repos), pas de douleur de hanche, type neurologique.", true],
        ["Cutané-trophique", "Cicatrice OK, pieds gonflés, léger godet.", true], ["Sensitif", "3 positions OK ; face dorsale du pied insensible.", true], ["Articulaire", "OK.", true], ["Musculaire", "Moyen fessier 4/5, psoas 4/5, releveur du pied 0/5, le reste 5/5.", true],
        ["Fonctionnel", "Équilibre OK, unipodal D très difficile, Tinetti 26/28, steppage sans orthèse.", true], ["Testing du moyen fessier en unipodal prolongé", "Inutile et risqué ; l'unipodal est déjà difficile.", false]],
      obj: [["Renforcer les muscles déficitaires (moyen fessier, psoas, releveurs)", true], ["Améliorer l'équilibre et l'unipodal D", true], ["Augmenter le périmètre de marche (promenade du chien)", true], ["Prévention liée au problème neurologique (accrochage du pied, chute, orthèse)", true], ["Réentraînement à l'effort", true],
        ["Supprimer toute aide pour la marche extérieure dès maintenant", false]],
      ttt: [["Électrostimulation et travail actif-aidé des releveurs", true], ["Orthèse releveur / anti-équin pour la marche (sécurité)", true], ["Travail de la hauteur et du déroulé du pas, obstacles bas", true], ["Renfo du moyen fessier en charge progressive", true], ["Éducation : chaussures fermées, éclairage, tapis", true], ["Décoaptation de hanche pour soulager le pied", false, "Contre-indiquée et sans rapport."]],
      corr: `<p>Correction du 09/11 : bien faire le bilan sensitif quand une PTH est récente ; releveur 0/5 + face dorsale du pied insensible = atteinte neurologique (territoire fibulaire). Objectifs retenus : renforcement des déficits, équilibre, périmètre de marche, « Prévention pour son problème neuro !!! », réentraînement à l'effort.</p>${W("Les notes parlent d'une attelle « GODIVILLA » : probablement une orthèse releveur ; nom à faire confirmer. Le fichier « subluxation AC » donne une version de ce cas sans le releveur 0/5 ni le steppage : utilise la version « PTH droite ».")}` }),

    CAS({ id: "go_c_90", src: ["go_rs_char", "go_lise2202"], patient: "go_p_90", titre: "M. O., 90 ans : revalidation à la marche sur PTH D révisée (rapport corrigé + MSP OTR 2)",
      fiche: "Homme de 90 ans, BMI 23. PTH D en 2014 pour arthrose ; fracture du fémur 3 jours après sur chute → révision (tige longue + cerclage). Chutes régulières, la dernière il y a 2 semaines (s'est relevé en rampant jusqu'à une chaise). Médicaments : cholestérol, circulation, anticoagulant. Prise en charge 2x/semaine.",
      anam: [["Depuis quand vous dégradez-vous ?", "Question clé : le passé remonte à 10 ans ; savoir depuis quand il se dégrade.", 1], ["Combien de chutes ? Depuis l'opération ?", "Ne sait pas répondre (le noter) ; chutes par perte d'équilibre.", 1],
        ["Aide technique ?", "Béquille à G en permanence depuis la prothèse.", 1], ["Habitation ?", "Escalier pour la chambre et la salle de bain (difficile), toilette en bas.", 1], ["Entourage ?", "Épouse (10 ans plus jeune) : aide à l'habillage, ménage, repas, toilette, le conduit à la kiné.", 1],
        ["Périmètre de marche ?", "Courses impossibles, maximum 20 m.", 1], ["Profession ?", "Ancien pilote de chasse, retraité depuis plus de 25 ans.", 3], ["Objectif ?", "Ne plus tomber, meilleur équilibre, bouger plus.", 1]],
      bil: [["Constat d'attitude", "Béquille G, marche très lente, souriant, cohérent.", true], ["Douleur (localiser et palper)", "Mécanique, hanche D et genou D, depuis 9 ans ; 0/10 repos, 4/10 hanche et 5/10 genou après la séance.", true],
        ["Cutané-trophique", "Cicatrice postéro-latérale jusqu'à mi-cuisse, souple ; grand hématome des côtes (2 paumes) ; Homans et ballant négatifs.", true], ["Sensitif", "À faire (le prof l'a réclamé) : test des 3 positions.", true],
        ["Articulaire (préciser la position, mesurer)", "Limitation de flexion et d'abduction de hanche D ; jambe D en rotation externe spontanée.", true], ["Musculaire", "Moyen fessier D 2/5, grand fessier D 3/5, psoas, quadriceps et ischios D 4/5, triceps brachiaux 4/5.", true],
        ["Fonctionnel", "Assis-debout avec accoudoirs + aide ; lit : besoin d'assistance ; Tinetti 13/28 (séparer équilibre et marche) ; TUG 21 s ; 5 levers de chaise en 20 s ; escaliers non alternés ; pieds joints 5 s avec béquille.", true], ["Relevé du sol en test", "Non testé : se relève seul selon l'anamnèse ; à voir selon l'état.", false]],
      obj: [["Court terme : éducation et vérification de l'aide technique ; prévention des chutes", true], ["Court terme : force du moyen fessier (+++), grand fessier, psoas, quadriceps, ischios, triceps brachial, des 2 côtés", true], ["Court terme : transferts au lit et assis-debout sans aide", true], ["Court terme : équilibre debout, périmètre de marche (le prof les place en court terme)", true],
        ["Moyen terme : défauts de marche (empreintes, attaque talon), distance, relevé du sol selon l'état", true], ["Lui retirer sa canne", false, "« On ne lui enlèvera pas sa canne »."]],
      ttt: [["Moyen fessier : écraser la main du kiné en abduction, abduction sur table", true], ["Pont et extension de hanche debout si tolérés", true], ["Transferts assis-couché avec la jambe saine qui soulève l'autre", true], ["Levers de chaise, vélo stationnaire, marche", true], ["Squats et ponts intensifs", false, "Annotés « compliqué au vu de son âge »."], ["Exercices en DD strict prolongé ou en DL inconfortable", false]],
      corr: `<p>Commentaires du prof (rapport corrigé) : la prothèse est un ANTÉCÉDENT ; écrire « revalidation à la marche » ; noter que le patient ne sait pas répondre ; noms des médicaments ; état antérieur précis ; « diffuse » ne veut rien dire ; palper la douleur ; bilan sensitif manquant ; préciser la position et mesurer les degrés ; préciser l'assistance aux transferts ; séparer les 2 parties du Tinetti.</p>${W("Le rapport écrit « TUG > 20 s considéré comme indépendant » : c'est incohérent (TUG 21 s et Tinetti 13/28 = risque de chute très élevé). Retiens : < 10 s normal, 11-20 s fragile, > 20 s évaluation complémentaire.")}` }),

    CAS({ id: "go_c_bpco", src: ["go_rs_pth", "go_2502_20"], patient: "go_p_bpco", titre: "Mme 79 ans : reprise de PTH G après chute (fracture pertrochantérienne et diaphysaire), BPCO",
      fiche: "Dame de 79 ans, PTH G (voie postéro-externe) pour coxarthrose ; chute 2 mois après : fracture pertrochantérienne et diaphysaire → reprise par prothèse cimentée, voie postéro-externe, cerclage du trochanter. Vue 1 mois après la 2e prothèse. Appui partiel autorisé. ATCD : BPCO, arthroscopie du genou D, éthylisme modéré. Atrovent.",
      anam: [["Comment est arrivée la chute ? Temps au sol ?", "Cause inconnue (« vaseuse ») ; 1 h au sol ; relevée par le fils.", 1], ["Chutes antérieures ?", "2-3 chutes avant la 1re PTH.", 1], ["Habitation, aides ?", "Maison avec étage, seule ; aides à domicile ; enfants qui passent ; lit descendu au rez.", 1],
        ["Hygiène de vie ?", "Moins de 1 L d'eau, 1 repas/jour, perte de 5-6 kg depuis le décès du mari, alcool fréquent.", 1], ["Objectif ?", "« Pas de grande ambition, veut rentrer chez elle » ; motivation diminuée.", 1], ["Médication ?", "Donnée sur la fiche : ne pas la redemander à l'examen.", 3]],
      bil: [["Constat d'attitude", "Chaise roulante poussée, 2 béquilles, avachie, cyphosée, pas d'O2.", true], ["Psycho-cognitif", "MMSE 24 ; Hamilton : dépressive ; anxiété visible ; sommeil mauvais.", true],
        ["Douleur", "Lourdeur 2/10 au repos, 8/10 à la mobilisation, paresthésies antéro-externes de cuisse (méralgie paresthésique).", true], ["Cutané-trophique", "Cicatrice boursouflée, adhérences, léger œdème, cicatrice de cerclage de 2 cm.", true],
        ["Articulaire", "Passif : flexion 95°, extension -5°, ABD 40° (pas d'ADD ni de rotations : voie postérieure) ; actif : flexion 70°, extension -10°, ABD 0°.", true], ["Musculaire", "Quadriceps très faible, grand fessier 1 ; moyen fessier NON testé (1 mois, cerclage) ; côté sain et MS (béquillage) à tester.", true],
        ["Respiratoire", "Dyspnée à l'effort : prendre la saturation ; pas de toux.", true], ["Fonctionnel", "Assis stable ; debout instable avec flessum hanche et genou ; transferts non réalisables seule.", true], ["Testing du moyen fessier contre résistance", "Contre-indiqué à 1 mois post-op avec cerclage du trochanter.", false]],
      obj: [["Court terme : douleur (cryo, TENS), amplitudes fonctionnelles sans secteurs luxants", true], ["Court terme : transferts (éducation), force, anxiété (communication, sécuriser)", true], ["Moyen terme : amplitude, force, équilibre debout avec aide technique puis sevrage", true], ["Long terme : autonomie, marche, prévention des chutes, retour à domicile", true], ["Mettre tout de suite en appui complet unipodal", false, "Appui partiel autorisé seulement."]],
      ttt: [["Mobilisations passives avec prises rassurantes (berceau, EIAS bloquée)", true], ["Moyen fessier : DD concentrique sans résistance, puis DL isométrique et excentrique (plus tard)", true], ["Équilibre au fauteuil : se redresser, chercher des objets à droite et à gauche, pousser un bâton vers l'avant", true], ["Quadriceps : côté opposé, contraction du tibial antérieur contre résistance", true], ["Exercices respiratoires et contrôle de la SpO2 à l'effort", true], ["Adduction et rotation interne forcées pour gagner de l'amplitude", false, "Mouvements luxants en voie postérieure."]],
      corr: `<p>« À quoi doit-on faire attention ? Appréhension, anxiété, BPCO. » « À l'examen, ne pas demander la médication et les antécédents car ce sera spécifié sur le sujet. » Le cas du 20/02/2025 (« cas 3 », 79 ans, PTH G + fracture pertrochantérienne / diaphysaire, cerclage, BPCO, Atrovent) est très probablement le même énoncé : MMSE 24/30, douleur 1/10 repos et 4/10 marche, moyen fessier 2/5, grand fessier 3/5, psoas 4/5. Traitement proposé : ischios (freiner la flexion), moyen fessier (moins que la pesanteur, actif aidé), pont, quadriceps assis.</p>${W("Différences entre les deux versions : BPCO stade 1 (20/02) contre stade 2 (rapport) ; douleur 1-4/10 contre 2-8/10 ; « dyspnée : non » au constat contre « dyspnée à l'effort : oui » ; « ATNR : réflexe symétrique tonique du cou » (l'ATNR est asymétrique) ; quadriceps coté « 0,5 » (cotation non standard).")}` }),

    CAS({ id: "go_c_inv1", origine: "invente", src: ["go_pthc", "go_trcox"], patient: "go_p_inv1", titre: "Cas d'entraînement : PTH D voie postérieure à J4, hospitalisation",
      fiche: "Mme L., 74 ans, PTH D cimentée par voie postérieure il y a 4 jours pour coxarthrose primitive. Appui complet autorisé. Drains retirés. Vit seule en appartement avec ascenseur, fauteuil bas au salon, baignoire.",
      anam: [["Quelles consignes vous a données le chirurgien ?", "Appui complet autorisé ; précautions de luxation.", 1], ["Comment marchiez-vous avant l'opération ?", "Une canne depuis 1 an, 500 m maximum, boiterie.", 1], ["Comment est votre logement ?", "Appartement avec ascenseur, fauteuil bas, baignoire, lit bas.", 1],
        ["Avez-vous déjà chuté ?", "Une fois l'an dernier, sans conséquence.", 1], ["Qui peut vous aider à la sortie ?", "Sa fille passe tous les jours.", 2], ["Quelle est votre couleur préférée ?", "Sans intérêt.", 3]],
      bil: [["Constat d'attitude", "Au fauteuil, déambulateur à côté, bas de contention, faciès inquiet.", true], ["Psycho-cognitif", "Orientée ; peur de « déboîter » sa hanche.", true], ["Douleur", "4/10 à la mobilisation, inflammatoire post-op, 1/10 au repos.", true],
        ["Cutané-trophique", "Pansement sec, œdème de cuisse, Homans et ballant négatifs.", true], ["Articulaire prudent", "Flexion jusqu'à 80° sans forcer, pas d'ADD ni de RI testées ; genou et cheville libres.", true], ["Musculaire (mobilité active sans résistance)", "Verrouillage du genou acquis ; abduction active en DD possible.", true],
        ["Fonctionnel", "Transferts avec guidage, marche au déambulateur 15 m, connaissances sur la luxation insuffisantes.", true], ["Testing du moyen fessier contre résistance maximale", "Trop tôt (pas avant 4 à 6 semaines).", false], ["6MWT", "Pas de sens à J4.", false]],
      obj: [["Éducation aux mouvements luxants (flexion > 90°, ADD, RI) et aux transferts", true], ["Transferts lit-fauteuil et WC sécurisés", true], ["Marche au déambulateur puis 2 cannes, déroulé du pas", true], ["Prévention TVP (pompe du mollet, isométriques)", true], ["Gagner 120° de flexion avant la sortie", false, "Dangereux en voie postérieure et sans intérêt."]],
      ttt: [["Contractions isométriques du quadriceps et des fessiers, pompe des chevilles", true], ["Prise de conscience de l'abduction en DD sans résistance", true], ["Apprentissage des transferts (fesses à l'avant, jambe opérée tendue, accoudoirs)", true], ["Conseils : rehausseur WC, lit haut, coussin entre les jambes, pas de bain avant 8 semaines", true], ["Décoaptation douce de la hanche", false, "Contre-indiquée dans la PTH."]],
      corr: `<p>Cas construit avec le cours PROTHÈSE DE HANCHE : à J4, la priorité est la prévention des luxations (période la plus à risque), la sécurité des transferts et de la marche, et la prévention thrombo-embolique. Pas de travail en force ni en endurance des muscles lésés avant 6 semaines ; pelvi-trochantériens à ménager les 3 premières semaines.</p>` })
  );

  // =====================================================================================
  // FICHE 2 : GONARTHROSE, PTG ET ALGODYSTROPHIE
  // =====================================================================================
  const ptg = {
    id: "go_ptg", cell: "geria", titre: "Gonarthrose, prothèse totale de genou (PTG) et algodystrophie du sujet âgé", court: "PTG / gonarthrose",
    statut: "Cours de base géria (GONARTHROSE, fiche 5), synthèses OTR (gonarthrose et PTG), CR géria 2026-27 (reprise de PTG D, PTG D + SDRC), CR 2024-25 (PTG J23, chute sur PTG, PTG 65 ans), notes de Lise et 5 rapports de stage corrigés.",
    resume: [
      "Gonarthrose : fémoro-tibiale interne (genu varum) la plus fréquente, fémoro-tibiale externe (genu valgum), fémoro-patellaire ; secondaire dans plus de 80 % des cas.",
      "Facteurs : âge, sexe féminin, obésité (une baisse de l'IMC d'au moins 2 unités réduit le risque de 50 %), désaxation, ménisectomie, lésions ligamentaires, métier à genoux, sport.",
      "Radio : schuss (face en flexion 30°), profil, défilé fémoro-patellaire, pangonogramme (axes) ; dissociation radio-clinique fréquente.",
      "Indications : avant 65 ans ostéotomie de valgisation (genu varum) ; après 65 ans prothèse unicompartimentaire (PUC) interne ; gonarthrose globale après 65 ans : PTG.",
      "Prothèses : non contrainte, semi-contrainte postéro-conservée ou postéro-stabilisée (came), contrainte à charnière (1 seul degré de liberté : reprises, laxités, PR, ostéoporose).",
      "Voie d'abord parapatellaire interne : section de l'appareil extenseur réparée, d'où la <b>sidération du quadriceps</b>. Objectif n°1 : le <b>verrouillage actif</b> du genou.",
      "Amplitudes cibles (cours GONARTHROSE) : non contrainte 0-90° à J30 et 0-130° à J60 ; semi-contrainte 0-90° à J30 et 0-110° à J60 ; contrainte au moins 90°.",
      "Repères fonctionnels : 95° de flexion pour les AVJ, 110° pour le vélo et les escaliers. Un flessum est plus invalidant qu'un manque de flexion.",
      "2 cannes au moins 15 jours, 1 canne la 3e semaine, plus de canne vers J30-45 ; fils retirés J10-J15 ; bas de contention 4-6 semaines.",
      "Cryothérapie 3 à 5 fois par jour, 20 min max ; postures d'extension 3 fois par jour, 2 min max ; arthromoteur moins d'1 h ; pas de massage profond local.",
      "Complications : TVP (Homans, Wells), infection, raideur, hématome, <b>SDRC / algodystrophie</b> (critères de Budapest, règle de non-douleur, bain écossais, DLM).",
      "En géria : la PTG est souvent un antécédent ; on cherche la chute, l'état antérieur et le relevé du sol (toujours en dernier dans les objectifs)."
    ],
    pro: [
      { id: "gona", titre: "1. Gonarthrose : formes, facteurs, clinique, radio", src: ["go_gona", "go_fiche5", "go_gonptg", "go_trgon"], html: `
<p>L'arthrose du genou touche trois compartiments, isolés ou associés :</p>
${T([["Fémoro-tibiale interne (médiale)", "La plus fréquente, sur <b>genu varum</b>.", "Douleur interne, à la marche et à la descente."],
["Fémoro-tibiale externe (latérale)", "Sur <b>genu valgum</b>.", "Douleur externe."],
["Fémoro-patellaire", "Souvent associée ; dysplasie, instabilité rotulienne.", "Douleur antérieure aux escaliers (descente), position assise prolongée (signe du cinéma), accroupissement. Signe du <b>rabot</b> et signe de <b>Zohlen</b>."]], ["Compartiment", "Contexte", "Clinique"])}
${W("La synthèse « Gonarthrose et PTG » écrit que la fémoro-patellaire est « la plus touchée ». Le cours GONARTHROSE et la fiche 5 donnent la fémoro-tibiale interne comme la plus fréquente : retiens la fémoro-tibiale interne.")}
<p><b>Gonarthrose primitive</b> (< 20 %) et <b>secondaire</b> (> 80 %) : désaxation (varum, valgum), séquelles de fracture, ménisectomie, rupture du LCA, chondrocalcinose, ostéonécrose.</p>
<p><b>Facteurs de risque</b> : âge, sexe féminin, <b>obésité</b> (une baisse de l'IMC d'au moins 2 unités réduit le risque de gonarthrose de 50 %), troubles statiques, antécédents traumatiques, professions à genoux ou accroupies, port de charges, sports pivot-contact.</p>
<p><b>Clinique</b> : douleur mécanique, dérouillage matinal court, épanchement possible (poussée congestive), craquements, diminution du périmètre de marche, flessum, amyotrophie du quadriceps, instabilité.</p>
<p><b>Radio</b> : <b>schuss</b> (face en charge, genou fléchi à 30°, révèle le pincement postérieur), profil, défilé fémoro-patellaire à 30°, <b>pangonogramme</b> (axes mécaniques, déviation en varus ou valgus). Signes : pincement, ostéophytes, condensation sous-chondrale, géodes. La <b>dissociation radio-clinique</b> est fréquente : on traite le patient, pas la radio.</p>` },
      { id: "chir", titre: "2. Indications chirurgicales, ostéotomies et types de prothèses", src: ["go_trgon", "go_gonptg", "go_fiche5", "go_gona"], html: `
${T([["Genu varum, fémoro-tibiale interne", "< 65 ans : <b>ostéotomie tibiale de valgisation</b>", "> 65 ans : <b>prothèse unicompartimentaire (PUC) interne</b>"],
["Genu valgum, fémoro-tibiale externe", "< 60 ans : ostéotomie fémorale de varisation", "> 60 ans : PUC externe ou PTG"],
["Gonarthrose globale (tricompartimentaire)", "Traitement médical prolongé", "> 65 ans : <b>PTG</b>"]], ["Situation", "Patient jeune", "Patient âgé"])}
<p><b>Rééducation après ostéotomie</b> (synthèse traitement chirurgical) :</p>
${UL(["J1-J3 : <b>aucun appui</b> ; pas d'élévation jambe tendue ni de quadriceps contre pesanteur avant J21 ; pas de travail en chaîne fermée avant J45 ; surveiller le <b>nerf fibulaire commun</b> (releveurs).",
"J4-J45 : flexion 0-90° vers J21-J30, 110° à J45 ; isométriques, mobilisations, marche sans appui.",
"Après J45 : reprise d'appui progressive selon la consolidation, renforcement en chaîne fermée, proprioception."])}
<p><b>Types de PTG</b> :</p>
${T([["Non contrainte (glissement)", "Ligaments croisés et collatéraux conservés ou fonctionnels.", "Meilleure mobilité (0-130° à J60)."],
["Semi-contrainte postéro-conservée", "Conserve le LCP.", "Proprioception meilleure."],
["Semi-contrainte postéro-stabilisée", "LCP sacrifié, remplacé par un système <b>came-plot</b>.", "0-110° à J60 (cours GONARTHROSE)."],
["Contrainte à charnière", "Un seul degré de liberté (flexion-extension).", "Reprises, grandes laxités, polyarthrite rhumatoïde, ostéoporose sévère ; au moins 90°."]], ["Type", "Principe", "Remarque"])}
<p><b>Voie d'abord</b> : antérieure <b>parapatellaire interne</b> (arthrotomie médiale, rotule luxée en dehors), d'où la sidération du quadriceps. Prothèse cimentée chez la personne âgée le plus souvent.</p>
${W("Une synthèse note « pivot central 90 % LCP » à côté des prothèses postéro-stabilisées : dans une PTG postéro-stabilisée, le LCP est justement sacrifié. Phrase à ne pas reprendre telle quelle.")}` },
      { id: "reeduc", titre: "3. Rééducation de la PTG : délais, amplitudes, précautions", src: ["go_gona", "go_gonptg", "go_trgon", "go_fiche5"], html: `
${T([["Non contrainte", "0-90° à J30", "0-130° à J60"], ["Semi-contrainte", "0-90° à J30", "0-110° à J60"], ["Contrainte", "au moins 90°", "au moins 90°"]], ["Type de PTG", "Objectif J30", "Objectif J60"])}
<p>Repères fonctionnels : <b>95°</b> de flexion pour les AVJ (s'asseoir, se relever), <b>110°</b> pour le vélo et les escaliers. L'extension complète est prioritaire : un flessum entraîne une boiterie, une fatigue du quadriceps et une surcharge.</p>
${UL(["Lever précoce J1-J2, appui complet le plus souvent autorisé (prothèse cimentée).",
"<b>2 cannes au moins 15 jours</b>, 1 canne (côté sain) la 3e semaine, plus de canne vers J30-J45.",
"Fils ou agrafes retirés vers J10-J15 ; hématome résorbé vers 4 semaines ; bas de contention 4 à 6 semaines ; HBPM (prévention TVP).",
"<b>Cryothérapie</b> 3 à 5 fois par jour, 20 min maximum ; surélévation du MI.",
"<b>Postures d'extension</b> 3 fois par jour, 2 min maximum (talon surélevé, genou libre).",
"<b>Arthromoteur</b> (attelle motorisée) moins d'1 h par séance, à adapter à la douleur.",
"Pas de massage profond local sur la cicatrice récente ; massage circulatoire et drainage à distance.",
"Conduite automobile : 6 à 8 semaines selon les synthèses OTR ; 2e-3e mois selon le cours GONARTHROSE (contradiction).",
"Vélo d'appartement dès 90-110° de flexion ; pas de sports à impact (course, sauts)."])}
<p><b>Lutte contre la sidération du quadriceps</b> (verrouillage) : écrase-coussin (contraction isométrique sous le creux poplité), contraction controlatérale (transfert croisé), feedback visuel ou tactile, synergie avec la flexion dorsale de cheville, <b>électrostimulation</b>, élévation jambe tendue quand le verrouillage est acquis.</p>
<p><b>Gain de flexion</b> : mobilisations passives et actives aidées, contracter-relâcher, inhibition réciproque (contraction des ischios pour relâcher le quadriceps), glissements de la rotule, vélo à course réduite.</p>` },
      { id: "sdrc", titre: "4. Algodystrophie (SDRC de type 1) après PTG", src: ["go_cr1211", "go_or1211"], html: `
<p>Le <b>syndrome douloureux régional complexe</b> (SDRC, algodystrophie) est une douleur disproportionnée par rapport au traumatisme ou à la chirurgie, avec troubles vasomoteurs, sudoraux, trophiques et moteurs. Type 1 sans lésion nerveuse identifiée, type 2 avec lésion nerveuse.</p>
<p><b>Physiopathologie</b> (CR 12/11) : 4 mécanismes associés : inflammation neurogène excessive, dysfonction du système nerveux sympathique, sensibilisation centrale et périphérique, réorganisation corticale (troubles de la représentation du membre).</p>
<p><b>Critères de Budapest</b> : douleur continue disproportionnée + au moins 1 symptôme dans 3 des 4 catégories (sensitive, vasomotrice, sudoro-motrice / œdème, motrice / trophique) + au moins 1 signe à l'examen dans 2 catégories + pas d'autre diagnostic qui l'explique mieux.</p>
${T([["Phase chaude", "Œdème, chaleur, rougeur, douleur intense, hypersudation."], ["Phase froide", "Peau froide, pâle ou cyanosée, raideur, rétraction, troubles trophiques."]], ["Phase", "Signes"])}
<p><b>Examens</b> : scintigraphie osseuse en 3 temps (hyperfixation précoce), radio tardive (<b>ostéopénie mouchetée</b>), IRM.</p>
<p><b>Rééducation</b> :</p>
${UL(["<b>Règle de la non-douleur</b> : aucun exercice ne doit augmenter durablement la douleur.",
"Communication rassurante sans effet nocebo (éviter « c'est grave », « ça peut durer des années »).",
"Drainage lymphatique manuel, surélévation, contention.",
"<b>Bains écossais</b> : alternance 2 min chaud / 1 min froid, environ 20 °C d'écart, pendant 15 min.",
"Mobilisations douces et actives, désensibilisation, imagerie motrice et thérapie miroir (complément hors cours).",
"Garder l'objectif fonctionnel : verrouillage, marche, flexion."])}
${W("Piège du CR 12/11 : œdème, chaleur et douleur du mollet peuvent faire évoquer une algodystrophie ou une TVP. Toujours éliminer la TVP (score de Wells, signe de Homans, ballant du mollet) avant de traiter.")}
${W("Un des CR parle de l'« échelle de Stockholm » pour le diagnostic : la référence diagnostique du SDRC est l'ensemble des critères de Budapest.")}` },
      { id: "anam", titre: "5. Anamnèse et bilans du patient PTG en gériatrie", src: ["go_fiche5", "go_cr0810", "go_cr1510", "go_cr1211", "go_or1211"], html: `
<p><b>Anamnèse par blocs</b> (CR 12/11) : motif et histoire (date, type et côté de la PTG, reprise, complications), douleur (localisation, type, EVA repos / effort / nuit), état antérieur (périmètre de marche, aide technique, chutes), environnement (logement, escaliers, entourage, aides), hygiène de vie (hydratation, sommeil, alimentation), objectifs du patient.</p>
<p><b>Bilans</b>, dans l'ordre géria :</p>
${UL(["Constat d'attitude : faciès, aide technique, attelle, position du genou (flessum), œdème.",
"Psycho-cognitif : MMSE, Hamilton ou COVI si doute.",
"Douleur + palpation (interligne, cicatrice, mollet).",
"Cutané-trophique : cicatrice (adhérences, écoulement, rougeur), œdème (<b>signe du Godet</b>, périmètres), chaleur, TVP (Homans, ballant), troubles vasomoteurs (SDRC).",
"Sensitif : zone d'hypoesthésie latérale de la cicatrice (branche infrapatellaire du saphène, fréquente).",
"Articulaire : flexion et extension (goniomètre, mesurer et noter la position), mobilité de la rotule.",
"Musculaire : <b>verrouillage actif</b> (test d'extension active en DD, durée tenue), quadriceps, ischios, triceps sural, moyen fessier, MS (béquillage).",
"Fonctionnel : transferts, équilibre, marche (Tinetti, TUG, 6MWT, lever de chaise), escaliers, relevé du sol si pertinent."])}
<p>Conseils des profs : la prothèse est un antécédent ; « interdit de parler du présent dans l'anamnèse » (rapport Collier : le présent se constate dans les bilans) ; la note de la douleur seule ne suffit pas, il faut sa localisation, son type et ce qui la modifie.</p>` },
      { id: "obj", titre: "6. Problèmes, objectifs et traitement type", src: ["go_cr1211", "go_or1211", "go_cr1510", "go_2504_24"], html: `
<p><b>Priorités 2026 du prof</b> : objectif n°1 le <b>verrouillage</b> du genou (tenir au moins 10 min, condition pour la marche sûre) ; objectif n°2 la <b>flexion</b> (inhibition réciproque par les ischios, mobilisation). Puis extension complète, marche et sevrage progressif des aides, escaliers, équilibre, relevé du sol en dernier.</p>
${T([["Court terme", "Douleur et œdème (cryo, surélévation, DLM), verrouillage, extension, flexion vers 90°, transferts, marche avec 2 cannes, prévention TVP."],
["Moyen terme", "Flexion 95-110°, renforcement du quadriceps et des ischios en chaîne ouverte puis fermée, marche 1 canne, escaliers, équilibre."],
["Long terme", "Autonomie, périmètre de marche, retour à l'état antérieur, activités (vélo, promenade), prévention des chutes."]], ["Terme", "Objectifs"])}
<p><b>Traitement d'un flessum</b> (cas PTG 65 ans, flessum 15° et flexion 65°, 24/04/2025) : postures d'extension courtes et répétées, contracter-relâcher des ischios, mobilisations de la rotule, renfo du quadriceps en course interne (verrouillage), marche avec attaque du talon.</p>` },
      { id: "pieges", titre: "7. Pièges et conseils de jury", src: ["go_cr1211", "go_rs_wag", "go_rs_bauw", "go_rs_coll", "go_2505_15"], html: `
${UL(["Ne pas oublier le côté opposé : souvent une gonarthrose controlatérale ou une PTH ancienne.",
"Mesurer l'œdème (périmètres, Godet) et le suivre ; toujours éliminer une TVP.",
"Un TUG > 14 s chez une personne âgée oriente vers un risque de chute (seuil cité dans le rapport Bauwens) ; ne pas mélanger les seuils (10, 13,5, 14, 20 s) sans citer la source.",
"Une EVA très élevée (« trop élevée » selon le correcteur de Wagnon) doit être cohérente avec le reste du bilan : sinon, reformuler et palper.",
"Calculer le BMI soi-même (taille en mètres au carré) : plusieurs rapports ont un BMI faux.",
"Relevé du sol : toujours le dernier objectif.",
"Un patient qui vient en ambulance (Bauwens) : noter l'impact sur l'autonomie et l'objectif de retour à la marche extérieure."])}` }
    ],
    qcm: [], patients: [], cas: []
  };
  FICHES.push(ptg);

  ptg.qcm.push(
    q("g01", "gona", "Quel compartiment est le plus souvent atteint dans la gonarthrose selon le cours ?", ["Fémoro-tibial interne"], ["Fémoro-tibial externe", "Fémoro-patellaire isolé", "Tibio-fibulaire supérieur"], "go_gona"),
    q("g02", "gona", "La gonarthrose fémoro-tibiale interne est associée à :", ["Un genu varum"], ["Un genu valgum", "Un genu recurvatum", "Une rotule haute"], "go_gona"),
    q("g03", "gona", "Signes cliniques de l'arthrose fémoro-patellaire (plusieurs réponses) :", ["Signe du rabot", "Signe de Zohlen", "Douleur à la descente des escaliers"], ["Tiroir antérieur positif", "Signe de Homans"], "go_gona"),
    q("g04", "gona", "Selon la synthèse, quelle part des gonarthroses est secondaire ?", ["Plus de 80 %"], ["Moins de 20 %", "Environ 50 %", "100 %"], "go_gonptg"),
    q("g05", "gona", "Une baisse de l'IMC d'au moins 2 unités diminue le risque de gonarthrose de :", ["50 %"], ["5 %", "20 %", "90 %"], "go_gonptg"),
    q("g06", "gona", "Le cliché en schuss est :", ["Une radio de face en charge, genou fléchi à 30°"], ["Un profil couché genou tendu", "Une IRM en charge", "Un défilé fémoro-patellaire à 90°"], "go_gonptg", "Le schuss révèle le pincement de la partie postérieure du plateau tibial."),
    q("g07", "gona", "Le pangonogramme sert à :", ["Mesurer les axes mécaniques du membre inférieur"], ["Visualiser le cartilage", "Rechercher une TVP", "Mesurer la force du quadriceps"], "go_gonptg"),
    q("g08", "gona", "La dissociation radio-clinique signifie que :", ["L'importance des lésions radiologiques ne prédit pas l'intensité des symptômes"], ["La radio est toujours normale", "Le patient n'a jamais mal", "Il faut opérer dès qu'il y a pincement"], "go_gonptg"),
    q("g09", "gona", "Facteurs de risque de gonarthrose (plusieurs réponses) :", ["Obésité", "Ménisectomie", "Genu varum"], ["Sexe masculin jeune sédentaire", "Hypotension"], "go_gona"),
    q("g10", "chir", "Chez un patient de 58 ans avec gonarthrose fémoro-tibiale interne sur genu varum, l'intervention de choix est :", ["Une ostéotomie tibiale de valgisation"], ["Une PTG à charnière", "Une PUC externe", "Une arthrodèse"], "go_trgon"),
    q("g11", "chir", "Chez un patient de 72 ans avec atteinte fémoro-tibiale interne isolée :", ["Prothèse unicompartimentaire interne"], ["Ostéotomie de valgisation", "Ostéotomie de varisation", "Aucune chirurgie possible"], "go_trgon"),
    q("g12", "chir", "Après ostéotomie tibiale, que faut-il éviter avant J21 (plusieurs réponses) ?", ["L'élévation jambe tendue", "Le quadriceps contre pesanteur"], ["Les contractions isométriques", "La mobilisation passive douce"], "go_trgon"),
    q("g13", "chir", "Après ostéotomie tibiale, quel nerf faut-il surveiller ?", ["Le nerf fibulaire commun"], ["Le nerf fémoral", "Le nerf obturateur", "Le nerf tibial"], "go_trgon"),
    q("g14", "chir", "Selon la synthèse, le travail en chaîne fermée après ostéotomie n'est pas autorisé avant :", ["J45"], ["J3", "J10", "J90"], "go_trgon"),
    q("g15", "chir", "La PTG postéro-stabilisée :", ["Sacrifie le LCP et le remplace par un système came-plot"], ["Conserve les deux croisés", "N'a qu'un seul degré de liberté", "Est réservée aux reprises"], "go_trgon"),
    q("g16", "chir", "La PTG contrainte à charnière est indiquée (plusieurs réponses) :", ["En reprise", "En cas de grande laxité", "En cas d'ostéoporose sévère"], ["Chez le patient jeune sportif", "En première intention de la gonarthrose débutante"], "go_trgon"),
    q("g17", "chir", "La voie d'abord habituelle de la PTG est :", ["Antérieure parapatellaire interne"], ["Postérieure", "Latérale transfibulaire", "Arthroscopique"], "go_gona"),
    q("g18", "chir", "La sidération du quadriceps après PTG s'explique surtout par :", ["L'arthrotomie à travers l'appareil extenseur et la douleur"], ["Une section du nerf fémoral", "Une lésion du LCA", "L'anesthésie générale seule"], "go_gona"),
    q("g19", "reeduc", "Objectif d'amplitude à J60 pour une PTG non contrainte selon le cours GONARTHROSE :", ["0-130°"], ["0-90°", "0-110°", "0-150°"], "go_gona"),
    q("g20", "reeduc", "Objectif d'amplitude à J60 pour une PTG semi-contrainte :", ["0-110°"], ["0-90°", "0-130°", "0-60°"], "go_gona"),
    q("g21", "reeduc", "Objectif à J30 pour une PTG non contrainte ou semi-contrainte :", ["0-90°"], ["0-45°", "0-120°", "0-130°"], "go_gona"),
    q("g22", "reeduc", "Flexion de genou nécessaire pour les AVJ selon le cours :", ["95°"], ["60°", "130°", "150°"], "go_gonptg"),
    q("g23", "reeduc", "Flexion de genou nécessaire pour le vélo et les escaliers :", ["110°"], ["70°", "90°", "140°"], "go_gonptg"),
    q("g24", "reeduc", "Combien de temps garde-t-on 2 cannes au minimum après PTG ?", ["15 jours"], ["2 jours", "3 mois", "6 mois"], "go_gonptg"),
    q("g25", "reeduc", "Cryothérapie après PTG selon la synthèse :", ["3 à 5 fois par jour, 20 min maximum"], ["En continu 24 h/24", "1 fois par semaine, 1 h", "Interdite"], "go_gonptg"),
    q("g26", "reeduc", "Postures d'extension après PTG :", ["3 fois par jour, 2 min maximum"], ["1 heure d'affilée", "Interdites avant 3 mois", "Uniquement la nuit, 8 h"], "go_gonptg"),
    q("g27", "reeduc", "Durée d'une séance d'arthromoteur selon la synthèse :", ["Moins d'1 heure"], ["Au moins 4 heures", "Toute la nuit", "5 minutes au maximum"], "go_gonptg"),
    q("g28", "reeduc", "Moyens de lutte contre la sidération du quadriceps (plusieurs réponses) :", ["Écrase-coussin", "Électrostimulation", "Contraction controlatérale"], ["Massage profond de la cicatrice", "Posture en flexion prolongée"], "go_trgon"),
    q("g29", "reeduc", "Pourquoi associe-t-on la flexion dorsale de cheville au travail du quadriceps ?", ["Elle facilite la contraction du quadriceps par synergie"], ["Elle étire le quadriceps", "Elle inhibe le quadriceps", "Elle prévient la luxation de rotule"], "go_trgon"),
    q("g30", "reeduc", "Délai de conduite après PTG selon les synthèses OTR :", ["6 à 8 semaines"], ["3 jours", "1 an", "Jamais"], "go_trgon", "Le cours GONARTHROSE donne le 2e-3e mois : contradiction signalée dans les remarques."),
    q("g31", "reeduc", "Retrait des fils ou agrafes après PTG :", ["J10 à J15"], ["J2", "J30", "J60"], "go_gonptg"),
    q("g32", "reeduc", "Après PTG, qu'est-ce qui est le plus invalidant pour la marche ?", ["Un flessum"], ["Un manque de 10° de flexion au-delà de 110°", "Une cicatrice longue", "Une hypoesthésie latérale de la cicatrice"], "go_gona"),
    q("g33", "sdrc", "Mécanismes physiopathologiques du SDRC cités au CR du 12/11 (plusieurs réponses) :", ["Inflammation neurogène", "Dysfonction sympathique", "Sensibilisation centrale", "Réorganisation corticale"], ["Infection bactérienne"], "go_cr1211"),
    q("g34", "sdrc", "Les critères diagnostiques de référence du SDRC sont :", ["Les critères de Budapest"], ["Les critères d'Ottawa", "Le score de Wells", "L'échelle de Tinetti"], "go_cr1211"),
    q("g35", "sdrc", "Signe radiologique tardif de l'algodystrophie :", ["Ostéopénie mouchetée"], ["Pincement supéro-externe", "Liseré de descellement", "Ostéophytes"], "go_cr1211"),
    q("g36", "sdrc", "La scintigraphie osseuse en 3 temps dans le SDRC montre :", ["Une hyperfixation"], ["Une hypofixation constante", "Rien, elle est inutile", "Une thrombose"], "go_cr1211"),
    q("g37", "sdrc", "Bain écossais selon le CR :", ["2 min chaud puis 1 min froid, environ 20 °C d'écart, 15 min"], ["10 min froid puis 10 min chaud, 1 h", "Froid seul 20 min", "Chaud seul 45 °C pendant 30 min"], "go_cr1211"),
    q("g38", "sdrc", "La règle principale de la rééducation du SDRC est :", ["La règle de la non-douleur"], ["Travailler jusqu'à la douleur maximale", "Immobiliser strictement", "Forcer la flexion sous antalgiques"], "go_cr1211"),
    q("g39", "sdrc", "Avant de traiter une suspicion d'algodystrophie avec mollet chaud et gonflé, il faut :", ["Éliminer une TVP (Wells, Homans, ballant)"], ["Masser le mollet en profondeur", "Faire un bain chaud", "Augmenter la marche"], "go_cr1211"),
    q("g40", "sdrc", "Pourquoi éviter un discours alarmant avec un patient en SDRC ?", ["Pour éviter un effet nocebo qui entretient la douleur"], ["Parce que le SDRC n'existe pas", "Parce que c'est contagieux", "Pour éviter une luxation"], "go_cr1211"),
    q("g41", "anam", "Quel signe mesure un œdème prenant le godet ?", ["Le signe du Godet"], ["Le signe de Zohlen", "Le signe de Lasègue", "Le signe du rabot"], "go_fiche5"),
    q("g42", "anam", "Une hypoesthésie latérale à la cicatrice de PTG est souvent due à une lésion de :", ["La branche infrapatellaire du nerf saphène"], ["Nerf fibulaire commun", "Nerf sciatique", "Nerf obturateur"], "go_fiche5"),
    q("g43", "anam", "Quel test évalue la qualité du verrouillage actif ?", ["L'extension active du genou en DD, maintenue, avec mesure du défaut d'extension"], ["Le Tinetti", "Le Lachman", "Le test de Thomas"], "go_cr1211"),
    q("g44", "anam", "Que reproche le correcteur du rapport Collier ?", ["De parler du présent dans l'anamnèse"], ["D'avoir fait un MMSE", "D'avoir mesuré le BMI", "D'avoir testé les MS"], "go_rs_coll"),
    q("g45", "obj", "Objectif n°1 donné par le prof en 2026 pour une PTG récente :", ["Le verrouillage du genou"], ["La course à pied", "Le relevé du sol", "La flexion à 150°"], "go_cr1211"),
    q("g46", "obj", "Durée de verrouillage visée par le prof :", ["Au moins 10 min"], ["2 secondes", "1 heure sans pause", "Aucune durée"], "go_cr1211"),
    q("g47", "obj", "Pour gagner en flexion par inhibition réciproque, on fait contracter :", ["Les ischio-jambiers"], ["Le quadriceps", "Le triceps sural", "Le moyen fessier"], "go_cr1211"),
    q("g48", "obj", "Quel objectif est placé en dernier en géria ?", ["Le relevé du sol"], ["Le verrouillage", "La douleur", "Les transferts"], "go_2505_15"),
    q("g49", "pieges", "Un TUG de 15 s chez une dame de 65 ans (rapport Bauwens) est :", ["Au-dessus du seuil de 14 s : risque de chute"], ["Normal", "Signe de démence", "Contre-indication à la marche"], "go_rs_bauw"),
    q("g50", "pieges", "BMI d'une patiente de 1,60 m et 76 kg :", ["Environ 29,7"], ["22,3", "30,5", "38"], "go_rs_wag", "76 / (1,60 × 1,60) = 29,7."),
    q("g51", "reeduc", "Quel massage est déconseillé après PTG récente ?", ["Le massage profond local de la cicatrice et du genou"], ["Le drainage lymphatique à distance", "Le massage circulatoire du pied", "Aucun, tout est autorisé"], "go_gonptg"),
    q("g52", "reeduc", "Quand peut-on arrêter les cannes après PTG en moyenne ?", ["Vers J30-J45"], ["À J3", "Après 1 an", "Jamais"], "go_gonptg")
  );

  ptg.patients.push(
    { id: "go_p_reptg", nom: "Femme 70 ans · reprise de PTG D (manque de flexion), diabète de type 2", origine: "cours", src: "go_cr0810", desc: "Ancienne institutrice, PTG D en avril, reprise en juin pour flexion insuffisante ; pouce G absent, lésion de coiffe G (béquillage difficile).", attrs: { aide: "beq", aideCote: "G", cicatrices: [{ zone: "genouD", recent: true, long: true, note: "reprise de PTG" }], oedeme: ["genouD"], douleurs: [{ zone: "genouD", type: "mecanique", eva: 5 }, { zone: "epauleG", type: "mecanique", eva: 3 }] } },
    { id: "go_p_sdrc", nom: "Femme 75 ans · PTG D à 2 mois, suspicion d'algodystrophie", origine: "cours", src: "go_cr1211", desc: "79 kg, BMI 28 ; PTH D 2013 et G 2011, arthrodèse C6-C7 ; genou chaud et gonflé, douleur 7/10 genou, hanche, cheville ; flexion 80°.", attrs: { aide: "canne", aideCote: "G", anxiete: true, oedeme: ["genouD", "molletD", "chevilleD"], cicatrices: [{ zone: "genouD", recent: true, long: true, note: "PTG 2 mois" }, { zone: "hancheD", recent: false, long: true }, { zone: "hancheG", recent: false, long: true }, { zone: "cou", recent: false }], douleurs: [{ zone: "genouD", type: "neuropathique", eva: 7 }, { zone: "chevilleD", type: "neuropathique", eva: 7 }] } },
    { id: "go_p_manon", nom: "Manon, 65 ans · PTG à J23", origine: "cours", src: "go_2503_13", desc: "EVA 2/10 au repos, 8/10 à l'effort, flexion 85°, œdème avec Godet +, COVI positif. Côté G, béquilles et type de douleur du dessin (donnée reconstituée, absente des notes).", attrs: { aide: "beq", anxiete: true, oedeme: ["genouG", "molletG"], cicatrices: [{ zone: "genouG", recent: true, long: true, note: "J23" }], douleurs: [{ zone: "genouG", type: "inflammatoire" }] } },
    { id: "go_p_crom", nom: "Mme C., 69-72 ans · PTG G à J6 (rapport de stage + notes de Lise)", origine: "cours", src: "go_rs_crom", desc: "X'Nov sans ciment, CRP 101, Eliquis, flessum, quadriceps 2/5, déambulateur ; départ dans le sud prévu le 1er avril.", attrs: { aide: "deamb", flexion: true, oedeme: ["genouG"], cicatrices: [{ zone: "genouG", recent: true, long: true, note: "J6" }], douleurs: [{ zone: "genouG", type: "inflammatoire", eva: 5 }] } },
    { id: "go_p_bauw", nom: "Mme B., 65 ans · PTG D à 7 semaines, flexion bloquée à 35-45°", origine: "cours", src: "go_rs_bauw", desc: "Vient en ambulance ; boiterie avec fauchage ; genou raide ; Tinetti 22, TUG 15 s.", attrs: { aide: "canne", aideCote: "G", fauchage: "D", oedeme: ["genouD"], cicatrices: [{ zone: "genouD", recent: true, long: true }], douleurs: [{ zone: "genouD", type: "mecanique", eva: 4 }] } },
    { id: "go_p_gamma", nom: "Femme 80 ans · chute sur PTG avec fracture traitée par clou Gamma", origine: "cours", src: "go_2412_19", desc: "Ancienne PTG, chute avec fracture du fémur proximal ostéosynthésée par clou Gamma. Déambulateur, côtés D et intensité de la douleur du dessin (donnée reconstituée, absente des notes).", attrs: { aide: "deamb", chute: true, anxiete: true, cicatrices: [{ zone: "genouD", recent: false, long: true }, { zone: "hancheD", recent: true }], douleurs: [{ zone: "hancheD", type: "mecanique" }] } },
    { id: "go_p_inv2", nom: "M. R., 77 ans · PTG G à J10 (cas inventé)", origine: "invente", src: "go_gona", desc: "Retour à domicile prévu, verrouillage incomplet, flessum 10°, vit seul à l'étage.", attrs: { aide: "beq", flexion: true, oedeme: ["genouG"], cicatrices: [{ zone: "genouG", recent: true, long: true, note: "J10" }], douleurs: [{ zone: "genouG", type: "inflammatoire", eva: 4 }] } }
  );

  ptg.cas.push(
    CAS({ id: "go_c_reptg", src: ["go_cr0810", "go_cr1510"], patient: "go_p_reptg", titre: "Reprise de PTG D, femme de 70 ans (MSP 2026-27)",
      fiche: "Femme de 70 ans, institutrice retraitée. PTG D en avril pour gonarthrose, reprise chirurgicale en juin pour manque de flexion. ATCD : diabète de type 2, absence du pouce G, lésion de la coiffe des rotateurs G.",
      anam: [["Pourquoi a-t-on repris votre prothèse ?", "Manque de flexion après la 1re PTG.", 1], ["Comment marchiez-vous avant ?", "État antérieur à préciser : périmètre, aide, chutes.", 1], ["Comment tenez-vous vos béquilles ?", "Difficile à G (pouce absent, épaule G douloureuse).", 1], ["Votre diabète est-il équilibré ?", "Important pour la cicatrisation, l'infection et la sensibilité des pieds.", 2], ["Logement, escaliers ?", "Non précisé dans les notes.", 1], ["Quel est votre métier ?", "Institutrice retraitée (peu d'impact).", 3]],
      bil: [["Constat d'attitude", "Béquilles, genou D en légère flexion.", true], ["Douleur + palpation", "Genou D mécanique, à localiser.", true], ["Cutané-trophique", "Cicatrice de reprise, œdème, TVP.", true], ["Sensitif des pieds", "Diabète : sensibilité à vérifier.", true], ["Articulaire", "Flexion et extension du genou D au goniomètre ; épaule G.", true], ["Musculaire", "Verrouillage, quadriceps TU 4, MS (béquillage).", true], ["Fonctionnel", "Transferts, marche, escaliers, équilibre.", true], ["Bilan respiratoire complet", "Pas d'indication.", false]],
      obj: [["Récupérer la flexion (cause de la reprise)", true], ["Garder une extension complète et le verrouillage", true], ["Adapter l'aide technique au MS G (pouce, coiffe)", true], ["Marche, escaliers, autonomie", true], ["Forcer la flexion sous douleur intense dès la première séance", false]],
      ttt: [["Mobilisations passives et actives aidées en flexion, contracter-relâcher", true], ["Inhibition réciproque par les ischios", true], ["Renfo du quadriceps en chaîne ouverte puis fermée", true], ["Adapter la prise de la canne (poignée anatomique) ou déambulateur", true], ["Massage profond de la cicatrice récente", false]],
      corr: `<p>CR des 08 et 15/10/2026 : ne pas se limiter au genou, l'épaule G et le pouce absent changent l'aide technique ; le diabète impose le contrôle de la cicatrice et de la sensibilité des pieds. Quadriceps à 4 au TU : le travail porte surtout sur la flexion.</p>` }),

    CAS({ id: "go_c_sdrc", src: ["go_cr1211", "go_or1211"], patient: "go_p_sdrc", titre: "PTG D à 2 mois avec suspicion d'algodystrophie, femme de 75 ans (MSP 2026-27)",
      fiche: "Femme de 75 ans, 79 kg (BMI 28). PTG D il y a 2 mois. ATCD : PTH D (2013), PTH G (2011), arthrodèse C6-C7. Douleur 7/10 au genou, à la hanche et à la cheville D, genou chaud et gonflé.",
      anam: [["Où avez-vous mal ? Quel type de douleur ?", "Genou, hanche et cheville D, 7/10, brûlures, douleur au moindre contact.", 1], ["Depuis quand ? Évolution ?", "Depuis l'opération, aggravée, nuit perturbée.", 1], ["Comment marchez-vous ?", "Avec une canne, périmètre réduit.", 1], ["Qui vous aide ?", "Le mari fait tout à la maison.", 1], ["Habitation ?", "Escalier (tribune) pour monter.", 1], ["Avez-vous peur ?", "Inquiète, peur que ça ne guérisse pas.", 2], ["Couleur de la voiture ?", "Sans intérêt.", 3]],
      bil: [["Constat d'attitude", "Genou fléchi, canne, faciès douloureux.", true], ["Psycho-cognitif", "Anxiété à évaluer.", true], ["Douleur + palpation", "7/10, allodynie.", true], ["Cutané-trophique et TVP", "Œdème, chaleur, rougeur, sudation ; Wells, Homans, ballant du mollet.", true], ["Articulaire", "Flexion 80°, extension à mesurer.", true], ["Musculaire", "Verrouillage moyen.", true], ["Fonctionnel", "Tinetti noté « 22/28, risque modéré », marche, escaliers.", true], ["Testing contre résistance maximale répété", "Contraire à la règle de la non-douleur.", false]],
      obj: [["Éliminer une TVP puis traiter la douleur et l'œdème", true], ["Verrouillage (objectif n°1) puis flexion (n°2)", true], ["Marche sécurisée et escaliers", true], ["Rassurer et éduquer sans effet nocebo", true], ["Gagner la flexion en forçant à chaque séance", false, "Règle de la non-douleur."]],
      ttt: [["Bain écossais 2 min chaud / 1 min froid, 15 min", true], ["Drainage lymphatique manuel et surélévation", true], ["Écrase-coussin, électrostimulation du quadriceps", true], ["Mobilisations douces infra-douloureuses", true], ["Massage profond du mollet", false, "Pas avant d'avoir éliminé une TVP."]],
      corr: `<p>CR du 12/11/2026 et oral Teams : le prof insiste sur l'anamnèse par blocs et sur le raisonnement SDRC : critères de Budapest, phase chaude, règle de la non-douleur, communication. Priorités : verrouillage puis flexion. Piège : la TVP.</p>${W("Le Tinetti est noté « 22/28 = risque modéré » ; selon les supports, les seuils varient (< 20 risque élevé, 20-23 modéré, > 24 faible). Cite toujours ton seuil.")}` }),

    CAS({ id: "go_c_manon", src: ["go_2503_13", "go_2502_27"], patient: "go_p_manon", titre: "Manon, 65 ans : PTG à J23",
      fiche: "Femme de 65 ans, PTG il y a 23 jours. EVA 2/10 au repos, 8/10 à l'effort. Œdème du genou.",
      anam: [["Quelles consignes du chirurgien ?", "Appui complet (donnée reconstituée, absente des notes).", 1], ["Comment marchiez-vous avant ?", "Active, sans aide (donnée reconstituée, absente des notes).", 1], ["Avez-vous peur de bouger ?", "Oui (COVI positif, anxiété).", 1], ["Logement ?", "Non précisé dans les notes (demander les escaliers).", 1], ["Sport préféré ?", "Non précisé dans les notes (question secondaire).", 3]],
      bil: [["Constat d'attitude", "Genou gonflé ; béquilles (donnée reconstituée, absente des notes).", true], ["Psycho", "COVI positif.", true], ["Douleur", "2/10 repos, 8/10 effort.", true], ["Cutané-trophique", "Œdème, Godet +, TVP à éliminer.", true], ["Articulaire", "Flexion 85°.", true], ["Musculaire", "Verrouillage à tester.", true], ["Fonctionnel", "Marche, escaliers.", true], ["6MWT", "Douleur 8/10 à l'effort : pas en premier.", false]],
      obj: [["Diminuer l'œdème", true], ["Flexion vers 90° puis 110°", true], ["Verrouillage", true], ["Rassurer (anxiété)", true], ["Course à pied à 1 mois", false]],
      ttt: [["Cryothérapie 20 min", true], ["DLM et surélévation", true], ["Mobilisations actives aidées", true], ["Écrase-coussin", true], ["Exercices à 8/10 de douleur", false]],
      corr: `<p>CR 2025 : à J23, la flexion de 85° est proche de l'objectif de 90° à J30 ; l'œdème et l'anxiété limitent. EVA d'effort 8/10 : adapter la charge.</p>` }),

    CAS({ id: "go_c_crom", src: ["go_rs_crom", "go_lise2202"], patient: "go_p_crom", titre: "PTG G à J6 en centre de rééducation (rapport de stage + MSP OTR 2)",
      fiche: "Femme, PTG G sans ciment (X'Nov) à J6. CRP 101. Eliquis. Prévoit de partir dans le sud le 1er avril.",
      anam: [["Consignes du chirurgien ?", "Appui complet autorisé.", 1], ["Hydratation ?", "0,5 L par jour : insuffisant.", 1], ["Projet ?", "Partir dans le sud le 1er avril.", 1], ["Aide avant l'opération ?", "Aucune.", 1], ["Prénom des petits-enfants ?", "Sans intérêt.", 3]],
      bil: [["Constat d'attitude", "Déambulateur, flessum.", true], ["Biologie", "CRP 101 : inflammation post-op, à surveiller.", true], ["Cutané-trophique", "Œdème, cicatrice, TVP.", true], ["Articulaire", "Flexion 72° actif / 80° passif, extension -13° / -8°.", true], ["Musculaire", "Quadriceps G 2/5.", true], ["Fonctionnel", "Balances : 25 / 45 kg ; 6MWT 250 m ; TUG 12,5 s.", true], ["Relevé du sol", "Trop tôt à J6.", false]],
      obj: [["Extension complète et verrouillage", true], ["Flexion vers 90°", true], ["Mise en charge symétrique", true], ["Hydratation (éducation)", true], ["Abandonner le déambulateur à J7", false]],
      ttt: [["Postures d'extension 2 min", true], ["Électrostimulation et écrase-coussin", true], ["Transfert d'appui sur balances", true], ["Mobilisations en flexion", true], ["Massage profond du genou", false]],
      corr: `<p>Les deux supports décrivent la même patiente.</p>${W("Âge : 69 ans dans le rapport contre 72 ans chez Lise ; Lise note un côté D par endroits au lieu de G, et un flessum présent alors que l'extension est notée complète ailleurs.")}` }),

    CAS({ id: "go_c_bauw", src: ["go_rs_bauw"], patient: "go_p_bauw", titre: "PTG D à 7 semaines, flexion bloquée à 35-45° (rapport corrigé)",
      fiche: "Femme de 65 ans, PTG D le 19/09/2023. Vient en ambulance. Flexion 35° actif / 45° passif.",
      anam: [["Comment venez-vous ?", "En ambulance.", 1], ["Comment marchez-vous ?", "Avec une canne, boiterie.", 1], ["Logement ?", "Non précisé dans les notes.", 1], ["Douleur ?", "Mécanique.", 1], ["Loisirs passés il y a 40 ans ?", "Peu utiles.", 3]],
      bil: [["Constat d'attitude", "Genou raide, fauchage.", true], ["Articulaire", "Flexion 35/45°.", true], ["Musculaire", "Quadriceps, ischios.", true], ["Fonctionnel", "Tinetti 22 ; TUG 15 s (> 14 s).", true], ["Bilan respiratoire", "Non indiqué.", false]],
      obj: [["Gagner la flexion (avis du chirurgien si blocage)", true], ["Corriger le fauchage", true], ["Équilibre et prévention des chutes", true], ["Relevé du sol en dernier", true], ["Relevé du sol en premier objectif", false]],
      ttt: [["Mobilisations, contracter-relâcher", true], ["Vélo à course réduite", true], ["Travail du pas", true], ["Mobilisation sous anesthésie par le kiné", false, "Geste médical."]],
      corr: `<p>Correction : relevé du sol toujours en dernier. 35-45° à 7 semaines est très en dessous de 90° à J30 : signaler au chirurgien (raideur, mobilisation sous anesthésie possible).</p>` }),

    CAS({ id: "go_c_gamma", src: ["go_2412_19"], patient: "go_p_gamma", titre: "Chute sur PTG, fracture fémorale traitée par clou Gamma, femme de 80 ans",
      fiche: "Femme de 80 ans, porteuse d'une PTG, chute à domicile avec fracture du fémur proximal ostéosynthésée par clou Gamma.",
      anam: [["Circonstances de la chute ?", "Non précisé dans les notes (chercher mécanique ou malaise).", 1], ["Temps au sol ?", "Non précisé dans les notes.", 1], ["Peur de tomber ?", "Oui.", 1], ["Aide technique avant ?", "Non précisé dans les notes.", 1], ["Logement, aides ?", "Non précisé dans les notes.", 1]],
      bil: [["Constat d'attitude", "Déambulateur (donnée reconstituée, absente des notes).", true], ["Douleur", "Hanche opérée.", true], ["Cutané-trophique", "Cicatrices, œdème, TVP.", true], ["Articulaire", "Hanche et genou (PTG).", true], ["Musculaire", "Moyen fessier, quadriceps.", true], ["Fonctionnel", "Transferts, marche, Tinetti, TUG.", true]],
      obj: [["Mise en charge selon consignes (clou Gamma : charge totale rapide possible)", true], ["Transferts et marche avec aide", true], ["Prévention des chutes", true], ["Relevé du sol en dernier", true], ["Pas d'appui pendant 3 mois", false, "Le clou Gamma permet en général l'appui précoce."]],
      ttt: [["Remise en charge progressive", true], ["Renfo moyen fessier", true], ["Marche au déambulateur", true], ["Équilibre", true], ["Décharge stricte 3 mois", false]],
      corr: `<p>CR 19/12/2024. Le clou Gamma (Rousseau) autorise une mise en charge totale à 48 h dans 82 % des cas ; consolidation vers la 8e semaine.</p>` }),

    CAS({ id: "go_c_inv2", origine: "invente", src: ["go_gona", "go_gonptg"], patient: "go_p_inv2", titre: "Cas d'entraînement : PTG G à J10, retour à domicile",
      fiche: "M. R., 77 ans, PTG G postéro-stabilisée cimentée il y a 10 jours. Vit seul au 1er étage sans ascenseur. Flessum 10°, verrouillage incomplet.",
      anam: [["Consignes ?", "Appui complet.", 1], ["Logement ?", "1er étage sans ascenseur.", 1], ["Aide avant ?", "Aucune.", 1], ["Entourage ?", "Voisine.", 2], ["Équipe de foot préférée ?", "Sans intérêt.", 3]],
      bil: [["Constat d'attitude", "2 cannes, flessum.", true], ["Douleur", "4/10.", true], ["Cutané-trophique", "Œdème, cicatrice, TVP négative.", true], ["Articulaire", "Flexion 80°, extension -10°.", true], ["Musculaire", "Verrouillage incomplet.", true], ["Fonctionnel", "Escaliers à apprendre.", true], ["Testing isocinétique", "Inadapté à J10.", false]],
      obj: [["Verrouillage et extension complète", true], ["Flexion 90° à J30", true], ["Escaliers (monter jambe saine, descendre jambe opérée)", true], ["Prévention TVP", true], ["Arrêt des cannes à J12", false]],
      ttt: [["Postures d'extension 2 min, 3 fois par jour", true], ["Écrase-coussin, électrostimulation", true], ["Apprentissage des escaliers", true], ["Cryothérapie 20 min", true], ["Arthromoteur 4 h d'affilée", false]],
      corr: `<p>Cas construit avec le cours GONARTHROSE et la synthèse PTG : prothèse semi-contrainte, objectif 0-90° à J30 et 0-110° à J60.</p>` })
  );

  ptg.patients.push(
    { id: "go_p_faid", nom: "Mme F., 69 ans · PTG D Persona (gonarthrose stade IV, obésité), 29e séance", origine: "cours", src: "go_rs_faid", desc: "BMI 38, flexion D 105°, bon niveau fonctionnel.", attrs: { cicatrices: [{ zone: "genouD", recent: false, long: true }], douleurs: [{ zone: "genouG", type: "mecanique", eva: 3 }] } },
    { id: "go_p_wag", nom: "Mme W., 73 ans · suites de PTG D + gonarthrose G", origine: "cours", src: "go_rs_wag", desc: "ATCD cancer du poumon ; douleur notée très haute ; moyen fessier 3/4.", attrs: { aide: "canne", aideCote: "G", cicatrices: [{ zone: "genouD", recent: true, long: true }], douleurs: [{ zone: "genouD", type: "mecanique", eva: 8 }, { zone: "genouG", type: "mecanique", eva: 5 }] } },
    { id: "go_p_coll", nom: "M. C., 75 ans · PTG G à la 52e séance", origine: "cours", src: "go_rs_coll", desc: "BMI 29,2, flessum 5-10°, quadriceps G 4/5, très bon équilibre.", attrs: { flexion: true, cicatrices: [{ zone: "genouG", recent: false, long: true }], douleurs: [{ zone: "genouG", type: "mecanique", eva: 2 }] } }
  );
  ptg.cas.push(
    CAS({ id: "go_c_faid", src: ["go_rs_faid"], patient: "go_p_faid", titre: "PTG D Persona, 29e séance (rapport de stage P4)",
      fiche: "Femme de 69 ans, BMI 38, PTG D cimentée Persona pour gonarthrose stade IV ; bilan à la 29e séance.",
      anam: [["Objectif ?", "Marcher plus longtemps, reprendre les activités.", 1], ["Douleur ?", "Faible côté opéré.", 1], ["Côté opposé ?", "Gonarthrose G possible.", 1], ["Poids ?", "BMI 38 : facteur de risque à intégrer (éducation).", 2]],
      bil: [["Articulaire", "Flexion D 105°.", true], ["Fonctionnel", "Berg 49, TUG 11 s, Tinetti 27, lever de chaise 8.", true], ["Musculaire", "Quadriceps, moyen fessier.", true], ["MMSE systématique", "Aucun doute cognitif.", false]],
      obj: [["Flexion 110° (vélo, escaliers)", true], ["Endurance et force des MI (lever de chaise faible)", true], ["Éducation au poids et à l'activité", true], ["Supprimer la marche", false]],
      ttt: [["Vélo, step, lever de chaise", true], ["Renfo en chaîne fermée", true], ["Marche en endurance", true], ["Immobilisation", false]],
      corr: `<p>À la 29e séance, le niveau d'équilibre est bon (Tinetti 27, Berg 49) ; le point faible est la force (lever de chaise 8) et le poids.</p>` }),
    CAS({ id: "go_c_wag", src: ["go_rs_wag"], patient: "go_p_wag", titre: "Suites de PTG D + gonarthrose G, femme de 73 ans (rapport corrigé)",
      fiche: "Femme de 73 ans, PTG D, gonarthrose G. ATCD : cancer du poumon.",
      anam: [["Antécédent de cancer : suivi ?", "À préciser (impact sur l'effort).", 1], ["Douleur : où, quand, type ?", "Noter localisation et type, pas seulement l'EVA.", 1], ["Aide technique ?", "Canne.", 1], ["Logement ?", "À préciser.", 1]],
      bil: [["Douleur + palpation", "EVA très élevée, à recouper.", true], ["Respiratoire", "ATCD pulmonaire : SpO2 à l'effort.", true], ["Articulaire", "Flexion, extension des 2 genoux.", true], ["Musculaire", "Moyen fessier 3/4.", true], ["Fonctionnel", "Marche, TUG.", true]],
      obj: [["Renfo moyen fessier et quadriceps", true], ["Ménager le genou G arthrosique", true], ["Endurance à l'effort sous surveillance", true], ["Course à pied", false]],
      ttt: [["Renfo moyen fessier", true], ["Vélo", true], ["Cryothérapie", true], ["Sauts", false]],
      corr: `<p>Correction du prof : EVA « trop élevée » par rapport au tableau clinique, à justifier.</p>${W("Le BMI du rapport (30,5) est faux : avec les mesures données, il vaut environ 29.")}` }),
    CAS({ id: "go_c_coll", src: ["go_rs_coll"], patient: "go_p_coll", titre: "PTG G à la 52e séance, homme de 75 ans (rapport corrigé)",
      fiche: "Homme de 75 ans, BMI 29,2, PTG G, 52e séance.",
      anam: [["Allergies ?", "Allergie à la crème (massage).", 1], ["État antérieur ?", "Actif.", 1], ["Objectif ?", "Retrouver ses activités.", 1], ["Ce qu'il ressent aujourd'hui ?", "Se constate dans les bilans : « interdit de parler du présent dans l'anamnèse ».", 3]],
      bil: [["Articulaire", "Flessum 5-10°.", true], ["Musculaire", "Quadriceps G 4/5.", true], ["Fonctionnel", "Lever de chaise 9 (norme 13,9), Berg 55, Tinetti 28.", true], ["Massage avec crème", "Allergie.", false]],
      obj: [["Corriger le flessum", true], ["Renfo du quadriceps et endurance (lever de chaise)", true], ["Travail d'équilibre de base", false, "Berg 55 et Tinetti 28 : équilibre déjà normal."]],
      ttt: [["Postures d'extension, CR des ischios", true], ["Lever de chaise, step", true], ["Massage à la crème", false, "Allergie."]],
      corr: `<p>Correction : l'anamnèse décrit le passé et l'histoire ; le présent est mesuré dans les bilans.</p>` })
  );

  // =====================================================================================
  // FICHE 3 : OMARTHROSE, PROTHÈSES D'ÉPAULE, PTEI
  // =====================================================================================
  const ep = {
    id: "go_epaule", cell: "geria", titre: "Omarthrose et prothèses d'épaule (anatomique, inversée PTEI) du sujet âgé", court: "Omarthrose / PTEI",
    statut: "Cours de base géria (OMARTHROSE, fiche 6), canevas de bilan PTEI, CR géria 2026-27 (épaule douloureuse 68 ans) et 2024-25 (PTEI 80 ans, cas du 20/02/2025).",
    resume: [
      "Omarthrose centrée (coiffe fonctionnelle) ou <b>excentrée</b> (rupture massive de coiffe, tête qui remonte).",
      "Prothèse <b>anatomique</b> si coiffe fonctionnelle ; prothèse <b>inversée (PTEI)</b> si coiffe déficiente ou omarthrose excentrée ; prothèse céphalique (hémi-arthroplastie) dans certaines fractures.",
      "PTEI : centre de rotation <b>médialisé et abaissé</b>, le <b>deltoïde</b> devient le moteur de l'élévation ; contre-indiquée si deltoïde déficient ou nerf axillaire (circonflexe) atteint.",
      "Écharpe le 1er mois ; force contre résistance pas avant 3 mois ; isocinétisme à 6 mois.",
      "Avis du chirurgien : à 6 semaines si élévation passive < 90° ou déficit de RE > 30° ; à 3 mois si élévation active < 90°.",
      "Phases : I (J1 à 6 semaines, passif protégé), II (6 semaines à 3 mois, actif), III (3 à 6 mois, renfo et fonction) ; arrêt de la rééducation au plus tard entre 4 et 6 mois.",
      "Reprises : conduite 2 mois, ménage et natation 3 mois, bricolage, jardinage et sport 6 mois.",
      "Surveiller les signes d'algoneurodystrophie (épaule-main) et le nerf axillaire (sensibilité du moignon de l'épaule, deltoïde)."
    ],
    pro: [
      { id: "omar", titre: "1. Omarthrose : formes et indications", src: ["go_omar", "go_fiche6", "go_cr0110"], html: `
${T([["Omarthrose centrée", "Coiffe des rotateurs fonctionnelle, tête centrée dans la glène.", "Prothèse <b>anatomique</b> (totale ou céphalique)."],
["Omarthrose excentrée", "Rupture massive de la coiffe, ascension de la tête, contact acromio-huméral.", "Prothèse <b>inversée</b> (PTEI)."],
["Fracture complexe de l'humérus proximal du sujet âgé", "4 fragments, tête non vascularisée.", "Prothèse céphalique ou inversée."]], ["Forme", "Contexte", "Prothèse"])}
<p><b>Clinique</b> : douleur mécanique, raideur (surtout RE), craquements, perte de l'élévation active. En cas de rupture de coiffe : actif limité, <b>passif libre</b>. Si le passif est aussi limité : capsulite ou omarthrose raide.</p>
<p>Cas du 01/10/2026 (homme 68 ans) : actif limité à 90°, passif libre (capsulite exclue), RE faible : conclusion <b>omarthrose excentrée sur rupture de coiffe</b> ; la PTEI est recommandée, la suture de coiffe déconseillée à cet âge avec une coiffe dégénérée.</p>` },
      { id: "prot", titre: "2. Prothèses d'épaule : principes et contre-indications", src: ["go_omar", "go_fiche6", "go_rs_ptei"], html: `
${UL(["<b>Anatomique</b> : reproduit la tête et la glène ; nécessite une coiffe fonctionnelle (sous-scapulaire réparé après la voie delto-pectorale : protéger la RE les premières semaines).",
"<b>Inversée (PTEI)</b> : sphère (glénosphère) fixée sur la glène, cupule sur l'humérus. Centre de rotation <b>médialisé et abaissé</b> : le bras de levier du deltoïde augmente, le deltoïde compense la coiffe.",
"Contre-indications de la PTEI : <b>deltoïde déficient</b>, atteinte du <b>nerf axillaire</b> (circonflexe), infection.",
"Complications : luxation (surtout en extension + adduction + RI pour la PTEI), encoche scapulaire, infection, fracture de l'acromion, atteinte nerveuse, raideur, algoneurodystrophie."])}
${W("Le canevas de bilan PTEI note « flexion max 150° ». Les amplitudes attendues après PTEI sont souvent plus faibles (élévation autour de 120-140°, rotations limitées) : à confirmer avec le prof (complément hors cours).")}
<p>Canevas PTEI : travailler le <b>deltoïde en direct</b> (c'est lui qui élève le bras), les fixateurs de la scapula et le grand rond ; ne pas chercher la RE active complète.</p>` },
      { id: "reeduc", titre: "3. Rééducation : phases, délais, avis du chirurgien", src: ["go_omar", "go_fiche6"], html: `
${T([["Phase I", "J1 à 6 semaines", "Écharpe le 1er mois ; mobilisation passive et activo-passive dans les limites du chirurgien ; pendulaires ; mobilisation de la scapula, du coude, du poignet et de la main ; cryothérapie ; posture ; éducation (habillage, sommeil)."],
["Phase II", "6 semaines à 3 mois", "Travail actif aidé puis actif ; récupération des amplitudes ; gestes de la vie quotidienne ; pas de résistance."],
["Phase III", "3 à 6 mois", "Renforcement contre résistance (pas avant 3 mois), proprioception, fonction ; isocinétisme possible à 6 mois."]], ["Phase", "Délai", "Contenu"])}
<p><b>Avis du chirurgien</b> : à <b>6 semaines</b> si élévation passive < 90° ou déficit de rotation externe > 30° ; à <b>3 mois</b> si élévation active < 90°.</p>
<p><b>Arrêt de la rééducation</b> au plus tard entre 4 et 6 mois.</p>
<p><b>Reprises</b> : conduite 2 mois ; ménage et natation 3 mois ; bricolage, jardinage et sport 6 mois.</p>
${W("FICHE 6 et cours OMARTHROSE ne disent pas la même chose sur la rotation à protéger (RI dans la fiche 6, RE dans le cours) et sur le délai (6 semaines contre 3 mois). Après prothèse anatomique avec réparation du sous-scapulaire, c'est la RE qu'on protège ; demande la consigne du chirurgien.")}` },
      { id: "bilans", titre: "4. Anamnèse, bilans et objectifs en gériatrie", src: ["go_fiche6", "go_rs_ptei", "go_2410_11", "go_2410_17"], html: `
${UL(["Anamnèse : côté dominant, date et type de prothèse, complications per-opératoires (fracture de la coracoïde dans le cas PTEI 80 ans), état antérieur, chute, aide technique (une canne du côté opéré est impossible au début), aides à domicile.",
"Constat : écharpe, attitude du MS, œdème du MS (Godet sur tout le membre dans le cas PTEI 80 ans).",
"Sensitif : moignon de l'épaule (nerf axillaire), main (polynévrite).",
"Articulaire : passif et actif comparatifs, au goniomètre, noter la position.",
"Musculaire : deltoïde (3 faisceaux), triceps, fixateurs de la scapula, MS opposé.",
"Fonctionnel : AVJ (se coiffer, s'habiller, manger), transferts sans appui sur le MS opéré, équilibre et marche (Tinetti), relevé du sol en dernier."])}
<p>Cas PTEI 80 ans (2024) : passif flexion 100°, extension 20°, ABD 90°, ADD 30° ; actif flexion 15° ; deltoïde 1/5, triceps 2/5 ; Tinetti 28/28 ; œdème Godet + sur tout le MS. Objectifs : CT douleur, œdème, passif, activation du deltoïde ; MT actif, AVJ ; LT autonomie.</p>` }
    ],
    qcm: [], patients: [], cas: []
  };
  FICHES.push(ep);

  ep.qcm.push(
    q("e01", "omar", "Quelle prothèse est indiquée dans une omarthrose excentrée avec rupture massive de coiffe ?", ["Prothèse totale inversée"], ["Prothèse anatomique", "Suture de coiffe isolée", "Arthrodèse systématique"], "go_omar"),
    q("e02", "omar", "Quelle prothèse nécessite une coiffe fonctionnelle ?", ["Prothèse anatomique"], ["Prothèse inversée", "Aucune", "Arthrodèse"], "go_omar"),
    q("e03", "omar", "Actif limité à 90°, passif libre : cela oriente vers (plusieurs réponses) :", ["Une rupture de coiffe", "Une absence de capsulite"], ["Une capsulite rétractile", "Une omarthrose raide sur passif"], "go_cr0110"),
    q("e04", "omar", "Pourquoi la suture de coiffe était-elle déconseillée chez l'homme de 68 ans du 01/10 ?", ["Coiffe dégénérée sur omarthrose excentrée, faible chance de cicatrisation"], ["Parce qu'il était trop jeune", "Parce que le passif était bloqué", "Parce qu'il avait un diabète"], "go_cr0110"),
    q("e05", "prot", "Dans la PTEI, le centre de rotation est :", ["Médialisé et abaissé"], ["Latéralisé et élevé", "Inchangé", "Postériorisé seulement"], "go_omar"),
    q("e06", "prot", "Dans la PTEI, quel muscle devient le moteur principal de l'élévation ?", ["Le deltoïde"], ["Le sus-épineux", "Le sous-scapulaire", "Le grand pectoral"], "go_omar"),
    q("e07", "prot", "Contre-indications de la PTEI (plusieurs réponses) :", ["Deltoïde déficient", "Atteinte du nerf axillaire"], ["Rupture de coiffe", "Âge > 70 ans"], "go_omar"),
    q("e08", "prot", "Quel nerf innerve le deltoïde ?", ["Le nerf axillaire (circonflexe)"], ["Le nerf radial", "Le nerf suprascapulaire", "Le nerf musculo-cutané"], "go_rs_ptei"),
    q("e09", "prot", "Le canevas PTEI conseille de travailler :", ["Le deltoïde en direct"], ["La RE active complète en force dès J1", "Le sus-épineux en priorité", "Le travail en suspension par les bras"], "go_rs_ptei"),
    q("e10", "reeduc", "Durée habituelle de l'écharpe après prothèse d'épaule :", ["Le 1er mois"], ["48 heures", "6 mois", "Aucune écharpe"], "go_omar"),
    q("e11", "reeduc", "Le travail contre résistance commence :", ["Pas avant 3 mois"], ["Dès J1", "À 3 semaines", "Jamais"], "go_omar"),
    q("e12", "reeduc", "L'isocinétisme est possible à :", ["6 mois"], ["1 mois", "6 semaines", "2 ans"], "go_omar"),
    q("e13", "reeduc", "Quand demander l'avis du chirurgien à 6 semaines (plusieurs réponses) ?", ["Élévation passive < 90°", "Déficit de RE > 30°"], ["Élévation passive à 150°", "Absence de douleur"], "go_omar"),
    q("e14", "reeduc", "À 3 mois, on demande l'avis du chirurgien si :", ["L'élévation active reste < 90°"], ["La conduite est reprise", "Le patient nage", "L'élévation active dépasse 120°"], "go_omar"),
    q("e15", "reeduc", "Phase II de la rééducation :", ["6 semaines à 3 mois : actif aidé puis actif"], ["J1 à J7 : renfo contre résistance", "6 à 12 mois : isocinétisme", "J1 à 6 semaines : sport"], "go_omar"),
    q("e16", "reeduc", "Reprise de la conduite après prothèse d'épaule :", ["2 mois"], ["1 semaine", "6 mois", "1 an"], "go_omar"),
    q("e17", "reeduc", "Reprise de la natation après prothèse d'épaule :", ["3 mois"], ["2 semaines", "1 an", "Jamais"], "go_omar"),
    q("e18", "reeduc", "Reprise du jardinage, du bricolage et du sport :", ["6 mois"], ["1 mois", "3 semaines", "2 ans"], "go_omar"),
    q("e19", "reeduc", "Arrêt de la rééducation au plus tard :", ["Entre 4 et 6 mois"], ["À 6 semaines", "À 2 ans", "Jamais"], "go_omar"),
    q("e20", "bilans", "Pourquoi tester la sensibilité du moignon de l'épaule après prothèse ?", ["Pour dépister une atteinte du nerf axillaire"], ["Pour tester le nerf médian", "Pour rechercher une TVP", "Pour mesurer la RE"], "go_rs_ptei"),
    q("e21", "bilans", "Dans le cas PTEI 80 ans, quelle complication per-opératoire est notée ?", ["Fracture de la coracoïde"], ["Fracture de l'olécrâne", "Luxation de hanche", "Section du nerf radial"], "go_2410_11"),
    q("e22", "bilans", "Dans ce cas, deltoïde 1/5 et flexion active 15° alors que le passif atteint 100° : conclusion ?", ["Déficit moteur du deltoïde, à surveiller (nerf axillaire)"], ["Capsulite", "Luxation de la prothèse certaine", "Résultat normal à 6 mois"], "go_2410_17"),
    q("e23", "bilans", "Œdème Godet + sur tout le MS après prothèse d'épaule : que faire (plusieurs réponses) ?", ["Surélévation et drainage", "Mobilisation active de la main et du coude"], ["Bain chaud prolongé", "Garrot"], "go_2410_17"),
    q("e24", "bilans", "Pourquoi la marche avec une canne est-elle difficile juste après prothèse d'épaule droite ?", ["Le MS opéré ne peut pas prendre appui"], ["Parce que la canne se tient toujours à droite", "Parce que la PTEI interdit la marche", "Aucune raison"], "go_fiche6"),
    q("e25", "prot", "Mouvement le plus luxant pour une PTEI (complément hors cours) :", ["Extension + adduction + rotation interne"], ["Flexion + abduction", "Rotation externe coude au corps", "Élévation antérieure à 60°"], "go_rs_ptei")
  );

  ep.patients.push(
    { id: "go_p_ep68", nom: "Homme 68 ans · épaule douloureuse, omarthrose excentrée sur rupture de coiffe", origine: "cours", src: "go_cr0110", desc: "Ancien boucher, 1,90 m, 86 kg, chute en trébuchant sur son chihuahua ; actif limité à 90°, passif libre.", attrs: { douleurs: [{ zone: "epauleD", type: "mecanique", eva: 6 }] } },
    { id: "go_p_ptei", nom: "Femme 80 ans · PTEI, deltoïde 1/5, œdème du MS", origine: "cours", src: "go_2410_11", desc: "Polynévrite alcoolique, fracture de la coracoïde en per-opératoire, écharpe, MS gonflé.", attrs: { echarpe: "D", oedeme: ["epauleD", "coudeD", "mainD"], cicatrices: [{ zone: "epauleD", recent: true, long: true, note: "delto-pectorale" }], douleurs: [{ zone: "epauleD", type: "mecanique", eva: 4 }] } },
    { id: "go_p_sus", nom: "Patient 74 ans · rupture du sus-épineux (cas du 20/02/2025)", origine: "cours", src: "go_2502_20", desc: "Cas d'entraînement non corrigé : rupture du sus-épineux chez une personne âgée.", attrs: { douleurs: [{ zone: "epauleG", type: "mecanique", eva: 5 }] } },
    { id: "go_p_inv3", nom: "Mme P., 82 ans · PTEI G à 3 semaines (cas inventé)", origine: "invente", src: "go_omar", desc: "Écharpe, vit seule, déambulateur à domicile impossible avec le MS G.", attrs: { echarpe: "G", aide: "canne", aideCote: "D", cicatrices: [{ zone: "epauleG", recent: true, long: true }], oedeme: ["mainG"], douleurs: [{ zone: "epauleG", type: "inflammatoire", eva: 4 }] } }
  );

  ep.cas.push(
    CAS({ id: "go_c_ep68", src: ["go_cr0110"], patient: "go_p_ep68", titre: "Épaule douloureuse, homme de 68 ans : omarthrose excentrée (MSP 2026-27)",
      fiche: "Homme de 68 ans, 1,90 m, 86 kg, ancien boucher. Douleur d'épaule depuis une chute (a trébuché sur son chihuahua).",
      anam: [["Comment est survenue la chute ?", "A trébuché sur son chihuahua.", 1], ["Douleur ?", "4/10 au repos, 6/10 au mouvement.", 1], ["Côté dominant ? Métier ?", "Ancien boucher (port de charges, gestes répétés).", 1], ["Imagerie ?", "À demander.", 1], ["Cognition ?", "MMSE 30.", 2]],
      bil: [["Douleur", "4/10 repos, 6/10 mouvement.", true], ["Articulaire comparatif", "Actif limité à 90°, passif libre : capsulite exclue.", true], ["Musculaire", "RE faible (coiffe).", true], ["Fonctionnel", "AVJ au-dessus de l'épaule impossibles.", true], ["Test de Lachman", "Sans rapport.", false]],
      obj: [["Comprendre le diagnostic : omarthrose excentrée + rupture de coiffe", true], ["Préparer la PTEI (deltoïde, scapula)", true], ["Garder le passif", true], ["Suturer la coiffe", false, "Déconseillée ici."]],
      ttt: [["Renfo du deltoïde antérieur", true], ["Mobilisation passive", true], ["Éducation", true], ["Renfo du sus-épineux contre forte résistance", false]],
      corr: `<p>Conclusion du prof : omarthrose excentrée avec rupture de coiffe ; PTEI recommandée.</p>` }),
    CAS({ id: "go_c_ptei", src: ["go_2410_11", "go_2410_17"], patient: "go_p_ptei", titre: "PTEI, femme de 80 ans : deltoïde faible et œdème du MS (MSP 2024)",
      fiche: "Femme de 80 ans, PTEI. Zadiar. Polynévrite alcoolique. Fracture de la coracoïde en per-opératoire.",
      anam: [["Complications de l'opération ?", "Coracoïde cassée.", 1], ["Sensibilité de l'épaule et de la main ?", "Polynévrite : à tester.", 1], ["Poids ?", "80 ou 100 kg selon les notes (à vérifier).", 2], ["État antérieur, aides ?", "À préciser.", 1]],
      bil: [["Constat", "Écharpe, MS gonflé.", true], ["Cutané-trophique", "Godet + sur tout le MS.", true], ["Sensitif", "Nerf axillaire, main.", true], ["Articulaire", "Passif flexion 100°, extension 20°, ABD 90°, ADD 30° ; actif flexion 15°.", true], ["Musculaire", "Deltoïde 1/5, triceps 2/5.", true], ["Fonctionnel", "Tinetti 28/28.", true]],
      obj: [["CT : œdème, douleur, passif, activation du deltoïde", true], ["MT : actif, AVJ", true], ["LT : autonomie", true], ["Travail d'équilibre prioritaire", false, "Tinetti 28/28."]],
      ttt: [["Drainage, surélévation", true], ["Électrostimulation et activation du deltoïde", true], ["Mobilisation passive dans les limites", true], ["Renfo contre résistance à 1 mois", false]],
      corr: `<p>CR des 11 et 17/10/2024.</p>${W("Poids donné à 80 kg puis 100 kg selon les pages ; élévation passive notée 90° à un endroit et 20° à un autre : incohérences du CR.")}` }),
    CAS({ id: "go_c_inv3", origine: "invente", src: ["go_omar", "go_fiche6"], patient: "go_p_inv3", titre: "Cas d'entraînement : PTEI G à 3 semaines, retour à domicile",
      fiche: "Mme P., 82 ans, PTEI G il y a 3 semaines pour omarthrose excentrée. Écharpe. Vit seule. Marchait avec un déambulateur.",
      anam: [["Consignes du chirurgien ?", "Écharpe 1 mois, passif autorisé.", 1], ["Comment marchez-vous ?", "Déambulateur impossible : canne à D provisoire.", 1], ["Aides à domicile ?", "Infirmière et aide familiale.", 1], ["Chutes ?", "Une l'an dernier.", 1]],
      bil: [["Constat", "Écharpe, main G gonflée.", true], ["Sensitif", "Moignon de l'épaule.", true], ["Articulaire passif", "Flexion 90°.", true], ["Fonctionnel", "Transferts sans appui MS G, marche, Tinetti.", true], ["Testing contre résistance", "Trop tôt.", false]],
      obj: [["Prévention des chutes (aide technique adaptée)", true], ["Passif progressif", true], ["Œdème de la main", true], ["Renfo contre résistance du deltoïde", false]],
      ttt: [["Mobilisation passive, pendulaires", true], ["Mobilisation de la main et du coude", true], ["Apprentissage des transferts", true], ["Port de charges", false]],
      corr: `<p>Cas construit avec le cours OMARTHROSE : phase I, priorité à la sécurité de marche quand l'aide technique habituelle n'est plus utilisable.</p>` })
  );

  // =====================================================================================
  // FICHE 4 : FRACTURES DE L'EXTRÉMITÉ SUPÉRIEURE DU FÉMUR
  // =====================================================================================
  const col = {
    id: "go_col", cell: "geria", titre: "Fractures de l'extrémité supérieure du fémur (col, pertrochantérienne) du sujet âgé", court: "Fracture col fémur",
    statut: "Synthèse du cours de traumatologie du Pr Rousseau et cas géria (chute sur PTG avec clou Gamma, reprises de PTH après fracture). Les cas cliniques détaillés de fracture du col sont peu nombreux dans les CR : cas inventés ajoutés.",
    resume: [
      "Fractures <b>médiales</b> (intra-capsulaires : sous-capitales, transcervicales) : risque de <b>nécrose</b> de la tête, pseudarthrose ; chez le sujet âgé, <b>arthroplastie</b>.",
      "Fractures <b>latérales</b> (extra-capsulaires : basicervicales, pertrochantériennes, sous-trochantériennes) : bien vascularisées, <b>ostéosynthèse</b>.",
      "Signes : MI raccourci, en <b>rotation externe</b> et adduction, impotence fonctionnelle.",
      "Choix : < 65 ans ostéosynthèse ; > 80 ans arthroplastie ; entre les deux selon le stock osseux et l'état général.",
      "Implants : vissage, DHS (vis-plaque à 130°), lame-plaque 95° ou 130°, plaque à étai, <b>clou Gamma</b> (charge totale à 48 h dans 82 % des cas, consolidation à la 8e semaine), clous d'Ender.",
      "Mortalité 25 à 30 % à 1 an : lever et remise en charge précoces.",
      "Rééducation : remise en charge assis puis debout, moyen fessier d'abord, jamais une seule canne au début ; prévention des complications de décubitus."
    ],
    pro: [
      { id: "classif", titre: "1. Classification et clinique", src: ["go_rouss"], html: `
${T([["Médiales (intra-capsulaires)", "Sous-capitales, transcervicales", "Vascularisation de la tête menacée : nécrose, pseudarthrose.", "Arthroplastie chez le sujet âgé (prothèse intermédiaire ou PTH) ; vissage si non déplacée chez le plus jeune."],
["Latérales (extra-capsulaires)", "Basicervicales, pertrochantériennes, sous-trochantériennes", "Os spongieux bien vascularisé, consolidation habituelle.", "Ostéosynthèse (DHS, clou Gamma, lame-plaque)."]], ["Type", "Sous-types", "Risque", "Traitement"])}
<p><b>Clinique</b> : chute de sa hauteur chez une personne âgée ostéoporotique ; douleur de l'aine ; impotence ; MI <b>raccourci, en rotation externe et adduction</b>. Les fractures non déplacées (engrenées) peuvent permettre la marche : y penser devant une douleur de hanche après chute.</p>
<p><b>Pronostic</b> : mortalité 25 à 30 % à 1 an ; facteurs péjoratifs : grand âge, démence, dépendance antérieure, comorbidités, délai opératoire long, complications de décubitus.</p>` },
      { id: "ttt", titre: "2. Choix du traitement et implants", src: ["go_rouss"], html: `
<p><b>Âge</b> : < 65 ans : ostéosynthèse (conserver la tête) ; > 80 ans : arthroplastie ; entre les deux : selon le stock osseux, le déplacement et l'état général.</p>
${T([["Vissage (triple vissage)", "Col non déplacé."],
["DHS (vis-plaque dynamique à 130°)", "Pertrochantérienne stable ; la vis glisse et permet la compression du foyer."],
["Lame-plaque 95° / 130°", "95° plutôt pour les sous-trochantériennes ; 130° pour les pertrochantériennes. Consigne d'examen : savoir comparer 95° et 130°."],
["Plaque à étai", "Fracture comminutive."],
["Clou Gamma (centromédullaire)", "Pertrochantérienne instable et sous-trochantérienne ; mise en charge totale à 48 h dans 82 % des cas ; consolidation vers la 8e semaine."],
["Clous d'Ender", "Enclouage élastique ; appui vers J7-J8."],
["Clous-plaques", "Appui vers le 21e jour, 2 cannes vers le 30e jour."],
["Prothèse intermédiaire ou PTH", "Fracture médiale déplacée du sujet âgé ; appui immédiat ; précautions de luxation selon la voie."]], ["Implant", "Indication / consigne"])}
<p><b>Fracture du fémur sur PTH</b> (périprothétique) : 0,4 à 4 % ; traitement par cerclage, plaque ou révision avec tige longue (cas de M. O., 90 ans, et de la dame de 79 ans avec BPCO, fiche PTH).</p>` },
      { id: "reeduc", titre: "3. Rééducation et objectifs", src: ["go_rouss", "go_2412_19"], html: `
${UL(["Lever précoce : prévenir escarres, TVP, encombrement, confusion, désadaptation, perte d'autonomie.",
"Remise en charge progressive : <b>d'abord assis</b> (transfert de poids), puis debout entre les barres ou au déambulateur, selon la consigne du chirurgien.",
"Au début, <b>jamais une seule canne</b> : déambulateur ou 2 cannes.",
"<b>Moyen fessier d'abord</b> (stabilité latérale, boiterie de Duchenne).",
"Arthroplastie : appliquer les précautions de luxation selon la voie d'abord (voir la fiche PTH).",
"Traitement conservateur (rare) : décubitus, mobilisation des articulations libres, prévention des complications.",
"Objectifs géria : transferts, marche avec aide, équilibre, prévention des chutes, relevé du sol en dernier, retour au domicile si possible."])}` }
    ],
    qcm: [], patients: [], cas: []
  };
  FICHES.push(col);
  col.qcm.push(
    q("f01", "classif", "Fractures médiales du col du fémur (plusieurs réponses) :", ["Sous-capitale", "Transcervicale"], ["Pertrochantérienne", "Sous-trochantérienne"], "go_rouss"),
    q("f02", "classif", "Principal risque des fractures médiales :", ["Nécrose de la tête fémorale"], ["Syndrome des loges", "Luxation de la rotule", "Rupture du LCA"], "go_rouss"),
    q("f03", "classif", "Attitude typique du MI après fracture du col déplacée :", ["Raccourci, en rotation externe et adduction"], ["Allongé, en rotation interne et abduction", "Normal", "En flexion de genou à 90°"], "go_rouss"),
    q("f04", "classif", "Mortalité à 1 an après fracture de l'extrémité supérieure du fémur :", ["25 à 30 %"], ["1 %", "5 %", "80 %"], "go_rouss"),
    q("f05", "classif", "Facteurs pronostiques péjoratifs (plusieurs réponses) :", ["Démence", "Dépendance antérieure", "Délai opératoire long"], ["Jeune âge", "Bonne autonomie antérieure"], "go_rouss"),
    q("f06", "ttt", "Patient de 85 ans, fracture sous-capitale déplacée :", ["Arthroplastie"], ["Vissage triple", "Traitement orthopédique 3 mois", "Clou d'Ender"], "go_rouss"),
    q("f07", "ttt", "Patient de 55 ans, fracture du col non déplacée :", ["Ostéosynthèse (vissage)"], ["PTH d'emblée", "Prothèse intermédiaire", "Amputation"], "go_rouss"),
    q("f08", "ttt", "Le DHS est une vis-plaque à :", ["130°"], ["45°", "95°", "180°"], "go_rouss"),
    q("f09", "ttt", "Après clou Gamma, la mise en charge totale à 48 h est possible dans :", ["82 % des cas"], ["10 % des cas", "50 % des cas", "100 % des cas"], "go_rouss"),
    q("f10", "ttt", "Consolidation après clou Gamma :", ["Vers la 8e semaine"], ["J8", "1 an", "Jamais"], "go_rouss"),
    q("f11", "ttt", "Appui après clous d'Ender :", ["Vers J7-J8"], ["J1", "3 mois", "6 mois"], "go_rouss"),
    q("f12", "ttt", "Après clous-plaques, appui et 2 cannes :", ["Appui vers J21, 2 cannes vers J30"], ["Appui à J1", "Pas d'appui avant 6 mois", "1 canne dès J2"], "go_rouss"),
    q("f13", "ttt", "Les fractures latérales sont traitées en général par :", ["Ostéosynthèse"], ["Arthroplastie systématique", "Abstention", "Arthrodèse"], "go_rouss"),
    q("f14", "ttt", "Fréquence des fractures du fémur sur PTH :", ["0,4 à 4 %"], ["20 %", "50 %", "0 %"], "go_rouss"),
    q("f15", "ttt", "La lame-plaque à 95° est plutôt utilisée pour :", ["Les fractures sous-trochantériennes"], ["Les fractures sous-capitales", "Les fractures du plateau tibial", "Les fractures de la rotule"], "go_rouss"),
    q("f16", "reeduc", "La remise en charge commence :", ["Assis, puis debout"], ["Directement en unipodal", "Par la course", "Par les escaliers"], "go_rouss"),
    q("f17", "reeduc", "Au début de la remise en marche, l'aide technique est :", ["Déambulateur ou 2 cannes, jamais une seule canne"], ["Une seule canne côté opéré", "Aucune aide", "Une béquille sous le bras"], "go_rouss"),
    q("f18", "reeduc", "Muscle à renforcer en priorité après fracture du fémur proximal :", ["Le moyen fessier"], ["Le biceps brachial", "Le tibial postérieur", "Le sterno-cléido-mastoïdien"], "go_rouss"),
    q("f19", "reeduc", "Complications du décubitus prolongé (plusieurs réponses) :", ["Escarres", "TVP", "Confusion"], ["Hypertension intracrânienne", "Fracture du col controlatéral systématique"], "go_rouss"),
    q("f20", "reeduc", "Après prothèse intermédiaire posée par voie postérieure, on évite :", ["Flexion > 90° + adduction + rotation interne"], ["Extension + abduction", "La marche", "Le lever"], "go_rouss")
  );
  col.patients.push(
    { id: "go_p_gam", nom: "Mme D., 86 ans · fracture pertrochantérienne G traitée par clou Gamma, J5 (cas inventé)", origine: "invente", src: "go_rouss", desc: "Chute de sa hauteur la nuit, déambulateur, confusion légère post-op.", attrs: { aide: "deamb", chute: true, anxiete: true, fatigue: true, cicatrices: [{ zone: "hancheG", recent: true }, { zone: "cuisseG", recent: true }], oedeme: ["cuisseG"], douleurs: [{ zone: "hancheG", type: "mecanique", eva: 5 }] } },
    { id: "go_p_pi", nom: "M. V., 83 ans · fracture sous-capitale D, prothèse intermédiaire voie postérieure, J3 (cas inventé)", origine: "invente", src: "go_rouss", desc: "Appui complet autorisé, précautions de luxation, vit avec son épouse.", attrs: { aide: "deamb", cicatrices: [{ zone: "hancheD", recent: true, long: true }], douleurs: [{ zone: "hancheD", type: "inflammatoire", eva: 4 }] } }
  );
  col.cas.push(
    CAS({ id: "go_c_gam", origine: "invente", src: ["go_rouss"], patient: "go_p_gam", titre: "Cas d'entraînement : fracture pertrochantérienne G, clou Gamma, J5",
      fiche: "Mme D., 86 ans, chute de sa hauteur la nuit en allant aux toilettes, 2 h au sol. Fracture pertrochantérienne G instable, clou Gamma à J1. Appui complet autorisé. Vit seule en maison de plain-pied, marchait avec une canne.",
      anam: [["Circonstances de la chute ? Temps au sol ?", "La nuit, aux toilettes ; 2 h au sol (risque de rhabdomyolyse, peur de tomber).", 1], ["Chutes antérieures ?", "2 chutes cette année.", 1], ["Aide avant la chute ?", "Une canne.", 1], ["Logement, aides ?", "Plain-pied, seule, aide-ménagère.", 1], ["Hydratation, sommeil ?", "Boit peu, se lève 2 fois par nuit.", 2], ["Couleur des volets ?", "Sans intérêt.", 3]],
      bil: [["Constat", "Au fauteuil, faciès fatigué.", true], ["Psycho-cognitif", "Confusion légère : MMSE à faire à distance.", true], ["Douleur", "5/10 à la mobilisation.", true], ["Cutané-trophique", "Cicatrices, œdème de cuisse, talons et sacrum (escarres), TVP.", true], ["Articulaire et musculaire", "Hanche G prudente, moyen fessier, quadriceps ; MS.", true], ["Fonctionnel", "Transferts, debout au déambulateur, quelques pas.", true], ["Unipodal G", "Dangereux à J5.", false]],
      obj: [["CT : transferts et remise en charge (assis puis debout)", true], ["CT : prévention des complications de décubitus", true], ["MT : marche au déambulateur, moyen fessier", true], ["LT : retour à domicile, prévention des chutes (éclairage nocturne, téléalarme)", true], ["Relevé du sol", true], ["Interdire l'appui", false, "Clou Gamma : appui autorisé."]],
      ttt: [["Transferts de poids assis puis debout", true], ["Isométriques des fessiers et du quadriceps", true], ["Marche au déambulateur", true], ["Éducation et prévention des chutes", true], ["Une seule canne dès J5", false]],
      corr: `<p>Cas construit avec le cours du Pr Rousseau : fracture latérale, ostéosynthèse, appui précoce. La chute nocturne avec temps au sol prolongé impose une démarche de prévention des chutes (bilan de chute : voir la fiche chute de la cellule géria).</p>` }),
    CAS({ id: "go_c_pi", origine: "invente", src: ["go_rouss", "go_pthc"], patient: "go_p_pi", titre: "Cas d'entraînement : fracture sous-capitale D, prothèse intermédiaire voie postérieure, J3",
      fiche: "M. V., 83 ans, fracture sous-capitale D déplacée, prothèse intermédiaire cimentée par voie postérieure. Appui complet. Vit avec son épouse en appartement avec ascenseur.",
      anam: [["Consignes ?", "Appui complet, précautions de luxation.", 1], ["État antérieur ?", "Marchait sans aide, 1 km.", 1], ["Logement ?", "Ascenseur, fauteuil bas.", 1], ["Entourage ?", "Épouse présente.", 2]],
      bil: [["Constat", "Déambulateur.", true], ["Douleur", "4/10.", true], ["Cutané-trophique", "Cicatrice, TVP.", true], ["Articulaire prudent", "Flexion < 90°, pas d'ADD ni de RI.", true], ["Fonctionnel", "Transferts, marche.", true], ["Testing contre résistance du moyen fessier", "Trop tôt.", false]],
      obj: [["Éducation aux mouvements luxants", true], ["Transferts et marche", true], ["Retour à domicile avec adaptations (rehausseur, fauteuil haut)", true], ["Flexion à 120°", false]],
      ttt: [["Isométriques, pompe des chevilles", true], ["Apprentissage des transferts", true], ["Marche au déambulateur puis 2 cannes", true], ["Adduction forcée", false]],
      corr: `<p>Fracture médiale du sujet âgé : arthroplastie et appui immédiat ; les précautions de luxation sont celles de la voie postérieure (fiche PTH).</p>` })
  );

  // =====================================================================================
  // FICHE 5 : FRACTURES DU BASSIN
  // =====================================================================================
  const bas = {
    id: "go_bassin", cell: "geria", titre: "Fractures du bassin et des branches ilio- et ischio-pubiennes du sujet âgé", court: "Fracture du bassin",
    statut: "Synthèse du cours du Pr Rousseau, CR géria 2024 (ilio-pubienne G, 82 ans), notes de Lise (ischio-pubienne J6), cas inventé DI R de Wallace.",
    resume: [
      "Chez la personne âgée, la fracture des branches ilio- et ischio-pubiennes (cadre obturateur) après chute de sa hauteur est fréquente et le plus souvent <b>stable</b>, traitée sans chirurgie.",
      "Fractures instables : <b>Malgaigne</b> (verticale, arc antérieur + arc postérieur du même côté), <b>Voillemier</b> (fracture de l'aile sacrée), disjonctions ; avulsions : <b>Tanton</b> (aile iliaque).",
      "Repos 20 à 40 jours selon le type ; remise en charge selon la douleur pour les fractures stables du sujet âgé (complément hors cours).",
      "Complications : hémorragie, lésions urinaires et nerveuses (fractures graves), décubitus chez la personne âgée.",
      "Objectifs géria : douleur, transferts, marche avec aide, équilibre, prévention des chutes, relevé du sol en dernier."
    ],
    pro: [
      { id: "classif", titre: "1. Types de fractures du bassin", src: ["go_rouss"], html: `
${T([["Cadre obturateur (branches ilio- et ischio-pubiennes)", "Stable ; la plus fréquente chez la personne âgée après chute.", "Traitement fonctionnel."],
["Malgaigne", "Double fracture verticale : arc antérieur + arc postérieur du même côté ; instable.", "Chirurgie ou traction."],
["Voillemier", "Fracture de l'aileron sacré (arc postérieur) associée.", "Instable."],
["Tanton", "Fracture de l'aile iliaque.", "Stable, douleur à la contraction des abdominaux et des fessiers."],
["Cotyle", "Fracture articulaire.", "Décharge prolongée."]], ["Type", "Description", "Traitement"])}
<p><b>Complications</b> des fractures graves : choc hémorragique, lésions urétrales et vésicales, lésions du plexus lombo-sacré. Chez le sujet âgé : complications de décubitus (escarres, TVP, confusion, désadaptation).</p>` },
      { id: "reeduc", titre: "2. Rééducation et objectifs", src: ["go_rouss", "go_2410_24", "go_2411_07", "go_lise2311"], html: `
${UL(["Repos de 20 à 40 jours selon le type (Rousseau) ; pour les fractures stables du sujet âgé, lever précoce et mise en charge selon la douleur (complément hors cours).",
"Antalgie, prévention des complications de décubitus, mobilisation des articulations libres.",
"Transferts (rouler, s'asseoir au bord du lit en limitant les contractions douloureuses des adducteurs et des abdominaux).",
"Le <b>pont fessier</b> est souvent mal toléré au début (notes de Lise, J6).",
"Le testing doit être <b>adapté</b> (contractions sans résistance sur les muscles qui s'insèrent sur le foyer : adducteurs, droit fémoral, ischios).",
"Marche avec aide technique, équilibre, prévention des chutes, relevé du sol en dernier."])}
<p>Cas ilio-pubienne G, 82 ans (2024) : 1,66 m, 50 kg (BMI 18), 60 séances, ATCD d'embolie pulmonaire et de fracture sous-capitale vissée en 2018 ; MMSE 27 ; douleur 2/10 ; TU 3,5 ; Tinetti 10 ; TUG 27 s ; Sadoul 4/5.</p>` }
    ],
    qcm: [], patients: [], cas: []
  };
  FICHES.push(bas);
  bas.qcm.push(
    q("b01", "classif", "La fracture du bassin la plus fréquente chez la personne âgée après chute :", ["Fracture des branches ilio- et ischio-pubiennes"], ["Fracture de Malgaigne", "Fracture du cotyle", "Disjonction sacro-iliaque"], "go_rouss"),
    q("b02", "classif", "La fracture de Malgaigne est :", ["Une double fracture verticale arc antérieur + arc postérieur du même côté"], ["Une fracture isolée de l'aile iliaque", "Une fracture du coccyx", "Une fracture de la branche ischio-pubienne seule"], "go_rouss"),
    q("b03", "classif", "La fracture de Tanton concerne :", ["L'aile iliaque"], ["Le sacrum", "Le cotyle", "Le col du fémur"], "go_rouss"),
    q("b04", "classif", "La fracture de Voillemier concerne :", ["L'aileron sacré"], ["L'aile iliaque", "La symphyse", "Le grand trochanter"], "go_rouss"),
    q("b05", "classif", "Complications des fractures graves du bassin (plusieurs réponses) :", ["Hémorragie", "Lésion urétrale"], ["Rupture du LCA", "Luxation d'épaule"], "go_rouss"),
    q("b06", "reeduc", "Durée de repos des fractures du bassin selon le cours :", ["20 à 40 jours"], ["2 jours", "6 mois", "1 an"], "go_rouss"),
    q("b07", "reeduc", "Pourquoi adapter le testing après fracture des branches pubiennes ?", ["Les adducteurs et d'autres muscles s'insèrent près du foyer"], ["Pour gagner du temps", "Parce que le patient est forcément dément", "Le testing est inutile"], "go_lise2311"),
    q("b08", "reeduc", "Exercice souvent mal toléré au début (notes de Lise) :", ["Le pont fessier"], ["La pompe des chevilles", "La respiration abdominale", "La flexion des doigts"], "go_lise2311"),
    q("b09", "reeduc", "Chez le patient 82 ans du cas 2024, Tinetti 10/28 et TUG 27 s signifient :", ["Un risque de chute très élevé"], ["Un équilibre normal", "Une marche rapide", "Une démence"], "go_2411_07"),
    q("b10", "reeduc", "BMI d'un patient de 1,66 m et 50 kg :", ["Environ 18 (maigreur)"], ["25", "30", "22,3"], "go_2410_24"),
    q("b11", "reeduc", "Pour une fracture stable du cadre obturateur, la mise en charge se fait :", ["Selon la douleur (complément hors cours)"], ["Jamais avant 6 mois", "Après chirurgie obligatoire", "Seulement en piscine"], "go_rouss"),
    q("b12", "reeduc", "Dernier objectif dans la liste en géria :", ["Le relevé du sol"], ["La douleur", "Les transferts", "L'équilibre assis"], "go_2411_07")
  );
  bas.patients.push(
    { id: "go_p_ilio", nom: "Homme 82 ans · fracture non déplacée de la branche ilio-pubienne G", origine: "cours", src: "go_2410_24", desc: "BMI 18, 60 séances, ATCD embolie pulmonaire et fracture sous-capitale vissée (2018), déambulateur.", attrs: { aide: "deamb", chute: true, fatigue: true, cicatrices: [{ zone: "hancheG", recent: false }], douleurs: [{ zone: "hancheG", type: "mecanique", eva: 2 }] } },
    { id: "go_p_ischio", nom: "Femme 1,42 m, 46 kg · fracture de la branche ischio-pubienne à J6", origine: "cours", src: "go_lise2311", desc: "Chute ; ATCD tumeur ovarienne ; MMSE 26 ; douleur au pont fessier.", attrs: { aide: "deamb", chute: true, anxiete: true, douleurs: [{ zone: "hancheD", type: "mecanique", eva: 5 }] } },
    { id: "go_p_dir", nom: "DI R, 76 ans · fracture des branches ilio- et ischio-pubiennes D (cas de Wallace)", origine: "invente", src: "go_dir", desc: "Chute à domicile en voulant éteindre la télévision ; arrive au fauteuil avec une tribune, souriante, collaborante, pressée de rentrer ; irritation de la face interne de la cuisse G ; dyspnée +++ à l'effort.", attrs: { aide: "deamb", chute: true, dyspnee: true, cicatrices: [{ zone: "genouD", recent: false, long: true, note: "PTG D il y a 1-2 ans" }, { zone: "epauleG", recent: false, note: "suture de coiffe + acromioplastie arthroscopiques, 5 ans" }], douleurs: [{ zone: "hancheD", type: "neuropathique", eva: 8 }, { zone: "genouD", type: "neuropathique", eva: 7 }] } }
  );
  bas.cas.push(
    CAS({ id: "go_c_ilio", src: ["go_2410_24", "go_2411_07"], patient: "go_p_ilio", titre: "Fracture de la branche ilio-pubienne G, homme de 82 ans (MSP 2024)",
      fiche: "Homme de 82 ans, 1,66 m, 50 kg. Fracture non déplacée de la branche ilio-pubienne G après chute. ATCD : embolie pulmonaire, fracture sous-capitale vissée en 2018. 60 séances prescrites.",
      anam: [["Circonstances de la chute ?", "À préciser.", 1], ["Chutes antérieures ?", "Fracture du col en 2018.", 1], ["Aide technique ?", "Déambulateur.", 1], ["Alimentation, poids ?", "BMI 18 : dénutrition.", 1], ["Logement, aides ?", "À préciser.", 1]],
      bil: [["Psycho-cognitif", "MMSE 27.", true], ["Douleur", "2/10.", true], ["Cutané-trophique", "TVP (ATCD d'embolie).", true], ["Musculaire", "TU 3,5.", true], ["Fonctionnel", "Tinetti 10, TUG 27 s, Sadoul 4/5.", true], ["6MWT", "Pas adapté avec un Tinetti à 10.", false]],
      obj: [["CT : force des MI, transferts", true], ["CT : dyspnée à l'effort (Sadoul 4/5)", true], ["MT : équilibre, marche avec déambulateur", true], ["LT : prévention des chutes, autonomie", true], ["Relevé du sol en dernier", true], ["Supprimer le déambulateur", false]],
      ttt: [["Renfo progressif assis et debout", true], ["Exercices respiratoires et réentraînement doux", true], ["Équilibre avec appui", true], ["Marche au déambulateur", true], ["Sauts", false]],
      corr: `<p>CR des 24/10 et 07/11/2024. Tinetti 10 et TUG 27 s : risque de chute très élevé ; BMI 18 : dénutrition à signaler.</p>` }),
    CAS({ id: "go_c_ischio", src: ["go_lise2311"], patient: "go_p_ischio", titre: "Fracture de la branche ischio-pubienne à J6 (MSP OTR 2 de Lise)",
      fiche: "Femme, 1,42 m, 46 kg, fracture de la branche ischio-pubienne sur chute, J6. ATCD : tumeur ovarienne.",
      anam: [["Circonstances de la chute ?", "À préciser.", 1], ["ATCD oncologique : suivi ?", "Tumeur ovarienne.", 1], ["Aide technique ?", "Déambulateur.", 1], ["Logement ?", "À préciser.", 1]],
      bil: [["Psycho-cognitif", "MMSE 26.", true], ["Douleur", "À la mobilisation et au pont.", true], ["Musculaire adapté", "Sans résistance sur les muscles du foyer.", true], ["Fonctionnel", "Transferts, marche.", true], ["Pont fessier en charge", "Mal toléré.", false]],
      obj: [["Douleur et transferts", true], ["Marche avec aide", true], ["Prévention des chutes", true], ["Renfo des adducteurs contre résistance à J6", false]],
      ttt: [["Isométriques doux", true], ["Transferts", true], ["Marche au déambulateur", true], ["Pont fessier intensif", false]],
      corr: `<p>Notes de Lise du 23/11/2023 : pas de pont au début, testing adapté.</p>` }),
    CAS({ id: "go_c_dir", origine: "invente", src: ["go_dir", "go_rouss"], patient: "go_p_dir", titre: "Cas inventé de Wallace : DI R, 76 ans, fracture des branches ilio- et ischio-pubiennes D",
      fiche: "DI R, 76 ans, BMI 28. Chute à domicile en voulant éteindre la télévision, sans perte de connaissance ; seule, a appelé sa fille, n'a pas pu se relever à cause de la douleur. Radio : fracture des branches ilio- et ischio-pubiennes D. ATCD : « obésité morbide » (sic), ostéoporose, HTA, apnée du sommeil, cataracte, canal lombaire étroit sévère L4-L5, PTG D il y a 1-2 ans, suture de coiffe G + acromioplastie + résection distale de la clavicule G il y a 5 ans. Médicaments : Asaflow, Spasmomen, sulfate de quinine.",
      anam: [["Comment est survenue la chute ?", "En voulant éteindre la télévision, sans perte de connaissance ; seule, a appelé sa fille ; impossible de se relever (douleur).", 1], ["Avez-vous déjà chuté ?", "Chutes à répétition par perte d'équilibre (canal lombaire étroit), chacune très douloureuse.", 1],
        ["Comment marchiez-vous à la maison ?", "Sans aide technique, dans une grande maison ; sort rarement ; arrivée ici avec une tribune.", 1], ["Habitation et entourage ?", "Vit avec sa fille ; escalier équipé d'un monte-escalier pour la chambre ; veuve depuis 5 ans, 4 enfants qui viennent régulièrement.", 1],
        ["Aides à domicile ?", "Infirmière 2 fois par jour, femme de ménage, courses faites par les filles.", 1], ["Hygiène de vie ?", "Dort bien ; boit beaucoup trop peu (50 cL/j) ; ne termine pas son assiette ; jamais fumé (tabagisme passif du mari).", 1],
        ["Kiné antérieure ?", "3 fois par semaine pour le dos et la PTG.", 2], ["Loisirs, profession ?", "Aime cuisiner pour les autres ; ancienne couturière, retraitée depuis une dizaine d'années ; ne conduit plus.", 2], ["Votre objectif ?", "Rentrer à la maison.", 1],
        ["Antécédents familiaux ?", "Cancers chez le père et un frère : peu utile pour la prise en charge.", 3]],
      bil: [["Constat d'attitude", "Au fauteuil, installée droite, tribune, pas de bas de contention ni d'O2, souriante, collaborante.", true], ["Psycho-cognitif", "MMSE 25/30 ; Hamilton sans score ; pas d'anxiété ; motivée.", true],
        ["Douleur", "Hanche D 8/10 et genou 7/10, brûlure, permanente, diminuée par les médicaments, pas de réveil nocturne.", true], ["Cutané-trophique", "Irritation de la face interne de la cuisse G ; pas d'œdème, de TVP, d'hématome ni d'escarre.", true],
        ["Respiratoire", "Pas de tirage ni de toux ; dyspnée +++ à la marche et à l'effort.", true], ["Articulaire", "Épaule G : flexion 30°, ABD 40° ; épaule D RAS ; extension complète des genoux ; flexion de hanche déficitaire.", true],
        ["Musculaire", "TU 4+/5 en général ; 3/5 à l'épaule D et aux hanches.", true], ["Fonctionnel", "Équilibre assis et debout bons, verrouillage des genoux bon ; marche avec tribune, pas symétriques, légère flexion du tronc corrigée sur consigne.", true],
        ["Bilan sensitif", "Non réalisé dans le cas (manque signalé).", false]],
      obj: [["Revalidation à la marche (objectif kiné du cas)", true], ["Renforcement des MI (objectif kiné du cas)", true], ["Prévention des chutes (objectif kiné du cas)", true], ["Retour à domicile (objectif de la patiente)", true], ["Objectif d'abandonner la tribune dès la première séance", false]],
      ttt: [["Marche avec tribune, correction de la flexion du tronc", true], ["Renforcement progressif des MI sans résistance sur les muscles du foyer au début", true], ["Travail de prévention des chutes", true], ["Éducation à l'hydratation et à l'alimentation", true], ["Testing et renforcement maximal des adducteurs dès le début", false]],
      corr: `<p>Le cas de Wallace donne seulement des objectifs kiné généraux (revalidation à la marche, renforcement des MI, prévention des chutes) ; il n'a ni traitement rédigé, ni bilan sensitif, ni Tinetti, Berg ou TUG. Les techniques proposées ici sont des pistes, pas un corrigé.</p>${W("Incohérences du cas : BMI 28 avec « obésité morbide » (28 = surpoids) ; douleur « diminuée par médicaments » alors qu'aucun antalgique n'est listé (Asaflow = antiagrégant, Spasmomen et quinine = crampes) ; épaule D « RAS » à l'articulaire mais 3/5 au musculaire, alors que le déficit articulaire est à l'épaule G opérée ; « kiné pour les PTG » au pluriel pour une seule PTG D ; dyspnée +++ sans antécédent respiratoire autre que l'apnée du sommeil ; MMSE 25/30 étiqueté « démence » (< 24 selon les sources).")}` })
  );

  // =====================================================================================
  // FICHE 6 : FRACTURES DU MS ET DE LA CHEVILLE DU SUJET ÂGÉ
  // =====================================================================================
  const frms = {
    id: "go_frms", cell: "geria", titre: "Fractures du poignet, de l'humérus proximal et de la cheville chez la personne âgée", court: "Fractures MS / cheville",
    statut: "Synthèse du cours du Pr Rousseau et CR géria 2024-25 (clou centromédullaire d'épaule, fracture bimalléolaire 95 ans, cheville opérée 70 ans).",
    resume: [
      "Humérus proximal : 80 % non déplacées (traitement orthopédique, coude au corps) ; classification de <b>Neer</b> (fragment déplacé si > 1 cm ou > 45°).",
      "Très âgé : bandage de Dessault ; 4 fragments : arthroplastie ; ostéosynthèse par broches de Hackethal ou clou (Telegraph).",
      "Complications : raideur (la plus fréquente), atteinte du nerf axillaire, pas de massage de l'hématome.",
      "Poignet : <b>Pouteau-Colles</b> (déplacement postérieur, « dos de fourchette », plâtre 6 semaines) et <b>Goyrand</b> (déplacement antérieur).",
      "Cheville : fracture bimalléolaire ; décharge 6 semaines après ostéosynthèse puis appui partiel progressif ; anticoagulant (Clexane) pendant la décharge."
    ],
    pro: [
      { id: "hum", titre: "1. Fractures de l'humérus proximal", src: ["go_rouss", "go_2502_20"], html: `
${UL(["Fréquentes chez la femme âgée ostéoporotique, chute sur le moignon de l'épaule ou la main.",
"<b>Neer</b> : 4 fragments possibles (tête, trochiter, trochin, diaphyse) ; un fragment est déplacé s'il est écarté de plus de 1 cm ou angulé de plus de 45°. <b>80 %</b> sont non déplacées.",
"Non déplacées : immobilisation coude au corps 3 semaines environ puis mobilisation précoce ; chez le très âgé, bandage de <b>Dessault</b>.",
"Déplacées : broches de <b>Hackethal</b>, clou centromédullaire (Telegraph), plaque ; 4 fragments chez le sujet âgé : <b>arthroplastie</b> (céphalique ou inversée).",
"Complications : <b>raideur</b>, atteinte du <b>nerf axillaire</b>, nécrose de la tête, cal vicieux, algoneurodystrophie.",
"Pas de massage de l'hématome (ecchymose de Hennequin) ; pendulaires précoces selon la consigne."])}
<p>Cas du 20/02/2025 : homme de 66 ans, clou centromédullaire d'épaule G.</p>
${W("Dans le CR du 20/02/2025, le côté de l'épaule change entre les pages et une extension d'épaule à 90° est notée (l'extension normale est d'environ 50-60°) : vérifie toujours la cohérence.")}` },
      { id: "poignet", titre: "2. Fractures du poignet", src: ["go_rouss"], html: `
${T([["Pouteau-Colles", "Fracture de l'extrémité inférieure du radius à déplacement <b>postérieur</b> ; déformation en « dos de fourchette ».", "Réduction, plâtre 6 semaines ou broches / plaque."],
["Goyrand-Smith", "Déplacement <b>antérieur</b>.", "Ostéosynthèse par plaque antérieure le plus souvent."]], ["Type", "Description", "Traitement"])}
<p>Rééducation : mobiliser précocement les doigts, le coude et l'épaule pendant l'immobilisation ; après ablation : œdème, raideur du poignet (flexion-extension, prono-supination), force de préhension ; surveiller l'algodystrophie (syndrome épaule-main) et le nerf médian.</p>` },
      { id: "chev", titre: "3. Fractures de la cheville du sujet âgé", src: ["go_2503_27", "go_2412_12"], html: `
${UL(["Fracture bimalléolaire : réduction et ostéosynthèse ; décharge environ 6 semaines puis appui partiel progressif.",
"Anticoagulant (Clexane) pendant la décharge ; vérifier la consigne d'arrêt avec le médecin.",
"Œdème, cicatrice, mobilité de la cheville (FD +++), triceps sural, équilibre, marche.",
"Cas 95 ans (2025) : Tinetti 15, 6MWT 400 m, lever de chaise 3.",
"Cas 70 ans (2024) : cheville G opérée pour arthrose, 6 semaines sans appui puis appui partiel."])}
${W("Le CR du 12/12/2024 parle d'« arrêter la Clexane » à la reprise d'appui sans préciser qui le décide : l'arrêt d'un anticoagulant relève du médecin.")}` }
    ],
    qcm: [], patients: [], cas: []
  };
  FICHES.push(frms);
  frms.qcm.push(
    q("m01", "hum", "Proportion des fractures de l'humérus proximal non déplacées :", ["80 %"], ["10 %", "40 %", "99 %"], "go_rouss"),
    q("m02", "hum", "Selon Neer, un fragment est déplacé s'il est (plusieurs réponses) :", ["Écarté de plus de 1 cm", "Angulé de plus de 45°"], ["Écarté de 1 mm", "Angulé de 5°"], "go_rouss"),
    q("m03", "hum", "Chez le très âgé avec fracture non déplacée de l'humérus proximal :", ["Bandage de Dessault"], ["PTEI systématique", "Plâtre thoraco-brachial 3 mois", "Traction"], "go_rouss"),
    q("m04", "hum", "Fracture à 4 fragments chez le sujet âgé :", ["Arthroplastie"], ["Abstention", "Broches seules", "Plâtre de Colles"], "go_rouss"),
    q("m05", "hum", "Complication la plus fréquente :", ["La raideur"], ["La luxation de hanche", "La rupture du tendon d'Achille", "La TVP du MS systématique"], "go_rouss"),
    q("m06", "hum", "Nerf à tester après fracture de l'humérus proximal :", ["Nerf axillaire"], ["Nerf sciatique", "Nerf obturateur", "Nerf facial"], "go_rouss"),
    q("m07", "hum", "Que ne faut-il pas faire sur l'hématome de l'humérus ?", ["Le masser"], ["Le surveiller", "Surélever le MS", "Mobiliser la main"], "go_rouss"),
    q("m08", "hum", "Les broches de Hackethal sont :", ["Un enclouage fasciculé de l'humérus"], ["Une plaque de poignet", "Une prothèse", "Une attelle"], "go_rouss"),
    q("m09", "poignet", "Fracture de Pouteau-Colles :", ["Déplacement postérieur, dos de fourchette"], ["Déplacement antérieur", "Fracture du scaphoïde", "Fracture de l'olécrâne"], "go_rouss"),
    q("m10", "poignet", "Fracture de Goyrand :", ["Déplacement antérieur"], ["Déplacement postérieur", "Fracture de la tête radiale", "Fracture de la clavicule"], "go_rouss"),
    q("m11", "poignet", "Durée habituelle du plâtre d'une Pouteau-Colles :", ["6 semaines"], ["5 jours", "6 mois", "1 an"], "go_rouss"),
    q("m12", "poignet", "Pendant l'immobilisation du poignet, on mobilise (plusieurs réponses) :", ["Les doigts", "Le coude", "L'épaule"], ["Le poignet en force", "Le foyer de fracture"], "go_rouss"),
    q("m13", "chev", "Durée de décharge après ostéosynthèse de cheville dans le CR 12/12/2024 :", ["6 semaines"], ["3 jours", "6 mois", "Aucune"], "go_2412_12"),
    q("m14", "chev", "Pourquoi une HBPM (Clexane) pendant la décharge ?", ["Prévention de la TVP"], ["Antalgie", "Consolidation", "Anti-inflammatoire"], "go_2412_12"),
    q("m15", "chev", "Après ablation du plâtre de cheville, amplitude prioritaire :", ["La flexion dorsale"], ["L'éversion forcée", "La flexion plantaire maximale", "L'abduction de hanche"], "go_2412_12"),
    q("m16", "chev", "Patient de 95 ans, Tinetti 15/28 : risque de chute ?", ["Élevé"], ["Nul", "Faible", "Non évaluable"], "go_2503_27")
  );
  frms.patients.push(
    { id: "go_p_clou", nom: "Homme 66 ans · clou centromédullaire d'épaule G (cas du 20/02/2025)", origine: "cours", src: "go_2502_20", desc: "Fracture de l'humérus proximal G ostéosynthésée par clou. Écharpe, œdème de la main et douleur du dessin (donnée reconstituée, absente des notes).", attrs: { echarpe: "G", cicatrices: [{ zone: "epauleG", recent: true }], oedeme: ["mainG"], douleurs: [{ zone: "epauleG", type: "mecanique" }] } },
    { id: "go_p_bimal", nom: "Patiente 95 ans · fracture bimalléolaire", origine: "cours", src: "go_2503_27", desc: "Tinetti 15, 6MWT 400 m, lever de chaise 3. Déambulateur, côté D et douleur du dessin (donnée reconstituée, absente des notes).", attrs: { aide: "deamb", oedeme: ["chevilleD", "piedD"], cicatrices: [{ zone: "chevilleD", recent: true }], douleurs: [{ zone: "chevilleD", type: "mecanique" }] } },
    { id: "go_p_chevg", nom: "Patient 70 ans · cheville G opérée (arthrose), 6 semaines post-op", origine: "cours", src: "go_2412_12", desc: "Clexane, 6 semaines sans appui, passage à l'appui partiel. Béquilles et douleur du dessin (donnée reconstituée, absente des notes).", attrs: { aide: "beq", oedeme: ["chevilleG"], cicatrices: [{ zone: "chevilleG", recent: true }], douleurs: [{ zone: "chevilleG", type: "mecanique" }] } },
    { id: "go_p_colles", nom: "Mme T., 79 ans · Pouteau-Colles D, ablation du plâtre (cas inventé)", origine: "invente", src: "go_rouss", desc: "Poignet raide et gonflé, peur de retomber.", attrs: { oedeme: ["poignetD", "mainD"], anxiete: true, douleurs: [{ zone: "poignetD", type: "mecanique", eva: 4 }] } }
  );
  frms.cas.push(
    CAS({ id: "go_c_clou", src: ["go_2502_20"], patient: "go_p_clou", titre: "Clou centromédullaire d'épaule G, homme de 66 ans (cas du 20/02/2025)",
      fiche: "Homme de 66 ans, fracture de l'humérus proximal G traitée par clou centromédullaire.",
      anam: [["Circonstances ?", "Chute (donnée reconstituée, absente des notes).", 1], ["Consignes du chirurgien ?", "Non précisé dans les notes (demander les amplitudes autorisées).", 1], ["Côté dominant ?", "Non précisé dans les notes.", 1], ["Activités ?", "Non précisé dans les notes.", 2]],
      bil: [["Constat", "Écharpe (donnée reconstituée, absente des notes).", true], ["Cutané", "Hématome, cicatrice, œdème de la main.", true], ["Sensitif", "Nerf axillaire.", true], ["Articulaire", "Passif et actif.", true], ["Testing contre résistance de l'épaule", "Trop tôt.", false]],
      obj: [["Prévenir la raideur", true], ["Œdème de la main", true], ["Récupérer les amplitudes", true], ["Renfo maximal à 2 semaines", false]],
      ttt: [["Pendulaires, passif", true], ["Mobilisation de la main et du coude", true], ["Massage de l'hématome", false]],
      corr: `<p>Cas d'entraînement sans correction détaillée.</p>` }),
    CAS({ id: "go_c_bimal", src: ["go_2503_27"], patient: "go_p_bimal", titre: "Fracture bimalléolaire, femme de 95 ans (MSP 2025)",
      fiche: "Femme de 95 ans, fracture bimalléolaire.",
      anam: [["Circonstances de la chute ?", "Non précisé dans les notes.", 1], ["Autonomie avant ?", "Non précisé dans les notes.", 1], ["Aides ?", "Non précisé dans les notes.", 1], ["Logement ?", "Non précisé dans les notes.", 1]],
      bil: [["Cutané-trophique", "Œdème, cicatrice.", true], ["Articulaire", "Cheville.", true], ["Fonctionnel", "Tinetti 15, 6MWT 400 m, lever de chaise 3.", true], ["Saut unipodal", "Non adapté.", false]],
      obj: [["Équilibre et prévention des chutes", true], ["Force des MI (lever de chaise 3)", true], ["Flexion dorsale de cheville", true], ["Course à pied", false]],
      ttt: [["Lever de chaise progressif", true], ["Équilibre avec appui", true], ["Mobilisation de la cheville", true], ["Pliométrie", false]],
      corr: `<p>À 95 ans, un 6MWT à 400 m contraste avec un Tinetti de 15 et un lever de chaise à 3 : la force des MI et l'équilibre sont les priorités.</p>` }),
    CAS({ id: "go_c_chevg", src: ["go_2412_12"], patient: "go_p_chevg", titre: "Cheville G opérée, 70 ans, 6 semaines post-op (MSP 2024)",
      fiche: "Patient de 70 ans, cheville G opérée pour arthrose, 6 semaines sans appui, passage à l'appui partiel. Clexane.",
      anam: [["Consignes du chirurgien ?", "Appui partiel autorisé à 6 semaines.", 1], ["Anticoagulant ?", "Clexane.", 1], ["Logement ?", "Non précisé dans les notes.", 1], ["Aide ?", "Béquilles (donnée reconstituée, absente des notes).", 1]],
      bil: [["Cutané-trophique", "Œdème, TVP.", true], ["Articulaire", "FD, FP.", true], ["Musculaire", "Triceps sural, releveurs.", true], ["Fonctionnel", "Marche avec appui partiel.", true], ["Appui unipodal complet", "Appui partiel seulement.", false]],
      obj: [["Mise en charge progressive", true], ["Flexion dorsale", true], ["Marche", true], ["Course à 6 semaines", false]],
      ttt: [["Balance pour doser l'appui", true], ["Mobilisation", true], ["Drainage", true], ["Sauts", false]],
      corr: `<p>CR 12/12/2024.</p>` }),
    CAS({ id: "go_c_colles", origine: "invente", src: ["go_rouss"], patient: "go_p_colles", titre: "Cas d'entraînement : Pouteau-Colles D après ablation du plâtre",
      fiche: "Mme T., 79 ans, fracture de Pouteau-Colles D après chute, plâtre 6 semaines retiré hier. Vit seule.",
      anam: [["Circonstances de la chute ?", "A glissé sur le trottoir.", 1], ["Côté dominant ?", "Droitière.", 1], ["Aides à domicile ?", "Aucune.", 1], ["Peur de tomber ?", "Oui.", 1]],
      bil: [["Cutané-trophique", "Œdème du poignet et de la main, signes de SDRC ?", true], ["Sensitif", "Nerf médian.", true], ["Articulaire", "Flexion, extension, prono-supination.", true], ["Musculaire", "Préhension (handgrip).", true], ["Fonctionnel", "AVJ, équilibre (chute).", true]],
      obj: [["Œdème et raideur du poignet", true], ["Force de préhension", true], ["AVJ", true], ["Prévention des chutes", true], ["Forcer en douleur", false]],
      ttt: [["Drainage, bains écossais si œdème", true], ["Mobilisations", true], ["Préhension progressive", true], ["Massage profond du foyer", false]],
      corr: `<p>Cas construit avec le cours du Pr Rousseau. Une fracture du poignet après chute est une fracture « sentinelle » de l'ostéoporose : penser à la prévention des chutes (complément hors cours).</p>` })
  );

  // =====================================================================================
  // FICHE 7 : ARTHROSE EN GÉNÉRAL
  // =====================================================================================
  const art = {
    id: "go_arthrose", cell: "geria", titre: "Arthrose : généralités, bilans et rééducation", court: "Arthrose (général)",
    statut: "Cours ARTHROSE (géria) et synthèses OTR. Cas inventé (gonarthrose non opérée).",
    resume: [
      "Arthrose : maladie de toute l'articulation (cartilage, os sous-chondral, synoviale, capsule, muscles), pas une simple usure.",
      "Primitive (âge, génétique) ou secondaire (traumatisme, désaxation, surcharge, maladie métabolique).",
      "Diagnostic : douleur mécanique, dérouillage matinal court (< 30 min), raideur, craquements ; poussées congestives (épanchement, douleur nocturne).",
      "Radio : pincement, ostéophytes, condensation sous-chondrale, géodes ; classification de <b>Kellgren-Lawrence</b> (0 à 4).",
      "Traitements : antalgiques, AINS (poussées), AASAL, infiltrations de corticoïdes, viscosupplémentation, PRP, puis chirurgie.",
      "Rééducation : éducation, activité physique régulière (30-60 min, 3 fois par semaine), perte de poids, renforcement, postures d'extension (2 min max), aides techniques."
    ],
    pro: [
      { id: "def", titre: "1. Définition, formes et diagnostic", src: ["go_arth"], html: `
<p>L'arthrose est une atteinte de l'articulation entière : dégradation du cartilage, remodelage de l'os sous-chondral (condensation, géodes, ostéophytes), inflammation synoviale à bas bruit, rétraction capsulaire et déficit musculaire.</p>
${T([["Primitive", "Âge, génétique, sexe féminin."], ["Secondaire", "Traumatisme, désaxation, dysplasie, surcharge, maladie métabolique ou inflammatoire."]], ["Forme", "Causes"])}
<p><b>Diagnostic</b> : douleur mécanique (à l'effort, calmée par le repos), dérouillage matinal <b>< 30 min</b> (plus long dans les rhumatismes inflammatoires), raideur, craquements, déformation. <b>Poussée congestive</b> : douleur plus inflammatoire, nocturne, épanchement, chaleur.</p>
<p><b>Kellgren-Lawrence</b> : 0 normal ; 1 ostéophyte douteux ; 2 ostéophyte net sans pincement franc ; 3 pincement modéré ; 4 pincement sévère avec condensation.</p>` },
      { id: "ttt", titre: "2. Traitements médicaux et chirurgicaux", src: ["go_arth"], html: `
${UL(["Antalgiques (paracétamol), AINS sur les poussées et en cures courtes (attention au sujet âgé : rein, estomac, cœur).",
"<b>AASAL</b> (anti-arthrosiques symptomatiques d'action lente : chondroïtine, glucosamine...).",
"Infiltrations de corticoïdes (poussée congestive), <b>viscosupplémentation</b> (acide hyaluronique), <b>PRP</b> (plasma riche en plaquettes).",
"Chirurgie : conservatrice chez le jeune (ostéotomie), prothèse chez le sujet âgé."])}
${W("Un des CR présente le Dafalgan (paracétamol) comme un anti-inflammatoire : c'est un antalgique sans effet anti-inflammatoire.")}` },
      { id: "reeduc", titre: "3. Bilans et rééducation", src: ["go_arth", "go_gona"], html: `
<p><b>Bilans</b> : douleur (type, horaire, EVA), cutané-trophique (épanchement, chaleur), articulaire (flessum, amplitudes), musculaire (quadriceps, moyen fessier), fonctionnel (périmètre de marche, escaliers, indice de Lequesne, WOMAC), équilibre.</p>
<p><b>Éducation</b> : comprendre la maladie, alterner activité et repos, perte de poids, chaussures amortissantes, canne du côté sain si besoin, éviter le port de charges lourdes et les impacts répétés.</p>
<p><b>Activité physique</b> : 30 à 60 min, 3 fois par semaine (marche, vélo, natation, aquagym) ; éviter les sports à impact et pivots.</p>
<p><b>Rééducation de l'arthrose fémoro-tibiale</b> : lutte contre le flessum (posture d'extension <b>2 min maximum</b>), renforcement du quadriceps (isométrique, chaîne fermée sans douleur), ischios et triceps sural (extensibilité), proprioception, réentraînement à l'effort. En poussée congestive : repos relatif, cryothérapie, pas de mobilisation forcée.</p>` }
    ],
    qcm: [], patients: [], cas: []
  };
  FICHES.push(art);
  art.qcm.push(
    q("a01", "def", "Durée du dérouillage matinal typique de l'arthrose :", ["Moins de 30 min"], ["Plus de 1 h", "Toute la journée", "Aucun dérouillage"], "go_arth"),
    q("a02", "def", "Signes radiologiques de l'arthrose (plusieurs réponses) :", ["Pincement de l'interligne", "Ostéophytes", "Condensation sous-chondrale"], ["Ostéopénie mouchetée", "Érosions marginales en encoche"], "go_arth"),
    q("a03", "def", "La classification radiologique de l'arthrose citée dans le cours :", ["Kellgren-Lawrence"], ["Neer", "Garden", "Gustilo"], "go_arth"),
    q("a04", "def", "Stade 4 de Kellgren-Lawrence :", ["Pincement sévère avec condensation"], ["Radio normale", "Ostéophyte douteux", "Ostéophyte sans pincement"], "go_arth"),
    q("a05", "def", "Une poussée congestive se manifeste par (plusieurs réponses) :", ["Épanchement", "Douleur nocturne"], ["Disparition de la douleur", "Hypothermie locale"], "go_arth"),
    q("a06", "def", "L'arthrose est :", ["Une maladie de toute l'articulation"], ["Une simple usure du cartilage", "Une maladie infectieuse", "Une maladie auto-immune systémique"], "go_arth"),
    q("a07", "ttt", "Le paracétamol (Dafalgan) est :", ["Un antalgique"], ["Un anti-inflammatoire", "Un anticoagulant", "Un corticoïde"], "go_arth"),
    q("a08", "ttt", "AASAL signifie :", ["Anti-arthrosiques symptomatiques d'action lente"], ["Anti-agrégants à action lente", "Anti-inflammatoires stéroïdiens", "Antalgiques de palier 3"], "go_arth"),
    q("a09", "ttt", "La viscosupplémentation consiste à injecter :", ["De l'acide hyaluronique"], ["Des corticoïdes", "Du plasma", "Du ciment"], "go_arth"),
    q("a10", "ttt", "PRP signifie :", ["Plasma riche en plaquettes"], ["Prothèse à rotation postérieure", "Pression de reprise progressive", "Programme de rééducation précoce"], "go_arth"),
    q("a11", "ttt", "Précautions des AINS chez le sujet âgé (plusieurs réponses) :", ["Fonction rénale", "Risque digestif"], ["Aucune", "Risque de luxation"], "go_arth"),
    q("a12", "reeduc", "Activité physique conseillée dans l'arthrose :", ["30 à 60 min, 3 fois par semaine"], ["5 min par mois", "Repos strict", "Course quotidienne de 20 km"], "go_arth"),
    q("a13", "reeduc", "Durée maximale d'une posture d'extension du genou arthrosique :", ["2 min"], ["30 min", "2 h", "Toute la nuit"], "go_arth"),
    q("a14", "reeduc", "Sports conseillés (plusieurs réponses) :", ["Vélo", "Natation", "Marche"], ["Sports à impacts répétés", "Sports de pivot-contact"], "go_arth"),
    q("a15", "reeduc", "En poussée congestive, on privilégie :", ["Repos relatif et cryothérapie"], ["Mobilisation forcée", "Course", "Chaleur intense"], "go_arth"),
    q("a16", "reeduc", "Côté de la canne pour une gonarthrose D :", ["Main gauche (côté sain)"], ["Main droite", "Aucune importance", "Les deux mains obligatoirement"], "go_arth"),
    q("a17", "reeduc", "Indice fonctionnel spécifique de l'arthrose de hanche et de genou :", ["Indice de Lequesne"], ["Score de Glasgow", "Échelle de Borg", "Indice de Tiffeneau"], "go_arth")
  );
  art.patients.push(
    { id: "go_p_gon", nom: "Mme H., 72 ans · gonarthrose fémoro-tibiale interne D non opérée (cas inventé)", origine: "invente", src: "go_arth", desc: "Genu varum, BMI 31, poussée congestive, canne.", attrs: { aide: "canne", aideCote: "G", oedeme: ["genouD"], douleurs: [{ zone: "genouD", type: "mecanique", eva: 6 }] } }
  );
  art.cas.push(
    CAS({ id: "go_c_gon", origine: "invente", src: ["go_arth", "go_gona"], patient: "go_p_gon", titre: "Cas d'entraînement : gonarthrose D non opérée en poussée",
      fiche: "Mme H., 72 ans, 1,58 m, 77 kg (BMI 31), gonarthrose fémoro-tibiale interne D sur genu varum, Kellgren-Lawrence 3. Poussée congestive depuis 1 semaine. Paracétamol.",
      anam: [["Type de douleur et horaire ?", "Mécanique, mais nocturne depuis 1 semaine (poussée).", 1], ["Dérouillage matinal ?", "15 min habituellement, 40 min depuis la poussée.", 1], ["Périmètre de marche ?", "500 m avec une canne.", 1], ["Activités ?", "Aime marcher avec ses amies.", 1], ["Poids ?", "Prise de 8 kg en 5 ans.", 2], ["Signe astrologique ?", "Sans intérêt.", 3]],
      bil: [["Constat", "Genu varum, canne à G.", true], ["Douleur", "6/10.", true], ["Cutané-trophique", "Épanchement, chaleur.", true], ["Articulaire", "Flessum 5°, flexion 110°.", true], ["Musculaire", "Quadriceps D 4/5.", true], ["Fonctionnel", "Lequesne, TUG, escaliers.", true], ["Mobilisation forcée en flexion", "Contre-indiquée en poussée.", false]],
      obj: [["CT : douleur et épanchement (poussée)", true], ["MT : flessum, quadriceps, perte de poids", true], ["LT : activité physique régulière (30-60 min, 3 fois par semaine)", true], ["Éducation à la maladie", true], ["Programme de course à pied", false]],
      ttt: [["Cryothérapie, repos relatif", true], ["Isométriques du quadriceps", true], ["Postures d'extension 2 min", true], ["Vélo et aquagym après la poussée", true], ["Mobilisation forcée", false]],
      corr: `<p>Cas construit avec le cours ARTHROSE : en poussée, on calme ; à distance, on renforce et on éduque (poids, activité).</p>` })
  );

  // =====================================================================================
  // REMARQUES
  // =====================================================================================
  const GO_REM = [
    { g: "Contradictions entre supports", t: "PTH : durée des précautions de luxation", s: "go_pthc", txt: "Selon les supports, les précautions de luxation durent 6 semaines (cicatrisation des tissus mous) ou 3 mois (sutures capsulaires et pelvi-trochantériennes). Cite les deux délais et la raison de chacun." },
    { g: "Contradictions entre supports", t: "PTH : voie d'abord la plus utilisée", s: "go_coxmsp", txt: "Une synthèse donne la voie de Hardinge comme la plus utilisée, une autre la voie postérieure de Moore. Cela dépend du pays et du chirurgien." },
    { g: "Contradictions entre supports", t: "Cas PTG 2026 : date de l'intervention", s: "go_cr1211", txt: "Le CR du 12/11 et l'oral Teams ne donnent pas la même date de PTG (19/08 contre 19/10). Avec « PTG à 2 mois », le 19/08 est cohérent." },
    { g: "Contradictions entre supports", t: "Patiente PTG à J6 : âge", s: "go_rs_crom", txt: "69 ans dans le rapport de stage, 72 ans dans les notes de Lise pour la même patiente." },
    { g: "Contradictions entre supports", t: "Dame 79 ans, reprise de PTH : stade de BPCO", s: "go_rs_pth", txt: "BPCO stade 1 dans le CR du 20/02/2025, stade 2 dans le rapport ; douleurs et dyspnée également différentes." },
    { g: "Contradictions entre supports", t: "Prothèse d'épaule : rotation protégée et délai", s: "go_fiche6", txt: "La fiche 6 parle de protéger la RI, le cours OMARTHROSE la RE ; délais de 6 semaines contre 3 mois." },
    { g: "Contradictions entre supports", t: "PTG contrainte : délai de 90°", s: "go_gona", txt: "Au moins 90° à J10 dans un support, à J30 dans un autre." },
    { g: "Contradictions entre supports", t: "Conduite après PTG", s: "go_gona", txt: "6 à 8 semaines dans les synthèses OTR, 2e-3e mois dans le cours GONARTHROSE." },
    { g: "Contradictions entre supports", t: "Seuils de TUG et de Tinetti", s: "go_rs_char", txt: "Selon les rapports, le seuil de TUG varie (10, 13,5, 14, 20 s) et un rapport écrit « TUG > 20 s = indépendant », ce qui est faux. Cite toujours la source de ton seuil." },
    { g: "Contradictions entre supports", t: "SDRC : échelle de Stockholm contre critères de Budapest", s: "go_or1211", txt: "Un CR cite l'échelle de Stockholm ; la référence diagnostique du SDRC est l'ensemble des critères de Budapest." },
    { g: "Contradictions entre supports", t: "PTEI 80 ans : poids et élévation", s: "go_2410_17", txt: "Poids noté 80 puis 100 kg ; élévation passive notée 90° puis 20°." },
    { g: "Erreurs repérées", t: "Nerf fémoro-cutané « qui traverse le psoas »", s: "go_cr0511", txt: "Il émerge du bord latéral du psoas et passe sous le ligament inguinal près de l'EIAS." },
    { g: "Erreurs repérées", t: "Dafalgan présenté comme anti-inflammatoire", s: "go_arth", txt: "Le paracétamol est un antalgique et antipyrétique, sans effet anti-inflammatoire." },
    { g: "Erreurs repérées", t: "ATNR décrit comme réflexe « symétrique »", s: "go_rs_pth", txt: "L'ATNR est le réflexe tonique asymétrique du cou." },
    { g: "Erreurs repérées", t: "Quadriceps coté « 0,5 »", s: "go_rs_pth", txt: "Cotation non standard ; utilise 0 à 5 (avec + / - si besoin)." },
    { g: "Erreurs repérées", t: "MMSE 24 dit « désorientée ++ »", s: "go_rs_pth", txt: "Un MMSE à 24/30 évoque un trouble léger ; « désorientée ++ » est excessif sans détail des items." },
    { g: "Erreurs repérées", t: "BMI faux dans plusieurs rapports", s: "go_rs_wag", txt: "Wagnon : environ 29 et non 30,5 ; un autre rapport donne 22,3 au lieu de 26,6. Recalcule toujours : poids / taille²." },
    { g: "Erreurs repérées", t: "Notes de Lise 22/02 : côté et flessum", s: "go_lise2202", txt: "Côté D noté par endroits pour une PTG G ; flessum présent alors que l'extension est notée complète ailleurs." },
    { g: "Erreurs repérées", t: "Cas DI R : « obésité morbide » pour un BMI de 28", s: "go_dir", txt: "BMI 28 = surpoids ; obésité ≥ 30 ; obésité morbide ≥ 40. Autres incohérences du cas : douleur « diminuée par médicaments » sans antalgique listé, épaule D RAS à l'articulaire mais 3/5 au musculaire, « PTG » au pluriel, MMSE 25/30 étiqueté « démence »." },
    { g: "Erreurs repérées", t: "Fémoro-patellaire « la plus touchée »", s: "go_gonptg", txt: "Le cours GONARTHROSE et la fiche 5 donnent la fémoro-tibiale interne comme la plus fréquente." },
    { g: "Erreurs repérées", t: "« Pivot central 90 % LCP » et PTG postéro-stabilisée", s: "go_trgon", txt: "Dans la PTG postéro-stabilisée, le LCP est sacrifié (came-plot)." },
    { g: "Erreurs repérées", t: "Arrêt de la Clexane décidé en séance", s: "go_2412_12", txt: "L'arrêt d'un anticoagulant est une décision médicale." },
    { g: "Erreurs repérées", t: "Hugo, 95 ans : amyotrophie et force 5/5", s: "go_2503_13", txt: "Amyotrophie et handgrip très bas avec plusieurs groupes à 5/5 : incohérent." },
    { g: "Erreurs repérées", t: "Charles : fatigue 8/10 mais reposé", s: "go_2503_13", txt: "Fatigue ENA 8/10 alors qu'il se dit reposé." },
    { g: "Erreurs repérées", t: "Cas du 20/02/2025 : épaule", s: "go_2502_20", txt: "Le côté de l'épaule change entre les pages et une extension d'épaule à 90° est notée (normale environ 50-60°)." },
    { g: "À vérifier avec tes profs", t: "Orthèse « GODIVILLA »", s: "go_lisepth", txt: "Nom d'attelle non retrouvé ; probablement une orthèse releveur. À faire confirmer." },
    { g: "À vérifier avec tes profs", t: "Testing manuel contre bilan fonctionnel", s: "go_lise2202", txt: "Les profs ne sont pas d'accord sur la place du testing analytique en géria (certains veulent surtout du fonctionnel)." },
    { g: "À vérifier avec tes profs", t: "Fiche « Exercices 3MPO PTH » quasi vide", s: "go_pthc", txt: "Le fichier ne contient que deux lignes : demande une liste d'exercices à 3 mois." },
    { g: "À vérifier avec tes profs", t: "PTEI : flexion maximale 150°", s: "go_rs_ptei", txt: "Le canevas donne 150° ; les résultats habituels sont souvent plus faibles." }
  ];

  const C = M.CELLS.find(c => c.id === "geria");
  for (const p of FICHES) { M.PATHOS[p.id] = p; if (C) C.pathos.push(p.id); }
  if (C) C.bientot = (C.bientot || []).filter(b => !/PTH|PTG|PTE|bassin/i.test(typeof b === "string" ? b : (b.titre || b.t || "")));
  M.REMARQUES = M.REMARQUES || [];
  M.REMARQUES.push(...(typeof GO_REM !== "undefined" ? GO_REM : []));
})();
