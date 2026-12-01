"use strict";
// MSP Sport (pack « sport-plus », cellule Sport, prof B. Papalia, 2026-27).
// Fiches sp_* : méthode d'examen et principes du sport (charge, douleur, retour au sport), MTSS (périostite), syndrome des loges chronique d'effort,
// syndrome de la bandelette ilio-tibiale, pubalgie, genou du sportif, lombalgie et douleur lombo-fessière du sportif, épaule (acromio-claviculaire),
// tendinopathies ; enrichissement des fiches sport existantes (dechirure, achille, cheville, lca, sfp) et OTR (sacro-iliaque, anam-papalia).
// Sources : CR MSP Sport 2026-27 (05_SPORT › A), CR et notes OTR des années précédentes (04_OTR › B), cours (C), synthèses (D), rapports (E).
(function () {
  const M = window.MSPDATA; if (!M) return;
  const LIB = "Bibliothèque MSP › ";
  const yt = q => "https://www.youtube.com/results?search_query=" + encodeURIComponent(q);
  const S = (k, t, f, kind) => { if (!M.SRC[k]) M.SRC[k] = { t, k: kind, f: f ? LIB + f : undefined }; };
  const SP = "05_SPORT › A_Comptes rendus MSP 2026-27 (cette annee) › ";
  const OB = "04_OTR (ortho - rachis - membres) › B_Comptes rendus MSP annees precedentes › ";
  const OL = OB + "Notes de cours MSP de Lise (annee anterieure) › ";

  // =====================================================================================
  // 1) SOURCES
  // =====================================================================================
  S("sp_0110", "CR MSP Sport 01/10/2026 : genou douloureux 4 ans après une fracture du plateau tibial et une méniscectomie (footballeur) ; présentation de la pubalgie (3 entités)", SP + "2026-10-01 - Sport - Genou post fracture plateau tibial.pdf", "CR 2026-27");
  S("sp_0810", "CR MSP Sport 08/10/2026 : cas 1 Jonas (lombalgie, protrusions, spondylolyse, ordre des tests) ; cas 2 Noé (choc sur l'épaule, acromio-claviculaire)", SP + "2026-10-08 - Sport - Lombalgie Jonas.pdf", "CR 2026-27");
  S("sp_1510", "CR MSP Sport 15/10/2026 : syndrome de la bandelette ilio-tibiale ; cas des sous-groupes (Janelle, ténosynovite du FUC ; Manon, instabilité de genou)", SP + "2026-10-15 - Sport - Syndrome bandelette ilio-tibiale.pdf", "CR 2026-27");
  S("sp_2210", "CR MSP Sport 22/10/2026 (cours 5, notes d'Elisa Harvent) : thérapie manuelle (OMT, 3M, niveaux de preuve), types de douleur ; cas Feb (ischio-jambiers) et Théo (genou opéré)", SP + "2026-10-22 - Sport - Therapie manuelle (Papalia).pdf", "CR 2026-27");
  S("sp_0511", "CR MSP Sport 05/11/2026 : déchirure musculaire (bilan, phases, charge optimale, sprint) ; cas Augustin (élongation du long adducteur)", SP + "2026-11-05 - Sport - Dechirure musculaire (CR).pdf", "CR 2026-27");
  S("sp_prepa", "Préparation « Déchirure musculaire » (05/11/2026) : étiologie, facteurs de risque, classification de Munich, bilan complet, signes de gravité, phases, retour au sport", SP + "2026-11-05 - Sport - Prepa dechirure musculaire.pdf", "CR 2026-27 (préparation d'étudiants)");
  S("sp_pres", "Présentation « Déchirure musculaire » (05/11/2026, diaporama ; tableau du consensus de Munich, Wohlfart 2013)", SP + "2026-11-05 - Sport - Presentation dechirure musculaire.pdf", "CR 2026-27 (présentation d'étudiants)");
  S("sp_1211", "CR MSP Sport 12/11/2026 : préparation de la séance, anamnèse de M. Ben Papalia (52 ans, marathon, genou gauche arthrosique, instabilité chronique de cheville), hypothèses et tests", SP + "2026-11-12 - Sport - CR.pdf", "CR 2026-27");
  S("sp_ketty", "Cas clinique Ketty (19/11/2026) : powerlifteuse, douleur lombaire droite projetée vers la fesse, tests sacro-iliaques, modification des symptômes au squat", SP + "2026-11-19 - Sport - Cas Ketty powerlifting lombo-fessier.pdf", "CR 2026-27");
  S("sp_mtssf", "Fiche pratique « Syndrome de stress tibial médial (MTSS) : du diagnostic au retour au sport » (19/11/2026)", SP + "2026-11-19 - Sport - Fiche pratique MTSS (periostite).pdf", "CR 2026-27 (fiche d'étudiants)");
  S("sp_mtssn", "Notes de cours « Périostite » en plus du diaporama (19/11/2026) : MTSS score, Hooper, bilans, repos relatif, technique de course", SP + "2026-11-19 - Sport - Notes periostite.pdf", "CR 2026-27");
  S("sp_mtssp", "Présentation orale « Le syndrome de stress tibial médial » (19/11/2026, 36 diapos avec notes et références)", SP + "2026-11-19 - Sport - Presentation MTSS (oral).pptx", "CR 2026-27 (présentation d'étudiants)");
  S("sp_logf", "Fiche pratique « Syndrome des loges chronique d'effort (SLCE) : du diagnostic au retour au sport » (novembre 2026)", SP + "2026-11 - Sport - Fiche pratique syndrome des loges.pdf", "CR 2026-27 (fiche d'étudiants)");
  S("sp_logd", "Diaporama « Le syndrome des loges chronique à l'effort en kinésithérapie du sport » (novembre 2026, 28 diapos)", SP + "2026-11 - Sport - Presentation syndrome des loges (diapo).pdf", "CR 2026-27 (présentation d'étudiants)");
  S("sp_l2311", "Notes de Lise, MSP OTR du 23/11/2023 : périostite tibiale bilatérale chez un athlète (sprint, fond)", OL + "2311 périostite tibiale bilatérale.docx", "Notes d'une étudiante (année antérieure)");
  S("sp_o1411", "MSP OTR 14/11/2024 : pathologies vasculaires (fasciite et insuffisance veineuse ; « tendinopathie patellaire » d'une traileuse de 26 ans : piste vasculaire, index cheville-bras)", OB + "Notes de cours MSP 2024-25 › 24.11.14_Pathologies vasculaires.pdf", "CR 2024-25");
  S("sp_n2111", "Mes notes 2024-25 : pratique simulée du 21/11/2024 (groupe D), douleur du mollet droit (même cas que le CR, autre version)", OB + "Mes notes 2024-25 › 24.11.21_Groupe D_Douleurs mollet droit.docx", "Notes personnelles (année antérieure)");
  const OD = "04_OTR (ortho - rachis - membres) › D_Syntheses et fiches d'etudiants › ";
  S("sp_itbd1", "Synthèse « Syndrome de la bandelette ilio-tibiale » (tableau clinique, test de Noble, pistes de traitement)", OD + "Genou › Syndrome de la Bandelette Ilio–Tibiale .pdf", "Synthèse d'étudiant");
  S("sp_itbd2", "Synthèse « Syndrome de la bandelette ilio-tibiale chez le coureur » (facteurs, examen, 5 étapes de rééducation)", OD + "Genou › Syndrome de la bandelette ilio tibiale chez le coureur.pdf", "Synthèse d'étudiant");
  S("sp_sfptp", "Synthèse « Différence SFP et tendinopathie patellaire » (tableau comparatif, diagnostics différentiels)", OD + "Genou › Différence SFP et TP.pdf", "Synthèse d'étudiant");
  S("sp_cluedo", "Document « Jade cluedo » (quiz de cas OTR : genou, essuie-glace, LCF, LLI)", "04_OTR (ortho - rachis - membres) › C_Cours de base et fiches de cours › General › Jade cluedo lolilol.docx", "Document personnel (quiz de cas)");
  S("sp_bilmusc", "Fiche transversale « 14. Bilan musculaire » (dont tests de Sorensen et de Shirado, normes)", "07_TRANSVERSAL - bilans, tests et echelles › 14. Bilan musculaire.pdf", "Fiche de cours (transversal)");
  const OC = "04_OTR (ortho - rachis - membres) › C_Cours de base et fiches de cours › ";
  S("sp_lmusc", "Cours « Lésions musculaires » (mécanismes, physiopathologie, imagerie, classification de Munich en tableau, pronostic, protocole J1-J3 / J3-J5 / après J5, critères de reprise)", OC + "Muscles-tendons-fractures › LÉSIONS MUSCULAIRES.pdf", "Cours de base (OTR)");
  S("sp_tmch", "Cours « Thérapie manuelle de la cheville » (dont le protocole PEACE & LOVE détaillé)", OC + "Cheville-pied › THERAPIE MANUELLE DE LA CHEVILLE.docx", "Cours de base (OTR)");
  S("sp_lmd", "Synthèse « Lésions musculaires » (MEC, imagerie, Munich, 3A / 3B, principes J0-J3, J3-J5, après J5)", OD + "Muscles-tendons-fractures › Lésions musculaires.pdf", "Synthèse d'étudiant");
  S("sp_lmdm", "Synthèse « Lésions musculaires MSP » (hématome intra / intermusculaire, chronologie de la cicatrisation, AINS, type 5, retour au sport)", OD + "Muscles-tendons-fractures › Lésions musculaires MSP.pdf", "Synthèse d'étudiant");
  S("sp_l1502", "Notes de Lise « 1502 » : déchirure complète des IJ (femme de 50 ans, 1 mois) et LCA opéré DIDT à 1 mois (homme de 33 ans)", OL + "1502 déchirure IJ.docx", "Notes d'une étudiante (année antérieure)");
  S("sp_rij", "Rapport de stage corrigé : déchirure complète de la jonction myotendineuse des IJ gauches (Mme S.W, 50 ans, bilan à 1 mois)", "04_OTR (ortho - rachis - membres) › E_Rapports de stage (exemples) › rapport déchirure IJ.docx", "Rapport de stage (exemple)");
  S("sp_drap", "Cours « Drapeaux rouges, jaunes, bleus, noirs » du rachis (C. De Smet, séminaires 3.6.12, 2025-26)", OC + "Rachis › Drapeaux_rachis.pdf", "Cours de base (OTR)");
  S("sp_spondc", "Cours « Spondylolyse et spondylolisthésis » (définitions, facteurs, clinique, diagnostic, traitement conservateur, rééducation, chirurgie)", OC + "Rachis › SPONDYLOLYSE & SPONDYLOLISTHÉSIS.pdf", "Cours de base (OTR)");
  S("sp_spondd", "Synthèse « La spondylolyse » (anamnèse et bilans en tableau)", OD + "Rachis › La spondylolyse.docx", "Synthèse d'étudiant");
  S("sp_spondr", "Synthèse « Résumé spondylolyse MSP » (épidémiologie, examen, imagerie, Meyerding, traitement)", OD + "Rachis › Résumé spondylolyse_MSP.pdf", "Synthèse d'étudiant");
  S("sp_tablomb", "Synthèse « Tableau des pathologies lombaires » (orientations par type de douleur, populations, dont les sportifs)", OD + "Rachis › tableau patho lombaire.pdf", "Synthèse d'étudiant");
  S("sp_testg", "Cours « Testing du genou » (dysfonctions, ménisques, gonarthrose : facteurs de risque et clinique)", OC + "Genou › Testing du genou.pdf", "Cours de base (OTR)");
  S("sp_mend", "Synthèse « Lésions méniscales MSP » (mécanismes, économie méniscale, méniscectomie, suture, rééducation)", OD + "Genou › Lésions méniscales MSP.pdf", "Synthèse d'étudiant");
  S("sp_instg", "Synthèse « Instabilité du genou » (stabilité passive et active, signes d'instabilité rotulienne)", OD + "Genou › Instabilité du genou.pdf", "Synthèse d'étudiant");
  const CA = "Cette année_cours-parfois hors sujets › ";
  S("sp_tmo", "B. Papalia, « La thérapie manuelle orthopédique (TMO) », 2e partie, Bloc 3, techniques spéciales M2 3.18.2, 2022-23 (d'après Demoulin et al., Revue médicale de Liège 2017)", CA + "TMO DEMOULIN BLOC 3 (1).pdf", "Cours du professeur (Papalia)");
  S("sp_douleur", "Synthèse « La douleur » (définition IASP, aiguë / chronique, types de douleur, centralisation McKenzie, douleur pendant l'exercice)", OD + "General › Synthèse la douleur.pdf", "Synthèse d'étudiant");
  S("sp_fond", "« Les fondamentaux de MSP » (matières à connaître par cellule, professeurs, rapport de stage, évaluation)", "01_EXAMEN - fonctionnement, grilles, planning › LES FONDAMENTAUX DE MSP.docx", "Document d'examen");
  const EX = "01_EXAMEN - fonctionnement, grilles, planning › ";
  S("sp_evotr", "Fiche d'évaluation MSP - OTR (45 min : anamnèse /20, bilans /30, objectifs /15, traitement /35 ; répartition de la note finale)", EX + "Fiche évaluation MSP.-OTR.pdf", "Document d'examen");
  S("sp_evcas", "Fiche d'évaluation d'un cas MSP (40 min : anamnèse /10, bilan + pratique /30, objectifs /20, traitement + pratique /30, critères d'évaluation /10, esprit critique)", EX + "Fiche évaluation cas MSP.docx", "Document d'examen");
  S("sp_carte", "Carte MSP (synthèse de ton dossier : fonctionnement par cellule, cas annoncés en sport)", EX + "Carte_MSP.md", "Synthèse de ton dossier");
  S("sp_plan", "Planning de révision et « cas possibles en MSP » par cellule", EX + "PLANNING RÉVISION.pdf", "Document d'examen");

  // FX-DEBUT : chemins EXACTS des fichiers de la bibliothèque (noms réels sur disque, accents compris) pour l'onglet « En détail »
  const FX = {
doherty: "Cette année_cours-parfois hors sujets › Treatment and prevention of acute and recurrent ankle sprain DOERTHY 2016 copie.pdf",
    forest: "Cette année_cours-parfois hors sujets › Quels tests en pratique quotidienne pour diagnostiquer les déficits fonctionnels associés à linstabilité de cheville_ Intérêt du dispositif Myolux_FORESTIER_2015.pdf",
    gen3: "Cette année_cours-parfois hors sujets › 2024-25_GENOU_Cas_Cliniques_BLOC3.pdf",
    gribble: "Cette année_cours-parfois hors sujets › Using the Star Excursion Balance Test to Assess Dynamic Postural-Control Deficits and Outcomes in Lower Extremity Injury- A Literature and Systematic Review_GRIBBLE_2012.pdf",
    hanche: "04_OTR (ortho - rachis - membres) › C_Cours de base et fiches de cours › Hanche-bassin › HANCHE.docx",
    lach: "Cette année_cours-parfois hors sujets › Le Lachman est le plus sensible et le ressaut le plus spécifique des tests diagnostiques de rupture du LCA_2005.pdf",
    lise1: "04_OTR (ortho - rachis - membres) › B_Comptes rendus MSP annees precedentes › Notes de cours MSP de Lise (annee anterieure)",
    lise2: "04_OTR (ortho - rachis - membres) › B_Comptes rendus MSP annees precedentes › Notes de cours MSP de Lise (annee anterieure) › 0612 syndrome fémoro patellaire.docx",
    liseO: "04_OTR (ortho - rachis - membres) › B_Comptes rendus MSP annees precedentes › Notes de cours MSP de Lise (annee anterieure)",
    martin: "Cette année_cours-parfois hors sujets › Ankle Stability and Movement Coordination Impairments Martin2013.pdf",
    o0711: "04_OTR (ortho - rachis - membres) › B_Comptes rendus MSP annees precedentes › Notes de cours MSP 2024-25 › 24.11.07_Déchirure musculaire et LCA ++++.pdf",
    o1010: "04_OTR (ortho - rachis - membres) › B_Comptes rendus MSP annees precedentes › Notes de cours MSP 2024-25 › 24.10.10_PS fracture de clavicule .pdf",
    o1212: "04_OTR (ortho - rachis - membres) › B_Comptes rendus MSP annees precedentes › Notes de cours MSP 2024-25 › 24.12.12_Pb Sacro-Iliaque sur maladie de Morfan + Lombalgie sur SEP.pdf",
    o1303: "04_OTR (ortho - rachis - membres) › B_Comptes rendus MSP annees precedentes › Notes de cours MSP 2024-25 › 25.03.13_ déchirure mollet.pdf",
    o1912: "04_OTR (ortho - rachis - membres) › B_Comptes rendus MSP annees precedentes › Notes de cours MSP 2024-25 › 24.12.19_Tendinopathie achiléenne.pdf",
    o2002: "04_OTR (ortho - rachis - membres) › B_Comptes rendus MSP annees precedentes › Notes de cours MSP 2024-25 › 25.02.20_Tests de retour au sport cheville et épaule.pdf",
    o2111: "04_OTR (ortho - rachis - membres) › B_Comptes rendus MSP annees precedentes › Notes de cours MSP 2024-25 › 24.11.21_Douleur mollet droit.pdf",
    o2510: "04_OTR (ortho - rachis - membres) › B_Comptes rendus MSP annees precedentes › Notes de cours MSP 2024-25 › 24.10.25_Entorse du lig syndesmotique inférieur .pdf",
    o2609: "04_OTR (ortho - rachis - membres) › B_Comptes rendus MSP annees precedentes › Notes de cours MSP 2024-25 › 24.09.26_Entorse de cheville et luxation d'epaule.pdf",
    o2702: "04_OTR (ortho - rachis - membres) › B_Comptes rendus MSP annees precedentes › Notes de cours MSP 2024-25 › 25.02.27_Déchirure myo-aponévrotique.pdf",
    recapOTR: "04_OTR (ortho - rachis - membres) › D_Syntheses et fiches d'etudiants › General › RECAPITULATIF MSP OTR.docx",
    rlg: "Cette année_cours-parfois hors sujets › Le programme de réathlétisation post-ligamentoplastie du genou - un accompagnement pour un retour opérationne_2021.pdf",
    sfp: "04_OTR (ortho - rachis - membres) › D_Syntheses et fiches d'etudiants › Genou › SFP.pdf",
    sih: "04_OTR (ortho - rachis - membres) › C_Cours de base et fiches de cours › Rachis › SACRO-ILIAQUE ET HANCHE.pdf",
    sp_0110: "05_SPORT › A_Comptes rendus MSP 2026-27 (cette annee) › 2026-10-01 - Sport - Genou post fracture plateau tibial.pdf",
    sp_0511: "05_SPORT › A_Comptes rendus MSP 2026-27 (cette annee) › 2026-11-05 - Sport - Dechirure musculaire (CR).pdf",
    sp_0810: "05_SPORT › A_Comptes rendus MSP 2026-27 (cette annee) › 2026-10-08 - Sport - Lombalgie Jonas.pdf",
    sp_1211: "05_SPORT › A_Comptes rendus MSP 2026-27 (cette annee) › 2026-11-12 - Sport - CR.pdf",
    sp_1510: "05_SPORT › A_Comptes rendus MSP 2026-27 (cette annee) › 2026-10-15 - Sport - Syndrome bandelette ilio-tibiale.pdf",
    sp_2210: "05_SPORT › A_Comptes rendus MSP 2026-27 (cette annee) › 2026-10-22 - Sport - Therapie manuelle (Papalia).pdf",
    sp_bilmusc: "07_TRANSVERSAL - bilans, tests et echelles › 14. Bilan musculaire.pdf",
    sp_carte: "01_EXAMEN - fonctionnement, grilles, planning › Carte_MSP.md",
    sp_cluedo: "04_OTR (ortho - rachis - membres) › C_Cours de base et fiches de cours › General › Jade cluedo lolilol.docx",
    sp_douleur: "04_OTR (ortho - rachis - membres) › D_Syntheses et fiches d'etudiants › General › Synthèse la douleur.pdf",
    sp_drap: "04_OTR (ortho - rachis - membres) › C_Cours de base et fiches de cours › Rachis › Drapeaux_rachis.pdf",
    sp_evcas: "01_EXAMEN - fonctionnement, grilles, planning › Fiche évaluation cas MSP.docx",
    sp_evotr: "01_EXAMEN - fonctionnement, grilles, planning › Fiche évaluation MSP.-OTR.pdf",
    sp_fond: "01_EXAMEN - fonctionnement, grilles, planning › LES FONDAMENTAUX DE MSP.docx",
    sp_instg: "04_OTR (ortho - rachis - membres) › D_Syntheses et fiches d'etudiants › Genou › Instabilité du genou.pdf",
    sp_itbd1: "04_OTR (ortho - rachis - membres) › D_Syntheses et fiches d'etudiants › Genou › Syndrome de la Bandelette Ilio–Tibiale .pdf",
    sp_itbd2: "04_OTR (ortho - rachis - membres) › D_Syntheses et fiches d'etudiants › Genou › Syndrome de la bandelette ilio tibiale chez le coureur.pdf",
    sp_ketty: "05_SPORT › A_Comptes rendus MSP 2026-27 (cette annee) › 2026-11-19 - Sport - Cas Ketty powerlifting lombo-fessier.pdf",
    sp_l1502: "04_OTR (ortho - rachis - membres) › B_Comptes rendus MSP annees precedentes › Notes de cours MSP de Lise (annee anterieure) › 1502 déchirure IJ.docx",
    sp_l2311: "04_OTR (ortho - rachis - membres) › B_Comptes rendus MSP annees precedentes › Notes de cours MSP de Lise (annee anterieure) › 2311 périostite tibiale bilatérale.docx",
    sp_lmd: "04_OTR (ortho - rachis - membres) › D_Syntheses et fiches d'etudiants › Muscles-tendons-fractures › Lésions musculaires.pdf",
    sp_lmdm: "04_OTR (ortho - rachis - membres) › D_Syntheses et fiches d'etudiants › Muscles-tendons-fractures › Lésions musculaires MSP.pdf",
    sp_lmusc: "04_OTR (ortho - rachis - membres) › C_Cours de base et fiches de cours › Muscles-tendons-fractures › LÉSIONS MUSCULAIRES.pdf",
    sp_logd: "05_SPORT › A_Comptes rendus MSP 2026-27 (cette annee) › 2026-11 - Sport - Presentation syndrome des loges (diapo).pdf",
    sp_logf: "05_SPORT › A_Comptes rendus MSP 2026-27 (cette annee) › 2026-11 - Sport - Fiche pratique syndrome des loges.pdf",
    sp_mend: "04_OTR (ortho - rachis - membres) › D_Syntheses et fiches d'etudiants › Genou › Lésions méniscales MSP.pdf",
    sp_mtssf: "05_SPORT › A_Comptes rendus MSP 2026-27 (cette annee) › 2026-11-19 - Sport - Fiche pratique MTSS (periostite).pdf",
    sp_mtssn: "05_SPORT › A_Comptes rendus MSP 2026-27 (cette annee) › 2026-11-19 - Sport - Notes periostite.pdf",
    sp_mtssp: "05_SPORT › A_Comptes rendus MSP 2026-27 (cette annee) › 2026-11-19 - Sport - Presentation MTSS (oral).pptx",
    sp_n2111: "04_OTR (ortho - rachis - membres) › B_Comptes rendus MSP annees precedentes › Mes notes 2024-25 › 24.11.21_Groupe D_Douleurs mollet droit.docx",
    sp_o1411: "04_OTR (ortho - rachis - membres) › B_Comptes rendus MSP annees precedentes › Notes de cours MSP 2024-25 › 24.11.14_Pathologies vasculaires.pdf",
    sp_plan: "01_EXAMEN - fonctionnement, grilles, planning › PLANNING RÉVISION.pdf",
    sp_prepa: "05_SPORT › A_Comptes rendus MSP 2026-27 (cette annee) › 2026-11-05 - Sport - Prepa dechirure musculaire.pdf",
    sp_pres: "05_SPORT › A_Comptes rendus MSP 2026-27 (cette annee) › 2026-11-05 - Sport - Presentation dechirure musculaire.pdf",
    sp_rij: "04_OTR (ortho - rachis - membres) › E_Rapports de stage (exemples) › rapport déchirure IJ.docx",
    sp_sfptp: "04_OTR (ortho - rachis - membres) › D_Syntheses et fiches d'etudiants › Genou › Différence SFP et TP.pdf",
    sp_spondc: "04_OTR (ortho - rachis - membres) › C_Cours de base et fiches de cours › Rachis › SPONDYLOLYSE & SPONDYLOLISTHÉSIS.pdf",
    sp_spondd: "04_OTR (ortho - rachis - membres) › D_Syntheses et fiches d'etudiants › Rachis › La spondylolyse.docx",
    sp_spondr: "04_OTR (ortho - rachis - membres) › D_Syntheses et fiches d'etudiants › Rachis › Résumé spondylolyse_MSP.pdf",
    sp_tablomb: "04_OTR (ortho - rachis - membres) › D_Syntheses et fiches d'etudiants › Rachis › tableau patho lombaire.pdf",
    sp_testg: "04_OTR (ortho - rachis - membres) › C_Cours de base et fiches de cours › Genou › Testing du genou.pdf",
    sp_tmch: "04_OTR (ortho - rachis - membres) › C_Cours de base et fiches de cours › Cheville-pied › THERAPIE MANUELLE DE LA CHEVILLE.docx",
    sp_tmo: "Cette année_cours-parfois hors sujets › TMO DEMOULIN BLOC 3 (1).pdf",
    sport1: "05_SPORT › A_Comptes rendus MSP 2026-27 (cette annee) › 2026-09-24 - Sport - Cours 1 (programme des cas).pdf",
    tourne: "Cette année_cours-parfois hors sujets › Diagnosis and treatment of tibiofibular syndesmosis lesions_TOURNE_2019.pdf"
  };
  for (const [k, p] of Object.entries(FX)) if (M.SRC[k]) M.SRC[k].f = LIB + p;
  // FX-FIN

  // =====================================================================================
  // 2) OUTILS
  // =====================================================================================
  const T = (rows, head) => `<table class="mt">${head ? `<tr>${head.map(h => `<th>${h}</th>`).join("")}</tr>` : ""}${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</table>`;
  const UL = a => `<ul>${a.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const W = t => `<p class="small warn">⚠️ ${t}</p>`;
  const q = (id, part, txt, a, d, src, expl) => ({ id, part, q: txt, a, d, src, expl });
  // Constructeur de cas : intro (lecture), anamnèse [q, r, p], bilans [b, r, ok, tests], choix [[titre, consigne, [[t, ok, why]], src]], corrigé
  const CAS = o => {
    const et = [];
    if (o.intro) et.push({ type: "lecture", titre: o.intro[0], html: o.intro[1] });
    if (o.anam) et.push({ type: "anamnese", titre: "Anamnèse", consigne: "Choisis les questions à poser, dans l'ordre (les indispensables d'abord).", items: o.anam.map(([q, r, p]) => ({ q, r, p })) });
    if (o.bil) et.push({ type: "bilans", titre: "Bilans", consigne: "Choisis les bilans à réaliser, dans l'ordre.", ordre: o.bil.filter(x => x[2]).map(x => x[0]), items: o.bil.map(([b, r, ok, tests]) => (tests ? { b, r, ok, tests: tests.map(TK) } : { b, r, ok })) });
    for (const [titre, consigne, items, src] of o.choix || []) et.push({ type: "choix", titre, consigne, src: src || o.src[0], items: items.map(([t, ok, why]) => (why ? { t, ok, why } : { t, ok })) });
    if (o.corr) et.push({ type: "lecture", titre: "Corrigé et remarques", html: o.corr });
    return { id: o.id, origine: o.origine || "cours", src: o.src, patient: o.patient, titre: o.titre, fiche: o.fiche, etapes: et };
  };
  // Tests déjà définis par le pack OTR rachis (chargé avant) : on les réutilise ; nos versions ne servent que s'il est absent.
  const ALIAS = { sp_shirado: "or_shirado", sp_sorensen: "or_sorensen", sp_lasegue: "or_lasegue", sp_slump: "or_slump", sp_ely: "or_ely", sp_maigne: "or_maigne", sp_valsalva: "or_toux", sp_psfs: "or_psfs" };
  const TK = k => (ALIAS[k] && M.TESTS[ALIAS[k]] ? ALIAS[k] : k);
  const NT = (k, o) => { if (ALIAS[k] && M.TESTS[ALIAS[k]]) return; if (!M.TESTS[k]) { const { vq, ...r } = o; M.TESTS[k] = { video: yt(vq || o.nom), ...r }; } };
  const FICHES = [];

  // =====================================================================================
  // 3) TESTS (clés nouvelles uniquement)
  // =====================================================================================
  NT("sp_palpmtss", { nom: "Palpation du bord postéro-médial du tibia (règle des 5 cm)", cat: "Sport : jambe", vq: "medial tibial stress syndrome palpation",
    but: "Distinguer un MTSS (douleur diffuse) d'une fracture de fatigue (point précis).",
    deroul: "Palper le bord postéro-médial du tibia sur toute sa longueur, surtout aux tiers moyen et distal, et mesurer la longueur de la zone qui reproduit la douleur connue ; comparer à l'autre jambe. Notes de Lise : ne pas commencer par la palpation (on recrée tout de suite la douleur).",
    faux: ["Percuter le talon vers le haut, genou tendu, et noter la douleur au tiers proximal.", "Comprimer le tibia et la fibula au tiers moyen de la jambe.", "Palper uniquement la crête tibiale antérieure sur 2 cm sous la tubérosité tibiale."],
    cot: "Longueur de la zone douloureuse (cm), localisée ou diffuse.", positif: "Douleur diffuse sur 5 cm ou plus = MTSS ; point très localisé (moins de 5 cm) = fracture de fatigue ? → médecin.",
    diag: "MTSS (syndrome de stress tibial médial) contre fracture de fatigue.", incl: "Test le plus important de l'examen. Nuance (Milgrom 2021) : une fracture peut aussi donner une zone jusqu'à 10 cm ; dans le doute, médecin.", src: ["sp_mtssf", "sp_mtssp", "sp_l2311"] });
  NT("sp_hopimpact", { nom: "Sauts unipodaux sur place (hop test d'impact)", cat: "Sport : retour au sport", vq: "single leg hop test bone stress injury",
    but: "Évaluer la tolérance du tibia à l'impact (critère pour autoriser la course).",
    deroul: "Sauter sur place sur une jambe (côté sain puis atteint) ; noter l'EVA et le nombre de sauts avant la douleur. Chez un gros sportif, on peut aller directement aux sauts unipodaux (Lise) ; observer aussi l'axe du genou.",
    faux: ["Trois sauts en avant le plus loin possible, réception tenue 3 s.", "Dix sauts latéraux chronométrés entre deux lignes à 30 cm.", "Course navette de 20 m avec départ couché."],
    cot: "Possible / impossible, EVA, nombre de sauts.", positif: "Saut possible = MTSS probable (ex. EVA 3/10) ; saut impossible = fracture de fatigue ? → arrêt des impacts et médecin.",
    diag: "Tolérance à l'impact (MTSS, fracture de fatigue).", incl: "Ce n'est PAS un test diagnostique : il mesure la tolérance à l'impact. Sauts unipodaux indolores = porte d'entrée vers la course.", src: ["sp_mtssf", "sp_mtssp", "sp_l2311"] });
  NT("sp_heelraise", { nom: "Heel raise test unipodal (montées sur pointe)", cat: "Sport : force et endurance", vq: "single leg heel raise test",
    but: "Mesurer l'endurance (et la force) du triceps sural, comparée au côté sain.",
    deroul: "Debout sur une jambe, montées sur la pointe du pied répétées au métronome (reproductible), jusqu'à la fatigue ou la douleur ; hauteur de talon symétrique ; comparer avec l'autre jambe.",
    faux: ["Allongé sur le ventre, compter les flexions plantaires contre la main du kiné en 10 s.", "Debout sur deux pieds, rester 30 s sur les talons.", "Mesurer la flexion dorsale genou au mur."],
    cot: "Nombre de répétitions, comparaison gauche / droite (ex. 14 contre 26).", positif: "Moins de répétitions que du côté sain = déficit d'endurance du mollet. Notes de Lise : « ça brûle chez tout le monde au bout de 30-40 répétitions » ; nettement moins = faiblesse.",
    diag: "Déficit d'endurance du triceps sural (MTSS, SLCE, tendinopathie, entorse).", incl: "Critère de progression (heel raise indolore avant les impacts) et de retour au sport.", src: ["sp_mtssf", "sp_mtssp", "sp_l2311", "sp_logd"] });
  NT("sp_mtssscore", { nom: "MTSS score (0 à 10)", cat: "Sport : questionnaires", vq: "MTSS score Winters",
    but: "Quantifier et suivre la douleur et les limitations d'un MTSS.",
    deroul: "Questionnaire rempli par le patient (Winters 2016) : 4 items (activités sportives, repos, marche, sport selon les notes), score total sur 10.",
    faux: ["Le kiné mesure la longueur de la zone douloureuse au mètre ruban.", "Le patient court 6 minutes et note sa dyspnée.", "Questionnaire sur la peur de reprendre le sport (ACL-RSI)."],
    cot: "Score sur 10.", positif: "Sert au suivi : on le compare d'une séance à l'autre (la diminution des symptômes autorise la progression).",
    diag: "Sévérité et évolution du MTSS.", incl: "Outil de suivi, pas de diagnostic.", src: ["sp_mtssn", "sp_mtssp", "sp_mtssf"] });
  NT("sp_navdrop", { nom: "Navicular drop test", cat: "Sport : jambe", vq: "navicular drop test",
    but: "Mesurer l'affaissement de l'arche plantaire (chute naviculaire).",
    deroul: "Le cours le cite sans détailler la mesure : on compare la hauteur du tubercule naviculaire sans charge et en charge.",
    faux: ["Extension passive de l'hallux en charge.", "Compression latérale du calcanéum.", "Montées sur pointe au métronome."],
    cot: "Affaissement (hauteur perdue).", positif: "Chute naviculaire augmentée = facteur de risque prouvé de MTSS.",
    diag: "Affaissement de l'arche (facteur de risque du MTSS).", incl: "Bilan « si besoin » et de réévaluation (avec le WBLT).", src: ["sp_mtssp", "sp_mtssf"] });
  NT("sp_tapis", { nom: "Test de course sur tapis (MTSS)", cat: "Sport : retour au sport", vq: "treadmill running test",
    but: "Chiffrer la tolérance à la course et la comparer d'une séance à l'autre.",
    deroul: "2 min à 7,5 km/h (mise en route), puis la plus longue distance possible à 10 km/h tant que l'EVA reste sous 4/10 ; on note les mètres parcourus à 10 km/h.",
    faux: ["6 minutes de marche le plus vite possible dans un couloir de 30 m.", "Course à vitesse maximale jusqu'à épuisement.", "Paliers de 1 km/h toutes les minutes jusqu'à 20 km/h."],
    cot: "Distance (m) à 10 km/h.", positif: "Distance qui augmente = progression ; distance qui diminue = surcharge, revoir la charge.",
    diag: "Tolérance à la course (MTSS).", incl: "Critère de réévaluation et de progression (avec le MTSS score, le WBLT et le navicular drop).", src: ["sp_mtssp", "sp_mtssf"] });
  NT("sp_hooper", { nom: "Questionnaire de Hooper (risque de surcharge)", cat: "Sport : questionnaires", vq: "Hooper index questionnaire",
    but: "Évaluer le risque de surcharge d'entraînement (et donc de blessure).",
    deroul: "Le sportif note 4 items, chacun sur 7 : sommeil, état psychologique (stress), courbatures, douleur.",
    faux: ["10 questions sur la douleur au genou, cotées de 0 à 100.", "Le kiné chronomètre 3 sauts sur une jambe.", "Le patient marche 6 minutes et note sa fatigue sur Borg."],
    cot: "Total sur 28.", positif: "Notes du cours : à partir de 21/28, c'est dangereux (surcharge, risque de blessure élevé).",
    diag: "Surcharge d'entraînement, mauvaise récupération.", incl: "Utile à l'anamnèse d'une pathologie de surcharge (MTSS, fracture de fatigue).", src: ["sp_mtssn"] });
  NT("sp_charlopain", { nom: "Test de Charlopain (loge antérieure de jambe)", cat: "Sport : jambe", vq: "chronic exertional compartment syndrome test",
    but: "Reproduire les symptômes d'un syndrome des loges de la loge antérieure.",
    deroul: "Le patient enchaîne 150 flexions dorsales / flexions plantaires de cheville ; on note si la douleur, la tension ou les paresthésies habituelles sont reproduites.",
    faux: ["Compression du tibia et de la fibula au tiers moyen.", "Palpation du bord postéro-médial du tibia sur 5 cm.", "Flexion dorsale passive genou tendu pendant 30 s."],
    cot: "Symptômes reproduits ou non.", positif: "Reproduction des symptômes habituels de la loge antérieure.",
    diag: "Syndrome des loges chronique d'effort (loge antérieure).", incl: "Test fonctionnel cité dans le diaporama : le principe est de REPRODUIRE le symptôme, l'examen au repos étant normal.", src: ["sp_logd"] });
  NT("sp_effortsl", { nom: "Test d'effort provocateur standardisé (SLCE)", cat: "Sport : jambe", vq: "chronic exertional compartment syndrome running test",
    but: "Reproduire et mesurer le seuil d'apparition des symptômes d'un syndrome des loges chronique d'effort.",
    deroul: "Course sur tapis à pente et vitesse contrôlées (toujours les mêmes) ; on note le temps ou la distance d'apparition, l'EVA, et on refait le bilan neurologique (sensibilité, force) avant et après l'effort.",
    faux: ["Examen complet au repos (palpation des loges, pouls, sensibilité).", "Course libre en extérieur, sans mesure.", "Mesure de la flexion dorsale genou au mur."],
    cot: "Temps ou distance avant douleur, EVA, signes neurologiques.", positif: "Symptômes au seuil habituel (tension dure, crampe, paresthésies) ; à la reprise : test réussi sans symptôme = critère de retour au sport.",
    diag: "Syndrome des loges chronique d'effort, suivi.", incl: "Indispensable : l'examen au repos est normal. Le gold standard du diagnostic reste la mesure des pressions par cathéter (médecin).", src: ["sp_logf", "sp_logd"] });
  NT("sp_pression", { nom: "Mesure de la pression intracompartimentale (cathéter)", cat: "Sport : jambe", vq: "intracompartmental pressure measurement",
    but: "Confirmer un syndrome des loges (gold standard).",
    deroul: "Réalisée par un MÉDECIN : cathéter dans la loge, critères de Pedowitz (non détaillés dans tes cours).",
    faux: ["Le kiné mesure le périmètre du mollet au mètre ruban.", "Échographie réalisée au cabinet de kiné.", "Le kiné palpe la loge et cote sa dureté de 0 à 4."],
    cot: "Pression (mmHg) selon les critères de Pedowitz.", positif: "Pressions au-delà des critères = syndrome des loges confirmé. Diaporama (syndrome AIGU) : seuil critique quand la différence PAD − PIC est inférieure ou égale à 30 mmHg.",
    diag: "Syndrome des loges (aigu ou chronique).", incl: "Examen médical ; seulement si une récidive est suspectée au retour au sport (diaporama).", src: ["sp_logf", "sp_logd"] });
  NT("sp_abpi", { nom: "Index de pression systolique cheville / bras (ABPI)", cat: "Sport : jambe", vq: "ankle brachial pressure index measurement",
    but: "Rechercher une origine vasculaire (artérielle) à une douleur de jambe à l'effort.",
    deroul: "Patient en décubitus dorsal au repos 2-3 min (au moins 3 min selon le CR du 14/11), tête légèrement relevée, coussins sous la tête, sous le bras et au-dessus des creux poplités ; ne pas parler. Pression systolique aux 2 bras et aux 2 chevilles (en supra-malléolaire), si possible en même temps ; garder la valeur la plus haute. Puis refaire après un effort poussé jusqu'à la douleur (sinon faux négatif).",
    faux: ["Prendre la tension assis, bras pendant, en discutant avec le patient.", "Mesurer seulement la fréquence cardiaque avant et après un squat.", "Comparer le périmètre des deux mollets au mètre ruban."],
    cot: "Rapport TAS cheville ÷ TAS bras.", positif: "CR 2024 : normal entre 0,9 et 1,3 ; au-dessus = artères calcifiées ; en dessous = occlusion ; entre 0,6 et 0,9 = indication chirurgicale recommandée ; sous 0,5 = urgences (seuil pour faire de la kiné : 0,5). Cas du 21/11/2024 : 1 au repos, 0,7 à l'effort → écho-doppler.",
    diag: "Atteinte artérielle (AOMI), origine vasculaire d'une douleur d'effort.", incl: "Mesure fiable surtout en 4 points (2 bras, 2 chevilles). Le CR ajoute : si la prise de tension à la cheville reproduit la douleur, penser aux loges.", src: ["o2111", "sp_o1411"] });
  NT("sp_lasegue", { nom: "Test de Lasègue sensibilisé (irritabilité du nerf sciatique)", cat: "Sport : neurodynamique", vq: "straight leg raise test sensitised",
    but: "Vérifier si une douleur du membre inférieur vient d'une irritabilité du nerf sciatique.",
    deroul: "Couché à plat, coussin sous la tête ; le kiné élève la jambe tendue en ajoutant flexion, adduction et rotation interne de hanche ; refaire avec une rétroversion du bassin puis avec une lordose lombaire. Le patient dit si la sensation est FAMILIÈRE.",
    faux: ["Assis, flexion du tronc puis extension du genou et flexion dorsale.", "Décubitus ventral, flexion du genou au maximum.", "Debout, inclinaison latérale du tronc du côté douloureux."],
    cot: "Douleur familière reproduite ou non.", positif: "Reproduit la douleur FAMILIÈRE (un simple étirement n'est pas un test positif).",
    diag: "Irritabilité du nerf sciatique (origine neurologique d'une douleur de jambe).", incl: "Cas du 21/11/2024 : négatif → pas de piste neurologique. Pas besoin de commencer par la bonne jambe (on teste l'irritabilité du nerf).", src: ["o2111"] });
  NT("sp_slump", { nom: "Slump test", cat: "Sport : neurodynamique", vq: "slump test",
    but: "Tester l'irritabilité du système nerveux (nerf sciatique) en position assise.",
    deroul: "Assis, même principe que le Lasègue (mise en tension progressive du nerf), en position neutre puis en lordose et en délordose ; demander si la douleur est familière.",
    faux: ["Couché, pression postéro-antérieure sur L5.", "Debout, saut sur une jambe.", "Décubitus latéral, abduction-extension de hanche."],
    cot: "Douleur familière ou non.", positif: "Douleur familière reproduite. Une douleur est normale chez environ 90 % des personnes : seule la douleur familière compte.",
    diag: "Irritabilité neurale.", incl: "Cas du 21/11/2024 : douleur ressentie mais non familière = négatif.", src: ["o2111"] });
  NT("sp_intrinseques", { nom: "Tests des muscles intrinsèques du pied", cat: "Sport : jambe", vq: "intrinsic foot muscle test towel curl",
    but: "Vérifier si les muscles intrinsèques du pied sont présents ET utilisés (absorption, voûte).",
    deroul: "1) Gratter un essuie avec les orteils ; 2) idem avec 5-6 kg sur l'essuie ; 3) lever l'hallux, les autres orteils au sol, puis l'inverse ; 4) écarter les orteils ; 5) têtes des métatarsiens au sol, lever tous les orteils ; 6) « resserrer » la voûte sans faire de griffes (elle se creuse). Puis les mêmes sur la pointe des pieds (plus dur, dynamique).",
    faux: ["Extension passive de l'hallux qui tend l'aponévrose.", "Compression latérale du calcanéum.", "Mesure de la flexion dorsale genou au mur."],
    cot: "Réalisé ou non, qualité, comparaison des côtés.", positif: "Échec ou mauvaise qualité, surtout en dynamique. Une voûte affaissée ne veut pas dire que les intrinsèques sont mauvais : il faut les tester.",
    diag: "Déficit d'activation des muscles intrinsèques du pied (absorption des impacts).", incl: "Cas du 21/11/2024 : « ils sont là mais ne servent à rien » ; aucune absorption au side hop. Pistes d'exercices : les mêmes, en répétition, et surtout sur la pointe des pieds.", src: ["o2111"] });
  NT("sp_noble", { nom: "Test de Noble (compression de la bandelette ilio-tibiale)", cat: "Sport : genou", vq: "Noble compression test iliotibial band",
    but: "Reproduire la douleur du syndrome de la bandelette ilio-tibiale.",
    deroul: "Patient sur le dos, hanche et genou fléchis à 90° ; le kiné comprime la bandelette à hauteur de l'interligne (au-dessus de l'épicondyle latéral) et le patient fait activement des flexions-extensions du genou. Variante « modifiée » : en décubitus latéral, hanche en extension.",
    faux: ["Décubitus latéral, abduction-extension de hanche puis on laisse descendre la cuisse.", "Debout sur une jambe, petites flexions du genou à 30°.", "Couché sur le ventre, flexion maximale du genou."],
    cot: "Douleur familière reproduite ou non, angle d'apparition.", positif: "Douleur latérale familière, typiquement vers 20-30° de flexion (angle indicatif).",
    diag: "Syndrome de la bandelette ilio-tibiale (compression).", incl: "Test de provocation cité par le CR du 15/10/2026 et les deux synthèses ; à associer au test de Renne (fonctionnel, en charge).", src: ["sp_1510", "sp_itbd1", "sp_itbd2"] });
  NT("sp_ely", { nom: "Test d'Ely (extensibilité du droit fémoral)", cat: "Sport : extensibilité", vq: "Ely test rectus femoris",
    but: "Évaluer l'extensibilité du droit fémoral (quadriceps bi-articulaire).",
    deroul: "Patient couché sur le ventre ; le kiné fléchit le genou au MAXIMUM et compare gauche et droite (distance talon-fesse ; le CR du 22/10 note « 2 doigts entre chaque »).",
    faux: ["Sur le dos, un genou ramené contre la poitrine, on regarde l'autre cuisse.", "Décubitus latéral, abduction-extension de hanche.", "Assis, extension du genou puis flexion dorsale."],
    cot: "Distance talon-fesse ou angle, comparaison des deux côtés ; décollement du bassin éventuel.", positif: "Flexion du genou moins importante que de l'autre côté = hypo-extensibilité du droit fémoral.",
    diag: "Raideur du quadriceps (droit fémoral).", incl: "Bien aller au maximum. Complète le test de Thomas (psoas) dans le bilan de la bandelette ilio-tibiale.", src: ["sp_1510", "sp_2210"] });
  NT("sp_shirado", { nom: "Test de Shirado (endurance des abdominaux)", cat: "Sport : tronc", vq: "Shirado Ito test trunk flexor endurance",
    but: "Mesurer l'endurance statique des fléchisseurs du tronc (abdominaux).",
    deroul: "Décubitus dorsal, hanches et genoux fléchis ; tenir le plus longtemps possible le tronc en flexion (omoplates décollées, cervicales fléchies) ; chronométrer.",
    faux: ["Couché sur le ventre, tronc dans le vide, tenir le tronc horizontal.", "Debout, toucher le sol mains jambes tendues.", "Planche latérale sur l'avant-bras."],
    cot: "Temps en secondes.", positif: "Fiche transversale : normes des sujets sains 85 s (femmes) et 183 s (hommes) ; lombalgiques : 41 s. Observer aussi les tremblements (mauvais contrôle moteur).",
    diag: "Déficit d'endurance des fléchisseurs du tronc.", incl: "Chez le sportif jeune (Jonas ; bandelette ilio-tibiale si le patient tangue en avant / arrière au test de Renne). Cours OTR : obsolète ou non réalisable chez le patient obèse, sédentaire, âgé ou douloureux (à justifier).", src: ["sp_bilmusc", "sp_0810", "sp_1510"] });
  NT("sp_sorensen", { nom: "Test de Sorensen (endurance des extenseurs du tronc)", cat: "Sport : tronc", vq: "Biering Sorensen test",
    but: "Mesurer l'endurance statique des muscles paravertébraux (extenseurs du tronc).",
    deroul: "Couché sur le ventre, bassin et membres inférieurs sur la table (maintenus), tronc dans le vide ; maintenir le plus longtemps possible le tronc horizontal ; chronométrer.",
    faux: ["Sur le dos, hanches et genoux fléchis, tenir le tronc enroulé.", "Assis, tenir le dos droit sans dossier 5 min.", "Debout, inclinaisons latérales répétées."],
    cot: "Temps en secondes.", positif: "Fiche transversale : normes des sujets sains de 85 à 195 s (femmes) et de 87 à 240 s (hommes).",
    diag: "Déficit d'endurance des extenseurs du tronc.", incl: "Chez le sportif jeune (Jonas, bandelette ilio-tibiale). À ne pas faire si la chaîne « ne fonctionne pas » ou chez le patient douloureux, âgé, sédentaire (risque d'augmenter les douleurs, cours OTR).", src: ["sp_bilmusc", "sp_0810", "sp_1510"] });
  NT("sp_dyna", { nom: "Dynamométrie manuelle (force isométrique comparée)", cat: "Sport : force et endurance", vq: "handheld dynamometer muscle strength testing",
    but: "Objectiver la force (et, en répétant, l'endurance) d'un groupe musculaire et la comparer au côté sain.",
    deroul: "Position standardisée et reproductible ; le patient pousse au maximum contre le dynamomètre tenu par le kiné, dans une ou plusieurs amplitudes (ex. ischio-jambiers à 45°, 90° et 120° de flexion du genou) ; côté sain d'abord ; noter la douleur. Répéter la mesure pour apprécier l'endurance.",
    faux: ["Coter la force de 0 à 5 à la main sans instrument.", "Mesurer le périmètre de la cuisse.", "Faire sauter le patient le plus loin possible."],
    cot: "Force (kg ou N), pourcentage du côté sain, douleur (EVA) pendant l'effort.", positif: "Déficit par rapport au côté sain (ex. Janelle : extension du poignet 9 kg contre 18 kg = 50 %) ; douleur à la contraction dans une amplitude donnée (cas Feb).",
    diag: "Déficit de force, contraction douloureuse (déchirure, tendinopathie), suivi.", incl: "Plus précis que le testing manuel ; l'isocinétisme est encore plus objectivable et plus recommandé (CR 05/11/2026). En phase aiguë d'une déchirure, on teste d'abord si la contraction est douloureuse, pas la force maximale (Lise).", src: ["sp_0511", "sp_2210", "sp_1510", "sp_mtssn"] });
  NT("sp_isocin", { nom: "Évaluation isocinétique", cat: "Sport : force et endurance", vq: "isokinetic testing knee",
    but: "Mesurer la force à vitesse constante et calculer des ratios (ischio-jambiers / quadriceps).",
    deroul: "Sur appareil isocinétique : contractions concentriques et excentriques à différentes vitesses, comparées au côté sain (protocole non détaillé dans tes cours).",
    faux: ["Coter la force de 0 à 5 contre la main du kiné.", "Compter les montées sur pointe en 30 s.", "Mesurer la distance d'un saut."],
    cot: "Moment de force, déficit (%) par rapport au côté sain, ratios.", positif: "Retour au sport (déchirure) : ratio IJ / quadriceps > 0,55 ; LCA (Picard 2021) : déficit maximal de 30 % (quadriceps) et 15 % (IJ) à 6 mois, ratio de Croisier > 0,9.",
    diag: "Déficit de force, déséquilibre agonistes / antagonistes.", incl: "Plus objectivable et plus recommandé que le dynamomètre (CR 05/11/2026), mais demande un appareil.", src: ["sp_0511", "sp_lmusc", "rlg"] });
  NT("sp_htest", { nom: "H test (extensibilité dynamique des ischio-jambiers)", cat: "Sport : extensibilité", vq: "H test hamstring",
    but: "Évaluer l'extensibilité dynamique (des ischio-jambiers) avant le retour au sprint.",
    deroul: "Patient sur le dos : flexions de hanche actives rapides, jambe tendue, 10 allers-retours à fond, à gauche puis à droite (CR du 05/11/2026).",
    faux: ["Sur le ventre, flexion maximale du genou.", "Assis, le patient se penche en avant pour toucher ses pieds.", "Debout, sauts latéraux entre deux lignes."],
    cot: "Amplitude atteinte, appréhension, douleur ; comparaison des côtés.", positif: "Amplitude moindre, douleur ou appréhension du côté lésé.",
    diag: "Déficit d'extensibilité dynamique, appréhension (déchirure des ischio-jambiers).", incl: "Cité dans le CR du 05/11/2026 sans normes : test de suivi et de retour au sport.", src: ["sp_0511"] });
  NT("sp_pont", { nom: "Pont fessier répété (unipodal, au métronome)", cat: "Sport : force et endurance", vq: "single leg bridge test hamstring",
    but: "Évaluer l'endurance et la tolérance des ischio-jambiers et des fessiers (déchirure des IJ).",
    deroul: "Sur le dos, pont fessier (bipodal puis unipodal) répété au métronome ou chronométré jusqu'à la fatigue ou jusqu'à une douleur donnée (Lise : arrêt à 4/10) ; comparer les deux côtés.",
    faux: ["Sur le ventre, flexion du genou contre la main du kiné, cotée sur 5.", "Debout, toucher le sol jambes tendues.", "Couché sur le côté, abduction de hanche répétée."],
    cot: "Nombre de répétitions ou temps, douleur, comparaison gauche / droite.", positif: "Moins de répétitions ou douleur précoce du côté lésé (CR 13/03/2025 : 35 à gauche, 37 à droite).",
    diag: "Endurance et tolérance des IJ et des fessiers.", incl: "Petit test non validé mais utile au début et pour le suivi ; variante plus exigeante : pont avec pad glissant, nordic, RDL pour « réveiller » la douleur.", src: ["lise2", "o1303"] });
  NT("sp_maigne", { nom: "Étoile de Maigne (mobilité active globale du rachis)", cat: "Sport : rachis", vq: "étoile de Maigne",
    but: "Noter, pour chaque mouvement actif du rachis, l'amplitude, la douleur et la raideur, et trouver le mouvement « marqueur ».",
    deroul: "Debout (premier test du bilan de Jonas), torse nu : flexion, extension, inclinaisons, rotations, puis mouvements combinés ; montrer le mouvement avant.",
    faux: ["Pression postéro-antérieure sur chaque épineuse en procubitus.", "Élévation passive de la jambe tendue.", "Mesure goniométrique passive couché."],
    cot: "Schéma en étoile : limitation, douleur, passage douloureux.", positif: "Mouvement douloureux ou limité = marqueur à re-tester.",
    diag: "Mobilité globale du rachis, mouvement provocateur.", incl: "Toujours en actif d'abord.", src: ["sp_0810"] });
  NT("sp_sls", { nom: "Single leg stand (appui unipodal du sportif)", cat: "Sport : équilibre et contrôle", vq: "single leg stance test athlete",
    but: "Évaluer l'équilibre unipodal statique et l'appréhension du sportif.",
    deroul: "Debout sur une jambe, mains sur les hanches, regard horizontal ; 30 s de chaque côté ; yeux ouverts puis yeux fermés ; recueillir le ressenti et l'appréhension (CR 08/10/2026). Kiné face au patient, mouvement montré avant.",
    faux: ["Pieds joints, yeux fermés, bras le long du corps, 60 s.", "Sauter 3 fois en avant sur une jambe.", "Marcher en tandem sur une ligne de 3 m."],
    cot: "Tenue (secondes), qualité (oscillations, compensations), comparaison des côtés, appréhension.", positif: "Difficulté, compensations ou appréhension d'un côté (ex. Manon, Jonas). La durée importe peu : les protocoles sont très variés (CR 12/11/2026).",
    diag: "Déficit d'équilibre unipodal, instabilité, appréhension.", incl: "Version « sport » du test unipodal (la version gériatrique sert au risque de chute).", src: ["sp_0810", "sp_1211", "sp_0110"] });
  NT("sp_slsq", { nom: "Single leg squat sur step (contrôle du membre inférieur)", cat: "Sport : équilibre et contrôle", vq: "single leg squat test step",
    but: "Évaluer le contrôle fonctionnel du membre inférieur (valgus dynamique, bassin, tronc) et une instabilité.",
    deroul: "Sur un step, mains sur les hanches, regard devant soi, pied en regard du repère ; descendre jusqu'à toucher le sol du talon de l'autre jambe puis remonter ; jambe saine puis jambe atteinte ; on compte les erreurs par rapport aux conditions du test (CR 01/10 et 08/10/2026).",
    faux: ["Sauter le plus loin possible sur une jambe.", "Squat bipodal avec barre chargée.", "Rester 30 s sur une jambe yeux fermés."],
    cot: "Nombre d'erreurs, qualité (valgus, bascule du bassin, inclinaison du tronc), douleur.", positif: "Valgus dynamique du genou (déficit de contrôle, notamment du moyen fessier), bascule du bassin, perte d'équilibre.",
    diag: "Déficit de contrôle du membre inférieur, instabilité.", incl: "Proche du step-down et du one leg squat des fiches genou. Traitement possible (CR 01/10) : single leg squat avec élastique qui pousse le genou en valgus.", src: ["sp_0110", "sp_0810"] });
  NT("sp_plateforme", { nom: "Plateformes de force (VALD HumanTrak)", cat: "Sport : équilibre et contrôle", vq: "force plates asymmetry squat",
    but: "Analyser objectivement le mouvement, l'équilibre et les asymétries de force entre les deux jambes.",
    deroul: "Le patient réalise le geste (squat à la barre libre non chargée chez Ketty, tests d'équilibre) sur des plateformes de force ; on lit les asymétries.",
    faux: ["Coter la force de 0 à 5 contre la main du kiné.", "Mesurer la distance doigts-sol.", "Chronométrer un appui unipodal sur un coussin."],
    cot: "Pourcentage de force de chaque jambe, asymétrie.", positif: "Asymétrie (Ketty : environ 4 à 10 % de force en plus sur la jambe droite).",
    diag: "Asymétrie de charge ou de force, compensation.", incl: "Matériel cité dans les CR du 08/10 et du 19/11/2026 ; utile pour objectiver et suivre.", src: ["sp_0810", "sp_ketty"] });
  NT("sp_modsympt", { nom: "Tests de modification des symptômes", cat: "Sport : raisonnement", vq: "symptom modification procedure",
    but: "Trouver ce qui DIMINUE la douleur pendant le geste douloureux, pour orienter le traitement.",
    deroul: "Partir du geste qui reproduit la douleur (ex. squat à 6/10) et le refaire en changeant UN élément : position (talons surélevés), activation préalable d'un muscle (IJ, carré des lombes), consigne technique (rétroversion du bassin), aide manuelle (stabilisation, glissement, antériorisation du tibia, rotation de la clavicule) ; noter l'EVA après chaque essai.",
    faux: ["Faire répéter le geste douloureux 50 fois jusqu'à 10/10.", "Mesurer la force maximale au dynamomètre sans geste fonctionnel.", "Demander une IRM avant tout essai."],
    cot: "EVA avant / après chaque modification.", positif: "Une modification qui fait baisser nettement la douleur (Ketty : squat droit en rétroversion 0/10 ; Manon : WBLT 6/10 → 2/10 en antériorisant le tibia ; Janelle : stabilisation manuelle 7/10 → 3/10).",
    diag: "Mécanisme ou composante à traiter en priorité (technique, contrôle, mobilité).", incl: "Ce n'est pas un diagnostic de structure : c'est un guide pour le traitement et l'éducation.", src: ["sp_ketty", "sp_1510", "sp_0810"] });
  NT("sp_vague", { nom: "Signe de la vague (épanchement du genou)", cat: "Sport : genou", vq: "knee effusion wave test",
    but: "Repérer un épanchement du genou à l'observation.",
    deroul: "Cité dans le CR du 01/10/2026 (« Avant tout : observation : cicatrice / œdème : signe de la vague + ») sans description du geste dans tes cours. À rapprocher du test du glaçon (choc rotulien), décrit dans la fiche genou.",
    faux: ["Translation antérieure du tibia genou à 20-30°.", "Compression axiale et rotations en décubitus ventral.", "Flexion maximale du genou en procubitus."],
    cot: "Positif / négatif.", positif: "Positif = épanchement (footballeur du 01/10 : genou qui gonfle après le sport).",
    diag: "Épanchement intra-articulaire du genou.", incl: "Toujours observer AVANT de tester : cicatrice, œdème.", src: ["sp_0110"] });
  NT("sp_koos", { nom: "KOOS (questionnaire du genou)", cat: "Sport : questionnaires", vq: "KOOS knee questionnaire",
    but: "Auto-questionnaire de la fonction et des symptômes du genou.",
    deroul: "Rempli par le patient (le contenu détaillé n'est pas dans tes cours).",
    faux: ["Le kiné mesure la laxité au Lachman.", "Le patient saute 3 fois sur une jambe.", "Le kiné palpe l'interligne."],
    cot: "Score (détail non fourni dans tes cours).", positif: "Score bas = gêne fonctionnelle importante ; sert au suivi.",
    diag: "Retentissement d'une atteinte du genou.", incl: "Cité avec l'ACL-RSI et l'IKDC dans le CR du 01/10/2026 (bilan « psycho » par auto-questionnaire) et dans les notes de Lise (LCA opéré).", src: ["sp_0110", "sp_l1502"] });
  NT("sp_aclrsi", { nom: "ACL-RSI (appréhension au retour au sport)", cat: "Sport : questionnaires", vq: "ACL-RSI scale",
    but: "Mesurer l'appréhension (dimension psychologique) au retour au sport après une atteinte du genou / du LCA.",
    deroul: "Auto-questionnaire rempli par le patient.",
    faux: ["Mesure de la laxité antérieure.", "Test isocinétique du quadriceps.", "Course navette chronométrée."],
    cot: "Score (détail non fourni dans tes cours).", positif: "Score bas = appréhension importante, frein au retour au sport.",
    diag: "Préparation psychologique au retour au sport.", incl: "Critère d'entrée en réathlétisation après ligamentoplastie (Picard 2021) ; cité dans le CR sport du 01/10/2026.", src: ["rlg", "sp_0110"] });
  NT("sp_ikdc", { nom: "IKDC (fonction du genou)", cat: "Sport : questionnaires", vq: "IKDC subjective knee form",
    but: "Évaluer la fonction du genou.",
    deroul: "Auto-questionnaire rempli par le patient.",
    faux: ["Mesure de la flexion au goniomètre.", "Squat unipodal chronométré.", "Palpation de la tubérosité tibiale."],
    cot: "Score (détail non fourni dans tes cours).", positif: "Score bas = fonction du genou diminuée.",
    diag: "Fonction du genou.", incl: "Avec l'ACL-RSI en réathlétisation (Picard 2021) ; cité dans le CR sport du 01/10/2026.", src: ["rlg", "sp_0110"] });
  NT("sp_anklego", { nom: "Ankle-GO (retour au sport de la cheville)", cat: "Sport : retour au sport", vq: "Ankle-GO score return to sport",
    but: "Décider du retour à la course et au sport après une entorse ou une instabilité de cheville.",
    deroul: "Site qui combine des tests fonctionnels et des questionnaires pour le retour à la course à pied (cours 1) ; utilisé pour l'instabilité chronique de cheville (CR 12/11). Le détail des tests n'est pas dans tes CR.",
    faux: ["Un seul test : le Lachman.", "Une radiographie de contrôle.", "Une mesure de la pression dans la loge."],
    cot: "Score combiné (détail non fourni).", positif: "Score insuffisant = retour à la course pas encore validé.",
    diag: "Aptitude au retour au sport de la cheville.", incl: "Cours 1 : penser aussi aux batteries équivalentes pour la hanche et le genou à l'examen final sport.", src: ["sport1", "sp_1211"] });
  NT("sp_sslbt", { nom: "SSLBT (test d'équilibre cité le 12/11)", cat: "Sport : équilibre et contrôle", vq: "single leg balance test ankle instability",
    but: "Évaluer l'équilibre dans l'instabilité chronique de cheville (cité dans la liste des tests du CR du 12/11/2026).",
    deroul: "Le CR ne développe ni le nom complet ni le protocole : à demander à ton prof.",
    faux: ["Translation antérieure du tibia.", "Palpation de l'interligne.", "Course navette."],
    cot: "Non précisé.", positif: "Non précisé.",
    diag: "Équilibre (instabilité chronique de cheville).", incl: "Le même CR précise que, pour l'équilibre unipodal, « la durée importe peu, les protocoles sont très variés ».", src: ["sp_1211"] });
  NT("sp_droplanding", { nom: "Saut du step avec réception unipodale", cat: "Sport : retour au sport", vq: "single leg drop landing test",
    but: "Évaluer le contrôle et la stabilité du membre inférieur à la réception d'un saut.",
    deroul: "Le patient saute du step et atterrit sur un pied, de chaque côté ; on observe la stabilité et l'appréhension (cas Manon, CR 15/10/2026).",
    faux: ["Rester 30 s sur une jambe yeux fermés.", "Atteindre le plus loin possible dans 3 directions.", "Courir 6 minutes."],
    cot: "Qualité de la réception, stabilité, appréhension, comparaison des côtés.", positif: "Réception instable, valgus, hyperextension, appréhension.",
    diag: "Instabilité, déficit de contrôle à la réception.", incl: "Test fonctionnel du cas Manon (très difficile des deux côtés).", src: ["sp_1510"] });
  NT("sp_crossover", { nom: "Crossover hop test (sauts croisés)", cat: "Sport : retour au sport", vq: "crossover hop test",
    but: "Évaluer la capacité de sauts unipodaux avec contrôle latéral, pour le retour au sport du membre inférieur.",
    deroul: "Sur une jambe, sauter 3 fois en avant de part et d'autre d'une bande (en la croisant) ; mesurer la distance atteinte ; comparer gauche et droite (CR 20/02/2025).",
    faux: ["10 sauts latéraux chronométrés entre deux lignes à 30 cm.", "1 saut en avant, réception tenue 3 s.", "Parcours en 8 autour de deux cônes."],
    cot: "Distance, différence entre les côtés (LSI).", positif: "Asymétrie importante (au-delà de 30 % : pas de course ; viser 10 % pour le terrain selon le CR 20/02/2025) ; LSI ≥ 90 % visé dans les fiches 2026.",
    diag: "Déficit fonctionnel du membre inférieur.", incl: "Fait partie des sauts unipodaux de retour au sport (single, triple, crossover hop) cités pour le syndrome des loges.", src: ["o2002", "sp_logd"] });
  NT("sp_lequesne", { nom: "Indice algo-fonctionnel de Lequesne", cat: "Sport : questionnaires", vq: "indice de Lequesne",
    but: "Évaluer la sévérité (douleur et fonction) d'une atteinte articulaire du genou ou de la hanche.",
    deroul: "Questionnaire (douleur, périmètre de marche, activités) ; le détail des items n'est pas dans tes cours sport.",
    faux: ["Mesure de la laxité au Lachman.", "Saut unipodal chronométré.", "Palpation de l'interligne."],
    cot: "Score.", positif: "Score élevé = atteinte sévère (dans les fiches de gériatrie : au-delà de 10, facteur de risque de prothèse de hanche).",
    diag: "Sévérité algo-fonctionnelle (arthrose).", incl: "Cité parmi les questionnaires de retour au sport (CR 20/02/2025, avec le KOOS) et pour la gonarthrose (cours « Testing du genou »).", src: ["o2002", "sp_testg"] });
  NT("sp_ballot", { nom: "Ballottement du muscle", cat: "Sport : déchirure", vq: "muscle tear examination palpation",
    but: "Apprécier l'irritabilité d'un muscle déchiré et suivre la guérison.",
    deroul: "Muscle relâché, le kiné ballotte doucement le corps musculaire de chaque côté et compare.",
    faux: ["Étirer le muscle au maximum en fin d'amplitude.", "Contraction maximale contre résistance.", "Percussion osseuse au diapason."],
    cot: "Douloureux ou non, comparaison des deux côtés.", positif: "Douloureux en phase aiguë ; indolore = le patient entre en phase de guérison (Lise).",
    diag: "Irritabilité de la lésion musculaire.", incl: "Le ballottement léger sert aussi de traitement (apport vasculaire, CR 07/11/2024).", src: ["lise2", "o0711"] });

  // =====================================================================================
  // 4) FICHES
  // =====================================================================================

  // ---------------------------------------------------------------------------------
  // FICHE : MTSS (« périostite tibiale »)
  // ---------------------------------------------------------------------------------
  const mtss = {
    id: "sp_mtss", cell: "sport", titre: "Syndrome de stress tibial médial (MTSS, « périostite tibiale ») : du diagnostic au retour au sport", court: "MTSS (périostite)",
    statut: "CR sport du 19/11/2026 (fiche pratique, notes de cours et présentation orale), cours 1 (24/09/2026) et notes de Lise (périostite tibiale bilatérale, 23/11/2023). Aucun autre cours de prof sur le MTSS dans ta bibliothèque : les chiffres viennent de la présentation des étudiants et de ses références.",
    resume: [
      "<b>Nom</b> : MTSS (medial tibial stress syndrome, syndrome de stress tibial médial). « Périostite » est l'ancien terme : il suppose une inflammation du périoste, non confirmée. C'est une <b>réaction de stress OSSEUX</b> par surcharge répétée (microlésions non réparées).",
      "<b>Clinique</b> : douleur d'effort, <b>diffuse</b>, sur le <b>bord postéro-médial</b> du tibia, <b>tiers moyen et distal</b>, retrouvée à la palpation sur <b>5 cm ou plus</b>.",
      "<b>Qui</b> : 13,6 à 20 % des coureurs, jusqu'à 35 % des recrues militaires ; 2e blessure du coureur (9,4 %, derrière la tendinopathie d'Achille) ; course, sauts, danse, armée.",
      "<b>Facteurs de risque prouvés</b> : hausse brutale de la charge (<b>levier n°1 du kiné</b>), sexe féminin, antécédent de MTSS (risque × 3,7), IMC élevé, chute naviculaire augmentée, peu d'expérience en course. Discutés : hyperpronation, terrain dur, chaussures.",
      "<b>Continuum</b> (Warden 2014) : os qui s'adapte → réaction de stress (MTSS) → <b>fracture de fatigue</b> si la surcharge continue.",
      "<b>Anamnèse en 5 questions</b> : hausse récente de la charge ? diffuse ou point précis ? douleur la nuit ou au repos ? étau, fourmillements, pied froid ? antécédents, règles, poids (RED-S) ?",
      "<b>4 tests prioritaires</b> : palpation (≥ 5 cm), sauts unipodaux (possibles = MTSS), heel raise unipodal comparé au côté sain, recherche des drapeaux rouges. Suivi : <b>MTSS score</b> (0-10). Si besoin : navicular drop, WBLT, isocinétisme, analyse de course.",
      "<b>Fracture de fatigue ?</b> Point précis (moins de 5 cm), douleur nocturne ou au repos, saut unipodal impossible → arrêt des impacts, médecin, IRM. <b>Pas d'imagerie</b> dans le MTSS typique (diagnostic clinique fiable, κ = 0,89 ; 43 % des coureurs sans douleur ont des signes à l'IRM).",
      "<b>Traitement</b> : gérer la charge = <b>80 %</b> du traitement ; repos RELATIF 4 à 6 semaines (stop vitesse, intervalles, sauts), douleur ≤ 2/10 ; entraînement croisé (vélo, natation, course en piscine) ; renforcement mollet (soléaire), pied et voûte, tibial postérieur, hanche, tronc.",
      "<b>Progression</b> : volume + 10 % maximum par semaine (20-30 % si moins de 20 km/semaine) ; ordre volume → intervalles → vitesse → dénivelé ; jamais volume et intensité la même semaine.",
      "<b>Technique de course</b> : cadence > 170 pas/min (+ 5 pas/min si environ 160), courir « sans bruit », attaque médio- ou avant-pied, chaussures plus légères, toujours progressivement. Changer la technique sans baisser la charge peut créer d'autres douleurs.",
      "<b>Retour au sport sur critères, pas sur délais</b> : 5 portes (décharge relative → marche rapide 30-45 min → sauts unipodaux indolores → 30 min de course, J+1 compris → sport) ; critère n°1 = <b>réponse à 24 h</b> ; LSI ≥ 90 % ; douleur qui revient = étape précédente.",
      "<b>Pronostic</b> : bon mais lent, environ 10 semaines de guérison médiane, 15 à 18 semaines avant une course intense indolore.",
      "<b>Éducation</b> : métaphore du récipient (charge) et du robinet (réparation : sommeil, alimentation) ; la plupart des blessures suivent un changement (chaussures, terrain, volume, technique, vitesse, dénivelé, exercices).",
      "<b>Pièges</b> : ne pas faire la palpation en premier ; penser à la phlébite et au syndrome des loges ; « repos relatif » ne veut pas dire arrêt ; ne pas tout renforcer globalement : tester et renforcer le maillon faible."
    ],
    pro: [
      { id: "def", titre: "1. Définition, mécanisme, épidémiologie, facteurs de risque", src: ["sp_mtssp", "sp_mtssf", "sport1"], html: `
<p><b>MTSS</b> (medial tibial stress syndrome) = <b>syndrome de stress tibial médial</b>. On dit encore « périostite tibiale », mais ce terme suppose une inflammation du périoste, ce que les études n'ont pas confirmé : le problème n'est pas seulement le périoste. C'est une <b>réaction de stress de l'OS</b> liée à une surcharge répétée, avec des microlésions osseuses non réparées.</p>
<p><b>Définition clinique</b> : douleur à l'effort, diffuse, sur le <b>bord postéro-médial du tibia</b>, au <b>tiers moyen et distal</b>, reconnue à la palpation sur <b>au moins 5 cm</b> (chiffre clé pour la distinguer d'une fracture de fatigue).</p>
<p><b>Mécanisme principal : la charge dépasse la capacité de l'os.</b> À chaque impact, l'os subit des microlésions qu'il répare par le remodelage osseux. Si la charge augmente trop vite (ex. un débutant qui double son kilométrage), les microlésions s'accumulent plus vite qu'elles ne sont réparées : réaction de stress osseux, puis douleur.</p>
${T([["Os qui s'adapte", "Charge supportable, remodelage efficace"], ["Réaction de stress = MTSS", "Microlésions accumulées, douleur d'effort diffuse"], ["Fracture de fatigue", "Si la surcharge persiste (même continuum, Warden 2014)"]], ["Étape du continuum", "Ce qui se passe"])}
<p><b>Hypothèse discutée</b> : la traction des muscles <b>tibial postérieur, soléaire et long fléchisseur des orteils</b> sur leur insertion tibiale. Plus ancienne, moins soutenue aujourd'hui.</p>
<p><b>Épidémiologie</b> : 2e blessure la plus fréquente du coureur (9,4 % des blessures, derrière la tendinopathie d'Achille ; Kakouris 2021) ; <b>13,6 à 20 % des coureurs</b> (Lopes 2012) ; <b>jusqu'à 35 % des recrues militaires</b> (Yates 2004). Sports à impacts répétés : course, sauts, danse, milieu militaire.</p>
${T([["Hausse brutale de la charge (volume, intensité, fréquence)", "Déclencheur le plus fréquent en clinique : levier n°1 du kiné"], ["Sexe féminin", "Prouvé (méta-analyses de Newman 2013 et Reinking 2017)"], ["Antécédent de MTSS", "Risque multiplié par environ 3,7"], ["IMC élevé", "Prouvé"], ["Chute naviculaire augmentée", "Prouvé (navicular drop)"], ["Peu d'expérience en course", "Prouvé"], ["Hyperpronation, terrain dur, chaussures", "Souvent cités, preuves faibles (« discutés »)"]], ["Facteur de risque", "Niveau de preuve selon la présentation"])}
<p class="small">Cours 1 (24/09/2026) : la périostite fait partie des pathologies annoncées pour les MSP sport.</p>` },
      { id: "grav", titre: "2. Gravité, imagerie, évolution et pronostic", src: ["sp_mtssp", "sp_mtssf"], html: `
<p><b>Le diagnostic est CLINIQUE</b> : anamnèse + palpation suffisent, avec une concordance presque parfaite entre examinateurs (κ = 0,89 ; Winters 2018). <b>Pas d'imagerie dans le cas typique.</b></p>
<p><b>IRM seulement en cas de doute</b> (surtout si on suspecte une fracture de fatigue) : c'est l'examen de référence. La radio est souvent normale au tout début d'une fracture de fatigue. Classification IRM de <b>Fredericson (1995)</b> :</p>
${T([["0", "Normal"], ["1", "Œdème périosté"], ["2", "+ œdème de la moelle (en T2)"], ["3", "+ œdème de la moelle (en T1 et T2)"], ["4a", "Corticale atteinte"], ["4b", "Fracture"]], ["Grade", "Image"])}
<p class="small">Les grades 4a et 4b viennent de la version modifiée de Kijowski (2012).</p>
<p><b>Attention</b> : 43 % des coureurs SANS douleur ont des signes de stress osseux à l'IRM (Bergman 2004) → une image ne suffit jamais : toujours la confronter à la clinique. L'œdème IRM disparaît souvent APRÈS les symptômes : la décision de reprise reste clinique.</p>
<p><b>Évolution</b> : bon pronostic, mais lent. Guérison médiane d'environ <b>10 semaines</b> (la blessure du coureur la plus longue à guérir, Mulvad 2018) ; <b>15 à 18 semaines</b> avant une course intense sans douleur (Moen 2012) ; récupération complète en 3 à 4 mois dans l'étude de Moen.</p>
<p><b>Ce qui freine la guérison</b> : surtout la reprise trop rapide des impacts ; aussi un antécédent de MTSS, un IMC élevé, un mauvais sommeil ou un déficit énergétique (<b>RED-S</b> : relative energy deficiency in sport, déficit énergétique relatif dans le sport), un calendrier sportif chargé et le manque d'adhésion du patient.</p>
${W("Ne cloisonne pas trop vite : un MTSS sévère à l'IRM et une fracture débutante font partie du même continuum (Warden 2014). Une fracture peut aussi donner une zone douloureuse jusqu'à 10 cm (Milgrom 2021) : dans le doute, médecin.")}` },
      { id: "anam", titre: "3. Anamnèse : patient type et questions clés", src: ["sp_mtssp", "sp_mtssf", "sp_mtssn", "sp_l2311"], html: `
<p><b>Le patient type, reconnu dès l'anamnèse</b> :</p>
${T([["QUI ?", "Coureur(se) débutant ou en reprise, ou sport à impacts ; plus souvent une femme ; souvent un antécédent de MTSS."], ["POURQUOI MAINTENANT ?", "Hausse récente et brutale du volume, de l'intensité ou de la fréquence (ex. prépare un semi-marathon, a doublé ses kilomètres, passé de 2 à 4 séances par semaine) ; parfois changement de chaussures ou de terrain."], ["OÙ ET QUAND ?", "Douleur DIFFUSE (≥ 5 cm), bord postéro-médial du tibia, tiers moyen et distal ; à l'effort, peut persister après."], ["ALERTE", "Point douloureux précis (moins de 5 cm), douleur au repos ou la nuit → penser fracture de fatigue → réorientation médicale."]])}
<p><b>Les 5 questions clés</b> :</p>
${T([["Hausse récente de la charge ?", "Le déclencheur : sport, depuis quand, volume habituel, puis augmentation de volume, d'intensité, de fréquence ?"], ["Où ? Diffuse ou point précis ?", "MTSS ou fracture"], ["Douleur la nuit ou au repos ?", "Fracture de fatigue"], ["Étau, fourmillements, pied froid ?", "Syndrome des loges, atteinte vasculaire ou nerveuse"], ["Antécédents, règles, poids ?", "Récidive, RED-S (déficit énergétique)"]], ["Question", "Ce qu'elle oriente"])}
<p><b>Autres points</b> : EVA et évolution de la douleur pendant et après l'effort ; examens déjà faits (théoriquement aucun) ; traitements ; sommeil, alimentation, hydratation ; objectifs et calendrier sportif.</p>
<p><b>Poids</b> (notes du cours) : la <b>perte</b> de poids n'est pas forcément à rechercher, sauf dénutrition (perte de qualité osseuse, moindre résistance aux contraintes) ; la <b>prise</b> de poids est plus intéressante (plus de contraintes sur l'os).</p>
<p><b>Questionnaire de Hooper</b> (notes du cours) : risque de surcharge ; sommeil, état psychologique, courbatures, douleur, chacun noté sur 7 ; à partir de 21/28, c'est dangereux (surcharge, risque de blessure élevé).</p>
<p><b>Exemple (Lise, 2023)</b> : athlète (sprint, musculation, fond) qui a mal depuis 2-3 mois, progressivement, pendant la course ; il a changé d'entraîneur, les entraînements sont plus durs, il est fatigué jusqu'au lendemain et continue malgré la douleur qui empire : « concept biomécanique, on est dans une surcharge ».</p>` },
      { id: "bilans", titre: "4. Bilans : lesquels, comment, dans quel ordre", src: ["sp_mtssp", "sp_mtssf", "sp_mtssn", "sp_l2311"], html: `
<p><b>4 tests prioritaires</b> (présentation) : palpation, saut unipodal, heel raise unipodal, drapeaux rouges. <b>Si besoin</b> : navicular drop, flexion dorsale (WBLT), isocinétisme, analyse de course, MTSS score pour le suivi.</p>
${T([
["Constat d'attitude", "Arrive en marchant, souvent motivé (Lise).", "Inspection : pas de rougeur ni d'œdème majeur (la norme) ; parfois un léger œdème en godet."],
["Douleur", "Localisation précise, irradiation, ce qui soulage ou aggrave, évolution, intensité, nuit. Typiquement : douleur au début de l'effort, qui diminue après l'échauffement et revient après le sport ; mécanique, calmée par le repos.", "Indispensable ; une douleur nocturne ou focale = drapeau rouge."],
["Palpation du bord postéro-médial", "Mesurer l'étendue de la zone qui reproduit la douleur connue (≥ 5 cm = MTSS). Muscles (tibial antérieur, postérieur) : toniques mais en principe non douloureux.", "Test n°1, mais pas en premier (on recrée la douleur d'emblée, Lise)."],
["Sauts unipodaux sur place", "Côté sain puis atteint ; noter l'EVA et le nombre de sauts (Lise : sa douleur au bout de 15 sauts) ; observer l'axe du genou.", "Possible = MTSS ; impossible = fracture ? Mesure la tolérance à l'impact, ce n'est pas un test diagnostique."],
["Heel raise unipodal", "Au métronome (reproductible), jusqu'à la fatigue ; comparer au côté sain.", "Cible du traitement (endurance du mollet) ; ex. 14 contre 26 répétitions."],
["Musculaire au dynamomètre", "Triceps sural, tibial antérieur, muscles intrinsèques du pied ; répéter les mesures pour tester aussi l'endurance ; tibial antérieur et postérieur en endurance avec un kettlebell (Lise).", "Être précis : tester et renforcer le maillon faible, pas « tout renforcer »."],
["Extensibilité", "Tibial postérieur (un peu douloureux chez le patient de Lise), chaîne postérieure, quadriceps, adducteurs pour une idée globale.", "Utile."],
["WBLT, navicular drop", "Flexion dorsale en charge ; affaissement de l'arche.", "Si besoin, et en réévaluation."],
["Analyse de la course (vidéo)", "Cadence, attaque du pied, overstriding (pied posé trop loin devant), bassin.", "Pour la technique de course et la reprise."],
["MTSS score", "Questionnaire de suivi sur 10.", "Suivi d'une séance à l'autre."]
], ["Bilan", "Comment / quoi chercher", "Intérêt"])}
<p><b>Peu utiles</b> dans le cas de Lise (jeune athlète, surcharge) : bilan morpho-statique, cutané-trophique et articulaire ; contraction isométrique « pas forcément utile ici (plutôt pour une tendinopathie) ».</p>
<p><b>Isocinétisme</b> : plus objectif que le dynamomètre, cité « si besoin ».</p>` },
      { id: "diff", titre: "5. Diagnostic différentiel, drapeaux rouges et décision (3 scénarios)", src: ["sp_mtssp", "sp_mtssf", "sp_mtssn"], html: `
${T([["MTSS", "Douleur diffuse ≥ 5 cm, à l'effort, saut unipodal possible"], ["Fracture de fatigue", "Point précis, douleur au repos et la nuit, saut unipodal impossible"], ["Syndrome des loges (chronique d'effort)", "Crampe ou tension à seuil fixe, cède à l'arrêt en 10-15 min"], ["Artère poplitée piégée", "Pouls diminués ou abolis en flexion plantaire forcée"], ["Tendinopathie, atteinte nerveuse", "Douleur du tendon ou brûlure ; l'os est indolore"], ["Phlébite", "À évoquer (notes du cours)"]], ["Pathologie", "Ce qui oriente"])}
<p><b>32 % des MTSS ont une autre atteinte associée</b> (Winters 2018) : par exemple MTSS + syndrome des loges ou tendinopathie.</p>
<p><b>Drapeaux rouges → médecin</b> : douleur nocturne ou focale ; marche impossible ; signes neurologiques ou vasculaires ; fièvre ou perte de poids.</p>
${T([["A. MTSS", "Diffuse, saut possible, pas de drapeau rouge", "On traite tout de suite, sans imagerie : éducation, gestion de la charge d'impact, renforcement du complexe suro-achilléo-plantaire."], ["B. Fracture ?", "Focale, nocturne, saut impossible", "Arrêt STRICT des impacts, décharge partielle si la marche est douloureuse, orientation médicale pour IRM."], ["C. Autre", "Crampe, fourmillements, tendon", "Traiter ou réorienter selon le diagnostic différentiel."]], ["Scénario", "Éléments", "Conduite"])}` },
      { id: "obj", titre: "6. Diagnostic kiné et objectifs (court, moyen, long terme)", src: ["sp_mtssp", "sp_mtssf", "sp_l2311"], html: `
<p><b>Diagnostic kiné type</b> : MTSS (scénario A) sur surcharge (hausse brutale de la charge), avec déficit d'endurance du triceps sural (heel raise), ± affaissement de l'arche, ± technique de course à risque ; pas de drapeau rouge.</p>
<p><b>Les 4 objectifs de la présentation</b> : 1) moduler la douleur (quantifier le stress mécanique avec l'EVA) ; 2) sécuriser la reprise (réintroduire l'impact sans risque, prévenir les récidives) ; 3) corriger les déficits (contrôle moteur, proprioception, mobilité articulaire, stabilité de hanche) ; 4) renforcer (absorption des chocs, répartition des contraintes sur le tibia).</p>
${T([["Court terme", "Diminuer la douleur : vie quotidienne indolore, douleur à l'effort ≤ 2/10 ; éduquer (charge, récipient et robinet) ; maintenir la condition physique (entraînement croisé) ; commencer le renforcement du mollet et du pied."], ["Moyen terme", "Améliorer l'endurance du triceps sural (heel raise symétrique), la force du pied et de la hanche ; tolérer la marche rapide 30-45 min, puis les sauts unipodaux ; reprendre la course progressivement (alternance marche / course)."], ["Long terme", "Retour au sport au niveau antérieur sur critères (30 min de course indolore J+1 compris, LSI ≥ 90 %, entraînement complet toléré, pas d'appréhension) ; prévenir la récidive (charge progressive, renforcement continué, patient autonome)."]], ["Terme", "Objectifs"])}` },
      { id: "ttt", titre: "7. Plan de traitement : charge, renforcement, technique", src: ["sp_mtssp", "sp_mtssf", "sp_mtssn", "sp_l2311"], html: `
<p><b>Repos RELATIF</b> (Johnson et Stephen) : stop temporaire de la vitesse, des intervalles et des sauts, souvent <b>4 à 6 semaines</b> ; douleur maximale tolérée <b>≤ 2/10</b>. Notes du cours : c'est relatif à la douleur ; la plupart du temps on <b>diminue la charge sans arrêter</b> l'entraînement (ex. séances d'intervalles pour revenir progressivement). <b>Entraînement croisé</b> : vélo, natation, course en piscine (moins de stress sur le tibia, condition physique maintenue). Un exercice fréquent entretient un état anti-inflammatoire général.</p>
<p><b>Dosage : ni trop, ni trop peu</b> (Winters 2019) : stress insuffisant = déconditionnement ; stress excessif = douleur, œdème ; entre les deux, zone d'adaptation (les activités en charge favorisent le remodelage osseux). « Une bonne quantification du stress mécanique représente <b>80 %</b> du traitement des blessures chez le coureur » (Blaise et Dubois 2019). Ordre de progression : <b>volume quotidien → intervalles → vitesse → dénivelé positif</b>.</p>
<p><b>Si la douleur persiste</b> : volume + 10 % maximum par semaine (jusqu'à 20-30 % si moins de 20 km/semaine ou reprise à moins de 40 % du volume habituel, Damsted 2018) ; mise en charge graduelle du tibia avec des exercices de flexion plantaire ; application de course pour suivre le volume ; patient autonome après quelques séances (suivi par le MTSS score).</p>
<p><b>Progression en 6 étapes</b> (tolérance à la charge) :</p>
${T([["1", "Renforcement du triceps sural, du soléaire et du pied SANS charge"], ["2", "Idem AVEC charge"], ["3", "Impacts : rebonds, sauts bipodaux → unipodaux"], ["4", "Course + marche sur terrain plat (métronome)"], ["5", "Durée, distance, puis vitesse"], ["6", "Accélérations, appuis, côtes, fractionné, sport"]], ["Étape", "Contenu"])}
<p>À chaque séance : douleur pendant, après et le lendemain ; si elle augmente → étape précédente.</p>
<p><b>Exercices concrets</b> :</p>
${UL(["<b>Montées sur pointe</b> (heel raise) bipodales puis unipodales, genou tendu (gastrocnémiens) et fléchi (soléaire), au métronome ; progression sans charge → avec charge.",
"<b>Pied et voûte plantaire</b> (Lise, peu de matériel) : ramener un essuie sous le pied avec les orteils ; marcher en supination ; marcher sur la pointe des pieds ; fentes sur la pointe des pieds.",
"<b>Tibial postérieur</b>, <b>hanche et tronc</b> (stabilité) : selon le bilan, le maillon faible d'abord.",
"<b>« Clapping foot »</b> (notes) : remettre du rythme sans charge, garder l'impact avec le sol et le contrôle neuromusculaire même en phase très irritable.",
"<b>Piéger le cerveau</b> (notes) : si le patient court avec un mauvais schéma douloureux, le faire courir en arrière ou ajouter une double tâche : le cerveau se concentre sur autre chose et la douleur diminue."])}
<p><b>Technique de course plus protectrice</b> : cadence <b>&gt; 170 pas/min</b> (+ 5 pas/min si environ 160, à vitesse égale) ; <b>courir sans bruit</b> ; chaussures plus simples et plus légères (indice minimaliste plus élevé) ; attaque médio- ou avant-pied plutôt qu'une attaque talon marquée ; changements <b>progressifs</b>. Muscles intrinsèques du pied : piste intéressante, preuves limitées.</p>
${W("Notes du cours : si on modifie la technique de course et que la charge reste la même, d'autres douleurs peuvent apparaître ; la technique n'est pas forcément la cause. Les seules variables à changer directement chez un coureur : la cadence et courir « avec moins de bruit » ; si les symptômes diminuent, on continue.")}
<p><b>Lise (athlète)</b> : éducation (en parler à son coach : séances plus courtes, moins de répétitions, moins de séances : 4 → 3 par semaine pendant 2 semaines, idéalement 2 ; arrêter le sport à l'école), remise en charge progressive, renforcement (« tout va l'aider »).</p>` },
      { id: "rts", titre: "8. Retour au sport : 5 portes, critères, tests", src: ["sp_mtssp", "sp_mtssf"], html: `
<p><b>Sur critères, pas sur délais.</b> Chaque phase est une porte franchie seulement si les critères sont validés ; si la douleur revient, on redescend. Logique osseuse (Warden 2014) : séances courtes, répétées et espacées → course <b>un jour sur deux</b> au début.</p>
${T([["1. Décharge relative", "Réduire course et sauts, cross-training sans impact, renfo mollet, pied, tibial postérieur, hanche, tronc", "Pas de douleur au repos ni au quotidien"], ["2. Tolérance à la marche", "Marche progressive jusqu'à 30-45 min, puis marche rapide, escaliers, pentes ; sauts légers bipodaux → alternés → unipodaux", "30-45 min de marche rapide indolore"], ["3. Test d'impact", "Sauts unipodaux sur place", "Sauts indolores → course autorisée (critère le plus utilisé)"], ["4. Course", "Alternance marche / course jusqu'à 25-30 min continues en environ 6 semaines ; 1 jour sur 2 ; + 1 palier après 2 séances sans symptômes ; ordre volume → fréquence → intensité → terrain (côtes et descentes en dernier) ; jamais volume et intensité la même semaine", "30 min de course indolore, J+1 compris"], ["5. Sport", "Gammes, accélérations, changements de direction, sauts du sport → collectif partiel → complet → match", "Entraînement complet toléré → RTS"]], ["Phase", "Contenu", "Porte (critère pour passer)"])}
${T([["1 → 2 (marche)", "Pas de douleur au repos ni la nuit", "—", "Vie quotidienne indolore"], ["2 → 3 (impact)", "Palpation peu douloureuse", "Heel raise unipodal indolore", "30-45 min de marche rapide"], ["3 → 4 (course)", "Pas de réaction le lendemain", "Force du mollet ≈ côté sain", "Sauts unipodaux indolores"], ["4 → 5 (sport)", "Pas de douleur après la course", "LSI ≥ 90 %", "30 min de course, J+1 compris"], ["RTS final", "Asymptomatique en charge complète", "LSI ≥ 90 % partout", "Entraînement complet toléré"]], ["Transition", "Clinique", "Physique", "Fonctionnel"])}
<p><b>LSI</b> (limb symmetry index, indice de symétrie) = côté atteint ÷ côté sain × 100. <b>Critère clinique n°1</b> : la réponse à la charge à 24 h (pas de douleur accrue le lendemain matin). Douleur nocturne → fracture de stress ? → médecin, IRM.</p>
<p><b>Tests selon le sport</b> : course = vidéo de la foulée (cadence, overstriding, bassin ; cadence + 5-10 % = moins de charge tibiale) ; sports de saut = CMJ, drop jump, sauts horizontaux (LSI ≥ 90 %) ; sports pivots = tests d'agilité, sprints répétés.</p>
<p><b>Décider le retour</b> (4 familles de critères) : clinique (pas de douleur au quotidien, marche prolongée indolore, rien pendant, après, le lendemain) ; musculaire (force : flexion plantaire unipodale en charge ; endurance : pointes de pied répétées en unipodal) ; fonctionnel (sauts unipodaux, pliométrie et impacts répétés indolores, course progressive indolore) ; psychologique (pas d'appréhension, comprend la progression et la gestion de la charge).</p>
<p><b>Limites des tests</b> : aucun test validé spécifiquement pour le retour au sport du MTSS (seuils issus du LCA ou de consensus d'experts) ; le LSI peut tromper si le côté sain s'est aussi affaibli ; salle ≠ terrain : suivi à J+1.</p>
<p><b>Confiance du sportif</b> : évaluer la confiance à courir sans douleur, la peur de la récidive, l'appréhension des séances intensives, la perception de son niveau, la motivation. Rôle du kiné : expliquer, fixer des objectifs progressifs, valoriser les progrès, patient acteur. Attention aux deux extrêmes : le <b>trop confiant</b> (reprend trop vite, récidive) et le <b>trop craintif</b> (se freine).</p>
<p><b>Limites résiduelles possibles</b> : déficit de force ou d'endurance du triceps sural, appréhension, tolérance limitée à haute intensité.</p>` },
      { id: "edu", titre: "9. Éducation, autonomie et prévention des récidives", src: ["sp_mtssp", "sp_mtssf"], html: `
<p><b>Métaphore du récipient et du robinet</b> : la charge (entraînement, impacts) remplit le récipient, la réparation (sommeil, alimentation) le vide. Charge > capacité : le MTSS survient, revient ou s'aggrave. On <b>réduit le robinet</b> (activité irritante) et on <b>ouvre la réparation</b> (bon sommeil, bonne alimentation). Processus réversible : le patient agit sur les deux leviers.</p>
<p><b>La plupart des blessures suivent un changement</b> : chaussures, terrain, volume, technique, vitesse, dénivelé, exercices.</p>
<p><b>Autonomie</b> : après quelques séances, le patient poursuit seul ; le kiné suit et ajuste (MTSS score, application de course).</p>
<p><b>Prévenir la récidive</b> : charge progressive (volume, intensité, fréquence) ; continuer le renforcement même après le retour ; vérifier les chaussures ; adapter le terrain ; récupération entre les séances ; hygiène de vie (hydratation, sommeil).</p>
<p><b>À retenir</b> : 1) diagnostic clinique (palpation ≥ 5 cm + saut possible = MTSS, sans imagerie ; point précis ou nuit = fracture ?, médecin) ; 2) doser la charge, ni trop ni trop peu (80 % du traitement) ; 3) des critères, pas des délais ; 4) réponse à J+1 ; 5) prévenir la récidive, patient acteur.</p>` }
    ],
    qcm: [], patients: [], cas: []
  };
  FICHES.push(mtss);
  mtss.qcm.push(
    q("m01", "def", "Le terme actuel pour la « périostite tibiale » est :", ["Syndrome de stress tibial médial (MTSS)"], ["Syndrome des loges antérieur", "Tendinopathie du tibial antérieur", "Ostéochondrose tibiale"], "sp_mtssp", "La présentation explique que « périostite » suppose une inflammation du périoste, non confirmée : on parle de MTSS."),
    q("m02", "def", "Le MTSS est avant tout :", ["Une réaction de stress OSSEUX liée à une surcharge répétée"], ["Une inflammation isolée du périoste", "Une rupture musculaire du soléaire", "Une compression nerveuse"], "sp_mtssf", "Fiche pratique : réaction de stress osseux par surcharge répétée (microlésions non réparées), et non une simple périostite."),
    q("m03", "def", "Localisation typique de la douleur du MTSS :", ["Bord postéro-médial du tibia, tiers moyen et distal"], ["Crête tibiale antérieure, tiers proximal", "Face latérale de la jambe, sur la fibula", "Tubérosité tibiale antérieure"], "sp_mtssf", "Définition du cours : douleur d'effort diffuse sur le bord postéro-médial du tibia, tiers moyen et distal."),
    q("m04", "def", "Étendue de la douleur à la palpation qui signe un MTSS :", ["5 cm ou plus"], ["Moins de 1 cm", "Exactement 2 cm", "Toute la jambe du genou à la cheville obligatoirement"], "sp_mtssp", "Chiffre clé : douleur diffuse sur au moins 5 cm ; un point précis de moins de 5 cm fait penser à une fracture."),
    q("m05", "def", "Fréquence du MTSS chez les coureurs selon la fiche :", ["13,6 à 20 %"], ["1 à 2 %", "50 à 60 %", "Moins de 0,5 %"], "sp_mtssf", "Fiche pratique : 13,6 à 20 % des coureurs, jusqu'à 35 % des recrues militaires."),
    q("m06", "def", "Population où le MTSS peut atteindre 35 % :", ["Les recrues militaires"], ["Les nageurs", "Les cyclistes", "Les personnes âgées sédentaires"], "sp_mtssp", "Yates 2004 : jusqu'à 35 % des recrues militaires."),
    q("m07", "def", "Rang du MTSS parmi les blessures du coureur (Kakouris 2021) :", ["2e, derrière la tendinopathie d'Achille"], ["1re de toutes", "10e", "Il n'est jamais cité chez le coureur"], "sp_mtssp", "9,4 % des blessures, juste derrière la tendinopathie d'Achille."),
    q("m08", "def", "Facteur de risque n°1 et principal levier du kiné :", ["La hausse brutale de la charge d'entraînement"], ["La couleur des chaussures", "L'âge de plus de 60 ans", "La pratique de la natation"], "sp_mtssf", "La hausse brutale de volume, d'intensité ou de fréquence est le déclencheur le plus fréquent et le levier n°1."),
    q("m09", "def", "Facteurs de risque PROUVÉS du MTSS (plusieurs réponses) :", ["Sexe féminin", "Antécédent de MTSS", "IMC élevé", "Chute naviculaire augmentée"], ["Terrain dur (prouvé)", "Hyperpronation (prouvée)"], "sp_mtssp", "Méta-analyses de Newman et Reinking : sexe féminin, antécédent, IMC élevé, chute naviculaire, peu d'expérience. L'hyperpronation, le terrain et les chaussures sont seulement discutés."),
    q("m10", "def", "Un antécédent de MTSS multiplie le risque par environ :", ["3,7"], ["1,1", "10", "50"], "sp_mtssf", "Fiche pratique : antécédent de MTSS (× 3,7)."),
    q("m11", "def", "Le continuum de la blessure osseuse de stress (Warden 2014) :", ["Os qui s'adapte → réaction de stress (MTSS) → fracture de fatigue"], ["Fracture de fatigue → MTSS → guérison spontanée", "Tendinopathie → MTSS → syndrome des loges", "Contusion → hématome → MTSS"], "sp_mtssp", "Si la surcharge persiste, le MTSS peut évoluer vers la fracture de fatigue."),
    q("m12", "def", "Muscles impliqués dans l'hypothèse ancienne de la « traction » :", ["Tibial postérieur, soléaire, long fléchisseur des orteils"], ["Quadriceps, sartorius, gracile", "Fibulaires seulement", "Tibial antérieur et extenseurs des orteils seulement"], "sp_mtssp", "Hypothèse plus ancienne, moins soutenue aujourd'hui."),
    q("m13", "grav", "Imagerie dans un MTSS typique :", ["Aucune : le diagnostic est clinique"], ["IRM systématique", "Scanner systématique", "Radiographie obligatoire avant toute kiné"], "sp_mtssf", "Diagnostic clinique fiable (κ = 0,89) ; IRM seulement si doute de fracture."),
    q("m14", "grav", "Fiabilité du diagnostic clinique du MTSS (Winters 2018) :", ["κ = 0,89 (presque parfaite)"], ["κ = 0,10 (nulle)", "κ = 0,40 (faible)", "Elle n'a jamais été étudiée"], "sp_mtssp", "Anamnèse + palpation : concordance presque parfaite entre examinateurs."),
    q("m15", "grav", "Proportion de coureurs SANS douleur qui ont des signes de stress osseux à l'IRM :", ["43 %"], ["0 %", "5 %", "95 %"], "sp_mtssp", "Bergman 2004 : d'où la règle de toujours confronter l'image à la clinique."),
    q("m16", "grav", "Classification IRM citée pour le stress tibial :", ["Fredericson (1995), modifiée par Kijowski pour 4a / 4b"], ["Kellgren-Lawrence", "Munich", "Garden"], "sp_mtssp", "Grades 0 à 4b, du normal à la fracture."),
    q("m17", "grav", "Fredericson grade 1 :", ["Œdème périosté"], ["Fracture", "Corticale atteinte", "IRM normale"], "sp_mtssp", "0 normal, 1 œdème périosté, 2 et 3 œdème de la moelle, 4a corticale, 4b fracture."),
    q("m18", "grav", "Fredericson grade 4b :", ["Fracture"], ["Œdème périosté isolé", "Œdème de la moelle en T2 seulement", "IRM normale"], "sp_mtssp", "Le grade 4b correspond au trait de fracture."),
    q("m19", "grav", "Guérison médiane d'un MTSS (Mulvad 2018) :", ["Environ 10 semaines"], ["3 jours", "1 an", "2 semaines"], "sp_mtssf", "Bon pronostic mais lent : la blessure du coureur la plus longue à guérir dans cette étude."),
    q("m20", "grav", "Délai avant une course intense sans douleur (Moen 2012) :", ["15 à 18 semaines"], ["1 semaine", "6 mois minimum obligatoire", "2 ans"], "sp_mtssf", "Fiche pratique : 15-18 semaines avant la course intense sans douleur."),
    q("m21", "grav", "Ce qui ralentit la guérison (plusieurs réponses) :", ["Reprise trop rapide des impacts", "Antécédent de MTSS", "Mauvais sommeil ou déficit énergétique (RED-S)"], ["Un entraînement croisé à vélo"], "sp_mtssp", "Freins cités : reprise trop rapide, antécédent, IMC élevé, sommeil / déficit énergétique, calendrier sportif, adhésion."),
    q("m22", "grav", "Pourquoi la décision de reprise reste-t-elle clinique plutôt qu'IRM ?", ["L'œdème à l'IRM disparaît souvent après les symptômes"], ["L'IRM est interdite chez le sportif", "L'IRM montre toujours une fracture", "Le kiné ne peut pas lire une IRM"], "sp_mtssp", "Diapo 27 : décision clinique, l'œdème IRM disparaît souvent après les symptômes."),
    q("m23", "anam", "Les 5 questions clés de l'anamnèse (plusieurs réponses) :", ["Hausse récente de la charge ?", "Douleur la nuit ou au repos ?", "Étau, fourmillements, pied froid ?", "Antécédents, règles, poids ?"], ["Groupe sanguin ?"], "sp_mtssf", "La 5e : douleur diffuse ou point précis ? Chacune oriente : déclencheur, fracture, loges / vaisseaux / nerfs, récidive / RED-S."),
    q("m24", "anam", "« Sensation d'étau, fourmillements, pied froid ? » sert à écarter :", ["Un syndrome des loges, une atteinte vasculaire ou nerveuse"], ["Une tendinopathie d'Achille", "Une entorse de cheville", "Une lombalgie"], "sp_mtssp", "Ces questions orientent vers les loges, les vaisseaux et les nerfs."),
    q("m25", "anam", "Questionner les règles et le poids sert à repérer :", ["Un déficit énergétique (RED-S) et le risque de récidive"], ["Une grossesse uniquement", "Une tendinopathie", "Rien d'utile"], "sp_mtssf", "Antécédents, règles, perte de poids : récidive, RED-S (Mountjoy 2023)."),
    q("m26", "anam", "Selon les notes du cours, quelle variation de poids est la plus intéressante à rechercher ?", ["La prise de poids (plus de contraintes sur l'os)"], ["La perte de poids dans tous les cas", "Aucune", "Le poids n'a aucun lien avec l'os"], "sp_mtssn", "La perte de poids n'est à chercher qu'en cas de dénutrition (qualité osseuse) ; la prise de poids augmente les contraintes."),
    q("m27", "anam", "Questionnaire de Hooper : items évalués (plusieurs réponses) :", ["Sommeil", "État psychologique", "Courbatures", "Douleur"], ["Fréquence cardiaque de repos"], "sp_mtssn", "4 items notés chacun sur 7 (total 28)."),
    q("m28", "anam", "Hooper : seuil jugé dangereux (notes du cours) :", ["À partir de 21 sur 28"], ["À partir de 5 sur 28", "En dessous de 10 sur 28", "Exactement 28 sur 28 seulement"], "sp_mtssn", "À partir de 21/28 : surcharge, risque de blessure élevé."),
    q("m29", "anam", "Le patient type d'un MTSS :", ["Coureur débutant ou en reprise, plus souvent une femme, après une hausse brutale de charge"], ["Sédentaire âgé sans activité", "Nageur de haut niveau sans impact", "Patient alité après une chirurgie"], "sp_mtssp", "Diapo 6 : qui, pourquoi maintenant, où et quand, alerte fracture."),
    q("m30", "bilans", "Les 4 tests prioritaires de l'examen (plusieurs réponses) :", ["Palpation", "Saut unipodal (hop test)", "Heel raise unipodal", "Recherche des drapeaux rouges"], ["Test de Lachman"], "sp_mtssp", "Diapo 9 ; si besoin : navicular drop, WBLT, isocinétisme, analyse de course, MTSS score."),
    q("m31", "bilans", "Saut unipodal possible chez un patient avec douleur de jambe :", ["Plutôt MTSS (saut impossible = fracture ?)"], ["Fracture certaine", "Syndrome des loges certain", "Le test n'a aucun intérêt"], "sp_mtssf", "Hop test unipodal : possible = MTSS ; impossible = fracture ?"),
    q("m32", "bilans", "Le hop test (sauts unipodaux) dans le MTSS est :", ["Un test de tolérance à l'impact, pas un test diagnostique"], ["Le test diagnostique de référence", "Un test de laxité", "Un test réservé au médecin"], "sp_mtssf", "La fiche le précise entre parenthèses."),
    q("m33", "bilans", "Heel raise : 14 répétitions à gauche contre 26 à droite. On conclut :", ["Déficit d'endurance du mollet gauche, cible du traitement"], ["Fracture de fatigue gauche", "Résultat normal", "Syndrome des loges"], "sp_mtssp", "Cas de la présentation : le heel raise chiffre la faiblesse du soléaire ; cible = endurance du mollet."),
    q("m34", "bilans", "Pourquoi faire le heel raise au métronome ?", ["Pour qu'il soit reproductible"], ["Pour le rendre plus douloureux", "Pour mesurer la fréquence cardiaque", "Parce que c'est obligatoire chez l'enfant"], "sp_l2311", "Notes de Lise : faire les mouvements au métronome pour être reproductible."),
    q("m35", "bilans", "Selon Lise, pourquoi ne pas commencer par la palpation ?", ["On risque de recréer tout de suite la douleur"], ["Elle n'apporte rien", "Elle est contre-indiquée", "Elle se fait seulement sous anesthésie"], "sp_l2311", "Palper plus tard dans le bilan."),
    q("m36", "bilans", "Bilans jugés peu utiles chez le jeune athlète de Lise (plusieurs réponses) :", ["Morpho-statique", "Cutané-trophique", "Articulaire"], ["Fonctionnel (sauts, heel raise)"], "sp_l2311", "Le bilan fonctionnel est au contraire indispensable : mettre en condition réelle et reproduire la douleur."),
    q("m37", "bilans", "Dynamomètre dans le MTSS : conseil des notes du cours", ["Tester précisément TS, TA, intrinsèques et renforcer le maillon faible"], ["Tout renforcer globalement sans tester", "Ne jamais mesurer la force", "Tester seulement le quadriceps"], "sp_mtssn", "Répéter les mesures teste aussi l'endurance ; être précis sur les muscles à renforcer."),
    q("m38", "bilans", "Inspection habituelle de la jambe dans un MTSS :", ["Pas de rougeur ni d'œdème majeur (parfois léger œdème en godet)"], ["Rougeur chaude constante", "Gros hématome", "Déformation osseuse visible"], "sp_mtssp", "Notes de la diapo 9."),
    q("m39", "diff", "Point douloureux précis, douleur nocturne, saut unipodal impossible :", ["Fracture de fatigue suspectée : arrêt des impacts, médecin, IRM"], ["MTSS : on traite sans imagerie", "Syndrome des loges", "Tendinopathie"], "sp_mtssf", "Scénario B de la fiche pratique."),
    q("m40", "diff", "Syndrome des loges chronique : ce qui oriente", ["Crampe ou tension à seuil fixe qui cède à l'arrêt en 10-15 min"], ["Douleur nocturne focale", "Pouls abolis en flexion plantaire forcée", "Douleur du tendon d'Achille"], "sp_mtssp", "Tableau du diagnostic différentiel."),
    q("m41", "diff", "Artère poplitée piégée : signe qui oriente", ["Pouls diminués en flexion plantaire forcée"], ["Douleur diffuse sur 5 cm", "Crampe qui cède en 10 min", "Brûlure le long d'un tendon"], "sp_mtssf", "Diagnostic différentiel vasculaire."),
    q("m42", "diff", "Proportion de MTSS avec une autre atteinte associée (Winters 2018) :", ["32 %"], ["0 %", "90 %", "5 %"], "sp_mtssp", "Ex. MTSS + syndrome des loges ou tendinopathie."),
    q("m43", "diff", "Drapeaux rouges qui imposent l'avis du médecin (plusieurs réponses) :", ["Douleur nocturne ou focale", "Marche impossible", "Signes neurologiques ou vasculaires", "Fièvre ou perte de poids"], ["Douleur à l'effort qui cède au repos"], "sp_mtssf", "La douleur d'effort qui cède au repos est typique du MTSS."),
    q("m44", "diff", "Diagnostic différentiel ajouté dans les notes du cours :", ["La phlébite"], ["La pubalgie", "La capsulite", "L'entorse du LLI"], "sp_mtssn", "« Diagnostic différentiel : penser à la phlébite. »"),
    q("m45", "diff", "Scénario A (MTSS typique) : conduite", ["Traiter tout de suite, sans imagerie"], ["Attendre une IRM avant de commencer", "Immobiliser 6 semaines", "Adresser au chirurgien"], "sp_mtssf", "Éducation, gestion de la charge d'impact, renforcement du complexe suro-achilléo-plantaire."),
    q("m46", "obj", "Objectifs de la prise en charge selon la présentation (plusieurs réponses) :", ["Moduler la douleur", "Sécuriser la reprise", "Corriger les déficits", "Renforcer"], ["Supprimer définitivement toute course"], "sp_mtssp", "4 objectifs : douleur, reprise, déficits (contrôle moteur, proprio, mobilité, hanche), renforcement."),
    q("m47", "ttt", "Part du traitement attribuée à la gestion de la charge :", ["80 %"], ["10 %", "50 %", "100 %, rien d'autre ne compte"], "sp_mtssp", "Blaise et Dubois 2019 : une bonne quantification du stress mécanique = 80 % du traitement."),
    q("m48", "ttt", "Repos relatif dans le MTSS (plusieurs réponses) :", ["Stop temporaire de la vitesse, des intervalles et des sauts", "Souvent 4 à 6 semaines", "Douleur tolérée ≤ 2/10"], ["Arrêt total de toute activité physique"], "sp_mtssp", "Repos relatif = diminuer la charge, pas tout arrêter ; entraînement croisé."),
    q("m49", "ttt", "Activités d'entraînement croisé proposées (plusieurs réponses) :", ["Vélo", "Natation", "Course en piscine"], ["Sauts à la corde"], "sp_mtssf", "Moins de stress sur le tibia, condition physique maintenue."),
    q("m50", "ttt", "Ordre de progression de la charge chez le coureur :", ["Volume → intervalles → vitesse → dénivelé"], ["Dénivelé → vitesse → volume", "Vitesse → volume → intervalles", "Intervalles en premier"], "sp_mtssf", "Fiche pratique et diapo 18."),
    q("m51", "ttt", "Augmentation maximale habituelle du volume par semaine :", ["10 %"], ["50 %", "100 %", "1 %"], "sp_mtssf", "Jusqu'à 20-30 % si moins de 20 km/semaine (Damsted 2018)."),
    q("m52", "ttt", "Cadence de course conseillée :", ["Plus de 170 pas/min (+ 5 pas/min si environ 160)"], ["Moins de 120 pas/min", "Exactement 200 pas/min d'emblée", "La cadence n'a aucune importance"], "sp_mtssf", "À vitesse égale, augmenter la cadence diminue le stress mécanique et la force d'impact."),
    q("m53", "ttt", "Éléments d'une technique de course plus protectrice (plusieurs réponses) :", ["Courir sans bruit", "Attaque médio- ou avant-pied", "Changements progressifs"], ["Attaque talon marquée et foulée allongée"], "sp_mtssp", "Plus des chaussures plus légères et une cadence plus haute."),
    q("m54", "ttt", "Notes du cours : seules variables à changer directement chez un coureur :", ["La cadence et courir en faisant « moins de bruit »"], ["La longueur des jambes", "Le sexe et l'âge", "La marque des chaussettes"], "sp_mtssn", "Si les symptômes diminuent, on continue."),
    q("m55", "ttt", "Technique « clapping foot » :", ["Remettre du rythme sans charge en gardant l'impact avec le sol"], ["Taper dans les mains pendant la course", "Applaudir le patient pour le motiver", "Masser la voûte plantaire"], "sp_mtssn", "Intéressant même en phase très irritable (contrôle neuromusculaire)."),
    q("m56", "ttt", "« Piéger le cerveau » chez un coureur douloureux :", ["Le faire courir en arrière ou ajouter une double tâche"], ["Lui interdire de penser à sa douleur", "Augmenter fortement la vitesse", "Lui bander les yeux en sprint"], "sp_mtssn", "Le cerveau se concentre sur autre chose et la douleur diminue."),
    q("m57", "ttt", "Exercices simples de Lise pour la voûte plantaire (plusieurs réponses) :", ["Ramener un essuie avec les orteils", "Marcher en supination", "Fentes sur la pointe des pieds"], ["Course en descente rapide"], "sp_l2311", "Peu de matériel ; renforcer la voûte et le mollet."),
    q("m58", "ttt", "Progression en 6 étapes : après le renforcement sans charge puis avec charge, on introduit…", ["Les impacts : rebonds, sauts bipodaux puis unipodaux"], ["Le sprint maximal", "Les côtes et le fractionné", "Le match"], "sp_mtssp", "Puis course + marche, puis durée / distance / vitesse, puis accélérations et sport."),
    q("m59", "rts", "Le retour au sport dans le MTSS se fait :", ["Sur critères, pas sur délais"], ["Toujours à 6 semaines pile", "Dès que l'IRM est normale", "Quand le patient le décide seul"], "sp_mtssf", "Chaque phase est une porte franchie si les critères sont validés."),
    q("m60", "rts", "Porte pour autoriser la course :", ["Sauts unipodaux sur place indolores"], ["Douleur ≤ 8/10 à la marche", "IRM normale", "Avoir attendu 3 semaines"], "sp_mtssf", "C'est le critère le plus utilisé pour autoriser la course."),
    q("m61", "rts", "Porte de la phase 2 (marche) :", ["30 à 45 min de marche rapide indolore"], ["5 min de marche lente", "1 h de course", "Sauts sur une jambe"], "sp_mtssf", "Puis test d'impact."),
    q("m62", "rts", "Critère clinique n°1 du retour au sport :", ["La réponse à 24 h (pas de douleur accrue le lendemain)"], ["La douleur pendant l'échauffement", "Le poids du patient", "La couleur de la peau"], "sp_mtssf", "Douleur accrue le lendemain = retour à l'étape précédente."),
    q("m63", "rts", "Calcul du LSI :", ["Côté atteint ÷ côté sain × 100"], ["Côté sain ÷ côté atteint × 100", "Côté atteint − côté sain", "Moyenne des deux côtés"], "sp_mtssp", "Limb symmetry index ; objectif ≥ 90 %."),
    q("m64", "rts", "Règles de la reprise de la course (plusieurs réponses) :", ["Un jour sur deux au début", "+ 1 palier après 2 séances sans symptômes", "Jamais volume et intensité la même semaine"], ["Commencer par les côtes"], "sp_mtssf", "Ordre : volume → fréquence → intensité → terrain (côtes en dernier)."),
    q("m65", "rts", "Durée approximative pour atteindre 25-30 min de course continue (alternance marche / course) :", ["Environ 6 semaines"], ["2 jours", "1 an", "24 heures"], "sp_mtssp", "Diapo 26."),
    q("m66", "rts", "Limites des tests de retour au sport du MTSS (plusieurs réponses) :", ["Aucun test validé spécifiquement pour le MTSS", "Le LSI peut tromper si le côté sain s'est affaibli", "Réussir en salle ne garantit pas la tolérance sur le terrain"], ["Les tests sont tous parfaitement validés"], "sp_mtssp", "Seuils issus du LCA ou de consensus d'experts ; suivi à J+1."),
    q("m67", "rts", "Test de course sur tapis : protocole", ["2 min à 7,5 km/h puis la plus longue distance à 10 km/h tant que l'EVA reste sous 4/10"], ["6 min à vitesse maximale", "Course jusqu'à 8/10 de douleur", "10 min de marche en pente"], "sp_mtssp", "On note les mètres parcourus à 10 km/h et on compare d'une séance à l'autre."),
    q("m68", "rts", "Tests de retour pour un sport de saut (plusieurs réponses) :", ["CMJ", "Drop jump", "Sauts horizontaux avec LSI ≥ 90 %"], ["Test de Lachman"], "sp_mtssp", "Pour les sports pivots : agilité, sprints répétés."),
    q("m69", "rts", "Sportif « trop confiant » au retour :", ["Risque de reprendre trop vite et de récidiver"], ["Aucun risque", "Il faut l'arrêter définitivement", "Il progresse toujours plus vite sans risque"], "sp_mtssp", "Attention aux deux extrêmes : trop confiant et trop craintif."),
    q("m70", "edu", "Métaphore éducative du MTSS :", ["Le récipient (charge) et le robinet (réparation : sommeil, alimentation)"], ["Le thermostat et le radiateur", "La batterie et le chargeur uniquement", "Le moteur et le frein à main"], "sp_mtssf", "Réduire le robinet (activité irritante), ouvrir la réparation."),
    q("m71", "edu", "Prévention des récidives (plusieurs réponses) :", ["Charge progressive", "Continuer le renforcement après le retour", "Chaussures et surface adaptées", "Récupération, sommeil, hydratation"], ["Arrêter le renforcement dès le retour"], "sp_mtssf", "Patient acteur.")
  );
  mtss.patients.push(
    { id: "sp_p_mtss24", nom: "Coureuse de 24 ans · MTSS gauche, prépare un semi-marathon (cas de la présentation)", origine: "cours", src: "sp_mtssp", desc: "Volume + 40 % en 3 semaines ; douleur diffuse sur 7 cm ; pas de douleur la nuit ; saut unipodal possible (EVA 3/10) ; heel raise 14 contre 26.", attrs: { douleurs: [{ zone: "molletG", type: "mecanique", eva: 3 }] } },
    { id: "sp_p_mtssl", nom: "Athlète (sprint, fond) · « périostite » tibiale bilatérale (notes de Lise, 2023)", origine: "cours", src: "sp_l2311", desc: "Douleur depuis 2-3 mois en course ; nouvel entraîneur, séances plus dures, fatigue ; continue malgré la douleur.", attrs: { douleurs: [{ zone: "molletD", type: "mecanique" }, { zone: "molletG", type: "mecanique" }], fatigue: true } },
    { id: "sp_p_mtssfx", nom: "Coureur de 35 ans · douleur tibiale focale et nocturne (cas d'entraînement)", origine: "invente", src: "sp_mtssf", desc: "Point douloureux de 2 cm au tiers distal du tibia droit, douleur la nuit, saut unipodal impossible.", attrs: { douleurs: [{ zone: "molletD", type: "mecanique", eva: 6 }] } },
    { id: "sp_p_mtssre", nom: "Danseuse de 19 ans · MTSS récidivant, reprise (cas d'entraînement)", origine: "invente", src: "sp_mtssp", desc: "2e épisode ; règles irrégulières et perte de poids ; Hooper 22/28 ; phase de reprise à organiser.", attrs: { douleurs: [{ zone: "molletD", type: "mecanique", eva: 2 }], fatigue: true } }
  );
  mtss.cas.push(
    CAS({ id: "sp_c_mtss24", origine: "cours", src: ["sp_mtssp", "sp_mtssf"], patient: "sp_p_mtss24", titre: "Coureuse de 24 ans qui prépare un semi-marathon (cas de la présentation MTSS)",
      fiche: "Coureuse de 24 ans, prépare un semi-marathon. Douleur à l'effort au bord médial du tibia gauche. Seules les données de la diapo 14 sont connues : les autres réponses sont indiquées « non précisé ».",
      anam: [
        ["Avez-vous changé votre entraînement récemment (volume, intensité, fréquence) ?", "Oui : volume + 40 % depuis 3 semaines (préparation du semi-marathon). C'est le déclencheur.", 1],
        ["Où est la douleur : diffuse ou sur un point précis ?", "Diffuse, le long du bord médial du tibia (palpation douloureuse sur 7 cm).", 1],
        ["Avez-vous mal la nuit ou au repos ?", "Non : pas de douleur la nuit ni au repos.", 1],
        ["Sensation d'étau, fourmillements, pied froid ?", "Non précisé dans le cas : question indispensable (loges, vaisseaux, nerfs).", 1],
        ["Antécédents de MTSS, règles, poids ?", "Non précisé dans le cas : question indispensable (récidive, RED-S).", 1],
        ["Quand la douleur apparaît-elle pendant l'effort, et après ?", "Non précisé (à l'effort) : utile pour suivre l'évolution.", 2],
        ["Sommeil, alimentation, récupération ?", "Non précisé : utile (robinet de la réparation).", 2],
        ["Objectif sportif et date de la course ?", "Le semi-marathon : utile pour la planification (calendrier = frein possible).", 2],
        ["Avez-vous eu une radio ?", "Pas utile pour décider : le diagnostic est clinique.", 3],
        ["Quelle est votre couleur préférée de chaussures ?", "Hors sujet.", 3]
      ],
      bil: [
        ["Douleur (EVA, horaire, évolution)", "Douleur d'effort, pas de douleur nocturne ni au repos.", true],
        ["Sauts unipodaux sur place", "Possibles, EVA 3/10 : tolérance à l'impact partielle, plaide pour un MTSS.", true, ["sp_hopimpact"]],
        ["Heel raise unipodal", "14 répétitions à gauche contre 26 à droite : déficit d'endurance du mollet gauche.", true, ["sp_heelraise"]],
        ["Palpation du bord postéro-médial du tibia", "Douloureuse sur 7 cm (≥ 5 cm) : MTSS.", true, ["sp_palpmtss"]],
        ["MTSS score", "Pour quantifier et suivre (valeur non donnée dans le cas).", true, ["sp_mtssscore"]],
        ["WBLT et navicular drop", "Si besoin (non donnés) : flexion dorsale et affaissement de l'arche.", true, ["lunge", "sp_navdrop"]],
        ["IRM", "Pas indiquée : pas de drapeau rouge, tableau typique.", false],
        ["Test de Lachman", "Hors sujet (genou, LCA).", false, ["lachman"]]
      ],
      choix: [
        ["Hypothèse et décision", "Coche les propositions justes.", [
          ["Scénario A : MTSS, on traite tout de suite sans imagerie", true, "Douleur diffuse ≥ 5 cm, saut possible, pas de drapeau rouge."],
          ["Le déclencheur probable est la hausse de 40 % du volume en 3 semaines", true, "La hausse brutale de charge est le facteur n°1."],
          ["Il faut une IRM avant de commencer la kiné", false, "Diagnostic clinique fiable ; IRM seulement si doute de fracture."],
          ["Fracture de fatigue probable car le saut est un peu douloureux", false, "Le saut est POSSIBLE (3/10) : c'est le saut impossible qui fait suspecter une fracture."],
          ["La cible principale du renforcement est l'endurance du mollet gauche", true, "Heel raise 14 contre 26."]
        ], "sp_mtssp"],
        ["Objectifs", "Coche les objectifs justes.", [
          ["CT : vie quotidienne indolore, douleur à l'effort ≤ 2/10, éducation à la charge", true, "Repos relatif et éducation."],
          ["CT : maintenir la condition physique par l'entraînement croisé", true, "Vélo, natation, course en piscine."],
          ["MT : heel raise symétrique et sauts unipodaux indolores", true, "Portes vers la course."],
          ["LT : courir le semi-marathon prévu coûte que coûte à la date fixée", false, "On reprend sur critères, pas sur délais : la date peut devoir être revue."],
          ["LT : retour à la course intense sur critères et prévention de la récidive", true, "LSI ≥ 90 %, 30 min de course J+1 compris, pas d'appréhension."]
        ], "sp_mtssf"],
        ["Traitement", "Coche les éléments adaptés.", [
          ["Repos relatif : stop vitesse, intervalles et sauts 4 à 6 semaines, douleur ≤ 2/10", true, "Recommandation de la présentation (Johnson et Stephen)."],
          ["Montées sur pointe unipodales au métronome, genou tendu et fléchi, sans puis avec charge", true, "Cible : endurance du triceps sural et du soléaire."],
          ["Renforcement du pied, de la voûte, du tibial postérieur, de la hanche et du tronc", true, "Selon le maillon faible."],
          ["Reprise : volume + 10 % par semaine maximum, puis intervalles, vitesse, dénivelé", true, "Ordre de progression."],
          ["Cadence augmentée progressivement (+ 5 pas/min), courir sans bruit", true, "Technique plus protectrice."],
          ["Arrêt complet de toute activité physique pendant 3 mois", false, "Le repos est relatif ; l'os a besoin d'une charge dosée pour se remodeler."],
          ["Augmenter en même temps le volume et l'intensité pour rattraper le retard", false, "Jamais volume et intensité la même semaine."]
        ], "sp_mtssf"]
      ],
      corr: `<p><b>Conclusion de la présentation</b> : scénario A (MTSS), rééducation sans imagerie ; repérer la hausse brutale de charge (+ 40 %) ; le saut à 3/10 montre une tolérance partielle à l'impact ; le heel raise chiffre objectivement la faiblesse du soléaire (14 à gauche contre 26 à droite) → <b>cible : endurance du mollet</b>.</p>
<p><b>Plan</b> : éducation (récipient et robinet), repos relatif + entraînement croisé, renforcement progressif (6 étapes), puis 5 portes de retour au sport (marche 30-45 min → sauts indolores → course 1 jour sur 2 jusqu'à 30 min, J+1 compris → sport). Réévaluer avec le MTSS score, le test sur tapis, le heel raise et le WBLT.</p>
<p class="small">Les éléments « non précisés » de l'anamnèse ne sont pas dans le cas du cours : ce sont les questions à poser.</p>` }),
    CAS({ id: "sp_c_mtssl", origine: "cours", src: ["sp_l2311"], patient: "sp_p_mtssl", titre: "Athlète avec « périostite » tibiale bilatérale (notes de Lise, 23/11/2023)",
      fiche: "Jeune athlète (sprint, musculation, fond), douleur aux deux tibias depuis 2-3 mois, apparue doucement pendant la course. Données des notes de Lise.",
      anam: [
        ["Comment et quand la douleur est-elle apparue ?", "Il y a 2-3 mois, tout doucement, pendant la course à pied.", 1],
        ["Qu'est-ce qui a changé dans l'entraînement ?", "Nouvel entraîneur, entraînements plus difficiles ; fatigue qui dure jusqu'au lendemain.", 1],
        ["Continuez-vous à vous entraîner ?", "Oui, malgré la douleur, qui ne fait qu'empirer.", 1],
        ["Quels sports et combien de séances ?", "Sprint, musculation, fond, depuis longtemps ; 4 séances par semaine + stages.", 1],
        ["Douleur la nuit ou au repos ?", "Non : douleur au début de l'effort, diminue après l'échauffement, revient après le sport ; calmée par le repos.", 1],
        ["Antécédents, médicaments, première fois ?", "RAS ; première fois et premier passage chez le kiné ; aucun médicament.", 2],
        ["Sommeil, hydratation, tabac, alcool ?", "Dort bien mais fatigué le matin par l'entraînement de la veille ; hydratation correcte ; ni tabac ni alcool.", 2],
        ["Moral et objectifs ?", "Très bon moral ; veut diminuer la douleur pour continuer à s'entraîner (ça le gêne trop dans sa course).", 1],
        ["Avez-vous un jardin ?", "Sans rapport (cette information des notes concerne une autre patiente).", 3]
      ],
      bil: [
        ["Constat d'attitude", "Arrive en marchant, souriant et motivé.", true],
        ["Douleur", "Mécanique, au début de l'effort, diminue à l'échauffement, revient après le sport.", true],
        ["Musculaire : heel raise au métronome", "Reproductible ; normalement ça « brûle » vers 30-40 répétitions ; bien moins = faiblesse.", true, ["sp_heelraise"]],
        ["Endurance des tibiaux antérieur et postérieur (kettlebell)", "Proposé par Lise pour l'endurance.", true],
        ["Extensibilité", "Tibial postérieur un peu douloureux ; chaîne postérieure, quadriceps, adducteurs pour une idée globale.", true],
        ["Palpation (pas en premier)", "Tibial antérieur tonique mais non douloureux ; bord du tibia très douloureux.", true, ["sp_palpmtss"]],
        ["Fonctionnel : sauts unipodaux", "Gros sportif : directement en unipodal ; sa douleur apparaît au bout de 15 sauts ; observer l'axe du genou.", true, ["sp_hopimpact"]],
        ["Bilan morpho-statique", "Pas utile ici.", false],
        ["Bilan articulaire", "Pas utile ici.", false],
        ["Contraction isométrique", "Pas forcément utile ici (plutôt pour une tendinopathie).", false]
      ],
      choix: [
        ["Raisonnement", "Coche les propositions justes.", [
          ["Concept biomécanique : on est dans une surcharge", true, "Conclusion des notes."],
          ["La fatigue jusqu'au lendemain et le nouvel entraîneur sont des éléments de surcharge", true, "Récupération insuffisante, charge augmentée."],
          ["Il faut continuer à s'entraîner autant pour « s'habituer »", false, "La douleur empire : il faut diminuer la charge."],
          ["La palpation doit être faite en tout premier", false, "Elle recrée la douleur d'emblée."]
        ], "sp_l2311"],
        ["Traitement", "Coche les propositions des notes.", [
          ["Éducation : en parler à son coach (séances plus courtes, moins de répétitions)", true, "Éducation thérapeutique."],
          ["Passer de 4 à 3 séances par semaine pendant 2 semaines (idéal : 2)", true, "Diminution de la fréquence."],
          ["Remise en charge progressive", true, "Puis reprise sur critères."],
          ["Renforcement de la voûte : ramener un essuie avec les orteils", true, "Exercice simple, peu de matériel."],
          ["Marcher en supination, sur la pointe des pieds, fentes sur la pointe", true, "Renforcement du pied et du mollet."],
          ["Immobilisation plâtrée des deux jambes", false, "Jamais proposé ; le repos est relatif."]
        ], "sp_l2311"]
      ],
      corr: `<p><b>Corrigé (notes de Lise)</b> : surcharge (nouvel entraîneur, fatigue, entraînement maintenu malgré la douleur). Bilan centré sur la douleur, le musculaire en endurance (heel raise au métronome, tibiaux au kettlebell), l'extensibilité et le fonctionnel (sauts unipodaux : douleur au 15e saut). Traitement : éducation (coach), baisse de la fréquence, remise en charge progressive, renforcement de la voûte et du mollet avec peu de matériel.</p>
${W("Les notes de Lise mélangent « il » et « elle » et contiennent un paragraphe d'une autre patiente (conduite après 90° de flexion, jardin) : il n'a pas été repris. Elles parlent aussi de la « crête tibiale », alors que le cours 2026 place la douleur sur le bord postéro-médial (voir Remarques MSP).")}` }),
    CAS({ id: "sp_c_mtssfx", origine: "invente", src: ["sp_mtssf", "sp_mtssp"], patient: "sp_p_mtssfx", titre: "Douleur tibiale focale et nocturne : MTSS ou fracture ? (cas d'entraînement)",
      fiche: "Cas inventé à partir de la fiche pratique : coureur de 35 ans, passé de 2 à 4 sorties par semaine depuis 1 mois ; douleur au tiers distal du tibia droit.",
      anam: [
        ["Hausse récente de la charge ?", "Oui : de 2 à 4 sorties par semaine depuis 1 mois.", 1],
        ["Douleur diffuse ou point précis ?", "Un point précis qu'il montre du doigt.", 1],
        ["Douleur la nuit ou au repos ?", "Oui, elle le réveille.", 1],
        ["Étau, fourmillements, pied froid ?", "Non.", 1],
        ["Fièvre, perte de poids ?", "Non.", 1],
        ["Peut-il marcher normalement ?", "Oui, avec une gêne.", 1],
        ["Musique écoutée en courant ?", "Hors sujet.", 3]
      ],
      bil: [
        ["Douleur", "EVA 6/10, présente la nuit : drapeau rouge.", true],
        ["Palpation du bord du tibia", "Zone de 2 cm très douloureuse (moins de 5 cm).", true, ["sp_palpmtss"]],
        ["Sauts unipodaux sur place", "Impossibles à droite.", true, ["sp_hopimpact"]],
        ["Course sur tapis pour mesurer la distance", "À ne pas faire : on arrête les impacts.", false, ["sp_tapis"]],
        ["Heel raise au maximum jusqu'à la douleur", "Pas prioritaire tant que la fracture n'est pas écartée.", false]
      ],
      choix: [
        ["Décision", "Coche les conduites justes.", [
          ["Scénario B : fracture de fatigue suspectée", true, "Point précis, douleur nocturne, saut impossible."],
          ["Arrêt strict des impacts", true, "Fiche pratique, scénario B."],
          ["Décharge partielle si la marche est douloureuse", true, "Fiche pratique."],
          ["Orientation médicale pour une IRM", true, "Examen de référence ; la radio est souvent normale au début."],
          ["Continuer à courir en diminuant de 10 %", false, "On ne court pas sur une fracture de fatigue suspectée."],
          ["Rassurer : la règle des 5 cm exclut toujours une fracture", false, "Une fracture peut donner une zone jusqu'à 10 cm (Milgrom 2021) ; ici c'est l'inverse : zone focale."]
        ], "sp_mtssf"]
      ],
      corr: `<p>Point précis (moins de 5 cm), douleur nocturne, saut unipodal impossible : <b>fracture de fatigue jusqu'à preuve du contraire</b> → arrêt des impacts, décharge partielle si besoin, médecin et IRM. Le cours 1 rappelle qu'on ne continue pas à courir sur une fracture de fatigue : trouver une autre activité cardio-vasculaire (vélo, natation) et évaluer le vécu psychologique (la course peut être une addiction).</p>` }),
    CAS({ id: "sp_c_mtssre", origine: "invente", src: ["sp_mtssp", "sp_mtssf", "sp_mtssn"], patient: "sp_p_mtssre", titre: "MTSS récidivant chez une danseuse : organiser la reprise (cas d'entraînement)",
      fiche: "Cas inventé à partir du cours : danseuse de 19 ans, 2e MTSS droit ; après 5 semaines de repos relatif, plus de douleur au quotidien ; heel raise 20 contre 25.",
      anam: [
        ["Antécédent de MTSS ?", "Oui, il y a 1 an (risque × 3,7).", 1],
        ["Règles, poids ?", "Règles irrégulières, perte de poids récente : penser au déficit énergétique (RED-S).", 1],
        ["Sommeil, stress, courbatures (Hooper) ?", "Hooper 22/28 : au-dessus du seuil de 21 cité dans le cours.", 1],
        ["Douleur au repos, la nuit, au quotidien ?", "Plus aucune.", 1],
        ["Calendrier : spectacle prévu ?", "Un gala dans 6 semaines.", 2]
      ],
      bil: [
        ["Palpation", "Peu douloureuse.", true, ["sp_palpmtss"]],
        ["Heel raise unipodal", "Indolore ; 20 contre 25 répétitions (LSI 80 %).", true, ["sp_heelraise"]],
        ["Marche rapide 30-45 min", "Indolore.", true],
        ["Sauts unipodaux sur place", "Indolores.", true, ["sp_hopimpact"]],
        ["MTSS score", "En nette baisse.", true, ["sp_mtssscore"]],
        ["Questionnaire de Hooper", "22/28.", true, ["sp_hooper"]]
      ],
      choix: [
        ["Décisions", "Coche les propositions justes.", [
          ["Les portes « marche » et « impact » sont franchies : la course peut commencer", true, "30-45 min de marche rapide et sauts indolores."],
          ["Course un jour sur deux, alternance marche / course, + 1 palier après 2 séances sans symptômes", true, "Phase 4."],
          ["LSI de 80 % au heel raise : le retour au sport complet n'est pas encore validé", true, "Critère : LSI ≥ 90 %."],
          ["Hooper 22/28 et signes de déficit énergétique : en parler et orienter si besoin", true, "Risque de surcharge et frein à la guérison (RED-S)."],
          ["Reprendre la danse complète tout de suite pour le gala", false, "Sur critères, pas sur délais."],
          ["Augmenter le volume et l'intensité la même semaine pour gagner du temps", false, "Jamais en même temps."]
        ], "sp_mtssf"]
      ],
      corr: `<p>On applique les <b>portes</b> : phases 1 à 3 validées → phase 4 (course progressive, 1 jour sur 2, J+1). Le LSI de 80 % au heel raise impose de poursuivre le renforcement avant le retour complet (LSI ≥ 90 %). Antécédent, déficit énergétique et Hooper élevé : facteurs de récidive et de lenteur → éducation (récipient et robinet), dialogue, avis médical si nécessaire. Attention au calendrier (gala) : frein cité dans le cours.</p>` })
  );

  // ---------------------------------------------------------------------------------
  // FICHE : SYNDROME DES LOGES CHRONIQUE D'EFFORT (et douleur de jambe à l'effort)
  // ---------------------------------------------------------------------------------
  const loges = {
    id: "sp_loges", cell: "sport", titre: "Syndrome des loges chronique d'effort (SLCE) et douleur de jambe à l'effort : diagnostic différentiel, traitement, retour au sport", court: "Syndrome des loges",
    statut: "Fiche pratique et diaporama sport de novembre 2026 (présentations d'étudiants), plus deux pratiques simulées OTR 2024-25 sur la douleur de jambe à l'effort (21/11/2024 : étudiant MMA ; 14/11/2024 : traileuse, piste vasculaire). Pas de cas clinique de SLCE dans les CR 2026 : les cas typiques sont des cas d'entraînement.",
    resume: [
      "<b>SLCE</b> (syndrome des loges chronique d'effort) : hyperpression <b>réversible</b> dans une loge musculaire à fascia inextensible, provoquée par l'effort répété, avec ischémie transitoire ; les symptômes <b>disparaissent au repos</b>.",
      "<b>À ne pas confondre avec le syndrome AIGU</b> (traumatisme, fracture, écrasement, plâtre ou bandage serré, troubles de la coagulation) : <b>urgence chirurgicale</b>.",
      "<b>Mécanisme</b> : le muscle gonfle à l'effort (environ + 20 % de volume) → le fascia bloque l'expansion → compression capillaire → chute de la perfusion → hypoxie et douleur.",
      "<b>Profil</b> : 20-30 ans, sport d'endurance (course, trail, ski de fond, patinage, football, hockey) ou militaire ; <b>loge antérieure</b> de la jambe la plus touchée (puis latérale et postérieure profonde), souvent <b>bilatérale</b> ; délai moyen avant diagnostic : <b>28 mois</b>.",
      "<b>Clinique</b> : douleur, tension, paresthésies, perte de force à l'effort, au <b>même seuil</b> (durée, distance, intensité), qui disparaissent au repos ; <b>examen normal au repos</b> → il faut bilanter À L'EFFORT et reproduire le symptôme.",
      "<b>Tests</b> : test d'effort provocateur standardisé (tapis, pente et vitesse contrôlées) avec bilan neurologique avant et après ; test de Charlopain (150 flexions dorsales / plantaires) ; palper APRÈS l'effort. <b>Gold standard</b> : pression intracompartimentale par cathéter (médecin).",
      "<b>Diagnostic différentiel</b> : MTSS (douleur diffuse du bord médial du tibia, sans signe neuro ni vasculaire), artère poplitée piégée (souvent associée : y penser si la fasciotomie échoue), fracture de fatigue (focale, nocturne), tendinopathie, nerf, atteinte artérielle (index cheville / bras).",
      "<b>Urgence</b> : douleur intense au repos, loge très tendue et dure, pied pâle ou froid, déficit neurologique → orientation immédiate, fasciotomie à envisager <b>sous 6 h</b> (au-delà de 6-8 h : risque de nécrose irréversible).",
      "<b>Traitement conservateur d'abord</b> (65-69 % de succès sans chirurgie) : baisser le volume sous le seuil sans arrêt total ; suspendre fractionné, sprints, côtes et descentes ; <b>gait retraining</b> (attaque médio-pied, cadence + 5 à 10 %, foulée raccourcie) ; renforcement du triceps sural, stabilité cheville et bassin, gainage ; cross-training.",
      "<b>Piège du renforcement</b> : PAS d'endurance à haute répétition du tibial antérieur (reproduit la douleur) ; releveurs seulement à l'élastique léger, lentement.",
      "<b>Dosage</b> : + 10 % de volume maximum par semaine ; jamais volume et intensité ensemble ; 3-4 séances par semaine, au moins 48 h entre deux séances d'impact ; douleur ≤ 3/10, disparue en moins de 15 min, nulle à J+1 ; règle des 3 feux (vert, orange, rouge).",
      "<b>Réévaluer à 6-12 semaines</b> ; symptômes inchangés au même seuil après 3 mois bien conduits → discuter l'aponévrotomie (fasciotomie : 84 % de satisfaction, environ 80 % de reprise à 12 mois ; loge postérieure profonde plus lente).",
      "<b>Retour au sport sur critères</b> (aucun critère validé) : clinique, physique, fonctionnel (LSI ≥ 90 %), test d'effort sans symptôme au seuil habituel, psychologique (FAAM Sport, LEFS) ; décision partagée sportif, kiné, médecin du sport, chirurgien.",
      "<b>Cas 2024</b> : douleur de jambe à l'effort = penser tendon, vaisseau (index cheville / bras au repos ET à l'effort), nerf (Lasègue, Slump), loge ; le kiné ne fait ni radio ni mesure de pression, il oriente (écho-doppler dynamique, mesure de pression)."
    ],
    pro: [
      { id: "def", titre: "1. Définition, formes, mécanisme, épidémiologie, facteurs de risque", src: ["sp_logf", "sp_logd"], html: `
${T([["Nature", "Urgence médico-chirurgicale absolue", "Pathologie d'effort répétitif"], ["Déclencheur", "Traumatisme sévère ou effort extrême", "Effort répété"], ["Pression", "Élévation brutale et persistante", "Augmentation réversible à l'exercice"], ["Évolution", "Ischémie et nécrose rapide", "Disparition progressive des symptômes au repos"], ["Cible", "Tout blessé (fracture, écrasement, plâtre serré)", "Sportifs jeunes et actifs"]], ["", "Syndrome AIGU (SLA)", "Syndrome CHRONIQUE d'effort (SLCE)"])}
<p><b>Mécanisme en 4 temps</b> : 1) volume ↑ (afflux sanguin d'environ + 20 % à l'effort, ou hématome) ; 2) butée sur un fascia inextensible ; 3) ischémie (compression capillaire, hypoxie) ; 4) issue : régression au repos (chronique) ou cercle vicieux nécrotique (aigu).</p>
${T([["Aigu traumatique", "Hyperpression brutale après un traumatisme", "Urgence vitale / fonctionnelle"], ["Aigu d'effort", "Apparition aiguë après un effort extrême", "Urgence médico-chirurgicale"], ["Chronique d'effort", "Hyperpression réversible à l'arrêt", "Pathologie chronique invalidante"]], ["Type évolutif", "Caractéristiques", "Gravité"])}
<p><b>Épidémiologie du SLCE</b> : 20-30 ans (hommes et femmes) ; loge antérieure la plus fréquente, puis latérale et postérieure profonde (Campano 2016) ; atteinte bilatérale fréquente ; délai moyen de diagnostic de 28 mois (Davis 2013). Sports exposés : course et trail (impacts répétés), football et hockey (sprints, changements de direction), patinage et ski (sollicitation soutenue), motocross (avant-bras : prise prolongée sur le guidon) ; militaires.</p>
${T([["Entraînement : hausse brutale du volume ou de l'intensité, sollicitations répétées sans récupération", "Traumatisme : fracture, écrasement musculaire, contusion directe"], ["Anatomie : fascia peu compliant, hypertrophie", "Hémorragie : hématome, œdème post-traumatique"], ["Biomécanique : foulée, répartition des contraintes (facteurs POTENTIELS, pas des causes démontrées)", "Compression : plâtre ou bandage trop serré ; coagulation : troubles hémorragiques, anticoagulants"]], ["Facteurs du SLCE (chronique)", "Facteurs du SLA (aigu)"])}` },
      { id: "grav", titre: "2. Gravité, urgence, évolution et pronostic", src: ["sp_logd", "sp_logf"], html: `
<p><b>Syndrome aigu : seuil critique</b> (diaporama) : ΔP = PAD − PIC ≤ 30 mmHg, avec PAD = pression artérielle diastolique et PIC = pression intracompartimentale. Complications : contracture de Volkmann, nécrose, rhabdomyolyse.</p>
<p><b>La gravité dépend</b> de l'importance de l'élévation de la pression, de la durée de l'ischémie, du nombre de loges atteintes, de l'atteinte musculaire et nerveuse, et du délai avant la décompression chirurgicale.</p>
${T([["0 à 3 h", "Perturbations cellulaires réversibles"], ["3 à 6 h", "Progression des lésions neuromusculaires"], ["Au-delà de 6 à 8 h", "Risque majeur de nécrose irréversible"]], ["Syndrome aigu : délai", "Conséquence"])}
<p>Action dans l'aigu : fasciotomie urgente dès la douleur à l'étirement.</p>
<p><b>Évolution du SLCE</b> (en mois) : douleur à seuil d'effort fixe → apparition plus précoce et plus intense → arrêt forcé de l'activité ; 28 mois d'errance diagnostique en moyenne.</p>
${T([["Ancienneté des symptômes", "Une symptomatologie prolongée peut diminuer les chances de succès"], ["Nombre de loges atteintes", "Les atteintes multicompartimentales ont des résultats moins favorables"], ["Localisation", "La loge postérieure profonde a un pronostic moins favorable"], ["Type de sport", "Les contraintes du sport influencent la reprise"], ["Niveau sportif initial", "Le retour au niveau antérieur n'est pas toujours obtenu"], ["Qualité de la rééducation", "Une reprise progressive et adaptée est importante"], ["Complications chirurgicales", "Cicatrices, hématomes, lésions nerveuses ou récidives peuvent limiter la reprise"]], ["Facteur", "Influence sur le pronostic"])}
<p><b>Chiffres</b> : 65-69 % de succès sans chirurgie (fiche) ; après fasciotomie, 84 % de satisfaction et environ 80 % de reprise à 12 mois (Campano 2016 ; plus lent pour la loge postérieure profonde) ; aucun critère objectif de retour validé (Gawel 2024) ; durée moyenne de prise en charge d'environ 145 jours (Zimmermann 2019).</p>
${W("Le diaporama écrit aussi « 66 % de succès clinique global (Campano 2016) » sous le titre « satisfaction post-op », alors que la fiche donne 65-69 % de succès SANS chirurgie : chiffre à préciser avec ton prof (voir Remarques MSP).")}` },
      { id: "anam", titre: "3. Anamnèse : questions clés", src: ["sp_logf", "sp_logd", "o2111", "sp_o1411"], html: `
<p><b>Y penser</b> : jeune sportif intensif d'endurance ; douleur, fourmillements, engourdissements (présentation variée) qui apparaissent et augmentent au fur et à mesure de l'effort et disparaissent à l'arrêt.</p>
${UL(["<b>Charge</b> : hausse récente du volume ou de l'intensité, changement de terrain ou de chaussures ?",
"<b>Seuil</b> : douleur, tension, fourmillements ou perte de force à l'effort, apparaissant toujours au <b>même seuil</b> (durée, distance, intensité) ? Disparition au repos, <b>en combien de temps</b> ? Un ou deux côtés ?",
"<b>Errance diagnostique</b> : traitements et examens déjà faits (fréquente : 28 mois en moyenne) ?",
"<b>Signes d'alerte</b> : douleur au repos ou la nuit, pied froid ou pâle, faiblesse persistante ?",
"<b>Diagnostic différentiel</b> (pratique simulée 2024) : essoufflement, antécédents cardiaques familiaux (piste vasculaire) ; « est-ce que ça ressemble à une crampe ? » ; l'étirement réveille-t-il la douleur ? ; que se passe-t-il pendant les périodes sans entraînement ? ; réveil nocturne ?",
"<b>Hygiène de vie</b> : tabac (lien avec les pathologies vasculaires, CR 14/11/2024), sommeil, hydratation ; chaussures et semelles ; latéralité et pied d'appel."])}` },
      { id: "bilans", titre: "4. Bilans : reproduire le symptôme à l'effort", src: ["sp_logf", "sp_logd", "o2111"], html: `
<p><b>Règle n°1 : l'examen au repos est normal.</b> Ne pas conclure sur un repos normal ; refaire le bilan neurologique (paresthésies, sensibilité, force) <b>avant et après l'effort</b>.</p>
${T([
["Bilan fonctionnel à l'effort", "Reproduire le symptôme en analysant l'effort qui le déclenche (tapis, pente, vitesse) ; noter le temps ou la distance d'apparition et l'EVA.", "Indispensable (test d'effort provocateur standardisé)."],
["Test de Charlopain", "150 flexions dorsales / plantaires : reproduit-on les symptômes de la loge antérieure ?", "Test cité dans le diaporama."],
["Palpation des loges", "APRÈS l'effort (pas au repos, CR 2024) : loge dure ? sensation de crampe ? Variante du CR 2024 : effort avec un manchon de compression (si la douleur arrive plus vite, penser aux loges).", "Oriente."],
["Analyse de la technique", "Foulée, geste sportif (vidéo 2D) ; recherche d'une surcharge musculaire.", "Cible du gait retraining."],
["Force", "Isocinétisme ou dynamomètre, ratio quadriceps / ischio-jambiers, si l'analyse l'oriente ; endurance des fléchisseurs plantaires (montées sur pointe).", "Suivi et retour au sport."],
["Amplitudes", "Flexion dorsale de cheville en fente (WBLT).", "Critère physique du retour."],
["Gold standard (médecin)", "Mesure de la pression intracompartimentale par cathéter (critères de Pedowitz) ; CR 2024 : « PIM » (pression intramusculaire) mesurée à l'effort.", "Pas un bilan kiné : on oriente."]
], ["Bilan", "Comment", "Intérêt"])}
<p><b>Conseils du CR 2024</b> : dès qu'un problème est localisé au membre inférieur, tester debout en appui unilatéral ; sécuriser le patient (face à un mur ou une table, reproductible) ; tester le côté sain d'abord ; pour reproduire une douleur qui n'arrive qu'avec la charge, répéter la contraction en augmentant l'amplitude.</p>` },
      { id: "diff", titre: "5. Diagnostic différentiel et décision (3 scénarios)", src: ["sp_logf", "sp_logd", "sp_o1411", "o2111"], html: `
${T([["MTSS (périostite)", "Douleur diffuse sur le bord médial du tibia, de type mécanique, sans signe neurologique ni vasculaire, parfois persistante après l'effort."], ["Artère poplitée piégée", "Même terrain (athlètes jeunes), douleur d'effort, crampes, paresthésies ; souvent ASSOCIÉE au SLCE : y penser si la fasciotomie est inefficace."], ["Fracture de fatigue", "Douleur focale, nocturne, intolérance aux impacts."], ["Tendinopathie, atteinte nerveuse", "Douleur tendineuse ou brûlure, tableau atypique : avis médical."], ["Atteinte artérielle (AOMI)", "CR 14/11/2024 : crampes, paresthésies, arrêt de l'effort en montée ; mesurer la pression ou les pouls avant et après l'effort (index cheville / bras) ; les symptômes s'estompent vite quand la pression redescend, alors que dans les loges la loge est dure et la récupération plus lente (parfois douleur le lendemain)."], ["Claudication du canal lombaire étroit", "CR 14/11/2024 : symptômes souvent bilatéraux, majorés en extension du tronc, soulagés en flexion."]], ["Pathologie", "Ce qui distingue"])}
${T([["A. SLCE probable", "Sportif jeune, symptômes à seuil reproductible, disparition au repos, examen normal", "Prise en charge conservatrice en 1re intention, réévaluation à 6-12 semaines"], ["B. Doute diagnostique", "Tableau atypique, douleur persistante, signes vasculaires", "Avis médical, reprendre le diagnostic différentiel"], ["C. Urgence", "Douleur intense au repos, loge très tendue et dure, pied pâle ou froid, déficit neurologique", "Orientation immédiate, fasciotomie à envisager sous 6 h"]], ["Hypothèse", "Éléments", "Conduite"])}
<p><b>Orienter</b> (médecin du sport, chirurgien) si les symptômes sont inchangés au même seuil après 6-12 semaines bien conduites, en cas de paresthésies ou d'échec du conservateur.</p>` },
      { id: "obj", titre: "6. Diagnostic kiné et objectifs", src: ["sp_logd", "sp_logf"], html: `
<p><b>Les 5 cibles cliniques mesurables à l'effort</b> (diaporama ; l'examen est normal au repos) :</p>
${T([["1. Reculer les symptômes", "Temps ou distance avant la douleur, EN en test standardisé", "Établi"], ["2. Réduire la contrainte mécanique", "Cadence, attaque du pied, longueur de foulée (vidéo)", "Établi"], ["3. Maintenir la condition physique", "Séances de vélo ou de natation tolérées, force du mollet", "Discuté"], ["4. Décider à temps d'orienter", "Réévaluation à 6 et 12 semaines (65-69 % de succès sans chirurgie)", "Établi"], ["5. Rendre le patient autonome", "Carnet de suivi tenu, règles de gestion comprises", "Discuté"]], ["Objectif", "Indicateur", "Preuve"])}
${T([["Court terme", "Éduquer (comprendre la loge, ne jamais « passer au travers ») ; moduler la charge sous le seuil ; apprendre la nouvelle foulée sur tapis ; maintenir la condition physique (vélo, natation)."], ["Moyen terme", "Reculer le seuil d'apparition (temps ou distance en hausse au test standardisé) ; automatiser la foulée (retrait du métronome) ; renforcer le triceps sural et la stabilité."], ["Long terme", "Retour au sport sur critères (test d'effort sans symptôme au seuil habituel, LSI ≥ 90 %, confiance) ; autonomie (carnet, règle des 3 feux) ; prévention."]], ["Terme", "Objectifs"])}` },
      { id: "ttt", titre: "7. Traitement : charge, gait retraining, renforcement, progression sur 6 semaines", src: ["sp_logd", "sp_logf"], html: `
<p><b>Deux piliers</b> : la charge et la technique de course (séances de 30 à 45 min).</p>
${UL(["<b>Moduler la charge</b> : baisser le volume hebdomadaire sous le seuil d'apparition, SANS arrêt total.",
"<b>Éviter les déclencheurs</b> : suspendre fractionné, sprints, accélérations, côtes et descentes.",
"<b>Gait retraining</b> : réduit la pression après la course (− 51 %, Diebal 2012) et augmente la distance parcourue (+ 43 %, Helmhout 2015).",
"<b>Cross-training toléré</b> : vélo (selle réglée), natation sans palmes intenses, aquajogging.",
"<b>Options médicales</b> : toxine botulique (− 60 % de pression) ou fasciotomie (environ 80 % de reprise)."])}
${T([["Attaque médio-pied", "Réduit le freinage excentrique tibial ; surveiller l'Achille et le mollet"], ["Cadence + 5 à + 10 %", "Métronome ciblant environ 180 pas/min pour réduire l'impact"], ["Foulée raccourcie", "Poser le pied sous le bassin (limiter l'overstriding)"], ["Posture engagée", "Tronc légèrement incliné, bassin stable, bras relâchés"]], ["Levier (sur tapis)", "Consigne"])}
${T([["Montées sur pointes", "3 × 12-15 (2 s de montée, 3 s de descente), genou tendu ET fléchi, 2-3 fois par semaine"], ["Releveurs (tibial antérieur)", "Élastique léger, 2-3 × 10-12, lentement ; STOP si brûlure ou tension de loge"], ["Stabilité cheville et bassin", "Éversion 2-3 × 12, squat unipodal, step-down, fentes, gainage"], ["Règle de sélection", "Pas d'endurance à haute répétition du tibial antérieur (reproduit la douleur)"], ["Mobilité et chaussage", "Traiter les raideurs objectivées ; drop cohérent ; le massage n'est pas curatif"]], ["Exercice", "Paramètres"])}
<p><b>4 règles d'or de dosage</b> : 3 à 4 séances maximum par semaine, au moins 48 h entre deux séances d'impact (protéger mollet et Achille) ; + 10 % de volume maximum, jamais volume et intensité ensemble ; douleur tolérée ≤ 3/10, gêne disparue en moins de 10-15 min après l'arrêt, nulle à J+1 ; 4-6 séances supervisées puis retrait progressif du métronome (Vogels 2022).</p>
${T([["Semaines 1-2 : apprendre", "Tapis 15-20 min : 1 min de foulée / 2-3 min de marche rapide (≤ 2-3/10) ; vélo 2-3 fois par semaine (30-45 min) ; mollet en isométrique et concentrique"], ["Semaines 3-4 : consolider", "20-30 min : 3-4 min de course / 1 min de récupération (+ 10 % par semaine si la récupération prend moins de 15 min) ; triceps sural unipodal excentrique (3 × 10-12) + gainage"], ["Semaines 5-6 et plus : automatiser", "30-45 min en continu, retrait du métronome, fartlek léger puis côtes douces ; pliométrie légère 2 fois par semaine + entretien 1-2 fois par semaine"]], ["Phase", "Contenu"])}
<p><b>Séance type de 40 min</b> : 5 min de carnet, 15 min de tapis et vidéo 2D, 15 min de renforcement, 5 min de consignes pour la maison.</p>
<p><b>Réévaluer sur 2 séances de suite</b> : test sur tapis constant (temps ou distance avant douleur en hausse) ; douleur en baisse d'au moins 2 points (ou ≤ 3/10), souple en moins de 15 min, 0 à J+1 ; scores SANE, GROC et PSFS en hausse, foulée tenue ; heel raise et dynamométrie corrects, aucun signe neurologique.</p>
${T([["Récupération de plus de 15 min ou douleur à J+1", "Réduire le volume de 20 à 30 % (1-2 séances)"], ["Douleur > 3/10 ou précoce", "Vérifier la technique, la fatigue, les chaussures"], ["Douleur du mollet ou de l'Achille", "Adapter l'attaque du pied et renforcer le triceps"], ["Paresthésies ou échec à 6-12 semaines", "Arrêt de la course et avis médical"]], ["Situation", "Ajustement"])}
<p><b>Douleur persistante</b> : 1) revoir le diagnostic (MTSS, fracture de fatigue, tendinopathie, artère poplitée, nerf) ; 2) réduire la charge globale (y compris le renforcement et les activités annexes : sport, travail) ; 3) ajuster la course (ralentir la transition vers l'avant-pied, revenir au médio-pied naturel) ; 4) après 6-12 semaines bien conduites (4-6 séances + domicile), orienter vers le médecin du sport ou le chirurgien ; 5) après fasciotomie : respecter les consignes (cicatrisation, œdème, appui), puis amplitudes, marche, force et course selon la tolérance.</p>` },
      { id: "rts", titre: "8. Retour au sport, confiance et prévention", src: ["sp_logd", "sp_logf"], html: `
<p><b>Sur critères, pas sur délais</b> : aucun critère objectif validé après un SLCE (Gawel 2024) → on valide plusieurs paramètres ENSEMBLE, étape par étape.</p>
${T([["Clinique", "Pas de douleur au repos ni à la palpation des loges, pas de déficit neuro-vasculaire (fourmillements, engourdissements)"], ["Physique", "Amplitudes complètes (flexion dorsale de cheville mesurée en fente en charge), endurance des fléchisseurs plantaires symétrique"], ["Fonctionnel", "Squats, fentes et sauts unipodaux sans compensation ni valgus dynamique, contrôle maintenu en fatigue ; LSI ≥ 90 %"], ["Spécifique", "Test d'effort provocateur standardisé (tapis, pente et vitesse contrôlées) sans tension dure, crampe ni paresthésie au seuil habituel"], ["Psychologique", "Peur de la récidive (kinésiophobie) : FAAM Sport, LEFS ; préparation psychologique : I-PRRS"]], ["Domaine", "Critères pour passer l'étape"])}
<p><b>Tests du sport</b> : sauts unipodaux (single hop, triple hop, crossover hop ; LSI ≥ 90 %), endurance des fléchisseurs plantaires (élévations unipodales jusqu'à la fatigue, hauteur de talon symétrique), analyse vidéo de la foulée ; mesure des pressions seulement si une récidive est suspectée.</p>
<p><b>Gestion de la charge</b> : un seul paramètre modifié par semaine (fréquence → durée → intensité ou dénivelé) ; surveillance après l'effort : raideur disparue en 15-30 min, pas de douleur à 1-2 h, pas de gonflement du mollet à 12-24 h ; récupération active ou sport porté (vélo, natation) dans les 48 h après une séance à fort impact.</p>
<p><b>Kinésiophobie</b> : la peur que la douleur revienne altère le contrôle moteur et favorise les compensations → exposition graduée : dépasser la durée ou le kilométrage où la douleur apparaissait avant le traitement.</p>
<p><b>Décision partagée</b> : sportif, kiné, médecin du sport, chirurgien si besoin. Feu vert : tests réussis sans symptômes, FAAM Sport et LEFS améliorés, pleine intensité tolérée, accord médical. <b>Limite du conservateur</b> : symptômes au même seuil après 3 mois de rééducation bien conduite (fascia trop inextensible) → discuter une aponévrotomie.</p>
<p><b>Prévenir</b> : + 5 à 10 % de cadence, foulée raccourcie, attaque médio- ou avant-pied (moins de sollicitation excentrique du tibial antérieur) ; échauffement progressif et long ; assouplissement régulier ; chaussage adapté.</p>` },
      { id: "edu", titre: "9. Éducation : carnet de suivi et règle des 3 feux", src: ["sp_logd", "sp_logf"], html: `
<p><b>La réussite dépend de l'adhésion à domicile.</b></p>
${T([["Feu VERT", "Gêne ≤ 3/10, disparue en moins de 15 min, 0 douleur à J+1", "Poursuivre le programme"], ["Feu ORANGE", "Douleur > 3/10, précoce, récupération lente ou douleur à J+1", "Réduire la séance (volume − 20 à 30 %), vérifier technique et chaussures, informer le kiné"], ["Feu ROUGE", "Paresthésies, faiblesse, douleur persistante, loge dure, pied froid", "Arrêt et avis médical (urgence)"]], ["Feu", "Signes", "Conduite"])}
${UL(["<b>Comprendre la loge</b> : loge inextensible, gonflement musculaire à l'effort, hausse de pression réversible au repos.",
"<b>Carnet de suivi</b> : durée, distance, allure, EN sur 10, minute d'apparition, récupération, cadence, attaque du pied, douleur à J+1.",
"<b>Règles d'hygiène</b> : ne jamais « passer au travers » ; cross-training toléré ; chaussures confortables et cohérentes ; reprise étalée."])}` },
      { id: "cas24", titre: "10. Deux pratiques simulées 2024 : douleur de jambe à l'effort", src: ["o2111", "sp_n2111", "sp_o1411"], html: `
<p><b>21/11/2024 : Mathis, 21 ans, MMA</b>. Douleur du mollet droit depuis 3-4 ans à la course, aux talons-fesses, montées de genoux, pas chassés, en dénivelé ; <b>pic de douleur à l'arrêt</b> (15-20 s) ; EVA 6/10 ; pas de douleur la nuit. Hypothèses : 1) tendinopathie (triade), 2) vasculaire (index cheville / bras au repos et à l'effort), 3) neurologique (force, sensibilité, Lasègue, Slump) ; bursite peu probable (pas de signe inflammatoire) ; début de syndrome des loges possible (pression intramusculaire à l'effort, palpation après l'effort) ; exostose (radio : pas pour le kiné). Résultats : palpation et étirement non douloureux ; montées sur pointe 60 à gauche contre 39 à droite (douleur 5/10) ; Lasègue et Slump négatifs ; index 1 au repos, <b>0,7 à l'effort</b> → <b>écho-doppler en dynamique</b> + mesure de pression pour ne pas passer à côté d'un syndrome des loges débutant. Plan du prof : contrôle moteur à droite, désensibiliser tibial postérieur et Achille, ischio-jambiers (hyperextension du genou), muscles intrinsèques du pied (sur la pointe des pieds, planche à l'espalier), interval training à 80 %.</p>
<p><b>14/11/2024 : traileuse de 26 ans</b> envoyée pour une « tendinopathie patellaire » : en trail (montées) après 4-5 km, coups de poignard dans le tendon rotulien, crampes du mollet et congestion du quadriceps, soulagés par la marche ; 20 km sur le plat sans douleur. Tendinopathie peu probable (pas de douleur à la palpation, à l'étirement ni à la mise en charge). Piste <b>vasculaire</b> (AOMI) : mesurer la pression ou les pouls avant et après l'effort ; reproduire sur tapis en pente. Rééducation d'une AOMI : aérobie sous-maximal (80 % maximum) en interval training, 6-12 semaines, jamais jusqu'à la claudication.</p>
${W("Le CR de 2024 propose des bas de contention à l'effort pour un « début de syndrome des loges », alors que la même séance utilise un manchon de compression pour PROVOQUER la douleur des loges, et que la fiche 2026 n'en parle pas. Ne cite pas la contention comme traitement du SLCE sans l'avis de ton prof (voir Remarques MSP).")}` }
    ],
    qcm: [], patients: [], cas: []
  };
  FICHES.push(loges);
  loges.qcm.push(
    q("l01", "def", "Le SLCE est :", ["Une hyperpression réversible dans une loge, provoquée par l'effort répété"], ["Une hyperpression brutale après un traumatisme", "Une inflammation du périoste", "Une rupture du fascia"], "sp_logf", "Fiche pratique : hyperpression réversible, ischémie transitoire, symptômes qui disparaissent au repos."),
    q("l02", "def", "Syndrome des loges AIGU (traumatisme, plâtre serré) :", ["Urgence chirurgicale"], ["Pathologie bénigne à traiter en kiné", "Toujours bilatéral et chronique", "Se traite par le gait retraining"], "sp_logf", "À distinguer du chronique : urgence médico-chirurgicale absolue."),
    q("l03", "def", "Augmentation du volume musculaire à l'effort citée dans le cours :", ["Environ + 20 %"], ["+ 2 %", "+ 80 %", "Aucune"], "sp_logf", "Le muscle gonfle d'environ 20 % et le fascia bloque l'expansion."),
    q("l04", "def", "Chaîne du mécanisme du SLCE :", ["Gonflement → butée sur le fascia → compression capillaire → hypoxie et douleur"], ["Inflammation du tendon → rupture → hématome", "Compression nerveuse → paralysie → atrophie", "Fracture → œdème → infection"], "sp_logd", "4 temps : volume, butée, ischémie, issue (réversible ou nécrose)."),
    q("l05", "def", "Loge la plus touchée dans le SLCE :", ["La loge antérieure de la jambe"], ["La loge postérieure superficielle", "La loge de la cuisse", "La loge de l'avant-bras"], "sp_logd", "Puis la latérale et la postérieure profonde (Campano 2016)."),
    q("l06", "def", "Âge moyen des sportifs atteints de SLCE :", ["20-30 ans"], ["5-10 ans", "50-60 ans", "Plus de 75 ans"], "sp_logd", "Sujet jeune, sportif d'endurance ou militaire."),
    q("l07", "def", "Délai moyen avant le diagnostic d'un SLCE (Davis 2013) :", ["28 mois"], ["28 jours", "2 semaines", "10 ans"], "sp_logd", "L'errance diagnostique est fréquente."),
    q("l08", "def", "Sport cité pour un SLCE de l'avant-bras :", ["Le motocross"], ["La natation", "Le football", "Le ski de fond"], "sp_logd", "Maintien prolongé de la prise sur le guidon."),
    q("l09", "def", "Facteurs de risque du SLCE (plusieurs réponses) :", ["Hausse brutale du volume ou de l'intensité", "Fascia peu compliant", "Hypertrophie"], ["Plâtre trop serré"], "sp_logf", "Le plâtre serré est un facteur du syndrome AIGU."),
    q("l10", "def", "Les facteurs biomécaniques (foulée) dans le SLCE sont :", ["Des facteurs potentiels, pas des causes démontrées"], ["La cause prouvée dans tous les cas", "Sans aucun lien", "Des contre-indications au gait retraining"], "sp_logf", "Le diaporama le précise."),
    q("l11", "def", "Facteurs du syndrome des loges AIGU (plusieurs réponses) :", ["Fracture ou écrasement", "Hématome post-traumatique", "Bandage trop serré", "Anticoagulants"], ["Course de fond progressive"], "sp_logd", "Diapo 6."),
    q("l12", "grav", "Seuil critique du syndrome aigu dans le diaporama :", ["PAD − PIC ≤ 30 mmHg"], ["PAD − PIC ≥ 100 mmHg", "Fréquence cardiaque > 180", "Saturation < 90 %"], "sp_logd", "PAD : pression artérielle diastolique ; PIC : pression intracompartimentale."),
    q("l13", "grav", "Complications du syndrome des loges aigu (plusieurs réponses) :", ["Contracture de Volkmann", "Nécrose", "Rhabdomyolyse"], ["Syndrome fémoro-patellaire"], "sp_logd", "Diapo 8."),
    q("l14", "grav", "Au-delà de combien d'heures le risque de nécrose irréversible devient majeur (aigu) ?", ["6 à 8 h"], ["30 min", "48 h", "1 semaine"], "sp_logd", "0-3 h réversible, 3-6 h progression des lésions, au-delà de 6-8 h nécrose."),
    q("l15", "grav", "Taux de succès SANS chirurgie selon la fiche :", ["65-69 %"], ["5 %", "100 %", "20 %"], "sp_logf", "D'où le conservateur en 1re intention."),
    q("l16", "grav", "Après fasciotomie (fiche) :", ["84 % de satisfaction et environ 80 % de reprise à 12 mois"], ["10 % de reprise", "100 % de reprise à 1 mois", "Aucune reprise possible"], "sp_logf", "Plus lent pour la loge postérieure profonde."),
    q("l17", "grav", "Facteurs de moins bon pronostic (plusieurs réponses) :", ["Ancienneté des symptômes", "Plusieurs loges atteintes", "Loge postérieure profonde"], ["Atteinte d'une seule loge antérieure récente"], "sp_logd", "Tableau des facteurs limitatifs."),
    q("l18", "grav", "Critères objectifs validés de retour au sport après SLCE (Gawel 2024) :", ["Aucun"], ["Un seul : IRM normale", "Trois critères stricts universels", "Le LSI seul"], "sp_logd", "On valide plusieurs paramètres ensemble."),
    q("l19", "anam", "Signe d'anamnèse le plus évocateur d'un SLCE :", ["Symptômes qui apparaissent toujours au même seuil d'effort et disparaissent au repos"], ["Douleur nocturne focale", "Douleur au premier pas du matin", "Blocage du genou"], "sp_logf", "Seuil reproductible (durée, distance, intensité)."),
    q("l20", "anam", "Questions de diagnostic différentiel posées en 2024 (plusieurs réponses) :", ["Essoufflement, antécédents cardiaques familiaux ?", "Est-ce que ça ressemble à une crampe ?", "L'étirement réveille-t-il la douleur ?"], ["Quelle est ta couleur préférée ?"], "o2111", "Pistes vasculaire, musculaire, tendineuse."),
    q("l21", "bilans", "Examen clinique au repos dans un SLCE :", ["Normal : il faut bilanter à l'effort"], ["Toujours très anormal", "Diagnostique à lui seul", "Inutile de faire un bilan"], "sp_logd", "« Examen clinique non significatif au repos ! »"),
    q("l22", "bilans", "Test de Charlopain :", ["150 flexions dorsales / plantaires pour reproduire les symptômes de la loge antérieure"], ["Compression tibia-fibula au tiers moyen", "Palpation du bord médial du tibia", "Lever de jambe tendue"], "sp_logd", "Bilan fonctionnel : reproduire le symptôme."),
    q("l23", "bilans", "Gold standard du diagnostic de syndrome des loges :", ["Mesure de la pression intracompartimentale par cathéter, par un médecin"], ["Radiographie", "Palpation au repos", "Test de Lachman"], "sp_logf", "Critères de Pedowitz."),
    q("l24", "bilans", "Quand palper les loges selon le CR 2024 ?", ["Après l'effort, pas au repos"], ["Uniquement au repos", "Jamais", "Pendant le sommeil"], "o2111", "Au repos, l'examen est normal."),
    q("l25", "bilans", "Bilan neurologique dans le SLCE :", ["Avant ET après l'effort"], ["Uniquement au repos", "Jamais", "Seulement après chirurgie"], "sp_logf", "Paresthésies, sensibilité, force."),
    q("l26", "bilans", "Pourquoi tester d'abord le côté sain ?", ["Pour avoir une référence et rassurer le patient"], ["Parce que le côté atteint est toujours normal", "Pour fatiguer le patient", "C'est sans importance"], "o2111", "CR 2024 : tester d'abord le côté sain, de façon reproductible."),
    q("l27", "diff", "SLCE et artère poplitée piégée :", ["Souvent associés : y penser si la fasciotomie est inefficace"], ["Jamais associés", "L'artère piégée n'existe que chez l'enfant", "Même traitement chirurgical systématique"], "sp_logd", "Diapo 13."),
    q("l28", "diff", "MTSS par rapport au SLCE :", ["Douleur diffuse du bord médial du tibia, sans signe neurologique ni vasculaire"], ["Paresthésies et pied froid", "Douleur seulement au repos", "Loge dure à la palpation"], "sp_logf", "Tableau du diagnostic différentiel."),
    q("l29", "diff", "Signes de l'urgence (scénario C) (plusieurs réponses) :", ["Douleur intense au repos", "Loge très tendue et dure", "Pied pâle ou froid", "Déficit neurologique"], ["Douleur à seuil fixe qui cède au repos"], "sp_logf", "Orientation immédiate, fasciotomie à envisager sous 6 h."),
    q("l30", "diff", "SLCE probable (scénario A) : conduite", ["Conservateur en 1re intention, réévaluation à 6-12 semaines"], ["Fasciotomie d'emblée", "Arrêt définitif du sport", "Immobilisation plâtrée"], "sp_logf", "65-69 % de succès sans chirurgie."),
    q("l31", "diff", "AOMI contre syndrome des loges (CR 2024) :", ["Dans les loges, la loge est dure et la récupération plus lente ; dans l'AOMI, les symptômes s'estompent vite"], ["Aucune différence", "L'AOMI ne touche que les enfants", "Les loges n'existent qu'au bras"], "sp_o1411", "Diagnostic différentiel du CR 14/11/2024."),
    q("l32", "diff", "Claudication du canal lombaire étroit (CR 2024) :", ["Symptômes bilatéraux, majorés en extension du tronc, soulagés en flexion"], ["Symptômes unilatéraux soulagés en extension", "Douleur de la loge antérieure seule", "Pouls abolis au repos"], "sp_o1411", "À différencier de la claudication vasculaire."),
    q("l33", "diff", "Index cheville / bras normal selon le CR 2024 :", ["Entre 0,9 et 1,3"], ["Entre 0,1 et 0,3", "Exactement 2", "Au-dessus de 1,5"], "sp_o1411", "Au-dessus : calcification ; en dessous : occlusion."),
    q("l34", "diff", "Index cheville / bras sous 0,5 :", ["Orientation immédiate aux urgences"], ["Kiné intensive", "Résultat normal", "Signe de calcification"], "sp_o1411", "Le CR donne 0,5 comme seuil pour faire de la kiné."),
    q("l35", "diff", "Cas MMA : index 1 au repos et 0,7 à l'effort. Conseil :", ["Écho-doppler en dynamique (et mesure de pression)"], ["Rien, c'est normal", "Fasciotomie immédiate", "Arrêt du sport à vie"], "o2111", "La douleur apparaît à l'effort : l'examen doit être dynamique."),
    q("l36", "obj", "Les 5 cibles cliniques du SLCE (plusieurs réponses) :", ["Reculer les symptômes", "Réduire la contrainte mécanique", "Décider à temps d'orienter", "Rendre le patient autonome"], ["Supprimer toute activité"], "sp_logd", "La 5e : maintenir la condition physique."),
    q("l37", "obj", "Indicateur de « reculer les symptômes » :", ["Temps ou distance avant la douleur au test standardisé"], ["Couleur de la peau au repos", "Taille de la loge à l'IRM", "Poids du patient"], "sp_logd", "Mesure à l'effort, puisque l'examen au repos est normal."),
    q("l38", "ttt", "Les deux piliers du traitement conservateur :", ["La charge et la technique de course"], ["Le massage et les ultrasons", "Le repos strict et la glace", "Les étirements passifs et le TENS"], "sp_logd", "Diapo 16."),
    q("l39", "ttt", "Moduler la charge dans le SLCE :", ["Baisser le volume sous le seuil d'apparition, sans arrêt total"], ["Arrêt total de 6 mois", "Augmenter le volume pour habituer la loge", "Courir jusqu'à 8/10"], "sp_logf", "Et suspendre fractionné, sprints, côtes et descentes."),
    q("l40", "ttt", "Effets du gait retraining rapportés (plusieurs réponses) :", ["Pression après la course − 51 % (Diebal 2012)", "Distance parcourue + 43 % (Helmhout 2015)"], ["Disparition de la loge", "Allongement de la foulée"], "sp_logd", "La foulée est RACCOURCIE."),
    q("l41", "ttt", "Les 4 leviers du gait retraining (plusieurs réponses) :", ["Attaque médio-pied", "Cadence + 5 à + 10 %", "Foulée raccourcie", "Posture engagée"], ["Attaque talon marquée"], "sp_logd", "Diapo 17."),
    q("l42", "ttt", "Exercice à NE PAS proposer dans un SLCE de la loge antérieure :", ["Endurance à haute répétition du tibial antérieur"], ["Montées sur pointes 3 × 12-15", "Gainage", "Step-down"], "sp_logf", "Il reproduit la douleur."),
    q("l43", "ttt", "Montées sur pointes (diaporama) :", ["3 × 12-15, 2 s de montée et 3 s de descente, genou tendu et fléchi"], ["1 × 100 le plus vite possible", "10 × 50 jambe tendue seulement", "Isométrique 5 min"], "sp_logd", "2-3 fois par semaine."),
    q("l44", "ttt", "Releveurs à l'élastique léger : consigne", ["2-3 × 10-12 lentement, stop si brûlure ou tension de loge"], ["Jusqu'à l'épuisement", "Avec charge lourde", "Jamais d'arrêt"], "sp_logd", "Précaution clinique."),
    q("l45", "ttt", "Douleur tolérée pendant la reprise dans le SLCE :", ["≤ 3/10, disparue en moins de 15 min, nulle à J+1"], ["≤ 8/10", "0/10 obligatoire à chaque instant", "Peu importe"], "sp_logf", "Règle de dosage."),
    q("l46", "ttt", "Écart minimal entre deux séances d'impact :", ["48 h"], ["6 h", "1 semaine", "Aucun"], "sp_logd", "Pour protéger le mollet et l'Achille."),
    q("l47", "ttt", "Retrait du métronome :", ["Après 4-6 séances supervisées, progressivement"], ["Dès la 1re séance", "Jamais", "Après 1 an"], "sp_logd", "Vogels 2022 : estompage du guidage."),
    q("l48", "ttt", "Récupération de plus de 15 min ou douleur à J+1 :", ["Réduire le volume de 20 à 30 % pendant 1-2 séances"], ["Doubler le volume", "Arrêter définitivement", "Ignorer"], "sp_logf", "Feu orange."),
    q("l49", "ttt", "Paresthésies ou échec après 6-12 semaines :", ["Arrêt de la course et avis médical"], ["Augmenter la cadence", "Masser plus longtemps", "Continuer sans changement"], "sp_logd", "Diapo 21."),
    q("l50", "ttt", "Options médicales citées (plusieurs réponses) :", ["Toxine botulique (− 60 % de pression)", "Fasciotomie (environ 80 % de reprise)"], ["Plâtre de 6 semaines"], "sp_logd", "Diapo 16."),
    q("l51", "ttt", "Séance type de 40 min (diaporama) :", ["5 min de carnet, 15 min de tapis et vidéo, 15 min de renforcement, 5 min de consignes"], ["40 min de massage", "40 min de course libre", "20 min de TENS et 20 min de glace"], "sp_logd", "Proposition de progression sur 6 semaines."),
    q("l52", "ttt", "Semaines 1-2 de la progression :", ["Tapis : 1 min de foulée / 2-3 min de marche rapide, vélo, mollet isométrique et concentrique"], ["Fartlek et côtes", "30-45 min continu sans métronome", "Pliométrie intense"], "sp_logd", "Phase « apprendre »."),
    q("l53", "rts", "Critère fonctionnel de retour au sport après SLCE :", ["LSI ≥ 90 %, sans compensation ni valgus dynamique"], ["LSI ≥ 50 %", "Pas de critère fonctionnel", "Saut à 2 m"], "sp_logf", "Plus le contrôle maintenu en fatigue."),
    q("l54", "rts", "Surveillance après l'effort à la reprise (plusieurs réponses) :", ["Raideur disparue en 15-30 min", "Pas de douleur à 1-2 h", "Pas de gonflement du mollet à 12-24 h"], ["Douleur à 7/10 le lendemain acceptée"], "sp_logd", "Diapo 27."),
    q("l55", "rts", "Questionnaires cités pour la kinésiophobie et la fonction (plusieurs réponses) :", ["FAAM (Sport)", "LEFS", "I-PRRS"], ["MMSE"], "sp_logd", "I-PRRS : préparation psychologique au retour."),
    q("l56", "rts", "Un seul paramètre modifié par semaine, dans l'ordre :", ["Fréquence → durée → intensité ou dénivelé"], ["Intensité → dénivelé → fréquence", "Tous en même temps", "Durée → vitesse maximale"], "sp_logf", "Éviter toute élévation brutale de la pression dans la loge."),
    q("l57", "rts", "Symptômes au même seuil après 3 mois de rééducation bien conduite :", ["Discuter une aponévrotomie (fascia trop inextensible)"], ["Continuer 2 ans de plus", "Augmenter les impacts", "Rien, c'est normal"], "sp_logd", "Limite du traitement conservateur."),
    q("l58", "edu", "Règle des 3 feux : feu ORANGE", ["Douleur > 3/10, précoce, récupération lente ou douleur à J+1 : réduire et informer"], ["Gêne ≤ 3/10 disparue en 15 min : continuer", "Paresthésies et pied froid : urgence", "Aucune douleur : arrêter"], "sp_logd", "Vert = continuer ; rouge = urgence."),
    q("l59", "edu", "Contenu du carnet de suivi (plusieurs réponses) :", ["Minute d'apparition de la douleur", "Douleur à J+1", "Cadence et attaque du pied"], ["Couleur des chaussettes"], "sp_logd", "Durée, distance, allure, EN, récupération…"),
    q("l60", "cas24", "Cas MMA : montées sur pointe 60 à gauche, 39 à droite avec la douleur familière. Interprétation :", ["Déficit d'endurance du mollet droit qui réveille la douleur"], ["Résultat normal", "Fracture de fatigue certaine", "Lésion du LCA"], "o2111", "Le test se fait d'abord du côté sain, face à un mur."),
    q("l61", "cas24", "Cas MMA : Lasègue et Slump avec douleur non familière :", ["Tests négatifs : pas de piste neurologique"], ["Tests positifs", "Sciatique certaine", "Test à refaire 20 fois"], "o2111", "Seule la douleur familière rend le test positif."),
    q("l62", "cas24", "Traileuse adressée pour « tendinopathie patellaire », 20 km sans douleur sur le plat, symptômes en montée :", ["Penser à une piste vasculaire et mesurer avant / après l'effort"], ["Renforcer en excentrique sans réfléchir", "Infiltration immédiate", "Arrêter tout sport"], "sp_o1411", "Pas de douleur à la palpation, à l'étirement ni à la mise en charge."),
    q("l63", "cas24", "Rééducation d'une AOMI (CR 14/11/2024) :", ["Aérobie sous-maximal (80 % maximum) en interval training, sans aller jusqu'à la claudication"], ["Effort maximal jusqu'à la claudication à chaque séance", "Repos strict", "Uniquement des étirements"], "sp_o1411", "6-12 semaines pour voir des résultats.")
  );
  loges.patients.push(
    { id: "sp_p_mma", nom: "Mathis, 21 ans · douleur du mollet droit à l'effort (MMA, pratique simulée 21/11/2024)", origine: "cours", src: "o2111", desc: "Depuis 3-4 ans ; pic de douleur à l'arrêt (15-20 s) ; EVA 6/10 ; pas de douleur la nuit ; index cheville / bras 0,7 à l'effort.", attrs: { douleurs: [{ zone: "molletD", type: "mecanique", eva: 6 }] } },
    { id: "sp_p_trail", nom: "Traileuse de 26 ans · « tendinopathie patellaire » à l'effort en montée (CR 14/11/2024)", origine: "cours", src: "sp_o1411", desc: "Coups de poignard au tendon rotulien et crampes du mollet après 4-5 km de trail ; 20 km sur le plat sans douleur.", attrs: { douleurs: [{ zone: "genouD", type: "mecanique" }, { zone: "molletD", type: "mecanique" }] } },
    { id: "sp_p_slce", nom: "Coureur de trail de 24 ans · SLCE antérieur bilatéral (cas d'entraînement)", origine: "invente", src: "sp_logf", desc: "Tension et fourmillements des deux jambes après 25 min de course, toujours au même seuil ; disparaît en 10 min ; examen normal au repos.", attrs: { douleurs: [{ zone: "molletD", type: "mecanique", eva: 5 }, { zone: "molletG", type: "mecanique", eva: 5 }] } },
    { id: "sp_p_sla", nom: "Footballeur de 19 ans · coup de pied sur la jambe, douleur intense (cas d'entraînement)", origine: "invente", src: "sp_logd", desc: "Contusion il y a 5 h ; douleur intense au repos, loge très dure, pied froid, fourmillements.", attrs: { oedeme: ["molletD"], douleurs: [{ zone: "molletD", type: "inflammatoire", eva: 9 }], anxiete: true } }
  );
  loges.cas.push(
    CAS({ id: "sp_c_mma", origine: "cours", src: ["o2111", "sp_n2111"], patient: "sp_p_mma", titre: "Douleur du mollet droit à l'effort chez un étudiant pratiquant le MMA (pratique simulée 21/11/2024, cas complet)",
      fiche: "Mathis, 21 ans, étudiant en 2e année de kiné, MMA 2 fois par semaine, musculation, course à l'école ; douleur du mollet droit à l'effort depuis 3-4 ans, avec un pic à l'arrêt. (L'anamnèse seule est aussi dans la fiche « Déchirure musculaire ».)",
      anam: [
        ["Pourquoi viens-tu ?", "Douleurs fortes du mollet droit quand il court, trottine, fait des talons-fesses ou des montées de genoux ; le pic arrive au moment où il s'arrête.", 1],
        ["Depuis quand ? Qu'avais-tu changé à l'époque ?", "Au moins 3-4 ans (entre la boxe et le MMA) ; rien de spécial. Semelles orthopédiques vers 10-12 ans.", 1],
        ["Peux-tu décrire la douleur et son évolution pendant l'effort ?", "Comme une forte contraction, progressive ; plus forte en dénivelé ; pic de 15-20 s à l'arrêt puis plus rien ; EVA 6/10.", 1],
        ["Où exactement ? Ça descend ?", "Bas du mollet, postéro-interne, vers la voûte plantaire ; un peu à la cheville.", 1],
        ["Essoufflement ? Antécédents cardiaques dans la famille ?", "Non (piste vasculaire à garder en tête).", 1],
        ["Ça ressemble à une crampe ? L'étirement réveille-t-il la douleur ?", "Presque une crampe ; l'étirement tire sur l'Achille mais ne réveille pas la douleur.", 1],
        ["La douleur te réveille-t-elle la nuit ?", "Non, jamais.", 1],
        ["Examens et traitements déjà faits ?", "Aucun examen ; kiné (électrodes, massages) sans avis médical, sans résultat.", 1],
        ["Volume de sport par semaine ?", "Environ 10 h (MMA, course, musculation) ; avant : basket, judo, boxe sans blessure.", 2],
        ["Chaussures, semelles ?", "Conseillé en magasin (attaque talon) ; semelles de course portées 1 an il y a 5 ans.", 2],
        ["Sommeil, tabac, alcool, hydratation ?", "Dort 5-6 h ; ni tabac ni alcool ; au moins 1,5 L d'eau.", 2],
        ["Que se passe-t-il quand tu ne t'entraînes pas ?", "Rien, sauf en promenant son chien en dénivelé.", 2],
        ["Consommes-tu beaucoup de produits laitiers ?", "Question posée en 2024 avec une affirmation fausse (« pro-inflammatoires ») : inutile ici.", 3]
      ],
      bil: [
        ["Morpho-statique (après 5-6 pas, arrêt net)", "Affaissement de la voûte, hyperextension du genou droit, calcanéum droit en valgus, jambe droite en rotation externe.", true],
        ["Douleur", "Progressive à l'effort, pic à l'arrêt, 6/10, pas nocturne.", true],
        ["Palpation au repos (Achille, côtés, sous la malléole médiale)", "Non douloureuse (dans les loges, on palpe après l'effort).", true],
        ["Contraction résistée et répétée en flexion plantaire", "Réveille peu la douleur familière.", true],
        ["Étirement du mollet (couché puis debout)", "Ne réveille pas la douleur familière.", true],
        ["Montées sur pointe unipodales (côté sain d'abord)", "60 à gauche (fatigue) contre 39 à droite (douleur familière 5/10).", true, ["sp_heelraise"]],
        ["Lasègue et Slump", "Négatifs (douleur non familière) : pas de piste neurologique.", true, ["sp_lasegue", "sp_slump"]],
        ["Index cheville / bras au repos puis à l'effort", "1 au repos ; à l'effort (escaliers, footing sur la pointe des pieds, 6/10) : 10/14 = 0,7.", true, ["sp_abpi"]],
        ["Équilibre sur pointes et arches", "Tremble en bipodal ; unipodal droit impossible sans appui ; mieux sur l'arche externe que sur l'arche interne.", true],
        ["Side hop et SEBT modifié", "Side hop : 5,53 s à gauche, 7,50 s à droite, aucune absorption (bruit à chaque impact) ; SEBT : qualité globalement bonne.", true, ["sidehop", "sebt"]],
        ["Muscles intrinsèques du pied", "Présents mais « ne servent à rien » en dynamique.", true, ["sp_intrinseques"]],
        ["Radiographie (exostose ?)", "Pas possible en tant que kiné : on oriente si besoin.", false],
        ["Mesure de la pression dans la loge", "Acte médical : on la conseille, on ne la fait pas.", false, ["sp_pression"]]
      ],
      choix: [
        ["Hypothèses", "Coche les hypothèses retenues dans le cours, par ordre de probabilité.", [
          ["1. Tendinopathie (même sans triade complète : une tendinopathie de surcharge peut ne pas faire mal à la palpation ni à l'étirement)", true, "Synthèse du cours."],
          ["2. Origine vasculaire (index 0,7 à l'effort)", true, "D'où l'écho-doppler en dynamique."],
          ["3. Origine neurologique", true, "Écartée par le Lasègue et le Slump négatifs."],
          ["Début de syndrome des loges possible", true, "Conseil : mesure de pression à l'effort."],
          ["Bursite", false, "Aucun signe inflammatoire, impossible de faire 10 h de sport par semaine avec une vraie bursite."],
          ["Rupture du tendon d'Achille", false, "Pas de traumatisme, douleur d'effort ancienne."]
        ], "o2111"],
        ["Conduite et traitement", "Coche les propositions du cours.", [
          ["Conseiller une écho-doppler en dynamique et une mesure de pression", true, "La douleur n'apparaît qu'à l'effort."],
          ["Travailler le contrôle moteur du membre inférieur droit, dans les gestes de SON sport", true, "Plan de M. Gontier."],
          ["Désensibiliser le tibial postérieur et le tendon d'Achille", true, "Plan de M. Gontier."],
          ["Ischio-jambiers pour diminuer l'hyperextension du genou", true, "Plan de M. Gontier."],
          ["Muscles intrinsèques du pied, surtout sur la pointe des pieds (planche à l'espalier)", true, "Meilleure solution selon le cours."],
          ["Interval training à 80 %", true, "Proposition du CR."],
          ["Électrodes et massages seuls, comme avant", false, "Sans résultat depuis 3-4 ans."]
        ], "o2111"]
      ],
      corr: `<p><b>Raisonnement du cours</b> : douleur d'effort avec pic à l'arrêt, sans douleur nocturne. On teste successivement le tendon (palpation, contraction, étirement, endurance), le nerf (Lasègue, Slump), le vaisseau (index cheville / bras au repos puis à l'effort poussé jusqu'à la douleur). L'index passe de 1 à 0,7 à l'effort → <b>écho-doppler dynamique</b>, et une mesure de pression pour ne pas rater un syndrome des loges débutant.</p>
<p>En parallèle : contrôle moteur (pointes, arches, side hop sans absorption), muscles intrinsèques, ischio-jambiers, désensibilisation tibial postérieur et Achille.</p>
${W("Remarques du cours à retenir : palper les loges APRÈS l'effort ; tester debout en appui unilatéral ; côté sain d'abord. La question sur les produits laitiers « pro-inflammatoires » et les bas de contention pour un syndrome des loges ne sont pas des recommandations validées (voir Remarques MSP).")}` }),
    CAS({ id: "sp_c_trail", origine: "cours", src: ["sp_o1411"], patient: "sp_p_trail", titre: "Traileuse de 26 ans envoyée pour une « tendinopathie patellaire » (CR OTR 14/11/2024)",
      fiche: "Femme de 26 ans (BMI 20), bonne coureuse (semi-marathons), sans antécédent ; 18 séances prescrites pour une tendinopathie patellaire.",
      anam: [
        ["Quand les douleurs apparaissent-elles exactement ?", "En trail en Guadeloupe : après 4-5 km, coups de poignard dans le tendon rotulien, crampes du mollet et du quadriceps qui se « congestionne » ; besoin de marcher, ce qui soulage ; idem les jours suivants.", 1],
        ["Et sur le plat ?", "En Belgique, 20 km sur le plat sans aucune douleur ; symptômes revenus dans un trail en terrils (montées).", 1],
        ["Depuis quand courez-vous, à quelle fréquence ?", "Bonne coureuse, semi-marathons sans problème.", 1],
        ["Antécédents, tabac, hygiène de vie ?", "Aucun antécédent, hygiène de vie « parfaite ».", 1],
        ["Douleur à la palpation, à l'étirement, à la mise en charge ?", "Non : peu compatible avec une tendinopathie.", 1],
        ["Animal de compagnie ?", "Hors sujet.", 3]
      ],
      bil: [
        ["Reproduire les symptômes sur tapis en pente", "Au bout de quelques kilomètres, elle doit arrêter.", true, ["sp_effortsl"]],
        ["Triade tendineuse (palpation, étirement, contraction en charge)", "Négative.", true],
        ["Pression artérielle ou pouls périphériques avant et après l'effort", "Pour objectiver une atteinte artérielle (index cheville / bras).", true, ["sp_abpi"]],
        ["Palpation de la loge après l'effort", "Diagnostic différentiel des loges (loge dure, récupération lente).", true],
        ["Renforcement excentrique du tendon rotulien d'emblée", "Pas avant d'avoir revu le diagnostic.", false]
      ],
      choix: [
        ["Raisonnement", "Coche les propositions justes.", [
          ["La tendinopathie patellaire est peu probable", true, "Pas de douleur à l'examen et 20 km sans douleur sur le plat."],
          ["Piste vasculaire : la demande en oxygène en montée dépasse ce que les vaisseaux apportent", true, "Explication du CR."],
          ["Dans les loges, la loge est dure et la récupération plus lente", true, "Différence avec l'AOMI donnée par le CR."],
          ["Il faut appliquer la prescription sans la discuter", false, "Regard critique : le diagnostic posé ne colle pas à la clinique."]
        ], "sp_o1411"],
        ["Si une atteinte artérielle est confirmée", "Coche la rééducation proposée dans le CR.", [
          ["Travail aérobie sous-maximal (80 % maximum) en interval training", true, "Rééducation de l'AOMI."],
          ["6 à 12 semaines pour voir des résultats", true, "Délai donné."],
          ["Aller jusqu'à la claudication à chaque séance", false, "Jamais : stress oxydatif, œdème inflammatoire."],
          ["Le ressenti du patient guide l'adaptation de l'exercice", true, "Excellent marqueur selon le CR."]
        ], "sp_o1411"]
      ],
      corr: `<p><b>Leçon du cas</b> : un diagnostic de prescription (« tendinopathie patellaire ») doit être confronté à la clinique. Pas de douleur à la palpation, à l'étirement ni à la mise en charge, et 20 km sans douleur sur le plat : la piste tendineuse ne tient pas. Les symptômes d'effort en montée (crampes, congestion, arrêt obligé) font chercher une cause <b>vasculaire</b> (mesures avant et après l'effort, index cheville / bras) et faire le diagnostic différentiel avec un <b>syndrome des loges</b>.</p>
${W("Le CR écrit « Arthropathie » oblitérante des membres inférieurs : il s'agit de l'ARTÉRIOPATHIE oblitérante (AOMI). Ses chiffres (un fumeur sur deux, 20 % de décès à 5 ans) ne sont pas sourcés (voir Remarques MSP).")}` }),
    CAS({ id: "sp_c_slce", origine: "invente", src: ["sp_logf", "sp_logd"], patient: "sp_p_slce", titre: "SLCE antérieur bilatéral chez un coureur de trail (cas d'entraînement)",
      fiche: "Cas inventé à partir de la fiche pratique : 24 ans, trail ; a doublé son volume avant une course ; tension et fourmillements du dos des deux pieds après 25 min, toujours au même moment ; disparaît en 10 min à l'arrêt ; examen au repos normal ; déjà vu 3 thérapeutes.",
      anam: [
        ["Hausse de charge, terrain, chaussures ?", "Volume doublé en 6 semaines, nouvelles chaussures.", 1],
        ["Apparition au même seuil ?", "Toujours vers 25 min, même allure.", 1],
        ["Disparition au repos, en combien de temps ?", "En une dizaine de minutes.", 1],
        ["Un ou deux côtés ?", "Les deux jambes, devant.", 1],
        ["Douleur au repos, la nuit, pied froid, faiblesse persistante ?", "Non.", 1],
        ["Examens et traitements déjà faits ?", "Massages et étirements sans effet (errance diagnostique).", 2]
      ],
      bil: [
        ["Examen au repos (palpation, amplitudes, force, neuro)", "Normal : on ne conclut pas sur un repos normal.", true],
        ["Test d'effort provocateur standardisé sur tapis", "Tension et fourmillements à 24 min, EVA 5/10, disparition en 10 min.", true, ["sp_effortsl"]],
        ["Bilan neurologique avant et après l'effort", "Hypoesthésie transitoire du dos du pied après l'effort.", true],
        ["Analyse vidéo de la foulée", "Attaque talon, foulée longue (overstriding), cadence basse.", true],
        ["Montées sur pointe unipodales", "Endurance symétrique.", true, ["sp_heelraise"]],
        ["Test de Charlopain", "Reproduit une tension antérieure.", true, ["sp_charlopain"]],
        ["Mesure de pression par cathéter au cabinet", "Acte médical, pas un bilan kiné.", false, ["sp_pression"]]
      ],
      choix: [
        ["Décision", "Coche les propositions justes.", [
          ["Scénario A : SLCE probable, conservateur en 1re intention", true, "Seuil reproductible, disparition au repos, examen normal."],
          ["Baisser le volume sous le seuil, sans arrêt total ; suspendre fractionné, côtes, descentes", true, "Moduler la charge."],
          ["Gait retraining : médio-pied, cadence + 5 à 10 %, foulée raccourcie, métronome", true, "Pilier du traitement."],
          ["Endurance du tibial antérieur à haute répétition", false, "Reproduit la douleur."],
          ["Réévaluer à 6-12 semaines et orienter si inchangé", true, "Décider à temps."],
          ["Fasciotomie d'emblée", false, "Seulement après échec du conservateur bien conduit."]
        ], "sp_logf"]
      ],
      corr: `<p>Tableau typique de SLCE de la loge antérieure : seuil fixe, disparition au repos, examen normal au repos, sportif d'endurance, hausse de charge. Plan : éducation (comprendre la loge, carnet de suivi, 3 feux), charge sous le seuil, gait retraining sur tapis (6 semaines : apprendre, consolider, automatiser), renforcement du triceps sural et stabilité, cross-training ; dosage + 10 %/semaine, ≤ 3/10, 0 à J+1 ; réévaluation sur 2 séances de suite ; retour sur critères (test d'effort sans symptôme, LSI ≥ 90 %, FAAM Sport, LEFS).</p>` }),
    CAS({ id: "sp_c_sla", origine: "invente", src: ["sp_logd", "sp_logf"], patient: "sp_p_sla", titre: "Coup de pied sur la jambe : syndrome des loges AIGU ? (cas d'entraînement)",
      fiche: "Cas inventé à partir du diaporama : footballeur de 19 ans, coup de pied sur la jambe droite il y a 5 h ; douleur qui augmente au repos, loge très dure, pied froid, fourmillements.",
      choix: [
        ["Que fais-tu ?", "Coche les conduites justes.", [
          ["C'est une urgence : orientation immédiate", true, "Scénario C : douleur intense au repos, loge dure, pied froid, déficit neurologique."],
          ["La fasciotomie est à envisager sous 6 h", true, "Au-delà de 6-8 h, risque de nécrose irréversible."],
          ["Faire un test d'effort sur tapis pour reproduire la douleur", false, "Jamais dans l'aigu."],
          ["Appliquer un bandage compressif serré et le renvoyer chez lui", false, "La compression est un facteur du syndrome aigu."],
          ["Douleur à l'étirement passif : signe d'alarme qui justifie la fasciotomie urgente", true, "Diaporama : fasciotomie urgente dès la douleur à l'étirement."]
        ], "sp_logd"]
      ],
      corr: `<p>Syndrome des loges <b>aigu</b> traumatique (contusion directe) : urgence vitale et fonctionnelle. Le kiné ne traite pas : il reconnaît les signes (douleur intense au repos, loge dure, pied pâle ou froid, déficit neurologique, douleur à l'étirement) et oriente immédiatement. Complications : contracture de Volkmann, nécrose, rhabdomyolyse.</p>` })
  );

  // ---------------------------------------------------------------------------------
  // FICHE : SYNDROME DE LA BANDELETTE ILIO-TIBIALE (essuie-glace)
  // ---------------------------------------------------------------------------------
  const itb = {
    id: "sp_itb", cell: "sport", titre: "Syndrome de la bandelette ilio-tibiale (SBIT, « syndrome de l'essuie-glace ») du coureur", court: "Bandelette ilio-tibiale",
    statut: "CR sport du 15/10/2026 (présentation de la pathologie) et cours 1 (24/09/2026) ; deux synthèses d'étudiants (D) ; tests du cours hanche. Aucun patient réel de SBIT dans les CR : le mini-cas de ton quiz « Jade cluedo » et deux cas d'entraînement servent d'exercices. Les deux autres cas du 15/10 (Janelle, Manon) sont dans les fiches « Tendinopathies du sportif » et « Genou du sportif ».",
    resume: [
      "<b>SBIT</b> (syndrome de la bandelette ilio-tibiale, « essuie-glace ») : cause fréquente de douleur de la <b>face latérale du genou</b>, surtout chez le <b>coureur</b> ; douleur près de l'<b>épicondyle latéral du fémur</b>, un peu au-dessus de l'interligne.",
      "<b>Anatomie</b> : la bandelette est un épaississement du fascia lata, reliée au <b>TFL</b> (tenseur du fascia lata) et au <b>grand fessier</b> ; elle s'insère sur le tibia au <b>tubercule de Gerdy</b>.",
      "<b>Modèle actuel = COMPRESSION</b> des tissus sensibles entre la bandelette et l'épicondyle latéral, plutôt qu'un simple frottement (l'ancien modèle « frottement / inflammation » est dépassé).",
      "<b>Angle</b> : douleur souvent reproduite autour de <b>20-30° de flexion</b> (indicatif, ne suffit pas au diagnostic) ; une synthèse précise 25-35° avec la hanche en extension (descente).",
      "<b>Facteurs</b> (multifactoriel) : surcharge (hausse trop rapide du volume, de l'intensité ou de la fréquence ; reprise trop chargée), flexions-extensions répétées (course, cyclisme), descentes, foulée étroite (adduction de hanche), faiblesse des abducteurs (moyen fessier) sans être une cause systématique, raideur de la bandelette (rôle incertain).",
      "<b>Anamnèse</b> : charge et changements récents (chaussures, terrain, dénivelé, fréquence, intensité) ; localisation exacte ; début progressif ou brutal ; moment d'apparition pendant l'effort ; blocages, dérobements, claquements, fourmillements (orientent vers un autre diagnostic) ; antécédents ; traitements ; objectifs.",
      "<b>Signes</b> : douleur vive ou brûlure de la face externe du genou après une certaine durée ou distance, parfois vers la face externe du mollet ; en général <b>ni gonflement ni blocage</b> ; chaleur possible ; bandelette épaisse et douloureuse à la palpation.",
      "<b>Tests</b> : <b>Noble</b> (compression à l'interligne + flexions-extensions actives), <b>Renne</b> (unipodal, squat léger : douleur familière vers 30°), <b>Thomas</b>, <b>Ely</b> ; <b>Ober</b> « bof » (faux positifs : le patient ne se relâche pas, mieux vaut laisser la jambe sur la table) ; mobilité de la tête de la fibula.",
      "<b>Si le patient tangue</b> en avant ou en arrière au test de Renne : tester les fléchisseurs et extenseurs du tronc (Shirado, Sorensen).",
      "<b>Diagnostic différentiel</b> : SFP, fracture de stress du fémur distal, tendinopathie glutéale, douleur lombaire référée, atteinte du ligament collatéral fibulaire (varus) ; imagerie inutile sauf pour exclure.",
      "<b>Douleur tolérée : 0/10</b> pendant la séance (cours 1 : on comprime la bourse ; une bursite ne se traite que par les médicaments).",
      "<b>Traitement</b> : adapter la charge (douleur pendant, après, le lendemain) ; glace 10-15 min ; détente et mobilisations hanche et genou ; étirements selon les besoins ; renforcement des <b>abducteurs et extenseurs de hanche</b> ; exercices spécifiques progressifs ; éducation (surcharge, récupération) ; modulation de la douleur et double tâche.",
      "<b>Reprise de la course</b> : d'abord sur le PLAT, puis durée, intensité et enfin dénivelé ; les descentes et le trail en dernier ; technique : cadence plus élevée, foulée plus large, genou plus fléchi à l'attaque, courir « avec moins de bruit »."
    ],
    pro: [
      { id: "def", titre: "1. Définition, anatomie, mécanisme et facteurs", src: ["sp_1510", "sp_itbd2", "sport1", "sp_cluedo"], html: `
<p>Le <b>syndrome de la bandelette ilio-tibiale</b> (SBIT), parfois appelé syndrome de friction de la bandelette ou « syndrome de l'essuie-glace », est une cause fréquente de douleur sur la <b>face latérale du genou</b>, notamment chez les <b>coureurs</b>. La douleur siège près de l'<b>épicondyle latéral du fémur</b>, légèrement au-dessus de l'interligne articulaire.</p>
<p><b>Anatomie</b> : la bandelette ilio-tibiale est un épaississement du <b>fascia lata</b>, reliée au <b>tenseur du fascia lata (TFL)</b> et au <b>grand fessier</b> ; elle descend sur la face latérale de la cuisse et s'insère sur le tibia proximal, au <b>tubercule de Gerdy</b>.</p>
<p><b>Mécanisme</b> : lors des flexions-extensions répétées du genou, les tissus sensibles situés <b>sous</b> la bandelette (entre elle et l'épicondyle latéral) peuvent être <b>comprimés</b>. Le modèle actuel met l'accent sur la <b>compression</b> plutôt que sur une simple friction. La douleur est souvent reproduite lors d'activités répétitives, parfois autour de <b>20-30° de flexion</b> : cet angle est indicatif et ne suffit pas à poser le diagnostic. <b>Cercle vicieux</b> : la répétition des contraintes irrite localement les tissus et augmente leur sensibilité.</p>
${T([["Surcharge d'entraînement", "Augmentation trop rapide du volume, de l'intensité ou de la fréquence ; reprise après une pause avec une charge trop importante par rapport aux capacités"], ["Répétition des flexions-extensions", "Course à pied, cyclisme"], ["Descentes, foulée étroite", "Synthèse « coureur » : hausse des descentes, foulée étroite avec adduction de hanche importante"], ["Faiblesse des abducteurs de hanche (moyen fessier)", "Peut altérer le contrôle du bassin et du membre inférieur, sans être systématiquement une cause directe"], ["Altérations biomécaniques", "Adduction de hanche accrue, modification de la rotation du genou"], ["Raideur de la bandelette, anatomie individuelle", "Facteurs potentiellement contributifs, rôle exact incertain"]], ["Facteur", "Détail"])}
<p>Le problème est <b>multifactoriel</b> : charge d'entraînement + contraintes mécaniques + caractéristiques individuelles. Une augmentation non progressive de la charge est un facteur de risque important, car elle dépasse la capacité d'adaptation des tissus.</p>
<p><b>Mots-clés du cours 1 (Papalia)</b> : TFL, course à pied, surcharge, compression, renforcement, bourse, core stability (stabilité du tronc), genou, hanche, sacro-iliaque : le bilan ne se limite pas au genou.</p>
${W("Ton quiz « Jade cluedo » décrit encore le SBIT comme une « inflammation par frottements répétés » de la bandelette sur le condyle. Le CR 2026 (prioritaire) parle de COMPRESSION des tissus sous-jacents : c'est la version à donner à l'examen (voir Remarques MSP).")}` },
      { id: "anam", titre: "2. Anamnèse ciblée", src: ["sp_1510", "sp_itbd2"], html: `
${T([["Antécédents sportifs", "Augmentation récente de la charge, reprise après une pause, épisode de surmenage ?"], ["Modifications récentes", "Chaussures, terrain, dénivelé, fréquence, intensité ?"], ["Localisation", "Précisément à la face latérale du genou, ou vers la cuisse, la hanche ?"], ["Mode d'apparition", "Progressif au fil des entraînements ou brutal après un événement ?"], ["Caractéristiques", "Intensité (EVA au repos et à l'effort), type (brûlure, douleur vive, gêne), évolution pendant l'effort"], ["Facteurs aggravants / soulageants", "Course, DESCENTE, escaliers, flexion du genou ; diminue-t-elle au repos ?"], ["Évolution pendant l'effort", "À quel moment (durée, distance), augmente-t-elle, persiste-t-elle après ?"], ["Symptômes associés", "Blocages, dérobements, claquements douloureux, perte de mobilité, engourdissements, fourmillements (diagnostic différentiel)"], ["Raideur matinale, douleur au repos ou nocturne", "Pour écarter une autre cause"], ["Antécédents médicaux et chirurgicaux", "Rachis, bassin, hanche, genou, cheville"], ["Historique", "Épisodes similaires ? traités ? guéris complètement ?"], ["Traitements entrepris", "Kiné, repos, médicaments, exercices : efficacité ?"], ["Contexte sportif", "Sport, niveau, nombre d'entraînements, kilométrage, récupération"], ["Objectifs, échéances", "Court, moyen, long terme ; activités à reprendre sans douleur"], ["Retentissement", "AVJ, performance, qualité de vie"], ["Attentes", "Motivation, capacité à adapter temporairement sa pratique"]], ["Thème", "Questions"])}
<p><b>Synthèse « coureur »</b> : rechercher systématiquement une <b>augmentation du volume</b> de course et des <b>descentes</b>.</p>` },
      { id: "bilans", titre: "3. Bilans : quoi faire et comment", src: ["sp_1510", "sp_itbd1", "sp_itbd2", "hanche", "sp_bilmusc"], html: `
${T([
["Constat d'attitude", "Bascule du bassin (déficit du moyen fessier), inégalité de longueur des MI (ILMI), voûte plantaire faible, asymétrie des fessiers ou des quadriceps.", "Oriente vers la hanche et le contrôle."],
["Douleur", "Face externe du genou, vive ou brûlure, après une certaine durée ou distance ; parfois vers la face externe du mollet ; vers 20-30° de flexion ; EVA au repos et à l'effort.", "En général ni gonflement ni blocage (sinon : autre diagnostic)."],
["Cutané-trophique, palpation", "Chaleur au condyle externe, œdème possible ; bandelette épaisse et douloureuse à la palpation.", "Utile."],
["Articulaire", "Degrés de liberté de la fibula : hypomobilité possible de la tête de la fibula.", "Intéressant selon le CR."],
["Test d'Ober", "Décubitus latéral, abduction-extension puis descente en adduction.", "« Bof » : faux positifs fréquents par manque de relâchement → préférer laisser la jambe sur la table."],
["Test de Thomas", "Psoas : la jambe se lève-t-elle ? En bord de table : le pied part-il vers l'extérieur (manque d'extensibilité) ?", "Utile."],
["Test de Noble", "Sur le dos, hanche et genou à 90°, compression de la bandelette à l'interligne + flexions-extensions actives (variante modifiée en décubitus latéral, hanche en extension).", "Test de provocation."],
["Test d'Ely", "Sur le ventre, flexion maximale du genou, comparer gauche et droite (aller au maximum).", "Droit fémoral."],
["Test de Renne (fonctionnel)", "Debout en appui unipodal sur la jambe douloureuse, flexion-extension progressive du genou (squat léger), mains aux hanches, regard horizontal ; possible sur step.", "Positif si douleur FAMILIÈRE vers 30° de flexion."],
["Shirado et Sorensen", "Si le patient tangue en avant ou en arrière pendant le Renne.", "Endurance du tronc (core stability)."],
["Force des abducteurs et extenseurs de hanche", "Dynamomètre si possible ; moyen fessier, grand fessier.", "Cible du renforcement."]
], ["Bilan", "Comment", "Intérêt"])}
<p><b>Imagerie</b> : pas utile, sauf pour exclure d'autres pathologies (synthèse « coureur »).</p>` },
      { id: "diff", titre: "4. Diagnostic différentiel", src: ["sp_itbd2", "sp_1510", "sp_sfptp", "sp_cluedo", "sport1"], html: `
${T([["Syndrome fémoro-patellaire (SFP)", "Douleur antérieure, diffuse, en descente d'escaliers, signe du cinéma ; le SBIT figure dans les diagnostics différentiels du SFP (synthèse SFP / tendinopathie)."], ["Fracture de stress du fémur distal", "Douleur focale, nocturne ; ne pas passer à côté (impacts répétés)."], ["Tendinopathie glutéale", "Douleur plus haute (hanche, trochanter)."], ["Douleur lombaire référée", "Rachis à examiner (le cours 1 cite aussi hanche et sacro-iliaque)."], ["Ligament collatéral fibulaire (LCF)", "Mis en tension par le varus : douleur latérale au test en varus (quiz « Jade cluedo »)."], ["Atteinte méniscale ou articulaire", "Blocages, dérobements, claquements, gonflement."], ["Bursite", "Cours 1 : en cas de compression de la bourse (bursite), le kiné ne peut rien faire sauf les médicaments → douleur à 0/10 pendant la séance."]], ["Diagnostic", "Ce qui oriente"])}` },
      { id: "obj", titre: "5. Diagnostic kiné et objectifs", src: ["sp_1510", "sp_itbd2"], html: `
<p><b>Diagnostic kiné type</b> : SBIT de surcharge chez un coureur (hausse de volume ou de descentes), avec déficit de force des abducteurs et extenseurs de hanche, ± défaut de contrôle (bascule du bassin, valgus dynamique), ± raideur ; Noble et Renne positifs.</p>
${T([["Court terme", "Diminuer la douleur : aucune douleur pendant les séances (0/10) ; adapter la charge (réduire ou arrêter la course, entraînement croisé) ; éduquer (surcharge, récupération, compression)."], ["Moyen terme", "Renforcer abducteurs et extenseurs de hanche (puis charges lourdes et lentes) ; améliorer le contrôle du bassin et du membre inférieur ; pliométrie sans douleur ; reprendre la course sur le plat."], ["Long terme", "Retour à la course au niveau antérieur (durée, intensité, puis dénivelé, descentes et trail) sans douleur ; prévention des récidives (gestion de la charge, technique de course)."]], ["Terme", "Objectifs"])}` },
      { id: "ttt", titre: "6. Traitement : charge, renforcement, progression en 5 étapes", src: ["sp_1510", "sp_itbd2", "sp_itbd1", "sport1"], html: `
<p><b>Plan du CR du 15/10/2026</b> :</p>
${UL(["<b>Gestion de la douleur</b> : adapter la charge et évaluer la douleur pendant l'activité, après l'effort et le lendemain.",
"<b>Adaptation de la charge sportive</b> : réduire temporairement les activités douloureuses, puis reprendre selon la tolérance.",
"<b>Cryothérapie</b> : glace 10 à 15 minutes pour soulager temporairement.",
"<b>Détente musculaire et mobilisations</b> : techniques manuelles ciblées sur la hanche et le genou (confort).",
"<b>Étirements</b> : muscles de la hanche et de la cuisse selon les besoins du patient.",
"<b>Renforcement</b> : abducteurs et extenseurs de hanche (force et contrôle du membre inférieur).",
"<b>Exercices spécifiques</b> adaptés aux déficits, de difficulté croissante.",
"<b>Reprise progressive</b> : course sur terrain plat, puis durée, intensité et dénivelé.",
"<b>Éducation</b> : mécanismes de surcharge, importance de la récupération (prévenir les récidives).",
"<b>Modulation de la douleur</b> : la perception dépend du système nerveux et ne reflète pas toujours l'importance des lésions ; <b>distraction cognitive</b> (double tâche) en complément."])}
<p><b>Douleur pendant la séance</b> : <b>0/10</b> (cours 1). Une synthèse d'étudiant tolère 2/10 : la version du cours 2026 est retenue (voir Remarques MSP).</p>
<p><b>Synthèse « coureur »</b> : trois sources d'erreur (training load error : erreur de charge ; tissue capacity exceeded : capacité des tissus dépassée ; movement patterns : schémas de mouvement). Axe principal : <b>quantifier le stress mécanique</b>. Trois composantes de la course, à travailler dans cet ordre : pics de charge élevés (renforcement à charges lourdes, contractions lentes), stockage et restitution d'énergie (pliométrie), cumul de charges (programme de retour à la course).</p>
${T([["1. Phase douloureuse", "Réduire ou arrêter la course ; entraînement croisé, du plus au moins sollicitant : marche sur tapis incliné à 8-10 %, vélo selle avancée et abaissée (flexion de genou vers 35°), natation. Exercice de Thomas 10 × 10 s (sur le dos, abaisser le genou vers le sol et le pied vers soi), puis single leg bridge (pont unipodal) ; fessiers postéro-latéraux 10 × 10 s (décubitus latéral : hanche en abduction ; gainage latéral sur genou fléchi ; gainage latéral)."], ["2. Mise en charge", "Split squat en HSR (heavy slow resistance : charges lourdes, lent), progression en montant le support arrière puis avec charges ; de 3 × 10-12 à 4 × 6-8 répétitions ; à garder jusqu'à l'étape 5 ; entraînement croisé."], ["3. Pliométrie", "Sauts latéraux résistés ; HSR ; entraînement croisé."], ["4. Retour progressif à la course", "Tapis à 5° de pente, pas de descente ; si besoin modifier la technique : cadence plus élevée, foulée plus large, genou plus fléchi à l'attaque du pied ; HSR."], ["5. Retour complet", "Retour de la course en descente et du trail ; HSR."]], ["Étape (synthèse « coureur »)", "Contenu"])}
<p><b>Autres pistes</b> (synthèse « tableau clinique ») : en phase irritable aiguë, repos ; si gonflement, AINS voire infiltration (médecin) ; réduire le volume, éviter côtes et descentes, fractionner avec de la marche, varier les surfaces ; mauvaise modération des forces d'impact → augmenter la cadence, chaussure minimaliste, faire moins de bruit ; raideur → étirement du TFL, foam roller ; faiblesse → abducteurs et rotateurs externes de hanche ; contrôle moteur → chute du bassin, valgus dynamique ; divers : ondes de choc, semelles.</p>` },
      { id: "rts", titre: "7. Retour à la course et prévention", src: ["sp_1510", "sp_itbd2", "sp_itbd1"], html: `
${UL(["<b>Ordre de reprise</b> : course sur terrain plat → augmentation de la durée → de l'intensité → du dénivelé ; descentes et trail en dernier (étape 5).",
"<b>Critère</b> : pas de douleur pendant (0/10), après et le lendemain ; si la douleur revient, revenir à l'étape précédente.",
"<b>Technique</b> : cadence plus élevée, foulée plus large (lutter contre l'adduction de hanche), genou plus fléchi à l'attaque, attaque plus douce (« moins de bruit »).",
"<b>Prévention</b> : progression de la charge (volume, intensité, fréquence) ; renforcement continué de la hanche (abducteurs, extenseurs) et du tronc ; récupération ; attention aux changements (chaussures, terrain, dénivelé)."])}` }
    ],
    qcm: [], patients: [], cas: []
  };
  FICHES.push(itb);
  itb.qcm.push(
    q("b01", "def", "Localisation typique de la douleur du SBIT :", ["Face latérale du genou, près de l'épicondyle latéral du fémur, un peu au-dessus de l'interligne"], ["Pointe de la rotule", "Face médiale du tibia, tiers distal", "Creux poplité"], "sp_1510", "Définition du CR du 15/10/2026."),
    q("b02", "def", "La bandelette ilio-tibiale est :", ["Un épaississement du fascia lata, relié au TFL et au grand fessier"], ["Un ligament intra-articulaire du genou", "Le tendon du biceps fémoral", "Une partie du ménisque latéral"], "sp_1510", "Elle s'insère au tubercule de Gerdy."),
    q("b03", "def", "Insertion distale de la bandelette ilio-tibiale :", ["Le tubercule de Gerdy (tibia proximal)"], ["La tête de la fibula", "La patella", "La tubérosité tibiale antérieure"], "sp_1510", "Face latérale du tibia proximal."),
    q("b04", "def", "Modèle actuel du SBIT :", ["Compression des tissus sensibles entre la bandelette et l'épicondyle latéral"], ["Frottement et inflammation de la bandelette uniquement", "Rupture de la bandelette", "Infection de la bourse"], "sp_1510", "Le CR 2026 et la synthèse « coureur » parlent de compression, pas de friction."),
    q("b05", "def", "Angle de flexion du genou où la douleur est souvent reproduite :", ["Autour de 20-30° (indicatif)"], ["0° exactement", "90-120°", "Uniquement en hyperextension"], "sp_1510", "L'angle est indicatif et ne suffit pas au diagnostic."),
    q("b06", "def", "Facteurs favorisant le SBIT (plusieurs réponses) :", ["Augmentation trop rapide du volume de course", "Descentes", "Foulée étroite avec adduction de hanche"], ["Natation douce"], "sp_itbd2", "Plus : reprise trop chargée, cyclisme, faiblesse des abducteurs."),
    q("b07", "def", "La faiblesse du moyen fessier dans le SBIT :", ["Peut altérer le contrôle du bassin, sans être systématiquement une cause directe"], ["Est toujours la cause unique", "N'a aucun lien", "Contre-indique le renforcement"], "sp_1510", "Formulation prudente du CR."),
    q("b08", "def", "Sports où les flexions-extensions répétées exposent au SBIT (plusieurs réponses) :", ["Course à pied", "Cyclisme"], ["Échecs", "Tir à l'arc"], "sp_1510", "Exposition aux contraintes mécaniques répétées."),
    q("b09", "def", "Le SBIT est un problème :", ["Multifactoriel : charge, contraintes mécaniques, caractéristiques individuelles"], ["Uniquement génétique", "Uniquement lié aux chaussures", "Uniquement inflammatoire"], "sp_1510", "Conclusion de la partie « facteurs »."),
    q("b10", "anam", "Question d'anamnèse prioritaire dans un SBIT :", ["Y a-t-il eu une augmentation récente de la charge ou des descentes ?"], ["Quel est votre groupe sanguin ?", "Avez-vous des troubles de la déglutition ?", "Avez-vous déjà eu une luxation d'épaule ?"], "sp_itbd2", "Synthèse : rechercher l'augmentation de volume et la descente de côtes."),
    q("b11", "anam", "Blocages, dérobements ou claquements douloureux au genou :", ["Orientent vers un autre diagnostic (diagnostic différentiel)"], ["Confirment le SBIT", "Sont typiques du SBIT", "N'ont aucune importance"], "sp_1510", "Dans la majorité des SBIT, ni gonflement ni blocage."),
    q("b12", "anam", "Facteur aggravant typique du SBIT :", ["La course, surtout en descente"], ["Le repos assis", "La position couchée", "La natation"], "sp_1510", "Aussi escaliers, flexion du genou."),
    q("b13", "bilans", "Constat d'attitude possible dans un SBIT (plusieurs réponses) :", ["Bascule du bassin (déficit du moyen fessier)", "Inégalité de longueur des MI", "Voûte plantaire faible"], ["Attitude en flexion parkinsonienne"], "sp_1510", "Plus : asymétrie des fessiers ou des quadriceps."),
    q("b14", "bilans", "Test d'Ober selon le CR du 15/10 :", ["« Bof » : souvent faux positif par manque de relâchement, mieux vaut laisser la jambe sur la table"], ["Le test de référence, très spécifique", "Interdit dans le SBIT", "Un test de laxité ligamentaire"], "sp_1510", "Remarque du CR."),
    q("b15", "bilans", "Test de Noble : déroulement", ["Sur le dos, hanche et genou à 90°, compression de la bandelette à l'interligne + flexions-extensions actives du genou"], ["Debout sur une jambe, squat léger", "Décubitus latéral, abduction-extension puis adduction", "Sur le ventre, flexion maximale du genou"], "sp_1510", "Test de compression."),
    q("b16", "bilans", "Test de Renne : positif si…", ["Il reproduit la douleur familière vers 30° de flexion, en appui unipodal"], ["Le genou ne descend pas vers la table", "La cuisse se décolle en décubitus", "Le talon ne touche pas la fesse"], "sp_1510", "Test fonctionnel en charge."),
    q("b17", "bilans", "Test d'Ely :", ["Sur le ventre, flexion maximale du genou, comparaison gauche / droite"], ["Sur le dos, genou contre la poitrine", "Assis, extension de genou", "Debout, fente avant"], "sp_1510", "Bien aller au maximum."),
    q("b18", "bilans", "Le patient tangue en avant et en arrière pendant le test de Renne. Tests à ajouter :", ["Shirado et Sorensen (endurance du tronc)"], ["Lachman et tiroir", "Jobe et Hawkins", "Romberg et doigt-nez"], "sp_1510", "Contrôle du tronc."),
    q("b19", "bilans", "Bilan articulaire intéressant dans le SBIT selon le CR :", ["Les degrés de liberté de la fibula (hypomobilité de la tête)"], ["La rotation cervicale", "La flexion du coude", "La mobilité de la clavicule"], "sp_1510", "Articulation tibio-fibulaire proximale."),
    q("b20", "bilans", "Test de Thomas en bord de table, le pied part vers l'extérieur :", ["Manque d'extensibilité (TFL / bandelette)"], ["Rupture du LCA", "Lésion méniscale", "Instabilité de la cheville"], "sp_1510", "CR du 15/10."),
    q("b21", "bilans", "Signes habituels du SBIT (plusieurs réponses) :", ["Douleur vive ou brûlure de la face externe du genou", "Bandelette épaisse et douloureuse à la palpation"], ["Gros épanchement", "Blocage du genou"], "sp_1510", "Dans la majorité des cas, pas de gonflement ni de blocage."),
    q("b22", "bilans", "Imagerie dans le SBIT :", ["Pas utile, sauf pour exclure d'autres pathologies"], ["IRM systématique", "Scanner obligatoire", "Radiographie avant tout bilan"], "sp_itbd2", "Diagnostic clinique."),
    q("b23", "bilans", "Normes du test de Shirado (sujets sains, fiche transversale) :", ["85 s chez la femme, 183 s chez l'homme"], ["10 s pour tous", "300 s chez la femme", "Il n'y a pas de norme"], "sp_bilmusc", "Lombalgiques : 41 s."),
    q("b24", "bilans", "Normes du test de Sorensen (sujets sains) :", ["85-195 s (femmes), 87-240 s (hommes)"], ["5-10 s", "10-20 min", "Aucune"], "sp_bilmusc", "Endurance statique des paravertébraux."),
    q("b25", "diff", "Diagnostics à exclure devant une douleur latérale du genou du coureur (plusieurs réponses) :", ["SFP", "Fracture de stress du fémur distal", "Tendinopathie glutéale", "Douleur lombaire référée"], ["Capsulite rétractile"], "sp_itbd2", "Synthèse « coureur »."),
    q("b26", "diff", "Coureuse avec un genou en varus et douleur latérale : structure à tester en plus de la bandelette (quiz « Jade cluedo ») :", ["Le ligament collatéral fibulaire (LCF)"], ["Le ligament collatéral tibial", "Le LCP", "Le ménisque médial"], "sp_cluedo", "Le varus met le LCF en tension."),
    q("b27", "diff", "Le SBIT est cité comme diagnostic différentiel de :", ["Du syndrome fémoro-patellaire (pathologie tendineuse latérale)"], ["De la capsulite", "De l'entorse de cheville", "De la pubalgie"], "sp_sfptp", "Synthèse « Différence SFP et TP »."),
    q("b28", "obj", "Objectif de court terme réaliste dans un SBIT :", ["Aucune douleur pendant la séance et adaptation de la charge"], ["Marathon dans 1 semaine", "Pliométrie maximale dès J1", "Arrêt définitif de la course"], "sport1", "Cours 1 : 0/10 pendant la séance."),
    q("b29", "ttt", "Douleur tolérée pendant la séance dans le SBIT (cours 1) :", ["0/10"], ["5/10", "8/10", "Peu importe"], "sport1", "On comprime la bourse ; une bursite ne se traite que par les médicaments."),
    q("b30", "ttt", "Muscles à renforcer en priorité dans le SBIT (CR) :", ["Abducteurs et extenseurs de hanche"], ["Fléchisseurs du coude", "Adducteurs uniquement", "Tibial antérieur uniquement"], "sp_1510", "Pour la force et le contrôle du membre inférieur."),
    q("b31", "ttt", "Cryothérapie proposée dans le CR :", ["Glace 10 à 15 minutes pour soulager temporairement"], ["Glace 2 heures", "Bain glacé toute la nuit", "Aucune glace"], "sp_1510", "Effet temporaire."),
    q("b32", "ttt", "Ordre de reprise de la course dans le SBIT :", ["Terrain plat, puis durée, intensité, puis dénivelé"], ["Descentes en premier", "Trail d'emblée", "Fractionné en côte d'abord"], "sp_1510", "Les descentes et le trail viennent en dernier."),
    q("b33", "ttt", "Distraction cognitive (double tâche) dans le SBIT :", ["Module la perception de la douleur, en complément de la rééducation"], ["Remplace le renforcement", "Est contre-indiquée", "Sert à diagnostiquer"], "sp_1510", "La perception dépend du système nerveux."),
    q("b34", "ttt", "Vélo en phase douloureuse (synthèse « coureur ») :", ["Selle avancée et abaissée, flexion de genou vers 35°"], ["Selle très haute, genou tendu", "Vélo interdit", "Uniquement en danseuse"], "sp_itbd2", "Entraînement croisé."),
    q("b35", "ttt", "Marche sur tapis incliné en phase douloureuse :", ["8 à 10 % de pente"], ["0 %, descente", "30 %", "Interdite"], "sp_itbd2", "Activité de transfert."),
    q("b36", "ttt", "HSR signifie :", ["Heavy slow resistance : charges lourdes, mouvements lents"], ["High speed running", "Hop stability ratio", "Hip side raise"], "sp_itbd2", "Split squat HSR à l'étape 2."),
    q("b37", "ttt", "Progression du split squat HSR :", ["De 3 × 10-12 à 4 × 6-8 répétitions"], ["De 1 × 50 à 1 × 100", "Toujours 10 × 10 à vide", "Uniquement isométrique"], "sp_itbd2", "En montant le support arrière puis avec charges."),
    q("b38", "ttt", "Trois composantes de la course à travailler dans l'ordre (synthèse) :", ["Pics de charge (renfo lourd) → stockage-restitution d'énergie (pliométrie) → cumul de charges (retour à la course)"], ["Pliométrie → repos → renforcement", "Course → renforcement → étirements", "Étirements → massage → course"], "sp_itbd2", "Quantification du stress mécanique."),
    q("b39", "ttt", "Modification de la technique de course à la reprise (synthèse) (plusieurs réponses) :", ["Cadence plus élevée", "Foulée plus large", "Genou plus fléchi à l'attaque"], ["Foulée plus étroite avec adduction"], "sp_itbd2", "Lutter contre l'adduction de hanche."),
    q("b40", "ttt", "Exercices de la phase douloureuse (synthèse) (plusieurs réponses) :", ["Thomas 10 × 10 s", "Pont unipodal", "Fessiers postéro-latéraux en décubitus latéral 10 × 10 s"], ["Sauts en descente"], "sp_itbd2", "Puis split squat HSR."),
    q("b41", "ttt", "Pistes de la synthèse « tableau clinique » si la bandelette est raide (plusieurs réponses) :", ["Étirement du TFL", "Foam roller"], ["Immobilisation plâtrée"], "sp_itbd1", "Faiblesse : abducteurs et rotateurs externes de hanche."),
    q("b42", "rts", "Quand réintroduire les descentes et le trail ?", ["En dernier (étape 5)"], ["Dès la 1re séance", "Avant la course sur le plat", "Jamais"], "sp_itbd2", "Étape 4 : tapis à 5°, pas de descente.")
  );
  itb.patients.push(
    { id: "sp_p_itb40", nom: "Coureuse de 40 ans · douleur latérale du genou, genou en varus (quiz « Jade cluedo »)", origine: "cours", src: "sp_cluedo", desc: "Mini-cas de ton quiz : douleur latérale du genou chez une coureuse en varus.", attrs: { douleurs: [{ zone: "genouD", type: "mecanique" }] } },
    { id: "sp_p_itbmar", nom: "Marathonien de 32 ans · SBIT gauche après hausse des sorties en côtes (cas d'entraînement)", origine: "invente", src: "sp_1510", desc: "Douleur latérale du genou gauche après 8 km, en descente ; bandelette épaisse ; moyen fessier faible.", attrs: { douleurs: [{ zone: "genouG", type: "mecanique", eva: 6 }] } },
    { id: "sp_p_itbvel", nom: "Cycliste de 45 ans · douleur latérale du genou en fin de sortie (cas d'entraînement)", origine: "invente", src: "sp_1510", desc: "Hausse brutale du kilométrage à vélo ; Noble positif ; blocages absents.", attrs: { douleurs: [{ zone: "genouD", type: "mecanique", eva: 4 }] } }
  );
  itb.cas.push(
    CAS({ id: "sp_c_itb40", origine: "cours", src: ["sp_cluedo", "sp_1510"], patient: "sp_p_itb40", titre: "Coureuse de 40 ans, douleur latérale du genou, varus : à quoi penser ? (quiz « Jade cluedo »)",
      fiche: "Mini-cas de ton quiz : coureuse de 40 ans, douleur latérale du genou, genou en varus. Les réponses du quiz sont corrigées avec le CR 2026.",
      choix: [
        ["Hypothèses", "Coche les hypothèses à envisager.", [
          ["Syndrome de la bandelette ilio-tibiale", true, "Douleur latérale chez une coureuse : 1re hypothèse."],
          ["Atteinte du ligament collatéral fibulaire (LCF), mis en tension par le varus", true, "Quiz : le LCF est toujours mis en tension par le varus."],
          ["Lésion du LCA par pivot", false, "Pas de traumatisme en pivot dans l'énoncé."],
          ["Tendinopathie d'Achille", false, "Douleur au genou, pas au talon."]
        ], "sp_cluedo"],
        ["Mécanisme du SBIT à expliquer au jury", "Coche la bonne explication.", [
          ["Compression des tissus sensibles entre la bandelette et l'épicondyle latéral lors des flexions-extensions répétées", true, "Modèle du CR 2026."],
          ["Inflammation par frottement d'« essuie-glace » sur le condyle", false, "Ancien modèle (ton quiz) : à corriger."],
          ["Rupture de la bandelette au tubercule de Gerdy", false, "Pas de rupture."]
        ], "sp_1510"],
        ["Bilans et traitement", "Coche les propositions justes.", [
          ["Noble et Renne pour reproduire la douleur familière", true, "Tests du CR."],
          ["Tester le LCF en varus (le quiz précise « avec les 3 intentions »)", true, "Diagnostic différentiel."],
          ["Renforcer abducteurs et extenseurs de hanche, adapter la charge, 0/10 pendant la séance", true, "Traitement du SBIT."],
          ["Massage transversal profond (MTP) et reprogrammation neuromusculaire pour le LCF", true, "Proposition du quiz pour le LCF."],
          ["Reprendre directement le trail en descente", false, "Les descentes reviennent en dernier."]
        ], "sp_1510"]
      ],
      corr: `<p>Douleur latérale chez une coureuse : penser d'abord au <b>SBIT</b> (compression sous la bandelette) et faire le diagnostic différentiel avec le <b>LCF</b> (mis en tension par le varus). Bilans : Noble, Renne, Ober (avec prudence), Thomas, Ely, force de la hanche, test du LCF en varus.</p>${W("Ton quiz explique le SBIT par des frottements et une inflammation de la bandelette : le CR 2026 parle de compression des tissus sous-jacents.")}` }),
    CAS({ id: "sp_c_itbmar", origine: "invente", src: ["sp_1510", "sp_itbd2", "sport1"], patient: "sp_p_itbmar", titre: "Marathonien avec douleur latérale du genou gauche (cas d'entraînement)",
      fiche: "Cas construit avec le CR du 15/10 et les synthèses : homme de 32 ans, prépare un marathon, a ajouté 2 sorties en côtes par semaine depuis 1 mois ; douleur latérale du genou gauche après environ 8 km, surtout en descente.",
      anam: [
        ["Avez-vous changé quelque chose dans l'entraînement ?", "Oui : 2 sorties en côtes par semaine en plus depuis 1 mois (volume et descentes).", 1],
        ["Où est la douleur exactement ?", "Face externe du genou gauche, un peu au-dessus de l'interligne.", 1],
        ["Quand apparaît-elle pendant l'effort ? Persiste-t-elle après ?", "Après 8 km, surtout en descente ; brûlure ; disparaît en quelques heures.", 1],
        ["Blocages, dérobements, claquements, fourmillements ?", "Non.", 1],
        ["Douleur au repos, la nuit, raideur matinale ?", "Non.", 1],
        ["Chaussures, terrain récents ?", "Chaussures neuves il y a 6 semaines.", 2],
        ["Objectifs, échéance ?", "Marathon dans 10 semaines.", 2],
        ["Avez-vous des allergies alimentaires ?", "Hors sujet.", 3]
      ],
      bil: [
        ["Constat d'attitude", "Légère bascule du bassin en appui gauche.", true],
        ["Douleur", "EVA 0 au repos, 6/10 en course.", true],
        ["Palpation de la bandelette", "Épaisse et douloureuse au-dessus de l'épicondyle latéral.", true],
        ["Test de Noble", "Douleur familière vers 30°.", true, ["sp_noble"]],
        ["Test de Renne", "Douleur familière vers 30° en appui gauche.", true, ["rennes"]],
        ["Thomas et Ely", "Thomas : le pied part un peu vers l'extérieur ; Ely symétrique.", true, ["thomas", "sp_ely"]],
        ["Force des abducteurs et extenseurs de hanche", "Moyen fessier gauche plus faible.", true],
        ["IRM du genou", "Inutile sauf pour exclure une autre pathologie.", false],
        ["Test de Lachman", "Pas d'argument pour une lésion du LCA.", false, ["lachman"]]
      ],
      choix: [
        ["Objectifs", "Coche les objectifs justes.", [
          ["CT : aucune douleur pendant les séances, adaptation de la charge, éducation", true, "0/10 (cours 1)."],
          ["MT : renforcer abducteurs et extenseurs de hanche, contrôle du bassin, reprise sur le plat", true, "Plan du CR."],
          ["LT : marathon sans douleur, si les critères sont remplis", true, "Sur critères."],
          ["CT : continuer les côtes en serrant les dents", false, "Les descentes aggravent la compression."]
        ], "sp_1510"],
        ["Traitement", "Coche les éléments adaptés.", [
          ["Suspendre les côtes et descentes ; entraînement croisé (tapis incliné à 8-10 %, vélo selle avancée et abaissée)", true, "Étape 1."],
          ["Fessiers postéro-latéraux 10 × 10 s, pont unipodal, puis split squat HSR", true, "Étapes 1-2."],
          ["Reprise sur tapis à 5°, pas de descente, cadence plus élevée et foulée plus large", true, "Étape 4."],
          ["Glace 10-15 min si besoin", true, "Effet temporaire."],
          ["Ober répété tous les jours comme traitement", false, "C'est un test, peu fiable de surcroît."]
        ], "sp_itbd2"]
      ],
      corr: `<p>SBIT de surcharge (côtes ajoutées : volume + descentes). Plan : douleur 0/10 en séance, adaptation de la charge, renforcement des abducteurs et extenseurs de hanche (du travail statique au HSR), pliométrie, reprise sur le plat puis durée, intensité, dénivelé ; descentes et trail en dernier. Le marathon dépend des critères, pas de la date.</p>` }),
    CAS({ id: "sp_c_itbvel", origine: "invente", src: ["sp_1510", "sp_itbd1"], patient: "sp_p_itbvel", titre: "Cycliste avec douleur latérale du genou (cas d'entraînement)",
      fiche: "Cas construit avec le CR du 15/10 : cycliste de 45 ans, a doublé son kilométrage hebdomadaire ; douleur latérale du genou droit en fin de sortie.",
      choix: [
        ["Raisonnement", "Coche les propositions justes.", [
          ["Le cyclisme, par les flexions-extensions répétées, expose au SBIT", true, "Cité dans le CR."],
          ["La hausse brutale du kilométrage est le facteur principal à corriger", true, "Surcharge."],
          ["Noble positif : douleur familière à la compression lors des flexions-extensions actives", true, "Test de provocation."],
          ["Sans blocage ni gonflement, une lésion méniscale est plus probable", false, "Au contraire : pas de blocage ni de gonflement dans la majorité des SBIT."],
          ["Renforcer abducteurs et extenseurs de hanche et adapter la charge selon la douleur pendant, après et le lendemain", true, "Plan du CR."]
        ], "sp_1510"]
      ],
      corr: `<p>Même logique que chez le coureur : identifier la surcharge, ne pas réveiller la douleur en séance, renforcer la hanche, reprendre progressivement le volume. Réglage du vélo et technique : à discuter (la synthèse propose un vélo selle avancée et abaissée chez le coureur en phase douloureuse).</p>` })
  );

  // ---------------------------------------------------------------------------------
  // FICHE : LOMBALGIE ET DOULEUR LOMBO-FESSIÈRE DU SPORTIF (Jonas, Ketty)
  // ---------------------------------------------------------------------------------
  const lombo = {
    id: "sp_lombo", cell: "sport", titre: "Lombalgie et douleur lombo-fessière du sportif : Jonas (protrusions, spondylolyse) et Ketty (powerlifting, sacro-iliaque)", court: "Lombalgie du sportif",
    statut: "CR sport du 08/10/2026 (Jonas : anamnèse et ordre des tests ; le CR ne donne ni les résultats complets ni le traitement) et du 19/11/2026 (Ketty, cas complet) ; cours OTR « Spondylolyse et spondylolisthésis » et « Drapeaux » ; synthèses. Les généralités de la lombalgie (triage, McKenzie, questionnaires) sont dans la cellule OTR ; les tests sacro-iliaques détaillés sont dans la fiche OTR « Sacro-iliaque ».",
    resume: [
      "<b>Chez le sportif lombalgique</b>, chercher d'abord : la <b>charge</b> (Jonas : 25 à 30 h de sport par semaine), la <b>récupération</b> (sommeil), le <b>geste</b> qui fait mal (squat, soulevé de terre), les antécédents de croissance (Osgood-Schlatter, scoliose), l'imagerie et ce qui a déjà été fait (Jonas : 18 séances passives, jamais de renforcement).",
      "<b>Drapeaux rouges du rachis</b> : douleur non mécanique (progressive, au repos, la nuit), signes neurologiques étendus (sphincters, queue de cheval), paresthésies du périnée, traumatisme important, perte de poids, cancer, fièvre, drogue IV ou corticoïdes au long cours, déformation importante, douleur thoracique, âge < 20 ou > 55 ans, altération de l'état général.",
      "<b>Spondylolyse</b> = fracture de stress de l'isthme (le plus souvent L5) SANS déplacement, par hyperextensions et rotations répétées, chez le jeune sportif ; <b>spondylolisthésis</b> = glissement (souvent L5-S1), classé selon Meyerding. Douleur lombaire « en barre », <b>aggravée par l'extension</b>, soulagée par la flexion ; parfois fesse et face postérieure de cuisse ; épineuse de L5 sensible.",
      "<b>Jonas, 25 ans</b> : lombalgie depuis 2 ans, majorée en <b>FLEXION</b>, tiraillement du MI gauche ; protrusions L4-L5 et L5-S1, spondylolyse débutante sans listhésis ; inégalité de longueur (gauche plus court de 0,5 cm) : talonnettes qui ont diminué les douleurs ; sommeil court (TDAH).",
      "<b>Ordre des tests de Jonas</b> : debout d'abord (étoile de Maigne) → WBLT → Y-balance → single leg stand → single leg squat → contrôle lombo-pelvien (ASLR, pelvic belt, prone instability) → mobilité de hanche → dynamomètre (tibial antérieur) → Shirado et Sorensen → plateforme de force.",
      "<b>Pendant les tests</b> : se placer face au patient, montrer le mouvement, consignes simples, observer qualité, compensations et asymétries, recueillir le ressenti et l'appréhension ; un <b>valgus dynamique</b> au single leg squat oriente vers un déficit de contrôle (moyen fessier).",
      "<b>Ketty, powerlifteuse</b> : douleur lombaire droite projetée vers la fesse depuis 1 an et demi, au squat (barre basse) et au soulevé de terre (phase excentrique, dérack), dès 60 kg ; diminue en déload, revient quand la charge remonte ; renforcement du moyen fessier et stabilité sans effet.",
      "<b>Ketty, bilans</b> : thigh thrust (cisaillement fémoral) et distraction POSITIFS → sacro-iliaque impliquée (algorithme de Laslett) ; squat : beaucoup de flexion de hanche et d'antéversion ; plateformes : 4 à 10 % de force en plus à droite.",
      "<b>Modification des symptômes</b> (squat à 6/10) : talons surélevés 5/10 ; activation des IJ droits (deadlift unilatéral 14 kg) 4/10 ; carré des lombes (inclinaisons gauches lestées) 4/10 ; <b>squat le plus droit possible avec légère rétroversion : 0/10</b> (moins stable).",
      "<b>Traitement de Ketty</b> : baisser les charges ; nouvelle technique (moins de flexion de hanche et d'antéversion, rétroversion conscientisée) apprise d'abord au TRX ou à la barre guidée, puis à la barre libre ; mobilité du bassin en parallèle.",
      "<b>Spondylolyse</b> (cours) : grades I-II = conservateur (modifier l'activité, gainage, étirements des fléchisseurs de hanche, des IJ et des triceps, condition aérobie, éducation, école du dos, éviter l'hyperextension contraignante) ; corset si les symptômes persistent ; chirurgie si échec après 6 mois.",
      "<b>Gestion de la charge</b> : surveiller la douleur pendant l'exercice, juste après, le soir et à 24 h avant de progresser (CR 08/10)."
    ],
    pro: [
      { id: "drap", titre: "1. Drapeaux et orientations chez le sportif lombalgique", src: ["sp_drap", "sp_tablomb", "sport1"], html: `
${T([["Rouges", "Douleur non mécanique (aggravation progressive, au repos, la nuit) ; symptômes neurologiques étendus (sphincters vésicaux ou anaux, atteinte motrice des jambes, syndrome de la queue-de-cheval) ; paresthésies du pubis ou du périnée ; traumatisme important ; perte de poids inexpliquée ; antécédent de cancer, fièvre ; drogue intraveineuse ou corticoïdes au long cours ; déformation structurale importante ; douleur thoracique ; âge < 20 ans ou > 55 ans ; altération de l'état général"], ["Jaunes", "Problèmes émotionnels (dépression, anxiété, stress) ; croyances inadaptées (la douleur = danger) ; comportements d'évitement liés à la peur ; problèmes de travail ou d'indemnisation"], ["Bleus", "Représentations du travail : charge physique, faible contrôle, manque de soutien, stress, peur de la rechute…"], ["Noirs", "Politique de l'entreprise, insécurité financière, système de compensation, durée de l'arrêt"]], ["Drapeaux (cours De Smet)", "Exemples"])}
<p><b>Cours 1 sport</b> : l'examen final est un cas riche en informations dans lequel il faut <b>déceler les drapeaux</b> ; drapeau <b>orange</b> = atteinte que le patient peut s'infliger lui-même et qui peut mettre sa vie en jeu.</p>
<p><b>Chez le sportif</b> (tableau des pathologies lombaires) : penser à l'entorse zygapophysaire, à la sacro-iliaque et à la fracture de stress (spondylolyse). En général : douleur de la colonne antérieure (disque, corps et plateaux vertébraux) 40 à 60 %, racine nerveuse 10 %, colonne postérieure (facettes, fractures de stress) 10 %, sacro-iliaque 5 à 10 %. Douleur mécanique du disque : perte de mouvement en extension, vulnérabilité dans la zone neutre, douleur persistante entre les épisodes.</p>` },
      { id: "spondy", titre: "2. Spondylolyse et spondylolisthésis du jeune sportif", src: ["sp_spondc", "sp_spondd", "sp_spondr"], html: `
<p><b>Spondylolyse</b> : fracture de stress de l'isthme (entre pédicule et lame), sans déplacement de la vertèbre, après des contraintes répétées en <b>hyperextension et / ou rotation</b> ; fréquente chez les jeunes athlètes qui ont mal au bas du dos ; le plus souvent <b>L5</b> (changement de courbure). <b>Spondylolisthésis</b> : glissement, souvent antérieur, qui complique une spondylolyse (bilatérale) ; le plus souvent L5-S1, rarement L4 ; présent dans environ 25 % des spondylolyses (synthèse).</p>
${UL(["<b>Épidémiologie</b> : acquise (marche, station debout, hyperextensions répétées), pas congénitale ; hommes / femmes 2/1, mais plus évolutive chez la femme ; incidence augmentée chez les enfants et adolescents des sports en hyperextension (lordose exagérée → contraintes sur l'isthme = fracture de fatigue).",
"<b>Facteurs de risque</b> : sport contraignant quand l'arc postérieur n'est pas ossifié et le disque encore élastique ; maladie de Scheuermann ; faible distance entre les facettes de L4 et S1 ; scoliose lombaire ou thoraco-lombaire associée au spondylolisthésis.",
"<b>Clinique</b> : douleur mécanique lombaire « en barre », aggravée par la station debout prolongée et l'activité, <b>douleur en hyperextension</b> (signe commun), soulagée en flexion ; douleur dans la fesse vers la face postérieure de la cuisse à la marche ou debout ; épineuse de L5 plus saillante, sensible (fracture aiguë de l'isthme ?). Signes radiculaires et déformation posturale plus fréquents dans les hauts grades ; troubles vésicaux ou intestinaux possibles si le glissement s'aggrave (drapeau rouge).",
"<b>Attitude du spondylolisthésis important</b> (signe de Phalen-Dickson) : base élargie, hanches et genoux fléchis, lordose marquée, cyphose lombo-sacrée avec sacrum vertical, pli abdominal, tronc projeté en avant.",
"<b>Imagerie</b> : radio (face, profil, 3/4 : « scotty dog ») pour le glissement et l'équilibre lombo-pelvien (incidence pelvienne) ; SPECT pour une lésion de stress précoce ; scanner pour classer ; IRM sans rayons. Pas de corrélation entre le glissement à la radio et la gêne : « dissociation radio-clinique ».",
"<b>Évolution</b> : progression du glissement rare (4 %, même en poussée de croissance, cours) ; synthèse : environ 10 % des listhésis sont évolutifs, surtout à la puberté, proportionnellement au déplacement initial."])}
${T([["Grade I asymptomatique (enfant, ado)", "Observation, suivi, conseils"], ["Grade II asymptomatique", "Idem + éviter les sports de contact et en hyperextension lombaire (gym)"], ["Symptomatique (grades I-II)", "Modifier les activités ; kiné ± corset : renforcement des abdominaux, stabilisation du tronc, étirements des fléchisseurs de hanche et des IJ, condition aérobie, éducation (« école du dos », postures, port de charges) ; corset (souvent 6 mois) si les symptômes persistent ; retour à l'activité quand les symptômes ont disparu ; médicaments si douleur ; chirurgie si échec après 6 mois"], ["Hauts grades", "Enfant / ado symptomatique : chirurgie souvent recommandée ; adulte : souvent stable"]], ["Situation", "Prise en charge (cours)"])}
<p><b>Rééducation</b> (cours) : activité sportive adaptée et non contraignante pour la charnière lombo-sacrée, en évitant l'hyperextension ; gainage (du profond vers le superficiel) ; étirements des IJ, des triceps suraux et de la chaîne antérieure (psoas, droit fémoral) ; harmonie des courbures : schéma corporel, correction posturale, auto-agrandissement, verrouillage dorso-lombaire. Bilan (synthèse) : Phalen-Dickson, étoile de Maigne (extension douloureuse), contractures (piriforme, psoas, paravertébraux, carré des lombes), extensibilité (psoas, IJ, triceps), Shirado, transverse et multifides, neurologique seulement en cas de listhésis, Oswestry.</p>` },
      { id: "jonas", titre: "3. Jonas : anamnèse et synthèse clinique (CR 08/10/2026)", src: ["sp_0810"], html: `
${T([["Patient", "Jonas, 25 ans, étudiant en kinésithérapie"], ["Motif", "Lombalgie depuis environ 2 ans, majorée en FLEXION du rachis ; tiraillement dans le membre inférieur gauche"], ["Imagerie", "Protrusions discales L4-L5 et L5-S1 ; début de spondylolyse sans spondylolisthésis"], ["Antécédents", "Problème de croissance ; maladie d'Osgood-Schlatter bilatérale ; légère scoliose ; injection antalgique il y a 6-7 mois"], ["Membres inférieurs", "Le gauche est plus court d'environ 0,5 cm ; semelles / talonnettes depuis mars 2026 (adaptation de 6 semaines) : douleurs diminuées"], ["Kiné antérieure", "18 séances (mobilisations, étirements) ; AUCUN renforcement ; douleur au WBLT (tibial antérieur) découverte au cours de thérapie manuelle"], ["Sport", "Course depuis 3 ans (10 km en 40 min, semi en 1 h 30, marathon en 3 h 30) ; football (ancien national 2 jeunes ; 3 entraînements + 1-2 matchs par semaine, maintenant entre copains) ; natation (2 km) ; charge antérieure estimée à 25-30 h par semaine ; travail en carrière avec port de charges lourdes après le CESS (arrêt du sport)"], ["Hygiène de vie", "Sommeil perturbé (TDAH) : 4 h puis 6 h par nuit, fatigue au réveil ; mélatonine et plantes sans effet ; 2,5-3 L d'eau ; alimentation équilibrée ; pas de tabac ; alcool occasionnel"]], ["Élément", "Données du CR"])}
<p><b>Synthèse du CR</b> : patient jeune et très actif, lombalgie chronique de 2 ans avec spondylolyse débutante sans déplacement, protrusions et légère scoliose ; douleurs surtout en flexion avec tiraillement du MI gauche ; amélioration avec les semelles ; <b>charge sportive importante</b> sans renforcement structuré et <b>récupération insuffisante</b> (sommeil).</p>
${W("La spondylolyse fait classiquement mal en EXTENSION, alors que Jonas a mal en FLEXION avec un tiraillement du MI : la composante discale (protrusions) doit aussi être explorée (neuro, Lasègue, Slump, voir la cellule OTR). C'est une piste de raisonnement, pas une conclusion du CR.")}` },
      { id: "jbil", titre: "4. Jonas : ordre et pratique des tests", src: ["sp_0810", "sp_bilmusc"], html: `
<p><b>Objectif du bilan</b> (CR) : évaluer la mobilité, le contrôle moteur lombo-pelvien, l'équilibre, la force et les éventuelles instabilités des membres inférieurs.</p>
${T([
["1", "Étoile de Maigne", "Commencer par un test DEBOUT ; mobilité active globale du rachis, mouvement marqueur."],
["2", "WBLT (fente en charge, genou au mur)", "Mobilité de cheville. Résultat : gauche douloureux au tibial antérieur ; droite sans douleur mais déficit de 3,5 (unité non précisée dans le CR)."],
["3", "Y-Balance Test", "Équilibre dynamique."],
["4", "Single leg stand", "Mains sur les hanches, regard horizontal, 30 s par côté, yeux ouverts puis fermés ; ressenti et appréhension."],
["5", "Single leg squat", "Sur step, mains sur les hanches, regard horizontal, le talon touche le sol puis on remonte ; chercher un valgus dynamique."],
["6", "Contrôle moteur lombo-pelvien", "ASLR, pelvic belt test, prone instability test."],
["7", "Mobilité de hanche", "Amplitudes."],
["8", "Force", "Dynamométrie, notamment du tibial antérieur."],
["9", "Shirado et Sorensen", "Endurance musculaire du tronc."],
["10", "Plateforme de force (VALD HumanTrak)", "Analyse objective du mouvement, de l'équilibre et des asymétries."]
], ["Ordre", "Test", "Comment / pourquoi"])}
<p><b>Points importants</b> : se placer face au patient ; toujours montrer le mouvement avant de le faire réaliser ; consignes simples et précises ; observer la qualité, les compensations et les asymétries ; prendre en compte le ressenti et l'aspect psychologique (équilibre, stabilité). <b>À surveiller</b> : un valgus dynamique au single leg squat, qui oriente vers un déficit de contrôle du membre inférieur, notamment du <b>moyen fessier</b>.</p>
<p class="small">Normes de la fiche transversale : Shirado 85 s (femmes), 183 s (hommes), 41 s chez les lombalgiques ; Sorensen 85-195 s (femmes), 87-240 s (hommes). Les fiches OTR citent d'autres valeurs : voir les tests.</p>` },
      { id: "ketty", titre: "5. Ketty : douleur lombo-fessière en powerlifting (CR 19/11/2026)", src: ["sp_ketty", "sih", "sijmk"], html: `
${T([["Douleur", "Lombaire DROITE projetée vers la fesse, apparue progressivement depuis 1 an et demi"], ["Gestes", "Squat (barre basse, « low bar ») ; soulevé de terre : phase excentrique et dérack de la barre"], ["Seuil", "À partir de 60 kg ; diminue pendant le déload (baisse du poids), revient constamment quand la charge remonte"], ["Kiné antérieure", "Renforcement du moyen fessier, stabilité lombaire et pelvienne : sans amélioration"], ["Irritabilité le jour du bilan", "6/10 sur son squat"]], ["Anamnèse", "Données"])}
${T([["Bilan sacro-iliaque", "Test de cisaillement fémoral (thigh thrust) et test de distraction POSITIFS → selon l'algorithme de Laslett (fiche « Sacro-iliaque »), ces deux tests positifs impliquent la sacro-iliaque"], ["Observation du squat", "Phase excentrique avec surtout de la flexion de hanche et beaucoup d'antéversion du bassin"], ["Plateformes de force", "Squat à la barre libre non chargée : asymétrie, environ 4 à 10 % de force en plus développée sur la jambe droite"]], ["Bilan", "Résultat"])}
<p><b>Modification des symptômes</b> (point de départ : squat à 6/10) :</p>
${T([["Squat avec les talons surélevés sur des disques", "5/10"], ["Activation de l'ischio-jambier droit (deadlift unilatéral, 14 kg) pour favoriser le tilt postérieur de l'os coxal, puis squat", "4/10"], ["Activation du carré des lombes (inclinaisons gauches avec poids), puis squat", "4/10"], ["Squat le plus droit possible avec une légère rétroversion du bassin tout le long", "0/10 (peu stable : elle doit se tenir légèrement, car elle change de schéma)"]], ["Modification", "Douleur"])}
<p><b>Traitement proposé</b> : 1) diminuer les charges et travailler la nouvelle technique de squat (moins de flexion de hanche et d'antéversion, rétroversion conscientisée tout le long) ; 2) imprimer le nouveau schéma moteur d'abord au TRX ou à la barre guidée, puis repasser à la barre libre ; 3) travail de mobilité du bassin en parallèle.</p>` },
      { id: "modif", titre: "6. Le raisonnement par modification des symptômes", src: ["sp_ketty", "sp_1510", "sp_0810", "o1212"], html: `
<p>Principe commun à plusieurs CR sport : partir du <b>geste qui reproduit la douleur</b>, changer un seul paramètre et noter l'EVA. Ce qui fait baisser la douleur devient l'axe de traitement (et un argument d'éducation).</p>
${T([["Ketty (19/11)", "Squat 6/10 → 0/10 en rétroversion, tronc droit", "Technique de squat, contrôle du bassin"], ["Manon (15/10)", "WBLT gauche 6/10 → 2/10 quand on antériorise le tibia", "Composante articulaire de la cheville"], ["Noé (08/10)", "Douleur d'épaule améliorée par une rotation postérieure de la clavicule", "Acromio-claviculaire, taping"], ["Janelle (15/10)", "Douleur du poignet 7/10 → 3/10 avec une stabilisation manuelle", "Tape de stabilisation"], ["Sacro-iliaque (CR 12/12/2024)", "Technique validée si la douleur baisse d'environ 30 % pour la même amplitude", "Repère chiffré"]], ["Cas", "Modification", "Ce que ça oriente"])}
<p>Ce n'est pas un diagnostic de structure : c'est un guide. Un résultat très positif (0/10) peut s'accompagner d'une perte de stabilité (nouveau schéma) : progresser avec des aides (TRX, barre guidée) puis les retirer.</p>` },
      { id: "obj", titre: "7. Objectifs (court, moyen, long terme)", src: ["sp_ketty", "sp_0810", "sp_spondc"], html: `
${T([["Court terme", "Ketty : diminuer la douleur en baissant les charges et en changeant la technique (0/10 au squat modifié) ; éduquer (lien technique - douleur). Jonas : éduquer (charge, récupération, sommeil), diminuer la douleur, commencer le contrôle moteur lombo-pelvien."], ["Moyen terme", "Ketty : automatiser le nouveau schéma (TRX → barre guidée → barre libre), mobilité du bassin, réaugmenter progressivement la charge. Jonas : renforcement (jamais fait) du tronc et des membres inférieurs, contrôle du valgus, endurance du tronc ; spondylolyse : éviter l'hyperextension contraignante."], ["Long terme", "Retour aux charges et au volume antérieurs sans douleur, gestion autonome de la charge, prévention des récidives."]], ["Terme", "Objectifs"])}
<p class="small">Le CR de Jonas ne donne pas d'objectifs : ceux-ci sont construits à partir de sa synthèse clinique et du cours de spondylolyse (propositions).</p>` },
      { id: "ttt", titre: "8. Traitement et gestion de la charge", src: ["sp_ketty", "sp_spondc", "sp_0810", "sp_spondr"], html: `
${UL(["<b>Ketty</b> : baisser la charge ; nouvelle technique de squat (moins de flexion de hanche et d'antéversion, rétroversion conscientisée) ; d'abord au TRX ou à la barre guidée, puis barre libre ; mobilité du bassin.",
"<b>Jonas</b> (propositions à partir des cours) : renforcement progressif (jamais réalisé), contrôle moteur lombo-pelvien, endurance du tronc, contrôle du membre inférieur (valgus, moyen fessier), mobilité de cheville (WBLT) ; gestion de la charge sportive et du sommeil ; pour la spondylolyse : gainage du profond vers le superficiel, étirements (IJ, triceps suraux, psoas, droit fémoral), harmonie des courbures, éviter l'hyperextension contraignante.",
"<b>Gestion de la charge</b> (CR 08/10, cas Noé) : surveiller la douleur pendant l'exercice, juste après, le soir et à 24 h avant de progresser.",
"<b>Talonnettes</b> chez Jonas : déjà en place (inégalité de 0,5 cm), avec une baisse des douleurs."])}` }
    ],
    qcm: [], patients: [], cas: []
  };
  FICHES.push(lombo);
  lombo.qcm.push(
    q("j01", "drap", "Drapeaux ROUGES du rachis (plusieurs réponses) :", ["Douleur nocturne d'aggravation progressive", "Troubles sphinctériens", "Perte de poids inexpliquée", "Âge de début inférieur à 20 ans"], ["Douleur mécanique qui cède au repos"], "sp_drap", "Cours De Smet : douleur non mécanique, signes neurologiques étendus, perte de poids, âge < 20 ou > 55 ans…"),
    q("j02", "drap", "Drapeaux JAUNES :", ["Indicateurs psychosociaux du passage à la chronicité (peur, évitement, croyances)"], ["Signes d'une fracture", "Problèmes liés à la politique de l'entreprise", "Signes d'infection"], "sp_drap", "Les drapeaux noirs concernent l'entreprise et le système d'assurance."),
    q("j03", "drap", "Drapeau ORANGE (cours 1 sport) :", ["Atteinte que le patient peut s'infliger lui-même et qui peut mettre sa vie en jeu"], ["Trouble du sommeil", "Problème d'assurance", "Douleur mécanique"], "sport1", "Défini au cours 1 de Papalia."),
    q("j04", "drap", "Origines de lombalgie à évoquer chez le sportif (tableau) (plusieurs réponses) :", ["Entorse zygapophysaire", "Sacro-iliaque", "Fracture de stress (spondylolyse)"], ["Sténose foraminale du sujet âgé"], "sp_tablomb", "Synthèse « tableau des pathologies lombaires »."),
    q("j05", "spondy", "Spondylolyse :", ["Fracture de stress de l'isthme sans déplacement de la vertèbre"], ["Glissement d'une vertèbre", "Hernie discale", "Arthrose facettaire"], "sp_spondc", "Le glissement = spondylolisthésis."),
    q("j06", "spondy", "Mouvements répétés en cause dans la spondylolyse :", ["Hyperextension et rotations"], ["Flexion pure lente", "Inclinaison latérale seule", "Aucun mouvement"], "sp_spondc", "Sports en hyperextension (gym…)."),
    q("j07", "spondy", "Vertèbre la plus souvent touchée :", ["L5"], ["C7", "T12", "L1"], "sp_spondr", "Changement de courbure → contraintes sur l'isthme."),
    q("j08", "spondy", "Signe clinique commun de la spondylolyse :", ["Douleur en hyperextension lombaire, soulagée par la flexion"], ["Douleur en flexion soulagée par l'extension", "Blocage du genou", "Douleur nocturne thoracique"], "sp_spondc", "Pathologie de la colonne postérieure."),
    q("j09", "spondy", "Classification du glissement d'un spondylolisthésis :", ["Meyerding"], ["Munich", "Fredericson", "Kellgren"], "sp_spondr", "Bas niveau < 50 %, haut niveau > 50 %."),
    q("j10", "spondy", "Dissociation radio-clinique dans la spondylolyse :", ["Le glissement visible à la radio n'est pas corrélé à la gêne fonctionnelle"], ["La radio est toujours normale", "La douleur prouve le grade", "On ne fait jamais de radio"], "sp_spondr", "Synthèse : « pas de corrélation »."),
    q("j11", "spondy", "Grade II asymptomatique chez l'adolescent :", ["Observation, conseils, éviter les sports de contact et en hyperextension"], ["Chirurgie immédiate", "Repos au lit", "Aucun conseil"], "sp_spondc", "Cours « Spondylolyse et spondylolisthésis »."),
    q("j12", "spondy", "Spondylolyse symptomatique de bas grade : traitement de 1re intention", ["Conservateur : modifier les activités, kiné (gainage, étirements, aérobie, éducation) ± corset"], ["Arthrodèse d'emblée", "Immobilisation plâtrée", "Aucun traitement"], "sp_spondc", "Chirurgie si échec après 6 mois."),
    q("j13", "spondy", "Muscles à étirer dans la rééducation de la spondylolyse (plusieurs réponses) :", ["Ischio-jambiers", "Psoas et droit fémoral", "Triceps suraux"], ["Abdominaux profonds"], "sp_spondc", "Les abdominaux sont à renforcer (gainage)."),
    q("j14", "spondy", "Attitude de Phalen-Dickson :", ["Hanches et genoux fléchis, cyphose lombo-sacrée, sacrum vertical, tronc projeté en avant"], ["Gibbosité à la flexion", "Cou de vautour", "Hyperextension des genoux"], "sp_spondd", "Spondylolisthésis important (déséquilibre gravitaire antérieur)."),
    q("j15", "spondy", "Bilan neurologique dans la spondylolyse (synthèse) :", ["Seulement en cas de spondylolisthésis"], ["Systématique et complet chez tous", "Jamais", "Uniquement chez l'enfant"], "sp_spondd", "Signes neurologiques rares : s'ils sont présents, grand déplacement ou instabilité."),
    q("j16", "jonas", "Jonas a mal surtout :", ["En flexion du rachis, avec un tiraillement du MI gauche"], ["En extension uniquement", "La nuit uniquement", "Au genou"], "sp_0810", "Motif du CR du 08/10/2026."),
    q("j17", "jonas", "Imagerie de Jonas (plusieurs réponses) :", ["Protrusions discales L4-L5 et L5-S1", "Début de spondylolyse sans spondylolisthésis"], ["Hernie exclue avec fracture du sacrum"], "sp_0810", "Plus légère scoliose et Osgood-Schlatter bilatéral en antécédents."),
    q("j18", "jonas", "Ce qui a diminué les douleurs de Jonas :", ["Les semelles / talonnettes (MI gauche plus court de 0,5 cm)"], ["Les 18 séances de mobilisation", "L'arrêt total du sport", "Une chirurgie"], "sp_0810", "Port depuis mars 2026, après 6 semaines d'adaptation."),
    q("j19", "jonas", "Lacune de la prise en charge antérieure de Jonas :", ["Aucun renforcement musculaire"], ["Trop de renforcement", "Trop de proprioception", "Aucune mobilisation"], "sp_0810", "18 séances de mobilisations et d'étirements uniquement."),
    q("j20", "jonas", "Charge sportive antérieure estimée de Jonas :", ["25 à 30 h par semaine"], ["2 h par semaine", "5 h par mois", "60 h par semaine"], "sp_0810", "Course, football, natation."),
    q("j21", "jonas", "Facteur de récupération insuffisante chez Jonas :", ["Sommeil court et fatigue au réveil (TDAH)"], ["Hydratation de 3 L", "Alimentation équilibrée", "Absence de tabac"], "sp_0810", "4 h puis 6 h de sommeil par nuit."),
    q("j22", "jbil", "Par quel test commencer le bilan de Jonas ?", ["Un test debout : l'étoile de Maigne"], ["Le Sorensen", "La plateforme de force", "Le prone instability test"], "sp_0810", "Ordre du CR."),
    q("j23", "jbil", "Résultat du WBLT de Jonas :", ["Gauche douloureux au tibial antérieur ; droite non douloureuse avec un déficit"], ["Normal des deux côtés", "Impossible à réaliser", "Douleur au tendon d'Achille droit"], "sp_0810", "Le CR note un déficit de 3,5 à droite."),
    q("j24", "jbil", "Single leg stand selon le CR :", ["Mains sur les hanches, regard horizontal, 30 s par côté, yeux ouverts puis fermés"], ["Pieds joints, 60 s, bras croisés", "Sur un coussin, 5 min", "En sautant"], "sp_0810", "Recueillir le ressenti et l'appréhension."),
    q("j25", "jbil", "Valgus dynamique au single leg squat :", ["Oriente vers un déficit de contrôle du MI, notamment du moyen fessier"], ["Prouve une spondylolyse", "Est normal", "Indique une hernie"], "sp_0810", "Point à surveiller du CR."),
    q("j26", "jbil", "Tests du contrôle moteur lombo-pelvien cités pour Jonas (plusieurs réponses) :", ["ASLR", "Pelvic belt test", "Prone instability test"], ["Test de Lachman"], "sp_0810", "Contrôle lombo-pelvien."),
    q("j27", "jbil", "Shirado et Sorensen évaluent :", ["L'endurance musculaire du tronc (fléchisseurs et extenseurs)"], ["La mobilité de cheville", "La force de préhension", "L'équilibre unipodal"], "sp_0810", "Normes : voir les tests."),
    q("j28", "jbil", "Conseils de pratique pendant les tests (plusieurs réponses) :", ["Se placer face au patient", "Montrer le mouvement avant", "Consignes simples et précises", "Observer compensations et asymétries"], ["Ne jamais expliquer le test"], "sp_0810", "Plus le ressenti et l'aspect psychologique."),
    q("j29", "jbil", "Plateforme de force (VALD HumanTrak) :", ["Analyse objective du mouvement, de l'équilibre et des asymétries"], ["Mesure de la densité osseuse", "Mesure de la saturation", "Échographie dynamique"], "sp_0810", "Dernier test de l'ordre du CR."),
    q("j30", "ketty", "Ketty a mal :", ["En lombaire droit avec projection vers la fesse, au squat et au soulevé de terre, dès 60 kg"], ["Au genou gauche en course", "À l'épaule au développé couché", "Au repos uniquement"], "sp_ketty", "Douleur progressive depuis 1 an et demi."),
    q("j31", "ketty", "Phases douloureuses du soulevé de terre chez Ketty :", ["Phase excentrique et dérack de la barre"], ["Uniquement la phase concentrique", "Uniquement au repos", "L'échauffement"], "sp_ketty", "Anamnèse du CR."),
    q("j32", "ketty", "Le déload (baisse du poids) chez Ketty :", ["Diminue la douleur, qui revient quand la charge remonte"], ["Aggrave la douleur", "Ne change rien", "La fait disparaître définitivement"], "sp_ketty", "Douleur dépendante de la charge."),
    q("j33", "ketty", "Tests sacro-iliaques positifs chez Ketty :", ["Thigh thrust (cisaillement fémoral) et distraction"], ["Lachman et tiroir", "FABER seul", "Aucun"], "sp_ketty", "Selon l'algorithme de Laslett : SI impliquée."),
    q("j34", "ketty", "Algorithme de Laslett : thigh thrust ET distraction positifs :", ["La sacro-iliaque est impliquée"], ["On élimine la sacro-iliaque", "Il faut faire 10 tests de plus", "C'est une hernie"], "sih", "Un seul positif → compression ; si négative → sacral thrust."),
    q("j35", "ketty", "Observation du squat de Ketty :", ["Phase excentrique avec beaucoup de flexion de hanche et d'antéversion du bassin"], ["Rétroversion permanente", "Genoux en varus", "Talons décollés"], "sp_ketty", "Base de la modification des symptômes."),
    q("j36", "ketty", "Plateformes de force (squat à vide) chez Ketty :", ["4 à 10 % de force en plus à droite"], ["Symétrie parfaite", "50 % en plus à gauche", "Impossible à mesurer"], "sp_ketty", "Asymétrie."),
    q("j37", "modif", "Modification qui supprime la douleur au squat de Ketty :", ["Squat le plus droit possible avec légère rétroversion du bassin (0/10)"], ["Talons surélevés (0/10)", "Charge doublée", "Squat plus profond en antéversion"], "sp_ketty", "Talons surélevés : 5/10 seulement."),
    q("j38", "modif", "Activation des IJ droits (deadlift unilatéral 14 kg) avant le squat :", ["Douleur à 4/10 (tilt postérieur de l'os coxal)"], ["Douleur à 10/10", "Douleur à 0/10", "Aucune mesure"], "sp_ketty", "Idem avec le carré des lombes (inclinaisons gauches)."),
    q("j39", "modif", "Pourquoi Ketty doit-elle se tenir légèrement au squat modifié ?", ["Elle change de schéma moteur : moins stable au début"], ["Elle a un vertige", "Elle a une fracture", "C'est une règle du powerlifting"], "sp_ketty", "D'où l'apprentissage au TRX ou à la barre guidée."),
    q("j40", "modif", "Un test de modification des symptômes sert à :", ["Orienter le traitement (et éduquer), pas à poser un diagnostic de structure"], ["Remplacer l'imagerie", "Mesurer la force maximale", "Exclure un drapeau rouge"], "sp_ketty", "Principe commun aux cas Ketty, Manon, Noé, Janelle."),
    q("j41", "modif", "Seuil de validation d'une technique sacro-iliaque (CR 12/12/2024) :", ["Douleur diminuée d'environ 30 % pour la même amplitude"], ["5 %", "100 %", "Aucun seuil"], "o1212", "Repère chiffré du CR OTR."),
    q("j42", "ttt", "Traitement proposé à Ketty (plusieurs réponses) :", ["Diminuer les charges", "Nouvelle technique avec rétroversion conscientisée", "TRX ou barre guidée avant la barre libre", "Mobilité du bassin"], ["Continuer le renforcement du moyen fessier seul, comme avant"], "sp_ketty", "Le renforcement du moyen fessier seul n'avait rien changé."),
    q("j43", "ttt", "Gestion de la charge (CR 08/10) : quand surveiller la douleur ?", ["Pendant l'exercice, juste après, le soir et à 24 h"], ["Seulement pendant", "Seulement le lendemain matin", "Jamais"], "sp_0810", "Avant de progresser."),
    q("j44", "ttt", "Spondylolyse : geste à éviter en rééducation", ["L'hyperextension lombaire contraignante"], ["Le gainage", "Les étirements des IJ", "La marche"], "sp_spondc", "Activité adaptée, non contraignante pour la charnière lombo-sacrée."),
    q("j45", "obj", "Objectif de moyen terme cohérent pour Jonas :", ["Renforcement progressif du tronc et des MI avec contrôle du valgus"], ["Arrêt définitif de tout sport", "Chirurgie de la spondylolyse", "Uniquement des massages"], "sp_0810", "Le renforcement n'a jamais été fait.")
  );
  lombo.patients.push(
    { id: "sp_p_jonas", nom: "Jonas, 25 ans · lombalgie chronique du sportif (protrusions, spondylolyse débutante), CR sport 08/10/2026", origine: "cours", src: "sp_0810", desc: "Course, football, natation (25-30 h/semaine auparavant) ; douleur en flexion, tiraillement du MI gauche ; talonnettes ; sommeil court.", attrs: { douleurs: [{ zone: "lombaire", type: "mecanique" }, { zone: "cuisseG", type: "neuropathique" }], fatigue: true } },
    { id: "sp_p_ketty", nom: "Ketty · powerlifteuse, douleur lombaire droite projetée vers la fesse (CR sport 19/11/2026)", origine: "cours", src: "sp_ketty", desc: "Squat barre basse et soulevé de terre dès 60 kg ; thigh thrust et distraction positifs ; squat 6/10 → 0/10 en rétroversion.", attrs: { douleurs: [{ zone: "lombaire", type: "mecanique", eva: 6 }, { zone: "sacrum", type: "mecanique" }] } },
    { id: "sp_p_gym", nom: "Gymnaste de 15 ans · lombalgie en extension (cas d'entraînement)", origine: "invente", src: "sp_spondc", desc: "Douleur lombaire « en barre » aux renversements arrière, soulagée en flexion ; épineuse de L5 sensible.", attrs: { douleurs: [{ zone: "lombaire", type: "mecanique", eva: 5 }] } },
    { id: "sp_p_cross", nom: "Pratiquant de CrossFit de 30 ans · lombalgie avec signes d'alerte (cas d'entraînement)", origine: "invente", src: "sp_drap", desc: "Douleur lombaire après un soulevé de terre lourd, fourmillements du périnée, difficulté à uriner.", attrs: { douleurs: [{ zone: "lombaire", type: "neuropathique", eva: 8 }], anxiete: true } }
  );
  lombo.cas.push(
    CAS({ id: "sp_c_jonas", origine: "cours", src: ["sp_0810", "sp_spondc"], patient: "sp_p_jonas", titre: "Jonas, 25 ans : lombalgie du sportif avec protrusions et spondylolyse débutante (CR sport 08/10/2026)",
      fiche: "Jonas, 25 ans, étudiant en kinésithérapie, très sportif ; lombalgie depuis environ 2 ans, majorée en flexion, avec un tiraillement du MI gauche. Le CR donne l'anamnèse et l'ordre des tests ; les résultats non donnés sont indiqués, et le traitement est construit avec les cours.",
      anam: [
        ["Depuis quand, et qu'est-ce qui déclenche la douleur ?", "Environ 2 ans ; majorée en flexion du rachis ; tiraillement dans le MI gauche.", 1],
        ["Imagerie, avis médical, traitements ?", "Protrusions L4-L5 et L5-S1, spondylolyse débutante sans listhésis ; injection antalgique il y a 6-7 mois.", 1],
        ["Antécédents ?", "Problème de croissance, Osgood-Schlatter bilatéral, légère scoliose ; MI gauche plus court de 0,5 cm.", 1],
        ["Qu'est-ce qui a aidé ?", "Les semelles / talonnettes depuis mars 2026 (6 semaines d'adaptation).", 1],
        ["Kiné déjà faite ?", "18 séances de mobilisations et d'étirements, aucun renforcement.", 1],
        ["Sport : quoi, combien ?", "Course (10 km en 40 min, marathon en 3 h 30), football (3 entraînements + 1-2 matchs, maintenant entre copains), natation 2 km ; 25-30 h par semaine auparavant.", 1],
        ["Travail, port de charges ?", "Travail en carrière avec charges lourdes après le CESS (arrêt du sport à ce moment).", 2],
        ["Sommeil ?", "TDAH : 4 h puis 6 h par nuit, fatigue au réveil ; mélatonine et plantes sans effet.", 1],
        ["Hydratation, alimentation, tabac, alcool ?", "2,5-3 L, équilibrée, pas de tabac, alcool occasionnel.", 2],
        ["Signes d'alerte : douleur nocturne, sphincters, périnée, perte de poids, fièvre ?", "Non mentionnés dans le CR : à vérifier systématiquement.", 1],
        ["Quelle est votre équipe de football préférée ?", "Hors sujet.", 3]
      ],
      bil: [
        ["Étoile de Maigne (debout)", "Premier test (debout) ; résultat non détaillé dans le CR.", true, ["sp_maigne"]],
        ["WBLT", "Gauche : douleur au tibial antérieur ; droite : pas de douleur mais déficit de 3,5.", true, ["lunge"]],
        ["Y-Balance Test", "Équilibre dynamique (résultat non donné).", true, ["sebt"]],
        ["Single leg stand", "30 s par côté, yeux ouverts puis fermés, ressenti et appréhension (résultat non donné).", true, ["sp_sls"]],
        ["Single leg squat sur step", "Chercher un valgus dynamique (résultat non donné).", true, ["sp_slsq"]],
        ["Contrôle lombo-pelvien : ASLR, pelvic belt, prone instability", "Résultats non donnés.", true, ["aslr", "prone"]],
        ["Mobilité de hanche", "Résultat non donné.", true],
        ["Dynamométrie (tibial antérieur)", "Résultat non donné.", true, ["sp_dyna"]],
        ["Shirado et Sorensen", "Endurance du tronc (résultats non donnés).", true, ["sp_shirado", "sp_sorensen"]],
        ["Plateforme de force", "Asymétries (résultat non donné).", true, ["sp_plateforme"]],
        ["Bilan neurologique (Lasègue, Slump) au vu du tiraillement", "Non cité dans le CR ; pertinent pour la composante discale (voir la cellule OTR).", false, ["sp_lasegue", "sp_slump"]]
      ],
      choix: [
        ["Hypothèses et raisonnement", "Coche les propositions justes.", [
          ["Charge sportive très élevée sans renforcement structuré, avec une récupération insuffisante", true, "Synthèse clinique du CR."],
          ["La douleur en FLEXION avec tiraillement du MI fait aussi penser à la composante discale (protrusions)", true, "La spondylolyse fait classiquement mal en extension."],
          ["La spondylolyse explique à elle seule une douleur majorée en flexion", false, "Le cours décrit une douleur aggravée par l'extension."],
          ["L'âge de 25 ans et l'absence de signe neurologique grave rassurent, mais les drapeaux rouges doivent être vérifiés", true, "Toujours exclure les red flags."],
          ["Les semelles ont aidé : l'inégalité de longueur était une piste pertinente", true, "Baisse des douleurs depuis mars 2026."]
        ], "sp_0810"],
        ["Objectifs et traitement (propositions à partir des cours)", "Coche les propositions cohérentes.", [
          ["Éducation : charge, récupération, sommeil", true, "Récupération insuffisante."],
          ["Renforcement progressif du tronc (gainage profond → superficiel) et des membres inférieurs", true, "Jamais réalisé ; recommandé dans la spondylolyse."],
          ["Contrôle moteur lombo-pelvien et contrôle du valgus (moyen fessier)", true, "Objectifs du bilan du CR."],
          ["Éviter l'hyperextension contraignante tant que la spondylolyse est symptomatique", true, "Cours de spondylolyse."],
          ["Surveiller la douleur pendant, après, le soir et à 24 h avant de progresser", true, "Gestion de la charge (CR 08/10)."],
          ["Poursuivre uniquement les mobilisations passives", false, "18 séances sans renforcement : pas assez."]
        ], "sp_spondc"]
      ],
      corr: `<p><b>Ce que dit le CR</b> : jeune sportif à très forte charge (25-30 h par semaine), lombalgie chronique avec spondylolyse débutante, protrusions et légère scoliose ; douleur en flexion avec tiraillement du MI gauche ; amélioration avec les semelles ; jamais de renforcement ; sommeil insuffisant. Ordre des tests : Maigne debout → WBLT → Y-balance → single leg stand → single leg squat → ASLR, pelvic belt, prone instability → hanche → dynamomètre → Shirado / Sorensen → plateforme.</p>
<p><b>Ce qu'on en tire</b> (propositions) : éducation (charge, récupération), renforcement progressif, contrôle lombo-pelvien et du membre inférieur, mobilité de cheville, reprise sportive guidée par la douleur à 24 h ; exploration de la composante discale si le tiraillement persiste.</p>
${W("Le CR ne donne ni tous les résultats ni le traitement de Jonas : la partie traitement de ce cas est construite avec le cours de spondylolyse et les principes du cours sport (voir Remarques MSP).")}` }),
    CAS({ id: "sp_c_ketty", origine: "cours", src: ["sp_ketty", "sih"], patient: "sp_p_ketty", titre: "Ketty, powerlifteuse : douleur lombo-fessière droite au squat (CR sport 19/11/2026)",
      fiche: "Pratiquante de powerlifting ; douleur lombaire droite projetée vers la fesse, apparue progressivement depuis 1 an et demi. Irritabilité initiale de 6/10 sur son squat le jour du bilan.",
      anam: [
        ["Où avez-vous mal ? Depuis quand ?", "Lombaire droit, projeté vers la fesse ; progressivement depuis 1 an et demi.", 1],
        ["Quels gestes font mal ?", "Squat barre basse ; soulevé de terre (phase excentrique et dérack).", 1],
        ["À partir de quelle charge ?", "60 kg ; diminue en déload, revient quand la charge remonte.", 1],
        ["Qu'avez-vous déjà fait ?", "Kiné : renforcement du moyen fessier, stabilité lombaire et pelvienne, sans amélioration.", 1],
        ["Douleur à combien sur votre squat aujourd'hui ?", "6/10.", 1],
        ["Drapeaux rouges (nuit, neurologique, périnée, perte de poids) ?", "Non mentionnés dans le CR : à vérifier systématiquement.", 1],
        ["Quel est votre record au développé couché ?", "Sans rapport avec la plainte.", 3]
      ],
      bil: [
        ["Bilan sacro-iliaque : thigh thrust et distraction", "Positifs : sacro-iliaque impliquée (Laslett).", true, ["thighthrust", "distraction", "siclust"]],
        ["Observation technique du squat", "Phase excentrique avec surtout de la flexion de hanche et beaucoup d'antéversion.", true],
        ["Plateformes de force (squat à vide)", "Environ 4 à 10 % de force en plus à droite.", true, ["sp_plateforme"]],
        ["Tests de modification des symptômes au squat", "Talons surélevés 5/10 ; IJ droits activés 4/10 ; carré des lombes activé 4/10 ; tronc droit et rétroversion 0/10.", true, ["sp_modsympt"]],
        ["Test de Lachman", "Hors sujet.", false, ["lachman"]]
      ],
      choix: [
        ["Interprétation", "Coche les propositions justes.", [
          ["La sacro-iliaque est impliquée (thigh thrust + distraction positifs)", true, "Algorithme de Laslett."],
          ["Le schéma de squat (flexion de hanche et antéversion) entretient la douleur : la rétroversion la supprime", true, "Modification des symptômes : 0/10."],
          ["Le moyen fessier est la seule cause : il faut continuer exactement le même renforcement", false, "Déjà fait sans amélioration."],
          ["La douleur dépend de la charge (déload)", true, "Elle diminue quand le poids baisse."]
        ], "sp_ketty"],
        ["Traitement", "Coche le plan du CR.", [
          ["Diminuer les charges", true, "Étape 1."],
          ["Travailler la nouvelle technique : moins de flexion de hanche et d'antéversion, rétroversion conscientisée tout le long", true, "Étape 1."],
          ["Imprimer le schéma au TRX ou à la barre guidée, puis repasser à la barre libre", true, "Étape 2."],
          ["Mobilité du bassin en parallèle", true, "Étape 3."],
          ["Arrêter définitivement le powerlifting", false, "Non : on adapte la technique et la charge."]
        ], "sp_ketty"]
      ],
      corr: `<p><b>Raisonnement du cours</b> : douleur lombo-fessière droite dépendante de la charge, tests sacro-iliaques positifs, squat en flexion de hanche et antéversion, asymétrie de force à droite. Les tests de modification montrent que la douleur disparaît avec un squat droit en rétroversion (0/10) : la <b>technique</b> devient la cible du traitement. Plan : baisse des charges, apprentissage du nouveau schéma avec aide (TRX, barre guidée) puis barre libre, mobilité du bassin.</p><p class="small">Tests sacro-iliaques détaillés : fiche OTR « Sacro-iliaque ».</p>` }),
    CAS({ id: "sp_c_gym", origine: "invente", src: ["sp_spondc", "sp_spondr", "sp_drap"], patient: "sp_p_gym", titre: "Gymnaste de 15 ans avec lombalgie en extension (cas d'entraînement)",
      fiche: "Cas construit avec le cours de spondylolyse : gymnaste de 15 ans, 12 h d'entraînement par semaine ; douleur lombaire « en barre » depuis 2 mois aux renversements arrière et en fin de séance, soulagée en flexion ; pas de douleur nocturne ; épineuse de L5 sensible.",
      choix: [
        ["Raisonnement", "Coche les propositions justes.", [
          ["Penser à une spondylolyse (fracture de stress de l'isthme) : jeune sportive en hyperextension répétée", true, "Tableau typique du cours."],
          ["L'âge inférieur à 20 ans est un drapeau rouge du rachis : avis médical et imagerie", true, "Cours « Drapeaux »."],
          ["Continuer les renversements arrière pour « habituer » le dos", false, "Éviter l'hyperextension contraignante."],
          ["Rééducation : gainage, étirements des IJ et de la chaîne antérieure, correction posturale, activité adaptée", true, "Cours."],
          ["Un corset peut être prescrit si les symptômes persistent malgré la modification des activités", true, "Souvent chez l'adolescent symptomatique."],
          ["La chirurgie est la 1re intention", false, "Seulement après échec d'environ 6 mois de conservateur ou haut grade."]
        ], "sp_spondc"]
      ],
      corr: `<p>Jeune sportive, hyperextensions répétées, douleur en barre aggravée par l'extension et soulagée par la flexion, L5 sensible : <b>spondylolyse</b> probable. Âge < 20 ans = drapeau rouge : avis médical (imagerie : radio, SPECT, scanner). Traitement conservateur : modifier l'activité (pas d'hyperextension contraignante), gainage, étirements (IJ, psoas, droit fémoral, triceps), harmonie des courbures, aérobie ; corset si persistance ; retour au sport quand les symptômes ont disparu.</p>` }),
    CAS({ id: "sp_c_cross", origine: "invente", src: ["sp_drap", "sp_tablomb"], patient: "sp_p_cross", titre: "Lombalgie après un soulevé de terre avec troubles urinaires (cas d'entraînement)",
      fiche: "Cas construit avec le cours « Drapeaux » : pratiquant de CrossFit de 30 ans, douleur lombaire aiguë après un soulevé de terre lourd ; depuis ce matin, fourmillements du périnée et difficulté à uriner.",
      choix: [
        ["Décision", "Coche les conduites justes.", [
          ["Drapeaux rouges : paresthésies du périnée et trouble sphinctérien (syndrome de la queue-de-cheval ?)", true, "Cours « Drapeaux »."],
          ["Orientation médicale urgente, pas de traitement kiné ce jour", true, "Urgence."],
          ["Tests de modification des symptômes au soulevé de terre pour l'éduquer", false, "Pas avant d'avoir écarté l'urgence."],
          ["Rassurer : c'est une simple contracture", false, "Les signes neurologiques étendus imposent l'orientation."]
        ], "sp_drap"]
      ],
      corr: `<p>Paresthésies du périnée et trouble urinaire après un effort = <b>drapeaux rouges</b> (symptômes neurologiques étendus, syndrome de la queue-de-cheval à suspecter) : orientation médicale urgente. Le cours 1 sport rappelle que l'examen final contient des drapeaux à déceler.</p>` })
  );

  // ---------------------------------------------------------------------------------
  // FICHE : GENOU DU SPORTIF (plateau tibial + méniscectomie, instabilité, genou opéré, genou arthrosique du coureur)
  // ---------------------------------------------------------------------------------
  const genou = {
    id: "sp_genou", cell: "sport", titre: "Genou du sportif : séquelles de fracture du plateau tibial et de méniscectomie, instabilité et hyperlaxité, genou opéré, genou arthrosique du coureur", court: "Genou du sportif",
    statut: "4 cas des CR sport 2026-27 : footballeur 4 ans après une fracture du plateau tibial et une méniscectomie (01/10), Manon (instabilité, 15/10), Théo (genou opéré d'une tumeur bénigne, 22/10), M. Ben Papalia (genou arthrosique, marathon, instabilité de cheville, 12/11) ; cours « Testing du genou » et synthèses (ménisques, instabilité). Le LCA et le SFP ont leurs fiches ; le genou OTR non sportif est dans la cellule OTR.",
    resume: [
      "<b>Footballeur, 4 ans après</b> une fracture du plateau tibial gauche (en courant), opérée (4 vis retirées 2 ans après) avec <b>moitié du ménisque externe retirée</b> (l'autre moitié « explosée » à l'IRM) : genou qui gonfle après le sport, douleur antéro-externe 0/10 au repos, 5/10 après 20 min, jusqu'à 8/10 ; boiterie ; hyperlaxité.",
      "<b>Contexte psychologique</b> : a doublé son année à cause de la blessure ; craint de devoir arrêter le football ; court avec une attelle qui le rassure ; kiné passée (vélo + TENS) sans effet.",
      "<b>Bilans « intéressants chez lui »</b> : douleur, stabilité, Beighton, ligamentaire (LCA), articulaire, musculaire, psycho (auto-questionnaires KOOS, ACL-RSI, IKDC), fonctionnel (leg stand test, hop test, single leg squat). <b>Avant tout : observer</b> (cicatrice, œdème, signe de la vague).",
      "<b>Toujours comparer au côté sain</b>. Résultats : extension moins ample (œdème ou raideur capsulaire), arrêt plus dur, douleur antéro-interne ; rotations moins amples ; test du ménisque externe : sensation d'instabilité en valgus ; grinding test positif ; Smillie avec valgus désagréable.",
      "<b>Single leg squat</b> : mains sur les hanches, regard devant, pied en regard du repère sur le step, jambe saine puis atteinte ; on <b>compte les erreurs</b>. Traitement de l'instabilité en valgus : single leg squat avec un élastique qui crée le valgus.",
      "<b>Facteurs prédictifs d'arthrose</b> (CR 01/10) : méniscectomie, sédentarité, irrégularité dans le sport (courir, s'arrêter, courir, s'arrêter). Cours : laxité (LCA, LCP, méniscectomie +++), sport très intensif, post-traumatique, incongruence.",
      "<b>Économie méniscale</b> : au-delà d'1/4 de ménisque réséqué, il ne remplit plus ses fonctions → on préfère la suture ou la méniscectomie partielle.",
      "<b>Manon, 19 ans, basket</b> : hyperextension réflexe du genou gauche aux arrêts et aux réceptions, appréhension ++, Beighton 4/9, valgus ; WBLT gauche 6/10, <b>2/10 en antériorisant le tibia</b> ; conclusion de Papalia : instabilité qui crée une grande appréhension → <b>renforcer tout le membre inférieur, des deux côtés</b>, quelle que soit l'articulation en cause.",
      "<b>Théo, 21 ans</b> : genou gauche opéré d'une tumeur bénigne (au-dessus du tubercule intercondylaire) ; dérobement s'il rate une marche ; cicatrice un peu rouge, chaude, adhérente en bas, glaçon positif ; articulaire complet ; objectif : reprendre la course.",
      "<b>M. Ben Papalia, 52 ans</b> (kiné, marathon) : douleur brutale du genou gauche après 2 sorties de 12 km en 3 jours (reprise après une période sans fractionné ni renforcement) ; arthrose de grade III fémoro-tibiale interne et fémoro-patellaire ; douleur nocturne inflammatoire ; hypothèse principale : <b>surcharge</b>.",
      "<b>Son instabilité chronique de cheville</b> (entorses à répétition, « giving way ») se bilante aussi : hop tests, Ankle-GO, Y-balance (score composite), WBLT, SSLBT, équilibre unipodal (la durée importe peu). Genou : testing méniscal, articulaire, inhibition musculaire arthrogène (AMI, évaluée à l'EMG).",
      "<b>Principes de Papalia</b> : « mobilité = produire de la force dans toute l'amplitude » ; faire les exercices que le patient AIME ; terminer l'anamnèse par « Voulez-vous me dire quelque chose en plus ? » ; la profession se précise (charge physique de la journée de 0 à 10)."
    ],
    pro: [
      { id: "plateau", titre: "1. Cas du footballeur : 4 ans après une fracture du plateau tibial et une méniscectomie (CR 01/10/2026)", src: ["sp_0110"], html: `
${T([["Histoire", "Fracture du plateau tibial gauche il y a 4 ans, en courant ; opérée ; 4 vis retirées 2 ans plus tard ; moitié du ménisque externe retirée"], ["Symptômes", "Genou qui gonfle après le sport ; douleur antéro-externe ; EVA 0/10 au repos ; après 20 min d'un simple entraînement 5/10, jusqu'à 8/10 ; boiterie"], ["Antécédents", "RAS"], ["Sport avant", "Football : 4 entraînements par semaine + 1 match le week-end (environ 10 h par semaine)"], ["Sport actuel", "Plus de football depuis 3 semaines ; course 1-2 fois par semaine avec une attelle (3-4 km à 7 min/km) ; l'attelle donne une sensation de stabilité et le rassure"], ["Rééducation", "Kiné arrêtée depuis 3 ans ; pas de diminution de la douleur (vélo + TENS, 3 fois par semaine pendant 3-4 mois)"], ["Médicaments", "Aucun"], ["Moral", "A doublé son année à cause de l'impact de la blessure sur sa fonction ; craint de devoir arrêter complètement le football"], ["Imagerie", "IRM : ménisque retiré à moitié, l'autre moitié « explosée » dans le genou"], ["Autre", "Hyperlaxité"]], ["Élément", "Données du CR"])}
<p><b>Lecture du cas</b> : douleur d'effort avec épanchement après le sport, sur un genou post-traumatique et méniscectomisé (facteurs d'arthrose), chez un jeune hyperlaxe dont le moral est atteint (année doublée, peur d'arrêter le foot) : le bilan doit couvrir la stabilité, la douleur, la fonction ET le psychologique.</p>` },
      { id: "bil01", titre: "2. Bilans du CR 01/10 : ce qu'il faut tester et comment", src: ["sp_0110"], html: `
<p><b>Intéressant chez lui</b> : douleur, stabilité, Beighton (hyperlaxité), ligamentaire (LCA), articulaire, musculaire, psycho (auto-questionnaires : KOOS, ACL-RSI, IKDC), fonctionnel (leg stand test, hop test, single leg squat).</p>
<p><b>Avant tout : observation</b> : cicatrice, œdème, signe de la vague (positif).</p>
${T([
["Flexion", "Pas de différence d'amplitude, sensation de fin de course (SFC) normale, légère douleur en fin d'amplitude"],
["Extension", "Plus d'amplitude du côté sain (probablement l'œdème ou une raideur capsulaire) ; douleur antéro-interne ; SFC : arrêt plus dur que du côté sain"],
["Extension + rotation externe", "Même douleur"],
["Extension + rotation interne", "RAS"],
["Ménisque interne", "RAS"],
["Ménisque externe", "Sensation d'instabilité lors du valgus → traitement : single leg squat avec un élastique qui génère un valgus"],
["Rotations", "Plus d'amplitude du côté sain"],
["Patellaire", "Grinding test positif ; Smillie testé avec du valgus en plus : sensation désagréable"],
["Stabilité", "Leg stand test ; single leg squat : on compte les erreurs par rapport aux conditions du test"]
], ["Test (toujours comparé au côté sain)", "Résultat"])}
<p><b>Critères du single leg squat</b> : mains sur les hanches, regard devant soi, pied en regard du repère sur le step, jambe saine puis jambe pathologique.</p>
<p class="small">Les autres bilans n'ont pas été faits en classe ce jour-là. ASLR : test de stabilité lombo-pelvienne (note du même CR).</p>` },
      { id: "menisque", titre: "3. Ménisques : rôle, lésions, méniscectomie et risque d'arthrose", src: ["sp_mend", "sp_testg", "sp_0110"], html: `
${UL(["<b>Anatomie</b> (synthèse) : ménisque interne en C, externe en O (« CItrOEn ») ; cornes antérieures reliées par le ligament jugal ; l'interne, beaucoup moins mobile (lien avec le semi-membraneux), est le plus souvent lésé (74 %) ; vascularisation périphérique (jeunes, non-fumeurs) ; en charge, les ménisques suivent les condyles. Football et ski sont les sports les plus pourvoyeurs.",
"<b>Mécanismes</b> : compression + rotation axiale, associées au varus / valgus et à la flexion / extension ; ménisque interne : rotation externe, légère flexion, léger valgus pied fixé ; externe : rotation interne, flexion, varus ; hyperflexion puis relèvement brutal ; cours : footballeur qui « shoote dans le vide » (hyperextension).",
"<b>Signes</b> (cours) : un blocage, même temporaire, signe une atteinte méniscale ; blocage en flexion avec perte des derniers degrés d'extension ; corne antérieure : douleur antéro-interne, déclic ; corne postérieure : douleur postéro-interne. Tests : McMurray, grinding test d'Apley, Judet, Cabot, jerk test.",
"<b>Économie méniscale</b> : dès que la résection dépasse 1/4 du ménisque, il ne remplit plus ses fonctions → suture ou méniscectomie partielle plutôt que totale. Suture : zone périphérique vascularisée, patient jeune non-fumeur ; aujourd'hui appui dès le lendemain, éviter les grandes flexions et les rotations, reprise du sport à 3-5 mois.",
"<b>Facteurs d'arthrose</b> : CR 01/10 : méniscectomie, sédentarité, irrégularité dans le sport (courir-s'arrêter-courir-s'arrêter). Cours « Testing du genou » : laxité (LCA, LCP, méniscectomie +++), instabilité fémoro-patellaire, défaut d'axe, profession en flexion et port de charges, sport vraiment intensif, inégalité de longueur ≥ 2 cm, incongruence (cal vicieux, méniscectomie), arthrose secondaire post-traumatique (fracture, entorse, chirurgie) dans plus de 80 % des cas."])}` },
      { id: "instab", titre: "4. Instabilité et hyperlaxité du genou : cas de Manon (CR 15/10/2026)", src: ["sp_1510", "sp_instg"], html: `
${T([["Identité", "19 ans, 1,85 m, 55 kg ; basket depuis 10 ans, 3 fois par semaine"], ["Genou", "Réflexe d'hyperextension du genou gauche quand elle s'arrête, surtout à la réception d'un saut, qui crée de la douleur ; début il y a 2 ans avec un œdème la 1re fois ; médecin : « hyperlaxe », pas de kiné ; béquilles 1 semaine ; peur réelle du mouvement depuis ; seulement au sport"], ["Pied", "Depuis 1 mois, après les entraînements et le lendemain matin : flexion dorsale gauche limitée et douloureuse, surtout sous la malléole interne gauche (parfois droite) ; sensation de blocage à l'avant de la cheville qui « lance » dans le triceps sural"], ["Examens, antécédents", "Aucun"], ["Hygiène de vie", "Sommeil non réparateur (toujours fatiguée) ; 2 L d'eau ; alimentation correcte ; ni alcool ni tabac"]], ["Anamnèse", "Données"])}
${T([["Morpho-statique", "Valgus du genou et hyperextension à gauche ; Beighton 4/9 ; cheville droite en valgus"], ["Douleur", "Après l'hyperextension, à l'arrière du genou au milieu du creux poplité ; 4/10 en activité, 0-1 au repos (plus d'appréhension que de douleur) ; instabilité ressentie autant à droite qu'à gauche"], ["Psycho", "Assez stressée pour son genou, elle y pense beaucoup"], ["Articulaire", "Pas de déficit d'amplitude des genoux (chevilles non vérifiées faute de temps)"], ["Single leg test", "Très difficile d'être stable, plus dur à droite"], ["Test des sauts (saut du step, réception sur un pied)", "Très difficile des deux côtés"], ["WBLT", "Gauche 6/10 avec un très léger écart G/D, droite indolore ; en antériorisant le tibia, la douleur gauche descend à 2/10"]], ["Bilan", "Résultat"])}
<p><b>Conclusion avec M. Papalia</b> : instabilité ++++ qui crée une grande appréhension. Peu importe l'articulation à l'origine de l'instabilité : il faut <b>renforcer ++ tout le membre inférieur, en bilatéral</b>.</p>
<p><b>Rappels de la synthèse « Instabilité du genou »</b> : stabilité passive (os : angle Q, gorge de la trochlée ; capsule et ligaments : LCA, LCP, collatéraux, tractus ilio-tibial, ailerons rotuliens) et active (point d'angle postéro-interne et postéro-externe, quadriceps, IJ, TFL, patte d'oie, fessiers, muscles de la jambe et du pied). Signes : patella encore mobile à 30° de flexion, hyperlaxité (Beighton : comparer au côté sain), douleur latérale de la rotule, Smillie positif.</p>
${W("1,85 m pour 55 kg donne un IMC d'environ 16 : le CR ne le commente pas. Coquille possible, ou maigreur à explorer (fatigue, sommeil non réparateur) : voir Remarques MSP.")}` },
      { id: "postop", titre: "5. Genou opéré : cas de Théo (CR 22/10/2026)", src: ["sp_2210"], html: `
${T([["Identité", "Théo, 21 ans"], ["Histoire", "2025 : en testant son genou gauche en cours, flessum et douleur → IRM : tumeur bénigne au-dessus du tubercule intercondylaire ; opéré le 2 septembre pour l'enlever ; il y a 3 ans, genou gonflé avec suspicion de tumeur"], ["Fonctionnel", "Coucher strict inconfortable ; le genou dérobe s'il rate une marche (instabilité) ; aujourd'hui pas de limitation fonctionnelle mais gêne à l'appui sur le genou (cicatrice)"], ["Prise en charge", "Kiné 2 fois par semaine depuis le 4 septembre ; béquilles 1 semaine pour le confort (appui direct autorisé) ; aucun antalgique"], ["Évolution", "Extension totalement récupérée ; douleur en valgus qui va mieux"], ["Objectif", "Reprendre la course (arrêtée à cause de la chirurgie)"], ["Hygiène, psy", "Pas de tabac, sommeil et moral corrects"]], ["Anamnèse", "Données"])}
${T([["Morpho-statique", "Pas de flessum à gauche"], ["Cutané-trophique", "Cicatrice un peu rouge, un peu plus chaude, un peu gonflée ; signe du glaçon positif ; un peu adhérente sur la partie basse"], ["Articulaire", "Flexion, extension, rotations, valgus, varus : amplitudes et SFC normales"]], ["Bilan", "Résultat"])}
<p class="small">Le CR s'arrête au bilan articulaire : la suite (musculaire, fonctionnel, traitement) n'est pas donnée.</p>` },
      { id: "ben", titre: "6. Genou arthrosique du coureur et instabilité chronique de cheville : M. Ben Papalia (CR 12/11/2026)", src: ["sp_1211", "sp_testg"], html: `
<p><b>Préparer la séance</b> : appel téléphonique (motif, prescription, rappeler serviette et tenue) ; avant l'arrivée, liste de tout ce qu'il faut demander et vérifier.</p>
${T([["Identité", "Ben Papalia, 52 ans, kinésithérapeute ; prépare un marathon (4 séances par semaine)"], ["À approfondir : la profession", "Kiné plutôt sédentaire ou actif ? « Sur une échelle de 0 à 10, quelle est la charge physique de vos journées ? »"], ["Motif", "Douleur au genou gauche, apparue brutalement après une course, pendant l'effort mais surtout après"], ["Douleur", "Sourde, intermittente (« va et vient ») ; soulagée par le repos ; provoquée par la flexion importante ; ancienne ; autotraitement ; douleur nocturne de type inflammatoire avec endormissement compliqué"], ["Antécédents du genou", "Arthrose et suspicion de problème méniscal"], ["Sommeil", "Léger, perturbé (son fils le réveille)"], ["Imagerie", "Il y a 12 ans, puis il y a 2 ans : arthrose augmentée, grade III fémoro-tibial interne et fémoro-patellaire ; IRM : atteinte du compartiment interne et arthrite ; anti-inflammatoire prescrit"], ["Sport passé", "Football 15 ans (2 séances + 1 match) ; entorses de cheville à répétition avec dérobement (« giving way ») = instabilité chronique ; selon lui, elle a provoqué son arthrose précoce du genou"]], ["Anamnèse", "Données"])}
${T([["9 mois de préparation", "0/10"], ["Marathon (il y a 2 mois)", "Couru ; 10 km le lendemain, puis baisse progressive de l'assiduité"], ["Après le marathon", "Arrêt du fractionné et de la musculation / renforcement"], ["Décembre", "Mois agité (fêtes), hygiène de vie dégradée"], ["Janvier", "12 km, puis à nouveau 12 km trois jours plus tard : douleur brutale (hypothèse : surcharge)"], ["Actuellement", "7-8/10 à l'effort"]], ["Période", "Évolution"])}
<p><b>Hypothèses</b> : 1) surcharge (principale) ; 2) chondropathie ; 3) atteinte méniscale (sensation de picotement) ; 4) arthrite, poussée d'arthrose (douleur nocturne inflammatoire).</p>
${T([["Instabilité chronique de cheville", "Hop tests ; Ankle-GO ; Y-Balance Test (score composite = somme des 3 distances ÷ (3 × longueur du MI mesurée depuis l'EIAS)) ; WBLT ; SSLBT ; équilibre unipodal (la durée importe peu, les protocoles sont très variés)"], ["Genou", "Testing méniscal ; bilan articulaire ; inhibition musculaire arthrogène (AMI), évaluée par EMG"]], ["Région", "Tests du CR"])}
<p><b>Rappels du cours « Testing du genou » (gonarthrose)</b> : douleur progressive, intermittente, mécanique, à l'interligne fémoro-tibial interne ou antéro-latéral ; disparaît à l'arrêt et la nuit SAUF poussée inflammatoire ; aggravée en terrain accidenté, au lever de chaise, en descente d'escaliers ; flexion longtemps conservée ; laxité active (valgus dynamique) et passive ; indice de Lequesne pour la sévérité. Facteurs : âge, femme après 50 ans, obésité, surmenage articulaire, laxité, sport très intensif, post-traumatique.</p>` },
      { id: "obj", titre: "7. Objectifs (court, moyen, long terme)", src: ["sp_0110", "sp_1510", "sp_1211", "sp_2210"], html: `
${T([["Footballeur (plateau tibial)", "CT : diminuer douleur et épanchement après l'effort, éduquer (charge, arthrose, régularité), rassurer (peur d'arrêter) ; MT : stabilité (valgus), force et contrôle (single leg squat), réduire la dépendance à l'attelle ; LT : retour au football si possible, régularité de l'activité (facteur protecteur)"], ["Manon (instabilité)", "CT : diminuer l'appréhension, éduquer ; MT : renforcer tout le MI des deux côtés, contrôle de l'hyperextension aux arrêts et réceptions, cheville (flexion dorsale) ; LT : basket sans appréhension"], ["Théo (genou opéré)", "CT : cicatrice (adhérence), épanchement ; MT : stabilité (dérobement), force ; LT : reprise de la course"], ["M. Papalia (genou arthrosique)", "CT : calmer la poussée (surcharge, douleur nocturne), adapter la charge ; MT : reprendre le renforcement abandonné, la cheville instable ; LT : reprise de la course progressive et régulière"]], ["Cas", "Objectifs (propositions construites sur les CR)"])}
<p class="small">Les CR ne donnent pas d'objectifs écrits pour ces cas, sauf la conclusion de Manon (renforcer tout le MI bilatéralement) : ces objectifs sont des propositions cohérentes avec les données.</p>` },
      { id: "ttt", titre: "8. Traitement : principes et exercices tirés des CR", src: ["sp_0110", "sp_1510", "sport1", "sp_1211"], html: `
${UL(["<b>Instabilité en valgus</b> (CR 01/10) : single leg squat avec un élastique qui crée le valgus (le patient doit le contrer).",
"<b>Instabilité généralisée</b> (Manon) : renforcer ++ tout le membre inférieur, des deux côtés, quelle que soit l'articulation en cause.",
"<b>« Mobilité = produire de la force dans toute l'amplitude »</b> (CR 01/10) : la mobilité se travaille en force, pas seulement en passif.",
"<b>Faire les exercices que le patient aime</b> (CR 01/10) : adhésion.",
"<b>Proprioception</b> (cours 1) : laser fixé sur la cheville, 3 repères au mur (flexion dorsale maximale, neutre, flexion plantaire maximale) ; yeux fermés, le patient doit pointer le laser au bon endroit ; à faire chez les instables chroniques. Ne pas confondre reprogrammation neuromotrice et proprioception.",
"<b>Charge</b> (M. Papalia) : la surcharge vient d'une reprise irrégulière (12 km puis 12 km 3 jours plus tard, sans fractionné ni renforcement) : régularité et progressivité ; l'irrégularité est elle-même un facteur d'arthrose.",
"<b>Kiné passive sans effet</b> (vélo + TENS 3-4 mois chez le footballeur) : il faut un travail actif de stabilité et de force."])}` },
      { id: "jury", titre: "9. Conseils de Papalia et phrases utiles", src: ["sp_0110", "sp_1211"], html: `
${UL(["Terminer l'anamnèse par : <b>« Et voulez-vous me dire quelque chose en plus ? »</b> (phrase pertinente).",
"Profession : la préciser (« Pouvez-vous évaluer, sur une échelle de 0 à 10, la charge physique de vos journées ? »).",
"Toujours <b>observer avant de tester</b> (cicatrice, œdème) et <b>comparer au côté sain</b>.",
"Questionnaires : KOOS, ACL-RSI, IKDC pour la dimension psychologique et fonctionnelle.",
"Préparer la séance : appel téléphonique, liste de ce qu'il faut demander et vérifier."])}` }
    ],
    qcm: [], patients: [], cas: []
  };
  FICHES.push(genou);
  genou.qcm.push(
    q("g01", "plateau", "Comment le footballeur s'est-il fracturé le plateau tibial ?", ["En courant"], ["En chutant d'une échelle", "Lors d'un accident de voiture", "En sautant d'un mur"], "sp_0110", "CR du 01/10/2026 : fracture du plateau tibial gauche arrivée en courant."),
    q("g02", "plateau", "Geste chirurgical associé chez ce footballeur :", ["Moitié du ménisque externe retirée ; 4 vis retirées 2 ans plus tard"], ["Ligamentoplastie DIDT", "Prothèse totale de genou", "Suture méniscale complète"], "sp_0110", "IRM : l'autre moitié du ménisque est « explosée »."),
    q("g03", "plateau", "Profil de douleur du footballeur :", ["0/10 au repos, 5/10 après 20 min d'entraînement, jusqu'à 8/10"], ["8/10 au repos, 0/10 à l'effort", "Douleur nocturne permanente", "Aucune douleur"], "sp_0110", "Plus genou qui gonfle après le sport et boiterie."),
    q("g04", "plateau", "Pourquoi le footballeur court-il avec une attelle ?", ["Elle lui donne une sensation de stabilité et le rassure"], ["Le chirurgien l'impose", "Elle corrige un varus", "Elle remplace la kiné"], "sp_0110", "Indice d'appréhension."),
    q("g05", "plateau", "Kiné antérieure du footballeur :", ["Vélo + TENS 3 fois par semaine pendant 3-4 mois, sans diminution de la douleur"], ["Renforcement intensif réussi", "Aucune kiné", "Ligamentoplastie et rééducation"], "sp_0110", "Une prise en charge passive n'a pas suffi."),
    q("g06", "plateau", "Élément psychologique important chez ce footballeur :", ["Il a doublé son année et craint de devoir arrêter le football"], ["Il est indifférent à sa blessure", "Il veut changer de sport sans regret", "Aucun"], "sp_0110", "À explorer (questionnaires, éducation)."),
    q("g07", "bil01", "Que faire AVANT tout test chez lui ?", ["Observer : cicatrice, œdème, signe de la vague"], ["Faire directement le Lachman", "Faire sauter le patient", "Mesurer la force maximale"], "sp_0110", "« Avant tout : observation »."),
    q("g08", "bil01", "Questionnaires cités pour le bilan psycho (plusieurs réponses) :", ["KOOS", "ACL-RSI", "IKDC"], ["MMSE"], "sp_0110", "Auto-questionnaires."),
    q("g09", "bil01", "Tests fonctionnels cités (plusieurs réponses) :", ["Leg stand test", "Hop test", "Single leg squat"], ["Test de Romberg sensibilisé"], "sp_0110", "Liste du CR."),
    q("g10", "bil01", "Extension du genou du footballeur :", ["Moins ample que du côté sain, arrêt plus dur, douleur antéro-interne"], ["Plus ample que du côté sain", "Totalement normale", "Bloquée à 90°"], "sp_0110", "Probablement l'œdème ou une raideur capsulaire."),
    q("g11", "bil01", "Test du ménisque externe chez le footballeur :", ["Sensation d'instabilité lors du valgus"], ["RAS", "Blocage complet", "Claquement en varus"], "sp_0110", "D'où un single leg squat avec un élastique en valgus."),
    q("g12", "bil01", "Grinding test chez le footballeur :", ["Positif"], ["Négatif", "Non réalisé", "Impossible"], "sp_0110", "Plus Smillie avec valgus : sensation désagréable."),
    q("g13", "bil01", "Critères du single leg squat (plusieurs réponses) :", ["Mains sur les hanches", "Regard devant soi", "Pied en regard du repère sur le step", "Jambe saine puis jambe pathologique"], ["Bras tendus devant avec charge"], "sp_0110", "On compte les erreurs par rapport à ces conditions."),
    q("g14", "bil01", "Cotation du single leg squat dans le CR :", ["On compte les erreurs par rapport aux conditions du test"], ["On chronomètre 2 min", "On mesure la distance de saut", "On note la fréquence cardiaque"], "sp_0110", "Méthode du CR du 01/10."),
    q("g15", "bil01", "Règle répétée par le CR pour le bilan articulaire :", ["Toujours comparer au côté sain"], ["Comparer à une norme de livre uniquement", "Ne tester que le côté atteint", "Ne jamais comparer"], "sp_0110", "« TOUJOURS COMPARER AU CÔTÉ SAIN »."),
    q("g16", "menisque", "Ménisque le plus souvent lésé :", ["L'interne (74 %)"], ["L'externe (90 %)", "Les deux autant", "Aucun"], "sp_mend", "Moins mobile, lié au semi-membraneux."),
    q("g17", "menisque", "Économie méniscale : seuil au-delà duquel le ménisque ne remplit plus ses fonctions", ["Résection de plus d'1/4"], ["Plus de 90 %", "Dès 1 %", "Il n'y a pas de seuil"], "sp_mend", "D'où la préférence pour la suture ou la méniscectomie partielle."),
    q("g18", "menisque", "Signe d'atteinte méniscale selon le cours :", ["Un blocage, même temporaire, du genou"], ["Une douleur nocturne thoracique", "Un dérobement de cheville", "Une raideur matinale de 2 h"], "sp_testg", "Blocage en flexion avec perte des derniers degrés d'extension."),
    q("g19", "menisque", "Facteurs prédictifs d'arthrose selon le CR 01/10 (plusieurs réponses) :", ["Méniscectomie", "Sédentarité", "Irrégularité dans le sport"], ["Natation régulière"], "sp_0110", "Courir, s'arrêter, courir, s'arrêter."),
    q("g20", "menisque", "Facteurs favorisant la gonarthrose (cours) (plusieurs réponses) :", ["Laxité : LCA, LCP, méniscectomie", "Sport vraiment intensif", "Inégalité de longueur d'au moins 2 cm"], ["Activité régulière modérée"], "sp_testg", "Plus l'arthrose post-traumatique (> 80 % des gonarthroses sont secondaires)."),
    q("g21", "menisque", "Suture méniscale aujourd'hui (synthèse) :", ["Appui dès le lendemain, éviter grandes flexions et rotations, sport à 3-5 mois"], ["Immobilisation stricte 6 mois", "Course dès J2", "Aucune précaution"], "sp_mend", "Contraindre physiologiquement la suture aide la cicatrisation."),
    q("g22", "instab", "Manon : quand survient l'hyperextension du genou gauche ?", ["Aux arrêts et surtout à la réception d'un saut au basket"], ["En dormant", "Assise au bureau", "En nageant"], "sp_1510", "Seulement au sport."),
    q("g23", "instab", "Score de Beighton de Manon :", ["4/9"], ["0/9", "9/9", "2/9"], "sp_1510", "Hyperlaxité : seuil 4 ou 5/9 selon les supports."),
    q("g24", "instab", "Manon décrit surtout :", ["Une appréhension et une instabilité plus qu'une douleur"], ["Une douleur nocturne", "Un blocage méniscal", "Une fièvre"], "sp_1510", "4/10 en activité, 0-1 au repos."),
    q("g25", "instab", "WBLT gauche de Manon : 6/10, puis 2/10 quand on antériorise le tibia. Cela montre…", ["Qu'une modification mécanique de la cheville modifie la douleur"], ["Une fracture certaine", "Une rupture du LCA", "Que le test est inutile"], "sp_1510", "Test de modification des symptômes."),
    q("g26", "instab", "Conclusion de M. Papalia pour Manon :", ["Renforcer ++ tout le membre inférieur des deux côtés"], ["Opérer le genou gauche", "Immobiliser la cheville", "Arrêter le basket"], "sp_1510", "Instabilité qui crée une grande appréhension, quelle que soit l'articulation en cause."),
    q("g27", "instab", "Tests fonctionnels de Manon (plusieurs réponses) :", ["Single leg test", "Saut du step avec réception sur un pied"], ["Test de Lachman sous anesthésie"], "sp_1510", "Très difficiles des deux côtés."),
    q("g28", "instab", "Signe d'instabilité rotulienne (synthèse) :", ["Patella encore mobile à 30° de flexion"], ["Patella fixée en extension", "Blocage méniscal", "Douleur du talon"], "sp_instg", "Normalement elle s'engage et se fixe vers 30°."),
    q("g29", "postop", "Théo a été opéré pour :", ["Une tumeur bénigne au-dessus du tubercule intercondylaire"], ["Une rupture du LCA", "Une fracture de rotule", "Une méniscectomie totale"], "sp_2210", "Découverte en 2025 lors d'un test en cours (flessum, douleur)."),
    q("g30", "postop", "Signe d'instabilité rapporté par Théo :", ["Le genou dérobe s'il rate une marche"], ["Blocage en flexion", "Gonflement nocturne", "Aucun"], "sp_2210", "Objectif : reprendre la course."),
    q("g31", "postop", "Bilan cutané-trophique de Théo (plusieurs réponses) :", ["Cicatrice un peu rouge et chaude", "Glaçon positif", "Adhérence de la partie basse"], ["Nécrose cutanée"], "sp_2210", "Le reste (articulaire) est normal."),
    q("g32", "ben", "Préparation de la séance (CR 12/11) :", ["Appel téléphonique : motif, prescription, rappeler serviette et tenue"], ["Rien à préparer", "Demander une IRM avant de le voir", "Lui demander de venir à jeun"], "sp_1211", "Et une liste de ce qu'il faut demander et vérifier."),
    q("g33", "ben", "Question pour préciser la profession :", ["« Sur une échelle de 0 à 10, quelle est la charge physique de vos journées ? »"], ["« Quel est votre salaire ? »", "« Aimez-vous votre patron ? »", "« Combien d'heures dormez-vous ? »"], "sp_1211", "Kiné sédentaire ou actif ?"),
    q("g34", "ben", "Chronologie de la douleur de M. Papalia :", ["Arrêt du fractionné et du renforcement après le marathon, puis 2 sorties de 12 km en 3 jours en janvier"], ["Douleur pendant toute la préparation", "Traumatisme direct au football", "Douleur depuis l'enfance"], "sp_1211", "Hypothèse principale : surcharge."),
    q("g35", "ben", "Hypothèses du CR pour le genou de M. Papalia (plusieurs réponses) :", ["Surcharge", "Chondropathie", "Atteinte méniscale", "Arthrite / poussée d'arthrose"], ["Rupture du tendon d'Achille"], "sp_1211", "La douleur nocturne inflammatoire oriente vers la poussée."),
    q("g36", "ben", "Imagerie du genou de M. Papalia :", ["Arthrose de grade III fémoro-tibiale interne et fémoro-patellaire ; IRM : compartiment interne et arthrite"], ["Genou normal", "Rupture du LCA", "Fracture de fatigue"], "sp_1211", "Arthrose augmentée entre les deux imageries."),
    q("g37", "ben", "Tests de l'instabilité chronique de cheville cités le 12/11 (plusieurs réponses) :", ["Hop tests", "Ankle-GO", "Y-Balance Test", "WBLT"], ["Test de Lachman"], "sp_1211", "Plus SSLBT et équilibre unipodal."),
    q("g38", "ben", "Score composite du Y-Balance selon le CR :", ["Somme des 3 distances ÷ (3 × longueur du MI mesurée depuis l'EIAS)"], ["Distance antérieure seule", "Moyenne des 2 côtés en secondes", "Nombre d'erreurs sur 10 essais"], "sp_1211", "Normalisé à la longueur du membre."),
    q("g39", "ben", "Équilibre unipodal selon le CR du 12/11 :", ["La durée importe peu, les protocoles sont très variés"], ["Il faut tenir exactement 60 s", "Il est contre-indiqué", "Seule la durée compte"], "sp_1211", "On regarde la qualité."),
    q("g40", "ben", "AMI dans le CR du 12/11 :", ["Inhibition musculaire arthrogène, évaluée par EMG"], ["Amyotrophie mesurée au mètre", "Arthrose du membre inférieur", "Atteinte méniscale interne"], "sp_1211", "Phénomène du genou douloureux ou épanché."),
    q("g41", "ben", "Selon M. Papalia, qu'est-ce qui a favorisé son arthrose précoce du genou ?", ["Ses entorses de cheville à répétition avec dérobement (instabilité chronique)"], ["La natation", "Le vélo", "Le sommeil"], "sp_1211", "Raison de bilanter la cheville."),
    q("g42", "ben", "Gonarthrose : la douleur disparaît la nuit SAUF…", ["En cas de poussée inflammatoire"], ["Toujours", "Chez les sportifs", "Après la course"], "sp_testg", "M. Papalia a une douleur nocturne inflammatoire."),
    q("g43", "ttt", "« Mobilité = … » selon le CR du 01/10 :", ["Produire de la force dans toute l'amplitude"], ["Étirer passivement 2 min", "Masser la capsule", "Ne jamais charger"], "sp_0110", "Principe de Papalia."),
    q("g44", "ttt", "Exercice pour l'instabilité en valgus du footballeur :", ["Single leg squat avec un élastique qui crée le valgus"], ["Leg extension lourd", "Vélo + TENS", "Repos complet"], "sp_0110", "Proposé dans le CR."),
    q("g45", "ttt", "Exercice de proprioception au laser (cours 1) :", ["Laser sur la cheville, 3 repères au mur (FD maximale, neutre, FP maximale), pointer yeux fermés"], ["Laser sur la tête, lire un texte", "Laser au sol, sauter dessus", "Laser sur le genou, compter les répétitions"], "sport1", "Chez les instables chroniques de cheville."),
    q("g46", "ttt", "Principe d'adhésion répété par Papalia :", ["Faire les exercices que le patient aime"], ["Toujours imposer les mêmes exercices", "Ne jamais demander l'avis du patient", "Uniquement des exercices passifs"], "sp_0110", "CR du 01/10."),
    q("g47", "jury", "Phrase pertinente pour terminer l'anamnèse :", ["« Et voulez-vous me dire quelque chose en plus ? »"], ["« C'est tout, merci »", "« On passe aux tests »", "« Vous avez fini ? »"], "sp_0110", "Note du CR du 01/10.")
  );
  genou.patients.push(
    { id: "sp_p_plat", nom: "Footballeur · genou gauche 4 ans après une fracture du plateau tibial et une méniscectomie externe (CR sport 01/10/2026)", origine: "cours", src: "sp_0110", desc: "Genou qui gonfle après le sport, douleur antéro-externe jusqu'à 8/10, boiterie, attelle rassurante ; hyperlaxe ; peur d'arrêter le football.", attrs: { attelleGenou: "G", oedeme: ["genouG"], douleurs: [{ zone: "genouG", type: "mecanique", eva: 5 }], anxiete: true } },
    { id: "sp_p_manon", nom: "Manon, 19 ans · basketteuse, instabilité du genou gauche et douleur de cheville (CR sport 15/10/2026)", origine: "cours", src: "sp_1510", desc: "Hyperextension réflexe aux arrêts, appréhension ++, Beighton 4/9 ; WBLT gauche 6/10 → 2/10 en antériorisant le tibia.", attrs: { douleurs: [{ zone: "genouG", type: "mecanique", eva: 4 }, { zone: "chevilleG", type: "mecanique", eva: 6 }], anxiete: true, fatigue: true } },
    { id: "sp_p_theo", nom: "Théo, 21 ans · genou gauche opéré d'une tumeur bénigne (CR sport 22/10/2026)", origine: "cours", src: "sp_2210", desc: "Dérobement s'il rate une marche ; cicatrice rouge, chaude, adhérente en bas ; glaçon positif ; veut reprendre la course.", attrs: { cicatrices: [{ zone: "genouG" }], oedeme: ["genouG"] } },
    { id: "sp_p_ben", nom: "M. Ben Papalia, 52 ans · genou gauche arthrosique, marathon, instabilité chronique de cheville (CR sport 12/11/2026)", origine: "cours", src: "sp_1211", desc: "Douleur brutale après 2 sorties de 12 km en 3 jours ; 7-8/10 à l'effort ; douleur nocturne inflammatoire ; arthrose grade III.", attrs: { douleurs: [{ zone: "genouG", type: "inflammatoire", eva: 8 }, { zone: "chevilleG", type: "mecanique" }] } },
    { id: "sp_p_bloc", nom: "Footballeur de 24 ans · blocage du genou après un « shoot dans le vide » (cas d'entraînement)", origine: "invente", src: "sp_testg", desc: "Genou droit bloqué en flexion, perte des derniers degrés d'extension, douleur antéro-interne.", attrs: { douleurs: [{ zone: "genouD", type: "mecanique", eva: 6 }] } },
    { id: "sp_p_menisc", nom: "Coureuse de 30 ans · reprise de la course 3 mois après une méniscectomie partielle (cas d'entraînement)", origine: "invente", src: "sp_mend", desc: "Petit épanchement après les sorties longues ; veut préparer un 10 km.", attrs: { oedeme: ["genouD"], douleurs: [{ zone: "genouD", type: "mecanique", eva: 3 }] } }
  );
  genou.cas.push(
    CAS({ id: "sp_c_plat", origine: "cours", src: ["sp_0110", "sp_testg", "sp_mend"], patient: "sp_p_plat", titre: "Footballeur : douleur du genou 4 ans après une fracture du plateau tibial et une méniscectomie (CR sport 01/10/2026)",
      fiche: "Jeune footballeur, douleur du genou gauche depuis 4 ans (fracture du plateau tibial en courant, opérée ; moitié du ménisque externe retirée ; vis retirées 2 ans après). Les bilans non réalisés en classe sont signalés.",
      anam: [
        ["Que s'est-il passé il y a 4 ans ?", "Fracture du plateau tibial gauche en courant ; opéré ; 4 vis retirées 2 ans plus tard ; moitié du ménisque externe retirée.", 1],
        ["Quels sont vos symptômes ?", "Genou qui gonfle après le sport ; douleur antéro-externe ; 0/10 au repos ; 5/10 après 20 min, jusqu'à 8/10 ; boiterie.", 1],
        ["Quel sport, quel volume, avant et maintenant ?", "Avant : football 4 entraînements + 1 match (environ 10 h). Maintenant : plus de foot depuis 3 semaines ; course 1-2 fois par semaine avec attelle (3-4 km à 7 min/km).", 1],
        ["Pourquoi l'attelle ?", "Elle donne une sensation de stabilité et le rassure.", 1],
        ["Rééducation déjà faite ?", "Kiné arrêtée depuis 3 ans ; vélo + TENS 3 fois par semaine pendant 3-4 mois, sans diminution de la douleur.", 1],
        ["Imagerie ?", "IRM : moitié du ménisque retirée, l'autre « explosée ».", 1],
        ["Médicaments, antécédents ?", "Aucun ; antécédents RAS.", 2],
        ["Comment vivez-vous la situation ?", "A doublé son année à cause de la blessure ; craint de devoir arrêter complètement le football.", 1],
        ["Et voulez-vous me dire quelque chose en plus ?", "Phrase conseillée pour clore l'anamnèse (il est hyperlaxe).", 1],
        ["Quelle est votre couleur de crampons ?", "Hors sujet.", 3]
      ],
      bil: [
        ["Observation (cicatrice, œdème)", "Signe de la vague positif (épanchement).", true, ["sp_vague"]],
        ["Douleur", "Antéro-externe, mécanique d'effort, après 20 min.", true],
        ["Articulaire comparé au côté sain", "Flexion symétrique (légère douleur en fin) ; extension moins ample, arrêt plus dur, douleur antéro-interne ; rotations moins amples.", true],
        ["Tests méniscaux", "Interne RAS ; externe : instabilité en valgus.", true, ["mcmurray", "appley"]],
        ["Patellaire", "Grinding test positif ; Smillie avec valgus désagréable.", true, ["zohlen", "smillie"]],
        ["Stabilité : Beighton, ligamentaire (LCA)", "Hyperlaxité connue ; tests ligamentaires prévus (non détaillés).", true, ["beighton", "lachman"]],
        ["Fonctionnel : leg stand, single leg squat, hop test", "Single leg squat : compter les erreurs (résultats chiffrés non donnés).", true, ["sp_sls", "sp_slsq", "hop"]],
        ["Questionnaires KOOS, ACL-RSI, IKDC", "Bilan psycho et fonctionnel (non réalisés en classe).", true, ["sp_koos", "sp_aclrsi", "sp_ikdc"]],
        ["Radiographie demandée par le kiné", "Pas le rôle du kiné ; l'IRM est déjà faite.", false]
      ],
      choix: [
        ["Raisonnement", "Coche les propositions justes.", [
          ["Méniscectomie (moitié du ménisque externe) : facteur prédictif d'arthrose", true, "CR et cours ; au-delà d'1/4 réséqué, le ménisque ne fonctionne plus."],
          ["L'irrégularité sportive (courir, s'arrêter, courir) est aussi un facteur d'arthrose", true, "Note du CR."],
          ["Le moral (année doublée, peur d'arrêter) fait partie du bilan", true, "Questionnaires et éducation."],
          ["La kiné passive (vélo + TENS) a échoué : il faut un travail actif de stabilité et de force", true, "3-4 mois sans effet."],
          ["L'épanchement après le sport n'a aucune importance", false, "Signe de la vague positif : à suivre."]
        ], "sp_0110"],
        ["Traitement", "Coche les éléments adaptés.", [
          ["Single leg squat avec un élastique qui crée un valgus (instabilité en valgus)", true, "Exercice du CR."],
          ["Mobilité travaillée en force dans toute l'amplitude", true, "« Mobilité = produire de la force dans toute la ROM »."],
          ["Choisir des exercices qu'il aime", true, "Adhésion."],
          ["Éducation : charge régulière, arthrose, rôle de l'attelle", true, "Peur et dépendance à l'attelle."],
          ["Reprendre le TENS seul pendant 6 mois", false, "Déjà inefficace."]
        ], "sp_0110"]
      ],
      corr: `<p>Genou post-traumatique et méniscectomisé d'un jeune hyperlaxe, avec épanchement et douleur d'effort, appréhension (attelle) et moral atteint. Bilan : observation, articulaire comparatif (extension et rotations diminuées), ménisques (instabilité en valgus), patellaire (grinding +), stabilité, fonctionnel (single leg squat : erreurs), questionnaires (KOOS, ACL-RSI, IKDC). Traitement actif : contrôle du valgus (élastique), force dans toute l'amplitude, exercices qu'il aime, éducation à la régularité.</p>` }),
    CAS({ id: "sp_c_manon", origine: "cours", src: ["sp_1510", "sp_instg"], patient: "sp_p_manon", titre: "Manon, 19 ans : instabilité du genou et douleur de cheville au basket (CR sport 15/10/2026)",
      fiche: "Manon, 19 ans, basketteuse depuis 10 ans (3 fois par semaine) : réflexe d'hyperextension du genou gauche aux arrêts et aux réceptions ; depuis 1 mois, flexion dorsale gauche limitée et douloureuse après les entraînements.",
      anam: [
        ["Que se passe-t-il au genou ?", "Hyperextension réflexe du genou gauche quand elle s'arrête, surtout à la réception d'un saut ; douleur ; seulement au sport.", 1],
        ["Depuis quand ? La 1re fois ?", "2 ans ; œdème la 1re fois, béquilles 1 semaine ; médecin : hyperlaxe, pas de kiné.", 1],
        ["Comment le vivez-vous ?", "Vraie peur du mouvement depuis ; elle y pense beaucoup.", 1],
        ["Et la cheville ?", "Depuis 1 mois, après l'entraînement et le lendemain matin : flexion dorsale gauche limitée et douloureuse, sous la malléole interne gauche (parfois droite), blocage à l'avant qui « lance » dans le mollet.", 1],
        ["Examens, antécédents ?", "Aucun.", 2],
        ["Sommeil, hydratation, alimentation ?", "Sommeil jamais réparateur ; 2 L d'eau ; alimentation correcte ; ni alcool ni tabac.", 2],
        ["Taille, poids ?", "1,85 m, 55 kg (IMC d'environ 16, non commenté dans le CR).", 2]
      ],
      bil: [
        ["Morpho-statique", "Valgus et hyperextension du genou gauche ; cheville droite en valgus.", true],
        ["Beighton", "4/9.", true, ["beighton"]],
        ["Douleur", "Creux poplité après l'hyperextension ; 4/10 en activité, 0-1 au repos ; plus d'appréhension que de douleur ; instabilité ressentie des deux côtés.", true],
        ["Psycho", "Stressée pour son genou.", true],
        ["Articulaire du genou", "Pas de déficit.", true],
        ["Single leg test", "Très difficile d'être stable, plus dur à droite.", true, ["sp_sls"]],
        ["Saut du step avec réception unipodale", "Très difficile des deux côtés.", true, ["sp_droplanding"]],
        ["WBLT avec modification", "Gauche 6/10 → 2/10 en antériorisant le tibia ; droite indolore.", true, ["lunge", "sp_modsympt"]],
        ["IRM du genou d'emblée", "Pas nécessaire pour décider du traitement.", false]
      ],
      choix: [
        ["Conclusion et traitement (M. Papalia)", "Coche les propositions justes.", [
          ["Instabilité ++++ qui crée une grande appréhension", true, "Conclusion du CR."],
          ["Renforcer ++ tout le membre inférieur, en bilatéral, quelle que soit l'articulation en cause", true, "Conclusion du CR."],
          ["Il faut d'abord trouver l'articulation responsable avant tout renforcement", false, "« Peu importe quelle articulation est à l'origine »."],
          ["L'antériorisation du tibia qui soulage au WBLT est une piste pour la cheville", true, "Modification des symptômes."],
          ["Le sommeil non réparateur et le poids (IMC environ 16) méritent d'être questionnés", true, "Drapeaux possibles (voir Remarques MSP)."]
        ], "sp_1510"]
      ],
      corr: `<p>Hyperlaxité (Beighton 4/9), hyperextension réflexe, appréhension et instabilité bilatérale ressentie, tests unipodaux et de réception difficiles des deux côtés : la conclusion de Papalia est simple : <b>renforcer tout le membre inférieur, des deux côtés</b>. La cheville gauche répond à une modification mécanique (tibia antériorisé : 6 → 2/10).</p>` }),
    CAS({ id: "sp_c_theo", origine: "cours", src: ["sp_2210"], patient: "sp_p_theo", titre: "Théo, 21 ans : genou opéré d'une tumeur bénigne, veut reprendre la course (CR sport 22/10/2026)",
      fiche: "Théo, 21 ans ; tumeur bénigne au-dessus du tubercule intercondylaire découverte en 2025 (flessum et douleur lors d'un test en cours), opérée le 2 septembre ; kiné 2 fois par semaine depuis le 4 septembre.",
      anam: [
        ["Histoire ?", "2025 : test du genou gauche en cours, flessum et douleur → IRM → tumeur bénigne ; opéré le 2 septembre ; genou gonflé il y a 3 ans avec suspicion de tumeur.", 1],
        ["Après l'opération ?", "Béquilles 1 semaine pour le confort (appui direct autorisé) ; aucun antalgique ; kiné depuis le 4 septembre.", 1],
        ["Gênes actuelles ?", "Coucher strict inconfortable ; dérobement s'il rate une marche ; gêne à l'appui sur le genou (cicatrice) ; douleur en valgus qui va mieux.", 1],
        ["Objectif ?", "Reprendre la course.", 1],
        ["Tabac, sommeil, moral ?", "Pas de tabac ; sommeil et moral corrects.", 2]
      ],
      bil: [
        ["Morpho-statique", "Pas de flessum à gauche.", true],
        ["Cutané-trophique", "Cicatrice un peu rouge, plus chaude, un peu gonflée, adhérente en bas ; glaçon positif.", true, ["glacon"]],
        ["Articulaire", "Flexion, extension, rotations, valgus, varus : amplitudes et SFC normales.", true],
        ["Musculaire et fonctionnel", "Non donnés dans le CR : à faire (instabilité, reprise de la course).", true, ["sp_slsq", "hop"]]
      ],
      choix: [
        ["Pistes pour la suite", "Coche les propositions cohérentes.", [
          ["Traiter l'adhérence de la cicatrice et l'épanchement (glaçon positif)", true, "Bilan cutané-trophique."],
          ["Bilanter et travailler la stabilité (dérobement en ratant une marche)", true, "Instabilité fonctionnelle."],
          ["Préparer la reprise de la course sur critères", true, "Objectif du patient."],
          ["Arrêter la kiné car l'articulaire est normal", false, "La fonction et la stabilité ne sont pas réglées."]
        ], "sp_2210"]
      ],
      corr: `<p>Genou opéré avec une mobilité complète mais une instabilité fonctionnelle (dérobement), un épanchement (glaçon +) et une cicatrice adhérente. Le CR s'arrête au bilan articulaire ; la suite logique : bilan musculaire et fonctionnel, stabilité, cicatrice, reprise de la course progressive.</p>` }),
    CAS({ id: "sp_c_ben", origine: "cours", src: ["sp_1211", "sp_testg"], patient: "sp_p_ben", titre: "M. Ben Papalia, 52 ans : genou arthrosique douloureux en préparation de marathon (CR sport 12/11/2026)",
      fiche: "Kinésithérapeute de 52 ans, prépare un marathon (4 séances par semaine) ; douleur du genou gauche apparue brutalement après une course, pendant et surtout après l'effort. Antécédents : arthrose du genou, entorses de cheville à répétition.",
      anam: [
        ["Pouvez-vous évaluer de 0 à 10 la charge physique de vos journées ?", "Question conseillée pour préciser la profession (kiné sédentaire ou actif) : réponse non donnée.", 1],
        ["Où et comment est apparue la douleur ?", "Genou gauche, brutalement après une course ; pendant l'effort mais surtout après.", 1],
        ["Caractéristiques ?", "Sourde, intermittente ; soulagée par le repos ; provoquée par la flexion importante ; douleur nocturne inflammatoire, endormissement difficile.", 1],
        ["Qu'avez-vous changé dans l'entraînement ?", "Après le marathon : arrêt du fractionné et du renforcement ; décembre agité ; en janvier, 12 km puis 12 km 3 jours plus tard : douleur brutale.", 1],
        ["Imagerie, traitements ?", "Arthrose grade III fémoro-tibiale interne et fémoro-patellaire ; IRM : compartiment interne et arthrite ; anti-inflammatoire prescrit ; autotraitement.", 1],
        ["Antécédents sportifs et traumatiques ?", "Football 15 ans ; entorses de cheville à répétition avec dérobement (instabilité chronique).", 1],
        ["Sommeil ?", "Léger, perturbé (son fils le réveille).", 2],
        ["Votre plat préféré ?", "Hors sujet.", 3]
      ],
      bil: [
        ["Testing méniscal", "Hypothèse méniscale (picotement).", true, ["mcmurray", "appley"]],
        ["Bilan articulaire du genou", "Comparé au côté sain.", true],
        ["Inhibition musculaire arthrogène (AMI)", "Évaluée par EMG (pas un test de cabinet).", true],
        ["Hop tests", "Instabilité chronique de cheville.", true, ["hop"]],
        ["Ankle-GO", "Retour à la course.", true, ["sp_anklego"]],
        ["Y-Balance Test (score composite)", "Somme des 3 distances ÷ (3 × longueur du MI depuis l'EIAS).", true, ["sebt"]],
        ["WBLT", "Flexion dorsale en charge.", true, ["lunge"]],
        ["SSLBT et équilibre unipodal", "La durée importe peu.", true, ["sp_sslbt", "sp_sls"]],
        ["Course de 20 km pour reproduire la douleur", "Inutile et délétère (surcharge).", false]
      ],
      choix: [
        ["Hypothèses du CR", "Coche les hypothèses retenues.", [
          ["Surcharge (hypothèse principale)", true, "Reprise brutale sans fractionné ni renforcement."],
          ["Chondropathie", true, "Arthrose grade III."],
          ["Atteinte méniscale (sensation de picotement)", true, "Antécédent de suspicion méniscale."],
          ["Arthrite, poussée d'arthrose (douleur nocturne inflammatoire)", true, "La gonarthrose ne fait mal la nuit qu'en poussée."],
          ["Rupture du LCA", false, "Aucun argument."]
        ], "sp_1211"]
      ],
      corr: `<p>Surcharge sur un genou arthrosique (grade III), favorisée par une reprise irrégulière (2 sorties de 12 km en 3 jours après l'arrêt du fractionné et du renforcement), avec une poussée inflammatoire (douleur nocturne). L'instabilité chronique de cheville, que le patient relie à son arthrose, se bilante aussi (hop tests, Ankle-GO, Y-balance, WBLT, SSLBT). La suite du CR (traitement) n'est pas donnée : régularité de la charge, reprise du renforcement et travail de la cheville sont les pistes cohérentes avec le cours.</p>` }),
    CAS({ id: "sp_c_bloc", origine: "invente", src: ["sp_testg", "sp_mend"], patient: "sp_p_bloc", titre: "Footballeur avec un genou bloqué après un « shoot dans le vide » (cas d'entraînement)",
      fiche: "Cas construit avec le cours « Testing du genou » : footballeur de 24 ans, frappe dans le vide (hyperextension) hier ; ce matin, genou droit bloqué en flexion, impossible de tendre complètement.",
      choix: [
        ["Raisonnement", "Coche les propositions justes.", [
          ["Un blocage, même temporaire, signe une atteinte méniscale", true, "Cours."],
          ["Mécanisme d'hyperextension : déchirure longitudinale ou rupture de la corne antérieure possible", true, "Cours « Testing du genou »."],
          ["Tests : McMurray, grinding test d'Apley (si le genou le permet)", true, "Tests du cours."],
          ["Un vrai blocage mécanique doit être montré au médecin (orthopédiste)", true, "Cas de la fiche LCA : blocage en anse de seau adressé à l'orthopédiste."],
          ["Forcer l'extension en passif pour débloquer coûte que coûte", false, "Pas de manœuvre forcée."]
        ], "sp_testg"]
      ],
      corr: `<p>Blocage en flexion avec perte des derniers degrés d'extension après une hyperextension : lésion méniscale probable (corne antérieure). Tests méniscaux si possible, et orientation vers l'orthopédiste (imagerie, chirurgie selon le type de lésion : économie méniscale).</p>` }),
    CAS({ id: "sp_c_menisc", origine: "invente", src: ["sp_mend", "sp_0110", "sp_testg"], patient: "sp_p_menisc", titre: "Reprise de la course après une méniscectomie partielle (cas d'entraînement)",
      fiche: "Cas construit avec les synthèses et le CR du 01/10 : coureuse de 30 ans, méniscectomie partielle interne il y a 3 mois ; petit épanchement après les sorties longues ; veut préparer un 10 km.",
      choix: [
        ["Conseils", "Coche les propositions justes.", [
          ["La méniscectomie est un facteur prédictif d'arthrose : expliquer l'intérêt d'une activité régulière plutôt qu'irrégulière", true, "CR 01/10 : irrégularité et sédentarité = facteurs d'arthrose."],
          ["Observer l'épanchement avant et après les séances (signe de la vague, glaçon)", true, "Observation d'abord."],
          ["Renforcement et contrôle (single leg squat, stabilité), mobilité travaillée en force", true, "Principes de Papalia."],
          ["Augmenter progressivement le volume de course en surveillant la réponse du genou", true, "Gestion de la charge."],
          ["Arrêter définitivement la course", false, "Non : activité régulière et dosée."]
        ], "sp_0110"]
      ],
      corr: `<p>Après une méniscectomie, le genou perd une partie de sa protection (économie méniscale : au-delà d'1/4 réséqué, le ménisque ne fonctionne plus). Objectif : activité régulière et progressive, contrôle du membre inférieur, force dans toute l'amplitude, surveillance de l'épanchement.</p>` })
  );

  // ---------------------------------------------------------------------------------
  // FICHE : THÉRAPIE MANUELLE (OMT / TMO) ET DOULEUR : COURS DE PAPALIA
  // ---------------------------------------------------------------------------------
  const tm = {
    id: "sp_tm", cell: "sport", titre: "Thérapie manuelle (OMT, TMO) et douleur selon Papalia : niveaux de preuve, Maitland, McKenzie, Mulligan, types de douleur, « hacker le cerveau »", court: "Thérapie manuelle",
    statut: "CR sport du 22/10/2026 (cours 5, notes d'Elisa Harvent, avec le tableau des grades de Maitland lu sur l'image du PDF) ; cours TMO de M. Papalia (Bloc 3, 2022-23, d'après Demoulin 2017) ; synthèse « La douleur » ; « Les fondamentaux de MSP ». Les deux cas cliniques du même CR (Feb et Théo) sont dans les fiches « Déchirure musculaire » et « Genou du sportif ». Kaltenborn : fiche OTR « Mobilisations spécifiques (Kaltenborn) ».",
    resume: [
      "<b>OMT</b> (thérapie manuelle générale) regroupe la TMO (thérapie manuelle orthopédique), l'ostéopathie, la chiropraxie et la kinésithérapie ; les précurseurs de la kinésithérapie sont les <b>éducateurs physiques</b> (profs de sport).",
      "<b>Niveaux de preuve</b> (Papalia) : l'ostéopathie est de niveau 2 ; sont de <b>niveau 1</b> : les exercices fonctionnels, les mobilisations spécifiques et l'<b>empathie</b>.",
      "<b>TMO</b> (définition de l'IFOMPT, 2004) : spécialisation de la kinésithérapie pour les troubles neuro-musculo-squelettiques, basée sur le <b>raisonnement clinique</b>, avec des approches très spécifiques incluant des techniques manuelles ET des exercices ; « hands on » et « hands off » ; guidée par l'EBP et le modèle biopsychosocial.",
      "<b>Les « 3M »</b> (EBP pour les trois) : <b>Maitland, McKenzie, Mulligan</b> ; avec Kaltenborn, ce sont les grands courants ; ils se regroupent dans l'<b>IFOMPT</b> (fédération internationale qui contrôle la qualité, comme un conseil de l'ordre international).",
      "<b>Maitland</b> : mobilisations passives oscillatoires et pressions postéro-antérieures pour évaluer et traiter douleur et raideur ; <b>5 grades</b> : I et II antalgiques (petites oscillations en début d'amplitude ; grandes oscillations sans atteindre la résistance), III et IV gain de mobilité (grandes oscillations jusque dans la résistance ; petites oscillations en fin d'amplitude dans la résistance), V manipulation (thrust).",
      "<b>McKenzie</b> : mouvements répétés et positions maintenues (rachis lombaire et cervical) ; on regarde si la douleur augmente, diminue ou <b>change de localisation</b> ; « aller vers l'extension » ; objectifs : posture et désensibilisation. Centralisation = disparition de la douleur distale (synthèse : 80 % des lombalgiques centralisent en extension).",
      "<b>Mulligan</b> : glissement articulaire passif MAINTENU par le kiné pendant un mouvement ACTIF du patient, 3 × 10 ; règle <b>PILL</b> : Pain free (sans douleur), Instant (amélioration immédiate), Long Lasting (durable).",
      "<b>3 types de douleur</b> : nociceptive (lésion réelle ou potentielle des tissus : entorse, déchirure, tendinopathie ; localisée, augmentée mécaniquement) ; neuropathique (lésion ou maladie du système somatosensoriel : brûlure, décharges, fourmillements) ; nociplastique (traitement modifié du signal sans lésion suffisante : ex. fibromyalgie).",
      "<b>Mémoire de la douleur</b> : double tendinopathie rotulienne guérie en 6 séances, mais 5/10 dès la reprise de la course après un échauffement très chargé : « problème neuro », le cerveau garde une mémoire de la douleur gestuelle pour éviter de se reblesser → <b>« hacker le cerveau »</b> : double tâche cognitive, jeu selon son sport.",
      "<b>Constat d'attitude</b> : arrêter de commenter le faciès : ce n'est pas parce qu'un patient sourit qu'il ne souffre pas. Être PERTINENT.",
      "<b>Accès direct</b> : ADK (accès direct en kiné) annoncé pour 2027 (CR 2026) ; le cours (2017) précisait qu'une prescription restait nécessaire en Belgique (séances remboursées comme la kiné, souvent jusqu'à 18 par an).",
      "<b>À connaître pour l'OTR et le sport</b> (fondamentaux) : roulement-glissement de Kaltenborn et modalités, concept de Mulligan, concept de <b>modification des symptômes</b>."
    ],
    pro: [
      { id: "omt", titre: "1. OMT, TMO : définitions, niveaux de preuve, accès aux soins", src: ["sp_2210", "sp_tmo"], html: `
<p><b>CR du 22/10/2026</b> : OMT = thérapie manuelle générale, qui regroupe TMO, ostéopathie, chiropraxie et kinésithérapie. Les précurseurs de la kinésithérapie sont les éducateurs physiques (profs de sport). <b>Ostéopathie : niveau de preuve 2</b> (« bien, mais pas dingue sur certains points »). <b>Niveau 1</b> : exercices fonctionnels, mobilisations spécifiques et empathie. Sigles du CR : TMO (avant) = thérapie manuelle orthopédique ; « OMP » (2023-2024) ; ADK (mise en place en 2027) = accès direct en kiné : consulter un kiné sans prescription médicale préalable, selon la réglementation, pour faciliter et accélérer l'accès aux soins.</p>
<p><b>Cours TMO de Papalia</b> (d'après Demoulin 2017) : la TMO, spécialisation de la kiné, est reconnue en Belgique comme <b>qualification professionnelle particulière (QPP)</b> par un arrêté royal de 2014 ; elle reste méconnue des patients et du monde médical. Définition de l'<b>IFOMPT (2004)</b> : « spécialisation de la kinésithérapie pour la prise en charge des troubles neuro-musculo-squelettiques basée sur un raisonnement clinique et utilisant des approches thérapeutiques hautement spécifiques incluant des techniques manuelles et des exercices thérapeutiques » ; guidée par l'évidence scientifique et la spécificité biopsychosociale de chaque patient. Le nom « TMO » est trompeur : elle inclut des techniques <b>« hands on »</b> (mobilisations, manipulations) ET <b>« hands off »</b> (exercices, éducation).</p>
<p><b>Pourquoi elle s'est imposée</b> : accumulation de preuves d'efficacité et bon rapport coût-efficacité ; techniques très anciennes (papyrus, dessins chinois 2 000 ans avant J.-C., Hippocrate).</p>
<p><b>Accès aux soins (cours, 2017)</b> : une prescription médicale restait nécessaire en Belgique ; séances remboursées comme la kinésithérapie classique (généralement jusqu'à 18 par an) ; pas de majoration d'honoraire pour la QPP. Formation : cursus d'au moins 75 crédits ECTS après la formation de base (depuis 2017).</p>` },
      { id: "histo", titre: "2. Histoire et grands courants de la thérapie manuelle", src: ["sp_tmo", "sp_2210"], html: `
${T([["James Mennell (médecin britannique)", "Enseigne les manipulations aux médecins et kinés ; insiste sur un bilan complet et le diagnostic différentiel"], ["James Cyriax (« père de la médecine orthopédique »)", "Diagnostic différentiel par le raisonnement clinique ; sensations de fin de course ; MTP (massage transverse profond) ; schéma (non) capsulaire"], ["Freddy Kaltenborn (Norvégien)", "Élève de Cyriax et Mennell ; approche « Kaltenborn-Evjenth » présentée en 1973 avec Olav Evjenth"], ["Stanley Paris (Néo-Zélandais)", "A enseigné à R. McKenzie et B. Mulligan en Nouvelle-Zélande ; cofonde l'AAOMPT aux États-Unis (1991)"], ["Gregory Grieve (Britannique)", "Proche de Cyriax, nombreux ouvrages"], ["Geoffrey Maitland (Australien)", "A côtoyé Mennell, Cyriax, Stoddard, Grieve ; techniques et approche du patient de référence"], ["Autres noms", "Brian Edwards (mouvements combinés du rachis), Bob Elvey (mécanosensibilité du tissu nerveux), Robin McKenzie (classification, préférence directionnelle), Michael Shacklock (neurodynamique), Brian Mulligan (mobilisation avec mouvement)"]], ["Auteur", "Apport (cours TMO)"])}
<p><b>IFOMPT</b> créée en 1974 (Kaltenborn et Maitland, malgré une « rivalité amicale ») ; sous-groupe de la WCPT (confédération mondiale de la kinésithérapie) ; la Belgique l'a rejointe en 1996 ; MATHERA.be représente la TMO en Belgique depuis 2013. Tous les concepts (Cyriax, Mennell, Kaltenborn-Evjenth, Maitland, McKenzie, Mulligan, neurodynamique) reposent sur un raisonnement clinique basé sur l'EBP, avec des résultats relativement similaires.</p>
<p><b>Version du CR 2026</b> : l'ostéopathie part des États-Unis au milieu du XIXe siècle, puis Canada, Nouvelle-Zélande, Australie et Europe (après 1945) ; Kaltenborn vers 1970 ; McKenzie (Nouvelle-Zélande, 1960) et Mulligan (Nouvelle-Zélande, 1980) ; les « 3M ».</p>
${W("Le CR 2026 dit que Maitland est un « disciple de Kaltenborn », alors que le cours TMO de Papalia décrit Maitland comme un Australien formé auprès de Mennell, Cyriax, Stoddard et Grieve, en « rivalité amicale » avec Kaltenborn. Le CR nomme aussi « Taylor Smith » comme fondateur de l'ostéopathie, nom absent des autres supports (voir Remarques MSP).")}` },
      { id: "tech", titre: "3. Techniques, outils et indications de la TMO", src: ["sp_tmo"], html: `
<p><b>Hands on</b> (le patient est surtout passif) et <b>hands off</b> (éducation, exercices sous contrôle). Le cours liste :</p>
${UL(["mobilisations articulaires segmentaires passives, mouvements harmoniques ;", "manipulations de type HVLA (« high velocity low amplitude », grande vitesse et faible amplitude) = « thrust » ;", "mobilisations myotensives articulaires et myofasciales ;", "mobilisations avec mouvement (Mulligan) ou mouvements actifs répétés (McKenzie) ;", "techniques neurodynamiques (tissus neuraux et conjonctifs autour du système nerveux) ;", "tonification / endurance, facilitation neuromusculaire, étirements, « trigger points » ;", "reprogrammation sensori-motrice, proprioception, contrôle moteur (stabilisateurs profonds) ;", "imagerie motrice (douleurs chroniques, douleurs fantômes) ;", "conseils (activité physique, posture, hygiène de vie), éducation thérapeutique (neurophysiologie de la douleur, approche cognitivo-comportementale), exposition graduelle aux mouvements qui font peur."])}
<p><b>Outils</b> : ballon, élastiques, sangles, biofeedback (coussin à pression, casque laser pour viser une cible, plateforme de stabilométrie), orthèses et taping, appareils de musculation, miroir ; exercices à domicile.</p>
<p><b>Indications</b> : troubles neuro-musculo-squelettiques, surtout douleurs vertébrales (lombalgie, dorsalgie, cervicalgie, sciatalgie, névralgie cervico-brachiale) ; aussi douleurs des membres, tendinites, céphalées cervicogéniques ou de tension, douleurs fantômes, CRPS (syndrome douloureux régional complexe), douleurs diffuses avec sensibilisation centrale.</p>` },
      { id: "maitland", titre: "4. Méthode Maitland et ses 5 grades", src: ["sp_2210"], html: `
<p><b>Principe</b> : mobilisations passives <b>oscillatoires</b> et pressions <b>postéro-antérieures (PA)</b> pour évaluer et traiter les douleurs et raideurs articulaires. <b>Objectifs</b> : évaluer la douleur et la mobilité vertébrale, diminuer la douleur, améliorer la mobilité.</p>
${T([["I", "Petites oscillations en début d'amplitude", "Antalgique"], ["II", "Grandes oscillations sans atteindre la résistance de fin d'amplitude", "Antalgique"], ["III", "Grandes oscillations jusqu'en fin d'amplitude, dans la résistance", "Gain de mobilité"], ["IV", "Petites oscillations en fin d'amplitude, dans la résistance", "Gain de mobilité"], ["V", "Manipulation rapide de faible amplitude (thrust)", "Manipulation articulaire"]], ["Grade", "Technique", "Objectif principal"])}
${W("Le CR écrit « pressions PA (antéro-post) » : PA signifie postéro-antérieur (pression de l'arrière vers l'avant, comme le test du rebond ou le sacral thrust). Voir Remarques MSP.")}
<p class="small">Comparer avec Kaltenborn (grades de traction I relâcher, II tendre, III étirer ; oscillations 2-3 Hz) : fiche OTR « Mobilisations spécifiques (Kaltenborn) ».</p>` },
      { id: "mckenzie", titre: "5. Méthode McKenzie : mouvements répétés et centralisation", src: ["sp_2210", "sp_douleur", "sp_tmo"], html: `
<p><b>CR 2026</b> : méthode d'évaluation et de traitement <b>mécanique</b>, surtout pour le rachis (lombaire et cervical), fondée sur des <b>mouvements répétés</b> et des <b>positions maintenues</b> pour observer l'évolution des symptômes ; « aller vers l'extension ». Le kiné demande des mouvements répétés (extension, flexion, inclinaison…) et observe si la douleur <b>augmente, diminue ou change de localisation</b>. Objectifs : travail de la posture et désensibilisation. McKenzie : classification, préférence directionnelle (cours TMO).</p>
<p><b>Centralisation</b> (synthèse « La douleur ») : disparition d'une douleur distale d'origine rachidienne en réponse aux exercices (ex. sciatalgie jusqu'au mollet : la douleur du mollet disparaît et ne descend plus que dans l'ischio-jambier). Les mouvements répétés dans la bonne direction (préférence directionnelle) centralisent ; dans la direction opposée, la douleur se <b>périphérise</b>. On tâtonne jusqu'à trouver l'exercice qui centralise ; environ <b>80 % des lombalgiques centralisent en extension</b> (position du sphinx) ; si ça marche, l'origine est probablement discale.</p>
<p class="small">Test « Examen McKenzie » : catalogue des tests (cellule OTR).</p>` },
      { id: "mulligan", titre: "6. Méthode Mulligan : mobilisation avec mouvement et règle PILL", src: ["sp_2210", "o1212", "sp_fond"], html: `
<p><b>Principe</b> (CR 2026) : le kiné applique un <b>glissement articulaire maintenu</b> (mobilisation passive) pendant que le patient fait un <b>mouvement actif</b> ; <b>3 séries de 10 répétitions</b>. Objectif : diminuer la douleur et améliorer la mobilité. Le mouvement doit être indolore et apporter une amélioration immédiate.</p>
${T([["P", "Pain free", "Le mouvement doit être SANS douleur"], ["I", "Instant", "L'amélioration doit être immédiate"], ["LL", "Long Lasting", "L'amélioration doit être durable"]], ["Lettre", "Anglais", "Sens"])}
<p><b>Exemple d'un CR OTR</b> (sacro-iliaque, 12/12/2024) : conflit de hanche en flexion → glissement inférieur (et postérieur) pendant la flexion, 20 fois, puis on reteste ; technique validée si la douleur baisse d'environ 30 % pour la même amplitude ; auto-exercices avec un élastique.</p>
<p><b>« Les fondamentaux de MSP »</b> (OTR) : concept de Mulligan, concept de modification des symptômes, roulement-glissement de Kaltenborn avec mobilisation et modalités pratiques.</p>` },
      { id: "douleur", titre: "7. Les types de douleur et la douleur pendant l'exercice", src: ["sp_2210", "sp_douleur"], html: `
${T([["Nociceptive", "Nocicepteurs activés par une atteinte réelle ou potentielle des tissus (entorse, déchirure, tendinopathie…)", "Souvent localisée, augmentée par les sollicitations mécaniques ; répond habituellement aux antalgiques"], ["Neuropathique", "Lésion ou maladie du système nerveux somatosensoriel, périphérique ou central (neuropathie diabétique, névralgie…)", "Brûlure, décharges électriques, fourmillements, engourdissements ; allodynie, hyperesthésie ; répond mal aux antalgiques"], ["Nociplastique", "Modification du traitement des signaux douloureux par le système nerveux, sans preuve suffisante d'une lésion des tissus ou du système somatosensoriel", "Ex. fibromyalgie ; modulation inappropriée"]], ["Type (CR 2026)", "Définition", "Caractéristiques"])}
<p><b>Synthèse « La douleur »</b> : définition de l'IASP (2021) : « expérience sensorielle et émotionnelle désagréable associée à, ou ressemblant à celle associée à, une lésion tissulaire réelle ou potentielle » ; douleur multidimensionnelle et subjective ; intensité non proportionnelle à la gravité (dissociation radio-clinique). <b>Aiguë</b> : signal d'alarme utile. <b>Chronique</b> (plus de 3 mois) : n'a plus de fonction biologique, liée à la sensibilité du système nerveux central → rééduquer le système nerveux (médical, approche active, comportementale, hygiène de vie). Elle cite aussi des douleurs psychogènes, idiopathiques et mixtes.</p>
<p><b>Douleur pendant un exercice</b> : est-ce la douleur habituelle (familière) ou une douleur normale d'activation musculaire (celle qu'on aurait du côté sain) ? Disparaît-elle à l'arrêt ? La kinésiophobie l'augmente. Synthèse : « en théorie, le patient ne doit pas dépasser 4-5/10 ». Les seuils du cours sport varient selon la pathologie (fiche « Méthode de l'examen sport »).</p>` },
      { id: "cerveau", titre: "8. Mémoire de la douleur : « hacker le cerveau »", src: ["sp_2210", "sp_mtssn", "sp_1510", "lise1"], html: `
<p><b>Cas du cours</b> (CR 22/10/2026) : patient avec une <b>double tendinopathie rotulienne</b> ; à la 6e séance tout va bien → retour à la course ; échauffement « de dingue » avec sauts et charges ; il revient avec une douleur à 5/10. Explication : c'est un <b>problème neuro</b> : le cerveau garde une <b>mémoire de la douleur gestuelle</b> pour éviter de se reblesser. Quand il y a un « bug » comme ça, il faut faire un nettoyage en <b>« hackant » le cerveau</b>, le tromper : double tâche avec des paramètres cognitifs, jeu selon son sport.</p>
${UL(["<b>MTSS</b> (notes du 19/11) : si le coureur a un mauvais schéma douloureux, lui faire courir en arrière ou ajouter une 2e tâche : le cerveau se concentre sur autre chose et la douleur diminue.", "<b>Bandelette ilio-tibiale</b> (15/10) : distraction cognitive (double tâche) pour moduler la perception douloureuse, en complément de la rééducation.", "<b>Reprogrammation neuromotrice</b> (Lise, SLAP) : éviter le cercle vicieux douleur → évitement → déprogrammation → faiblesse.", "<b>Cours 1</b> : ne pas confondre reprogrammation neuromotrice et proprioception."])}` },
      { id: "jury", titre: "9. Conseils de Papalia (posture d'examen)", src: ["sp_2210", "sp_fond", "o1010"], html: `
${UL(["<b>Constat d'attitude</b> : arrêter de commenter le faciès ; ce n'est pas parce qu'un patient sourit qu'il ne souffre pas. Être pertinent.", "<b>Empathie</b> : classée par Papalia parmi les éléments de niveau de preuve 1, avec les exercices fonctionnels et les mobilisations spécifiques.", "<b>Raisonnement</b> : toute technique manuelle se justifie par le bilan et se valide en re-testant le signe marqueur (modification des symptômes, PILL).", "<b>Anamnèse</b> (pratique simulée 2024, fiche OTR « Anamnèse (Papalia) ») : question neutre et ouverte d'abord, red flags en premier, se placer en diagonale et au même niveau, resynthétiser, 3 activités gênées cotées en %."])}` }
    ],
    qcm: [], patients: [], cas: []
  };
  FICHES.push(tm);
  tm.qcm.push(
    q("t01", "omt", "Selon le CR du 22/10/2026, l'OMT (thérapie manuelle générale) regroupe (plusieurs réponses) :", ["La TMO", "L'ostéopathie", "La chiropraxie", "La kinésithérapie"], ["L'acupuncture"], "sp_2210", "Liste du cours."),
    q("t02", "omt", "Les précurseurs de la kinésithérapie selon Papalia :", ["Les éducateurs physiques (profs de sport)"], ["Les chirurgiens", "Les infirmiers", "Les pharmaciens"], "sp_2210", "Remarque du cours."),
    q("t03", "omt", "Niveau de preuve donné à l'ostéopathie dans le cours :", ["Niveau 2"], ["Niveau 1", "Niveau 4", "Aucun niveau"], "sp_2210", "« Bien, mais pas dingue sur certains points »."),
    q("t04", "omt", "Exemples de niveau de preuve 1 selon Papalia (plusieurs réponses) :", ["Exercices fonctionnels", "Mobilisations spécifiques", "Empathie"], ["Ultrasons"], "sp_2210", "Liste du CR."),
    q("t05", "omt", "ADK signifie :", ["Accès direct en kinésithérapie (consulter sans prescription)"], ["Association des kinés", "Arrêté de kinésithérapie", "Analyse dynamique du kiné"], "sp_2210", "Annoncé pour 2027 dans le CR."),
    q("t06", "omt", "Définition de la TMO par l'IFOMPT (2004) :", ["Spécialisation de la kiné pour les troubles neuro-musculo-squelettiques, basée sur le raisonnement clinique, avec techniques manuelles et exercices"], ["Uniquement des manipulations vertébrales", "Une branche de la chirurgie", "Une technique de massage"], "sp_tmo", "Cours TMO."),
    q("t07", "omt", "« Hands off » en TMO :", ["Exercices et éducation (techniques non manuelles)"], ["Manipulations", "Mobilisations passives", "Massage"], "sp_tmo", "La TMO inclut hands on et hands off."),
    q("t08", "omt", "Reconnaissance de la TMO en Belgique :", ["Qualification professionnelle particulière (QPP) par arrêté royal en 2014"], ["Spécialité médicale en 1950", "Aucune reconnaissance", "Diplôme de bachelier en 1990"], "sp_tmo", "Cours TMO."),
    q("t09", "omt", "En 2017, pour une prise en charge en TMO en Belgique, il fallait :", ["Une prescription médicale (séances remboursées comme la kiné)"], ["Rien du tout", "Un avis chirurgical", "Une IRM"], "sp_tmo", "L'accès direct (ADK) est annoncé pour 2027 dans le CR 2026."),
    q("t10", "histo", "Les « 3M » de la thérapie manuelle :", ["Maitland, McKenzie, Mulligan"], ["Mennell, Maigne, Mitchell", "Mézières, McKenzie, Maitland", "Mulligan, Mennell, Mitchell"], "sp_2210", "Les grands courants, avec Kaltenborn."),
    q("t11", "histo", "IFOMPT :", ["Fédération internationale des thérapeutes manuels (contrôle de qualité de la TMO)"], ["Institut français de médecine physique", "Ordre des médecins belges", "Fédération de football"], "sp_2210", "Créée en 1974, sous-groupe de la WCPT (cours TMO)."),
    q("t12", "histo", "Celui qu'on appelle parfois « père de la médecine orthopédique » :", ["James Cyriax"], ["Robin McKenzie", "Brian Mulligan", "Freddy Kaltenborn"], "sp_tmo", "Sensations de fin de course, MTP, schéma capsulaire."),
    q("t13", "histo", "Apports de Cyriax (plusieurs réponses) :", ["Sensations de fin de course", "Massage transverse profond (MTP)", "Schéma (non) capsulaire"], ["Mobilisation avec mouvement"], "sp_tmo", "La mobilisation avec mouvement = Mulligan."),
    q("t14", "histo", "Qui a enseigné à McKenzie et à Mulligan en Nouvelle-Zélande ?", ["Stanley Paris"], ["James Cyriax", "Geoffrey Maitland", "Olav Evjenth"], "sp_tmo", "Cours TMO."),
    q("t15", "histo", "Nationalité de Maitland selon le cours TMO :", ["Australien"], ["Norvégien", "Néo-Zélandais", "Belge"], "sp_tmo", "Kaltenborn est norvégien."),
    q("t16", "histo", "Brian Mulligan est associé à :", ["La mobilisation avec mouvement"], ["La neurodynamique", "Les mouvements combinés du rachis", "La classification et la préférence directionnelle"], "sp_tmo", "McKenzie : classification, préférence directionnelle."),
    q("t17", "tech", "HVLA signifie :", ["High Velocity Low Amplitude : manipulation (thrust)"], ["High Volume Low Activity", "Hold Very Long Anyway", "Mobilisation lente de grande amplitude"], "sp_tmo", "Manipulation articulaire."),
    q("t18", "tech", "Outils cités en TMO (plusieurs réponses) :", ["Biofeedback (laser, plateforme)", "Élastiques et sangles", "Miroir"], ["Scalpel"], "sp_tmo", "Plus ballon, orthèses, taping, appareils de musculation."),
    q("t19", "tech", "Indications les plus connues de la TMO :", ["Les douleurs vertébrales (lombalgie, cervicalgie, sciatalgie…)"], ["Les infections pulmonaires", "Les fractures ouvertes", "L'insuffisance cardiaque"], "sp_tmo", "Aussi membres, céphalées, CRPS, sensibilisation centrale."),
    q("t20", "maitland", "Méthode Maitland :", ["Mobilisations passives oscillatoires et pressions postéro-antérieures"], ["Mouvements actifs répétés", "Glissement maintenu pendant un mouvement actif", "Étirements de 2 min"], "sp_2210", "Évaluer et traiter douleur et raideur."),
    q("t21", "maitland", "Grade I de Maitland :", ["Petites oscillations en début d'amplitude (antalgique)"], ["Petites oscillations en fin d'amplitude", "Manipulation rapide", "Grandes oscillations dans la résistance"], "sp_2210", "Tableau du CR."),
    q("t22", "maitland", "Grade II de Maitland :", ["Grandes oscillations sans atteindre la résistance (antalgique)"], ["Petites oscillations en début d'amplitude", "Thrust", "Petites oscillations dans la résistance"], "sp_2210", "Tableau du CR."),
    q("t23", "maitland", "Grades de Maitland destinés au gain de mobilité :", ["III et IV"], ["I et II", "V seulement", "I et V"], "sp_2210", "III : grandes oscillations dans la résistance ; IV : petites oscillations en fin d'amplitude dans la résistance."),
    q("t24", "maitland", "Grade IV de Maitland :", ["Petites oscillations en fin d'amplitude, dans la résistance"], ["Grandes oscillations jusqu'en fin d'amplitude", "Petites oscillations en début d'amplitude", "Manipulation"], "sp_2210", "Gain de mobilité."),
    q("t25", "maitland", "Grade V de Maitland :", ["Manipulation rapide de faible amplitude (thrust)"], ["Oscillation lente", "Étirement maintenu", "Glissement maintenu"], "sp_2210", "Manipulation articulaire."),
    q("t26", "maitland", "PA dans une pression vertébrale signifie :", ["Postéro-antérieure (de l'arrière vers l'avant)"], ["Antéro-postérieure", "Para-axiale", "Passive active"], "sp_2210", "Le CR écrit « antéro-post » par erreur (voir Remarques MSP)."),
    q("t27", "mckenzie", "Méthode McKenzie :", ["Mouvements répétés et positions maintenues, en observant l'évolution des symptômes"], ["Oscillations passives graduées", "Glissement maintenu pendant un mouvement actif", "Massage transverse profond"], "sp_2210", "Surtout pour le rachis."),
    q("t28", "mckenzie", "Ce qu'on observe pendant les mouvements répétés de McKenzie :", ["Si la douleur augmente, diminue ou change de localisation"], ["La fréquence cardiaque", "La force maximale", "La saturation"], "sp_2210", "Centralisation ou périphérisation."),
    q("t29", "mckenzie", "Centralisation :", ["Disparition de la douleur distale d'origine rachidienne grâce aux exercices"], ["Douleur qui descend plus bas dans la jambe", "Douleur qui reste identique", "Douleur au centre de la poitrine"], "sp_douleur", "La périphérisation est l'inverse."),
    q("t30", "mckenzie", "Proportion de lombalgiques qui centralisent en extension (synthèse) :", ["Environ 80 %"], ["5 %", "30 %", "100 %"], "sp_douleur", "Position du sphinx ; origine probablement discale."),
    q("t31", "mckenzie", "Mouvements répétés dans la mauvaise direction :", ["Périphérisation de la douleur"], ["Centralisation", "Guérison immédiate", "Aucun effet"], "sp_douleur", "D'où la recherche de la préférence directionnelle."),
    q("t32", "mulligan", "Méthode Mulligan :", ["Glissement articulaire maintenu par le kiné pendant un mouvement actif du patient"], ["Oscillations passives", "Mouvements répétés seuls", "Manipulation à haute vitesse"], "sp_2210", "3 séries de 10 répétitions."),
    q("t33", "mulligan", "Dosage Mulligan selon le CR :", ["3 séries de 10 répétitions"], ["1 répétition de 5 min", "10 séries de 100", "Aucun dosage"], "sp_2210", "CR du 22/10/2026."),
    q("t34", "mulligan", "PILL signifie :", ["Pain free, Instant, Long Lasting"], ["Passive, Isometric, Low Load", "Pressure, Impulse, Lift, Lock", "Posture, Inhibition, Lengthening, Loading"], "sp_2210", "Sans douleur, immédiat, durable."),
    q("t35", "mulligan", "Une technique de Mulligan qui fait mal pendant le mouvement :", ["N'est pas correcte : elle doit être indolore (Pain free)"], ["Est efficace", "Doit être poursuivie 10 min", "Est normale"], "sp_2210", "Règle PILL."),
    q("t36", "mulligan", "Seuil de validation d'une technique dans le CR sacro-iliaque (12/12/2024) :", ["Baisse d'environ 30 % de la douleur pour la même amplitude"], ["Baisse de 5 %", "Douleur doublée", "Aucun seuil"], "o1212", "Glissement inférieur pendant la flexion, 20 fois, puis on reteste."),
    q("t37", "douleur", "Douleur nociceptive :", ["Activation des nocicepteurs par une atteinte réelle ou potentielle des tissus"], ["Lésion du système somatosensoriel", "Traitement modifié du signal sans lésion", "Douleur imaginaire"], "sp_2210", "Ex. entorse, déchirure, tendinopathie."),
    q("t38", "douleur", "Signes d'une douleur neuropathique (plusieurs réponses) :", ["Brûlure", "Décharges électriques", "Fourmillements, engourdissements"], ["Douleur strictement mécanique qui cède au repos"], "sp_2210", "Lésion ou maladie du système nerveux somatosensoriel."),
    q("t39", "douleur", "Exemple de douleur nociplastique donné au cours :", ["La fibromyalgie"], ["L'entorse de cheville", "La névralgie", "La déchirure musculaire"], "sp_2210", "Pas de lésion suffisante pour l'expliquer."),
    q("t40", "douleur", "Douleur chronique selon la synthèse :", ["Plus de 3 mois, sans fonction biologique, liée à la sensibilité du système nerveux central"], ["Moins de 48 h", "Toujours proportionnelle à la lésion", "Toujours d'origine osseuse"], "sp_douleur", "Rééduquer le système nerveux."),
    q("t41", "douleur", "Douleur pendant un exercice : question à se poser", ["Est-ce la douleur familière ou une douleur normale d'activation musculaire ?"], ["Faut-il arrêter définitivement ?", "Faut-il une IRM ?", "Faut-il doubler la charge ?"], "sp_douleur", "Et disparaît-elle à l'arrêt ?"),
    q("t42", "cerveau", "Double tendinopathie rotulienne guérie, puis 5/10 à la reprise de la course : explication du cours", ["Mémoire de la douleur gestuelle par le cerveau (problème neuro)"], ["Rupture du tendon", "Fracture de fatigue", "Infection"], "sp_2210", "Le cerveau protège pour éviter une nouvelle blessure."),
    q("t43", "cerveau", "Comment « hacker le cerveau » selon le cours ?", ["Double tâche avec des paramètres cognitifs, jeu selon le sport"], ["Arrêter tout sport 6 mois", "Augmenter fortement la charge", "Immobiliser le genou"], "sp_2210", "Tromper le cerveau."),
    q("t44", "jury", "Conseil de Papalia sur le constat d'attitude :", ["Arrêter de commenter le faciès : sourire ne veut pas dire absence de douleur"], ["Toujours décrire le sourire en premier", "Ne jamais observer le patient", "Commencer par la palpation"], "sp_2210", "Être pertinent."),
    q("t45", "jury", "Notions de thérapie manuelle à connaître pour l'OTR selon « Les fondamentaux de MSP » (plusieurs réponses) :", ["Concept de Mulligan", "Concept de modification des symptômes", "Roulement-glissement de Kaltenborn"], ["Méthode de Bobath"], "sp_fond", "Bobath relève de la neurologie.")
  );
  tm.patients.push(
    { id: "sp_p_rotul", nom: "Sportif · double tendinopathie rotulienne, douleur au retour à la course (exemple du CR 22/10/2026)", origine: "cours", src: "sp_2210", desc: "Tout allait bien à la 6e séance ; après un échauffement très chargé (sauts, charges), 5/10 en courant.", attrs: { douleurs: [{ zone: "genouD", type: "nociplastique", eva: 5 }, { zone: "genouG", type: "nociplastique", eva: 5 }] } },
    { id: "sp_p_lombmck", nom: "Coureur de 35 ans · lombalgie avec douleur jusqu'au mollet (cas d'entraînement)", origine: "invente", src: "sp_douleur", desc: "Douleur lombaire qui descend jusqu'au mollet droit ; on cherche la préférence directionnelle.", attrs: { douleurs: [{ zone: "lombaire", type: "mecanique" }, { zone: "molletD", type: "neuropathique" }] } },
    { id: "sp_p_mwm", nom: "Basketteur de 22 ans · flexion dorsale de cheville limitée après une entorse (cas d'entraînement)", origine: "invente", src: "sp_2210", desc: "WBLT limité et douloureux à l'avant de la cheville ; essai d'une mobilisation avec mouvement.", attrs: { douleurs: [{ zone: "chevilleD", type: "mecanique", eva: 4 }] } }
  );
  tm.cas.push(
    CAS({ id: "sp_c_rotul", origine: "cours", src: ["sp_2210"], patient: "sp_p_rotul", titre: "Douleur qui revient au retour à la course après une double tendinopathie rotulienne (exemple du CR 22/10/2026)",
      fiche: "Patient avec une double tendinopathie rotulienne : au bout de la 6e séance, tout va bien, retour à la course. Échauffement très intense (sauts, charges +++). Il revient avec une douleur à 5/10.",
      choix: [
        ["Explication", "Coche les propositions du cours.", [
          ["C'est un problème neuro : le cerveau garde une mémoire de la douleur gestuelle pour éviter de se reblesser", true, "Explication du CR."],
          ["Il faut « hacker » le cerveau : double tâche avec paramètres cognitifs, jeu selon son sport", true, "Solution du CR."],
          ["Le tendon s'est forcément rompu", false, "Rien ne l'indique : la douleur est liée au geste et à la mémoire."],
          ["L'échauffement très chargé était une reprise trop brutale de la charge", true, "Sauts et charges +++ d'emblée."],
          ["Il faut arrêter définitivement la course", false, "On adapte la reprise et on trompe le cerveau."]
        ], "sp_2210"]
      ],
      corr: `<p>La guérison tissulaire n'efface pas toujours la <b>mémoire de la douleur</b> du geste. Le cours propose de « hacker » le cerveau (double tâche cognitive, jeux spécifiques au sport) et, implicitement, de reprendre la charge plus progressivement (l'échauffement « de dingue » avec sauts et charges était une marche trop haute).</p>` }),
    CAS({ id: "sp_c_lombmck", origine: "invente", src: ["sp_douleur", "sp_2210"], patient: "sp_p_lombmck", titre: "Lombalgie avec douleur jusqu'au mollet : la logique McKenzie (cas d'entraînement)",
      fiche: "Cas construit avec le CR et la synthèse « La douleur » : coureur de 35 ans, lombalgie avec douleur qui descend jusqu'au mollet droit ; pas de drapeau rouge.",
      choix: [
        ["Démarche", "Coche les propositions justes.", [
          ["Faire des mouvements répétés et observer si la douleur augmente, diminue ou change de localisation", true, "Principe McKenzie."],
          ["Si la douleur du mollet disparaît et ne descend plus que dans la cuisse : centralisation (bon signe)", true, "Définition de la centralisation."],
          ["Tester d'abord l'extension répétée (position du sphinx), qui centralise environ 80 % des lombalgiques", true, "Synthèse « La douleur »."],
          ["Une douleur qui descend plus bas après les répétitions est une centralisation", false, "C'est une périphérisation : mauvaise direction."],
          ["Si l'extension centralise, l'origine est probablement discale", true, "Synthèse."]
        ], "sp_douleur"]
      ],
      corr: `<p>McKenzie : chercher la <b>préférence directionnelle</b> par des mouvements répétés ; la centralisation guide le traitement, la périphérisation indique la mauvaise direction. Toujours éliminer les drapeaux rouges avant.</p>` }),
    CAS({ id: "sp_c_mwm", origine: "invente", src: ["sp_2210", "sp_1510"], patient: "sp_p_mwm", titre: "Flexion dorsale limitée : appliquer la règle PILL (cas d'entraînement)",
      fiche: "Cas construit avec le CR du 22/10 (Mulligan) et le cas Manon (WBLT soulagé en antériorisant le tibia) : basketteur de 22 ans, WBLT limité et douloureux à l'avant de la cheville après une entorse.",
      choix: [
        ["Mobilisation avec mouvement", "Coche les propositions justes.", [
          ["Le kiné maintient un glissement articulaire pendant que le patient fait le mouvement actif (fente)", true, "Principe de Mulligan."],
          ["3 séries de 10 répétitions", true, "Dosage du CR."],
          ["Le mouvement doit être sans douleur (Pain free)", true, "PILL."],
          ["L'amélioration doit être immédiate (Instant) et durable (Long Lasting)", true, "PILL."],
          ["Si la technique fait mal, on continue plus fort", false, "Contraire à la règle PILL."],
          ["On re-teste le WBLT après la technique", true, "Valider par le signe marqueur."]
        ], "sp_2210"]
      ],
      corr: `<p>La mobilisation avec mouvement de Mulligan n'est validée que si elle est <b>indolore, immédiatement efficace et durable</b> (PILL). On re-teste toujours le signe marqueur (ici le WBLT), comme dans les tests de modification des symptômes (Manon : 6/10 → 2/10 en antériorisant le tibia).</p>` })
  );

  // ---------------------------------------------------------------------------------
  // FICHE : L'EXAMEN MSP SPORT ET LES PRINCIPES TRANSVERSAUX (cours 1, drapeaux, charge, retour au sport)
  // ---------------------------------------------------------------------------------
  const methode = {
    id: "sp_methode", cell: "sport", titre: "L'examen MSP sport (Papalia) : cas riche et drapeaux, anamnèse du sportif, règles des bilans, douleur tolérée, gestion de la charge, retour au sport", court: "Méthode de l'examen sport",
    statut: "Cours 1 sport (24/09/2026) et principes répétés dans tous les CR sport 2026-27 ; CR OTR du 20/02/2025 (tests de retour au sport) ; fiches d'évaluation et documents d'examen de ta bibliothèque. La grille officielle de la cellule sport 2026-27 n'est pas dans tes fichiers : les grilles OTR et « cas MSP » sont données comme repères.",
    resume: [
      "<b>Examen final sport</b> (cours 1) : un cas clinique avec <b>beaucoup d'informations</b>, dans lequel il faut <b>déceler les drapeaux</b>. Drapeau <b>orange</b> = atteinte que le patient peut s'infliger lui-même et qui peut mettre sa vie en jeu.",
      "<b>Démarche</b> : laisser parler le patient, puis émettre des hypothèses, puis bilanter en commençant par le test qui donne le maximum d'informations ; terminer l'anamnèse par « Voulez-vous me dire quelque chose en plus ? ».",
      "<b>Préparer la séance</b> (CR 12/11) : appel téléphonique (motif, prescription, serviette et tenue) ; liste de tout ce qu'il faut demander et vérifier ; préciser la profession (charge physique de la journée de 0 à 10).",
      "<b>Anamnèse du sportif</b> : sport, niveau, volume (h/semaine), changements récents (volume, intensité, fréquence, chaussures, terrain, dénivelé, entraîneur), récupération (sommeil, hydratation, alimentation, poids, règles), antécédents de blessure (même côté ou controlatéral), kiné antérieure et son efficacité, échéances et objectifs, travail.",
      "<b>Règles des bilans</b> : face au patient, montrer le mouvement, consignes simples ; observer avant de tester (cicatrice, œdème) ; comparer au côté sain (côté sain d'abord) ; reproductible (position, métronome, dynamomètre) ; au membre inférieur, tester debout en appui unipodal ; ne tester que ce que la clinique justifie ; arrêter avec le faciès.",
      "<b>Douleur tolérée selon la pathologie</b> (cours sport) : tendinopathie 5/10 ; élongation 0/10 ; bandelette ilio-tibiale 0/10 ; MTSS ≤ 2/10 ; syndrome des loges ≤ 3/10, disparue en moins de 15 min et nulle à J+1 ; fracture de fatigue : ne pas (trop) réveiller la douleur.",
      "<b>Suivre la réponse à la charge</b> : douleur pendant l'exercice, juste après, le soir et à 24 h (CR 08/10) ; demander le ressenti 12-24 h après la séance (Papalia, 2025) ; douleur accrue le lendemain = étape précédente.",
      "<b>Gestion de la charge</b> : la blessure vient d'une charge > capacité (récipient et robinet) ; bien quantifier le stress mécanique = 80 % du traitement du coureur ; + 10 % de volume par semaine maximum ; jamais volume et intensité ensemble ; repos RELATIF et entraînement croisé ; Hooper ≥ 21/28 = surcharge.",
      "<b>Retour au sport sur critères, pas sur délais</b> : chaque étape est une porte ; LSI (côté atteint ÷ côté sain × 100) ≥ 90 % ; CR 2025 : différence > 30 % = pas de course, 10 % = retour sur le terrain ; tests à faire quand le renforcement et la remise en charge sont bien avancés.",
      "<b>Batterie de tests du MI</b> : side hop (10 sauts), Y-balance / SEBT (3 essais, moyenne), hop et triple hop (réception tenue 3 s), test en 8 (cônes à 5 m, 2 tours, 2 essais), crossover hop, Illinois (comparé au patient lui-même), Ankle-GO ; questionnaires (KOOS, Lequesne, ACL-RSI, IKDC, FAAM, LEFS).",
      "<b>Psychologie</b> : évaluer la confiance, la peur de la récidive (kinésiophobie), l'appréhension ; attention au sportif trop confiant (reprend trop vite) et au trop craintif ; décision partagée.",
      "<b>Proprioception ≠ reprogrammation neuromotrice</b> (cours 1) ; exercice du laser sur la cheville (3 repères au mur, yeux fermés) chez les instables chroniques ; contrôle moteur dans les gestes DU sport et aux amplitudes extrêmes ; double tâche pour « tromper le cerveau ».",
      "<b>Principes de Papalia</b> : « mobilité = produire de la force dans toute l'amplitude » ; faire les exercices que le patient aime ; le tissu aime le stress mécanique (ni trop, ni trop peu) ; patient acteur, autonome."
    ],
    pro: [
      { id: "examen", titre: "1. L'examen final sport : format, attentes, grilles de référence", src: ["sport1", "sp_carte", "sp_evotr", "sp_evcas", "sp_fond", "sp_plan"], html: `
<p><b>Cours 1 (24/09/2026)</b> : l'examen final est un <b>cas clinique avec beaucoup d'informations</b> dans lequel il faut <b>déceler les drapeaux</b>. Cas abordés pendant l'année (choix des étudiants) : syndrome de l'essuie-glace, pubalgie (consensus de Doha), entorse de cheville (Ankle-GO, Illinois), syndrome fémoro-patellaire, déchirure musculaire, tendinopathies, périostite, fracture de fatigue, maladies de croissance, capsulite rétractile, entorses de cheville, LCA, élongation musculaire. Le 3 décembre : « peer review » sur le PRP à l'école.</p>
<p><b>Grilles des années précédentes</b> (repères, la grille sport 2026-27 n'est pas dans tes fichiers) :</p>
${T([["Anamnèse", "5 à 10 min, /20", "5 min, /10"], ["Bilans (ordre, pertinence, complet, outils)", "15 min, /30", "10 min, /30 (bilan utile + pratique)"], ["Objectifs (court, moyen, long terme)", "5 min, /15", "5 min, /20 (court + long terme)"], ["Traitement", "15 à 20 min, /35 : 3 manœuvres pratiques dont 1 issue du bilan (précision des prises, installation, modalités, verbalisation des consignes)", "5 min + 10 min, /30 (plan + pratique)"], ["Autres", "Critères transversaux : raisonnement clinique, attitude, gestion globale du patient", "Critères d'évaluation 5 min /10 ; esprit critique oui / non"], ["Total", "/100 (45 min)", "/100 (40 min)"]], ["Partie", "Fiche « MSP - OTR »", "Fiche « cas MSP »"])}
<p><b>Note finale</b> : « Les fondamentaux » : 1re session = 20 % rapport de stage + 80 % jury MSP ; 2e session = 100 % jury. La fiche OTR détaille : rapport /20, jury mixte /50, jury cellule /30. Professeurs OTR cités dans tes documents : Mmes Debruxelles et De Smet, M. Papalia.</p>` },
      { id: "drapeaux", titre: "2. Déceler les drapeaux dans un cas sport", src: ["sport1", "sp_drap", "sp_mtssf", "sp_logf", "sp_prepa", "sp_1510"], html: `
${T([["Rouges", "Pathologie grave à orienter (cours De Smet) : douleur non mécanique nocturne, signes neurologiques étendus, perte de poids, fièvre, cancer, traumatisme important, âge < 20 ou > 55 ans pour le rachis…"], ["Oranges", "Cours 1 : atteinte que le patient peut s'infliger lui-même et qui peut mettre sa vie en jeu"], ["Jaunes", "Psychosociaux : peur, évitement, catastrophisme, stress, croyances"], ["Bleus", "Travail : charge, soutien, stress, peur de la rechute"], ["Noirs", "Entreprise, assurance, insécurité financière"]], ["Drapeau", "Définition"])}
${T([["MTSS / fracture de fatigue", "Douleur nocturne ou focale (< 5 cm), saut unipodal impossible, marche impossible, signes neuro ou vasculaires, fièvre ou perte de poids ; règles et poids (déficit énergétique, RED-S)"], ["Syndrome des loges", "Douleur intense au repos, loge dure, pied pâle ou froid, déficit neurologique : urgence (fasciotomie sous 6 h)"], ["Déchirure", "Grand défect, hématome en expansion, douleur disproportionnée (loges), signes de TVP, myosite ossifiante"], ["Lombalgie du sportif", "Âge < 20 ans (spondylolyse), troubles sphinctériens, paresthésies du périnée"], ["Données à interpréter", "Ex. Manon : 1,85 m et 55 kg (IMC ≈ 16) avec fatigue permanente ; sommeil de 4-6 h (Jonas) ; surcharge (Hooper)"], ["Drapeaux jaunes fréquents", "Peur de devoir arrêter le sport (footballeur du 01/10), appréhension (Manon), désespoir (Mme S.W), anxiété (entorse J4)"]], ["Situation", "Drapeaux à chercher"])}` },
      { id: "anam", titre: "3. Préparer la séance et mener l'anamnèse du sportif", src: ["sp_1211", "sport1", "sp_0110", "sp_mtssp", "sp_1510", "sp_prepa", "o2702"], html: `
<p><b>Avant la séance</b> (CR 12/11) : appel téléphonique : demander le motif, vérifier la prescription, rappeler d'apporter une serviette et une tenue adaptée ; préparer la liste de tout ce qu'il faut demander et vérifier.</p>
<p><b>Pendant</b> (cours 1) : laisser parler le patient, puis émettre des hypothèses, puis choisir les bilans en commençant par celui qui donne le maximum d'informations. À la fin : <b>« Et voulez-vous me dire quelque chose en plus ? »</b> (CR 01/10).</p>
${T([["Motif et douleur", "Où, depuis quand, comment (progressif ou brutal), type, EVA au repos et à l'effort, moment d'apparition pendant l'effort, après, le lendemain, la nuit ; ce qui aggrave et soulage (LITHIASE)"], ["Sport", "Lequel, niveau, depuis quand, fréquence, volume (h ou km par semaine), poste, terrain (synthétique ?), pied fort"], ["Changements récents", "Volume, intensité, fréquence, reprise après une pause, nouvel entraîneur, chaussures, semelles, terrain, dénivelé"], ["Récupération", "Sommeil (heures, qualité), fatigue, hydratation, alimentation, poids (prise ou perte), règles (MTSS : déficit énergétique), stress"], ["Antécédents", "Blessures (même muscle, controlatéral), entorses, maladies de croissance, chirurgie, rachis"], ["Médicaments", "Antalgiques, AINS, anticoagulants, corticoïdes, fluoroquinolones"], ["Prise en charge déjà faite", "Kiné (quoi, combien de séances, efficacité), imagerie, avis médical, premiers soins"], ["Travail", "Profession, arrêt (drapeau bleu), charge physique de 0 à 10 (CR 12/11)"], ["Objectifs", "Court, moyen, long terme ; échéances (match, marathon, gala) ; attentes, motivation"]], ["Thème", "À demander"])}
<p><b>Conseils du prof</b> (pratique simulée 2025) : ordre des antécédents : médicaments, pathologies, traumatismes, chirurgies ; ne pas oublier l'hygiène de vie ; résumer ce que le patient a dit ; chercher ce qui a changé dans la pratique.</p>` },
      { id: "bilans", titre: "4. Bilans : les règles de pratique qui reviennent dans tous les CR", src: ["sp_0810", "sp_0110", "sp_2210", "o2111", "sp_0511", "sp_l2311", "sp_ketty"], html: `
${UL(["<b>Commencer par le test qui donne le plus d'informations</b> (cours 1) ; chez Jonas : un test DEBOUT d'abord (étoile de Maigne).",
"<b>Se placer face au patient, montrer le mouvement, consignes simples et précises</b> ; observer la qualité, les compensations, les asymétries ; prendre en compte le ressenti et l'appréhension (CR 08/10).",
"<b>Observer avant de tester</b> : cicatrice, œdème, épanchement (CR 01/10) ; retirer le bandage pour l'inspection (CR 22/10).",
"<b>Toujours comparer au côté sain</b>, et tester le côté sain d'abord (CR 01/10, CR 2024).",
"<b>Reproductible</b> : même position, métronome (heel raise), face à un mur ou une table, chronomètre lancé après stabilisation, nombre d'erreurs ; dynamomètre (isocinétique encore plus objectif).",
"<b>Au membre inférieur</b> : tester debout en appui unipodal (CR 2024) ; mettre en condition réelle et reproduire la douleur (Lise).",
"<b>Tester selon la clinique</b> : on ne fait pas tout chez tout le monde (CR 05/11) ; chaque test doit être pertinent (ne pas faire l'appréhension sans suspicion d'instabilité).",
"<b>Tests de modification des symptômes</b> : partir du geste douloureux et changer un paramètre (Ketty, Manon, Noé, Janelle).",
"<b>Constat d'attitude</b> : arrêter avec le faciès ; être pertinent (CR 22/10)."])}` },
      { id: "douleur", titre: "5. Douleur tolérée et suivi de la réponse à la charge", src: ["sport1", "sp_mtssf", "sp_logf", "sp_0810", "o1303", "lise1", "sp_douleur"], html: `
${T([["Tendinopathies", "5/10 acceptée pendant la rééducation", "Cours 1"], ["Élongation musculaire", "0/10", "Cours 1"], ["Syndrome de la bandelette ilio-tibiale", "0/10 pendant la séance (compression de la bourse)", "Cours 1"], ["MTSS", "≤ 2/10 (repos relatif) ; test sur tapis tant que l'EVA reste < 4/10", "Présentation MTSS"], ["Syndrome des loges chronique", "≤ 3/10, disparue en moins de 15 min, nulle à J+1", "Fiche SLCE"], ["Fracture de fatigue", "Renforcer autour sans réveiller la douleur (pas trop)", "Cours 1"], ["Repère général (synthèse)", "Ne pas dépasser 4-5/10 ; douleur familière ou douleur d'effort normale ?", "Synthèse « La douleur »"], ["Règle des 30 % (Lise)", "Si la douleur augmente de plus de 30 % pendant un exercice (ex. 3 → 5/10), on arrête ; gérer autour de 4/10", "Notes de Lise"]], ["Situation", "Douleur tolérée", "Source"])}
<p><b>Quand regarder</b> : pendant l'exercice, juste après, le soir et à 24 h avant de progresser (CR 08/10) ; demander la perception de la séance 12 à 24 h après et ce que le patient a fait d'autre dans la journée (Papalia, 27/02/2025) ; douleur accrue le lendemain → étape précédente (MTSS) ; feux vert, orange, rouge (SLCE).</p>` },
      { id: "charge", titre: "6. Gestion de la charge, repos relatif, entraînement croisé", src: ["sp_mtssp", "sp_mtssf", "sp_mtssn", "sp_0511", "sp_logf", "o2702", "sport1"], html: `
${UL(["<b>Charge > capacité</b> = blessure de surcharge (MTSS, SLCE, bandelette, tendinopathies) ; métaphore du <b>récipient</b> (charge) et du <b>robinet</b> (réparation : sommeil, alimentation) ; processus réversible.",
"<b>« Une bonne quantification du stress mécanique représente 80 % du traitement des blessures chez le coureur »</b> (Blaise et Dubois, cité dans la présentation MTSS).",
"<b>Ni trop, ni trop peu</b> : stress insuffisant = déconditionnement ; excessif = douleur, œdème ; entre les deux, adaptation (CR 05/11 : « le tissu humain aime le stress mécanique »). Papalia (2025) : le stress mécanique aide à guérir mais doit être adapté au ressenti (éviter le stress oxydatif).",
"<b>Progression</b> : + 10 % de volume par semaine maximum (20-30 % possible si moins de 20 km par semaine) ; ordre volume → intervalles → vitesse → dénivelé ; un seul paramètre à la fois ; jamais volume et intensité la même semaine.",
"<b>Variables pour augmenter un exercice</b> (CR 05/11) : charge, vitesse, volume, mise en tension, amplitude, durée de maintien, moins de récupération.",
"<b>Repos relatif</b> : on diminue la charge sans arrêter (notes MTSS) ; <b>entraînement croisé</b> : vélo, natation, course en piscine, aquajogging, elliptique, rameur (pubalgie).",
"<b>Fracture de fatigue</b> (cours 1) : trouver une autre activité cardio-vasculaire, car on ne continue pas à courir ; la course peut être une addiction : il faut la remplacer et faire un bilan psychologique.",
"<b>Questionnaire de Hooper</b> (notes MTSS) : sommeil, état psychologique, courbatures, douleur (chacun sur 7) ; à partir de 21/28 = surcharge, risque de blessure élevé."])}` },
      { id: "rts", titre: "7. Retour au sport : critères, batterie de tests, psychologie", src: ["o2002", "sp_mtssp", "sp_logf", "sport1", "sp_prepa", "rlg"], html: `
<p><b>Sur critères, pas sur délais</b> : chaque phase est une porte ; on valide plusieurs paramètres ensemble (clinique, physique, fonctionnel, spécifique, psychologique). <b>LSI</b> = côté atteint ÷ côté sain × 100 ; objectif ≥ 90 %. Limites : aucun test validé pour certaines pathologies (seuils issus du LCA), le LSI trompe si le côté sain s'est affaibli, salle ≠ terrain (suivi à J+1).</p>
<p><b>CR OTR du 20/02/2025 (tests de M. Papalia, cheville)</b> : toujours en bilatéral ; différence <b>au-delà de 30 % = exclusion de la course</b> ; <b>10 % = retour sur le terrain</b> ; à réaliser au moment opportun, quand le renforcement et la remise en charge sont bien avancés.</p>
${T([["Side hop", "10 sauts latéraux consécutifs chronométrés ; au-delà de 30 % de différence : feu rouge"], ["SEBT et Y-Balance", "Pieds nus, unipodal, mains sur les hanches, aller le plus loin possible sur chaque bande sans poser le pied ; revenir en position « zéro » (2 pieds au sol) entre chaque bande ; 3 fois, moyenne"], ["Hop et triple hop", "Unipodal, pointe du pied sur la ligne, 1 ou 3 sauts en avant ; tenir l'équilibre 3 s à la dernière réception ; 3 essais, comparer ; moins de 30 % de différence valide la course"], ["Test en 8 à cloche-pied", "Pieds nus, 8 autour de 2 cônes à 5 m, sur une jambe, 2 tours le plus vite possible ; 2 essais, meilleur temps ; comparer"], ["Crossover hop", "3 sauts de part et d'autre d'une bande, mesurer la distance, comparer"], ["Illinois", "Chronométré, départ allongé, slalom ; normes hommes / femmes, mais à comparer au patient lui-même (intéressant en début de saison) ; prédit le retour sur le terrain"], ["Questionnaires", "KOOS, indice de Lequesne… ; ACL-RSI et IKDC (genou) ; FAAM Sport et LEFS (cheville, jambe)"]], ["Test", "Protocole (CR 20/02/2025)"])}
<p><b>Épaule</b> (même CR) : Y-Balance Upper Quarter, posterior shoulder endurance test, CKCUEST, seated medicine ball throw, unilateral seated shot put, shoulder athletic test (dynamomètre dans 3 positions), upper limb rotation test (RE contre résistance en R2 au dynamomètre), shoulder endurance test (RE à l'élastique en R2 pendant 20 s, comparer).</p>
<p><b>Ankle-GO</b> (cours 1) : site qui combine tests et questionnaires pour le retour à la course ; le cours précise qu'il faut y penser pour la cheville, la hanche et le genou à l'examen final sport. <b>Psychologie</b> : confiance, peur de la récidive, appréhension ; trop confiant (récidive) ou trop craintif (se freine) ; exposition graduelle ; décision partagée (sportif, kiné, médecin, chirurgien).</p>` },
      { id: "neuro", titre: "8. Proprioception, reprogrammation neuromotrice, contrôle moteur", src: ["sport1", "o2111", "sp_2210", "sp_mtssn", "lise1"], html: `
${UL(["<b>Ne pas confondre</b> reprogrammation neuromotrice et proprioception (cours 1).",
"<b>Exercice de proprioception au laser</b> (cours 1) : laser fixé sur la cheville ; 3 repères au mur correspondant à 3 positions (flexion dorsale maximale, neutre, flexion plantaire maximale) ; yeux fermés, le patient doit pointer le laser dans la bonne position ; à faire chez les instables chroniques.",
"<b>Contrôle moteur</b> (CR 2024, M. Gontier) : pour une entorse de genou ou de cheville, travailler le contrôle moteur de TOUT le membre inférieur, dans les fonctions DU patient (son sport) et dans les amplitudes extrêmes ; muscles intrinsèques du pied (essuie, orteils, pointe des pieds, planche à l'espalier).",
"<b>Tromper le cerveau</b> : double tâche cognitive, jeu selon le sport (CR 22/10), courir en arrière (notes MTSS).",
"<b>Reprogrammation neuromotrice</b> (Lise) : éviter le cercle vicieux douleur → évitement → déprogrammation → faiblesse."])}` },
      { id: "prev", titre: "9. Prévention des blessures et des récidives", src: ["sp_mtssp", "sp_logd", "sp_lmd", "o0711", "sp_1510"], html: `
${UL(["Charge progressive (volume, intensité, fréquence) et récupération (sommeil, hydratation, alimentation).", "Continuer le renforcement après le retour (excentrique des IJ, triceps sural, hanche, tronc).", "Échauffement progressif ; chaussures et terrain adaptés ; changements toujours progressifs.", "Technique de course : cadence + 5 à 10 %, courir sans bruit, foulée raccourcie, attaque médio-pied (MTSS, SLCE, bandelette).", "Éducation : comprendre sa blessure, carnet de suivi, patient acteur et autonome.", "Corde à sauter : prévention des gastrocnémiens et échauffement pliométrique (CR 07/11/2024)."])}` },
      { id: "carte", titre: "10. Où trouver chaque cas du programme sport dans l'appli", src: ["sport1", "sp_carte"], html: `
${T([["Syndrome de l'essuie-glace", "Fiche « Bandelette ilio-tibiale »"], ["Pubalgie (Doha)", "Fiche « Pubalgie »"], ["Entorse de cheville, Ankle-GO, Illinois", "Fiche « Cheville » (+ tests de retour au sport ici)"], ["Syndrome fémoro-patellaire", "Fiche « SFP et rotule »"], ["Déchirure, élongation musculaire", "Fiche « Déchirure musculaire »"], ["Tendinopathies", "Fiches « Tendinopathies du sportif » et « Tendon d'Achille »"], ["Périostite", "Fiche « MTSS (périostite) »"], ["Fracture de fatigue", "Fiche « Fracture de fatigue »"], ["Maladies de croissance", "Fiche « Maladies de croissance »"], ["LCA", "Fiche « LCA »"], ["Capsulite rétractile", "Cellule OTR (fiche « Coiffe et capsulite ») : pas de CR sport sur ce sujet"], ["Cas des CR 2026", "Lombalgie (Jonas, Ketty), genou (plateau tibial, Manon, Théo, M. Papalia), thérapie manuelle, syndrome des loges, épaule (Noé)"]], ["Cas annoncé", "Fiche"])}` }
    ],
    qcm: [], patients: [], cas: []
  };
  FICHES.push(methode);
  methode.qcm.push(
    q("x01", "examen", "Format de l'examen final sport selon le cours 1 :", ["Un cas clinique riche en informations dans lequel il faut déceler les drapeaux"], ["Un QCM écrit", "Une dissection", "Un exposé sans patient"], "sport1", "Cours 1 du 24/09/2026."),
    q("x02", "examen", "Drapeau ORANGE (cours 1) :", ["Atteinte que le patient peut s'infliger lui-même et qui peut mettre sa vie en jeu"], ["Problème d'assurance", "Fracture certaine", "Douleur mécanique banale"], "sport1", "Définition de Papalia."),
    q("x03", "examen", "Cas annoncés pour les MSP sport (plusieurs réponses) :", ["Pubalgie", "Fracture de fatigue", "Maladies de croissance", "LCA"], ["AVC sylvien"], "sport1", "Liste du cours 1."),
    q("x04", "examen", "Grille MSP-OTR : partie la mieux notée", ["Traitement : 3 manœuvres pratiques dont une issue du bilan (/35)"], ["Anamnèse (/35)", "Objectifs (/35)", "Constat d'attitude (/35)"], "sp_evotr", "Anamnèse /20, bilans /30, objectifs /15, traitement /35."),
    q("x05", "examen", "Critères de la pratique du traitement dans la grille OTR (plusieurs réponses) :", ["Précision des prises de main", "Installation adaptée du patient", "Verbalisation claire des consignes"], ["Couleur de la tenue"], "sp_evotr", "Plus les modalités pratiques."),
    q("x06", "examen", "Note finale en 1re session selon « Les fondamentaux de MSP » :", ["20 % rapport de stage, 80 % jury MSP"], ["50 % / 50 %", "100 % rapport", "100 % QCM"], "sp_fond", "2e session : 100 % jury."),
    q("x07", "drapeaux", "Drapeaux jaunes :", ["Facteurs psychosociaux (peur, évitement, catastrophisme)"], ["Signes de cancer", "Politique de l'entreprise", "Fièvre"], "sp_drap", "Risque de chronicité."),
    q("x08", "drapeaux", "Dans un MTSS, drapeaux qui imposent le médecin (plusieurs réponses) :", ["Douleur nocturne ou focale", "Marche impossible", "Fièvre ou perte de poids"], ["Douleur d'effort diffuse qui cède au repos"], "sp_mtssf", "Fiche pratique MTSS."),
    q("x09", "drapeaux", "Urgence dans un syndrome des loges :", ["Douleur intense au repos, loge dure, pied pâle ou froid, déficit neurologique"], ["Tension à seuil fixe qui cède en 10 min", "Courbature le lendemain", "Douleur à 2/10"], "sp_logf", "Fasciotomie à envisager sous 6 h."),
    q("x10", "anam", "Préparation de la séance selon le CR du 12/11 (plusieurs réponses) :", ["Appel téléphonique : motif et prescription", "Rappeler serviette et tenue adaptée", "Liste de tout ce qu'il faut demander et vérifier"], ["Demander une IRM avant de voir le patient"], "sp_1211", "Avant l'arrivée du patient."),
    q("x11", "anam", "Démarche conseillée au cours 1 :", ["Laisser parler le patient, puis hypothèses, puis bilans en commençant par celui qui donne le plus d'informations"], ["Bilans d'abord, anamnèse ensuite", "Imposer un questionnaire fermé", "Traiter avant d'écouter"], "sport1", "Cours 1."),
    q("x12", "anam", "Question pour préciser la profession (CR 12/11) :", ["« Sur une échelle de 0 à 10, quelle est la charge physique de vos journées ? »"], ["« Quel est votre salaire ? »", "« Aimez-vous votre travail ? »", "« À quelle heure commencez-vous ? »"], "sp_1211", "Kiné sédentaire ou actif ?"),
    q("x13", "anam", "Changements à rechercher chez un sportif (plusieurs réponses) :", ["Volume, intensité, fréquence", "Chaussures, terrain, dénivelé", "Nouvel entraîneur ou reprise après une pause"], ["Couleur du maillot"], "sp_1510", "Facteurs de surcharge."),
    q("x14", "anam", "Phrase pour terminer l'anamnèse (CR 01/10) :", ["« Et voulez-vous me dire quelque chose en plus ? »"], ["« Bon, on passe aux tests. »", "« C'est tout ? »", "« Pas de questions ? »"], "sp_0110", "Phrase jugée pertinente."),
    q("x15", "bilans", "Règles pendant les tests (CR 08/10) (plusieurs réponses) :", ["Se placer face au patient", "Montrer le mouvement avant", "Consignes simples et précises"], ["Ne jamais montrer pour ne pas influencer"], "sp_0810", "Et observer qualité, compensations, asymétries."),
    q("x16", "bilans", "Avant de tester un genou (CR 01/10) :", ["Observer : cicatrice, œdème, épanchement"], ["Faire sauter le patient", "Faire un Lachman", "Mesurer la force"], "sp_0110", "« Avant tout : observation »."),
    q("x17", "bilans", "Au membre inférieur, conseil du CR 2024 :", ["Tester debout en appui unilatéral"], ["Toujours tester couché", "Ne jamais tester en charge", "Tester assis uniquement"], "o2111", "Plus fonctionnel."),
    q("x18", "bilans", "Pourquoi utiliser un métronome au heel raise ?", ["Pour la reproductibilité"], ["Pour distraire le patient", "Pour mesurer la fréquence cardiaque", "C'est obligatoire chez l'enfant"], "sp_l2311", "Lise."),
    q("x19", "douleur", "Douleur acceptée pendant la rééducation d'une tendinopathie (cours 1) :", ["5/10"], ["0/10", "8/10", "10/10"], "sport1", "Seuil du cours."),
    q("x20", "douleur", "Douleur tolérée pour une élongation musculaire (cours 1) :", ["0/10"], ["5/10", "3/10", "7/10"], "sport1", "Seuil du cours."),
    q("x21", "douleur", "Douleur tolérée dans le syndrome des loges chronique :", ["≤ 3/10, disparue en moins de 15 min, nulle à J+1"], ["≤ 8/10", "Aucune limite", "0/10 strict pendant 6 mois"], "sp_logf", "Règle de dosage."),
    q("x22", "douleur", "Quand surveiller la douleur avant de progresser (CR 08/10) ?", ["Pendant l'exercice, juste après, le soir et à 24 h"], ["Seulement pendant", "Seulement une semaine après", "Jamais"], "sp_0810", "Gestion de la charge."),
    q("x23", "douleur", "Règle des 30 % de Lise :", ["Arrêter si la douleur augmente de plus de 30 % pendant un exercice (ex. 3 → 5/10)"], ["Continuer jusqu'à 10/10", "Arrêter à la moindre douleur", "Augmenter la charge de 30 %"], "lise1", "Gérer la charge autour de 4/10."),
    q("x24", "charge", "Part du traitement du coureur attribuée à la quantification du stress mécanique :", ["80 %"], ["10 %", "50 %", "5 %"], "sp_mtssp", "Blaise et Dubois."),
    q("x25", "charge", "Augmentation maximale habituelle du volume de course par semaine :", ["10 %"], ["50 %", "100 %", "2 %"], "sp_mtssf", "20-30 % si moins de 20 km par semaine."),
    q("x26", "charge", "Repos relatif signifie :", ["Diminuer la charge sans arrêter l'activité"], ["Arrêt total de 3 mois", "Doubler l'entraînement", "Rester au lit"], "sp_mtssn", "Notes MTSS."),
    q("x27", "charge", "Fracture de fatigue chez un coureur : conseil du cours 1", ["Trouver une autre activité cardio-vasculaire et faire un bilan psychologique (la course peut être une addiction)"], ["Continuer à courir moins vite", "Courir en descente", "Aucun sport pendant 1 an"], "sport1", "On ne continue pas à courir sur une fracture de fatigue."),
    q("x28", "charge", "Hooper : seuil de surcharge (notes) :", ["À partir de 21/28"], ["À partir de 7/28", "28/28 seulement", "Il n'y a pas de seuil"], "sp_mtssn", "4 items sur 7."),
    q("x29", "rts", "Calcul du LSI :", ["Côté atteint ÷ côté sain × 100"], ["Côté sain − côté atteint", "Moyenne des deux côtés", "Côté atteint × 2"], "sp_mtssp", "Objectif ≥ 90 %."),
    q("x30", "rts", "CR 20/02/2025 : différence au-delà de laquelle on exclut la course", ["30 %"], ["5 %", "50 %", "90 %"], "o2002", "10 % = retour sur le terrain."),
    q("x31", "rts", "Quand faire les tests de retour au sport (CR 20/02/2025) ?", ["Quand le renforcement et la remise en charge sont bien avancés"], ["Dès le 1er jour", "Avant tout bilan", "Jamais en bilatéral"], "o2002", "« Au moment opportun »."),
    q("x32", "rts", "Hop test : condition de validation d'un saut", ["Tenir l'équilibre 3 s à la dernière réception"], ["Toucher le sol avec les mains", "Sauter pieds joints", "Sauter en arrière"], "o2002", "3 essais, comparer gauche et droite."),
    q("x33", "rts", "Test en 8 à cloche-pied :", ["Pieds nus, 8 autour de 2 cônes à 5 m, 2 tours le plus vite possible, 2 essais, meilleur temps"], ["10 sauts entre deux lignes", "3 directions en unipodal", "Course navette de 20 m"], "o2002", "Comparer cheville saine et atteinte."),
    q("x34", "rts", "Y-Balance / SEBT (CR 20/02/2025) :", ["Pieds nus, mains sur les hanches, le plus loin sans poser le pied, retour en position zéro, 3 fois, moyenne"], ["Sauter le plus loin possible", "Courir le plus vite possible", "Tenir 30 s yeux fermés"], "o2002", "Voir aussi le score composite (CR 12/11)."),
    q("x35", "rts", "Illinois agility test :", ["À comparer au patient lui-même, intéressant en début de saison"], ["Uniquement à comparer aux normes", "Réservé aux enfants", "Test de laxité"], "o2002", "Départ allongé, chronométré."),
    q("x36", "rts", "Tests de retour au sport de l'épaule (plusieurs réponses) :", ["Y-Balance Upper Quarter", "CKCUEST", "Seated medicine ball throw", "Upper limb rotation test"], ["Lachman"], "o2002", "Plus shot put, shoulder athletic test, endurance."),
    q("x37", "rts", "Ankle-GO (cours 1) :", ["Site qui combine tests et questionnaires pour le retour à la course"], ["Une attelle de cheville", "Un médicament", "Une technique de manipulation"], "sport1", "À connaître pour la cheville, la hanche et le genou à l'examen sport."),
    q("x38", "rts", "Deux profils psychologiques à surveiller au retour :", ["Le trop confiant (reprend trop vite) et le trop craintif (se freine)"], ["Le grand et le petit", "Le droitier et le gaucher", "Le matinal et le noctambule"], "sp_mtssp", "Évaluer confiance, peur de la récidive, appréhension."),
    q("x39", "neuro", "Exercice de proprioception au laser (cours 1) :", ["Laser sur la cheville, 3 repères au mur (FD max, neutre, FP max), pointer yeux fermés"], ["Laser sur le genou, sauter sur une cible", "Laser au plafond, compter", "Laser sur la hanche, marcher"], "sport1", "Chez les instables chroniques."),
    q("x40", "neuro", "Contrôle moteur après une entorse de genou ou de cheville (CR 2024) :", ["Tout le membre inférieur, dans les gestes du sport du patient et aux amplitudes extrêmes"], ["Uniquement la cheville, couché", "Uniquement en piscine", "Jamais en charge"], "o2111", "Remarque de M. Gontier."),
    q("x41", "prev", "Prévention des récidives (plusieurs réponses) :", ["Charge progressive", "Renforcement continué après le retour", "Chaussures et terrain adaptés"], ["Arrêter tout renforcement dès la reprise"], "sp_mtssp", "Patient acteur.")
  );
  methode.patients.push(
    { id: "sp_p_exam", nom: "Triathlète de 19 ans · douleur de jambe et signaux à repérer (cas d'entraînement de type examen)", origine: "invente", src: "sp_mtssf", desc: "Prépare un semi-marathon ; douleur tibiale ; perte de poids ; règles irrégulières ; dort peu ; Hooper 23/28.", attrs: { douleurs: [{ zone: "molletG", type: "mecanique", eva: 6 }], fatigue: true, anxiete: true } },
    { id: "sp_p_rts", nom: "Footballeur de 23 ans · 10 semaines après une entorse de cheville, tests de retour (cas d'entraînement)", origine: "invente", src: "o2002", desc: "Side hop : 25 % de différence ; hop test : 8 % ; veut rejouer le match de samedi.", attrs: { douleurs: [{ zone: "chevilleD", type: "mecanique", eva: 1 }] } }
  );
  methode.cas.push(
    CAS({ id: "sp_c_exam", origine: "invente", src: ["sp_mtssf", "sp_mtssn", "sport1"], patient: "sp_p_exam", titre: "Cas riche « type examen » : repérer les drapeaux chez une triathlète (cas d'entraînement)",
      fiche: "Cas construit avec le cours 1 et les documents MTSS : triathlète de 19 ans, prépare un semi-marathon (volume + 50 % en 1 mois) ; douleur de la jambe gauche à la course ; a perdu 4 kg en 2 mois ; règles irrégulières ; dort 5 h ; Hooper 23/28 ; douleur nocturne depuis 3 jours sur un point précis du tibia.",
      anam: [
        ["Hausse récente de la charge ?", "Oui : + 50 % en 1 mois.", 1],
        ["Douleur diffuse ou point précis ? La nuit ?", "Point précis ; réveille la nuit depuis 3 jours (drapeau).", 1],
        ["Règles, poids ?", "Règles irrégulières, perte de 4 kg en 2 mois : penser au déficit énergétique (RED-S).", 1],
        ["Sommeil, stress (Hooper) ?", "5 h par nuit ; Hooper 23/28 (surcharge).", 1],
        ["Étau, fourmillements, pied froid ?", "Non.", 1],
        ["Quelle est votre musique préférée pour courir ?", "Hors sujet.", 3]
      ],
      bil: [
        ["Palpation du bord du tibia", "Point douloureux de 2 cm.", true, ["sp_palpmtss"]],
        ["Sauts unipodaux sur place", "Impossibles à gauche.", true, ["sp_hopimpact"]],
        ["Questionnaire de Hooper", "23/28.", true, ["sp_hooper"]],
        ["Test sur tapis à 10 km/h", "À ne pas faire : suspicion de fracture.", false, ["sp_tapis"]]
      ],
      choix: [
        ["Drapeaux et décision", "Coche les propositions justes.", [
          ["Douleur nocturne et focale + saut impossible : fracture de fatigue suspectée → arrêt des impacts, médecin, IRM", true, "Scénario B de la fiche MTSS."],
          ["Perte de poids et règles irrégulières : signaux d'un déficit énergétique (RED-S) à signaler", true, "Questions clés de l'anamnèse MTSS."],
          ["Hooper 23/28 : surcharge, risque de blessure élevé", true, "Seuil de 21/28 (notes)."],
          ["Garder une activité cardio-vasculaire sans impact et évaluer le vécu psychologique", true, "Cours 1 (fracture de fatigue)."],
          ["Continuer la préparation du semi en baissant un peu l'allure", false, "On ne court pas sur une fracture de fatigue suspectée."]
        ], "sp_mtssf"]
      ],
      corr: `<p>Le cas d'examen sport est « riche » : il faut <b>trier les informations</b> et repérer les drapeaux : douleur nocturne et focale, saut impossible (fracture de fatigue ?), perte de poids et règles irrégulières (déficit énergétique), surcharge (Hooper 23/28, + 50 % de volume), sommeil court. Conduite : arrêt des impacts, orientation médicale (IRM), activité cardio sans impact, éducation, attention au vécu psychologique.</p>` }),
    CAS({ id: "sp_c_rts", origine: "invente", src: ["o2002", "sp_mtssp"], patient: "sp_p_rts", titre: "Peut-il rejouer samedi ? Décider le retour au sport avec les tests (cas d'entraînement)",
      fiche: "Cas construit avec le CR du 20/02/2025 : footballeur de 23 ans, 10 semaines après une entorse de cheville droite ; side hop : 25 % de différence ; hop test : 8 % ; Y-balance : déficit antérieur ; veut jouer le match de samedi.",
      choix: [
        ["Décision", "Coche les propositions justes.", [
          ["Side hop à 25 % : en dessous de 30 %, la course est possible", true, "Seuil d'exclusion de la course : 30 %."],
          ["Mais 25 % est loin des 10 % visés pour le retour sur le terrain : pas de match samedi", true, "CR 20/02/2025."],
          ["Il faut valider plusieurs paramètres ensemble (clinique, force, fonctionnel, psychologique)", true, "Sur critères, pas sur délais."],
          ["Le hop test à 8 % suffit à tout valider", false, "Un seul test ne suffit pas ; le side hop reste insuffisant."],
          ["Refaire les tests en bilatéral et suivre la réponse à J+1 après les séances", true, "Bilatéral, réponse à 24 h."]
        ], "o2002"]
      ],
      corr: `<p>Les seuils du CR 2025 : au-delà de 30 % de différence, pas de course ; viser 10 % pour le terrain. Ici, la course est possible, mais pas le match : on poursuit le renforcement, la proprioception et les tests jusqu'aux critères (LSI ≥ 90 % dans les fiches 2026).</p>` })
  );

  // ==== FIN DES FICHES ====

  // =====================================================================================
  // 4 bis) ENRICHISSEMENT DES FICHES SPORT EXISTANTES
  // =====================================================================================
  const ADDEXPL = (P, ex) => { for (const qq of P.qcm) if (!qq.expl && ex[qq.id]) qq.expl = ex[qq.id]; };

  // ---------------------------------------------------------------------------------
  // DÉCHIRURE MUSCULAIRE (fiche existante « dechirure »)
  // ---------------------------------------------------------------------------------
  const DE = M.PATHOS.dechirure;
  if (DE) {
    DE.statut = "Fiche enrichie avec les CR sport 2026-27 (05/11 : CR, préparation, présentation ; 22/10 : cas Feb), le cours « Lésions musculaires » (classification de Munich, pronostic, protocole), deux synthèses, les CR OTR 2024-25 (07/11, 27/02, 13/03, 21/11) et les notes de Lise + un rapport de stage (déchirure complète des IJ). Les deux classifications des étudiants du 05/11 se contredisent : c'est celle du cours qui est retenue (voir Remarques MSP).";
    DE.resume = [
      "<b>Deux mécanismes</b> : <b>indirect</b> (le plus fréquent : surcharge excentrique soudaine en sprint, frappe, étirement brutal ; près de la jonction myotendineuse ; muscles polyarticulaires à fibres rapides : ischio-jambiers, droit fémoral, adducteurs, gastrocnémien médial) et <b>direct</b> (moins de 15 % : contusion par choc, n'importe où ; moins grave). Football 31 %, athlétisme 28,2 %.",
      "<b>Facteurs de risque</b> : antécédent de déchirure (même muscle ou controlatéral : facteur de récidive majeur), âge, déficit de force, déséquilibre musculaire, hausse trop rapide de la charge, manque de souplesse, fatigue, mauvaise récupération, déficit de gainage ou de contrôle neuromusculaire, retour au sport trop précoce.",
      "<b>Classification de Munich</b> (cours) : 1A fatigue, 1B DOMS (courbatures), 2A et 2B neuromusculaires (fonctionnelles) ; 3A partielle mineure (10-14 j), 3B partielle modérée (6 semaines), 4 (sous-)totale ou avulsion (12-16 semaines) ; contusion = lésion directe (2-3 semaines).",
      "<b>Cicatrisation</b> : destruction (hématome, inflammation) → réparation (cellules satellites, tissu cicatriciel moins élastique, recapillarisation : bouger, pas de massage profond = risque de myosite ossifiante) → remodelage (orienter les fibres : contraction, étirement).",
      "<b>Imagerie</b> : échographie vers 48 h (avant, l'hématome masque la lésion), opérateur-dépendante et souvent indisponible ; IRM non valide pour décider du retour (signal persistant chez 89 % après guérison clinique). En pratique, on se base sur la <b>clinique</b>.",
      "<b>Bilan</b> : constat, douleur (repos, contraction, étirement, marche), délai blessure → prise en charge, inspection (ecchymose qui migre = lésion plus importante), palpation (gap ?), amplitudes (actif / passif), contraction isométrique → concentrique → excentrique dans plusieurs amplitudes (dynamomètre), fonctionnel ; on teste ce que la clinique permet.",
      "<b>Signes de gravité → médecin</b> : grand défect (rupture complète ?), hématome volumineux ou en expansion, douleur disproportionnée avec tension majeure ou déficit neurologique (syndrome des loges), signes de TVP, douleur qui augmente malgré la prise en charge, suspicion de myosite ossifiante.",
      "<b>Pronostic plus long</b> si lésion indirecte, gros déficit d'amplitude active, douleur à la marche 24-72 h, consultation tardive (plus d'1 semaine), tendon proximal atteint. <b>Retour > 4 semaines</b> si : plus de 24 h pour marcher sans douleur, douleur > 6/10 à la blessure, bruit sec, douleur à chaque AVJ depuis plus de 3 jours, plus de 15° de limitation.",
      "<b>Phases (CR 2026)</b> : aiguë J0-J5 (PEACE &amp; LOVE) → réparation J5-J21 (isométrique puis concentrique, proprioception) → remodelage après J21 (excentrique, étirements progressifs, course) → réathlétisation (pliométrie, sprint, changements de direction).",
      "<b>Renforcer tôt, mais adapté</b> : commencer en isométrique dans l'amplitude la moins douloureuse ; la progression suit la <b>clinique et la réponse à 24 h</b>, pas un calendrier (l'excentrique n'attend pas « J21 » si le patient le tolère). Le tissu aime le stress mécanique : ni trop, ni trop peu.",
      "<b>Étirer, oui, mais</b> privilégier l'<b>excentrique</b> (aligne les fibres, gagne en souplesse en renforçant) ; CRAC et méthode de Mitchell ; pas de massages intempestifs ni d'immobilisation (cicatrice fibreuse).",
      "<b>AINS</b> : au mieux les 2-3 premiers jours en cas de gros hématome ou d'œdème (risque de loges), puis arrêt (ils gênent la cicatrisation) ; le protocole PEACE les déconseille : décision médicale.",
      "<b>Retour au sport sur critères</b> : palpation indolore, amplitudes symétriques, force concentrique à moins de 20 % du côté sain (> 90 % selon la préparation), ratio IJ / quadriceps > 0,55, triple saut unipodal symétrique, pas d'appréhension, niveau de compétition retrouvé.",
      "<b>Prévention</b> : renforcement excentrique (ischio-jambiers), échauffement, récupération, charge progressive ; corde à sauter pour le mollet."
    ];
    const proNew = [
      { id: "sp_def", titre: "1. Mécanismes, facteurs de risque, cicatrisation", src: ["sp_prepa", "sp_lmusc", "o0711", "sp_lmdm", "sp_lmd"], html: `
${T([["Indirecte (intrinsèque) : la plus fréquente", "Surcharge excentrique soudaine : sprint, frappe, glissement ou étirement brutal, terrain glissant, changement de direction, saut explosif ; muscles POLYARTICULAIRES à fibres rapides (type II) : ischio-jambiers, droit fémoral, adducteurs, gastrocnémien médial ; près de la jonction myotendineuse (proximale ou distale) ou dans un tendon intramusculaire."], ["Directe (extrinsèque) : moins de 15 %", "Choc externe (contusion) qui comprime le muscle contre l'os ; n'importe quel muscle, à l'endroit du contact. Muscle CONTRACTÉ au moment du choc = énergie mieux absorbée, lésion plus superficielle ; RELÂCHÉ = lésion plus profonde. Taille mal corrélée aux signes ; en général évolution plus rapide."]], ["Mécanisme", "Caractéristiques"])}
<p><b>Gravité</b> (cours) : la lésion de la matrice extracellulaire (MEC) est plus importante dans les lésions indirectes, quand la lésion est proche de la jonction myotendineuse, quand une grande surface de section est touchée et quand le tendon est impliqué ; plus la MEC est lésée, plus le pronostic est mauvais. Hématome <b>intramusculaire</b> (fascias intacts, taille limitée) ou <b>intermusculaire</b> (fascias déchirés, épanchement plus important ; Lise : s'il est visible, il est sûrement intermusculaire).</p>
<p><b>Facteurs de risque</b> (préparation du 05/11/2026) : antécédent de déchirure (même muscle ou controlatéral), âge plus avancé, déficit de force, déséquilibre musculaire, augmentation trop rapide de la charge, manque de souplesse, fatigue, mauvaise récupération, déficit de gainage ou de contrôle neuromusculaire, retour au sport trop précoce.</p>
${T([["Destruction", "Rupture et nécrose des fibres, hématome, réaction inflammatoire (macrophages stimulés dans les 12-24 h)."], ["Réparation", "Phagocytose ; régénération des myofibrilles à partir des cellules satellites (activité maximale à partir de J3) et tissu conjonctif cicatriciel, moins élastique et moins contractile (récidive, moins de force) ; recapillarisation → bouger (marcher), pas de massage profond (risque de myosite ossifiante, « calcifiante »)."], ["Remodelage", "Maturation des fibres, réorganisation du tissu cicatriciel (réorientation des fibres à partir de J5-J8 selon l'axe de tension, idéalement restaurée vers J14) : orienter par la contraction et l'étirement, rester progressif car le tissu reste fragile."]], ["Phase", "Ce qui se passe et ce qu'on en fait"])}` },
      { id: "sp_class", titre: "2. Classification de Munich et temps de repos", src: ["sp_lmusc", "sp_pres", "sp_prepa", "o0711", "sp_lmd"], html: `
${T([
["1A", "Trouble induit par la FATIGUE", "Fermeté musculaire, courbature qui augmente à l'activité ; douleur tolérable, diffuse, sourde ; imagerie négative", "1-3 jours"],
["1B", "DOMS (courbatures retardées)", "Douleur plus généralisée après un freinage excentrique ; gonflement, raideur ; douleur à la contraction concentrique SOULAGÉE par l'étirement ; imagerie négative ou œdème", "2-5 jours"],
["2A / 2B", "Troubles neuromusculaires (« contractures »)", "Lien avec le rachis ou le lombo-pelvien (2A) ou défaut de contrôle neuromusculaire (2B) ; apparition soudaine, comme une crampe ; l'étirement n'aide pas et peut aggraver", "—"],
["3A", "Déchirure partielle MINEURE (< un faisceau)", "Douleur aiguë « comme une aiguille », claquage puis douleur soudaine ; défaut difficilement palpable ; douleur à l'étirement ; jonction myotendineuse", "10-14 jours"],
["3B", "Déchirure partielle MODÉRÉE (> un faisceau)", "Claquement sec, chute possible ; défaut PALPABLE ; hématome fréquent, lésion du fascia ; douleur à l'étirement", "6 semaines"],
["4", "Déchirure (sous-)totale ou avulsion tendineuse", "Douleur sourde, chute fréquente ; large défaut, trou palpable, rétraction, perte de fonction ; hématome intermusculaire", "12-16 semaines"],
["Contusion", "Lésion DIRECTE", "Douleur sourde qui peut augmenter avec l'hématome, gonflement, amplitude diminuée ; l'athlète peut parfois continuer ; souvent vaste intermédiaire et droit fémoral", "2-3 semaines (très variable)"]
], ["Type", "Nom", "Clinique", "Repos"])}
<p><b>Fonctionnelles</b> (1 et 2) : pas de déchirure ; risque de devenir structurelles si l'on continue (tonus ↑ → dysfonction de coordination) → adapter l'entraînement, éduquer. <b>Structurelles</b> (3 et 4) : déchirures. La différence 3A / 3B : la lésion de la MEC (3B) ; on la cherche en <b>répétant l'examen à 48-72 h</b> (palpation du défect ; seuil palpable 2-5 mm selon une synthèse). La classification MLG-R est aussi citée (CR 2024).</p>
${W("Les deux supports d'étudiants du 05/11/2026 se contredisent : la préparation écrit « 1A et 1B = DOMS » et numérote la contusion « 5 » ; le tableau de la présentation range la déchirure totale dans le type 3 et la contusion en type 4. Le cours « Lésions musculaires » donne la version cohérente ci-dessus (voir Remarques MSP).")}` },
      { id: "sp_imag", titre: "3. Imagerie : utile, mais la clinique décide", src: ["sp_0511", "sp_lmusc", "sp_lmd", "o0711"], html: `
<p><b>CR du 05/11/2026</b> : plusieurs classifications reposent sur l'imagerie (nombre de fibres, localisation), mais un rendez-vous d'IRM est difficile à obtenir rapidement et l'échographie est <b>opérateur-dépendante</b>, avec un délai variable : au final, elle sert surtout à estimer la longueur de fibres touchées. Il y a un <b>gap entre l'imagerie et la clinique</b> : on ne sait pas toujours si le patient a fait une imagerie, ni s'il a les résultats. Le bilan cherche donc les <b>signes cliniques</b> pour situer la lésion.</p>
${UL(["<b>Échographie</b> : 1re modalité ; idéalement vers 48 h (avant, l'hématome masque la lésion) ; aussi sensible que l'IRM pour détecter une lésion ; vue dynamique ; seules les lésions modérées sont visibles, pas les fonctionnelles ; ses paramètres n'ont pas de valeur prédictive pour le retour au sport.",
"<b>IRM</b> : possible dès 24 h ; moins examinateur-dépendante ; pour la profondeur, le diagnostic différentiel, un bilan pré-chirurgical.",
"<b>Retour au sport</b> : l'IRM n'est PAS un outil valide (signal intramusculaire persistant chez 89 % des patients après récupération clinique complète)."])}` },
      { id: "sp_anam", titre: "4. Anamnèse de la déchirure", src: ["sp_prepa", "o2702", "sp_lmd"], html: `
${T([["Circonstances", "Date, heure, activité (sprint, changement d'appui, frappe, étirement forcé), fatigue, échauffement ou non, moment du match ou de l'entraînement"], ["Mécanisme", "Contraction excentrique en course, étirement passif brutal, choc direct"], ["Sensation immédiate", "Claquage, « coup de poignard », craquement, « bulle qui éclate », impossibilité de poursuivre, chute (un bruit sec = récupération plus longue)"], ["Évolution", "Hématome (délai d'apparition), gonflement, douleur nocturne, temps avant de remarcher sans douleur"], ["Antécédents", "Blessures musculaires (même muscle ou controlatéral = récidive), lombalgies, pubalgie, entorses, chirurgie, rachis"], ["Médicaments", "Anticoagulants, corticoïdes, fluoroquinolones ; AINS, antalgiques pris"], ["Contexte", "Sport, niveau, objectifs de reprise ; charge récente (changement de durée, de fréquence, d'intensité), sommeil, fatigue, hydratation"], ["Prise en charge initiale", "Premiers soins (PRICE, POLICE), imagerie, avis médical"], ["Travail", "Arrêt ? (drapeau bleu) ; port de charges, position debout"]], ["Thème", "À demander"])}
<p><b>Conseils du prof (pratique simulée du 27/02/2025)</b> : demander la prescription et l'échographie ; ordre des antécédents : médicaments, pathologies, antécédents traumatiques, chirurgies ; ne pas oublier l'<b>hygiène de vie</b> (addictions, hydratation, sommeil) : utile si la guérison stagne ; résumer au patient ce qu'il a dit ; chercher si un changement de pratique explique la blessure (un match plus intense qu'un entraînement = surcharge probable).</p>` },
      { id: "sp_bilan", titre: "5. Bilans : quoi, comment, dans quel ordre ; signes de gravité", src: ["sp_0511", "sp_prepa", "sp_lmusc", "lise2", "sp_2210"], html: `
${T([
["Constat d'attitude", "Boiterie, position antalgique, pose du pied, béquilles ; retirer le bandage pour l'inspection et ne pas le remettre pour les autres bilans (cas Feb)."],
["Douleur", "EVA au repos, à la contraction, à l'étirement, à la marche ; localisation, irradiation, caractère (mécanique, pulsatile) ; douleur nocturne ou de repos persistante = à surveiller ; évolution depuis la blessure."],
["Délai blessure → prise en charge", "Plus d'1 semaine avant la 1re consultation = récupération plus longue."],
["Inspection (cutané-trophique)", "Ecchymose (localisation, étendue, MIGRATION = lésion plus importante), œdème (périmétrie tous les 5 cm), déformation, défect visible à la contraction ; chaleur avec le dos de la main."],
["Palpation", "Point douloureux maximal, gap (dépression), tensions, contractures voisines ; de distal vers proximal ; comparer ; ballottement (douloureux en phase aiguë)."],
["Amplitudes", "Actives et passives comparatives, SANS provoquer la douleur ; amplitude en étirement du muscle concerné (prudence au début) ; éviter les insuffisances passives."],
["Musculaire", "Pas de testing de force en phase aiguë (il y a d'office une perte de force) : on cherche si la contraction est DOULOUREUSE en isométrique, puis concentrique, puis excentrique, dans les 3 pistes (interne, moyenne, externe) ; plus tard force au dynamomètre (isocinétique plus objectif), ratio IJ / quadriceps."],
["Fonctionnel", "Marche, escaliers, accroupissement ; puis selon la phase : unipodal, squat, fente, sauts, course, changements de direction ; qualité et compensations ; tests du sport en reprise."],
["Questionnaire validé", "Cité dans le CR du 05/11 (non précisé)."]
], ["Bilan", "Comment"])}
<p><b>« On teste en fonction de la clinique du patient »</b> (CR 2026) : on ne fait pas tout chez tout le monde.</p>
<p><b>Signes de gravité → orienter vers le médecin</b> : défect palpable important (rupture complète ?) ; hématome volumineux ou en expansion ; douleur disproportionnée, tension majeure, déficit neurologique (<b>syndrome des loges</b>) ; signes de <b>TVP</b> (mollet chaud, douloureux, œdème) ; douleur persistante ou qui augmente malgré la prise en charge ; suspicion de <b>myosite ossifiante</b> en phase tardive. Une contusion (type « 5 » des synthèses) peut augmenter la pression dans la loge : syndrome des loges aigu à ne pas manquer.</p>` },
      { id: "sp_pred", titre: "6. Pronostic : prédire le temps de repos", src: ["sp_lmusc", "sp_prepa", "sp_lmdm", "o0711"], html: `
<p><b>Temps de guérison plus long si</b> : lésion indirecte ; grand déficit d'amplitude active ; douleur à la marche 24-72 h après la lésion (s'il faut plus de 24 h pour marcher sans douleur : repos prévu de plus de 3 semaines) ; 1re consultation après plus d'1 semaine (rééducation active retardée) ; tendon proximal impliqué ; lésion plus proche de la tubérosité ischiatique ou de l'EIAI (plus proximale). L'écho et l'IRM ont un faible pouvoir prédictif.</p>
<p><b>Retour au sport après plus de 4 semaines si</b> : plus de 24 h pour marcher sans douleur ; douleur > 6/10 au moment de la lésion ; bruit sec entendu ; douleur pendant chaque AVJ depuis plus de 3 jours ; plus de 15° de limitation d'amplitude.</p>
<p class="small">EIAI : épine iliaque antéro-inférieure (insertion du droit fémoral). Une déchirure myo-aponévrotique (décollée de l'aponévrose) guérit moins vite qu'une déchirure musculaire (CR 27/02/2025).</p>` },
      { id: "sp_ttt", titre: "7. Traitement par phases et charge optimale", src: ["sp_0511", "sp_prepa", "sp_lmusc", "sp_tmch", "sp_lmd", "lise2"], html: `
${T([["Aiguë (J0-J5 environ)", "Protection, charge optimale, antalgie, mobilisation douce sans douleur ; PEACE &amp; LOVE (CR 2026) ; cours : J1-J3 = POLICE (courte immobilisation relative, mobilisation précoce, équilibre charge / décharge, glace, compression, élévation)"], ["Réparation (J5-J21)", "Mobilisation active, renforcement isométrique puis concentrique, travail proprioceptif"], ["Remodelage (après 3 semaines)", "Renforcement excentrique, étirements progressifs, reprise de la course"], ["Réathlétisation", "Pliométrie, course, sprint, amplitudes, gestes du sport"]], ["Phase (CR et préparation du 05/11/2026)", "Contenu"])}
<p><b>PEACE &amp; LOVE</b> (cours « thérapie manuelle de la cheville ») : <b>P</b>rotection (moins de charge sur la zone) ; <b>É</b>lévation ; <b>A</b>nti-inflammatoires à éviter (ils ralentissent la guérison ; le cours y associe la glace 2 à 5 fois dans les 36 h) ; <b>C</b>ompression (tape ou bandage) ; <b>É</b>ducation ; puis <b>L</b>oad (mise en charge progressive), <b>O</b>ptimisme, <b>V</b>ascularisation (cardio sans douleur), <b>E</b>xercices (souplesse, renforcement, déséquilibre).</p>
<p><b>Principes du CR du 05/11/2026</b> :</p>
${UL(["Commencer le renforcement <b>le plus tôt possible, mais adapté</b> : d'abord en <b>isométrique et en course interne</b> (moins de chances de réveiller la douleur, pas de contraction maximale), puis concentrique et excentrique léger ; regarder la réaction et adapter les séances suivantes.",
"<b>Charge optimale</b> : fil rouge = le ressenti du patient pendant et <b>24 h après</b> (patient-centré) ; ne pas aller trop loin (douleur, blessure), mais en faire assez : le tissu aime le stress mécanique, la contrainte améliore la récupération.",
"<b>Cicatrice fibreuse</b> : due à l'immobilisation et aux massages intempestifs → aller dans le mouvement, éviter de trop masser la zone.",
"<b>Physiothérapie</b> : antalgie et surtout circulation ; « nourrir le muscle » (vélo, marche, mobilisations) : dès qu'on active le cœur, la circulation arrive aussi dans la zone.",
"<b>Étirements</b> : possibles, mais privilégier le <b>renforcement excentrique</b> (aligne les fibres, gagne en souplesse tout en musclant).",
"<b>Décharge ou charge</b> : on peut passer de l'une à l'autre, pas de trame figée. <b>Excentrique à J21 ?</b> Non : on regarde la clinique, on teste et on fait en fonction.",
"<b>Augmenter la charge</b> : + poids, + vitesse, + volume, + mise en tension (degré d'étirement), + amplitude, + durée de maintien, − temps de récupération.",
"BFR : cité « durée de mise en tension » dans le CR, sans autre détail (à faire préciser)."])}
<p><b>Repères du cours « Lésions musculaires »</b> : J3-J5 : arrêter les AINS ; isométriques ; stabilité lombo-pelvienne ; physiothérapie ; étirements <b>CRAC</b> (viscoélasticité, moins de cicatrice fibreuse et de récidive) ; cardio. Si pas d'amélioration à J3-J5 : penser à un hématome intramusculaire ou une lésion plus étendue. Après J5 : isométriques avec charge, concentriques dès que l'isométrique est indolore, excentriques (à partir de J21 pour une déchirure modérée selon le cours), pliométrie, proprioception et coordination ; étirements progressifs ; cicatrice fibreuse : étirement, MTP, physiothérapie. Synthèse : mobilisation active et étirements à J3 si déchirure mineure, pas avant J7 si modérée ; isométrique 6 s / 2 s de repos.</p>
<p><b>Lise</b> : isométrique dans les 3 pistes (6 s de contraction, 12 s de repos) ; <b>CRAC</b> : 20 s d'étirement / 3-4 s de contraction de l'agoniste / 1 s de relâchement / 20 s / 3-4 s de l'antagoniste / 1 s / 20 s ; <b>Mitchell</b> : 5 s à 20-30 % de la force, 5 s de relâchement ; résorption de l'hématome : isométrique en décharge J3-J5, en charge (marche) vers J10 ; pont et gainage ; auto-étirements (pas au réveil) ; deadlift ; garder le cardio.</p>` },
      { id: "sp_sprint", titre: "8. Réathlétisation : course, sprint, changements de direction", src: ["sp_0511", "o1303", "sp_2210"], html: `
${UL(["<b>Sprint</b> (CR 05/11/2026) : bon échauffement ; un « déboulé » donne un temps de référence ; le patient court d'abord à 50 % (formulation du CR : « à 50 % de ce temps ») : accélération progressive puis décélération, sans atteindre la vitesse maximale au début ; repères visuels pour une distance et un temps ; semaine après semaine, on allonge la distance en gardant le même temps ; les temps de récupération entre les répétitions sont très importants.",
"<b>Course</b> : 30 min de course avant le sprint ? En général le patient en reste capable : il ne perd pas sa capacité de course.",
"<b>Selon le sport</b> : changements de direction, arrêts nets, courses curvilignes (rugby, football) ; parcours type badminton avec accélérations et freinages (CR 13/03/2025).",
"<b>Pliométrie</b> en fin de progression (plan du cas Feb : isométrique, puis concentrique, puis excentrique, puis retour au sport avec pliométrie).",
"<b>Protocole fractionné de course</b> « selon Blaise Dubois » cité le 13/03/2025 : si la douleur revient, rester à l'étape précédente (quitte à prendre un jour de repos)."])}` },
      { id: "sp_rts", titre: "9. Critères de retour au sport", src: ["sp_prepa", "sp_lmusc", "o0711", "o1303", "sp_0511"], html: `
${T([["Douleur", "Palpation non douloureuse ; plus de douleur dans les AVJ, la marche, les escaliers"], ["Amplitudes", "Symétriques (toutes récupérées, sinon compensation et autres déficits)"], ["Force", "Contraction concentrique : 5 à 20 % de différence au maximum (préparation, phase 4 : > 90 % du côté sain) ; dynamomètre, isocinétique de préférence"], ["Ratio", "Ischio-jambiers / quadriceps > 0,55"], ["Endurance", "Comparée au côté sain (maximum 20 % d'écart, CR 13/03/2025)"], ["Fonctionnel", "Pas de différence au triple saut unipodal (single-leg triple hop) ; hop tests ; sauts pieds joints, corde à sauter"], ["Psychologique", "Perception du sportif (douleur, appréhension)"], ["Performance", "Niveau de compétition identique à avant la blessure"]], ["Domaine", "Critère"])}
<p>L'IRM ne suffit pas (signal résiduel). Pour la déchirure du biceps fémoral, ne pas conseiller un retour trop précoce (rapport de stage).</p>` },
      { id: "sp_prev", titre: "10. Prévention et éducation", src: ["o0711", "sp_lmd", "sp_prepa", "sp_0511"], html: `
${UL(["<b>Renforcement excentrique</b>, en particulier des ischio-jambiers (prévention des récidives) ; programme « anti-lésions » ; deadlift, nordic (rapport de stage).",
"<b>Échauffement</b> (passif et actif) ; <b>récupération</b> adaptée à l'effort (sommeil, hydratation, alimentation) ; entraînement régulier et progressif (pas de hausse brutale).",
"<b>Retour progressif</b> : terrain seul → terrain en équipe → compétition.",
"Corriger les facteurs modifiables : force, déséquilibres, souplesse, gainage, contrôle neuromusculaire, fatigue.",
"<b>Corde à sauter</b> : prévention ou début de rééducation des gastrocnémiens et échauffement des sports pliométriques (CR 07/11/2024)."])}` }
    ];
    const proCas = { id: "sp_cas26", titre: "Cas des CR 2026 et 2024-25 : Feb, Augustin, Mme S.W, Camille", src: ["sp_2210", "sp_0511", "sp_l1502", "sp_rij", "o1303"], html: `
<p><b>Feb, 20 ans (CR sport 22/10/2026)</b> : athlétisme (sprint, longueur) ; tiraillement pendant une course avec chariot lesté, a continué 60 m puis s'est arrêtée ; douleur à la face interne distale des ischio-jambiers, pas de claquement, pas d'imagerie. Bilan : étirement des IJ (côté sain d'abord) nettement limité ; dynamomètre en isométrique à 45°, 90° et 120° : douleur 4/10 en course externe, rien en course moyenne, 5/10 et grosse faiblesse en course interne. <b>Plan</b> : isométrique en course moyenne, puis externe, puis interne ; idem en concentrique, puis en excentrique ; retour au sport avec pliométrie. Question du prof : est-ce vraiment musculaire, et si oui élongation ou déchirure ?</p>
<p><b>Augustin, 22 ans (CR sport 05/11/2026)</b> : élongation du long adducteur gauche (écho) il y a plus de 3 mois, en sprint au football ; 1 mois de repos sans exercices, douleur dès la reprise, re-1 mois d'arrêt sans renforcement ; douleur 4/10 aux accélérations, changements de rythme et de direction ; bilan musculaire bon, mais squat et squat unipodal : manque de mobilité de hanche et valgus des 2 genoux ; contrôle moteur de hanche et du bassin insuffisant. Plan en 3 temps (voir le cas).</p>
<p><b>Mme S.W, 50 ans (Lise + rapport de stage)</b> : grand écart en glissant sur le parquet, gros bruit, déchirure COMPLÈTE de la jonction myotendineuse haute des IJ gauches (type 4), traitement conservateur ; à 1 mois : fauchage, gap palpable, amyotrophie de 2 cm, excentrique impossible.</p>
<p><b>Camille (CR 13/03/2025)</b> : footballeuse, déchirure des IJ droits avec gap après 2 matchs de 90 min dans la semaine, 2 déchirures antérieures à gauche ; a repris le fractionné trop tôt.</p>` };
    DE.pro = [...proNew, ...DE.pro, proCas];
    ADDEXPL(DE, {
      d1: "CR OTR 07/11/2024 : le long adducteur lâche dans environ 9 cas sur 10.",
      d2: "Plus la hanche est fléchie pendant l'adduction isométrique, plus on sollicite le pectiné et le court adducteur ; au milieu le long adducteur ; vers l'extension le grand adducteur.",
      d3: "CR 07/11/2024 : AINS les 2 premiers jours si gros hématome ou gros œdème (éviter un syndrome des loges), puis arrêt pour mieux cicatriser.",
      d4: "Pendant la réparation, un massage profond expose à une calcification du muscle (myosite ossifiante) : on préfère faire bouger (marcher).",
      d5: "Avant 48 h, l'hématome masque la lésion à l'échographie (CR 2024 et synthèses).",
      d6: "Critères de reprise du cours : palpation indolore, amplitudes symétriques, différence de force limitée, ratio IJ / quadriceps > 0,55, triple saut symétrique ; l'IRM ne suffit pas.",
      d7: "Progression classique des cours : isométrique, puis concentrique, puis excentrique.",
      d8: "Méthode vue avec M. Papalia : contraction légère (20-30 %) de 5 s puis 5 s de relâchement.",
      d9: "Le ballottement douloureux signe la phase aiguë ; quand il devient indolore, la guérison est en cours (Lise).",
      d10: "En phase aiguë, il y a d'office une perte de force : on cherche si la contraction est douloureuse, dans les 3 modes et les 3 pistes."
    });
    DE.qcm.push(
      q("sp_d01", "sp_def", "Lésions musculaires les plus fréquentes :", ["Indirectes, par surcharge excentrique soudaine"], ["Directes, par contusion", "Par infection", "Par compression nerveuse"], "sp_lmusc", "Le cours : les lésions indirectes sont les plus fréquentes, les directes représentent moins de 15 %."),
      q("sp_d02", "sp_def", "Muscles les plus exposés aux lésions indirectes (plusieurs réponses) :", ["Ischio-jambiers", "Droit fémoral", "Gastrocnémien médial"], ["Soléaire monoarticulaire au repos"], "sp_lmusc", "Muscles polyarticulaires à fibres rapides (type II)."),
      q("sp_d03", "sp_def", "Où siègent le plus souvent les lésions indirectes ?", ["Près de la jonction myotendineuse"], ["Au milieu du ventre musculaire, toujours", "Dans l'os", "Dans la peau"], "sp_prepa", "Ou dans un tendon intramusculaire."),
      q("sp_d04", "sp_def", "Contusion : muscle contracté au moment du choc ?", ["L'énergie est mieux absorbée : lésion plus superficielle"], ["Lésion forcément plus profonde", "Aucune influence", "Rupture complète assurée"], "sp_lmusc", "Muscle relâché = lésion plus profonde."),
      q("sp_d05", "sp_def", "Facteurs de risque de déchirure (préparation 2026) (plusieurs réponses) :", ["Antécédent de déchirure", "Hausse trop rapide de la charge", "Fatigue et mauvaise récupération", "Retour au sport trop précoce"], ["Bonne hydratation"], "sp_prepa", "Aussi : âge, déficit de force, déséquilibre, manque de souplesse, déficit de gainage."),
      q("sp_d06", "sp_def", "Un antécédent de déchirure sur le muscle CONTROLATÉRAL :", ["Est aussi un facteur de récidive majeur"], ["N'a aucune importance", "Protège le côté opposé", "Contre-indique le sport"], "sp_prepa", "La préparation le cite explicitement."),
      q("sp_d07", "sp_def", "Ce qui aggrave le pronostic d'une lésion musculaire (plusieurs réponses) :", ["Lésion de la matrice extracellulaire importante", "Lésion proche de la jonction myotendineuse", "Implication du tendon"], ["Lésion directe superficielle"], "sp_lmusc", "Plus la MEC est touchée, plus la dysfonction est importante."),
      q("sp_d08", "sp_def", "Phase de RÉPARATION : rôle des cellules satellites", ["Régénérer les myofibrilles (avec un tissu cicatriciel moins élastique)"], ["Former l'hématome", "Calcifier le muscle", "Détruire les fibres saines"], "sp_lmusc", "Phase 2 : phagocytose, régénération, recapillarisation."),
      q("sp_d09", "sp_def", "Hématome visible à l'œil nu après une déchirure des IJ (Lise) :", ["Il est sûrement intermusculaire"], ["Il est forcément intramusculaire", "C'est une infection", "C'est sans importance"], "lise2", "Un hématome intramusculaire reste contenu par les fascias."),
      q("sp_d10", "sp_class", "Type 1A de Munich :", ["Trouble musculaire induit par la fatigue"], ["DOMS", "Déchirure partielle mineure", "Contusion"], "sp_lmusc", "1B = DOMS. La préparation des étudiants écrit à tort « 1A et 1B = DOMS »."),
      q("sp_d11", "sp_class", "DOMS (1B) : signe typique", ["Douleur à la contraction concentrique soulagée par l'étirement"], ["Défect palpable", "Claquement sec et chute", "Hématome intermusculaire"], "sp_lmusc", "Courbatures après un freinage excentrique ; imagerie négative ou œdème."),
      q("sp_d12", "sp_class", "Types 2A et 2B de Munich :", ["Lésions fonctionnelles neuromusculaires (rachis / lombo-pelvien ou défaut de contrôle)"], ["Déchirures partielles", "Avulsions", "Contusions"], "sp_lmusc", "« Contractures » à début brutal, comme une crampe."),
      q("sp_d13", "sp_class", "Type 3A : critère distinctif", ["Déchirure de diamètre inférieur à un faisceau, défaut difficilement palpable"], ["Défect largement palpable avec rétraction", "Avulsion osseuse", "Aucune douleur à l'étirement"], "sp_lmusc", "Repos indicatif 10-14 jours."),
      q("sp_d14", "sp_class", "Temps de repos indicatif d'une 3B (cours) :", ["6 semaines"], ["2 jours", "1 an", "12-16 semaines"], "sp_lmusc", "12-16 semaines = type 4."),
      q("sp_d15", "sp_class", "Type 4 de Munich :", ["Déchirure (sous-)totale ou avulsion tendineuse"], ["Contusion", "DOMS", "Fatigue musculaire"], "sp_lmusc", "Large défaut, rétraction, perte de fonction ; 12-16 semaines."),
      q("sp_d16", "sp_class", "Muscles souvent touchés par une contusion :", ["Vaste intermédiaire et droit fémoral"], ["Biceps brachial et deltoïde", "Muscles intrinsèques du pied", "Diaphragme"], "sp_lmusc", "Repos 2-3 semaines, très variable ; risque de myosite ossifiante (vaste intermédiaire)."),
      q("sp_d17", "sp_class", "Quand répéter l'examen clinique pour différencier 3A et 3B ?", ["Entre 48 et 72 h après la lésion"], ["Dans l'heure", "Après 3 mois", "Jamais"], "sp_lmd", "L'examen initial est peu évocateur ; la palpation du défect à 48-72 h aide."),
      q("sp_d18", "sp_class", "Risque d'une lésion FONCTIONNELLE si l'on continue l'activité :", ["Devenir une lésion structurelle"], ["Guérir plus vite", "Se transformer en tendinopathie à coup sûr", "Aucun risque"], "sp_lmd", "Tonus ↑ → dysfonction de coordination → dommage structurel."),
      q("sp_d19", "sp_imag", "Pourquoi l'échographie aide-t-elle peu le kiné selon le CR 2026 ?", ["Opérateur-dépendante, délai variable, souvent indisponible : elle estime surtout la longueur de fibres touchées"], ["Elle est dangereuse", "Elle est interdite chez le sportif", "Elle montre toujours une fracture"], "sp_0511", "Le bilan se base donc sur les signes cliniques."),
      q("sp_d20", "sp_imag", "L'IRM pour décider du retour au sport :", ["N'est pas valide : signal persistant chez 89 % après guérison clinique"], ["Est le critère principal", "Est obligatoire et suffisante", "Prédit parfaitement la récidive"], "sp_lmusc", "La décision est clinique et fonctionnelle."),
      q("sp_d21", "sp_imag", "Lésions visibles à l'échographie (synthèse) :", ["Seulement les lésions modérées, pas les fonctionnelles"], ["Toutes, même les DOMS", "Aucune", "Seulement les contusions"], "sp_lmdm", "Les paramètres échographiques ne prédisent pas le retour au sport."),
      q("sp_d22", "sp_anam", "Médicaments à rechercher à l'anamnèse d'une déchirure (plusieurs réponses) :", ["Anticoagulants", "Corticoïdes", "Fluoroquinolones"], ["Vitamine C"], "sp_prepa", "Traitements en cours listés dans la préparation."),
      q("sp_d23", "sp_anam", "Ordre conseillé par le prof pour les antécédents (27/02/2025) :", ["Médicaments, pathologies, antécédents traumatiques, chirurgies"], ["Chirurgies d'abord puis rien", "Hygiène de vie uniquement", "Sport puis médicaments"], "o2702", "Plus fluide et plus complet."),
      q("sp_d24", "sp_anam", "Pourquoi questionner l'hygiène de vie (sommeil, hydratation, addictions) ?", ["Pour comprendre une guérison qui stagne et éduquer le patient"], ["C'est hors sujet en OTR", "Pour remplir le temps", "Uniquement pour la gériatrie"], "o2702", "Point à améliorer relevé par le prof."),
      q("sp_d25", "sp_anam", "Sensation de « bulle qui éclate » dans le mollet à l'impulsion :", ["Évoque une déchirure du gastrocnémien (ici myo-aponévrotique)"], ["Une entorse de cheville", "Une TVP", "Une tendinopathie chronique"], "o2702", "Cas de M. J., 45 ans, badminton."),
      q("sp_d26", "sp_bilan", "En phase aiguë, le bilan musculaire d'une déchirure cherche :", ["Si la contraction est douloureuse (isométrique, concentrique, excentrique ; 3 pistes)"], ["La force maximale cotée sur 5", "La puissance en pliométrie", "Rien"], "lise2", "Pas de testing de force : la perte de force est d'office présente."),
      q("sp_d27", "sp_bilan", "Ecchymose qui migre :", ["Signe d'une lésion plus importante"], ["Signe de guérison complète", "Sans signification", "Signe de tendinopathie"], "sp_prepa", "À noter à l'inspection."),
      q("sp_d28", "sp_bilan", "Signes de gravité qui imposent l'avis du médecin (plusieurs réponses) :", ["Hématome volumineux ou en expansion", "Douleur disproportionnée avec tension majeure ou déficit neurologique", "Signes de TVP"], ["Courbature diffuse 24 h après un match"], "sp_prepa", "Aussi : grand défect, douleur qui augmente, myosite ossifiante suspectée."),
      q("sp_d29", "sp_bilan", "Douleur disproportionnée, loge tendue, déficit neurologique après un choc :", ["Penser à un syndrome des loges"], ["Simple courbature", "DOMS", "Tendinopathie"], "sp_prepa", "Urgence : voir la fiche « Syndrome des loges »."),
      q("sp_d30", "sp_bilan", "Cas Feb : avant les autres bilans, que fait-on du bandage ?", ["On le retire pour l'inspection et on ne le remet pas"], ["On le serre davantage", "On le garde pour tous les tests", "On le mouille"], "sp_2210", "Conseil du CR du 22/10/2026."),
      q("sp_d31", "sp_bilan", "Test de force le plus recommandé selon le CR du 05/11/2026 :", ["L'isocinétisme (plus objectivable que le dynamomètre)"], ["Le testing manuel 0-5", "La palpation", "Le test du glaçon"], "sp_0511", "Le dynamomètre reste bien."),
      q("sp_d32", "sp_bilan", "H test :", ["Sur le dos, flexions de hanche actives rapides jambe tendue, 10 allers-retours de chaque côté"], ["Sur le ventre, flexion maximale du genou", "Debout, toucher le sol", "Assis, extension du genou contre résistance"], "sp_0511", "Extensibilité dynamique avant le sprint."),
      q("sp_d33", "sp_bilan", "Bilan articulaire dans une déchirure (désaccord des profs) :", ["M. Papalia ne le ferait pas (recrée la douleur), Mme Debruxelles le trouve utile au suivi"], ["Tous les profs l'imposent en premier", "Il est interdit par la loi", "Il remplace le bilan musculaire"], "lise2", "Justifie ton choix devant le jury."),
      q("sp_d34", "sp_pred", "Retour au sport probable après plus de 4 semaines si (plusieurs réponses) :", ["Plus de 24 h pour marcher sans douleur", "Douleur > 6/10 au moment de la lésion", "Bruit sec entendu", "Plus de 15° de limitation"], ["Douleur 2/10 disparue le lendemain"], "sp_lmusc", "Et douleur à chaque AVJ depuis plus de 3 jours."),
      q("sp_d35", "sp_pred", "Consultation plus d'1 semaine après la blessure :", ["Allonge la récupération (rééducation active retardée)"], ["N'a aucune influence", "Accélère la guérison", "Contre-indique la kiné"], "sp_lmusc", "Facteur du pronostic dans le cours."),
      q("sp_d36", "sp_pred", "Déchirure myo-aponévrotique contre déchirure musculaire :", ["La myo-aponévrotique guérit moins vite"], ["Elle guérit plus vite", "Même délai exact", "Elle ne guérit jamais"], "o2702", "Muscle décollé de l'aponévrose."),
      q("sp_d37", "sp_ttt", "Phases du CR du 05/11/2026 :", ["Aiguë J0-J5, réparation J5-J21, remodelage après J21, réathlétisation"], ["Aiguë 6 semaines puis reprise", "Repos 3 mois puis match", "Réathlétisation dès J1"], "sp_0511", "Avec PEACE & LOVE en phase aiguë."),
      q("sp_d38", "sp_ttt", "Par quoi commencer le renforcement selon le CR 2026 ?", ["Isométrique en course interne (moins de douleur, pas de contraction maximale)"], ["Excentrique maximal", "Pliométrie", "Sprint"], "sp_0511", "Puis concentrique et excentrique léger selon la réaction."),
      q("sp_d39", "sp_ttt", "« Optimal loading » : le fil rouge est…", ["Le ressenti du patient pendant la séance et 24 h après"], ["Le calendrier théorique uniquement", "L'IRM de contrôle", "La couleur de l'hématome"], "sp_0511", "Ni trop, ni trop peu : le tissu aime le stress mécanique."),
      q("sp_d40", "sp_ttt", "Excentrique obligatoirement à J21 ?", ["Non : on regarde la clinique, on teste et on adapte"], ["Oui, jamais avant ni après", "Oui, dès J1", "Jamais d'excentrique"], "sp_0511", "Le cours donne J21 pour une 3B, le CR 2026 privilégie la clinique."),
      q("sp_d41", "sp_ttt", "Cause des cicatrices fibreuses selon le CR 2026 :", ["Immobilisation et massages intempestifs"], ["Mouvement trop précoce", "Renforcement excentrique", "Marche"], "sp_0511", "D'où : aller dans le mouvement, peu masser la zone."),
      q("sp_d42", "sp_ttt", "Physiothérapie dans la déchirure : priorité du CR 2026", ["La circulation (« nourrir le muscle ») plus que l'antalgie"], ["Uniquement l'antalgie", "Le réchauffement de la peau", "Rien"], "sp_0511", "Vélo, marche, mobilisations : dès qu'on active le cœur, la zone est irriguée."),
      q("sp_d43", "sp_ttt", "Étirer ou renforcer en excentrique ?", ["Étirer est possible, mais l'excentrique est privilégié (aligne les fibres, gagne en souplesse)"], ["Seulement étirer", "Ni l'un ni l'autre", "Seulement masser"], "sp_0511", "Message du CR du 05/11/2026."),
      q("sp_d44", "sp_ttt", "Leviers pour augmenter la charge (plusieurs réponses) :", ["Charge, vitesse, volume", "Mise en tension et amplitude", "Durée de maintien, moins de récupération"], ["Augmenter le temps de repos entre les séries"], "sp_0511", "Diminuer la récupération rend l'exercice plus dur."),
      q("sp_d45", "sp_ttt", "PEACE & LOVE : le A de PEACE", ["Éviter les anti-inflammatoires (ils ralentissent la guérison)"], ["Antalgiques à forte dose", "Arrêt complet de la marche", "Application de chaleur"], "sp_tmch", "Cours de thérapie manuelle de la cheville."),
      q("sp_d46", "sp_ttt", "PEACE & LOVE : le L de LOVE", ["Load : mise en charge progressive"], ["Lymphatic drainage", "Lever la jambe", "Long repos"], "sp_tmch", "Puis Optimisme, Vascularisation, Exercices."),
      q("sp_d47", "sp_ttt", "Cours « Lésions musculaires » : à J3-J5…", ["On arrête les AINS et on commence l'activation isométrique et le CRAC"], ["On commence la pliométrie", "On immobilise 3 semaines", "On fait un massage profond"], "sp_lmusc", "Plus stabilité lombo-pelvienne, physiothérapie, cardio."),
      q("sp_d48", "sp_ttt", "Symptômes qui ne s'améliorent pas à J3-J5 :", ["Reconsidérer un hématome intramusculaire ou une lésion plus étendue"], ["C'est normal, continuer pareil", "Augmenter la charge", "Commencer le sprint"], "sp_lmusc", "Remarque du cours."),
      q("sp_d49", "sp_ttt", "Mobilisation active et étirements selon la gravité (synthèse) :", ["Dès J3 pour une déchirure mineure, pas avant J7 pour une modérée"], ["J21 dans tous les cas", "Jamais avant 6 semaines", "Dès J1 pour toutes"], "sp_lmd", "3A : J3 ; 3B : J7."),
      q("sp_d50", "sp_ttt", "CRAC (Lise) :", ["20 s d'étirement, 3-4 s de contraction de l'agoniste, 1 s de relâchement, 20 s, puis l'antagoniste, 1 s, 20 s"], ["5 s à 20-30 % puis 5 s de relâchement", "Étirement maximal 2 min", "Contraction maximale 30 s"], "lise2", "La 2e proposition décrit la méthode de Mitchell."),
      q("sp_d51", "sp_sprint", "Reprise du sprint (CR 2026) :", ["Temps de référence, d'abord à 50 %, accélération puis décélération, distance allongée semaine après semaine à temps constant"], ["Sprint maximal dès la 1re séance", "Pas d'échauffement", "Temps de récupération réduit au minimum"], "sp_0511", "Les temps de récupération entre les répétitions sont très importants."),
      q("sp_d52", "sp_sprint", "Faut-il refaire 30 min de course avant de reprendre le sprint ?", ["En général le patient en reste capable : il ne perd pas sa capacité de course"], ["Oui, toujours 3 mois de course avant", "Le sprint est interdit à vie", "Seulement en natation"], "sp_0511", "Remarque du CR."),
      q("sp_d53", "sp_sprint", "Éléments spécifiques au football ou au rugby à réintroduire (plusieurs réponses) :", ["Changements de direction", "Arrêts nets", "Courses curvilignes"], ["Natation en apnée"], "sp_0511", "Selon le sport."),
      q("sp_d54", "sp_rts", "Ratio IJ / quadriceps visé au retour au sport :", ["> 0,55"], ["< 0,2", "Exactement 1", "> 2"], "sp_lmusc", "Critère du cours et de la préparation."),
      q("sp_d55", "sp_rts", "Différence de force concentrique acceptée au retour (cours) :", ["5 à 20 % au maximum"], ["50 %", "Aucune exigence", "Plus de 40 %"], "sp_lmusc", "La préparation exige même > 90 % du côté sain."),
      q("sp_d56", "sp_rts", "Test fonctionnel cité dans tous les supports pour le retour :", ["Le triple saut unipodal (single-leg triple hop) sans différence"], ["Le test de Romberg", "Le test de Lachman", "Le test du glaçon"], "sp_prepa", "Avec palpation, amplitudes, force, ratio, appréhension, niveau."),
      q("sp_d57", "sp_rts", "Critères de retour au badminton (CR 13/03/2025) (plusieurs réponses) :", ["Plus de douleur aux AVJ, à la marche et aux escaliers", "Force et endurance à moins de 20 % d'écart", "Toutes les amplitudes récupérées"], ["IRM strictement normale"], "o1303", "Plus hop tests, sauts, parcours type badminton."),
      q("sp_d58", "sp_prev", "Prévention des récidives de déchirure des IJ :", ["Renforcement excentrique"], ["Repos complet", "Massage profond quotidien", "Étirements balistiques seuls"], "o0711", "CR 07/11/2024."),
      q("sp_d59", "sp_prev", "Ordre du retour progressif au sport collectif :", ["Terrain seul → terrain en équipe → compétition"], ["Compétition → équipe → seul", "Directement le match", "Uniquement en salle"], "sp_lmd", "Synthèse « Lésions musculaires »."),
      q("sp_d60", "sp_cas26", "Cas Feb : douleur 4/10 à 45°, rien à 90°, 5/10 à 120° au dynamomètre. Par où commencer ?", ["Isométrique en course moyenne, puis externe, puis interne"], ["Excentrique en course interne", "Pliométrie", "Étirements maximaux"], "sp_2210", "On commence là où c'est indolore."),
      q("sp_d61", "sp_cas26", "Cas Augustin : douleur aux accélérations 3 mois après une élongation du long adducteur, bilan musculaire bon. Problème principal ?", ["Mobilité et contrôle moteur de hanche, valgus des genoux, reconditionnement insuffisant"], ["Rupture complète méconnue", "Fracture de fatigue", "Aucun : il peut rejouer en match"], "sp_0511", "Repos sans renforcement, puis reprise trop rapide."),
      q("sp_d62", "sp_cas26", "Mme S.W (déchirure complète des IJ, 1 mois) marche en fauchant. Exercice proposé par Lise :", ["Pied sur un ballon, fléchir et tendre le genou, et la rassurer (le muscle se raccourcit)"], ["Sprint en côte", "Étirement maximal des IJ", "Squat lourd"], "sp_l1502", "Lui montrer qu'elle peut plier le genou."),
      q("sp_d63", "sp_cas26", "Cas Camille : comment « réveiller » la douleur des IJ pour l'objectiver ?", ["Exercice répétitif : nordic, RDL, pont avec pad glissant, pont unipodal au métronome"], ["Palpation légère au repos", "Test de Lachman", "Rester assise 10 min"], "o1303", "CR du 13/03/2025.")
    );
    DE.patients.push(
      { id: "sp_p_feb", nom: "Feb, 20 ans · douleur interne distale des ischio-jambiers (athlétisme, CR sport 22/10/2026)", origine: "cours", src: "sp_2210", desc: "Sprint et longueur ; tiraillement pendant une course avec chariot ; douleur 6/10 puis 2-3/10 ; ne peut pas tendre la jambe à la marche au début.", attrs: { douleurs: [{ zone: "genouD", type: "mecanique", eva: 3 }, { zone: "cuisseD", type: "mecanique" }] } },
      { id: "sp_p_aug", nom: "Augustin, 22 ans · élongation du long adducteur gauche à 3 mois (CR sport 05/11/2026)", origine: "cours", src: "sp_0511", desc: "Défenseur central P4 ; douleur 4/10 aux accélérations et changements de direction ; valgus des 2 genoux au squat unipodal.", attrs: { douleurs: [{ zone: "hancheG", type: "mecanique", eva: 4 }] } },
      { id: "sp_p_sw", nom: "Mme S.W, 50 ans · déchirure complète des IJ gauches à 1 mois (Lise + rapport de stage)", origine: "cours", src: "sp_rij", desc: "Grand écart en glissant ; type 4, conservateur ; fauchage, gap palpable, amyotrophie 2 cm ; stress (divorce).", attrs: { douleurs: [{ zone: "cuisseG", type: "mecanique", eva: 6 }], anxiete: true } },
      { id: "sp_p_cam", nom: "Camille · déchirure des IJ droits avec gap à 3 semaines (footballeuse, CR 13/03/2025)", origine: "cours", src: "o1303", desc: "2 matchs de 90 min la même semaine ; 2 déchirures antérieures à gauche ; reprise du fractionné trop tôt.", attrs: { douleurs: [{ zone: "cuisseD", type: "mecanique" }, { zone: "cuisseG", type: "mecanique" }] } },
      { id: "sp_p_sprj2", nom: "Sprinteur de 24 ans · déchirure des IJ à J2 (cas d'entraînement)", origine: "invente", src: "sp_lmusc", desc: "« Coup de poignard » en sprint, chute, bruit sec, douleur 8/10, ne marche pas sans douleur depuis 2 jours.", attrs: { aide: "beq", douleurs: [{ zone: "cuisseD", type: "mecanique", eva: 8 }] } },
      { id: "sp_p_rug", nom: "Rugbyman de 26 ans · contusion de la cuisse (cas d'entraînement)", origine: "invente", src: "sp_lmusc", desc: "Coup de genou sur la face antérieure de la cuisse ; hématome, amplitude de flexion du genou diminuée.", attrs: { oedeme: ["cuisseG"], douleurs: [{ zone: "cuisseG", type: "mecanique", eva: 6 }] } }
    );
    DE.cas.push(
      CAS({ id: "sp_c_feb", origine: "cours", src: ["sp_2210"], patient: "sp_p_feb", titre: "Feb, 20 ans : douleur des ischio-jambiers distaux en athlétisme (CR sport 22/10/2026)",
        fiche: "Feb, 20 ans, athlétisme depuis 8 ans (sprint et longueur). Lundi, pendant une course avec chariot lesté, sensation de tiraillement ; elle a continué les 60 derniers mètres puis a dû s'arrêter. Question du prof : est-ce vraiment musculaire, et si oui, élongation ou déchirure ?",
        anam: [
          ["Que s'est-il passé, à quel moment du geste ?", "Tiraillement pendant une course avec chariot lesté, au développement de la foulée ; a continué 60 m puis arrêt.", 1],
          ["Où avez-vous mal ?", "Face interne distale des ischio-jambiers.", 1],
          ["Avez-vous entendu un claquement ?", "Non.", 1],
          ["Douleur au moment de la blessure et aujourd'hui ?", "6/10 au moment de la sensation, 2-3/10 aujourd'hui.", 1],
          ["Avez-vous pu marcher ?", "Oui juste après, mais très difficilement : impossible de tendre la jambe car ça tirait trop.", 1],
          ["Imagerie, médecin ?", "Ni imagerie ni rendez-vous médical.", 1],
          ["Antécédents ?", "Syndrome fémoro-patellaire, tendinopathie patellaire, inflammation de la graisse de Hoffa à gauche, hyperlaxité des chevilles.", 1],
          ["Entraînement ?", "4 entraînements de 2 h par semaine (3 d'athlétisme : préparation de saison avec cardio et charges ; 1 de musculation).", 1],
          ["Chaussures, semelles ?", "Pas de changement depuis 1 an ; semelles orthopédiques.", 2],
          ["Hygiène de vie ?", "Au moins 1,5 L d'eau par jour, alimentation équilibrée, 7 h 30 de sommeil réparateur.", 2],
          ["Quelle est la couleur de votre voiture ?", "Hors sujet (mais elle a du mal à débrayer : c'est au bilan fonctionnel !).", 3]
        ],
        bil: [
          ["Constat et cutané-trophique (bandage retiré)", "Petite douleur à la palpation en interne (demi-membraneux).", true],
          ["Palpation", "Pas de douleur marquée à la palpation.", true],
          ["Extensibilité des IJ (côté sain d'abord)", "Différence significative jambe tendue ; hanche fléchie au maximum puis mise en tension avec rotations : douleur à la face interne de la cuisse (insertions distales).", true],
          ["Extensibilité quadriceps (talon-fesse), psoas, triceps", "Quadriceps symétrique (2 doigts) ; psoas un peu hypo-extensibles des 2 côtés ; triceps RAS.", true, ["sp_ely", "thomas"]],
          ["Dynamomètre : IJ en isométrique à 45°, 90°, 120°", "Côté sain RAS ; 45° (course externe) : 4/10 et faiblesse moyenne ; 90° : rien ; 120° (course interne) : 5/10 et grosse faiblesse ; quadriceps, psoas, gastrocnémiens, soléaire RAS.", true, ["sp_dyna"]],
          ["Marche", "RAS sauf une petite douleur quand elle tend la jambe.", true],
          ["Fonctionnel", "Difficulté à monter les escaliers et à débrayer en voiture.", true],
          ["Testing manuel de force maximale 0-5", "Moins précis que le dynamomètre et peu utile en phase aiguë.", false, ["tu"]],
          ["IRM immédiate demandée par le kiné", "Pas du ressort du kiné ; la clinique guide.", false]
        ],
        choix: [
          ["Plan de traitement", "Coche les étapes du plan du cours.", [
            ["Commencer en isométrique en course moyenne (indolore), puis externe, puis interne", true, "Plan du CR."],
            ["Puis la même progression en concentrique, puis en excentrique", true, "Plan du CR."],
            ["Retour au sport avec de la pliométrie", true, "Dernière étape du plan."],
            ["Commencer par l'excentrique en course interne, la plus douloureuse", false, "On commence là où c'est indolore."],
            ["Étirements maximaux d'emblée pour gagner l'amplitude", false, "Prudence en phase aiguë ; on renforce d'abord."]
          ], "sp_2210"]
        ],
        corr: `<p><b>Raisonnement</b> : mécanisme indirect (sprint avec charge), douleur localisée interne distale, extensibilité limitée et contraction douloureuse à 45° et 120° mais pas à 90° : lésion musculaire probable des IJ médiaux distaux ; la gravité (élongation ou déchirure) se discute avec l'absence de claquement, une douleur passée de 6 à 2-3/10 et une marche possible (pas de gros signe de gravité). <b>Plan</b> : isométrique en course moyenne → externe → interne ; puis concentrique ; puis excentrique ; puis pliométrie et retour au sport sur critères.</p>` }),
      CAS({ id: "sp_c_aug", origine: "cours", src: ["sp_0511"], patient: "sp_p_aug", titre: "Augustin, 22 ans : élongation du long adducteur gauche à 3 mois (CR sport 05/11/2026)",
        fiche: "Augustin, 22 ans, étudiant en kiné, défenseur central en P4. Élongation du long adducteur gauche (écho) il y a un peu plus de 3 mois lors d'un sprint à l'entraînement.",
        anam: [
          ["Comment est-ce arrivé ?", "Accélération / sprint à l'entraînement ; douleur près de l'insertion proximale du long adducteur gauche ; n'a pas pu marcher pendant environ 15 min.", 1],
          ["Qu'avez-vous fait ensuite ?", "1 mois de repos sans effort ; douleur dès le 2e entraînement de reprise ; a joué le match quand même ; puis 1 nouveau mois d'arrêt, sans renforcement ni exercices.", 1],
          ["Quand avez-vous mal maintenant ?", "Aux accélérations, aux changements de rythme et de direction ; 9 km à allure modérée il y a 3 semaines sans douleur.", 1],
          ["Antécédents ?", "Déchirure des IJ controlatéraux il y a 2-3 ans ; aucun médicament.", 1],
          ["Contexte sportif ?", "3 entraînements + 1 match par semaine, souvent sur synthétique ; pied fort droit ; préparation physique estivale insuffisante.", 1],
          ["Activités pendant l'arrêt ?", "Randonnées en montagne, job étudiant avec port de charges.", 2],
          ["Sommeil, hydratation ?", "Sommeil RAS ; hydratation peut-être insuffisante.", 2],
          ["Objectif ?", "Reprendre le football.", 1]
        ],
        bil: [
          ["Constat d'attitude", "Épaule gauche plus haute ; pas de boiterie ni de position antalgique.", true],
          ["Douleur", "4/10 au mouvement douloureux, aiguë et ponctuelle à l'insertion proximale ; disparaît dès l'arrêt ; pas de douleur à l'étirement.", true],
          ["Inspection, palpation", "Inspection RAS ; légère sensibilité à l'insertion du long adducteur près du pubis.", true],
          ["Articulaire (hanche)", "Globalement bon ; légère diminution des rotations.", true],
          ["Musculaire", "Testing globalement bon, pas de déficit notable, adducteur non douloureux à l'étirement.", true, ["sp_dyna"]],
          ["Fonctionnel : squat et squat unipodal", "Manque de mobilité de hanche ; valgus des 2 genoux au squat unipodal.", true, ["stepdown"]],
          ["Rotation de hanche debout, bascule du bassin 90-90", "Manque de contrôle moteur en rotation latérale et médiale ; manque de coordination à la bascule du bassin.", true],
          ["Échographie de contrôle immédiate", "Pas nécessaire pour décider : la clinique guide.", false]
        ],
        choix: [
          ["Objectifs et plan du cours", "Coche les propositions justes.", [
            ["CT : mobilité des hanches en rotation et en anté-rétroversion", true, "Plan court terme."],
            ["CT : renforcement progressif des adducteurs et des abducteurs (isométrique, concentrique, excentrique) et contrôle moteur de hanche", true, "Plan court terme."],
            ["MT : fessiers et stabilisateurs du bassin, travail fonctionnel, reconditionnement, reprise de la course avec intensité", true, "Plan moyen terme."],
            ["LT : accélérations et décélérations, sprint, exercices spécifiques avec ballon, matchs si critères acquis", true, "Plan long terme."],
            ["Reprendre les matchs tout de suite puisque la course de 9 km était indolore", false, "Les gestes douloureux (accélérations, changements de direction) ne sont pas encore tolérés."],
            ["Repos complet 1 mois de plus", false, "Le repos sans renforcement a déjà échoué deux fois."]
          ], "sp_0511"]
        ],
        corr: `<p><b>Message du cas</b> : un repos sans renforcement ne prépare pas au retour ; la douleur revient aux gestes à haute contrainte (accélérations, changements de direction). Le bilan musculaire analytique est bon, mais le <b>fonctionnel</b> montre le problème : mobilité et contrôle moteur de hanche, valgus dynamique, coordination du bassin. Plan en 3 temps (CT : mobilité, renfo adducteurs / abducteurs, contrôle ; MT : fessiers, fonctionnel, reconditionnement, course ; LT : accélérations, sprint, ballon, matchs sur critères).</p><p class="small">Lien : l'adducteur long est aussi l'entité musculaire de la pubalgie (voir la fiche « Pubalgie »).</p>` }),
      CAS({ id: "sp_c_sw", origine: "cours", src: ["sp_l1502", "sp_rij"], patient: "sp_p_sw", titre: "Mme S.W, 50 ans : déchirure complète des ischio-jambiers à 1 mois (notes de Lise + rapport de stage)",
        fiche: "Femme de 50 ans, assistante maternelle ; le 07/09/2023, glissade sur le parquet en grand écart, gros bruit, impossible de se relever. Écho : déchirure complète de la jonction myotendineuse des IJ gauches ; IRM : jonction haute du semi-membraneux et du tendon conjoint, juste sous l'ischion. Traitement conservateur (avis du chirurgien). Bilan à 1 mois.",
        anam: [
          ["Comment est-ce arrivé, première fois ?", "Glissade en grand écart, jambe gauche devant ; gros bruit ; impossible de marcher pendant une demi-journée ; première fois.", 1],
          ["Examens ?", "Écho (5 jours après) : déchirure complète ; IRM à 1 mois : semi-membraneux et tendon conjoint, jonction haute.", 1],
          ["Médicaments ?", "Pas d'AINS ; antalgique 4 fois par jour pendant 1 mois, puis 2 fois.", 1],
          ["Premiers soins et kiné ?", "Les deux sources divergent : « aucun » et kiné débutée seulement à 1 mois (Lise) ; glaçage et strap, kiné 3 fois par semaine depuis 1 mois (rapport).", 2],
          ["Profession, arrêt de travail ?", "Assistante maternelle ; en arrêt, reprise prévue le 30/10 (porter les enfants, se relever du sol).", 1],
          ["Sport ?", "Cours de cardio en salle 2-3 fois par semaine depuis 3-4 mois.", 2],
          ["Gêne dans les AVJ, habitation ?", "Conduite et port de courses difficiles ; maison à étages (14 marches).", 1],
          ["Moral ?", "Très déprimée, divorce en cours ; désespérée de ne pas voir d'amélioration.", 1],
          ["Objectifs ?", "Retourner au travail, marcher sans boiter, éviter une récidive.", 1]
        ],
        bil: [
          ["Constat d'attitude", "Fauchage à gauche très marqué ; souriante ; pas d'aide technique.", true],
          ["Douleur", "Sous l'ischion ; repos 1/10, en charge et en position d'étirement 8/10 ; soulagée allongée, hanche ou genou fléchis ; pas la nuit ; en nette diminution.", true],
          ["Cutané-trophique", "Hématome du haut de la cuisse au mollet apparu à 1 semaine, résorbé ; périmétrie : 2 cm de moins à gauche (amyotrophie).", true],
          ["Palpation", "Gap palpable et douloureux.", true],
          ["Musculaire : contractions dans les 3 modes et 3 pistes", "Isométrique possible (difficile dès la piste moyenne), concentrique difficile (elle « triche »), excentrique impossible (ne freine pas la descente de la jambe).", true],
          ["Extensibilité des IJ", "70° à gauche, 87° à droite (rapport) ; peu pertinente selon Lise (forcément limitée par la douleur).", true],
          ["Équilibre et marche", "Bipodal maîtrisé ; unipodal difficile genou tendu, impossible ou bref genou fléchi ; marche sans déroulé du pas, fauchage ; escaliers une marche à la fois.", true],
          ["Triple saut unipodal", "Impossible à ce stade : inutile maintenant.", false, ["hop"]]
        ],
        choix: [
          ["Objectifs et traitement (Lise et rapport)", "Coche les propositions justes.", [
            ["Favoriser la cicatrisation : isométrique en piste moyenne (où elle est en difficulté), pas d'excentrique tout de suite", true, "On commence où elle peut ; l'excentrique viendra plus tard."],
            ["CRAC et méthode de Mitchell pour la viscoélasticité", true, "Proposés dans les deux sources."],
            ["Stabilité : pont fessier, gainage, sous le seuil de la douleur", true, "Objectif de stabilité."],
            ["Marche : réduire le fauchage (pied sur ballon, fléchir et tendre ; la rassurer)", true, "Exercice de Lise."],
            ["Plus tard : excentrique, pont glissant, deadlift, nordic, kettlebell", true, "Rapport : renforcement à plus long terme."],
            ["Éducation et programme d'auto-étirements", true, "Objectif d'éducation."],
            ["Sprint et pliométrie pour reprendre le travail plus vite", false, "Type 4 à 1 mois : beaucoup trop tôt."]
          ], "sp_rij"]
        ],
        corr: `<p>Déchirure complète (type 4, 12-16 semaines) chez une femme de 50 ans non sportive de haut niveau : priorité à la marche, aux AVJ et au travail (porter les enfants), au moral (divorce : drapeau jaune), puis au renforcement progressif. Les deux documents donnent les mêmes exercices (isométrique 3 pistes, CRAC, Mitchell, pont, gainage) ; ils divergent sur les premiers soins, le début de la kiné et le temps de repos des isométriques (voir Remarques MSP).</p>` }),
      CAS({ id: "sp_c_cam", origine: "cours", src: ["o1303"], patient: "sp_p_cam", titre: "Camille : déchirure des ischio-jambiers droits avec gap à 3 semaines (CR OTR 13/03/2025)",
        fiche: "Footballeuse, milieu défensive ; déchirure des IJ droits il y a 3 semaines, avec gap, après les examens et 2 matchs de 90 min dans la semaine ; 2 déchirures des IJ à gauche auparavant ; a repris la course avec du fractionné il y a 1 semaine (douleur à gauche à la dernière sortie).",
        choix: [
          ["Facteurs et bilan", "Coche les propositions justes.", [
            ["Facteurs cités : extensibilité, football et sprint, sexe féminin, intensité", true, "Prévalence discutée dans le CR."],
            ["Antécédents de déchirures controlatérales : facteur de récidive", true, "Même muscle ou controlatéral."],
            ["Réveiller la douleur par un exercice répétitif (nordic, RDL, pont avec pad glissant, pont unipodal au métronome)", true, "Pont unipodal : 35 répétitions à gauche, 37 à droite."],
            ["Regarder le bassin (hypomobilité, anté- et rétroversion à 4 pattes) et le moyen fessier", true, "Lien possible avec les IJ."],
            ["Reprendre le fractionné à 3 semaines était idéal", false, "Douleur à la dernière sortie : trop tôt sans critères."]
          ], "o1303"],
          ["Traitement", "Coche les propositions du CR.", [
            ["Travailler la délordose : « prière », anté- et rétroversion sur ballon, « boule », flexion de hanche assis", true, "Méplat thoracique bas et hypomobilité du bassin."],
            ["Renforcer « à fond » les IJ à droite ET à gauche", true, "Les deux côtés ont des antécédents."],
            ["Arrêt définitif du football", false, "Non : retour sur critères."]
          ], "o1303"]
        ],
        corr: `<p>Déchirure récidivante dans un contexte de surcharge (examens + 2 matchs de 90 min) et de reprise trop rapide. Le bilan cherche à <b>objectiver</b> (pont unipodal au métronome, extensibilité IJ et psoas, mobilité du bassin) ; le traitement associe le contrôle lombo-pelvien et un renforcement bilatéral des IJ avant un retour sur critères.</p>` }),
      CAS({ id: "sp_c_sprj2", origine: "invente", src: ["sp_lmusc", "sp_prepa", "sp_0511"], patient: "sp_p_sprj2", titre: "Sprinteur à J2 d'une déchirure des ischio-jambiers : gravité et pronostic (cas d'entraînement)",
        fiche: "Cas construit avec le cours et la préparation : sprinteur de 24 ans, « coup de poignard » à l'arrière de la cuisse droite en fin de 100 m, bruit sec, chute ; douleur 8/10 ; vu à J2, il ne marche pas encore sans douleur ; aucune imagerie.",
        anam: [
          ["Circonstances et sensation ?", "Fin de 100 m (fatigue), coup de poignard, bruit sec, chute, impossible de continuer.", 1],
          ["Douleur au moment de la lésion ?", "8/10.", 1],
          ["Peut-il marcher sans douleur ? Depuis quand ?", "Pas encore à J2 (plus de 24 h).", 1],
          ["Antécédents de déchirure ?", "Une déchirure du même muscle il y a 2 ans.", 1],
          ["Médicaments (anticoagulants, corticoïdes, fluoroquinolones) ?", "Aucun.", 1],
          ["Premiers soins ?", "Glace, bandage compressif.", 2]
        ],
        bil: [
          ["Inspection", "Ecchymose qui descend vers le creux poplité (migration).", true],
          ["Palpation", "Gap palpable, très douloureux.", true],
          ["Amplitudes sans provoquer la douleur", "Extension du genou hanche fléchie limitée d'environ 20°.", true],
          ["Contraction douloureuse ? (isométrique, 3 pistes)", "Douloureuse dès la piste moyenne.", true],
          ["Triple saut unipodal", "À ne pas faire en phase aiguë.", false, ["hop"]],
          ["Étirement maximal pour mesurer l'extensibilité", "Prudence ++ dans les premiers jours.", false]
        ],
        choix: [
          ["Pronostic et conduite", "Coche les propositions justes.", [
            ["Retour au sport probablement après plus de 4 semaines", true, "Plus de 24 h pour marcher sans douleur, douleur > 6/10, bruit sec, limitation > 15°."],
            ["Gap palpable + chute + bruit sec : lésion structurelle importante (3B ou plus), avis médical pour préciser", true, "Défect palpable important = signe de gravité."],
            ["Phase aiguë : protection, charge optimale, antalgie, mobilisation douce sans douleur (PEACE & LOVE)", true, "J0-J5."],
            ["Isométrique en course interne quand c'est indolore, progression selon la réponse à 24 h", true, "CR 2026."],
            ["Massage profond quotidien de l'hématome", false, "Risque de myosite ossifiante."],
            ["Antécédent sur le même muscle = facteur de récidive : prévention excentrique ensuite", true, "Facteur de risque majeur."]
          ], "sp_lmusc"]
        ],
        corr: `<p>Tous les critères de mauvais pronostic sont présents (plus de 24 h pour marcher sans douleur, douleur > 6/10, bruit sec, limitation > 15°) : retour > 4 semaines. Gap palpable et chute : lésion structurelle importante → avis médical (imagerie si besoin). Phase aiguë selon PEACE & LOVE, puis isométrique → concentrique → excentrique selon la clinique, réathlétisation (sprint progressif) et critères de retour.</p>` }),
      CAS({ id: "sp_c_rug", origine: "invente", src: ["sp_lmusc", "sp_lmdm", "sp_prepa"], patient: "sp_p_rug", titre: "Contusion de la cuisse chez un rugbyman (cas d'entraînement)",
        fiche: "Cas construit avec le cours : rugbyman de 26 ans, coup de genou sur la face antérieure de la cuisse gauche hier ; il a fini le match ; ce matin, cuisse gonflée, flexion du genou limitée.",
        choix: [
          ["Raisonnement", "Coche les propositions justes.", [
            ["Lésion directe (contusion) : en général moins grave qu'une lésion indirecte", true, "Pas de perte de continuité des fibres dans la plupart des cas ; repos 2-3 semaines (variable)."],
            ["Le vaste intermédiaire et le droit fémoral sont souvent touchés", true, "Cours « Lésions musculaires »."],
            ["Surveiller un syndrome des loges aigu (douleur disproportionnée, loge tendue)", true, "La contusion peut augmenter la pression dans la loge."],
            ["Éviter le massage profond (risque de myosite ossifiante, surtout pour le vaste intermédiaire)", true, "Synthèse « Lésions musculaires MSP »."],
            ["Bandage compressif et respect du temps de repos", true, "Synthèse."],
            ["Étirements forcés du quadriceps dès aujourd'hui pour récupérer la flexion", false, "Prudence ; progression selon la douleur."]
          ], "sp_lmusc"]
        ],
        corr: `<p>Contusion (lésion directe) : douleur sourde qui peut augmenter avec l'hématome, gonflement, amplitude diminuée ; l'athlète a pu continuer. Points de vigilance : syndrome des loges aigu, myosite ossifiante (pas de massage profond). Compression, mobilisation progressive selon la douleur, puis renforcement et retour sur critères.</p>` })
    );
  }

  // ==== FIN DES ENRICHISSEMENTS ====

  // =====================================================================================
  // 5) CELLULE, REMARQUES
  // =====================================================================================
  for (const p of FICHES) M.PATHOS[p.id] = p;
  const C = M.CELLS.find(c => c.id === "sport");
  if (C) {
    for (const p of FICHES) if (!C.pathos.includes(p.id)) C.pathos.push(p.id);
    const done = [/MTSS|p[ée]riostite/i, /loges/i, /bandelette/i];
    C.bientot = (C.bientot || []).filter(b => !done.some(re => re.test(b)));
  }
  M.REMARQUES = M.REMARQUES || [];
  M.REMARQUES.push(
    { g: "À vérifier avec tes profs", t: "MTSS : « microlésions non réparées » et l'article de Winters 2019", s: "sp_mtssp", txt: "La présentation MTSS affirme que des biopsies ont retrouvé des microfissures non réparées (Winters 2019), mais le titre de cette référence dit que le remodelage associé aux microfissures est RAREMENT observé dans les biopsies de sportifs atteints de MTSS. L'idée générale (réaction de stress osseux par surcharge) est gardée ; la preuve histologique citée est à faire confirmer par ton prof." },
    { g: "À vérifier avec tes profs", t: "Questionnaire de Hooper : seuil de 21/28", s: "sp_mtssn", txt: "Seuil « dangereux à partir de 21/28 » noté dans les notes d'étudiants du 19/11, sans référence. Gardé tel quel dans l'appli ; demande la source à ton prof avant de le citer comme une norme." },
    { g: "Erreurs repérées", t: "Notes de Lise (périostite) : paragraphe d'une autre patiente", s: "sp_l2311", txt: "Les notes « 2311 périostite tibiale bilatérale » passent de « il » à « elle » et contiennent un paragraphe hors sujet (ne peut pas conduire avant 90° de flexion, périmètre de marche 1 km, jardin) qui appartient visiblement à un autre cas (genou opéré). Il n'a pas été repris dans le cas." },
    { g: "Erreurs repérées", t: "Notes de Lise : « en dessous de 30-40 % il y a une faiblesse »", s: "sp_l2311", txt: "La phrase parle de répétitions au heel raise : « ça brûle chez tout le monde au bout de 30-40 répétitions » ; le « % » est probablement une coquille pour « répétitions ». L'appli dit : nettement moins de 30-40 répétitions = faiblesse." },
    { g: "Contradictions entre supports", t: "Localisation de la douleur du MTSS : bord postéro-médial ou crête tibiale ?", s: "sp_mtssf", txt: "Fiche pratique et présentation 2026 : bord POSTÉRO-MÉDIAL du tibia, tiers moyen et distal. Notes de Lise 2023 : « crête tibiale très douloureuse ». Retenu : la définition du cours 2026 (bord postéro-médial)." },
    { g: "Contradictions entre supports", t: "Cadence de course cible : 170 ou 180 pas/min ?", s: "sp_logd", txt: "Présentation MTSS : cadence > 170 pas/min (+ 5 pas/min si environ 160). Diaporama syndrome des loges : cadence + 5 à + 10 % avec un métronome ciblant environ 180 pas/min. Les deux disent d'augmenter progressivement la cadence de 5 à 10 % ; le chiffre cible dépend du coureur. Cite le principe (+ 5 à 10 %) plutôt qu'une valeur unique." },
    { g: "Prudence", t: "Règle des 5 cm : une aide, pas une certitude", s: "sp_mtssp", txt: "La présentation nuance elle-même : une fracture de fatigue peut donner une zone douloureuse jusqu'à 10 cm (Milgrom 2021). Douleur nocturne ou saut impossible = médecin, même si la zone est large." },
    { g: "Documents non exploités en détail", t: "Références citées sans source complète (MTSS)", s: "sp_mtssp", txt: "« Johnson et Stephen » (repos relatif), « Blaise et Dubois 2019 » (80 % du traitement) et « Vlachopoulos 2018 » sont cités sans référence complète dans la présentation : impossible à vérifier dans ta bibliothèque." },
    { g: "Erreurs repérées", t: "« Arthropathie » oblitérante des membres inférieurs", s: "sp_o1411", txt: "Le CR OTR du 14/11/2024 écrit « Arthropathie Oblitérante des Membres Inférieurs (AOMI) » alors qu'il décrit une maladie artérielle : c'est l'ARTÉRIOPATHIE oblitérante des membres inférieurs. Corrigé dans l'appli." },
    { g: "Prudence", t: "AOMI : chiffres non sourcés", s: "sp_o1411", txt: "Le CR du 14/11/2024 dit que l'AOMI est présente « chez un fumeur sur deux et un diabétique sur trois » et responsable de « 20 % de décès dans les 5 ans » : aucune référence. Ces chiffres ne sont pas repris dans les QCM." },
    { g: "À vérifier avec tes profs", t: "Index cheville / bras : seuils de chirurgie et de kiné", s: "sp_o1411", txt: "CR du 14/11/2024 (repris le 21/11) : normal 0,9-1,3 ; « entre 0,6 et 0,9 : indication chirurgicale recommandée » ; « sous 0,5 : urgences » ; « le seuil pour faire de la kiné est 0,5 ». Ces seuils, sans référence, paraissent incohérents entre eux (chirurgie recommandée dès 0,9 mais kiné possible jusqu'à 0,5). Gardés tels quels, à faire confirmer." },
    { g: "Contradictions entre supports", t: "Syndrome des loges : contention à l'effort ?", s: "o2111", txt: "Pratique simulée du 21/11/2024 : « bas de contention lors de l'activité physique » comme traitement d'un début de syndrome des loges, alors que la même séance propose un manchon de COMPRESSION à l'effort pour PROVOQUER la douleur des loges. La fiche pratique et le diaporama 2026 (prioritaires) n'en parlent pas. Retenu : la contention n'est pas présentée comme un traitement du SLCE." },
    { g: "Contradictions entre supports", t: "Syndrome des loges : vitesse de récupération après l'effort", s: "sp_logf", txt: "Fiche 2026 : symptômes qui disparaissent au repos (gêne disparue en moins de 10-15 min, surveillance : raideur disparue en 15-30 min). CR 2024 (14/11) : dans les loges, « la récupération sera beaucoup plus lente », parfois avec une douleur le lendemain (comparé à l'AOMI). Retenu : la version 2026 pour le SLCE typique ; une douleur à J+1 est un feu orange." },
    { g: "À vérifier avec tes profs", t: "SLCE : 66 % ou 65-69 % de succès ?", s: "sp_logd", txt: "Le diaporama écrit « 66 % de succès clinique global (Campano 2016) » sous le titre « satisfaction post-op 84 % », alors que la fiche pratique donne « 65-69 % de succès sans chirurgie ». On ne sait pas si les 66 % concernent l'opéré ou le traitement conservateur. Retenu : 65-69 % sans chirurgie (fiche) et 84 % de satisfaction après fasciotomie." },
    { g: "Contradictions entre supports", t: "Cas MMA : douleur latérale ou médiale par rapport à l'Achille ?", s: "sp_n2111", txt: "Le CR PDF du 21/11/2024 écrit « douleur plutôt en bas assez latéralement par rapport au tendon d'Achille = soléaire ? », tes notes (docx) écrivent « médialement ». Le récapitulatif du même CR dit « en latéral ». Sans importance pour la conduite : le cas garde « bas du mollet, postéro-interne » (réponse du patient)." },
    { g: "Prudence", t: "Test de Charlopain", s: "sp_logd", txt: "Nom et protocole (150 flexions dorsales / plantaires) tirés d'une seule diapo d'étudiants, sans référence : à faire confirmer avant de le citer à l'examen." },
    { g: "Contradictions entre supports", t: "Bandelette ilio-tibiale : douleur tolérée 0/10 ou 2/10 ?", s: "sport1", txt: "Cours 1 (24/09/2026) : 0/10 pendant la séance (compression de la bourse) ; synthèse « Syndrome de la bandelette ilio-tibiale » : « aucune douleur pendant l'effort ». Synthèse « … chez le coureur » : « toujours contrôler la douleur à 2/10 ». Retenu : 0/10 (CR 2026, prioritaire)." },
    { g: "Contradictions entre supports", t: "Bandelette ilio-tibiale : frottement ou compression ?", s: "sp_1510", txt: "Ton quiz « Jade cluedo » (04_OTR › C › General) explique l'essuie-glace par une inflammation due aux frottements de la bandelette sur le condyle. CR du 15/10/2026 et synthèse « coureur » : pathologie de COMPRESSION des tissus sous la bandelette, pas de friction. Retenu : compression (CR 2026)." },
    { g: "Contradictions entre supports", t: "Bandelette ilio-tibiale : angle de flexion douloureux", s: "sp_1510", txt: "CR du 15/10 : autour de 20-30° (indicatif) ; test de Renne positif « à hauteur des 30° » ; synthèse « coureur » : 25-35° hanche en extension ; fiche Renne existante : 30-40°. Le CR précise que l'angle est indicatif et ne suffit pas au diagnostic." },
    { g: "À vérifier avec tes profs", t: "Cours 1 : abréviation « MF » (bandelette ilio-tibiale)", s: "sport1", txt: "Dans la liste de mots-clés du syndrome de l'essuie-glace (« TFL, CAP, surcharge, compression, MF, renfo… »), « MF » n'est pas développé. Non interprété dans l'appli (CAP = course à pied)." },
    { g: "Manques dans les cours", t: "Bandelette ilio-tibiale : vidéos d'exercices de Louna", s: "sp_1510", txt: "Le CR du 15/10 renvoie aux « vidéos de Louna » pour les exercices spécifiques : elles ne sont pas dans ta bibliothèque. Les exercices de l'appli viennent de la synthèse « coureur » (5 étapes)." },
    { g: "Contradictions entre supports", t: "Déchirure : classification de Munich (3 versions)", s: "sp_lmusc", txt: "Préparation du 05/11/2026 : « 1A et 1B = DOMS », 3A, 3B, « 4 = déchirure totale », « 5 = contusion ». Tableau de la présentation du 05/11 (Wohlfart 2013) : type 3 = partielle mineure, modérée ET totale ; type 4 = contusion. Cours « Lésions musculaires » (04_OTR › C) : 1A fatigue, 1B DOMS, 2A / 2B neuromusculaires, 3A, 3B, 4 = (sous-)totale ou avulsion, contusion = lésion directe à part. Les deux supports d'étudiants 2026 se contredisent entre eux ; le cours donne la version cohérente (retenue). Les synthèses (D) numérotent aussi la contusion « 5 »." },
    { g: "Erreurs repérées", t: "Préparation déchirure : « 1A et 1B = DOMS »", s: "sp_prepa", txt: "Le type 1A est le trouble musculaire induit par la FATIGUE ; seul le 1B correspond aux DOMS (cours « Lésions musculaires » et tableau de la présentation)." },
    { g: "Contradictions entre supports", t: "Déchirure : quand faire l'échographie ?", s: "sp_lmusc", txt: "Cours « Lésions musculaires » : « idéalement dans les 48 heures » (IRM : 24 h). CR OTR 07/11/2024 : « surtout après 48 h pour éviter que l'hématome masque la lésion ». Synthèse : « idéalement 48 h (avant, l'hématome empêche de voir) ». Retenu : vers 48 h, pas avant (l'hématome masque la lésion). Le CR sport 2026 rappelle qu'en pratique l'écho est souvent indisponible." },
    { g: "Contradictions entre supports", t: "Déchirure : AINS oui ou non ?", s: "sp_tmch", txt: "PEACE & LOVE (cours de thérapie manuelle de la cheville) : éviter les anti-inflammatoires (ralentissent la guérison). CR OTR 07/11/2024 : AINS les 2 premiers jours si gros hématome ou œdème (risque de loges), puis arrêt. Synthèse : AINS « OK les 3 premiers jours ». Cours « Lésions musculaires » : stopper les AINS à J3-J5. Retenu : décision médicale ; si AINS, seulement les premiers jours, puis arrêt." },
    { g: "Contradictions entre supports", t: "Déchirure : excentrique à J21 ou selon la clinique ?", s: "sp_0511", txt: "Cours « Lésions musculaires » et synthèses : excentrique à partir de J21 pour une déchirure modérée. CR sport 05/11/2026 : « J21 travail excentrique ? Non, on regarde la clinique du patient, on teste et on fait en fonction ». Retenu : la clinique et la réponse à 24 h guident (CR 2026), J21 reste un repère." },
    { g: "Contradictions entre supports", t: "Déchirure : temps de repos des isométriques", s: "lise2", txt: "Notes de Lise : 6 s de contraction, 12 s de repos. Synthèse « Lésions musculaires » : 6 s de contraction, 2 s de repos. Rapport de stage : « 6' de contraction, 2' de repos » (unité probablement fausse). Paramètre à faire confirmer ; les deux valeurs sont citées avec leur source." },
    { g: "Contradictions entre supports", t: "Déchirure : différence de force acceptée au retour", s: "sp_prepa", txt: "Cours et préparation (liste des critères) : force concentrique à 5-20 % de différence. Préparation (phase 4) : force > 90 % du côté sain. CR 07/11/2024 et 13/03/2025 : différence maximale de 20 %. Retenu : moins de 20 % d'écart comme limite, l'idéal étant plus de 90 %." },
    { g: "Contradictions entre supports", t: "Mme S.W (déchirure complète des IJ) : deux versions du même cas", s: "sp_rij", txt: "Notes de Lise (1502) : aucun premier soin, arrivée en kiné seulement 1 mois après. Rapport de stage : glaçage et strap, kiné 3 fois par semaine depuis 1 mois (renforcement, massage, physiothérapie). Les deux versions sont signalées dans le cas." },
    { g: "Erreurs repérées", t: "Synthèse « Lésions musculaires MSP » : « < 24 h pour marcher »", s: "sp_lmdm", txt: "La synthèse écrit qu'une lésion « qui nécessite < 24 h pour marcher sans douleur » donne un repos de plus de 3 semaines ; le cours dit l'inverse : plus de 24 h. Retenu : la version du cours." },
    { g: "Erreurs repérées", t: "Notes de Lise (IJ, 19/10) : « 6 secondes de repos et 12 secondes de repos »", s: "lise2", txt: "Coquille : il s'agit de 6 s de contraction et 12 s de repos." },
    { g: "Contradictions entre supports", t: "Cas Feb : palpation douloureuse ou non ?", s: "sp_2210", txt: "Le CR du 22/10/2026 note une « petite douleur à la palpation en interne (+ demi-membraneux) » au bilan cutané-trophique, puis « pas de douleur à la palpation » au bilan palpatoire. Le cas reprend les deux formulations." },
    { g: "À vérifier avec tes profs", t: "Reprise du sprint « à 50 % de ce temps »", s: "sp_0511", txt: "Le CR du 05/11/2026 dit qu'on prend un temps de référence et que le patient court « à 50 % de ce temps » : la formule est ambiguë (50 % de l'intensité ?). L'appli cite la phrase telle quelle." },
    { g: "Manques dans les cours", t: "BFR non expliqué", s: "sp_0511", txt: "Le CR du 05/11/2026 écrit seulement « BFR -> durée de mise en tension », sans développer l'abréviation ni le protocole. À demander à ton prof avant de l'utiliser à l'examen." },
    { g: "Manques dans les cours", t: "Jonas : résultats et traitement absents du CR", s: "sp_0810", txt: "Le CR du 08/10/2026 donne l'anamnèse et l'ORDRE des tests de Jonas, mais seulement le résultat du WBLT ; ni diagnostic kiné, ni objectifs, ni traitement. Dans l'appli, ces parties sont construites avec le cours « Spondylolyse et spondylolisthésis » et les principes du cours sport, et signalées comme propositions." },
    { g: "À vérifier avec tes profs", t: "Jonas : « déficit de 3,5 » au WBLT", s: "sp_0810", txt: "Le CR écrit « droite : absence de douleur mais déficit de 3,5 » sans unité (cm ? degrés ?). Repris tel quel." },
    { g: "Contradictions entre supports", t: "Spondylolyse : âge d'apparition des symptômes", s: "sp_spondc", txt: "Cours OTR : consultation à la fin de l'enfance ou au début de l'adolescence. Synthèses (D) : symptômes vers 20 ans, souvent asymptomatique chez l'enfant. Retenu : la lésion survient sur un squelette immature (enfance, adolescence) ; les symptômes peuvent apparaître plus tard." },
    { g: "Contradictions entre supports", t: "Spondylolisthésis : fréquence de progression du glissement", s: "sp_spondr", txt: "Cours OTR : progression rare (4 %), même en poussée de croissance. Synthèse : environ 10 % des listhésis sont évolutifs, surtout à la puberté. Les deux chiffres sont cités avec leur source." },
    { g: "Erreurs repérées", t: "Maitland : « pressions PA (antéro-post) »", s: "sp_2210", txt: "Le CR du 22/10/2026 définit les pressions PA comme « antéro-postérieures » : PA signifie postéro-antérieur (pression de l'arrière vers l'avant, comme le test du rebond ou le sacral thrust des fiches OTR). Corrigé dans l'appli." },
    { g: "Contradictions entre supports", t: "Maitland, « disciple de Kaltenborn » ?", s: "sp_tmo", txt: "CR du 22/10/2026 : « un disciple de Kaltenborn est Maitland ». Cours TMO de M. Papalia (Bloc 3, d'après Demoulin 2017) : Maitland est un Australien qui a côtoyé Mennell, Cyriax, Stoddard et Grieve, en « rivalité amicale » avec Kaltenborn ; tous deux ont fondé l'IFOMPT. Retenu : la version du cours du professeur." },
    { g: "À vérifier avec tes profs", t: "Fondateur de l'ostéopathie : « Taylor Smith » ?", s: "sp_2210", txt: "Le CR du 22/10/2026 attribue la création de l'ostéopathie à « Taylor Smith » (milieu du XIXe siècle, États-Unis). Ce nom n'apparaît dans aucun autre document de ta bibliothèque (le cours TMO ne cite pas le fondateur de l'ostéopathie). Non repris dans les QCM : à faire confirmer." },
    { g: "À vérifier avec tes profs", t: "Sigle « OMP (2023-2024) »", s: "sp_2210", txt: "Le CR écrit « OMP (2023-2024) : Organization musculo-squeletal therapy » sans autre explication ; le sigle ne correspond pas aux mots. Non utilisé dans l'appli." },
    { g: "Prudence", t: "Manon : 1,85 m pour 55 kg", s: "sp_1510", txt: "Le CR du 15/10/2026 donne 1,85 m et 55 kg (IMC d'environ 16, maigreur) sans commentaire, chez une jeune femme qui dort mal et se sent toujours fatiguée. Coquille possible ; si les données sont exactes, c'est un signal à explorer (alimentation, déficit énergétique). Gardé tel quel." },
    { g: "À vérifier avec tes profs", t: "Y-Balance : directions « antérieure, latérale, médiale »", s: "sp_1211", txt: "Le CR du 12/11/2026 calcule le score composite avec les distances « antérieure, latérale, médiale » ; les fiches de tes cours (Gribble 2012) nomment les 3 directions antérieure, postéro-médiale et postéro-latérale. Probable raccourci du rédacteur." },
    { g: "Manques dans les cours", t: "SSLBT et signe de la vague non décrits", s: "sp_1211", txt: "Le CR du 12/11 cite le « SSLBT » sans nom complet ni protocole ; le CR du 01/10 cite le « signe de la vague » sans le geste. Les deux sont dans le catalogue des tests avec cette mention : à demander à ton prof." },
    { g: "Manques dans les cours", t: "Cas Théo et M. Papalia : pas de suite dans les CR", s: "sp_2210", txt: "Le CR du 22/10 s'arrête au bilan articulaire de Théo ; celui du 12/11 s'arrête à la liste des tests de M. Papalia : ni résultats, ni objectifs, ni traitement. Les objectifs de l'appli pour ces cas sont des propositions signalées." },
    { g: "Contradictions entre supports", t: "Normes des tests de Shirado et Sorensen", s: "sp_bilmusc", txt: "Fiche transversale « 14. Bilan musculaire » : Shirado 85 s (femmes), 183 s (hommes), 41 s chez les lombalgiques ; Sorensen 85-195 s (femmes), 87-240 s (hommes). Cours OTR « approche multi » (repris par les fiches tests OTR) : Shirado 136 s (femmes), 183 s (hommes) ; Sorensen 128 s (femmes), 200 s (hommes). Cite la source de la norme utilisée." }
  );
})();
