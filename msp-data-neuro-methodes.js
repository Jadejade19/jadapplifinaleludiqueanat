"use strict";
// MSP Neuro : SOCLE TRANSVERSAL (méthodes). 7 fiches « cours » : l'examen MSP neuro, l'anamnèse, les bilans neuro (tonus, moteur, sensibilité, coordination, postural, marche, échelles),
// le syndrome pyramidal (central vs périphérique), les concepts de rééducation (Bobath, Perfetti, CIMT, miroir, cross-éducation, tapis, aides techniques),
// douleur / fatigue / déglutition, installation-mobilisations-transferts de l'hémiplégique.
// + enrichissement des fiches AVC existantes (cas des notes absents jusqu'ici, chapitres et QCM).
// Ce fichier ne dépend que de msp-data.js (aucune référence aux packs OTR) ; il doit être chargé après msp-data.js et msp-patients.js.
// Sources : CR MSP neuro 2026-27, CR 2024-25, notes de Lise, condensés M2/M3, fiches transversales, rapport de stage. Les ajouts hors cours sont marqués « complément hors cours ».
(function () {
  const M = window.MSPDATA; if (!M) return;
  const LIB = "Bibliothèque MSP › ";
  const S = (k, t, f, kind) => (M.SRC[k] = { t, k: kind || "Cours neuro", f: f ? LIB + f : undefined });
  const T = (rows, head) => `<table class="mt">${head ? `<tr>${head.map(h => `<th>${h}</th>`).join("")}</tr>` : ""}${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</table>`;
  const W = t => `<p class="small warn">⚠️ ${t}</p>`;
  const HC = t => `<p class="small">🔎 <b>Complément hors cours</b> : ${t}</p>`;
  const q = (id, part, txt, a, d, src, expl) => ({ id, part, q: txt, a, d, src, expl });
  const A26 = "02_NEURO › A_Comptes rendus MSP 2026-27 (cette annee) › ";
  const B24 = "02_NEURO › B_Comptes rendus MSP annees precedentes › Notes de cours MSP 2024-25 › ";
  const BL = "02_NEURO › B_Comptes rendus MSP annees precedentes › Notes de cours MSP de Lise (annee anterieure) › ";
  const C = "02_NEURO › C_Cours de base et fiches de cours › ";
  const D = "02_NEURO › D_Syntheses et fiches d'etudiants › ";
  const E = "02_NEURO › E_Rapports de stage (exemples) › ";
  const EX = "01_EXAMEN › ";
  const TR = "07_TRANSVERSAL › ";

  // ───────────── Sources ─────────────
  S("nx_carte", "Carte de l'examen MSP 2026-27 (grilles, déroulé des oraux, règles transversales, ordre de confiance des sources)", EX + "Carte_MSP.md", "Document d'examen");
  S("nx_grille", "Fiche d'évaluation MSP Neuro (ancienne grille /100, 40 min)", EX + "Fiche évaluation MSP_Neuro.pdf", "Document d'examen");
  S("nx_fond", "Les fondamentaux de MSP (évaluation, rapport de stage, matières à revoir)", EX + "LES FONDAMENTAUX DE MSP.docx", "Document d'examen");
  S("nx_plan", "Planning de révision et « cas possibles en MSP »", EX + "PLANNING RÉVISION.pdf", "Document d'examen");
  S("nx_oral", "CR MSP neuro 22/10/2026 : oral MSP (déroulé) + cas Parkinson", A26 + "2026-10-22 - Neuro - Oral MSP + cas Parkinson.docx", "CR 2026-27");
  S("nx_b1003", "MSP neuro 03/10/2024 : entraînement pratique des bilans", B24 + "24.10.03_Entraînement-pratique-des-bilans .pdf", "CR 2024-25");
  S("nx_ms1017", "MSP neuro 17/10/2024 : rééducation du MS (AVC pariétal gauche, GB, cérébelleux, Parkinson)", B24 + "24.10.17_MS_Exercices AVC pariétal _ GB _ Cérébelleux _ Parkinson.pdf", "CR 2024-25");
  S("nx_ex1128", "MSP neuro 28/11 et 05/12/2024 : exercices AVC sylvien gauche (5 semaines, ancien camionneur)", B24 + "24.11.28_24.12.05_Exercices AVC sylvien G _ Para _ Parkinson _ AVC cérébelleux.pdf", "CR 2024-25");
  S("nx_1212", "MSP neuro-respi 12/12/2024 : hémiplégie droite sur hémorragie intraparenchymateuse, pneumonie d'inhalation (4 stades)", B24 + "24.12.12_ Exercices hémiplegie D et pneumonie d'inhalation.pdf", "CR 2024-25");
  S("nx_1912", "MSP neuro-OTR 19/12/2024 : AVC sylvien droit (72 ans), héminégligence, douleur d'épaule, 4 stades ; bilans en réanimation", B24 + "24.12.19_Exercices AVC sylvien, héminégligence et douleur d'épaule.pdf", "CR 2024-25");
  S("nx_1505", "MSP neuro + respi 15/05/2025 (groupe C) : tonus (Ashworth, Tardieu), moteur, articulaire, sensibilité, syncinésies", B24 + "25.05.15 - Groupe C - MSP Neuro+Respi.pdf", "CR 2024-25");
  S("nx_alice", "Notes « Neuro M1 » (alice) : douleur, fatigue, déglutition, spasticité, récupération et plasticité", B24 + "Neuro M1 alice.pdf", "Notes d'une étudiante");
  S("nx_l0510", "Notes de Lise, MSP neuro 05/10/2023 : bilans du MS de l'AVC (dont Bobath MS)", BL + "0510 AVC MS.docx", "Notes d'une étudiante (année antérieure)");
  S("nx_l09", "Notes de Lise, MSP neuro cours 1 : tous les bilans (AVC, cérébelleux, Parkinson…), cotations de la marche", BL + "09 cours 1 tous les bilans.docx", "Notes d'une étudiante (année antérieure)");
  S("nx_l0911", "Notes de Lise, MSP neuro 09/11 : AVC fronto-pariétal droit, améliorer l'équilibre", BL + "0911 AVC.docx", "Notes d'une étudiante (année antérieure)");
  S("nx_l1210", "Notes de Lise, MSP neuro 12/10/2023 : bilans du MI de l'AVC (moteur, postural, marche)", BL + "1210 bilans AVC.docx", "Notes d'une étudiante (année antérieure)");
  S("nx_l2311", "Notes de Lise, MSP neuro 23/11 : « améliorer la marche » (hémiparétique droit, 50 ans)", BL + "2311 améliorer la marche.docx", "Notes d'une étudiante (année antérieure)");
  S("nx_l2504", "Notes de Lise, MSP neuro 25/04/2023 : bilan de la sensibilité et traitements par pathologie", BL + "2504 bilan de la sensibilité et ttt pathos.docx", "Notes d'une étudiante (année antérieure)");
  S("nx_m2", "Condensé Neuro M2 (cours de Mme Delobel) : syndrome pyramidal, spasticité, réflexes, AVC, douleur, dépression", C + "Condensé Neuro M2 (1).docx", "Condensé de cours");
  S("nx_compl", "Condensé de neuro complet : tableaux objectifs / exercices par syndrome, douleur, fatigue, déglutition, spasticité", C + "Condensé de neuro complet (2).docx", "Condensé de cours");
  S("nx_m3t", "Condensé Neuro M3 théorie : stades, installation, mobilisations, Bobath, Perfetti, aides techniques, tapis, CIMT, miroir, cross-éducation", C + "Condensé neuro M3 théorie (2).docx", "Condensé de cours");
  S("nx_m3p", "Condensé Neuro M3 pratique : Bobath (phases flasque et spastique), Perfetti, Kabat", C + "Condensé neuro M3 pratique modifiée (1).odt", "Condensé de cours");
  S("nx_sensp", "Fiche « Exercices sensibilité profonde » (facile, moyen, difficile)", C + "Exercices sensibilité profonde.docx", "Fiche de cours");
  S("nx_marie", "Synthèse NEURO (Marie) : territoires, orthèses, verticalisation, Kabat", C + "NEURO MARIE.docx", "Synthèse d'étudiante");
  S("nx_global", "1_NEURO GLOBAL (fiche AVC, Kabat, remarques sur le bilan sensitif)", C + "1_NEURO GLOBAL.docx", "Fiche de cours");
  S("nx_transf", "Transferts neuro (cours pratique) : hémiplégique, hémiparétique, relevé du sol", D + "Transferts neuro.pdf", "Synthèse d'étudiant");
  S("nx_rapport", "Rapport de stage « AVC hémorragique chronique » (57 ans) avec remarques du correcteur", E + "rapport AVC.docx", "Rapport de stage (exemple)");
  S("nx_anam", "Fiche transversale 1bis : anamnèse (questions et justifications)", TR + "1bis. Anamnèse.pdf", "Fiche transversale");
  S("nx_tonus", "Fiche transversale 13 : bilan du tonus", TR + "13. Bilan du tonus.pdf", "Fiche transversale");
  S("nx_marche", "Fiche transversale 17 : bilan de la marche", TR + "17. Bilan de la marche.pdf", "Fiche transversale");
  S("nx_equi", "Fiche transversale 16 : bilan de l'équilibre", TR + "16. Bilan de l'équilibre.pdf", "Fiche transversale");
  S("nx_cogn", "Fiche transversale 3 : bilan cognitif (Glasgow, MMSE, troubles cognitifs)", TR + "3. Bilan cognitif.pdf", "Fiche transversale");
  S("nx_synth", "MSP NEURO : synthèse des questions (anamnèse et ordre des bilans neuro)", TR + "MSP NEURO synthèse des questions.pdf", "Synthèse d'étudiant");
  S("nx_tinetti", "Échelle de Tinetti (équilibre /16 + marche /12)", TR + "Tinetti.pdf", "Fiche d'échelle");
  S("nx_barthel", "Index de Barthel", TR + "Index-de-Barthel.pdf", "Fiche d'échelle");
  S("nx_tgn", "Tests de gériatrie et de neurologie (normes TUG, Tinetti, Berg, 14 m, 6MWT)", TR + "TESTS GERIATRIE ET NEUROLOGIE.docx", "Fiche d'échelles");
  S("nx_berg", "Berg Balance Scale (version française, items et seuils)", TR + "Berg Balance Scale.pdf", "Fiche d'échelle");
  S("nx_trame", "Trame de fiche patient (rubriques, règles des objectifs)", TR + "1. TRAME.pdf", "Fiche transversale");
  S("nx_hc", "Complément hors cours : connaissances standard de kinésithérapie neurologique (non trouvées dans tes notes)", null, "Complément hors cours");

  // ───────────── Tests absents de M.TESTS ─────────────
  Object.assign(M.TESTS, {
    nx_tinetti: { nom: "Échelle de Tinetti (POMA)", cat: "Équilibre", but: "Évaluer l'équilibre et la marche, et estimer le risque de chute.",
      deroul: "Partie équilibre /16 sur chaise dure sans accoudoirs : équilibre assis, se lever, tentatives, équilibre debout immédiat (5 premières secondes) puis prolongé, poussée sternale 3 fois pieds joints, yeux fermés, tour de 360°, s'asseoir. Partie marche /12 : le patient marche dans un couloir à son rythme puis revient plus vite mais en sécurité, avec ses aides habituelles : initiation, longueur et hauteur du pas (D et G), symétrie, continuité, trajectoire, tronc, écartement des talons.",
      faux: ["14 tâches cotées de 0 à 4, total sur 56.", "Se lever d'une chaise, marcher 3 m, faire demi-tour et se rasseoir, chronométré.", "Marcher 2 minutes le plus loin possible."],
      cot: "Total /28 (équilibre /16 + marche /12).", positif: "< 26 : problème d'équilibre ou de marche ; < 19 : risque de chute multiplié par 5 ; 28 = normal.", diag: "Trouble de l'équilibre et de la marche, risque de chute.", incl: "Ne donne pas la cause : il faut ensuite chercher pourquoi (sensibilité, moteur, tonus, cognitif).", src: ["nx_tinetti", "nx_tgn"] },
    nx_14m: { nom: "Test des 14 mètres", cat: "Marche", but: "Mesurer la vitesse de marche et la longueur des pas (qualité et quantité) ; test de marche préféré en neuro.",
      deroul: "Le patient marche 14 m (le temps est souvent pris sur les 10 m centraux, 2 m d'élan avant et après selon les supports) ; on chronomètre et on compte les pas. 3 essais, on garde le meilleur. On note les conditions (aide technique, orthèse, chaussures) pour comparer au bilan suivant.",
      faux: ["On fait marcher le patient 6 minutes et on mesure la distance.", "On cote 14 items de 0 à 4.", "On mesure le temps pour se lever, marcher 3 m et se rasseoir."],
      cot: "Temps (s), vitesse (m/s) et nombre de pas.", positif: "Vitesse < 0,8 m/s : risque accru de dépendance et de chute ; moins de pas = meilleure marche.", diag: "Limitation de la marche (vitesse, longueur de pas).", incl: "Les supports varient (10 m ou 14 m, avec ou sans zone d'élan) : précise toujours ton protocole.", src: ["nx_tgn", "nx_marche", "nx_synth"] },
    nx_2mwt: { nom: "Test de marche de 2 minutes (2MWT)", cat: "Marche", but: "Évaluer l'endurance de marche ; préféré au 6MWT en neuro (moins fatigant).",
      deroul: "Le patient marche le plus loin possible pendant 2 minutes dans un couloir, avec ses aides habituelles ; on mesure la distance, on note les arrêts et leur cause, la dyspnée et la fatigue.",
      faux: ["Le patient marche 6 minutes sur 30 m avec encouragements standardisés.", "Le patient marche 14 m le plus vite possible.", "Le patient monte et descend une marche pendant 5 minutes."],
      cot: "Distance (m) en 2 minutes.", positif: "Pas de seuil donné dans tes cours : on compare d'un bilan à l'autre.", diag: "Limitation de l'endurance de marche.", incl: "Noter les conditions (aide, orthèse, intérieur ou extérieur, examinateur) pour comparer.", src: ["nx_synth", "nx_l09"] },
    nx_barthel: { nom: "Index de Barthel", cat: "Fonctionnel", but: "Évaluer l'autonomie dans les activités de la vie quotidienne (alimentation, toilette, habillage, continence, transferts, marche, escaliers).",
      deroul: "Questionnaire ou observation de 10 activités, chacune cotée selon le niveau d'aide nécessaire.",
      faux: ["Le patient se lève, marche 3 m et se rassoit.", "On cote la résistance à l'étirement passif.", "On demande d'entourer des cloches sur une feuille."],
      cot: "Classiquement sur 100 (complément hors cours) ; ton cours de M3 donne des seuils « sur 120 ».", positif: "Cours M3 : retour à domicile à partir de 60 « mais plutôt 90 dans nos pays » ; à 90, 75 % des moteurs purs rentrent à domicile contre 35 % des moteurs sensitifs héminégligents.", diag: "Niveau de dépendance dans les AVJ.", incl: "Le total « /120 » de ton cours ne correspond pas au Barthel standard (/100) : vérifie avec ta prof.", src: ["nx_barthel", "nx_m3t", "nx_synth"] },
    nx_2pts: { nom: "Discrimination de deux points", cat: "Sensibilité", but: "Évaluer la sensibilité discriminative : le cerveau distingue-t-il une ou deux pointes ?",
      deroul: "Expliquer yeux ouverts, puis yeux fermés : poser une ou deux pointes EN MÊME TEMPS et avec la même pression, demander « que ressentez-vous ? ». On rapproche les pointes au fur et à mesure. Si erreur, faire ouvrir les yeux pour montrer.",
      faux: ["Alterner pique, touche et rien 10 fois.", "Placer l'articulation dans une de 3 positions yeux fermés.", "Poser un diapason sur un relief osseux."],
      cot: "Écart minimal perçu (mm ou cm), par zone ; normes variables selon la zone (plus fin à la main qu'au bras).", positif: "Écart minimal augmenté par rapport au côté sain ou à la norme de la zone.", diag: "Trouble de la sensibilité discriminative (pariétal).", incl: "Inutile si la sensibilité superficielle est déjà très altérée. Intérêt pratique : si le patient ne distingue pas deux appuis, il peut ne pas sentir une des deux mains du kiné pendant un exercice.", src: ["nx_l2504", "nx_l0510", "nx_ms1017"] },
    nx_clonus: { nom: "Recherche du clonus (achilléen, rotulien)", cat: "Tonus / réflexes", but: "Mettre en évidence l'hyperréflexie du syndrome pyramidal.",
      deroul: "Achilléen : genou légèrement fléchi, flexion dorsale brusque du pied maintenue. Rotulien : patient allongé, abaisser brusquement la rotule vers le pied et maintenir.",
      faux: ["Stimuler le bord externe de la plante du talon vers les orteils.", "Retenir le poignet en contraction puis lâcher brusquement.", "Taper le tendon d'Achille une seule fois avec le marteau."],
      cot: "Absent, épuisable ou inépuisable (Tardieu : 3 = épuisable, 4 = inépuisable > 10 s).", positif: "Contractions rythmiques involontaires (6 à 7/s) tant que la position est maintenue.", diag: "Syndrome pyramidal (stade spastique).", incl: "Au fauteuil, un pied qui « tremble » sur le repose-pied est souvent un clonus : on l'arrête en avançant le pied (légère flexion plantaire).", src: ["nx_m2", "nx_1505"] },
    nx_negl: { nom: "Tests d'héminégligence (cloches, barrage de lignes, bissection, dessin)", cat: "Cognitif", but: "Dépister une négligence spatiale unilatérale (souvent gauche, après lésion de l'hémisphère droit).",
      deroul: "Test des cloches (entourer les cloches parmi des dessins), barrage de lignes, bissection de ligne ou « ficelle » (montrer le milieu), test des H, copie de dessin (horloge, maison, bonhomme, fleur). Observer aussi le constat : regard dévié, ne se retourne pas quand on l'appelle du côté négligé.",
      faux: ["Pique-touche les yeux fermés sur l'hémicorps.", "Score de Glasgow.", "Répéter une liste de 3 mots."],
      cot: "Nombre d'omissions et côté des omissions ; décalage du milieu en bissection.", positif: "Omissions d'un hémi-espace, milieu déporté vers le côté sain, dessin amputé d'une moitié.", diag: "Héminégligence (espace personnel, péri-personnel ou extra-personnel).", incl: "Ne pas confondre avec une hémianopsie (le patient hémianopsique compense en tournant la tête). Un héminégligent surestime ses troubles sensitifs (défaut d'attention).", src: ["nx_synth", "nx_cogn", "nx_1912"] },
    nx_syncin: { nom: "Observation des syncinésies", cat: "Moteur", but: "Repérer les mouvements involontaires associés (globales, de coordination, d'imitation).",
      deroul: "Pas de test à proprement parler : on observe. Globales : quand le patient tousse, rit, bâille, éternue ou fait un effort brusque (diffusion de la contraction à tout l'hémicorps, flexion du MS et extension du MI). De coordination : pendant les mouvements volontaires (ex. lever le bras entraîne la flexion du coude). D'imitation : le côté sain reproduit le geste demandé au côté atteint (ou l'inverse).",
      faux: ["Coter la résistance de 0 à 4.", "Chronométrer le passage de cubes.", "Faire un testing contre résistance."],
      cot: "Description (type, déclencheur, segment).", positif: "Présence de mouvements associés involontaires.", diag: "Perte de sélectivité du syndrome pyramidal ; les globales annoncent le schéma spastique à venir.", incl: "Dire à l'examen ce qu'on regarde et ce qu'on en conclut. Les syncinésies de coordination font « tricher » le patient dans les exercices bimanuels.", src: ["nx_1505", "nx_l09", "nx_m2"] },
    nx_marche02: { nom: "Cotation des défauts de marche de l'hémiparétique (0-1-2)", cat: "Marche", but: "Décrire et coter chaque défaut de marche pour cibler le traitement.",
      deroul: "Dans les barres parallèles puis hors barres : maintien du bassin en phase portante, fauchage, steppage, éversion, placement du pied par rapport à la ligne médiane, contrôle du genou, longueur de pas (symétrie), dissociation des ceintures.",
      faux: ["Mesurer la distance parcourue en 6 minutes.", "Chronométrer un aller-retour de 3 m.", "Coter 14 items de 0 à 4."],
      cot: "Par défaut : 0 = défaut majeur (ex. fauchage à chaque pas, croise la ligne médiane, « marche en crabe »), 1 = défaut léger ou intermittent (ex. pied parétique ramené à côté du sain sans le dépasser), 2 = normal.", positif: "Toute cotation < 2.", diag: "Cause à rechercher : fauchage = ischio-jambiers ou psoas déficitaires, ou spasticité du quadriceps et des adducteurs ; steppage = tibial antérieur déficitaire ou triceps spastique ; croisement = adducteurs spastiques.", incl: "Toujours relier le défaut à un bilan (moteur, tonus, sensibilité).", src: ["nx_l09", "nx_l1210", "nx_rapport"] },
    nx_fatigue: { nom: "Évaluation de la fatigue (EVA, FSS, FIS, journal)", cat: "Fatigue", but: "Quantifier la fatigue et distinguer fatigue normale et pathologique.",
      deroul: "EVA de fatigue 0-10 ; Fatigue Severity Scale (questions sur la fatigue dans les AVJ) ; Fatigue Impact Scale (présence, fréquence, durée, sévérité) ; journal de fatigue (moment, durée, sévérité, évolution dans la journée, effet sur les AVJ).",
      faux: ["Score de Glasgow.", "Échelle de Borg après 6 minutes de marche uniquement.", "Index de Barthel."],
      cot: "EVA : 0 = pas de fatigue, 1-3 légère, 4-6 modérée, 7-10 sévère.", positif: "Fatigue non améliorée par le repos, sans suractivité, tous les jours : fatigue pathologique.", diag: "Fatigue centrale pathologique (AVC, SEP, Parkinson) ou fatigue secondaire (douleur, sommeil, médicaments).", incl: "Ce n'est pas un manque de motivation : la motivation est préservée, l'efficacité diminuée (différence avec la dépression).", src: ["nx_alice", "nx_compl"] },
    nx_stereo: { nom: "Stéréognosie", cat: "Sensibilité", but: "Rechercher une astéréognosie (incapacité à reconnaître un objet au toucher sans la vue).",
      deroul: "Yeux fermés, placer un objet usuel dans la main (clé, pièce, crayon) et demander de le nommer ou de le retrouver parmi d'autres.",
      faux: ["Placer le pouce dans une position et le faire retrouver.", "Coter la résistance à l'étirement.", "Taper le tendon rotulien."],
      cot: "Nombre d'objets reconnus.", positif: "Objets non reconnus alors que la sensibilité superficielle est conservée.", diag: "Atteinte du cortex pariétal associatif.", incl: "Ininterprétable si la sensibilité superficielle ou la motricité de la main sont très altérées.", src: ["nx_m2", "nx_hc"] },
    nx_pallest: { nom: "Pallesthésie (diapason)", cat: "Sensibilité", but: "Évaluer la sensibilité vibratoire (sensibilité profonde).",
      deroul: "Diapason mis en vibration et posé sur un relief osseux (malléole, tubérosité tibiale, styloïde) ; le patient dit quand il sent la vibration et quand elle s'arrête ; on compare au côté sain.",
      faux: ["Piquer ou toucher la peau.", "Mobiliser l'articulation dans 3 positions.", "Stimuler la paume pour déclencher une fermeture des doigts."],
      cot: "Perçue / non perçue, durée de perception (comparaison D/G).", positif: "Vibration non perçue ou perçue moins longtemps.", diag: "Atteinte des voies de la sensibilité profonde (centrale ou périphérique).", incl: "Plus utilisé en périphérique (polyneuropathie) qu'en AVC.", src: ["nx_m2", "nx_l09"] },
    nx_pouce: { nom: "Préhension aveugle du pouce", cat: "Sensibilité", but: "Évaluer la sensibilité profonde (position) du membre supérieur atteint.",
      deroul: "Yeux fermés, l'examinateur place le MS atteint dans une position ; le patient doit aller saisir son pouce avec l'autre main.",
      faux: ["Toucher le nez avec l'index yeux ouverts.", "Coter la préhension d'une balle de tennis.", "Entourer des cloches."],
      cot: "Réussi du premier coup / tâtonnements / échec.", positif: "La main saine cherche, tâtonne ou manque le pouce.", diag: "Trouble de la sensibilité profonde (ataxie sensitive) du MS placé.", incl: "Suppose une bonne motricité et une bonne sensibilité du côté qui cherche.", src: ["nx_l2504", "nx_m2"] },
    nx_brasT: { nom: "Test des bras tendus", cat: "Sensibilité", but: "Mettre en évidence un trouble de la proprioception (ou une parésie discrète).",
      deroul: "Bras tendus devant soi, paumes vers le haut, l'un à côté de l'autre au même niveau, puis yeux fermés.",
      faux: ["Toucher alternativement le nez avec chaque index.", "Tenir debout pieds joints 30 s.", "Marcher les yeux fermés."],
      cot: "Les bras restent au même niveau ou un bras dévie.", positif: "Un bras dérive (chute, pronation, mouvements reptatoires des doigts « main instable ataxique »).", diag: "Trouble de la proprioception, parésie discrète.", incl: "Bien différencier trouble du tonus et trouble de commande ; donner les consignes avant de fermer les yeux.", src: ["nx_m2"] },
    nx_held: { nom: "Cotation de Held (testing adapté)", cat: "Moteur", but: "Compléter le bilan moteur quand le Bobath est à 2/2 mais que la clinique reste anormale.",
      deroul: "Même cotation de 0 à 5 que le testing, mais en précisant la position du patient et l'apparition de facilitations et de syncinésies. On teste les muscles impliqués dans le test Bobath réussi.",
      faux: ["Cotation 0-1-2 des stabilisations d'épaule et de hanche.", "Cotation de la résistance passive de 0 à 4.", "Cotation de 14 tâches d'équilibre."],
      cot: "0 à 5 avec position et facilitations notées.", positif: "Muscle < 5 malgré un Bobath 2/2.", diag: "Déficit de commande résiduel ciblé (ex. fauchage par psoas à 3).", incl: "Les supports écrivent « Held » ou « Help ». Ta prof « aime bof » le testing en pathologie centrale ; il reste possible quand ni spasticité ni trouble cognitif ou sensitif ne le faussent.", src: ["nx_1505", "nx_synth", "lise"] },
    nx_jamar: { nom: "Dynamomètre de Jamar", cat: "Moteur", but: "Mesurer la force de préhension globale.",
      deroul: "Patient assis, coude fléchi à 90°, avant-bras neutre ; serrer au maximum 3 fois ; noter la position (la force varie avec la position du poignet et de l'avant-bras).",
      faux: ["Faire rouler une balle de ping-pong du pouce à l'auriculaire.", "Mettre 9 tiges dans des trous.", "Passer des cubes d'un compartiment à l'autre en 1 minute."],
      cot: "Force en kg, comparée au côté sain.", positif: "Asymétrie de force.", diag: "Déficit de préhension globale.", incl: "En pathologie centrale, la force n'est pas le cœur du problème : préférer le Bobath (balle de tennis) et noter la qualité de la prise et du lâcher.", src: ["nx_tgn", "nx_hc"] },
    nx_dn4: { nom: "Questionnaire DN4", cat: "Douleur", but: "Orienter vers une douleur neuropathique.",
      deroul: "Interrogatoire (brûlure, froid douloureux, décharges électriques, fourmillements, picotements, engourdissement, démangeaisons) et examen (hypoesthésie au tact, à la piqûre, douleur au frottement) dans la zone douloureuse.",
      faux: ["EVA de 0 à 10 uniquement.", "Score de Glasgow.", "Échelle d'Ashworth."],
      cot: "10 items oui/non (complément hors cours).", positif: "Score ≥ 4/10 : douleur neuropathique probable (complément hors cours).", diag: "Douleur neuropathique (centrale ou périphérique).", incl: "Ton cours cite le DN4 sans le détailler ; en AVC, penser à la douleur thalamique et à l'allodynie.", src: ["nx_hc", "nx_anam"] }
  });

  // ═════════════ FICHE 1 : L'EXAMEN MSP NEURO ═════════════
  const fExam = {
    id: "nx_examen", cell: "neuro", titre: "L'examen MSP neuro : grille, déroulé, jury", court: "Examen MSP neuro", statut: "cours",
    resume: [
      "Grille 2026-27 sur 200 : anamnèse 20, raisonnement et choix des bilans 40, pratique des bilans 40, objectifs 30, traitement 40, gestion du temps 20, posture et communication 10.",
      "L'énoncé est court : les réponses de l'anamnèse sont des indices ; le jury peut te faire montrer un bilan, puis donne les axes de traitement après tes objectifs.",
      "Tout se justifie : « à quoi je m'attends chez ce patient ? », un muscle et pas un mouvement pour le tonus, des exercices du plus simple au plus difficile.",
      "Communication : questions ouvertes et respectueuses, pas de pronostic (c'est le rôle du médecin), consignes claires avant chaque test."
    ],
    pro: [
      { id: "grille", titre: "La grille de notation", src: ["nx_carte", "nx_grille", "nx_fond"], html:
        `<p>Pour la neuro, <b>c'est la grille sur 200 de 2026-27 qui fait foi</b> (cours 3 neuro). L'ancienne fiche sur 100 reste utile pour comprendre le poids de la pratique.</p>` +
        T([["Anamnèse", "20"], ["Raisonnement clinique + choix des bilans", "40"], ["Pratique des bilans", "40"], ["Objectifs", "30"], ["Mise en œuvre du traitement", "40"], ["Gestion du temps", "20"], ["Posture et communication", "10"], ["<b>Total</b>", "<b>200</b>"]], ["Grille neuro 2026-27", "Points"]) +
        T([["1. Anamnèse", "5 min", "/5"], ["2. Choix des bilans + pratique", "5 + 10 min", "/5 + /25"], ["3. Objectifs court et long terme", "5 min", "/5"], ["4. Plan de traitement + pratique", "5 + 10 min", "/5 + /55"], ["5. Critères d'évaluation", "", ""], ["6. Divers : esprit critique", "", "oui / non"]], ["Ancienne fiche neuro (40 min, /100)", "Temps", "Points"]) +
        `<p><b>Ce que ça t'apprend</b> : la pratique (bilans + traitement) pèse lourd dans les deux grilles ; la nouvelle grille récompense en plus le <b>raisonnement</b> (40) et la <b>gestion du temps</b> (20). Un bilan bien choisi et justifié vaut mieux que dix bilans récités.</p>` +
        `<p><b>Évaluation</b> : une évaluation formative au Q1, une certificative au Q2. 1re session : 20 % rapport de stage + 80 % jury MSP ; 2e session : 100 % jury. Les fiches d'évaluation imprimées indiquent aussi « rapport /20, jury mixte /50, jury cellule /30 ».</p>` +
        `<p><b>Rapport de stage</b> : 2 faces maximum, Arial 12, marges 2,5 cm, tableaux acceptés ; anamnèse, bilans, objectifs, moyens de traitement ; « cibler le pertinent : le médecin doit avoir une idée précise du diagnostic kiné » ; dépôt sur Moodle, comptes rendus et travail journalier sur Teams.</p>` },
      { id: "deroule", titre: "Déroulé de l'oral et consignes", src: ["nx_oral", "isch0403", "nx_1505", "nx_carte"], html:
        `<ol><li><b>Fiche patient</b> : nom, âge, pathologie. Les profs donnent les données au fur et à mesure : l'histoire, les antécédents, les médicaments et les examens sont souvent donnés oralement.</li>` +
        `<li><b>Anamnèse</b> : les réponses sont des <b>indices à exploiter</b> pour choisir tes bilans (CR 22/10/2026).</li>` +
        `<li><b>Bilans</b> : tu cites ton bilan et le justifies ; le jury peut te demander de le <b>montrer</b> (« montre-nous la sensibilité superficielle et profonde »). Il donne un seul résultat à la fois. Pour le tonus, il donne la cotation du <b>muscle</b> que tu nommes (pas « la flexion du coude » mais « le biceps »).</li>` +
        `<li><b>Objectifs</b> : à la fin des bilans, énumère-les par priorité. Conseil 2024-25 : reprendre le bilan point par point et fixer les objectifs au fur et à mesure.</li>` +
        `<li><b>Traitement</b> : après tes objectifs, le jury te donne les axes ; il choisit un objectif et te fait montrer des exercices (ex. « verrouillage du genou : 3 exercices du plus simple au plus compliqué »).</li></ol>` +
        `<p><b>Ce qui tombe et ce qui ne tombe pas</b> : pas d'IMC enfant ; un IMC adulte est donné sans symptomatologie précise et se traite comme un AVC (15/05/2025). Pas de question de bilan respiratoire en cellule neuro, mais il est pertinent de le <b>citer</b> si le patient est BPCO ou alité.</p>` +
        W("Le temps est noté (20/200). Repère-toi : environ 5 min d'anamnèse, 15 min de bilans, 5 min d'objectifs, 15 min de traitement dans l'ancienne fiche.") },
      { id: "cas", titre: "Cas possibles en neuro", src: ["nx_plan", "nx_carte", "cr1211", "cr4"], html:
        `<p>Liste « cas possibles en MSP » du planning de révision : cérébelleux, Parkinson (différents grades), <b>AVC moteur, AVC sensitif, AVC aigu, AVC chronique</b>, troubles cognitifs, GB aigu, GB revalidation, SEP début, SEP chronique (fauteuil), trauma crânien aigu, trauma crânien (syndrome pyramidal + troubles cognitifs), blessé médullaire (atteinte du tronc, des MI), polyneuropathie, IMC, SLA.</p>` +
        `<p>Carte MSP : AVC sylvien aigu (réanimation) ou chronique, moteur ou sensitif, côté droit (héminégligence) ou gauche (aphasie), douleur d'épaule de l'hémiplégique, pneumonie d'inhalation, AVC cérébelleux, AVC médullaire ; syndromes vestibulaire et extrapyramidal.</p>` +
        `<p>Cas vus en 2026-27 : Parkinson (oral du 22/10, posture le 05/11) ; AVC fronto-pariétal droit à J+90 avec capsulite de l'épaule gauche ; AVC sylvien gauche à J+45 (objectifs le 12/11, équilibre et chutes le 19/11).</p>` +
        `<p>Planning de révision neuro : pré-test 2 h, AVC 2 h, GB, SEP, Parkinson, vestibulaire, cérébelleux 1 h chacun ; <b>pratique neuro (mobilisations, Bobath, Perfetti, transferts) 8 h</b> ; examens et bilans neuro 4 h ; séminaire BK3 : IMC 2 h, défauts de marche 4 h.</p>` +
        `<p class="small">Les fiches Parkinson, cérébelleux, vestibulaire, SEP, GB, périphérique, blessé médullaire, TC et IMC sont traitées dans leurs propres fiches.</p>` },
      { id: "raison", titre: "Le raisonnement attendu par le jury", src: ["nx_compl", "isch0403", "nx_l2311", "nx_m3t", "lise"], html:
        `<ul><li><b>Première chose</b> : dans quelle <b>phase</b> est le patient (aiguë, flasque, spastique, chronique), quelle <b>zone</b> du cerveau est touchée, puis les objectifs (condensé complet, mention « EXAMEN »).</li>` +
        `<li>Chaque question et chaque bilan se <b>justifie</b> : « à quoi je m'attends chez ce patient ? » (type de douleur, zone des signes inflammatoires, schéma spastique).</li>` +
        `<li>Garder un <b>regard critique</b> sur le diagnostic reçu ; si la clinique ne colle pas (Bobath 2/2 partout mais fauchage et chutes), chercher plus loin (testing de Held, sensibilité).</li>` +
        `<li>Se demander <b>pourquoi</b> le patient a un problème avant de choisir l'exercice (ex. équilibre altéré par la sensibilité : on travaille la sensibilité avant l'équilibre fonctionnel).</li>` +
        `<li><b>Une difficulté à la fois</b> ; analytique d'abord, global et fonctionnel ensuite ; ne pas aller trop vite vers le parcours de marche.</li>` +
        `<li>Pour chaque exercice : une <b>version simplifiée et des progressions</b> ; dire les paramètres (ex. 3 séries de 10), la respiration, la sécurité (chaise derrière), les étirements de fin de séance ; s'adapter aux signes de fatigue (visage, compensations, ralentissement, amplitude incomplète).</li>` +
        `<li>« On ne perd pas de temps à faire ce que le patient sait déjà faire » (sinon plateau).</li>` +
        `<li>« Rééducation puis réadaptation : tenter le tout pour le tout, récupérer un maximum puis s'adapter. »</li>` +
        `<li>En pathologie centrale, on ne parle pas de « renforcement » mais de <b>commande motrice</b> : répétition du mouvement (pas de charge si testing de Held 0 à 3, charge possible à 4-5).</li></ul>` },
      { id: "obj", titre: "Formuler les objectifs", src: ["nx_trame", "nx_carte", "isch0403", "nx_l0510", "cr1211"], html:
        `<ul><li>Classés par <b>priorité</b>, à court terme (quelques jours), moyen et long terme (plusieurs semaines), en lien avec les déficits trouvés <b>et</b> les objectifs du patient.</li>` +
        `<li><b>Ne jamais écrire « travailler »</b> : un objectif est un résultat (« améliorer le verrouillage du genou », « prévenir l'équin »), pas un moyen.</li>` +
        `<li>Formulé <b>positivement</b> (ex. « conserver la marche » plutôt que « ne pas perdre la marche »).</li>` +
        `<li>Spécifique au patient : pas d'objectifs généraux valables pour tous ; avec l'implication clinique (12/11/2026).</li>` +
        `<li>Penser à <b>entretenir</b> ce qui va bien (amplitudes, distance de marche) : sinon cela se dégrade.</li>` +
        `<li>Inclure l'<b>éducation</b> (risque de chute : animaux, tapis, luminosité ; relevé du sol ; hydratation ; protection de l'épaule).</li></ul>` +
        T([["Court terme", "Prévenir (escarres, encombrement, attitudes vicieuses), soulager, stabiliser une fonction de base (station assise, transferts)"], ["Moyen terme", "Améliorer une fonction (passage du pas, équilibre debout, préhension)"], ["Long terme", "Projet du patient : marcher seul dehors, reprendre le travail, rentrer à domicile"]], ["Horizon", "Exemples"]) +
        W("La grille d'examen parle de court, moyen et long terme ; certains CR conseillent de lister d'abord puis de hiérarchiser. Les deux sont compatibles : liste, puis classe.") },
      { id: "comm", titre: "Communication avec le patient et questions pièges", src: ["nx_m2", "nx_compl", "nx_b1003", "lise", "nx_l0510"], html:
        `<p><b>Formulations</b> (CR 2024-25) : « Quel âge avez-vous ? » ou « Puis-je vous demander votre âge ? » plutôt que « Vous avez quel âge ? » ; se placer face au patient, écouter avant d'écrire ; donner des exemples de réponses (« fourmillements, engourdissement, brûlure ? ») ; ne pas dire « encore » (« savez-vous encore monter les escaliers ? ») ; ne pas demander « votre maison est-elle adaptée ? » (dramatisant).</p>` +
        T([["« Est-ce que je vais remarcher ? »", "Pas de pronostic : c'est le rôle du médecin. Demander ce que le médecin a dit ; rester positif sans mentir ; « on va tout faire pour vous rendre autonome » ; étapes (d'abord s'asseoir seul)."], ["« Est-ce que je vais mourir ? » (tumeur récidivante)", "L'orienter vers le médecin, proposer d'être présent quand elle posera la question, psychologue."], ["« Je peux refaire un AVC ? »", "Ne pas pousser vers la dépression : on limite le risque en contrôlant les facteurs de risque, en prenant les médicaments et en allant aux rendez-vous."], ["Patient déprimé", "« On ne traite pas la dépression » : écouter, ne pas juger, orienter vers les spécialistes ; idées suicidaires rares mais à transmettre."], ["Patient démotivé ou fatigué", "Discuter, adapter le programme ; ne pas lui dire d'aller se reposer ; prioriser l'essentiel ; la fatigue n'est pas un manque de motivation."], ["Patient TC désorienté", "Se présenter, donner l'heure, la date, la durée de la séance, dire ce qu'on va faire et quand c'est fini."], ["Patient aphasique", "Broca comprend : alternatives de réponse (doigts 1-2-3) ; Wernicke comprend mal : consignes simples, démonstration, noter les tests non réalisables."]], ["Situation", "Attitude attendue"]) +
        `<p><b>Pratique simulée GB (24/10/2024)</b> : la patiente jouée demandait « pourquoi il me fait faire ça ? », « pourquoi vous voulez toujours me pousser ? ». Leçon : <b>annoncer le but de chaque test</b>, demander la douleur avant de commencer, tenir compte des crampes et de la fatigue, ne pas mélanger les bilans.</p>` },
      { id: "pieges", titre: "Pièges fréquents à l'oral", src: ["isch0403", "nx_l09", "nx_1505", "nx_m3p", "nx_rapport"], html:
        `<ul><li>Tonus : nommer un <b>muscle</b> (biceps, rond pronateur, triceps sural), pas un mouvement ; articulaire : une <b>articulation</b>, pas un muscle.</li>` +
        `<li>Penser aux trois schémas spastiques, y compris un triceps brachial spastique.</li>` +
        `<li>Bilan sensitif : dire <b>où</b> le patient perd ses points et retester la zone ; ne pas oublier la paume et la plante du pied.</li>` +
        `<li>Testing analytique en pathologie centrale : à justifier (spasticité, cognitif, sensibilité le faussent).</li>` +
        `<li>Morpho-statique = bilan orthopédique : en neuro, on décrit les déformations dans le constat d'attitude.</li>` +
        `<li>Ne pas oublier : chutes, distance de marche, troubles vésico-sphinctériens, déglutition (textures), fatigue.</li>` +
        `<li>Rapport de stage corrigé : « préciser le côté de la lésion », « préciser si bilan actif ou passif », « préciser qu'on utilise l'échelle de Bobath », « citer un objectif concret ».</li>` +
        `<li>Pratique : jamais les mains sur un muscle spastique en travail actif ; jamais de traction sur le MS flasque ; jamais remettre un pusher droit en poussant sur son côté plégique.</li></ul>` }
    ],
    qcm: [
      q("nx_qe1", "grille", "Dans la grille neuro 2026-27, sur combien est notée l'épreuve ?", ["200"], ["100", "50", "20"], "nx_carte", "Grille officielle du cours 3 neuro, sur 200."),
      q("nx_qe2", "grille", "Quels postes pèsent 40 points dans la grille 2026-27 ? (plusieurs réponses)", ["Raisonnement clinique + choix des bilans", "Pratique des bilans", "Mise en œuvre du traitement"], ["Anamnèse", "Objectifs", "Posture et communication"], "nx_carte", "Anamnèse 20, objectifs 30, posture et communication 10, gestion du temps 20."),
      q("nx_qe3", "grille", "La gestion du temps est-elle notée dans la grille 2026-27 ?", ["Oui, sur 20 points"], ["Non, seulement le contenu compte", "Oui, sur 5 points", "Seulement en 2e session"], "nx_carte"),
      q("nx_qe4", "grille", "Dans l'ancienne fiche neuro sur 100, quelle partie pesait le plus ?", ["La pratique du traitement (/55)"], ["L'anamnèse (/5)", "Le choix des bilans (/5)", "Les objectifs (/5)"], "nx_grille"),
      q("nx_qe5", "grille", "En 1re session, comment est calculée la note de MSP ?", ["20 % rapport de stage + 80 % jury MSP"], ["50 % rapport + 50 % jury", "100 % jury MSP", "80 % rapport + 20 % jury"], "nx_fond", "En 2e session : 100 % jury."),
      q("nx_qe6", "grille", "Le rapport de stage fait au maximum :", ["2 faces, Arial 12, marges de 2,5 cm"], ["5 pages", "1 face recto", "Pas de limite si c'est pertinent"], "nx_fond"),
      q("nx_qe7", "deroule", "D'après le CR de l'oral du 22/10/2026, les réponses données à l'anamnèse :", ["Sont des indices à exploiter pour la suite"], ["Sont sans importance pour les bilans", "Doivent être recopiées sans commentaire", "Remplacent le bilan"], "nx_oral"),
      q("nx_qe8", "deroule", "Que se passe-t-il après tes objectifs à l'oral neuro ?", ["Le jury donne les axes de traitement, que tu mets en pratique"], ["L'examen est terminé", "Tu refais l'anamnèse", "Tu rédiges le rapport"], "nx_oral"),
      q("nx_qe9", "deroule", "Pour obtenir le résultat du bilan du tonus, tu demandes :", ["La cotation d'un muscle précis (ex. biceps)"], ["La cotation de « la flexion du coude »", "La cotation de « tout le MS »", "Le testing du muscle"], "isch0403", "Le tonus se teste sur un muscle ; l'articulaire sur une articulation."),
      q("nx_qe10", "deroule", "Un IMC adulte tombe à l'examen neuro. Comment le traiter ?", ["Comme un AVC, la symptomatologie étant donnée par les profs"], ["Il ne peut pas tomber", "Comme un Guillain-Barré", "Uniquement en kiné respiratoire"], "nx_1505", "Pas d'IMC enfant à l'examen."),
      q("nx_qe11", "deroule", "Le jury dit « montre-nous ». Que fait-il ?", ["Il te fait pratiquer le bilan ou l'exercice que tu viens de citer"], ["Il te demande de lire ta fiche", "Il te demande la référence scientifique", "Il te demande de passer au patient suivant"], "isch0403"),
      q("nx_qe12", "deroule", "Pour un patient BPCO à l'examen neuro, le bilan respiratoire :", ["N'est pas questionné en neuro mais est pertinent à citer"], ["Est interdit", "Doit être fait en entier (gazométrie)", "Remplace le bilan moteur"], "lise"),
      q("nx_qe13", "cas", "Lesquels figurent dans la liste « cas possibles » neuro du planning ? (plusieurs réponses)", ["AVC sensitif", "AVC chronique", "Troubles cognitifs"], ["Entorse de cheville", "Bronchiolite"], "nx_plan"),
      q("nx_qe14", "cas", "Quels cas d'AVC ont été vus en 2026-27 ? (plusieurs réponses)", ["AVC fronto-pariétal droit à J+90 avec capsulite", "AVC sylvien gauche à J+45"], ["AVC du tronc avec locked-in", "AVC cérébelleux pédiatrique"], "nx_carte"),
      q("nx_qe15", "raison", "D'après le condensé complet, quelle est la première chose à faire à l'examen ?", ["Situer la phase, puis la zone du cerveau touchée, puis les objectifs"], ["Lister tous les tests connus", "Commencer le traitement", "Demander la latéralité"], "nx_compl"),
      q("nx_qe16", "raison", "Bobath 2/2 partout, mais le patient fauche et chute. Attitude attendue :", ["Chercher plus loin (testing de Held, sensibilité)"], ["Conclure qu'il n'a pas de déficit", "Donner une tribune", "Arrêter le bilan"], "isch0403", "« Si défaut de marche et Bobath 2/2 partout : évaluer avec l'échelle de Held »."),
      q("nx_qe17", "raison", "Pour chaque exercice présenté, le jury attend (plusieurs réponses) :", ["Une version simplifiée et des progressions", "Les paramètres (séries, répétitions) et la sécurité"], ["Un seul exercice difficile", "Le nom de l'auteur de l'exercice"], "nx_l2311"),
      q("nx_qe18", "raison", "En pathologie centrale, « améliorer la force » se dit plutôt :", ["Améliorer la commande motrice (répétition du mouvement)"], ["Renforcement analytique contre résistance maximale", "Hypertrophie musculaire", "Testing quotidien"], "lise"),
      q("nx_qe19", "raison", "Selon le CR 2902, quand peut-on ajouter une charge chez un patient central ?", ["Quand le testing (Held) est à 4 ou 5"], ["Jamais", "Dès 0/5", "Seulement au MS"], "lise"),
      q("nx_qe20", "raison", "« On ne perd pas de temps à faire ce que le patient sait déjà faire » car :", ["Cela favorise le plateau et n'apporte rien"], ["C'est interdit par la grille", "Cela fatigue le kiné", "Cela augmente la spasticité"], "nx_m3t"),
      q("nx_qe21", "obj", "Quel objectif est bien formulé ?", ["Améliorer le verrouillage du genou gauche en charge"], ["Travailler le genou", "Faire du Bobath", "Faire des exercices de marche"], "nx_trame", "Jamais « travailler » ; un objectif est un résultat, pas un moyen."),
      q("nx_qe22", "obj", "La trame dit qu'un objectif doit être :", ["Positif"], ["Négatif (« ne pas »)", "Général, valable pour tous", "Formulé comme une technique"], "nx_trame"),
      q("nx_qe23", "obj", "Pourquoi lister des objectifs d'entretien (amplitudes, distance de marche) ?", ["Ce qui va bien peut se dégrader si on ne l'entretient pas"], ["Pour remplir la grille", "Parce qu'ils sont toujours prioritaires", "Ils ne sont pas utiles"], "nx_l0510"),
      q("nx_qe24", "obj", "Lequel est un objectif d'éducation pertinent chez un hémiparétique qui chute ?", ["Sensibiliser au risque de chute (animaux, tapis, luminosité, transferts)"], ["Prescrire un anticoagulant", "Supprimer la canne dès la 1re séance", "Interdire la marche"], "cr1211"),
      q("nx_qe25", "comm", "Un jeune paraplégique demande s'il va remarcher. Réponse attendue :", ["Ne pas faire de pronostic, demander ce que le médecin a dit, rester positif sans mentir"], ["« Non, c'est fini »", "« Oui, dans 3 mois »", "Changer de sujet"], "nx_m2"),
      q("nx_qe26", "comm", "Quelle formulation est conseillée ?", ["« Puis-je vous demander votre âge ? »"], ["« Vous avez quel âge ? »", "« Vous savez encore monter les escaliers ? »", "« Votre maison est adaptée ? »"], "nx_b1003"),
      q("nx_qe27", "comm", "Un patient AVC demande s'il peut refaire un AVC. Tu :", ["Expliques qu'on limite le risque par le suivi, les médicaments et les facteurs de risque"], ["Dis « non, impossible »", "Dis « oui, sûrement »", "Lui conseilles d'arrêter son traitement"], "nx_m2"),
      q("nx_qe28", "comm", "Patient démotivé en séance. Que NE faut-il PAS faire ?", ["Lui dire d'aller se reposer et de revenir quand ça ira mieux"], ["Discuter avec lui", "Adapter le programme", "Prioriser les exercices essentiels"], "nx_compl"),
      q("nx_qe29", "comm", "Avec un patient aphasique de Broca, pour le test des 3 positions :", ["Lui proposer de répondre avec les doigts (1, 2, 3)"], ["Ne pas faire le test, il ne comprend pas", "Lui demander de décrire la position", "Faire le test yeux ouverts"], "nx_l09", "Le Broca comprend mais s'exprime mal."),
      q("nx_qe30", "comm", "Avant un test, que dois-tu toujours faire ? (plusieurs réponses)", ["Demander s'il a mal quelque part", "Expliquer le but et la consigne"], ["Fermer les yeux du patient sans prévenir", "Stimuler le patient pour qu'il réussisse"], "nx_compl"),
      q("nx_qe31", "comm", "Un patient TC en amnésie post-traumatique : au début de chaque séance, tu :", ["Te présentes, donnes la date, l'heure et ce que vous allez faire"], ["Commences directement les exercices", "Lui demandes ton prénom", "Lui fais passer un MMSE à chaque fois"], "nx_compl"),
      q("nx_qe32", "pieges", "À l'examen, un bilan articulaire porte sur :", ["Une articulation (ex. articulation du coude)"], ["Un muscle (ex. biceps)", "Un schéma spastique", "Une chaîne musculaire"], "nx_l09"),
      q("nx_qe33", "pieges", "En neuro, les déformations orthopédiques (flessum, équin) se décrivent plutôt :", ["Dans le constat d'attitude"], ["Dans un bilan morpho-statique complet", "Dans le bilan cognitif", "Elles ne se décrivent pas"], "isch0403"),
      q("nx_qe34", "pieges", "Pic-touche à 6/10 au MI. Le correcteur reproche :", ["De ne pas avoir localisé la zone déficitaire et de ne pas avoir retesté la plante du pied"], ["D'avoir fait le test", "D'avoir comparé au côté sain", "D'avoir expliqué le test"], "isch0403"),
      q("nx_qe35", "pieges", "Quelles erreurs le jury sanctionne-t-il en pratique ? (plusieurs réponses)", ["Poser les mains sur un muscle spastique en travail actif", "Tirer sur le bras d'un hémiplégique flasque"], ["Expliquer la consigne avant l'exercice", "Mettre une chaise derrière le patient"], "nx_m3p")
    ],
    patients: [
      { id: "nx_pexam", nom: "M. V., 58 ans · hémiparésie droite (patient d'entraînement)", origine: "invente", src: "nx_carte", desc: "Patient inventé pour s'entraîner au déroulé : AVC sylvien gauche il y a 6 semaines, marche avec une canne simple à gauche.", attrs: { hemi: "D", aide: "canne", aideCote: "G", aphasie: true } }
    ],
    cas: [
      { id: "nx_casexam", origine: "invente", src: ["nx_oral", "nx_carte", "isch0403"], patient: "nx_pexam", titre: "Simulation : tes 40 minutes devant le jury",
        fiche: "Cas inventé pour s'entraîner au déroulé de l'oral, construit à partir des consignes de tes CR. M. V., 58 ans, AVC sylvien gauche il y a 6 semaines. Le jury te donne seulement cette ligne.",
        etapes: [
          { type: "lecture", titre: "Le cadre", html: `<p>Tu as une fiche d'une ligne. Les informations viendront de tes questions. Le jury note aussi le temps (20/200) et la communication (10/200).</p>` },
          { type: "choix", titre: "Premiers réflexes", consigne: "Coche ce que tu fais dans les premières minutes.", src: "nx_compl", items: [
            { t: "Situer la phase (6 semaines : probablement début de spasticité) et la zone (sylvien gauche : hémiparésie droite, aphasie possible)", ok: true, why: "C'est la « première chose à faire » selon ton condensé." },
            { t: "Poser des questions ouvertes, respectueuses, en regardant le patient", ok: true, why: "Posture et communication sont notées." },
            { t: "Demander la latéralité comme première question", ok: false, why: "Correction 25.04.03 : peu utile, on récupère au maximum quel que soit le côté." },
            { t: "Annoncer au patient combien de temps il mettra à récupérer", ok: false, why: "Pas de pronostic : rôle du médecin." }
          ] },
          { type: "choix", titre: "Pendant les bilans", consigne: "Le jury dit : « Le tonus ? ». Que réponds-tu ?", src: "isch0403", items: [
            { t: "« Je teste avec l'Ashworth le biceps, le rond pronateur, les fléchisseurs du poignet et des doigts, le triceps sural, les adducteurs, le quadriceps »", ok: true, why: "On nomme des muscles, en lien avec les schémas spastiques." },
            { t: "« Je teste la flexion du coude »", ok: false, why: "C'est un mouvement, pas un muscle." },
            { t: "« J'inhibe d'abord la spasticité pendant 5 minutes puis je teste »", ok: false, why: "CR 15/05/2025 : ne pas inhiber avant le bilan du tonus (cela le fausse)." },
            { t: "« Je pense aussi au triceps brachial (schéma à 15 %) »", ok: true, why: "Correction 25.04.03 : penser à tous les schémas." }
          ] },
          { type: "choix", titre: "Traitement", consigne: "Le jury choisit : « verrouillage du genou, 3 exercices ». Que fais-tu ?", src: "isch0403", items: [
            { t: "Présenter 3 exercices du plus simple au plus difficile, avec progression et sécurité", ok: true, why: "C'est exactement la demande du jury en 2024-25." },
            { t: "Commencer par un parcours de marche complet", ok: false, why: "Analytique d'abord, global ensuite ; ne pas aller trop vite." },
            { t: "Si le quadriceps est spastique à 2 ou plus, éviter le travail du quadriceps et le « shoot »", ok: true, why: "Pratique M3 : verrouillage travaillé seulement à Ashworth 0-1." },
            { t: "Lester la cheville d'emblée avec 3 kg", ok: false, why: "Commande motrice par répétition ; charge seulement si Held 4-5." }
          ] }
        ] }
    ]
  };

  // ═════════════ FICHE 2 : L'ANAMNÈSE NEURO ═════════════
  const fAnam = {
    id: "nx_anamnese", cell: "neuro", titre: "Anamnèse en neurologie (dont AVC)", court: "Anamnèse neuro", statut: "cours",
    resume: [
      "Une belle ligne du temps : premiers symptômes, prise en charge (délai, thrombolyse, service, durée), évolution datée, état antérieur.",
      "Ne pas oublier : chutes (cause, temps au sol, relevé), distance de marche, aides techniques, habitation, entourage, AVJ, hygiène de vie (textures, hydratation), sommeil, fatigue, sphincters, objectifs.",
      "Chaque question a une justification : risque de chute, objectif du patient, orientation des bilans, éducation.",
      "Les antécédents se demandent avec leurs dates (effets secondaires récents, risque de récidive)."
    ],
    pro: [
      { id: "principes", titre: "Principes", src: ["nx_carte", "isch0403", "nx_anam", "lise"], html:
        `<ul><li>Ce n'est pas un ordre obligatoire (fiche 1bis) mais il faut <b>structurer par priorités</b> et construire une <b>ligne du temps</b> (correction 25.04.03).</li>` +
        `<li>Demander l'<b>état antérieur</b> et l'<b>évolution</b> depuis l'accident ; poser les questions sur « avant » à l'imparfait.</li>` +
        `<li>Les antécédents se demandent <b>avec leurs dates</b> : s'ils sont récents, leurs effets (fatigue…) influencent la prise en charge ; après un cancer, le risque de récidive reste élevé pendant 10 ans (CR 2902).</li>` +
        `<li>Les réponses sont des <b>indices</b> : une douleur citée en passant (orteil, épaule) doit être investiguée dans le bilan.</li>` +
        `<li>Questions larges possibles, mais le but est de <b>visualiser</b> le patient dans sa vie (autonomie, escaliers, salle de bain).</li></ul>` },
      { id: "liste", titre: "Liste des questions neuro et leur justification", src: ["nx_synth", "nx_anam", "isch0403", "nx_b1003"], html:
        T([["Âge, taille, poids, BMI, variation de poids", "Facteurs de risque, dénutrition (perte de 5 % = alerte, 10 % = grave), objectifs adaptés à l'âge"],
          ["Diagnostic, histoire : premiers symptômes, chute lors de l'accident, délai de prise en charge", "Gravité, pronostic, lésions associées (choc contre un radiateur)"],
          ["Thrombolyse, thrombectomie ? Service (urgences, soins intensifs, neuro aiguë) et durée", "Pronostic, sévérité, parcours"],
          ["Évolution datée, kiné et autres intervenants (ergo, logo, neuropsy, diététicien)", "Ligne du temps, cohérence du plan pluridisciplinaire"],
          ["Antécédents datés (HTA, diabète, FA, BPCO, cancer, chirurgie), AVC antérieurs", "Facteurs de risque, comorbidités, contre-indications à l'effort"],
          ["Médication (anticoagulant, antispastique, antidépresseur, horaires)", "Risque hémorragique en cas de chute, effets sur la vigilance et la fatigue"],
          ["Examens complémentaires (scanner, IRM, scintigraphie)", "Territoire, œdème, suspicion d'algodystrophie"],
          ["Chutes : circonstances, cause, temps au sol, relevé seul ou non, fréquence", "Risque de chute, objectif « relevé du sol »"],
          ["Distance de marche, pauses, pourquoi il s'arrête ; aides techniques avant et maintenant", "Niveau fonctionnel, endurance ; aide utilisée ou non (et pourquoi)"],
          ["Habitation : étages, escaliers, rampe, salle de bain (baignoire ou douche), tapis, jardin", "Risque de chute, objectif (escaliers), retour à domicile"],
          ["Entourage : conjoint autonome ? visites ? aides à domicile ?", "Possibilité de retour, éducation de l'aidant"],
          ["AVJ, conduite, profession (aménagements), loisirs, sport, animaux", "Objectifs concrets et motivation ; animal = sorties mais risque de chute"],
          ["Hygiène de vie : alimentation (textures, fausses routes), hydratation, tabac (paquets-années), alcool", "Déglutition, facteurs de risque, éducation"],
          ["Sommeil, siestes, fatigue (quand, combien)", "Fatigue normale ou pathologique, planification des séances"],
          ["Troubles vésico-sphinctériens, sonde", "Épine irritative, infection urinaire, hygiène"],
          ["Connaissance de la maladie, attitude, objectifs du patient", "Adhésion, objectifs partagés"]], ["Question", "Pourquoi"]) },
      { id: "avc", titre: "Spécifique à l'AVC", src: ["crC", "isch0403", "lise", "nx_synth"], html:
        `<p><b>Liste de Mme Delobel</b> (AVC sylvien) : quand ? premiers symptômes ? chute (combien de temps au sol, relevé avec ou sans aide, séquelles) ? prise en charge rapide ? thrombolyse ou thrombectomie ? service d'arrivée et durée de séjour ? évolution avec dates ? prise en charge pluridisciplinaire ?</p>` +
        `<p><b>Correction du cas 25.04.03</b> (AVC ischémique droit il y a 12 ans) : demander s'il a été thrombolysé, dans quel service il a été pris en charge, s'il a eu une scintigraphie (suspicion d'algodystrophie), s'il chute (oubli de l'étudiant), les textures de son alimentation (fausses routes), s'il travaille encore et si son travail a été aménagé, son traitement kiné antérieur, la conduite, le moral, et pourquoi la marche s'est dégradée (« la canne ne suffit plus : creuser pourquoi »).</p>` +
        `<p><b>AVC cérébelleux</b> (pour mémoire, détaillé dans sa fiche) : nausées, vomissements, chutes, tremblements à l'effort.</p>` +
        W("La latéralité : la correction 25.04.03 juge la question peu utile ; d'autres supports la demandent (aphasie, AVJ). Voir la remarque « latéralité » déjà listée dans l'application.") },
      { id: "justif", titre: "Justifications utiles (fiche 1bis)", src: ["nx_anam"], html:
        `<ul><li><b>Poids</b> : surtout la variation et sa cause ; dénutrition fréquente à l'hôpital (perte de masse musculaire), perte inexpliquée = drapeau rouge.</li>` +
        `<li><b>Aides techniques</b> : l'utilise-t-il ? dedans, dehors ? correctement réglée ? par peur d'appuyer (kinésiophobie) ? « la tribune dans le placard » est typique de la personne âgée.</li>` +
        `<li><b>Habitation</b> : facteur de risque de chute et source d'objectifs (franchir un escalier).</li>` +
        `<li><b>Conduite</b> : pourquoi ne conduit-il plus ? transitoire ? autonomie, prévention, assurances.</li>` +
        `<li><b>Hydratation</b> : repère général 1,5 L par jour ; signes de déshydratation (soif, bouche sèche, vertiges, urines foncées, pli cutané).</li>` +
        `<li><b>Sommeil</b> : réparateur ? levers nocturnes ? un mauvais sommeil favorise la douleur chronique et la fatigue ; conseils d'hygiène du sommeil.</li>` +
        `<li><b>Tabac</b> : en paquets-années, sevrage (le kiné peut prescrire des substituts nicotiniques selon la fiche).</li>` +
        `<li><b>Animal</b> : capacité physique (promenades), motivation, mais facteur de risque de chute.</li></ul>` },
      { id: "pieges", titre: "Pièges de l'anamnèse", src: ["isch0403", "lise", "nx_b1003", "nx_carte"], html:
        `<ul><li>Oublier les <b>chutes</b> et la <b>distance de marche</b> (« poser absolument la question »).</li>` +
        `<li>Ne pas dater les antécédents.</li><li>Demander « votre maison est-elle adaptée ? » (dramatisant) au lieu de questions concrètes (accessibilité, tapis, douche ou baignoire).</li>` +
        `<li>Ne pas creuser une plainte (« la canne ne suffit plus »).</li><li>Oublier la déglutition et les textures, les sphincters, la fatigue.</li>` +
        `<li>Écrire en même temps que le patient parle, sans le regarder.</li></ul>` +
        W("Le moral : la carte MSP dit de ne pas le demander en anamnèse (cela relève du bilan) sauf traitement antidépresseur ; la correction 25.04.03 le demande. Remarque déjà listée dans l'application.") }
    ],
    qcm: [
      q("nx_qa1", "principes", "Que demande la correction 25.04.03 pour structurer l'anamnèse ?", ["Une belle ligne du temps"], ["Un ordre alphabétique", "Commencer par les loisirs", "Ne poser que des questions fermées"], "isch0403"),
      q("nx_qa2", "principes", "Pourquoi demander la date des antécédents ? (plusieurs réponses)", ["Un antécédent récent peut avoir des effets (fatigue) sur la prise en charge", "Après un cancer, le risque de récidive reste élevé plusieurs années"], ["Pour l'administration uniquement", "Ce n'est pas utile en neuro"], "lise"),
      q("nx_qa3", "principes", "Le patient signale en passant une douleur à l'orteil. Tu :", ["L'investigues dans le bilan de la douleur"], ["L'ignores car il vient pour son AVC", "Le renvoies chez le podologue sans bilan", "Lui donnes un antalgique"], "isch0403"),
      q("nx_qa4", "liste", "Une perte de poids de 10 % est :", ["Grave (5 % = alerte)"], ["Normale après un AVC", "Sans importance", "Une alerte légère"], "nx_anam"),
      q("nx_qa5", "liste", "Pourquoi demander la médication anticoagulante ? (plusieurs réponses)", ["Une chute peut entraîner une hémorragie grave", "Hématomes faciles à surveiller"], ["Pour adapter la cotation d'Ashworth", "Parce qu'elle supprime la spasticité"], "nx_m2"),
      q("nx_qa6", "liste", "Quelles informations demander sur une chute ? (plusieurs réponses)", ["Cause et circonstances", "Temps passé au sol", "Relevé seul ou avec aide"], ["La couleur du sol", "Le nom du médecin des urgences"], "crC"),
      q("nx_qa7", "liste", "Pourquoi demander si le patient a des animaux ?", ["Motivation et sorties, mais aussi risque de chute"], ["Risque d'allergie au matériel", "Pour savoir s'il peut faire de l'hippothérapie", "Ce n'est jamais utile"], "nx_anam"),
      q("nx_qa8", "liste", "Les textures de l'alimentation se demandent pour :", ["Dépister un trouble de la déglutition et un risque de fausse route"], ["Calculer le BMI", "Connaître ses goûts", "Adapter la cotation de Bobath"], "isch0403"),
      q("nx_qa9", "liste", "Quelle formulation de la consommation de tabac est attendue ?", ["En paquets-années"], ["« Un peu »", "En euros par mois", "En nombre d'allumettes"], "nx_anam"),
      q("nx_qa10", "liste", "Pourquoi demander les troubles vésico-sphinctériens ?", ["Infection urinaire = épine irritative qui augmente la spasticité"], ["Pour choisir l'orthèse", "Pour la cotation de Tinetti", "Ce n'est pas du ressort du kiné"], "isch0403"),
      q("nx_qa11", "liste", "La distance de marche se demande :", ["Toujours : combien, avec quelles pauses, pourquoi il s'arrête"], ["Seulement en gériatrie", "Seulement si le patient a une canne", "Jamais, on la mesure"], "nx_b1003"),
      q("nx_qa12", "avc", "Pourquoi demander si le patient a été thrombolysé ?", ["Information sur la gravité et le pronostic de récupération"], ["Pour savoir s'il peut faire du vélo", "Pour coter le Glasgow", "Pour choisir Bobath ou Perfetti"], "isch0403"),
      q("nx_qa13", "avc", "La liste de Mme Delobel pour l'AVC sylvien comprend (plusieurs réponses) :", ["Le service d'arrivée et la durée de séjour", "La chute lors de l'AVC et le relevé", "La prise en charge pluridisciplinaire"], ["La pointure de chaussure", "Le groupe sanguin"], "crC"),
      q("nx_qa14", "avc", "Patient AVC il y a 12 ans dont la marche se dégrade. La correction demande de :", ["Creuser pourquoi la canne ne suffit plus"], ["Ne rien demander, c'est normal", "Lui donner une tribune", "Passer directement aux bilans"], "isch0403"),
      q("nx_qa15", "avc", "Pourquoi demander une éventuelle scintigraphie ?", ["Elle confirme une suspicion d'algodystrophie"], ["Elle montre la spasticité", "Elle mesure la force", "Elle remplace l'IRM"], "isch0403"),
      q("nx_qa16", "avc", "Selon la correction 25.04.03, la latéralité est :", ["Peu intéressante : on récupère au maximum quel que soit le côté"], ["La question la plus importante", "Obligatoire en premier", "Interdite par la grille"], "isch0403"),
      q("nx_qa17", "justif", "« La tribune est dans le placard » chez une personne âgée signifie :", ["L'aide technique n'est pas utilisée : il faut savoir pourquoi"], ["Qu'elle marche parfaitement", "Qu'elle a perdu sa tribune", "Que la tribune est cassée"], "nx_anam"),
      q("nx_qa18", "justif", "Quel repère d'hydratation donne la fiche 1bis ?", ["1,5 L d'eau par jour (indicatif)"], ["0,5 L par jour", "5 L par jour", "Aucun repère"], "nx_anam"),
      q("nx_qa19", "justif", "Signes de déshydratation (plusieurs réponses) :", ["Urines foncées", "Pli cutané qui revient lentement", "Bouche sèche"], ["Hypersudation", "Urines abondantes et claires"], "nx_anam"),
      q("nx_qa20", "justif", "Pourquoi demander l'habitation ? (plusieurs réponses)", ["Évaluer le risque de chute", "Fixer un objectif (escaliers)"], ["Connaître la valeur du bien", "Choisir l'échelle d'Ashworth"], "nx_anam"),
      q("nx_qa21", "pieges", "Quelle question est jugée maladroite dans le CR 2902 ?", ["« Votre maison est-elle adaptée ? »"], ["« Avez-vous des escaliers ? »", "« Avez-vous une douche ou une baignoire ? »", "« Avez-vous des tapis ? »"], "lise"),
      q("nx_qa22", "pieges", "Quels oublis sont reprochés dans les corrections ? (plusieurs réponses)", ["Les chutes", "La distance de marche"], ["La couleur préférée", "Le signe astrologique"], "isch0403"),
      q("nx_qa23", "pieges", "Écrire pendant que le patient parle, sans le regarder :", ["Est déconseillé : écouter d'abord, face au patient"], ["Est recommandé pour gagner du temps", "Est obligatoire", "N'a pas d'importance"], "nx_b1003"),
      q("nx_qa24", "liste", "Pourquoi demander l'état du conjoint ?", ["Savoir s'il peut aider au retour à domicile"], ["Pour l'inclure dans le bilan moteur", "Ce n'est pas pertinent", "Pour coter le Barthel du conjoint"], "nx_synth"),
      q("nx_qa25", "liste", "Les chutes sont « régulières » surtout dans quelles pathologies selon la synthèse ?", ["Cérébelleux et SEP"], ["Paraplégie complète", "Guillain-Barré en réanimation", "AVC du tronc avec locked-in"], "nx_synth", "Chez le para ou l'AVC, la chute est plutôt liée à l'accident."),
      q("nx_qa26", "liste", "La fatigue se questionne pour (plusieurs réponses) :", ["Distinguer fatigue normale et pathologique", "Planifier les séances au bon moment"], ["Coter la spasticité", "Choisir le diapason"], "nx_synth")
    ],
    patients: [
      { id: "nx_panam", nom: "Mme B., 63 ans · AVC sylvien droit J+10 (cas d'entraînement)", origine: "invente", src: "nx_synth", desc: "Hémiplégie gauche, regard dévié à droite, au fauteuil, sous anticoagulant pour une fibrillation auriculaire.", attrs: { hemi: "G", regard: "D", aide: "fauteuil", deglut: true } }
    ],
    cas: [
      { id: "nx_casanam", origine: "invente", src: ["crC", "nx_synth", "isch0403"], patient: "nx_panam", titre: "Anamnèse d'un AVC sylvien droit à J+10",
        fiche: "Cas inventé pour s'entraîner à l'anamnèse, construit à partir des listes de questions de tes cours. Mme B., 63 ans, AVC sylvien droit il y a 10 jours, en service de neurologie aiguë.",
        etapes: [
          { type: "anamnese", titre: "Anamnèse", consigne: "Choisis tes questions dans l'ordre où tu les poserais (5 min).", items: [
            { q: "Que s'est-il passé ? Quand, quels premiers symptômes ?", p: 1, r: "Il y a 10 jours au petit-déjeuner : bras gauche lourd, bouche de travers ; elle est tombée de sa chaise." },
            { q: "Combien de temps au sol ? Relevée comment ?", p: 1, r: "Quelques minutes, relevée par son mari ; hématome à la hanche gauche." },
            { q: "Prise en charge : délai, thrombolyse, service, durée ?", p: 1, r: "Urgences en 1 h, thrombolysée, 3 jours en unité neurovasculaire puis neurologie." },
            { q: "Antécédents datés et médication ?", p: 1, r: "Fibrillation auriculaire depuis 2019 sous anticoagulant ; HTA." },
            { q: "État antérieur : marche, aides, autonomie ?", p: 1, r: "Autonome, marchait 1 h par jour avec son chien, sans aide." },
            { q: "Habitation, escaliers, salle de bain ?", p: 2, r: "Maison, chambre à l'étage (14 marches, une rampe à droite en montant), douche à l'italienne." },
            { q: "Entourage et aides ?", p: 2, r: "Mari de 66 ans, en bonne santé ; fille à 10 km." },
            { q: "Alimentation : textures, fausses routes ?", p: 1, r: "Repas mixés depuis l'AVC ; elle tousse parfois en buvant." },
            { q: "Sommeil, fatigue ?", p: 2, r: "Dort mal à l'hôpital, très fatiguée l'après-midi." },
            { q: "Sphincters, sonde ?", p: 2, r: "Sonde retirée hier." },
            { q: "Loisirs, profession, conduite ?", p: 3, r: "Retraitée (comptable), jardin, conduisait." },
            { q: "Ses objectifs ?", p: 1, r: "« Rentrer chez moi et promener mon chien. »" },
            { q: "Quel est votre signe astrologique ?", p: 3, r: "Question inutile : elle fait perdre du temps." }
          ] },
          { type: "choix", titre: "Ce que tu en retires", consigne: "Coche les conclusions justifiées par l'anamnèse.", src: "nx_synth", items: [
            { t: "Anticoagulant + chute à l'AVC : prévention des chutes prioritaire", ok: true, why: "Une chute sous anticoagulant peut être grave." },
            { t: "Toux en buvant + repas mixés : surveiller la déglutition et le risque de pneumonie d'inhalation", ok: true, why: "Signal d'alerte de fausse route." },
            { t: "Escaliers à la maison : objectif « monter et descendre avec la rampe » à long terme", ok: true, why: "Les escaliers sont une condition des sorties de week-end." },
            { t: "Fatigue l'après-midi : planifier les séances le matin", ok: true, why: "Adapter la séance à la fatigue." },
            { t: "Elle est autonome, inutile de faire un bilan de l'équilibre", ok: false, why: "Il s'agit de l'état ANTÉRIEUR, pas de l'état actuel." }
          ] }
        ] }
    ]
  };

  // ═════════════ FICHE 3 : LES BILANS NEURO ═════════════
  const fBil = {
    id: "nx_bilans", cell: "neuro", titre: "Bilans neuro : ordre, tonus, moteur, sensibilité, postural, marche", court: "Bilans neuro", statut: "cours",
    resume: [
      "Ordre type : constat, cognitif, douleur, fatigue, trophique, motricité spontanée, articulaire (passif), tonus, sensibilité, moteur (Bobath), postural, transferts, équilibre, marche.",
      "Tonus : Ashworth (vitesse antigravitaire) et Tardieu (3 vitesses) sont complémentaires ; on teste un muscle, 2 à 3 fois maximum, sans inhiber avant.",
      "Moteur central : Bobath 0-1-2 (commande, pas force), complété par Held si Bobath 2/2 ; pas de testing analytique sauf blessé médullaire (ASIA) ou absence de spasticité.",
      "Sensibilité : expliquer yeux ouverts, tester yeux fermés, 10 essais par zone, dire où les points sont perdus ; marche : cotation 0-1-2 de chaque défaut + 14 m, 2MWT, TUG, Berg ou Tinetti."
    ],
    pro: [
      { id: "ordre", titre: "Ordre et logique des bilans", src: ["nx_synth", "crC", "isch0403", "nx_l09", "nx_1505"], html:
        `<p><b>Ordre de Mme Delobel (AVC sylvien)</b> : constat d'attitude, psycho-cognitif, douleur, fatigue, trophi-cutané, motricité spontanée, articulaire, tonus, moteur, sensitif, transferts (sécuritaires ?), postural, marche.</p>` +
        T([["Constat d'attitude", "Faciès, installation (coussins, gouttière, écharpe, orthèse), arrive comment, schéma spastique, regard dévié, syncinésies globales quand il bâille, rit ou tousse"],
          ["Cognitif", "Orientation, compréhension, aphasie ou dysarthrie, héminégligence (cloches, bissection), MMSE si justifié"],
          ["Douleur", "À quoi s'attendre : épaule (subluxation, tendinite du long biceps, SDRC), points d'appui, spasticité, douleur thalamique ; EVA, type, horaire, aggravation, soulagement, évolution"],
          ["Trophique", "Œdème de la main, signes d'algodystrophie, rougeurs (début d'escarre), hématomes (se cogne ? négligence ?), TVP selon la médication"],
          ["Motricité spontanée", "« Montrez-moi ce que vous savez faire » : utile en chambre ; inutile si le patient arrive en marchant"],
          ["Articulaire", "En passif, de proximal à distal, jusqu'aux doigts et orteils, comparé au côté sain, dossier à 30°"],
          ["Tonus", "Ashworth et Tardieu sur les muscles des schémas spastiques"],
          ["Sensibilité", "Superficielle, profonde, thermique, discriminative"],
          ["Moteur", "Bobath MS et MI ; Held si besoin"],
          ["Postural, transferts", "Assis puis debout (cotation), transferts du lit au fauteuil, relevé du sol"],
          ["Équilibre, marche", "Romberg, unipodal, poussées, double tâche ; défauts de marche 0-1-2 ; 14 m, 2MWT, TUG, Berg, Tinetti"]], ["Bilan", "Contenu"]) +
        W("Les supports se contredisent sur l'ordre : sensibilité APRÈS articulaire et tonus (25.04.03) mais AVANT le bilan moteur (cours 1) ; articulaire avant tonus, souvent combinés en passif. Retiens : articulaire, tonus, sensibilité, moteur.") +
        `<p>Le bilan respiratoire se fait « dès que le patient est sur la table » chez l'alité (synthèse) ; il se cite surtout en phase aiguë ou chez un BPCO.</p>` },
      { id: "tonus", titre: "Tonus : Ashworth, Tardieu, schémas spastiques", src: ["nx_1505", "nx_tonus", "nx_l0510", "nx_m3t", "nx_l1210"], html:
        `<p><b>Règles</b> : patient installé (décubitus, dossier à 30°, position précisée pour la reproductibilité) ; mobilisation dans toute l'amplitude à <b>vitesse antigravitaire</b> ; 2 à 3 fois maximum ; on va vers l'étirement du muscle testé ; on peut toucher la paume en passif (pas en actif : grasping). <b>Ne pas inhiber la spasticité avant</b> (CR 15/05/2025).</p>` +
        T([["0", "Pas d'augmentation du tonus"], ["1", "Résistance minime en fin de mouvement (accrochage)"], ["1+", "Accrochage puis résistance minime sur moins de la moitié restante de l'amplitude"], ["2", "Résistance sur toute l'amplitude, mobilisation encore facile, amplitude complète"], ["3", "Augmentation considérable, mobilisation passive difficile"], ["4", "Segment fixé en flexion ou en extension"]], ["Ashworth modifiée", "Description"]) +
        `<p><b>Tardieu</b> : sensibilité de la réponse à la <b>vitesse</b> : V1 lente, V2 antigravitaire, V3 « rapide rapide ». Cotation : 0 pas de résistance ; 1 accrochage discret à un angle précis ; 2 arrêt net puis relâchement ; 3 clonus épuisable (&lt; 10 s) ; 4 clonus inépuisable (&gt; 10 s). En pratique : tester en V2 ; si cotation faible, V3 pour chercher la moindre spasticité ; si cotation élevée, V1.</p>` +
        W("« Spastique en V1 = rétraction » est une hypothèse, pas un fait établi (CR 15/05/2025).") +
        T([["MS 80 %", "Épaule antépulsion + adduction + RI (grand pectoral, grand rond, grand dorsal), coude fléchi (biceps), pronation (rond pronateur), poignet fléchi et en inclinaison ulnaire, doigts fléchis, scapula en sonnette interne (rhomboïdes)"], ["MS 15 %", "Idem mais coude en EXTENSION (triceps brachial) et poignet en extension"], ["MS 5 %", "Épaule abduction + RE + rétropulsion, coude fléchi, supination, doigts fléchis, rhomboïdes"], ["MI 80 %", "Hanche extension + adduction + RI (grand fessier, adducteurs), genou en extension (quadriceps), varus équin (triceps sural, tibial postérieur)"], ["MI 20 %", "Hanche flexion (psoas) + adduction + RI, genou fléchi (ischio-jambiers), varus équin"]], ["Schéma", "Muscles"]) +
        `<p>Muscles à énoncer : les 3 grands + petit pectoral (en RE1, RE2, RE3), biceps, rond pronateur, fléchisseurs du poignet et des doigts, grand fessier, adducteurs, quadriceps, triceps sural, soléaire, fléchisseurs des orteils. Facteurs qui augmentent la spasticité : position, douleur, fatigue, effort, <b>épine irritative</b> (escarre, infection urinaire, ongle incarné).</p>` +
        `<p>Hypotonie : pas d'échelle, on note légère, modérée ou sévère. Chez un flasque, un début de spasticité peut apparaître en fin d'amplitude : vérifier en Tardieu (vitesse rapide).</p>` },
      { id: "moteur", titre: "Bilan moteur : Bobath, Held, syncinésies", src: ["nx_l0510", "nx_l09", "nx_l1210", "nx_1505", "nx_rapport"], html:
        `<p><b>Pourquoi pas de testing</b> en pathologie centrale : spasticité et flaccidité faussent la cotation, ainsi que l'héminégligence, les troubles cognitifs et sensitifs ; le problème est la <b>commande</b>, pas la force. Exceptions : blessé médullaire (ASIA), patient sans trouble du tonus.</p>` +
        `<p><b>Règles Bobath</b> : patient jamais complètement couché (dossier 10 à 30°), mis en position d'inhibition avant, <b>on ne stimule jamais pendant le bilan</b> ; on cote l'amplitude, pas la durée de tenue. Cotation : 0 = impossible ; 1 = difficile ou amplitude incomplète ; 2 = amplitude complète.</p>` +
        T([["Stabilisation d'épaule", "Pousser la main vers le plafond puis circumductions, coude tendu"], ["Stabilisation du coude", "Maintenir le verrouillage quand on lâche le coude (garder l'appui à la main)"], ["Pro-supination", "Bras le long du corps : seul mouvement analytique"], ["Préhension globale", "Balle de tennis : 0 ne prend pas ; 1 la lâche trop tôt (flasque) ou ne sait pas la lâcher (spastique) ; 2 prend et lâche sur demande"], ["Préhension fine", "Si globale ≥ 1 : balle de ping-pong du pouce à l'auriculaire et retour ; 1 = va vers la main externe mais ne revient pas"]], ["MS", "Test"]) +
        T([["Stabilisation latérale de hanche", "Genou fléchi, pied sur la table : 0 le genou tombe en dehors ; 2 tient dans l'axe"], ["Stabilisation antéro-postérieure", "Écraser le poing sous la fesse ; pont bilatéral (1 = asymétrique) ; pont + lever la jambe saine"], ["Verrouillage du genou", "Écraser un coussin, coussin sous le genou ; pas testé si quadriceps spastique ≥ 2 ; 1+ = complet sans résistance"], ["Flexion du genou", "Glisser le talon vers la fesse (testée chez tous)"], ["Flexion dorsale", "Genou fléchi pour inhiber, tirer les orteils"], ["Éversion", "0 = pied en inversion (orthèse nécessaire) ; 1 = neutre ; 2 = éversion"]], ["MI", "Test"]) +
        `<p><b>Held</b> : même cotation 0-5 que le testing, avec position et facilitations ; à utiliser quand le Bobath est à 2/2 mais que la clinique reste anormale (fauchage, chutes).</p>` +
        `<p><b>Syncinésies</b> : pas de bilan propre, on dit ce qu'on observe. Globales (toux, rire, effort) : réflexes, flexion du MS et extension du MI, annoncent le schéma spastique. De coordination : pendant le mouvement volontaire (lever le bras fléchit le coude). D'imitation : citées seulement dans le condensé M2.</p>` +
        `<p>Compléments fonctionnels MS : Box and Block, Nine Hole Peg (si préhension fine possible), Purdue Pegboard, main-bouche, main-tête, main-nuque.</p>` },
      { id: "sensi", titre: "Sensibilité : superficielle, profonde, discriminative", src: ["nx_l0510", "nx_l2504", "nx_l09", "nx_1505", "nx_m2"], html:
        `<p><b>Avant de tester</b> : état cognitif, compréhension, héminégligence (montrer son « droit devant »), anosognosie. Installation confortable, semi-assis.</p>` +
        `<ol><li><b>Expliquer</b> (« je vais piquer, toucher ou ne rien faire »), en montrant.</li><li>Essai <b>yeux ouverts</b> pour vérifier la compréhension.</li><li><b>Yeux fermés</b> : 10 essais par zone (main, avant-bras, bras ; pied, jambe, cuisse), demander à chaque fois « que sentez-vous ? », aller jusqu'au bout des phalanges, paume et plante comprises.</li><li>Dire <b>où</b> les points sont perdus, affiner la zone (9/10 avec erreur au 2e doigt : retester tout le 2e doigt), comparer au côté sain (8/10 peut être un défaut d'attention).</li></ol>` +
        `<p><b>Pique-touche</b> : pointe fine (porte-mine), piquer très brièvement, toucher en effleurant. <b>Thermique</b> : utile chez l'héminégligent (bras posé sur une plaque chauffante). <b>Discrimination de 2 points</b> : deux pointes en même temps, même pression ; pas utile si la superficielle est très altérée.</p>` +
        `<p><b>Profonde</b> : test des 3 positions (statesthésie) : montrer les 3 positions yeux ouverts, puis 10 essais yeux fermés, même prise, sans frottement des vêtements, « noyer le poisson » par des mouvements parasites ; si 5/5, compliquer (positions intermédiaires, petites articulations, réglettes dans la pince). Kinesthésie (sens du mouvement), test de symétrie (reproduire avec le côté sain), préhension aveugle du pouce, bras tendus, Romberg.</p>` +
        T([["Superficielle", "Du distal au proximal (CR 15/05/2025 : si rien en proximal, rien en distal) ; en aigu, on peut commencer en proximal (2504) ; même bon en distal, vérifier le proximal"], ["Profonde", "Pas de règle : un trouble proximal peut exister sans trouble distal ; idéalement en actif si la motricité le permet"]], ["Sens du test", "Règle"]) +
        W("Pièges : le Wernicke ne comprend pas (noter « non réalisable » sans conclure qu'il n'a pas de trouble) ; l'héminégligent SURESTIME ses troubles sensitifs ; ne tester que le côté atteint chez l'héminégligent (le côté sain sert à expliquer).") },
      { id: "postural", titre: "Postural, transferts, équilibre", src: ["nx_l09", "nx_l1210", "nx_equi", "nx_transf"], html:
        T([["0", "Ne tient pas du tout → table de verticalisation"], ["1", "Tient avec une aide → miroir"], ["2", "Tient seul mais fragile → cônes, déstabilisations"], ["3", "Résiste aux poussées → aller plus loin (yeux fermés, mouvements de tête)"]], ["Station assise", "Signification"]) +
        T([["0", "Ne tient pas debout"], ["1", "Avec aide (kiné ou canne)"], ["2", "Seul mais précaire, surtout sur la jambe saine"], ["3", "Seul en appui sur les deux jambes"], ["4", "Résiste aux poussées"]], ["Station debout (si assis ≥ 1)", "Signification"]) +
        `<p><b>Transferts</b> : « montrez-moi comment vous faites » ; peu aider pendant le bilan ; vérifier d'abord le verrouillage du genou ; coter seul, sécurité, reprises, appui des MS, orthostatisme, dyspnée, douleur. <b>Équilibre</b> : Romberg (proprioceptif : oscillations immédiates multidirectionnelles ; vestibulaire : retardées et latéralisées), base spontanée puis réduite, yeux ouverts puis fermés, poussées, double tâche, unipodal sans les bras (au moins 5 s), Berg.</p>` },
      { id: "marche", titre: "Marche : défauts, causes, tests", src: ["nx_l09", "nx_l1210", "nx_marche", "nx_tgn", "nx_berg", "nx_tinetti"], html:
        `<p>Avant de mettre debout : tonus postural assis, motricité, stabilité en décharge ; demander s'il a déjà marché, avec qui, quelle distance ; commencer dans les barres parallèles.</p>` +
        T([["Maintien du bassin", "Grand fessier (instabilité postérieure, boiterie de salutation) ou moyen fessier (latérale)"], ["Fauchage", "Ischio-jambiers et psoas déficitaires, ou spasticité du quadriceps et des adducteurs"], ["Croisement de la ligne médiane", "Spasticité des adducteurs, ou patient qui lance sa jambe"], ["Contrôle du genou", "Déficit de commande du quadriceps (passe à travers), recurvatum"], ["Steppage", "Tibial antérieur déficitaire, triceps sural spastique (varus équin), éverseurs déficitaires"], ["Longueur du pas", "Mauvais transfert du poids sur le côté atteint : le pied sain reste derrière ou est ramené à côté"], ["Dissociation des ceintures", "Manque de motricité du MS"], ["Demi-tour", "Transfert du poids et motricité"]], ["Défaut", "Cause à chercher"]) +
        `<p>Chaque défaut se cote <b>0-1-2</b> (voir le test « cotation des défauts de marche »).</p>` +
        T([["14 m", "Temps + nombre de pas, 3 essais, meilleur gardé ; &lt; 0,8 m/s = risque de dépendance et de chute ; préféré au 10 m en neuro"], ["2MWT", "Endurance, préféré au 6MWT en neuro"], ["TUG", "&lt; 10 s normal ; 10-20 s acceptable ; &gt; 20 s risque de chute"], ["Berg /56", "AVC : seuil 45 ; ≤ 40 risque de chute de près de 100 % ; MDC 3 points chez l'AVC"], ["Tinetti /28", "&lt; 26 problème ; &lt; 19 risque de chute × 5"], ["Barthel", "Autonomie AVJ (seuils de retour à domicile)"]], ["Test", "Repères"]) +
        `<p>Double tâche (parler, calcul, fluence verbale, obstacles) : la marche de la vie quotidienne est une double tâche. Noter les conditions du test (aide, orthèse, chaussures, intérieur ou extérieur) pour comparer.</p>` }
    ],
    qcm: [
      q("nx_qb1", "ordre", "Selon Mme Delobel, quel bilan vient juste après le tonus dans l'AVC sylvien ?", ["Le moteur"], ["Le constat d'attitude", "L'anamnèse", "La marche"], "crC"),
      q("nx_qb2", "ordre", "La motricité spontanée est inutile quand :", ["Le patient arrive en marchant"], ["Le patient est en chambre", "On ne sait pas ce qu'il sait faire", "On suspecte une héminégligence"], "nx_l1210"),
      q("nx_qb3", "ordre", "Le bilan articulaire neuro se fait :", ["En passif, de proximal à distal, jusqu'aux doigts et orteils"], ["En actif uniquement", "Seulement à l'épaule", "Après la marche"], "nx_l09"),
      q("nx_qb4", "ordre", "Dans le constat d'attitude, les syncinésies globales s'observent quand le patient :", ["Tousse, rit ou bâille"], ["Dort", "Fait un test de pique-touche", "Marche 2 minutes"], "nx_synth"),
      q("nx_qb5", "ordre", "Chez un hémiplégique qui se cogne, les hématomes orientent vers :", ["Une héminégligence ou un trouble sensitif"], ["Une spasticité", "Une aphasie", "Une hémianopsie seulement"], "nx_l1210"),
      q("nx_qb6", "tonus", "L'échelle d'Ashworth se fait à quelle vitesse ?", ["Antigravitaire"], ["Très lente uniquement", "La plus rapide possible", "Variable selon le patient"], "nx_1505"),
      q("nx_qb7", "tonus", "Tardieu teste la spasticité à combien de vitesses ?", ["3 (V1 lente, V2 antigravitaire, V3 rapide)"], ["1", "2", "5"], "nx_1505"),
      q("nx_qb8", "tonus", "Tardieu 4 correspond à :", ["Un clonus inépuisable (> 10 s)"], ["Un segment fixé", "Aucune résistance", "Un arrêt net puis relâchement"], "nx_1505"),
      q("nx_qb9", "tonus", "Ashworth 1+ correspond à :", ["Un accrochage suivi d'une résistance minime sur moins de la moitié de l'amplitude restante"], ["Une mobilisation impossible", "Une résistance sur toute l'amplitude avec mobilisation difficile", "Un tonus normal"], "mas"),
      q("nx_qb10", "tonus", "Faut-il inhiber la spasticité avant le bilan du tonus ?", ["Non, cela fausse le test"], ["Oui, toujours 5 minutes", "Oui, avec de la glace", "Seulement au MI"], "nx_1505"),
      q("nx_qb11", "tonus", "Muscles à tester dans le schéma spastique classique du MS (plusieurs réponses) :", ["Biceps", "Rond pronateur", "Fléchisseurs des doigts"], ["Deltoïde postérieur", "Long supinateur seul"], "nx_1505"),
      q("nx_qb12", "tonus", "Dans le schéma MS à 15 %, quelle différence avec le schéma classique ?", ["Le coude est en extension (triceps brachial spastique)"], ["L'épaule est en abduction", "Les doigts sont tendus", "Il n'y a pas de spasticité"], "nx_m3t"),
      q("nx_qb13", "tonus", "Dans le schéma MI à 20 %, le genou est :", ["Fléchi (ischio-jambiers)"], ["En extension (quadriceps)", "En recurvatum", "Libre"], "nx_m3t"),
      q("nx_qb14", "tonus", "Quels facteurs augmentent la spasticité ? (plusieurs réponses)", ["Une escarre", "Une infection urinaire", "La fatigue"], ["Le repos complet", "Un étirement lent prolongé"], "nx_tonus"),
      q("nx_qb15", "tonus", "Combien de fois mobiliser pour coter le tonus ?", ["2 à 3 fois maximum"], ["Une seule fois, très vite", "10 fois", "Jusqu'à ce que la spasticité disparaisse"], "nx_l0510"),
      q("nx_qb16", "tonus", "Comment noter une hypotonie ?", ["De façon subjective : légère, modérée, sévère"], ["Ashworth 0 = hypotonie", "Tardieu 4", "Testing 0/5"], "nx_l09"),
      q("nx_qb17", "moteur", "Pourquoi pas de testing analytique en pathologie centrale ? (plusieurs réponses)", ["La spasticité ou la flaccidité faussent la cotation", "Le problème est la commande, pas la force"], ["Il est trop long", "Il est réservé aux médecins"], "nx_1505"),
      q("nx_qb18", "moteur", "Exception citée où le testing est fait en pathologie centrale :", ["Le blessé médullaire (score ASIA)"], ["L'hémiplégique flasque", "Le patient Wernicke", "Le patient héminégligent"], "nx_1505"),
      q("nx_qb19", "moteur", "Pendant le bilan Bobath, on :", ["Ne stimule jamais le patient"], ["Stimule le muscle pour l'aider", "Ajoute une résistance", "Demande de tenir 30 s"], "nx_l09"),
      q("nx_qb20", "moteur", "Préhension globale, patient spastique : cotation 1 si :", ["Il prend la balle mais ne sait pas la lâcher"], ["Il prend et lâche sur demande", "Il ne prend pas la balle", "Il fait rouler la balle du pouce à l'auriculaire"], "nx_l0510"),
      q("nx_qb21", "moteur", "On teste la préhension fine seulement si :", ["La préhension globale est au moins à 1"], ["Le patient a 2 en pro-supination", "Le patient marche", "Toujours"], "nx_l0510"),
      q("nx_qb22", "moteur", "Pourquoi ne pas tester le verrouillage du genou si le quadriceps est à Ashworth 2 ou plus ?", ["Le test est faussé et on risque de renforcer un muscle spastique"], ["Le genou va se luxer", "C'est trop douloureux", "On teste plutôt le moyen fessier"], "nx_l09"),
      q("nx_qb23", "moteur", "Éversion cotée 0 : conséquence pratique ?", ["Orthèse nécessaire (pied en inversion)"], ["Aucune", "Toxine immédiate", "Interdire la marche"], "nx_l09"),
      q("nx_qb24", "moteur", "La flexion dorsale se teste genou fléchi pour :", ["Inhiber la spasticité (chaîne postérieure détendue)"], ["Faciliter le quadriceps", "Mesurer l'amplitude", "Tester le psoas"], "nx_l09"),
      q("nx_qb25", "moteur", "Syncinésie de coordination : exemple ?", ["Lever le bras entraîne la flexion du coude"], ["Le corps se fléchit quand le patient éternue", "Le côté sain imite le côté atteint", "Tremblement de repos"], "nx_m2"),
      q("nx_qb26", "sensi", "Avant de tester la sensibilité, on vérifie (plusieurs réponses) :", ["La compréhension des consignes", "Une héminégligence"], ["La force du quadriceps", "La fréquence cardiaque max"], "nx_l2504"),
      q("nx_qb27", "sensi", "Pique-touche : 9/10 avec erreur au 2e doigt. Tu :", ["Retestes toute la zone du 2e doigt"], ["Conclus que tout va bien", "Passes au MI", "Recommences tout le bras"], "nx_l2504"),
      q("nx_qb28", "sensi", "Un héminégligent a tendance à :", ["Surestimer ses troubles sensitifs (défaut d'attention)"], ["Sous-estimer ses troubles", "Avoir un pique-touche normal", "Ne jamais se tromper"], "nx_l09"),
      q("nx_qb29", "sensi", "Dans la discrimination de 2 points, une erreur à éviter :", ["Poser les 2 pointes avec un petit décalage de temps"], ["Expliquer yeux ouverts", "Rapprocher progressivement les pointes", "Montrer en cas d'erreur"], "nx_l2504"),
      q("nx_qb30", "sensi", "Test des 3 positions : bonnes pratiques (plusieurs réponses) :", ["Même prise de main à chaque essai", "Mouvements parasites avant de poser la position"], ["Laisser le patient regarder", "Appuyer fort sur la pulpe"], "nx_l2504"),
      q("nx_qb31", "sensi", "Un aphasique de Wernicke ne réussit pas le pique-touche. Tu notes :", ["Test non réalisable, sans exclure un trouble sensitif"], ["Anesthésie complète", "Sensibilité normale", "Héminégligence"], "nx_l09"),
      q("nx_qb32", "sensi", "Selon le CR 15/05/2025, la sensibilité profonde :", ["N'a pas de règle de progression : un trouble proximal peut exister sans trouble distal"], ["Se teste toujours de distal à proximal", "Ne se teste jamais en neuro", "Se teste uniquement à la hanche"], "nx_1505"),
      q("nx_qb33", "postural", "Station assise cotée 1 : exercice indiqué ?", ["Travail devant le miroir"], ["Table de verticalisation", "Poussées fortes yeux fermés", "Marche entre les barres"], "nx_l1210"),
      q("nx_qb34", "postural", "Station debout cotée 3 :", ["Tient seul en appui sur les deux jambes"], ["Résiste aux poussées", "Tient avec aide", "Ne tient pas"], "nx_l1210"),
      q("nx_qb35", "postural", "Romberg d'origine proprioceptive :", ["Oscillations immédiates, multidirectionnelles, aggravées yeux fermés"], ["Oscillations retardées vers le côté lésé", "Aucune aggravation yeux fermés", "Chute en avant uniquement"], "nx_l09"),
      q("nx_qb36", "postural", "En station unipodale, le patient :", ["Ne doit jamais se tenir avec les bras"], ["Peut s'appuyer sur la table", "Doit fermer les yeux d'emblée", "Doit porter une charge"], "nx_l09"),
      q("nx_qb37", "marche", "Fauchage sans spasticité : cause probable ?", ["Déficit des ischio-jambiers et du psoas"], ["Spasticité des adducteurs", "Déficit du tibial postérieur", "Spasticité du biceps"], "nx_l09"),
      q("nx_qb38", "marche", "Pied parétique ramené à côté du sain sans le dépasser : cotation de la longueur de pas ?", ["1 (marche type de l'AVC)"], ["0", "2", "Non cotable"], "nx_l09"),
      q("nx_qb39", "marche", "Le croisement de la ligne médiane évoque surtout :", ["Une spasticité des adducteurs"], ["Un déficit du moyen fessier", "Un steppage", "Une hypotonie du quadriceps"], "nx_l09"),
      q("nx_qb40", "marche", "En neuro, on préfère (plusieurs réponses) :", ["Le 14 m au 10 m", "Le 2MWT au 6MWT"], ["Le Sorensen", "Le test de Cooper"], "nx_synth"),
      q("nx_qb41", "marche", "Test des 14 m : vitesse de mauvais pronostic ?", ["< 0,8 m/s"], ["< 2 m/s", "> 1,2 m/s", "< 0,1 m/s seulement"], "nx_tgn"),
      q("nx_qb42", "marche", "Berg : seuil cité pour l'AVC ?", ["45/56"], ["52/56", "20/56", "56/56"], "nx_berg"),
      q("nx_qb43", "marche", "Tinetti < 19/28 signifie :", ["Risque de chute multiplié par 5"], ["Marche normale", "Équilibre parfait", "Score impossible"], "nx_tinetti"),
      q("nx_qb44", "marche", "Pourquoi tester la marche en double tâche ?", ["La marche quotidienne est une double tâche et augmente le risque de chute"], ["Pour fatiguer le patient", "Pour tester la mémoire seulement", "Pour coter l'Ashworth"], "nx_l09")
    ],
    patients: [
      { id: "nx_pbil", nom: "M. K., 55 ans · hémiparésie gauche spastique (cas d'entraînement)", origine: "invente", src: "nx_l1210", desc: "AVC sylvien droit il y a 2 mois : fauchage gauche, steppage, orthèse releveur.", attrs: { hemi: "G", fauchage: "G", steppage: "G", afo: "G", aide: "canne", aideCote: "D" } }
    ],
    cas: [
      { id: "nx_casbil", origine: "invente", src: ["nx_l09", "nx_l1210", "nx_1505"], patient: "nx_pbil", titre: "Bilan complet d'un hémiparétique qui fauche",
        fiche: "Cas inventé à partir des cours de bilans (Lise, cours 1 et 12/10 ; CR 15/05/2025). M. K., 55 ans, AVC sylvien droit il y a 2 mois, marche avec une canne à droite, fauche à gauche et accroche la pointe du pied.",
        etapes: [
          { type: "bilans", titre: "Choix et ordre des bilans", consigne: "Sélectionne les bilans utiles, dans l'ordre.", ordre: ["Constat d'attitude", "Cognitif", "Douleur", "Articulaire", "Tonus", "Sensibilité", "Moteur", "Postural", "Marche"],
            items: [
              { b: "Constat d'attitude", ok: true, r: "Canne à droite, orthèse releveur à gauche, MS gauche en flexion." },
              { b: "Cognitif", ok: true, r: "Orienté ; légère négligence gauche au test des cloches.", tests: ["nx_negl"] },
              { b: "Douleur", ok: true, r: "Aucune douleur." },
              { b: "Articulaire", ok: true, r: "Flexion dorsale de cheville gauche limitée à 5°." },
              { b: "Tonus", ok: true, r: "Triceps sural 1+, quadriceps 2, adducteurs 1+, biceps 1.", tests: ["mas", "tardieu"] },
              { b: "Sensibilité", ok: true, r: "Pique-touche 8/10 au pied gauche, 3 positions de l'hallux 7/10.", tests: ["picTouche", "sensPos"] },
              { b: "Moteur", ok: true, r: "Bobath : stabilisation latérale de hanche 1, pont 1, flexion du genou 1, flexion dorsale 1, éversion 0.", tests: ["moteur"] },
              { b: "Postural", ok: true, r: "Assis 3, debout 3.", tests: ["postural"] },
              { b: "Marche", ok: true, r: "Fauchage 0, steppage 1, éversion 1, longueur de pas 1 ; 14 m en 22 s (0,64 m/s).", tests: ["nx_marche02", "nx_14m", "tug"] },
              { b: "Testing analytique de tous les muscles", ok: false, r: "Spasticité présente : le testing serait faussé." },
              { b: "Morpho-statique complet", ok: false, r: "Bilan orthopédique : les déformations se décrivent dans le constat." }
            ] },
          { type: "choix", titre: "Interprétation", consigne: "Coche les interprétations justes.", src: "nx_l09", items: [
            { t: "Le fauchage s'explique ici surtout par la spasticité du quadriceps (2) et le déficit de flexion du genou", ok: true, why: "Fauchage = ischios ou spasticité du quadriceps." },
            { t: "Le steppage s'explique par le déficit de flexion dorsale et le triceps sural spastique", ok: true, why: "Cause classique du steppage." },
            { t: "La vitesse de 0,64 m/s indique un risque de dépendance et de chute", ok: true, why: "Seuil 0,8 m/s." },
            { t: "Il faut renforcer le quadriceps contre résistance pour corriger le fauchage", ok: false, why: "Quadriceps spastique : on l'étire, on ne le travaille pas." }
          ] }
        ] }
    ]
  };

  // ═════════════ FICHE 4 : SYNDROME PYRAMIDAL ═════════════
  const fPyr = {
    id: "nx_pyramidal", cell: "neuro", titre: "Syndrome pyramidal : central ou périphérique ?", court: "Syndrome pyramidal", statut: "cours",
    resume: [
      "3 signes obligatoires : trouble moteur (plégie ou parésie, commande et non force), trouble du tonus (flasque puis spastique), réflexes pathologiques.",
      "Spasticité = hyperexcitabilité du réflexe myotatique + perte d'inhibition réciproque (Ia), proportionnelle à la vitesse ; signe du canif ; atteinte brutale : stade flasque d'environ 4 semaines.",
      "Réflexes : cutané plantaire en extension (Babinski), clonus, triple retrait, extension croisée, réaction positive d'appui, RTAC, grasping.",
      "Central : commande, tonus perturbé, ROT vifs ; périphérique : force, pas de spasticité, ROT diminués ; extrapyramidal : rigidité plastique ; cérébelleux : hypotonie, incoordination."
    ],
    pro: [
      { id: "def", titre: "Définition et 3 signes obligatoires", src: ["nx_m2", "nx_compl", "nx_m3t"], html:
        `<p>Symptôme = phénomène observable ; syndrome = ensemble de symptômes ; pathologie = maladie. Une même pathologie peut donner plusieurs syndromes et un syndrome se retrouve dans plusieurs pathologies : « <b>un kiné rééduque le syndrome tout en gardant en tête la pathologie</b> ».</p>` +
        `<p>Le système pyramidal (voie corticospinale, motrice, descendante) commande le mouvement et <b>module le réflexe myotatique</b>. Lésion : hémisphère (AVC, SEP, TC, tumeur), tronc cérébral (AVC du tronc, locked-in, SEP), moelle (para- ou tétraplégie, SEP, tumeur). Lésion de l'hémisphère droit = hémiplégie gauche.</p>` +
        `<ol><li><b>Troubles moteurs</b> : plégie (complète) ou parésie (incomplète) ; problème de <b>commande</b> (qualité), pas de force (quantité) ; distal plus touché que proximal, axe souvent épargné ; l'automatique récupère souvent en premier ; perte de sélectivité (schémas globaux, syncinésies).</li>` +
        `<li><b>Troubles du tonus</b> : flaccidité puis spasticité.</li><li><b>Réflexes pathologiques</b>.</li></ol><p>Sans ces 3 signes, on ne peut pas affirmer le syndrome.</p>` +
        `<p>Facteurs qui modifient le bilan moteur : position (pesanteur), fatigue (résultats variables dans la journée), caractère du mouvement (volontaire plus touché qu'automatique : la marche récupère mieux que la motricité fine).</p>` },
      { id: "tonus", titre: "Flaccidité et spasticité : le mécanisme", src: ["nx_m2", "nx_compl", "nx_tonus"], html:
        `<p><b>Atteinte brutale</b> (AVC, TC, traumatisme médullaire) : stade flasque d'environ 4 semaines (hypotonie, choc spinal : circuits spinaux privés des influences supérieures ; Babinski apparaît), puis spasticité. <b>Atteinte progressive</b> (SEP, tumeur) : pas de stade flasque.</p>` +
        `<p><b>Expliquer la spasticité</b> (question d'examen) : chez le sujet sain, quand on étend le coude, le biceps est étiré et le réflexe myotatique est freiné par la voie pyramidale ; en contractant le triceps, l'interneurone Ia inhibe le biceps (inhibition réciproque). Après lésion, la régulation est perdue : réflexe exagéré + inhibition réciproque diminuée = <b>hypertonie élastique</b>, proportionnelle à la vitesse d'étirement, avec <b>signe du canif</b> (résistance croissante qui cède brusquement). Prédomine sur les fléchisseurs du MS et les extenseurs du MI.</p>` +
        `<p>Hyperréflexie : hyperactivité gamma, moindre inhibition présynaptique des Ia, bourgeonnement collatéral, hypersensibilité de dénervation : explique l'apparition retardée.</p>` +
        `<p><b>Un peu de spasticité est utile</b> (évite de « passer à travers » sa jambe ; spasticité du quadriceps qui aide la mise debout) ; une augmentation sans lien avec l'effort ou la fatigue fait chercher une <b>épine irritative</b> et prévenir le médecin. Différencier trouble du tonus (réflexe) et trouble de commande (volontaire) : un hémiparétique flasque peut bouger.</p>` },
      { id: "reflexes", titre: "Réflexes pathologiques", src: ["nx_m2"], html:
        T([["Cutané plantaire (Babinski)", "Bord externe de la plante, du talon vers les orteils, non douloureux", "Extension lente du gros orteil", "Perte des voies excitatrices des fléchisseurs ; diagnostic du syndrome pyramidal"],
          ["Clonus achilléen, rotulien", "Flexion dorsale brusque maintenue ; rotule abaissée", "Contractions rythmiques 6-7/s, épuisables ou non", "Hyperréflexie (stade spastique)"],
          ["Triple retrait", "Stimulation tactile ou nociceptive du pied (flexion passive du gros orteil)", "Flexion cheville, genou, hanche", "Cause de chute à la pose du pied ; favorise le flessum de genou : étirer en extension"],
          ["Extension croisée", "Stimulation nociceptive d'un MI", "Extension du MI controlatéral", "Réflexe de défense exagéré"],
          ["Réaction positive d'appui", "Contact du pied au sol", "Extension exagérée bloquée du MI", "Chutes ; utilisée en Bobath (deux pieds au sol)"],
          ["RTAC (tonique asymétrique du cou)", "Rotation de la tête", "Extension du MS du côté du regard, flexion de l'autre (escrimeur)", "Proportionnel à la spasticité ; parfois utilisé pour les transferts"],
          ["Grasping", "Stimulation de la paume", "Fermeture des doigts", "Spasticité des fléchisseurs ; éviter le point fixe dans la paume (balle de tennis, attelle gonflable)"]], ["Réflexe", "Stimulation", "Réponse", "Intérêt"]) +
        `<p>Pour chaque réflexe, savoir : récepteur, stimulation, réponse et localisation de la lésion. En rééducation et en manutention, éviter de favoriser leur apparition (sauf quand une technique les utilise).</p>` +
        W("Le condensé M2 attribue au RTAC une « extension de l'hémicorps controlatéral », contradictoire avec la flexion décrite juste avant.") },
      { id: "diff", titre: "Tableau de différenciation", src: ["nx_m2", "nx_compl", "nx_m3t", "nx_synth"], html:
        T([["Pyramidal (central)", "Commande", "Flasque puis spastique (élastique, canif)", "Vifs, polycinétiques, Babinski", "Possibles (pariétal)", "AVC, SEP, TC, BM"],
          ["Périphérique", "Force", "Normal ou hypotonie, jamais spastique", "Diminués ou abolis", "Fréquents (nerfs mixtes)", "GB, polyneuropathie, sciatique, plexus"],
          ["Extrapyramidal", "Initiation (akinésie)", "Rigidité plastique (tuyau de plomb, roue dentée)", "Normaux", "Non", "Parkinson"],
          ["Cérébelleux", "Coordination (dysmétrie, adiadococinésie)", "Hypotonie (pas flaccidité)", "Pendulaires", "Non ; Romberg négatif", "AVC cérébelleux, SEP"],
          ["Sensitif (ataxie sensitive)", "Contrôle visuel nécessaire", "Normal", "Diminués si périphérique", "Profonde ++ ; Romberg positif", "Cordons postérieurs, GB, AVC"],
          ["Vestibulaire", "Équilibre, vertiges", "Normal", "Normaux", "Non ; Romberg latéralisé retardé, nystagmus", "Névrite, AVC du tronc"]], ["Syndrome", "Problème principal", "Tonus", "ROT", "Sensibilité", "Exemples"]) +
        `<p><b>Conséquence thérapeutique</b> : en central, on améliore la <b>commande</b> (répétition, Bobath, Perfetti) ; en périphérique, on <b>renforce</b> (testing, Kabat, résistance) : Bobath et Perfetti ne sont pas adaptés au Guillain-Barré.</p>` +
        `<p><b>Tests de l'ataxie sensitive</b> : doigt-nez yeux fermés, préhension aveugle du pouce, sens de position du gros orteil, Romberg, main tendue (mouvements reptatoires), marche talonnante majorée dans l'obscurité.</p>` },
      { id: "ttt", titre: "Objectifs et exercices du syndrome pyramidal", src: ["nx_compl", "nx_alice"], html:
        T([["Spasticité", "Postures d'inhibition Bobath, Perfetti, étirements, mobilisations"], ["Amplitudes", "Mobilisations passives, étirements"], ["Motricité MS et MI", "Stabilisation d'épaule et de coude + circumductions ; pont, écrase-fesse ; écrase-coussin ; flexion du genou pied sur tabouret ; tibial antérieur et fibulaires genou fléchi"], ["Complications de l'alitement", "Points d'appui, changement de position toutes les 3 h, massage drainant, installation"], ["Respiration", "Kiné respiratoire, ouverture avec les MS, atelier du souffle"], ["Station assise", "Flasque : kiné derrière, stimuler vers le côté sain ; puis côté plégique, cônes, poussées, ballon Bobath, 4 pattes sur table"], ["Transfert de poids", "Ballon, 4 pattes, marche à genoux avant et arrière sur la table Bobath, danse (un pas devant, un derrière)"]], ["Objectif", "Moyens"]) +
        `<p>Traitement de la spasticité au-delà du kiné : baclofène, dantrolène, toxine botulique (2 à 3 mois), pompe intrathécale, neurotomie, électrostimulation des antagonistes, froid (voir la fiche « Concepts de rééducation »).</p>` }
    ],
    qcm: [
      q("nx_qp1", "def", "Les 3 signes obligatoires du syndrome pyramidal (plusieurs réponses) :", ["Trouble moteur", "Trouble du tonus", "Réflexes pathologiques"], ["Tremblement de repos", "Nystagmus"], "nx_m2"),
      q("nx_qp2", "def", "Le trouble moteur pyramidal est avant tout un problème de :", ["Commande"], ["Force", "Coordination cérébelleuse", "Sensibilité"], "nx_m2"),
      q("nx_qp3", "def", "Dans le syndrome pyramidal, on récupère souvent en premier :", ["L'automatique"], ["La motricité fine de la main", "Les mouvements volontaires analytiques", "La force maximale"], "nx_m2"),
      q("nx_qp4", "def", "Quels muscles sont souvent épargnés ?", ["Ceux du tronc (axe)"], ["Ceux de la main", "Les releveurs du pied", "Ceux de l'hémiface inférieure"], "nx_m2"),
      q("nx_qp5", "def", "Une lésion de l'hémisphère droit donne :", ["Une hémiplégie gauche"], ["Une hémiplégie droite", "Une paraplégie", "Une tétraplégie"], "nx_m2"),
      q("nx_qp6", "def", "« Un kiné rééduque le syndrome tout en gardant en tête la pathologie » signifie :", ["Les exercices sont semblables pour un même syndrome mais adaptés à la pathologie"], ["Chaque pathologie a ses exercices sans lien", "La pathologie ne compte pas", "On ne traite que les symptômes"], "nx_m2"),
      q("nx_qp7", "tonus", "Dans quelles atteintes n'y a-t-il pas de stade flasque ?", ["Atteintes progressives (SEP, tumeur)"], ["AVC", "Traumatisme crânien", "Section médullaire traumatique"], "nx_m2"),
      q("nx_qp8", "tonus", "La spasticité est proportionnelle à :", ["La vitesse d'étirement"], ["La force du patient", "L'âge", "La durée de l'hospitalisation"], "nx_m2"),
      q("nx_qp9", "tonus", "Mécanisme de la spasticité (plusieurs réponses) :", ["Hyperexcitabilité du réflexe myotatique", "Diminution de l'inhibition réciproque des fibres Ia"], ["Destruction du fuseau neuromusculaire", "Atteinte des nerfs périphériques"], "nx_compl"),
      q("nx_qp10", "tonus", "Le signe du canif :", ["Résistance croissante à l'étirement rapide qui cède brusquement"], ["Résistance constante en roue dentée", "Absence de résistance", "Contraction rythmique"], "nx_tonus"),
      q("nx_qp11", "tonus", "La spasticité augmente sans effort ni fatigue. Tu :", ["Cherches une épine irritative et préviens le médecin"], ["Doubles les étirements sans rien dire", "Arrêtes la kiné", "Fais un testing"], "nx_m2"),
      q("nx_qp12", "tonus", "Pourquoi un peu de spasticité peut être utile ?", ["Elle évite de « passer à travers » sa jambe à l'appui"], ["Elle améliore la motricité fine", "Elle supprime la douleur", "Elle évite les escarres"], "nx_m2"),
      q("nx_qp13", "tonus", "Un hémiparétique flasque :", ["Peut bouger : la flaccidité n'empêche pas le mouvement"], ["Ne bouge jamais", "Est forcément spastique", "N'a pas de trouble de commande"], "nx_m3t"),
      q("nx_qp14", "reflexes", "Babinski positif :", ["Extension lente du gros orteil à la stimulation plantaire"], ["Flexion des orteils", "Absence de réponse", "Clonus du pied"], "nx_m2"),
      q("nx_qp15", "reflexes", "Fréquence du clonus ?", ["6 à 7 contractions par seconde"], ["1 par minute", "50 par seconde", "1 par seconde"], "nx_m2"),
      q("nx_qp16", "reflexes", "Le triple retrait favorise :", ["Le flessum de genou et les chutes à la pose du pied"], ["Le recurvatum", "L'équin isolé", "La subluxation d'épaule"], "nx_m2"),
      q("nx_qp17", "reflexes", "La réaction positive d'appui :", ["Extension exagérée du MI dès le contact du pied au sol"], ["Flexion du MI au contact du sol", "Fermeture des doigts", "Extension du bras du côté du regard"], "nx_m2"),
      q("nx_qp18", "reflexes", "Pour éviter d'entretenir le grasping, on utilise :", ["Une balle de tennis ou une attelle gonflable (pas de point fixe)"], ["Un objet dur dans la paume en permanence", "Des stimulations de la paume", "Un poids dans la main"], "nx_m2"),
      q("nx_qp19", "reflexes", "Le RTAC peut être utilisé pour :", ["Favoriser certains transferts"], ["Coter l'Ashworth", "Tester la sensibilité", "Diagnostiquer un GB"], "nx_m2"),
      q("nx_qp20", "diff", "Une hypertonie plastique en roue dentée évoque :", ["Un syndrome extrapyramidal"], ["Un syndrome pyramidal", "Un syndrome cérébelleux", "Un Guillain-Barré"], "nx_m2"),
      q("nx_qp21", "diff", "ROT pendulaires :", ["Syndrome cérébelleux"], ["Syndrome pyramidal", "Polyneuropathie", "Syndrome vestibulaire"], "nx_synth"),
      q("nx_qp22", "diff", "Pathologie périphérique : quelles affirmations sont vraies ? (plusieurs réponses)", ["Jamais de spasticité", "Le problème est la force", "On renforce"], ["Bobath est la technique de choix", "ROT vifs"], "nx_m3t"),
      q("nx_qp23", "diff", "Romberg positif (aggravation yeux fermés), doigt-nez corrigé yeux ouverts :", ["Ataxie sensitive"], ["Ataxie cérébelleuse", "Syndrome pyramidal pur", "Extrapyramidal"], "nx_m2"),
      q("nx_qp24", "diff", "Le Guillain-Barré est une pathologie :", ["Périphérique"], ["Centrale", "Extrapyramidale", "Cérébelleuse"], "nx_m2"),
      q("nx_qp25", "diff", "La SEP est une atteinte :", ["Centrale (myéline de l'encéphale et de la moelle)"], ["Périphérique", "Musculaire", "Articulaire"], "nx_m2"),
      q("nx_qp26", "ttt", "Le condensé complet conseille de changer la position d'un patient alité toutes les :", ["3 heures"], ["12 heures", "24 heures", "30 minutes exactement"], "nx_compl"),
      q("nx_qp27", "ttt", "Station assise d'un hémiplégique flasque : où se placer au début ?", ["Derrière lui, en le stimulant vers son côté sain"], ["Devant lui à 3 m", "Du côté sain uniquement, sans contact", "Il faut attendre le stade spastique"], "nx_compl")
    ],
    patients: [
      { id: "nx_ppyr", nom: "Homme de 66 ans · syndrome pyramidal droit (illustration)", origine: "invente", src: "nx_m2", desc: "AVC sylvien gauche à 6 semaines : hémiparésie droite spastique, Babinski droit, aphasie de Broca.", attrs: { hemi: "D", aphasie: true } }
    ],
    cas: [
      { id: "nx_caspyr", origine: "invente", src: ["nx_m2", "nx_m3t"], patient: "nx_ppyr", titre: "Central ou périphérique ? Trois patients",
        fiche: "Cas inventés à partir du tableau de différenciation du cours : trois patients ont « du mal à lever le pied ».",
        etapes: [
          { type: "lecture", titre: "Les trois patients", html: `<p><b>A</b> : 66 ans, AVC gauche il y a 6 semaines, triceps sural Ashworth 2, ROT vifs, Babinski droit.</p><p><b>B</b> : 45 ans, Guillain-Barré en récupération, ROT abolis, tibial antérieur 2/5 au testing, pas de spasticité.</p><p><b>C</b> : 70 ans, Parkinson, rigidité en roue dentée, petits pas, freezing.</p>` },
          { type: "choix", titre: "Ce qui est juste", consigne: "Coche les affirmations justes.", src: "nx_m3t", items: [
            { t: "A : améliorer la commande (Bobath, Perfetti), étirer le triceps sural", ok: true, why: "Central spastique." },
            { t: "B : renforcer le tibial antérieur (testing, Kabat), sans craindre la spasticité", ok: true, why: "Périphérique : problème de force." },
            { t: "B : Bobath est la méthode de choix", ok: false, why: "Bobath et Perfetti ne sont pas adaptés au GB." },
            { t: "C : le problème est l'initiation, pas la force", ok: true, why: "Extrapyramidal : akinésie." },
            { t: "A : testing analytique quotidien du tibial antérieur", ok: false, why: "La spasticité fausse le testing." }
          ] }
        ] }
    ]
  };

  // ═════════════ FICHE 5 : CONCEPTS DE RÉÉDUCATION ═════════════
  const fConc = {
    id: "nx_concepts", cell: "neuro", titre: "Concepts de rééducation neuro : Bobath, Perfetti, CIMT, miroir, tapis, aides", court: "Concepts neuro", statut: "cours",
    resume: [
      "Bobath : tonus postural d'abord, inhibition des schémas spastiques, de proximal à distal, global ; Perfetti : cognitif, sous le seuil de spasticité, distal d'abord, sensibilité nécessaire.",
      "On peut mélanger les méthodes ; aucune n'est prouvée supérieure ; la récupération dépend de la stimulation et de la répétition.",
      "CIMT : MS, hémiparétique motivé, extension active de 20° du poignet et des doigts ; miroir : tous les patients neuro sauf GB ; cross-éducation : en phase chronique.",
      "Tapis avec délestage (30-40 %) et vitesse (spontanée + 25 %) ; tribune déconseillée à l'hémiplégique ; « on ne rééduque pas un patient avec une canne »."
    ],
    pro: [
      { id: "bobath", titre: "Bobath : théorie", src: ["nx_m3t"], html:
        `<p>Technique la plus utilisée et la plus ancienne. <b>Principe</b> : tout mouvement fluide nécessite un <b>tonus postural normal</b> ; on travaille le postural avant la préhension. Origine : développement du nourrisson (réactions de redressement, d'équilibration, parachutes).</p>` +
        `<ul><li>Diminuer la spasticité en maintenant les membres <b>loin de leur schéma</b> (postures d'inhibition).</li><li>Rééducation posturale dans ces schémas d'inhibition.</li><li><b>De proximal à distal</b> (« bien le faire à l'examen ») : épaule avant main, hanche avant pied.</li><li>Rééducation fonctionnelle, globale, non analytique.</li></ul>` +
        `<p><b>Réactions associées</b> : syncinésies, RTAC (« tir à l'arc »), réaction positive d'appui ; plus fortes chez le spastique.</p>` +
        `<p><b>Critiques</b> : dépendance au thérapeute pour l'inhibition, inhibition de court terme (le bras revient quand on lâche), main rééduquée tard (découragement), problèmes sensitifs non pris en compte.</p>` +
        `<p>« Peut-on faire du Bobath après 57 ans ? Oui. » Bobath et Perfetti conviennent à toutes les pathologies centrales.</p>` },
      { id: "bobathp", titre: "Bobath : pratique", src: ["nx_m3p", "cr1911"], html:
        `<p><b>Règles</b> : inhibition de <b>distal vers proximal</b> (doigts, poignet ; orteils, cheville), puis travail actif de <b>proximal vers distal</b> ; jamais les mains sur les muscles spastiques en travail actif ; travailler dans la position d'inhibition ou en tendant vers elle ; en DD, DL et assis.</p>` +
        T([["MS", "Pousser la main vers le plafond avec stimulation du triceps ; circumductions coude verrouillé ; deltoïde antérieur seulement si spasticité 0-1 (sinon excentrique) ; ouverture de la main bras levé passivement, prise dorsale (pisiforme, tabatière)"], ["Hanche", "Genou maintenu dans l'axe puis lâché ; pont, pont + lever de la jambe saine (stabilisation antéro-postérieure, réaction d'appui)"], ["Genou", "Écraser le poing sous le creux poplité, coussin sous le genou : seulement Ashworth 0-1 ; « on ne travaille jamais le quadriceps chez le spastique »"], ["Ischio-jambiers", "Glisser le talon, tirer un tabouret à roulettes sous la table ; retour passif"], ["Cheville", "Tirer les orteils jambe en inhibition (jamais jambe tendue) ; fibulaires par synergie de triple flexion"], ["Marche", "Kiné assis sur tabouret (pour rassurer, temporaire) puis debout du côté atteint ; pas de main sur le biceps"], ["À genoux, 4 pattes, ballon", "Transfert de poids, appuis positifs, dissociation de ceintures, réactions d'équilibration"]], ["Zone", "Exercices"]) +
        `<p>Les postures d'inhibition sont plus efficaces en <b>chaîne fermée</b> (point fixe distal) et l'inhibition « ne tient pas » : inhiber puis travailler le MS, puis inhiber et travailler le MI (CR 19/11/2026).</p>` },
      { id: "perfetti", titre: "Perfetti", src: ["nx_m3t", "nx_m3p"], html:
        `<p><b>Théorie</b> : distal vers proximal (l'enfant prend l'objet avant de le porter à la bouche) ; méthode <b>cognitive</b> (attention, mémoire, perception) ; inhibition de long terme par <b>auto-inhibition</b> du patient ; <b>guides tactiles</b> (coussins triangulaires, cylindres, réglettes) ; ne jamais mettre en échec ; automatiser ensuite (parler pendant l'exercice).</p>` +
        `<p><b>Conditions</b> (« bien dire à l'examen ») : patient confortable, <b>sous le seuil de spasticité</b>, sans douleur, il voit son bras, assis sur chaise avec dossier ; on ne travaille jamais les muscles spastiques. Indication : spasticité nulle, faible ou moyenne (1-2) ; impossible si spasticité forte ; il faut de la <b>sensibilité</b>.</p>` +
        `<p><b>Exercices</b> : flexion-extension du coude sur coussin (repère à ne pas dépasser, réduire l'angle si le biceps se déclenche) ; pro-supination avec cylindre ; abduction sur coussin incliné (plus pentu = plus facile) ; cylindres de hauteurs différentes sous les doigts yeux fermés (« quel doigt est plus haut ? ») ; textures sous l'index ; au MI : bâton ou planche à roulettes sous le pied, feuille sous le pied sain pour charger le parétique, plaquettes de hauteurs et textures.</p>` +
        W("Le condensé de théorie parle d'« activation des antagonistes et inhibition réciproque des agonistes » ; la pratique écrit l'inverse. Retiens la définition : la contraction de l'agoniste inhibe son antagoniste (ici on contracte le triceps pour relâcher le biceps spastique).") },
      { id: "choix", titre: "Choisir : Bobath ou Perfetti ?", src: ["nx_m3t"], html:
        T([["Hémiplégique flasque de 45 ans", "Les deux, préférence Bobath (jeune, besoin de bouger)"], ["Hémiparétique, douleur d'épaule, spasticité 1", "Perfetti (impossible de l'éloigner du schéma, spasticité faible)"], ["Héminégligent hémiparétique, spasticité 3-4", "Bobath (Perfetti impossible si spasticité forte) en attirant son attention sur le bras"], ["Douleur d'épaule et spasticité 3-4", "Bobath adapté à la douleur"], ["82 ans, AVC frontal à 2 semaines, pas de spasticité, pas de trouble sensitif", "Les deux selon la personne"], ["52 ans, spastique 3/4, pas de trouble sensitif", "Bobath"], ["Héminégligent, spasticité 1/4, gros trouble sensitif", "Bobath quand même"], ["Algodystrophie d'épaule, spasticité 1", "Perfetti au MS, Bobath au MI pour le postural"]], ["Patient", "Choix du cours"]) +
        `<p>On peut <b>mélanger</b> (Bobath au MS puis Perfetti pour la préhension), notamment en plateau ; aucune étude ne prouve la supériorité d'une méthode.</p>` },
      { id: "cimt", titre: "Thérapie contrainte, miroir, imagerie, cross-éducation", src: ["nx_m3t"], html:
        T([["CIMT", "Contraindre le MS sain (attelle + écharpe) pour forcer l'usage du MS atteint ; MS seulement", "Hémiparétique collaborant, motivé, sans trouble cognitif ni démence ni SDRC ; héminégligence moyenne possible ; spasticité faible à moyenne ; extension active de 20° du poignet et des doigts", "90 % de l'éveil pendant 14 jours (10 à 20 jours) ; modifiée : 30 min de kiné/j + 5 h de contrainte, 3 j/sem, 10 semaines ; augmenter la difficulté après 5 essais réussis"],
          ["Miroir", "Le membre sain bouge face au miroir, le membre atteint caché : illusion visuelle", "Tous les patients neuro, surtout sans motricité ; héminégligents, troubles sensitifs, spastiques, SDRC, amputés ; PAS le GB", "Tout de suite et en chronique ; insister sur les sensations kinesthésiques"],
          ["Imagerie mentale", "Imaginer le geste sans le produire, en perspective interne (« je »)", "Fatigue, douleur, immobilisation, réapprentissage", "Complément, jamais à la place de l'exécution ; le temps imaginé ne doit pas dépasser le temps réel"],
          ["Cross-éducation", "Entraîner le côté sain gagne de la force du côté homologue", "Phase CHRONIQUE (après environ 6 mois) ; pas en phase aiguë (stimuler le sain inhibe le côté atteint)", "Excentrique, électrostimulation, vitesse élevée ; tester avec le même mode et la même vitesse"]], ["Technique", "Principe", "Pour qui", "Modalités"]) +
        W("CIMT : « phase aiguë (6 premiers mois) et chronique » alors que la récupération neurologique est dite de 100 jours ; cross-éducation : « en neuro on fait plutôt du concentrique » puis on recommande l'excentrique. Contradictions internes du cours M3.") },
      { id: "tapis", titre: "Marche rythmique : tapis, gait trainer, Locomat, vélo", src: ["nx_m3t"], html:
        `<p>La marche automatique (générateur spinal) se déclenche à partir d'environ <b>3 km/h</b> avec deux afférences : extension de hanche et mise en charge du triceps sural. L'hémiplégique marche vers 1 km/h : on l'entraîne plus vite sur <b>tapis</b>.</p>` +
        `<ul><li>Réglage : vitesse spontanée au sol + 25 % ; délestage idéal 30 à 40 % pour l'hémiparétique ; paraplégique : 70 %.</li><li><b>Intérêts du tapis</b> (question d'examen) : moins de co-contractions ; moins de recurvatum (vitesse) ; plus de pas postérieur ; plus de cadence, vitesse et longueur de pas ; moins de dépense énergétique ; moins d'inhibition par l'hémisphère sain ; capacité aérobie.</li><li>Gait trainer : plus lent, on commence par lui ; Locomat : marche robotisée, même chez un patient comateux.</li><li><b>Vélo</b> : intéressant chez le flasque ou peu spastique ; « spasticité > 2 : pas de vélo » ; marche arrière pour moins de quadriceps ; pédalier si le patient charge trop le côté sain.</li></ul>` },
      { id: "aides", titre: "Aides techniques et orthèses", src: ["nx_m3t", "nx_marie", "nx_m2"], html:
        T([["Écharpe", "Flasque sans motricité, bras ballant ; héminégligence forte ; gros troubles sensitifs ; douleur (SDRC phase chaude)", "Reprend tout le MS y compris la main, 2 lanières en mousse ; à mettre avant tout transfert et toute marche ; à retirer quand la motricité ou la spasticité apparaît ; pas au lit"],
          ["Orthèse rigide (« Godivilla »)", "Sans spasticité : steppage + déficit des fibulaires", "Discrète, peu chère ; risque d'escarres ; mauvaise avec la spasticité"],
          ["Orthèse articulée (« Chignon »)", "Flasque ou spastique jusqu'à 2 en varus équin", "Mieux tolérée, plus chère ; ne pas la donner trop vite (sous-utilisation)"],
          ["Tribune", "Fortement déconseillée à l'hémiplégique", "Demande deux bras équilibrés : il tire du côté sain et chute"],
          ["Canne quadripode", "En l'absence du kiné, côté sain", "« On ne rééduque pas un patient avec une canne » ; dépendance"],
          ["Béquille", "Fin de rééducation, terrain accidenté", "Pas à la maison"],
          ["Fauteuil", "Classique à dossier rigide, pieds au sol ; électrique déconseillé en AVC", "Manivelle ou double arceau difficiles (héminégligent)"]], ["Aide", "Indication", "Remarques"]) +
        W("« Godivilla » et « Chignon » sont les noms écrits dans les supports ; il s'agit probablement de l'attelle de Codivilla (rigide) et d'une orthèse articulée de marque. Vérifie les noms avec ta prof.") },
      { id: "recup", titre: "Récupération, plasticité, plateau, spasticité médicale", src: ["nx_alice", "nx_m3t", "nx_compl"], html:
        `<p><b>Plasticité</b> : réparation (synaptogenèse, bourgeonnement collatéral), compensation (levée du diaschisis, plasticité synaptique), substitution (réorganisation des cartes corticales, rôle de l'hémisphère sain). Ce qui compte : <b>stimulation et répétition</b>, patient attentif et collaborant.</p>` +
        `<p><b>Pronostic</b> : l'essentiel dans les premières semaines (environ 100 jours) mais progrès possibles au-delà d'un an ; moins bon si hémorragique, droit avec anosognosie ou négligence, sensitivo-moteur ; meilleur si moteur pur. La main récupère en dernier (prévenir le patient). Ne jamais dire qu'il n'y a plus d'espoir après 3 mois.</p>` +
        `<p><b>Plateau</b> : pour certains auteurs, c'est qu'on ne stimule pas assez : varier les exercices, alterner Bobath et Perfetti, sortir des barres, changer de thérapeute ; séances courtes et fréquentes.</p>` +
        `<p><b>Spasticité, traitements médicaux</b> : baclofène, dantrolène (oraux, effets secondaires) ; toxine botulique (bloque la libération d'acétylcholine, 2 à 3 mois : en profiter pour étirer et stimuler les antagonistes) ; pompe intrathécale (spasticité diffuse, sévère ; surveiller un déplacement du cathéter) ; neurotomie (spasticité focale : nerf tibial pour l'équin varus) ; électrostimulation des antagonistes (quelques heures) ; froid ; balnéothérapie (l'eau chaude peut augmenter transitoirement la spasticité).</p>` +
        W("Le condensé complet écrit que la toxine est injectée « au niveau de la jonction myo-tendineuse » ; son mécanisme (blocage présynaptique de l'acétylcholine) se situe à la jonction neuromusculaire, et l'injection se fait dans le corps musculaire.") +
        `<p><b>Kabat</b> : technique de renforcement par diagonales contre résistance maximale, pour les patients périphériques ou centraux sans spasticité (SEP peu spastique, MS des paraplégiques) ; peu d'intérêt chez l'hémiparétique. Détaillé dans les fiches des pathologies périphériques.</p>` }
    ],
    qcm: [
      q("nx_qc1", "bobath", "Principe de base du Bobath :", ["Un tonus postural normal est la base du mouvement"], ["Le renforcement analytique", "La contrainte du côté sain", "La résistance maximale"], "nx_m3t"),
      q("nx_qc2", "bobath", "Sens de la rééducation active selon Bobath :", ["De proximal à distal"], ["De distal à proximal", "Indifférent", "Main d'abord"], "nx_m3t"),
      q("nx_qc3", "bobath", "Critiques du Bobath (plusieurs réponses) :", ["Inhibition de court terme", "Main rééduquée tard"], ["Nécessite beaucoup de matériel coûteux", "Interdit après 57 ans"], "nx_m3t"),
      q("nx_qc4", "bobath", "Peut-on faire du Bobath après 57 ans ?", ["Oui"], ["Non", "Seulement au MI", "Seulement si flasque"], "nx_m3t"),
      q("nx_qc5", "bobathp", "Sens de l'inhibition en pratique Bobath :", ["De distal vers proximal"], ["De proximal vers distal", "Seulement à l'épaule", "Pas d'inhibition en Bobath"], "nx_m3p"),
      q("nx_qc6", "bobathp", "En travail actif, où ne jamais poser les mains ?", ["Sur les muscles spastiques"], ["Sur le triceps brachial", "Sur la face dorsale du poignet", "Sur le bassin"], "nx_m3p"),
      q("nx_qc7", "bobathp", "Le « shoot » en extension du genou est interdit à partir de :", ["Ashworth 2 au quadriceps"], ["Ashworth 0", "Testing 3/5", "Tardieu 1"], "nx_m3p"),
      q("nx_qc8", "bobathp", "La marche avec le kiné assis sur un tabouret :", ["Est temporaire, pour rassurer"], ["Doit durer toute la rééducation", "Est interdite", "Remplace le tapis"], "nx_m3p"),
      q("nx_qc9", "bobathp", "Le deltoïde antérieur se travaille en actif seulement si :", ["La spasticité est nulle ou faible (0-1)"], ["La spasticité est à 3", "Le patient est hémiplégique flasque sans motricité", "Jamais"], "nx_m3p"),
      q("nx_qc10", "bobathp", "Pourquoi inhiber puis travailler le MS, puis inhiber et travailler le MI ?", ["L'inhibition ne tient pas dans le temps"], ["Pour fatiguer le patient", "C'est plus rapide pour le kiné", "Le MI n'a pas besoin d'inhibition"], "cr1911"),
      q("nx_qc11", "perfetti", "Perfetti se pratique :", ["Sous le seuil de spasticité"], ["Au-dessus du seuil de spasticité", "Avec une résistance maximale", "Uniquement debout"], "nx_m3t"),
      q("nx_qc12", "perfetti", "Indication du Perfetti :", ["Spasticité nulle à moyenne, sensibilité présente"], ["Spasticité 4/4", "Aucune sensibilité", "Patient comateux"], "nx_m3t"),
      q("nx_qc13", "perfetti", "Sens de progression du Perfetti :", ["Distal vers proximal (préhension d'abord)"], ["Proximal vers distal", "Tronc uniquement", "Aléatoire"], "nx_m3t"),
      q("nx_qc14", "perfetti", "Coussin triangulaire très pentu en Perfetti :", ["Plus facile (muscles spastiques relâchés)"], ["Plus difficile", "Aucune influence", "Interdit"], "nx_1912"),
      q("nx_qc15", "perfetti", "Si le patient ne revient pas en extension complète du coude :", ["Il ne contrôle pas sa spasticité : réduire l'amplitude ou changer la pente"], ["Forcer l'extension", "Ajouter une résistance", "Arrêter définitivement"], "nx_m3t"),
      q("nx_qc16", "choix", "Hémiparétique avec algodystrophie d'épaule et spasticité 1 :", ["Perfetti au MS, Bobath au MI"], ["Bobath au MS uniquement", "CIMT", "Kabat au MS"], "nx_m3t"),
      q("nx_qc17", "choix", "52 ans, spastique 3/4, sans trouble sensitif :", ["Bobath"], ["Perfetti", "Cross-éducation en aigu", "Tribune"], "nx_m3t"),
      q("nx_qc18", "choix", "Peut-on combiner Bobath et Perfetti ?", ["Oui, notamment en plateau"], ["Non, jamais", "Seulement en réanimation", "Seulement le même jour"], "nx_m3t"),
      q("nx_qc19", "cimt", "Critère moteur minimal de la CIMT :", ["Extension active de 20° du poignet et des doigts"], ["Testing 5/5 du deltoïde", "Marche sans aide", "Aucun"], "nx_m3t"),
      q("nx_qc20", "cimt", "La CIMT est contre-indiquée chez (plusieurs réponses) :", ["Le patient dément", "Le patient algodystrophique"], ["L'hémiparétique motivé", "L'héminégligent moyen"], "nx_m3t"),
      q("nx_qc21", "cimt", "Protocole CIMT classique :", ["Contrainte du MS sain 90 % de l'éveil pendant 14 jours"], ["Contrainte du MI atteint", "Contrainte pendant le sommeil", "1 h par semaine"], "nx_m3t"),
      q("nx_qc22", "cimt", "La thérapie miroir n'est PAS indiquée chez :", ["Le Guillain-Barré"], ["L'hémiplégique sans motricité", "L'héminégligent", "L'amputé avec douleur fantôme"], "nx_m3t"),
      q("nx_qc23", "cimt", "Cross-éducation chez un patient AVC à 3 semaines :", ["Non : en phase aiguë, stimuler le côté sain inhibe le côté atteint"], ["Oui, c'est le meilleur moment", "Oui, en concentrique maximal", "Seulement au MS"], "nx_m3t"),
      q("nx_qc24", "cimt", "La cross-éducation est plus efficace avec (plusieurs réponses) :", ["Des contractions excentriques", "De l'électrostimulation"], ["Des vitesses très lentes", "Un test en mode différent de l'entraînement"], "nx_m3t"),
      q("nx_qc25", "cimt", "L'imagerie mentale :", ["Complète l'exécution mais ne la remplace pas"], ["Remplace les exercices", "Se fait en perspective externe de préférence", "Est réservée aux GB"], "nx_m3t"),
      q("nx_qc26", "tapis", "À partir de quelle vitesse la marche automatique se déclenche-t-elle selon le cours ?", ["Environ 3 km/h"], ["0,5 km/h", "10 km/h", "1 km/h"], "nx_m3t"),
      q("nx_qc27", "tapis", "Réglage initial du tapis pour un hémiparétique :", ["Vitesse spontanée + 25 %, délestage 30-40 %"], ["Vitesse maximale sans délestage", "Délestage 90 %", "Vitesse spontanée - 50 %"], "nx_m3t"),
      q("nx_qc28", "tapis", "Intérêts du tapis roulant (plusieurs réponses) :", ["Moins de co-contractions", "Moins de recurvatum", "Meilleure capacité aérobie"], ["Plus de spasticité", "Plus de dépense énergétique"], "nx_m3t"),
      q("nx_qc29", "tapis", "Vélo et hémiparétique à spasticité supérieure à 2 :", ["Pas de vélo"], ["Vélo à haute résistance", "Vélo obligatoire", "Seulement en marche avant"], "nx_m3t"),
      q("nx_qc30", "aides", "Pourquoi la tribune est-elle déconseillée à l'hémiplégique ?", ["Il tire du côté sain et risque de chuter"], ["Elle est trop chère", "Elle augmente la spasticité du MI sain", "Elle est réservée aux enfants"], "nx_m3t"),
      q("nx_qc31", "aides", "« On ne rééduque pas un patient avec une canne » signifie :", ["La canne sert en l'absence du kiné, pas pendant la rééducation"], ["La canne est interdite à domicile", "Il faut deux cannes", "La canne remplace la rééducation"], "nx_m3t"),
      q("nx_qc32", "aides", "Indications de l'écharpe (plusieurs réponses) :", ["Flasque sans motricité, bras ballant", "Héminégligence forte"], ["Spasticité marquée du MS", "Pour dormir"], "nx_m3t"),
      q("nx_qc33", "aides", "Une bonne écharpe neuro :", ["Reprend tout le MS y compris la main"], ["Laisse pendre la main", "A une seule lanière", "Se porte au lit"], "nx_m3t"),
      q("nx_qc34", "aides", "Orthèse rigide type « Godivilla » : indication ?", ["Patient sans spasticité avec steppage et déficit des fibulaires"], ["Varus équin spastique 3-4", "Hémiplégique qui ne marche pas", "Tous les patients d'office"], "nx_m3t"),
      q("nx_qc35", "recup", "Ce qui favorise la plasticité selon le cours :", ["Stimulation et répétition, peu importe la technique"], ["Le repos strict", "Une seule technique toujours identique", "Le testing quotidien"], "nx_alice"),
      q("nx_qc36", "recup", "Pronostic le meilleur :", ["AVC purement moteur"], ["Moteur + sensitif + héminégligence", "Hémorragique massif", "AVC droit avec anosognosie"], "nx_m3t"),
      q("nx_qc37", "recup", "Durée d'action de la toxine botulique :", ["2 à 3 mois"], ["24 heures", "Définitive", "2 ans"], "nx_alice"),
      q("nx_qc38", "recup", "Neurotomie : indication ?", ["Spasticité focale gênante (ex. nerf tibial pour l'équin varus)"], ["Spasticité diffuse de la SEP", "Douleur thalamique", "Hémiplégie flasque"], "nx_alice"),
      q("nx_qc39", "recup", "Patient en plateau : que faire ? (plusieurs réponses)", ["Varier les exercices et les régimes d'entraînement", "Alterner les méthodes"], ["Refaire toujours le même exercice", "Arrêter la kiné"], "nx_m3t")
    ],
    patients: [
      { id: "nx_pconc", nom: "Mme T., 61 ans · hémiparésie gauche, écharpe (illustration)", origine: "invente", src: "nx_m3t", desc: "AVC sylvien droit à 3 semaines, flasque au MS, héminégligence moyenne.", attrs: { hemi: "G", flasque: true, echarpe: "G", regard: "D" } }
    ],
    cas: [
      { id: "nx_caschoix", origine: "cours", src: ["nx_m3t"], patient: "nx_pconc", titre: "Bobath, Perfetti, CIMT ou miroir ? Les cas du cours M3",
        fiche: "Série de patients donnés dans le cours théorique M3 pour choisir la méthode.",
        etapes: [
          { type: "choix", titre: "Méthode", consigne: "Coche les associations correctes.", src: "nx_m3t", items: [
            { t: "Hémiparétique, douleur d'épaule, spasticité 1 : Perfetti", ok: true, why: "On ne peut pas l'éloigner de son schéma et la spasticité est faible." },
            { t: "Héminégligent, spasticité 3-4 : Perfetti", ok: false, why: "Perfetti impossible si spasticité forte : Bobath." },
            { t: "Hémiplégique flasque de 45 ans : Bobath de préférence", ok: true, why: "Jeune, besoin de bouger." },
            { t: "Hémiparétique motivé, extension active du poignet et des doigts de 20° : CIMT possible", ok: true, why: "Critère moteur minimal." },
            { t: "Guillain-Barré : thérapie miroir", ok: false, why: "Périphérique : renforcement." },
            { t: "AVC à 3 semaines qui arrive en marchant : cross-éducation", ok: false, why: "Phase aiguë : transférer d'abord le poids sur le côté atteint." }
          ] }
        ] }
    ]
  };

  // ═════════════ FICHE 6 : DOULEUR, FATIGUE, DÉGLUTITION ═════════════
  const fDoul = {
    id: "nx_douleur", cell: "neuro", titre: "Douleur, fatigue, déglutition (et dépression, sphincters) en neuro", court: "Douleur fatigue dégl.", statut: "cours",
    resume: [
      "Douleur neurogène : spontanée ou provoquée (hyperalgie, allodynie), paresthésies ; antalgiques simples inefficaces ; antiépileptiques, antidépresseurs, TENS (sauf allodynie), miroir.",
      "Épaule de l'hémiplégique : subluxation, tendinite du long biceps, conflit, capsulite, SDRC (phase chaude puis froide) ; prévention : pas de traction, installation, écharpe, habillage côté atteint d'abord.",
      "Fatigue pathologique : non améliorée par le repos, sans cause ; PEC : priorités, pauses, journal, activité adaptée, expliquer à la famille.",
      "Déglutition : 3 phases ; toux, bave, voix mouillée ; menton rentré, tête tournée côté plégique, textures, verre à découpe nasale, pas de coucher dans les 30 min."
    ],
    pro: [
      { id: "douleur", titre: "Douleur neuro", src: ["nx_alice", "nx_compl", "nx_m2", "nx_tonus"], html:
        `<p>Définition : expérience sensorielle et émotionnelle désagréable liée à une lésion réelle ou potentielle ; subjective, sans lien avec la taille de la lésion. Aiguë = alarme utile ; chronique (&gt; 3-6 mois) = ne protège plus.</p>` +
        T([["Par excès de nociception", "Inflammation, lésion, ischémie, mécanique", "Antalgiques, mobilisation"], ["Neurogène (neuropathique, de désafférentation)", "AVC (thalamus, Wallenberg, pariétal), SEP, BM ; GB, polyneuropathie", "Antiépileptiques, antidépresseurs à faible dose, TENS, miroir, relaxation, psychothérapie ; antalgiques simples inefficaces"]], ["Type", "Exemples", "Traitement"]) +
        `<p>Signes neurogènes : douleurs spontanées (continues ou en décharges) ; provoquées par un stimulus nociceptif (<b>hyperalgie</b>) ou non nociceptif (<b>allodynie</b> : drap, eau sur la main) ; paresthésies, dysesthésies. TENS insupportable en cas d'allodynie.</p>` +
        `<p><b>Bilan</b> : LITHIASE (Localisation, Intensité, Type, Horaire, Irradiation, Aggravation, Soulagement, Évolution) ; diriger le patient pour le type (fourmillement, brûlure) ; DN4 si suspicion neuropathique. Où s'attendre à une douleur chez l'AVC : épaule, main (œdème, SDRC), points d'appui, spasticité, douleur thalamique, côté sain surutilisé (genou, coiffe), rachis (positions), écharpe ou orthèse mal ajustée.</p>` +
        W("Le condensé complet appelle « hyperesthésie » la douleur à un stimulus nociceptif ; le M2 et le cours d'alice parlent d'hyperalgie. Le terme exact est hyperalgie (hyperalgésie).") },
      { id: "epaule", titre: "L'épaule de l'hémiplégique et le SDRC", src: ["nx_m2", "nx_m3t", "nx_1912"], html:
        `<p>Articulation la plus fragile. Causes : hypotonie du deltoïde et de la coiffe avec abaisseurs hypertoniques, pesanteur, <b>manipulations traumatisantes</b> (tirer sous les bras), troubles sensitifs, héminégligence.</p>` +
        `<p>Pathologies : subluxation, tendinite du long biceps (gouttière bicipitale), conflit sous-acromial (supra-épineux), capsulite, <b>SDRC</b> (syndrome épaule-main, confirmé par scintigraphie). Phase chaude : douleur, œdème, rougeur, chaleur, hypersudation. Phase froide : enraidissement, rétractions, main pâle ou cyanosée.</p>` +
        `<p><b>Prévention</b> : jamais de traction sur le MS ; installation (accoudoir élargi, coussins, gouttière, dans le champ visuel) ; écharpe avant tout transfert ou marche ; mobilisations : flexion à 180° seulement 4-5 fois chez le flasque puis 90°, pas de longues séries de RE, recentrage de la tête humérale ; <b>habillage : enfiler d'abord le côté atteint</b> ; déshabillage : retirer d'abord le côté sain.</p>` +
        `<p><b>PEC du SDRC</b> : mobilisation douce sous le seuil douloureux (active dès que possible), drainage de l'œdème, bains écossais, TENS, miroir ; écharpe en phase chaude, à retirer en phase froide.</p>` +
        W("Subluxation de la tête humérale : « postérieure » dans le cours M3 et le CR 19/12, « antérieure » ou « antéro-externe » dans le CR 12/12 et le condensé M2. Classiquement, la subluxation de l'hémiplégique flasque est inférieure (complément hors cours) : protège l'épaule quel que soit le sens.") },
      { id: "fatigue", titre: "Fatigue", src: ["nx_alice", "nx_compl"], html:
        T([["Protectrice, aiguë, après suractivité, cause identifiable, améliorée par le repos", "Normale"], ["Sans suractivité, sans cause, non améliorée par le repos, chronique, handicapante", "Pathologique"]], ["Caractéristiques", "Fatigue"]) +
        `<p>Classifications : périphérique (myopathie, myasthénie) ou centrale (AVC, SEP, Parkinson) ; primaire ou secondaire (douleur, sommeil, médicaments). Échelles : EVA (1-3 légère, 4-6 modérée, 7-10 sévère), FSS, FIS. Différence avec la dépression : la <b>motivation est préservée</b>, l'efficacité diminuée.</p>` +
        `<p><b>PEC</b> : identifier les facteurs ; prioriser les tâches essentielles ; activités au bon moment ; <b>pauses dans la séance</b> ; hygiène de sommeil ; maintenir l'activité ; journal de fatigue ; expliquer au patient et à la famille (« ce n'est pas de la fainéantise ») ; commencer par un massage stimulant ; un patient épuisé chute plus.</p>` },
      { id: "deglut", titre: "Déglutition", src: ["nx_alice", "nx_compl"], html:
        `<p>3 phases : <b>orale</b> (volontaire), <b>pharyngée</b> (réflexe : voile du palais, bascule de l'épiglotte), <b>œsophagienne</b> (autonome). Fréquente après AVC : risque de <b>pneumonie d'inhalation</b>.</p>` +
        `<p><b>Causes de fausse route</b> : mastication inefficace, sensibilité buccale, réflexe retardé ou absent, résidus pharyngés, RGO, bouche sèche (médicaments), dents absentes, MS déficitaire. <b>Alertes</b> : toux, bave, raclements, voix modifiée après avoir avalé, peur ou refus de passer à table, déshydratation, changement de couleur. <b>À risque</b> : position couchée ou semi-assise, troubles praxiques, somnolence (ne pas faire boire un patient à moitié réveillé), hémiface paralysée.</p>` +
        `<ul><li>Vigilance, bonne installation assise, pas de distraction, ne pas parler en mangeant.</li><li><b>Menton rentré</b> au moment d'avaler ; <b>tête tournée du côté plégique</b> (le bol passe du côté sain).</li><li>Petites bouchées, mâcher lentement ; textures adaptées (mixé, haché, eau gélifiée) ; saveurs et températures franches, eau gazeuse.</li><li><b>Verre à découpe nasale</b> bien rempli (pas de verre à bec : extension de la tête).</li><li>Vérifier l'absence de résidus ; <b>ne pas recoucher avant 30 min</b> ; adapter les médicaments ; prothèse dentaire adaptée ; ustensiles adaptés.</li></ul>` },
      { id: "autres", titre: "Dépression et troubles sphinctériens", src: ["nx_m2"], html:
        `<p><b>Dépression</b> : 1 patient sur 2 ; surtout liée aux handicaps fonctionnels, à l'aphasie non fluente, à la fatigue et aux conséquences sociales. Signes : appétit diminué, ralentissement, apathie, inquiétude de la récidive, estime de soi effondrée. Le kiné écoute, ne juge pas et oriente (« on ne traite pas la dépression »).</p>` +
        `<p><b>Troubles sphinctériens</b> (environ 50 % des AVC) : conscience, commande, sensibilité, cognitif, médicaments, infection, toux répétée (fausses routes), adénome prostatique, constipation. PEC : sonde au début si besoin, kiné spécialisée, <b>calendrier mictionnel</b> (entrées et sorties, fuites, protection).</p>` }
    ],
    qcm: [
      q("nx_qd1", "douleur", "Douleur neurogène : quel traitement est inefficace ?", ["Les antalgiques simples"], ["Les antiépileptiques", "Les antidépresseurs à faible dose", "La thérapie miroir"], "nx_alice"),
      q("nx_qd2", "douleur", "Douleur au contact du drap (stimulus non douloureux) :", ["Allodynie"], ["Hyperalgie", "Paresthésie", "Hypoesthésie"], "nx_m2"),
      q("nx_qd3", "douleur", "Le TENS est mal toléré en cas de :", ["Allodynie"], ["Douleur mécanique", "Lombalgie commune", "Hypoesthésie"], "nx_alice"),
      q("nx_qd4", "douleur", "Localisations de douleurs centrales post-AVC (plusieurs réponses) :", ["Thalamus", "Région latéro-bulbaire (Wallenberg)"], ["Nerf sciatique", "Plexus brachial"], "nx_m2"),
      q("nx_qd5", "douleur", "Douleur chronique : à partir de combien de temps ?", ["Plus de 3 à 6 mois"], ["2 jours", "2 semaines", "1 an minimum"], "nx_alice"),
      q("nx_qd6", "douleur", "Où s'attendre à une douleur chez un hémiplégique (plusieurs réponses) ?", ["Épaule atteinte", "Côté sain surutilisé"], ["Aucune douleur possible", "Uniquement aux dents"], "nx_m2"),
      q("nx_qd7", "epaule", "Comment enfiler un pull chez un hémiplégique ?", ["Le côté atteint d'abord"], ["Le côté sain d'abord", "Par la tête puis le côté sain", "Indifférent"], "nx_m2"),
      q("nx_qd8", "epaule", "Signes de la phase chaude du SDRC (plusieurs réponses) :", ["Œdème", "Chaleur et rougeur", "Hypersudation"], ["Main pâle et froide", "Rétraction capsulaire isolée sans douleur"], "nx_m2"),
      q("nx_qd9", "epaule", "Examen confirmant le SDRC selon le cours :", ["Scintigraphie osseuse"], ["EMG", "Spirométrie", "Doppler"], "nx_m2"),
      q("nx_qd10", "epaule", "Cause fréquente de douleur d'épaule à éviter :", ["Remonter le patient dans le lit en le tirant sous les bras"], ["Mettre le bras dans une gouttière", "Utiliser une écharpe pour marcher", "Placer le bras dans son champ visuel"], "nx_m2"),
      q("nx_qd11", "epaule", "Écharpe et SDRC :", ["La mettre en phase chaude, la retirer en phase froide"], ["Jamais d'écharpe", "La garder à vie", "Seulement la nuit"], "nx_m3t"),
      q("nx_qd12", "epaule", "Traitements du SDRC cités (plusieurs réponses) :", ["Bains écossais", "Drainage de l'œdème", "Thérapie miroir"], ["Mobilisation forcée au-delà de la douleur", "Immobilisation stricte prolongée"], "nx_m2"),
      q("nx_qd13", "fatigue", "Fatigue pathologique :", ["Non améliorée par le repos, sans cause identifiable"], ["Améliorée par une nuit de sommeil", "Toujours due à un effort", "Courte et protectrice"], "nx_alice"),
      q("nx_qd14", "fatigue", "Qu'est-ce qui distingue fatigue et dépression ?", ["Dans la fatigue, la motivation est préservée"], ["La fatigue n'existe pas après AVC", "La dépression s'améliore toujours au repos", "Rien"], "nx_compl"),
      q("nx_qd15", "fatigue", "PEC de la fatigue (plusieurs réponses) :", ["Pauses pendant la séance", "Journal de fatigue", "Prioriser les tâches essentielles"], ["Supprimer toute activité", "Lui dire que c'est de la paresse"], "nx_alice"),
      q("nx_qd16", "fatigue", "EVA de fatigue à 5/10 :", ["Fatigue modérée"], ["Fatigue légère", "Fatigue sévère", "Pas de fatigue"], "nx_alice"),
      q("nx_qd17", "deglut", "Quelle phase de la déglutition est réflexe ?", ["Pharyngée"], ["Orale", "Masticatoire", "Aucune"], "nx_alice"),
      q("nx_qd18", "deglut", "Position de la tête pour avaler chez l'hémiplégique :", ["Menton rentré, tête tournée du côté plégique"], ["Tête en extension", "Tête tournée du côté sain", "Couché sur le dos"], "nx_alice"),
      q("nx_qd19", "deglut", "Quel verre recommander ?", ["Verre à découpe nasale, bien rempli"], ["Verre à bec", "Verre à moitié vide", "Paille systématique"], "nx_alice"),
      q("nx_qd20", "deglut", "Signaux d'alerte de fausse route (plusieurs réponses) :", ["Toux pendant le repas", "Voix modifiée après avoir avalé", "Refus de passer à table"], ["Faim accrue", "Hypersalivation sans toux uniquement le matin"], "nx_alice"),
      q("nx_qd21", "deglut", "Après le repas, on évite de recoucher le patient pendant :", ["30 minutes"], ["2 minutes", "6 heures", "Pas de délai"], "nx_alice"),
      q("nx_qd22", "deglut", "Le patient est à moitié réveillé, il a soif :", ["Ne pas le faire boire directement"], ["Le faire boire couché", "Lui donner un verre à bec", "Lui donner de l'eau gazeuse en grande quantité"], "nx_compl"),
      q("nx_qd23", "autres", "Proportion de patients AVC déprimés selon le cours :", ["1 sur 2"], ["1 sur 100", "Aucun", "Tous"], "nx_m2"),
      q("nx_qd24", "autres", "Outil kiné pour les troubles urinaires :", ["Calendrier mictionnel"], ["Échelle d'Ashworth", "Test des cloches", "Tinetti"], "nx_m2")
    ],
    patients: [
      { id: "nx_pdoul", nom: "M. F., 70 ans · épaule douloureuse et SDRC gauche (cas d'entraînement)", origine: "invente", src: "nx_m2", desc: "AVC sylvien droit à 5 semaines, SDRC phase chaude main et épaule gauches, troubles de déglutition.", attrs: { hemi: "G", flasque: true, echarpe: "G", deglut: true, oedeme: ["mainG"], douleurs: [{ zone: "epauleG", type: "sdrc", eva: 6 }, { zone: "mainG", type: "sdrc", eva: 5 }] } }
    ],
    cas: [
      { id: "nx_casdoul", origine: "invente", src: ["nx_m2", "nx_alice"], patient: "nx_pdoul", titre: "Épaule douloureuse, SDRC et fausses routes",
        fiche: "Cas inventé à partir des cours (M2, alice). M. F., 70 ans, AVC sylvien droit il y a 5 semaines, hémiplégie gauche flasque. Main gauche gonflée, chaude, rouge ; épaule douloureuse (EVA 6/10) ; tousse pendant les repas.",
        etapes: [
          { type: "choix", titre: "Prise en charge de l'épaule", consigne: "Coche les mesures adaptées.", src: "nx_m2", items: [
            { t: "Écharpe (phase chaude) qui reprend aussi la main", ok: true, why: "Douleur + phase chaude." },
            { t: "Mobilisations douces sous le seuil douloureux, drainage, bains écossais", ok: true, why: "PEC du SDRC." },
            { t: "Séries de 30 flexions d'épaule à 180°", ok: false, why: "Conflit : 4-5 fois puis 90° chez le flasque." },
            { t: "Enfiler la chemise par le bras gauche d'abord", ok: true, why: "Habillage : côté atteint d'abord." },
            { t: "TENS si allodynie au toucher", ok: false, why: "TENS insupportable en cas d'allodynie." }
          ] },
          { type: "choix", titre: "Déglutition", consigne: "Quels conseils donner ?", src: "nx_alice", items: [
            { t: "Assis droit, menton rentré, tête tournée vers la gauche (côté plégique)", ok: true, why: "Le bol passe du côté sain." },
            { t: "Verre à bec pour éviter qu'il renverse", ok: false, why: "Le verre à bec fait étendre la tête." },
            { t: "Prévenir l'équipe et proposer des textures adaptées", ok: true, why: "Mixé, eau gélifiée." },
            { t: "Le coucher juste après le repas pour qu'il se repose", ok: false, why: "Attendre 30 min." }
          ] }
        ] }
    ]
  };

  // ═════════════ FICHE 7 : INSTALLATION, MOBILISATIONS, TRANSFERTS ═════════════
  const fInst = {
    id: "nx_installation", cell: "neuro", titre: "Hémiplégique : installation, mobilisations, étirements, transferts", court: "Installation hémiplég.", statut: "cours",
    resume: [
      "Phase flasque : kiné respiratoire préventive, installation (DD, DL côté sain), changement de position toutes les 3 h, mobilisations passives en amplitude complète, transferts au plus vite.",
      "MS flasque : pas de traction, flexion à 180° 4-5 fois puis 90°, pas de longues séries de RE, insister sur la main ; pas d'étirement sauf fléchisseurs des doigts.",
      "Spastique : commencer en DL par la scapula (rhomboïdes), mobiliser lentement de proximal à distal, étirer tous les muscles spastiques et rétractables.",
      "Transferts : fauteuil du côté sain, pivot sur la jambe saine, blocage du genou atteint ; pusher : ne jamais le redresser en poussant sur le côté plégique."
    ],
    pro: [
      { id: "installation", titre: "Installation au lit et au fauteuil", src: ["nx_m3t", "nx_1912", "nx_compl"], html:
        `<p><b>Pourquoi</b> : éviter positions vicieuses, escarres, rétractions, œdème, douleurs. Position vicieuse du flasque au MI : flexion, abduction et RE de hanche, flexion de genou, équin (« une semaine dans cette position et il n'arrivera plus à marcher »). Changer de position toutes les 3 h.</p>` +
        T([["Décubitus dorsal", "Oreiller (fer à cheval si déviation de la tête) ; coussin sous l'épaule et gouttière en proclive (main plus haute que l'épaule) ; coussin sous l'hémibassin contre la RE ; cheville neutre ; coussin sous les genoux si recurvatum"], ["Décubitus latéral côté SAIN (à privilégier)", "MS en proclive dans une gouttière, coude tendu ; coussin dans le dos ; coussin entre genoux et malléoles ; MI sain légèrement fléchi"], ["Décubitus latéral côté plégique", "En dernier recours (escarres du côté sain), épaule légèrement avancée"], ["Décubitus ventral", "Non (inconfort, ventilation)"], ["Fauteuil", "Coussin sous la hanche plégique (flasque), MS sur accoudoir élargi ou en écharpe, pieds à plat sur les repose-pieds"]], ["Position", "Détails"]) +
        `<p>Hémiparétique : il bouge et a une certaine coaptation, le coussin d'épaule n'est pas nécessaire. Spastique : coussin sous le genou (hyperextension), on retire les autres sauf éventuellement sous le coude.</p>` +
        W("« Pas de transfert sur le côté hémiplégique » (pratique M3) et « DL côté plégique en dernier recours » (théorie M3) ne se contredisent pas : l'un parle de transfert, l'autre d'installation.") },
      { id: "mobil", titre: "Mobilisations passives et étirements", src: ["nx_m3t", "nx_m3p", "nx_1912"], html:
        `<p><b>Objectifs</b> : <b>éviter</b> les pertes d'amplitude (« quand c'est 180°, c'est 180° »), œdème et TVP, escarres ; schéma corporel ; plasticité ; effet psychologique. Obligatoires jusqu'à la fin, en amplitudes complètes.</p>` +
        T([["MS flasque", "Pas de traction ; flexion à 180° 4-5 fois puis 90° ; pas de longues séries de RE (long biceps) ; recentrage de la tête humérale ; insister sur la main ; pas d'étirement sauf fléchisseurs des doigts"], ["MI flasque", "Toutes amplitudes ; cheville (œdème), orteils, RI de hanche ; étirer psoas, ischio-jambiers, triceps sural, moyen fessier"], ["Spastique", "Commencer en DL côté sain par la scapula (étirer les rhomboïdes) ; mobiliser lentement de proximal à distal ; voies de passage à l'épaule ; ne plus étirer le moyen fessier"], ["Étirements spastique MS", "Adducteurs, rotateurs internes, 3 grands, biceps, rond pronateur, fléchisseurs du poignet et des doigts"], ["Étirements spastique MI", "Grand fessier, adducteurs, rotateurs internes, quadriceps, triceps sural, fléchisseurs des orteils + psoas et ischios (rétractables)"]], ["Situation", "Consignes"]) +
        `<p><b>Technique de la scapula</b> : patient en DL côté sain, main du patient sur le genou du kiné ; une main sur l'épaule, l'autre en pince sur l'angle inférieur : sonnette externe, puis circumductions lentes.</p>` +
        `<p>Activo-passif chez l'hémiparétique flasque : prise bimanuelle, dissociation des ceintures, stabilisation d'épaule et de hanche, amorce du verrouillage du genou (« sans ce travail, il ne saura pas se mettre debout »).</p>` },
      { id: "respi", titre: "Phase aiguë : respiration et verticalisation", src: ["nx_m3t", "nx_marie", "nx_m2"], html:
        `<p>L'hémiplégique alité respire à <b>bas volume</b> : kiné respiratoire préventive dès les premiers jours (2-3 semaines), faire respirer à haut volume. Principe de l'UNV : le patient doit être alité le moins possible.</p>` +
        `<p><b>Verticalisation</b> (fauteuil, table) dès que possible, en surveillant l'hypotension orthostatique : ventilation, retour veineux, reins (moins d'infections), transit, densité osseuse, escarres, spasticité des MI diminuée, social.</p>` +
        `<p>Station assise travaillée dès le 1er ou 2e jour : miroir devant, kiné derrière, pieds au sol.</p>` },
      { id: "transferts", titre: "Transferts", src: ["nx_transf", "nx_m3p"], html:
        `<ol><li><b>DD → DL</b> : kiné du côté plégique, patient amené au bord du lit, prise bimanuelle ; fléchir les genoux, pont, tourner la tête du côté sain, rouler vers le côté sain ; coussins.</li>` +
        `<li><b>DL → assis</b> : le pied sain pousse le talon atteint hors du lit ; une main sous la tête, l'autre aux creux poplités ; oreille sur l'épaule, pousser sur le bras sain. Attention à la chute de l'autre côté.</li>` +
        `<li><b>Lit → fauteuil</b> : fauteuil parallèle au lit, <b>du côté sain</b>, freins mis, repose-pieds relevés ; kiné face au patient, mains aux fessiers, genoux du patient serrés, genou atteint bloqué, pied du kiné le long du bord externe du pied ; transfert du poids puis quart de tour sur la jambe saine.</li>` +
        `<li><b>Retour au lit</b> : même logique ; s'asseoir au tiers supérieur du lit pour ne pas devoir le remonter.</li>` +
        `<li><b>Hémiparétique autonome</b> : sortie du lit côté sain, bras parétique ramené devant, pas de perroquet ; se lever : pieds à plat, se pencher en avant, mains sur les cuisses, MS toujours devant ; pivoter avant de prendre les accoudoirs.</li>` +
        `<li><b>Chaise à chaise</b> (Bobath) : d'abord vers le côté sain, puis vers le côté atteint avec blocage du genou ; 2-3 feintes puis changement.</li>` +
        `<li><b>Relevé du sol</b> (patient qui marche) : MS en inhibition, poids sur la jambe saine, genou atteint au sol en premier ; à genoux → assis sur le côté sain ; se relever par 4 pattes et chevalier servant.</li></ol>` +
        W("Sur les freins, les supports divergent : « freins mis » au fauteuil puis « pas de frein » pour le retour au lit. Pour la sécurité, le fauteuil est freiné ; la mention vise sans doute la chaise que le kiné repousse.") },
      { id: "pusher", titre: "Pusher syndrome et héminégligence", src: ["nx_m3p", "nx_m3t", "nx_1912", "nx_1212"], html:
        `<p><b>Pusher</b> : le patient pousse activement vers son côté plégique. Ne jamais le redresser par pression sur le côté plégique ; main du kiné sur l'épaule saine (« appuyez-vous dessus »), cible à toucher avec la main saine ; kiné derrière, puis à côté du côté atteint, puis devant ; cônes du plus facile au plus difficile ; planche de Freeman sous les fesses ; table de verticalisation en DL côté sain (environ 30 min, effet de 1-2 h, à répéter).</p>` +
        `<p><b>Héminégligence</b> : en séance, se placer progressivement du côté négligé et stimuler sans arrêt (fatigant pour les deux) ; dans la vie quotidienne, placer les objets essentiels dans le champ visible et les objets non essentiels dans le champ négligé ; aller chercher sa main plégique avec la main saine en partant du côté non négligé ; miroir à 2-3 m si l'espace péri-personnel est négligé.</p>` }
    ],
    qcm: [
      q("nx_qi1", "installation", "Décubitus latéral à privilégier chez l'hémiplégique :", ["Sur le côté sain"], ["Sur le côté plégique", "Décubitus ventral", "Aucun, uniquement le dos"], "nx_m3t"),
      q("nx_qi2", "installation", "Pourquoi la gouttière du MS est-elle en proclive (main plus haute) ?", ["Favoriser le retour veineux et éviter l'œdème de la main"], ["Augmenter la spasticité", "Étirer le deltoïde", "Pour la toilette"], "nx_m3t"),
      q("nx_qi3", "installation", "Coussin sous l'hémibassin plégique en DD :", ["Éviter la rotation externe de hanche"], ["Favoriser la flexion de hanche", "Prévenir le recurvatum", "Soulager le sacrum"], "nx_m3t"),
      q("nx_qi4", "installation", "Position vicieuse du MI flasque (plusieurs réponses) :", ["Rotation externe de hanche", "Flexion de genou", "Équin"], ["Adduction et RI de hanche", "Recurvatum"], "nx_m3t"),
      q("nx_qi5", "installation", "Le décubitus ventral chez l'hémiplégique :", ["Est déconseillé"], ["Est la position de choix", "Est obligatoire la nuit", "Prévient la subluxation"], "nx_1912"),
      q("nx_qi6", "installation", "Au fauteuil, on vérifie que (plusieurs réponses) :", ["Les pieds sont à plat sur les repose-pieds", "Le MS repose sur un accoudoir élargi ou une écharpe"], ["Le bras pend dans le vide", "Le pied est coincé derrière le repose-pied"], "nx_m3t"),
      q("nx_qi7", "mobil", "Flexion d'épaule chez l'hémiplégique flasque :", ["Jusqu'à 180° 4-5 fois, puis réduire à 90°"], ["Toujours au-delà de 180°", "Jamais au-delà de 30°", "Pas de mobilisation de l'épaule"], "nx_m3t"),
      q("nx_qi8", "mobil", "Au stade flasque, quel étirement fait-on au MS ?", ["Seulement les fléchisseurs des doigts"], ["Le biceps intensivement", "Tous les muscles", "Le deltoïde"], "nx_m3t"),
      q("nx_qi9", "mobil", "Si peu de temps, au MS flasque on insiste sur :", ["La main"], ["L'épaule en RE", "Le coude seulement", "Rien"], "nx_m3t"),
      q("nx_qi10", "mobil", "Chez le spastique, par quoi commencer la mobilisation du MS ?", ["La scapula en DL côté sain (étirement des rhomboïdes)"], ["La flexion d'épaule en DD", "Les doigts en traction", "Le coude à vitesse rapide"], "nx_m3t"),
      q("nx_qi11", "mobil", "Mobiliser un membre spastique se fait :", ["Lentement, de proximal à distal"], ["Rapidement pour vaincre la spasticité", "De distal à proximal à grande vitesse", "Seulement en actif"], "nx_m3p"),
      q("nx_qi12", "mobil", "Le moyen fessier chez le spastique :", ["On ne l'étire plus (la hanche part en dedans)"], ["On l'étire intensivement", "Il est toujours spastique", "On le renforce contre résistance maximale"], "nx_m3t"),
      q("nx_qi13", "mobil", "Muscles rétractables (non spastiques) à étirer chez le spastique au fauteuil :", ["Psoas et ischio-jambiers"], ["Deltoïde et trapèze", "Fibulaires", "Abdominaux"], "nx_m3t"),
      q("nx_qi14", "mobil", "Objectif de la mobilisation passive :", ["Éviter les pertes d'amplitude (prévention)"], ["Supprimer la spasticité définitivement", "Renforcer", "Diminuer les amplitudes"], "nx_m3t"),
      q("nx_qi15", "respi", "Pourquoi la kiné respiratoire dès les premiers jours ?", ["L'alité hypoventile (bas volume) et s'infecte"], ["Pour augmenter la spasticité", "Pour tester la déglutition", "Ce n'est pas utile"], "nx_m3t"),
      q("nx_qi16", "respi", "Bénéfices de la verticalisation (plusieurs réponses) :", ["Meilleure ventilation", "Moins d'ostéoporose", "Spasticité des MI diminuée"], ["Plus d'escarres", "Plus d'infections urinaires"], "nx_marie"),
      q("nx_qi17", "transferts", "De quel côté placer le fauteuil pour le transfert lit-fauteuil ?", ["Du côté sain"], ["Du côté plégique", "Derrière le patient", "Indifférent"], "nx_transf"),
      q("nx_qi18", "transferts", "Pendant le pivot, le kiné :", ["Bloque le genou atteint et place son pied le long du bord externe du pied du patient"], ["Tire le bras plégique", "Laisse le patient seul", "Soulève le patient sous les aisselles"], "nx_transf"),
      q("nx_qi19", "transferts", "L'hémiparétique qui sort seul du lit doit éviter :", ["D'utiliser le perroquet"], ["De sortir du côté sain", "De pousser sur le bras sain", "De poser les deux pieds au sol"], "nx_transf"),
      q("nx_qi20", "transferts", "Pour s'asseoir au lit, viser :", ["Le tiers supérieur du lit"], ["Le pied du lit", "Le milieu exact", "Le bord côté mur"], "nx_transf"),
      q("nx_qi21", "transferts", "Mise au sol d'un hémiparétique qui marche : quel genou au sol en premier ?", ["Le genou parétique (poids sur la jambe saine)"], ["Le genou sain", "Les deux en même temps", "Aucun, il s'assoit directement"], "nx_transf"),
      q("nx_qi22", "transferts", "Chaise à chaise : on commence vers :", ["Le côté sain"], ["Le côté atteint", "L'arrière", "Indifférent"], "nx_transf"),
      q("nx_qi23", "pusher", "Face à un pusher, il ne faut jamais :", ["Le redresser en poussant sur son côté plégique"], ["Lui donner une cible côté sain", "Lui demander de s'appuyer sur la main du kiné posée sur l'épaule saine", "Utiliser un miroir"], "nx_m3p"),
      q("nx_qi24", "pusher", "Table de verticalisation chez le pusher :", ["En décubitus latéral sur le côté sain, à répéter (effet de 1-2 h)"], ["Sur le ventre", "Une seule fois suffit", "Interdite"], "nx_m3t"),
      q("nx_qi25", "pusher", "Héminégligent : dans la chambre, on place :", ["Les objets non essentiels dans le champ négligé"], ["Tous les objets essentiels dans le champ négligé", "Rien du côté négligé", "Le téléphone hors de portée"], "nx_1912"),
      q("nx_qi26", "pusher", "Miroir et négligence de l'espace péri-personnel :", ["Placer le miroir à 2-3 m (espace extra-personnel)"], ["Le placer collé au visage", "Ne jamais utiliser de miroir", "Le placer du côté négligé à 10 cm"], "nx_1912")
    ],
    patients: [
      { id: "nx_pinst", nom: "M. H., 74 ans · hémiplégie gauche flasque J+3 (cas d'entraînement)", origine: "invente", src: "nx_m3t", desc: "AVC sylvien droit, au lit en neurologie aiguë, héminégligence, regard dévié à droite.", attrs: { hemi: "G", flasque: true, regard: "D", escarre: ["talonG"] } }
    ],
    cas: [
      { id: "nx_casinst", origine: "invente", src: ["nx_m3t", "nx_transf", "nx_1912"], patient: "nx_pinst", titre: "Première semaine d'un hémiplégique flasque",
        fiche: "Cas inventé à partir des cours M3 et du CR 19/12/2024. M. H., 74 ans, AVC sylvien droit il y a 3 jours, hémiplégie gauche flasque, héminégligence ; rougeur au talon gauche.",
        etapes: [
          { type: "choix", titre: "Installation et prévention", consigne: "Coche les mesures adaptées.", src: "nx_m3t", items: [
            { t: "DL côté droit (sain) avec MS gauche en gouttière proclive, coussin entre genoux et malléoles", ok: true, why: "Installation de choix." },
            { t: "Décubitus ventral la nuit", ok: false, why: "Déconseillé." },
            { t: "Changer de position toutes les 3 h et décharger le talon", ok: true, why: "Prévention des escarres." },
            { t: "Kiné respiratoire préventive à haut volume", ok: true, why: "Il hypoventile." }
          ] },
          { type: "choix", titre: "Mobilisation et transfert", consigne: "Coche ce que tu fais.", src: "nx_transf", items: [
            { t: "Mobiliser l'épaule sans traction, 4-5 flexions à 180° puis 90°", ok: true, why: "Protection de l'épaule flasque." },
            { t: "Étirer longuement le biceps", ok: false, why: "Pas d'étirement au MS flasque sauf fléchisseurs des doigts." },
            { t: "Mettre le fauteuil du côté droit pour le premier lever, écharpe à gauche", ok: true, why: "Côté sain ; écharpe avant tout transfert." },
            { t: "Le remonter dans le lit en le tirant sous les bras", ok: false, why: "Manipulation traumatisante pour l'épaule." },
            { t: "Se placer progressivement du côté gauche pour stimuler l'hémicorps négligé", ok: true, why: "Stimuler sans arrêt le côté négligé." }
          ] }
        ] }
    ]
  };

  // ═════════════ ENREGISTREMENT DES FICHES ═════════════
  const NEW = [fExam, fAnam, fBil, fPyr, fConc, fDoul, fInst];
  for (const p of NEW) M.PATHOS[p.id] = p;
  const CN = M.CELLS.find(c => c.id === "neuro");
  if (CN) for (const p of NEW) if (!CN.pathos.includes(p.id)) CN.pathos.push(p.id);

  // ═════════════ ENRICHISSEMENT DES FICHES AVC ═════════════
  const SY = M.PATHOS["avc-sylvien"], RE = M.PATHOS["avc-rea"];
  if (SY) {
    SY.pro.push(
      { id: "nx_ms", titre: "Rééducation du membre supérieur (CR 17/10/2024 et 06/02/2025)", src: ["nx_ms1017", "syl0602"], html:
        `<p><b>Deux principes</b> (AVC pariétal gauche) : (1) utiliser des <b>objets fonctionnels</b> du quotidien (une bouteille n'active pas les mêmes aires qu'une balle) ; (2) le proximal récupère au détriment du distal : <b>stimuler d'abord le distal</b> en inhibant le proximal ; on ne travaille pas l'épaule sauf chez le flasque (éviter la décoaptation).</p>` +
        `<p><b>Bilans cités</b> : constat, syncinésies, recherche de SDRC, discrimination de 2 points (≤ 1 cm à la main), Bobath MS avec réglettes.</p>` +
        T([["Ballon", "Tendre les bras, lâcher puis envoyer le ballon ; plus difficile avec une balle plus petite ; face à face : réactions posturales"], ["Cerceaux", "Grand cerceau plus facile ; tourner dans le sens de la spasticité = plus facile, sens opposé = plus difficile"], ["Bâtons de Perfetti", "Plus les bâtons sont hauts, plus c'est difficile ; installation assise"], ["Skate + élastique (06/02)", "Flexion-extension du coude avec repère visuel : triceps concentrique et excentrique, inhibition du biceps"], ["Appui du MS spastique (06/02)", "Appui sur la table pendant que le MS sain attrape une balle : verrouillage du coude, régulation du tonus"], ["Balle au mur (06/02)", "Extension du coude, étirement dynamique de la chaîne spastique"]], ["Exercice", "Principe et progression"]) },
      { id: "nx_equi", titre: "Équilibre et marche : exercices des CR (2024-25, Lise)", src: ["nx_ex1128", "nx_l0911", "nx_l2311"], html:
        `<p>Après un AVC, les réactions d'équilibration, de redressement et parachutes sont altérées : on travaille les <b>poussées</b>, le <b>pas chassé</b> et le « Sirtaki » (un pied devant, un pied derrière, de côté) comme « assurance antichute » (09/11).</p>` +
        T([["Ballon (sur surface instable)", "Attraper un objet côté sain, puis côté atteint avec aide au coude, puis en alternance"], ["Poussées debout", "Avant-arrière puis latérales, sans bouger les pieds ; réduire la base, surface en mousse"], ["Pente pour le steppage", "Glisser l'avant-pied le long d'une pente (éversion + flexion dorsale), tenir 3 à 5 s, 5 à 10 fois"], ["Step 10-15 cm", "Monter sur le pied atteint, genou du kiné devant ; descente lente (excentrique du quadriceps)"], ["Marques colorées", "Poser le pied atteint sur des marques devant, de côté, derrière ; puis sans regarder (sensibilité profonde, symétrie)"], ["Transfert de poids (2311)", "Entre les barres, genou du kiné devant le genou atteint ; essuie sous le pied ; pont puis debout"], ["Passage du pas (2311)", "Marques au sol, mains au creux poplité et aux orteils ; si échec : retour sur la table (4 pattes, ramper)"], ["Steppage (2311)", "Planche de Freeman bloquée ; 3 couleurs à 0°, 45°, 90° à pointer"]], ["Exercice", "Principe"]) +
        W("Le cas du 09/11 annonce « Bobath 2,5/5 » et « Ashworth 1/5 » : ces échelles ne sont pas sur 5 (Bobath 0-2, Ashworth 0-4).") }
    );
    SY.qcm.push(
      q("nx_qs1", "nx_ms", "Premier principe de rééducation du MS (CR 17/10/2024) :", ["Utiliser des objets fonctionnels du quotidien"], ["Utiliser uniquement des balles", "Travailler en analytique pur", "Commencer par l'épaule chez tous"], "nx_ms1017"),
      q("nx_qs2", "nx_ms", "Selon le CR 17/10/2024, on stimule d'abord :", ["Le distal, en inhibant le proximal"], ["L'épaule chez tous les patients", "Le tronc uniquement", "Le côté sain"], "nx_ms1017"),
      q("nx_qs3", "nx_ms", "Cerceau : tourner dans le sens de la spasticité est :", ["Plus facile"], ["Plus difficile", "Interdit", "Sans effet"], "nx_ms1017"),
      q("nx_qs4", "nx_ms", "Bâtons de Perfetti plus hauts :", ["Plus difficile"], ["Plus facile", "Sans effet", "Réservés au MI"], "nx_ms1017"),
      q("nx_qs5", "nx_ms", "Pourquoi travailler quand même l'épaule chez un patient flasque ?", ["Éviter une trop grande décoaptation"], ["Pour la force maximale", "Pour la sensibilité", "On ne la travaille jamais"], "nx_ms1017"),
      q("nx_qs6", "nx_equi", "Exercices « assurance antichute » du 09/11 (plusieurs réponses) :", ["Pas chassé", "Sirtaki (un pied devant, un derrière)", "Réactions avant-arrière"], ["Course à pied", "Saut à la corde"], "nx_l0911"),
      q("nx_qs7", "nx_equi", "Exercice de la pente pour le steppage : maintien ?", ["3 à 5 s, 5 à 10 répétitions"], ["1 minute, 50 répétitions", "Aucun maintien", "10 s, 1 répétition"], "nx_ex1128"),
      q("nx_qs8", "nx_equi", "Step de 10-15 cm : que travaille la descente lente ?", ["L'excentrique du quadriceps du côté atteint"], ["Le psoas du côté sain", "Le triceps brachial", "Les abdominaux"], "nx_ex1128"),
      q("nx_qs9", "nx_equi", "Passage du pas impossible debout (2311). Que faire ?", ["Revenir sur la table (4 pattes, ramper) en expliquant pourquoi"], ["Insister debout jusqu'à réussite", "Donner une tribune", "Arrêter la séance"], "nx_l2311"),
      q("nx_qs10", "nx_equi", "Faut-il étirer le quadriceps spastique d'un hémiparétique de 2311 qui a de la motricité ?", ["Oui : la spasticité gênerait les autres défauts de marche"], ["Non, jamais", "Seulement s'il est à 4", "Seulement en réanimation"], "nx_l2311"),
      q("nx_qs11", "nx_equi", "Marques colorées pour le pied atteint, puis sans regarder : objectif ?", ["Sensibilité profonde et symétrie autour de la ligne médiane"], ["Renforcer le quadriceps", "Travailler la déglutition", "Évaluer le Glasgow"], "nx_ex1128"),
      q("nx_qs12", "bilans", "Patient héminégligent pour la sensibilité (2504) : quel côté tester ?", ["Le côté plégique ; le côté sain sert seulement à expliquer"], ["Uniquement le côté sain", "Les deux en même temps", "Aucun"], "nx_l2504"),
      q("nx_qs13", "ttt", "Exercice de statesthésie (2504) : en cas d'erreur, tu :", ["Replaces le pied dans la bonne position pour qu'il réenregistre"], ["Dis « faux » et passes à la suite", "Arrêtes l'exercice", "Augmentes la vitesse"], "nx_l2504"),
      q("nx_qs14", "bilans", "Rapport de stage : TUG 13 s et Berg 46/56 chez un hémiparétique chronique. Interprétation ?", ["Mobilité acceptable, équilibre juste au-dessus du seuil AVC de 45"], ["Normal, rien à travailler", "Risque de chute de 100 %", "Fauteuil indispensable"], "nx_rapport"),
      q("nx_qs15", "obj", "Dans le rapport, quelle méthode est choisie pour la spasticité des fléchisseurs du coude et du poignet ?", ["Perfetti"], ["Kabat", "Tribune", "CIMT stricte"], "nx_rapport"),
      q("nx_qs16", "ttt", "CR 19/12/2024, groupe 3 : 2e exercice Perfetti avec barrettes sous les doigts. Barrette haute :", ["Plus difficile (fin de course)"], ["Plus facile", "Sans effet", "Interdite"], "nx_1912"),
      q("nx_qs17", "ttt", "CR 19/12/2024 : pourquoi ne pas multiplier les exercices bimanuels au stade J+10 ?", ["Le membre sain guide le membre atteint (surutilisation)"], ["Ils sont trop faciles", "Ils sont interdits", "Ils fatiguent le kiné"], "nx_1912"),
      q("nx_qs18", "ttt", "CR 19/12/2024, groupe 4 : exercice de rasage ou coiffage devant le miroir. Objectif ?", ["Prise de conscience de la négligence par une tâche fonctionnelle"], ["Renforcement du deltoïde", "Travail de la déglutition", "Bilan de la sensibilité"], "nx_1912")
    );
    SY.patients.push(
      { id: "nx_p1128", nom: "M. G., ancien camionneur · AVC sylvien gauche à 5 semaines", origine: "cours", src: "nx_ex1128", desc: "Hémiparésie droite, légère spasticité, un peu de motricité et de sensibilité, marche avec une canne ; veut reprendre le camion ; chute vers la droite.", attrs: { hemi: "D", aide: "canne", aideCote: "G", steppage: "D" } },
      { id: "nx_p1017", nom: "Patient AVC pariétal gauche (rééducation du MS)", origine: "cours", src: "nx_ms1017", desc: "Hémiparésie droite à prédominance brachiale, troubles sensitifs de la main.", attrs: { hemi: "D" } },
      { id: "nx_p0911", nom: "Homme de 50 ans, camionneur · AVC fronto-pariétal droit à 4-5 semaines", origine: "cours", src: "nx_l0911", desc: "Hémiparésie gauche, spasticité légère, troubles sensitifs, canne ; tient 5-6 s sans canne ; surpoids.", attrs: { hemi: "G", aide: "canne", aideCote: "D" } },
      { id: "nx_p2311", nom: "Homme de 50 ans, camionneur · AVC fronto-pariétal, hémiparésie droite à 5-6 semaines", origine: "cours", src: "nx_l2311", desc: "Ashworth 2 (schéma classique), sensibilité 5/10, Bobath 1/2 ; tient debout avec une canne, n'a pas encore marché.", attrs: { hemi: "D", aide: "canne", aideCote: "G", fauchage: "D" } },
      { id: "nx_p2504", nom: "Patient de 71 ans · AVC fronto-pariétal droit à 4 semaines", origine: "cours", src: "nx_l2504", desc: "Hémiplégie gauche, héminégligence, troubles sensitifs à évaluer.", attrs: { hemi: "G", regard: "D", aide: "fauteuil" } },
      { id: "nx_prap", nom: "M. C., 57 ans · AVC hémorragique chronique (4 ans), hémiparésie droite", origine: "cours", src: "nx_rapport", desc: "Spasticité 3/4 coude, poignet, doigts et fléchisseurs plantaires ; opéré de la cheville et du coude ; marche 5-6 km/j ; padel et golf.", attrs: { hemi: "D", douleurs: [{ zone: "poignetD", type: "mecanique", eva: 3 }] } },
      { id: "nx_p1912b", nom: "Homme de 72 ans · AVC sylvien droit, 4 stades (19/12/2024)", origine: "cours", src: "nx_1912", desc: "Hémiplégie gauche, héminégligence, chute contre un radiateur, non thrombolysé.", attrs: { hemi: "G", flasque: true, regard: "D", douleurs: [{ zone: "epauleG", type: "mecanique" }] } }
    );
    SY.cas.push(
      { id: "nx_cas1128", origine: "cours", src: ["nx_ex1128"], patient: "nx_p1128", titre: "AVC sylvien gauche à 5 semaines : ancien camionneur qui veut reprendre la route",
        fiche: "Homme, AVC sylvien gauche il y a 5 semaines : hémiparésie droite, légère spasticité, un peu de motricité et de sensibilité, marche avec canne. Ancien camionneur, veut reprendre ce travail. Il a tendance à chuter du côté droit.",
        etapes: [
          { type: "choix", titre: "Objectifs", consigne: "Coche les objectifs justifiés.", src: "nx_ex1128", items: [
            { t: "Améliorer les réactions posturales anticipatrices et l'équilibre dynamique (risque de chute à droite)", ok: true, why: "Réactions parachutes et de redressement altérées." },
            { t: "Corriger le steppage (spasticité légère du mollet, releveurs déficitaires)", ok: true, why: "Exercice 3 du CR." },
            { t: "Améliorer le verrouillage du genou et l'appui unipodal à droite", ok: true, why: "Exercice 4." },
            { t: "Améliorer la sensibilité profonde et la symétrie", ok: true, why: "Exercice 5." },
            { t: "Renforcer le côté sain pour qu'il compense", ok: false, why: "Stimuler le côté sain inhibe le côté atteint en phase précoce." }
          ] },
          { type: "choix", titre: "Exercices", consigne: "Coche les exercices conformes au CR.", src: "nx_ex1128", items: [
            { t: "Sur ballon : attraper un objet côté sain, puis côté atteint avec aide au coude, puis en alternance", ok: true, why: "Progression du facile au difficile." },
            { t: "Poussées debout sans bouger les pieds, puis base réduite et mousse", ok: true, why: "Contrôle postural." },
            { t: "Glisser l'avant-pied droit sur une pente, tenir 3 à 5 s, 5 à 10 fois", ok: true, why: "Active tibial antérieur et fibulaires." },
            { t: "Step 10-15 cm : monter sur le pied droit, descendre lentement", ok: true, why: "Verrouillage + excentrique." },
            { t: "Marcher les yeux fermés sur une poutre dès la 1re séance", ok: false, why: "Pas de mise en échec ; progression." }
          ] }
        ] },
      { id: "nx_cas1017", origine: "cours", src: ["nx_ms1017"], patient: "nx_p1017", titre: "AVC pariétal gauche : rééducation du membre supérieur",
        fiche: "Patient AVC pariétal gauche (CR 17/10/2024) : hémiparésie droite à prédominance brachiale, troubles sensitifs de la main. Objectif : récupérer l'usage de la main.",
        etapes: [
          { type: "bilans", titre: "Bilans du MS", consigne: "Choisis les bilans cités par le CR, dans l'ordre.", ordre: ["Constat d'attitude", "Syncinésies", "Trophique (SDRC)", "Sensibilité", "Moteur"], items: [
            { b: "Constat d'attitude", ok: true, r: "MS droit en flexion légère, main peu utilisée." },
            { b: "Syncinésies", ok: true, r: "Flexion du coude quand il lève le bras (coordination).", tests: ["nx_syncin"] },
            { b: "Trophique (SDRC)", ok: true, r: "Pas d'œdème, pas de chaleur." },
            { b: "Sensibilité", ok: true, r: "Discrimination de 2 points altérée à la main (normalement ≤ 1 cm).", tests: ["nx_2pts", "picTouche"] },
            { b: "Moteur", ok: true, r: "Bobath MS avec réglettes : préhension fine 1.", tests: ["moteur"] },
            { b: "Testing de tous les muscles du MS", ok: false, r: "Pathologie centrale : le Bobath est préféré." }
          ] },
          { type: "choix", titre: "Exercices", consigne: "Coche les exercices conformes aux principes du CR.", src: "nx_ms1017", items: [
            { t: "Prendre et porter une vraie bouteille d'eau", ok: true, why: "Objet fonctionnel." },
            { t: "Stimuler la main même si elle bouge peu, en inhibant le proximal", ok: true, why: "Le distal d'abord." },
            { t: "Cerceau tourné d'abord dans le sens de la spasticité, puis à l'opposé", ok: true, why: "Du facile au difficile." },
            { t: "Travailler surtout l'épaule pendant des semaines", ok: false, why: "L'épaule récupérera ; sauf flasque." }
          ] }
        ] },
      { id: "nx_cas0911", origine: "cours", src: ["nx_l0911"], patient: "nx_p0911", titre: "AVC fronto-pariétal droit à 4-5 semaines : améliorer l'équilibre",
        fiche: "Homme de 50 ans, camionneur (transport international), AVC fronto-pariétal droit il y a 4-5 semaines. Hémiparésie gauche, spasticité légère (schéma classique), troubles sensitifs superficiels et profonds, pas de douleur, pas de trouble cognitif. Marche avec canne, tient 5-6 s sans canne. En centre de rééducation 7 j/7. Hygiène de vie plutôt mauvaise, surpoids.",
        etapes: [
          { type: "lecture", titre: "Consigne du cours", html: `<p>Construire un programme de <b>10 à 20 exercices</b> pour améliorer l'équilibre. Les profs insistent sur l'<b>« assurance antichute »</b> : pas chassé, Sirtaki, réactions avant-arrière, poussées.</p>` + W("Les notes indiquent « Bobath 2,5/5 » et « Ashworth 1/5 » : cotations impossibles sur ces échelles (Bobath 0-2, Ashworth 0-4).") },
          { type: "choix", titre: "Programme", consigne: "Coche les exercices adaptés.", src: "nx_l0911", items: [
            { t: "Poussées avant-arrière et latérales, d'abord faibles et annoncées", ok: true, why: "Réactions d'équilibration." },
            { t: "Pas chassé latéral vers le côté gauche entre les barres", ok: true, why: "Transfert de poids latéral." },
            { t: "Sirtaki : un pied devant l'autre en se déplaçant de côté", ok: true, why: "Cité par les profs." },
            { t: "Travail sensitif du pied gauche avant les exercices d'équilibre difficiles yeux fermés", ok: true, why: "Les troubles sensitifs altèrent l'équilibre." },
            { t: "Appui unipodal gauche 1 minute yeux fermés d'emblée", ok: false, why: "Il tient 5-6 s sans canne : mise en échec." }
          ] }
        ] },
      { id: "nx_cas2311", origine: "cours", src: ["nx_l2311"], patient: "nx_p2311", titre: "Hémiparétique droit à 5-6 semaines : améliorer la marche",
        fiche: "Homme de 50 ans, camionneur, AVC fronto-pariétal, hémiparésie droite depuis 5-6 semaines. Spasticité qui s'installe (Ashworth 2, schéma classique), sensibilité à 5/10 un peu partout, Bobath 1/2 (en progression). Tient debout avec une canne, n'a pas encore marché. Objectif : reprendre le travail.",
        etapes: [
          { type: "choix", titre: "Raisonnement", consigne: "Coche les choix défendus en cours.", src: "nx_l2311", items: [
            { t: "Commencer par étirer tous les muscles spastiques, quadriceps compris", ok: true, why: "Il a de la motricité ; la spasticité gênerait les autres défauts." },
            { t: "Transfert de poids entre les barres, genou du kiné devant le genou droit", ok: true, why: "Base de la marche." },
            { t: "Passage du pas sur des marques au sol ; si échec, retour sur la table Bobath", ok: true, why: "Chercher la cause (fauchage, spasticité, ischios)." },
            { t: "Stabilité de hanche à genoux sur la table Bobath (coussin sur les chevilles, s'asseoir et se relever)", ok: true, why: "Stabilité antéro-postérieure." },
            { t: "Planche de Freeman bloquée et 3 couleurs (0°, 45°, 90°) pour le steppage", ok: true, why: "Exercice du groupe." },
            { t: "Parcours de marche complet hors barres dès la 1re séance", ok: false, why: "Analytique d'abord ; il n'a pas encore marché." }
          ] }
        ] },
      { id: "nx_cas2504", origine: "cours", src: ["nx_l2504"], patient: "nx_p2504", titre: "Bilan sensitif d'un patient héminégligent (71 ans, J+28)",
        fiche: "Patient de 71 ans, hémiplégie gauche sur AVC ischémique fronto-pariétal droit il y a 4 semaines. Héminégligence. Évaluer sa sensibilité puis proposer un exercice.",
        etapes: [
          { type: "choix", titre: "Avant et pendant le test", consigne: "Coche les bonnes pratiques.", src: "nx_l2504", items: [
            { t: "Vérifier l'orientation, la compréhension, l'héminégligence et l'anosognosie avant de tester", ok: true, why: "Distinguer vrai trouble sensitif et défaut d'attention." },
            { t: "Tester seulement le côté plégique ; le côté sain sert à expliquer", ok: true, why: "Le côté sain risque de perturber." },
            { t: "Le stimuler sans arrêt : « regardez votre bras gauche »", ok: true, why: "Garder l'attention sur le côté négligé." },
            { t: "Tester la sensibilité thermique (plaque chauffante, risque de brûlure)", ok: true, why: "Utile chez l'héminégligent." },
            { t: "Commencer en proximal en phase aiguë, sans oublier de tester le proximal même si le distal va bien", ok: true, why: "Récupération parfois inversée." },
            { t: "Conclure à une anesthésie s'il ne répond pas", ok: false, why: "Il peut s'agir d'un défaut d'attention." }
          ] },
          { type: "lecture", titre: "Exercice de statesthésie", html: `<p>3 repères au sol ; on place le pied sur chaque repère pendant que le patient regarde ; yeux fermés pour enregistrer ; puis on place le pied et il dit « 1, 2 ou 3 », il ouvre les yeux pour vérifier ; en cas d'erreur, on replace le pied au bon endroit pour qu'il réenregistre. <b>Kinesthésie</b> : même exercice, c'est le patient qui déplace son pied (s'il en a la motricité).</p>` }
        ] },
      { id: "nx_casrap", origine: "cours", src: ["nx_rapport"], patient: "nx_prap", titre: "Rapport de stage : AVC hémorragique chronique (57 ans, 4 ans)",
        fiche: "M. C., 57 ans, 1,79 m, 72 kg. AVC hémorragique en avril 2019 (côté de la lésion non précisé dans le rapport), atteinte motrice à droite, droitier. 2 semaines de réanimation, 8 mois de centre. Opéré pour la spasticité (cheville 2021, coude 2023). Baclofène. Rééducation 3 fois par semaine en cabinet.",
        etapes: [
          { type: "anamnese", titre: "Anamnèse", consigne: "Choisis tes questions.", items: [
            { q: "Histoire : que s'est-il passé ?", p: 1, r: "S'est endormi normalement ; vers minuit, malaise, puis plus aucun souvenir ; 2 semaines en réanimation, 8 mois en centre ; parole récupérée depuis un an et demi." },
            { q: "Côté de la lésion, coma ?", p: 1, r: "Non précisé : le correcteur l'a reproché (« préciser le côté de la lésion et s'il est resté dans le coma »)." },
            { q: "Antécédents et chirurgies ?", p: 1, r: "Opérations pour spasticité : cheville (2021), coude (mars 2023) ; un oncle a fait un AVC." },
            { q: "Médication ?", p: 1, r: "Baclofène : 1 le matin, 2 à midi, 1 le soir." },
            { q: "Habitation, AVJ, chutes ?", p: 2, r: "Maison avec étage ; 100 % autonome ; aucune chute." },
            { q: "Loisirs, conduite ?", p: 2, r: "Padel et golf, marche 5-6 km/j ; conduit une voiture adaptée (pied gauche)." },
            { q: "Motivation, objectifs ?", p: 1, r: "Très motivé ; aimerait recourir." },
            { q: "Fatigue ?", p: 2, r: "4 à 7/10 en fin d'activité selon l'intensité." }
          ] },
          { type: "bilans", titre: "Bilans", consigne: "Sélectionne les bilans utiles, dans l'ordre.", ordre: ["Constat d'attitude", "Douleur", "Articulaire", "Sensibilité", "Tonus", "Moteur", "Équilibre", "Marche"], items: [
            { b: "Constat d'attitude", ok: true, r: "Vient seul, souriant, boiterie, bras droit légèrement en position spastique." },
            { b: "Douleur", ok: true, r: "Poignet droit, raideur constante, EVA 3/10, aggravée par les charges." },
            { b: "Articulaire", ok: true, r: "RE d'épaule -30°, extension du coude -15°, flexion dorsale de cheville -30°, flexion plantaire -10° (côté droit)." },
            { b: "Sensibilité", ok: true, r: "Pic-touche MS 7/10, MI 5/10, pied 2/10 ; 3 positions de l'hallux 10/10.", tests: ["picTouche", "sensPos"] },
            { b: "Tonus", ok: true, r: "Ashworth 1 à l'épaule ; 3/4 fléchisseurs du coude, du poignet et des doigts ; 3/4 fléchisseurs plantaires et des orteils.", tests: ["mas"] },
            { b: "Moteur", ok: true, r: "Bobath : ouverture de la main 1/2, stabilisation postérieure de hanche 1/2, flexion dorsale 1/2, éversion 1/2 ; le reste 2/2.", tests: ["moteur"] },
            { b: "Équilibre", ok: true, r: "Assis et debout bipodal yeux fermés maîtrisés ; unipodal droit impossible ; Berg 46/56.", tests: ["berg"] },
            { b: "Marche", ok: true, r: "Fauchage 1/2, steppage 1/2, longueur de pas 1/2, dissociation 1/2 ; TUG 13 s.", tests: ["nx_marche02", "tug"] },
            { b: "6MWT", ok: false, r: "Non réalisé : il marche 5-6 km par jour." },
            { b: "Sensibilité du côté gauche", ok: false, r: "Correcteur : « pas de raison de faire la sensibilité à gauche »." }
          ] },
          { type: "choix", titre: "Objectifs à court terme", consigne: "Coche les objectifs du rapport.", src: "nx_rapport", items: [
            { t: "Diminuer la douleur du poignet droit (massage, étirements, mobilisations)", ok: true, why: "Plainte du patient." },
            { t: "Améliorer le contrôle de la spasticité des fléchisseurs du coude et du poignet (Perfetti)", ok: true, why: "Spasticité 3/4." },
            { t: "Améliorer l'unipodal (Airex, poussées, double tâche)", ok: true, why: "Unipodal droit impossible." },
            { t: "Diminuer les défauts de marche (fauchage, steppage, longueur de pas, dissociation)", ok: true, why: "Cotations à 1/2." },
            { t: "Recommencer la course à pied en compétition", ok: false, why: "Il sait lui-même que ce n'est pas réaliste." }
          ] }
        ] },
      { id: "nx_cas1912b", origine: "cours", src: ["nx_1912"], patient: "nx_p1912b", titre: "AVC sylvien droit (72 ans) : les 4 stades détaillés",
        fiche: "Homme de 72 ans, AVC sylvien droit, chute contre un radiateur, non thrombolysé ; hémiplégie gauche, héminégligence, aucun trouble sensitif. Stade 1 : réa ; stade 2 : J+10 en neuro aiguë ; stade 3 : 3 semaines plus tard en revalidation ; stade 4 : 3 mois plus tard au cabinet.",
        etapes: [
          { type: "lecture", titre: "Stade 1 : réanimation", html: `<p>Alité, sans motricité, regard vers la droite, position vicieuse possible à gauche (flexion, abduction et RE de hanche, flexion du genou, varus équin). Objectifs : encombrement, installation (DD, DL côté sain, côté plégique en dernier recours, pas de DV ; protéger l'épaule), escarres, mobilisations passives (pas de traction, pas de longues séries au-delà de 90° ni en RE, la main), étirements du MI, transferts, tonus postural, héminégligence (aller chercher sa main gauche avec la droite en partant du côté non négligé, prise berceuse sous le coude).</p>` },
          { type: "lecture", titre: "Stade 2 : J+10", html: `<p>Début de motricité, douleur d'épaule, héminégligence ++. Mobilisation active assistée assise au lit (bâton, une main sous le bras +++), Perfetti avec coussin triangulaire, anneaux à faire glisser sur un bâton, transferts sans appui sur l'épaule douloureuse, station assise avec miroir et cônes vers le côté négligé. Peu d'exercices bimanuels (le bras sain guide).</p>` + W("Le CR écrit « douleur à l'épaule droite » (côté sain) au stade 2, puis « épaule saine » au stade 3, et dit « aucun trouble de la sensibilité » tout en proposant des exercices sensitifs.") },
          { type: "lecture", titre: "Stade 3 : revalidation", html: `<p>Hémiparésie, spasticité débutante 1-2/4. Étirer les spastiques sans oublier les <b>rhomboïdes</b>. Perfetti : auto-inhibition du biceps avec repère visuel ; barrettes sous les doigts (basse = facile, haute = difficile ; forte pente = facile). Sur chaise puis ballon : trouver « son milieu », anneaux du côté sain vers le plot du milieu, puis plot décalé vers la gauche.</p>` },
          { type: "lecture", titre: "Stade 4 : cabinet à 3 mois", html: `<p>Marche avec canne, spasticité modérée, héminégligence persistante. Inhibition et mobilisation de la scapula et du MS, Kabat 2e diagonale. Debout à une table, coussin sous le bras gauche : faire glisser un ballon vers des repères colorés à gauche (puis table plus basse, sans coussin). Sur ballon Bobath, pointer des couleurs à 180° avec un bâton tenu à gauche. Rasage ou coiffage sans puis avec miroir (repère coloré du côté négligé).</p>` },
          { type: "choix", titre: "Vérifie", consigne: "Coche les affirmations justes.", src: "nx_1912", items: [
            { t: "En réa : on privilégie le respiratoire et on ne regarde pas la spasticité", ok: true, why: "« Réa > neuro »." },
            { t: "Si l'espace péri-personnel est négligé, le miroir se place à 2-3 m", ok: true, why: "Espace extra-personnel préservé." },
            { t: "Au stade 3, étirer aussi les rhomboïdes", ok: true, why: "Rappel du CR." },
            { t: "Placer les objets essentiels dans le champ négligé", ok: false, why: "Ce sont les objets NON essentiels qu'on y place." }
          ] }
        ] }
    );
  }
  if (RE) {
    RE.pro.push({ id: "nx_stades", titre: "Hémiplégie droite et pneumonie d'inhalation : les 4 stades (CR 12/12/2024)", src: ["nx_1212"], html:
      `<p>Patient de 65 ans : hémorragie intraparenchymateuse drainée, pneumonie d'inhalation, intubation 15 jours, probable polyneuropathie ; flasque ; « négligence » droite sur perte de sensibilité (pas une vraie héminégligence). Consigne : <b>3 exercices bien faits par stade</b>.</p>` +
      T([["1. Soins intensifs", "Auscultation et aspiration si encombré (intubé sédaté : pas d'expectoration) ; surveiller les paramètres pendant les mobilisations ; MS en proclive 30°, recentrage de la tête humérale, flexion 4-5 fois à 180° puis 90°, main ++ ; pas de Motomed au MS ; verticalisation et changements de position"], ["2. Neuro (2 semaines plus tard)", "Verticalisation avec sangles + exercices respiratoires (monter en inspirant, descendre en soufflant), saturation et PA ; station assise (ballon poussé en bimanuel, côté sain puis atteint) ; sensibilité avec balles de textures, kiné tenant le poignet"], ["3. Revalidation (spasticité 2/4, Bobath 1/2)", "Parcours de textures debout ; balle contre le mur ; verrouillage du coude en chaîne fermée face au plan Bobath, puis 4 pattes"], ["4. Externe (2 ans)", "Balles de MÊME taille et plaquettes de textures, coussin incliné sous le coude ; proprioception de l'épaule : déplacer une bouteille sur une table basse plutôt qu'écrire au mur (syncinésies)"]], ["Stade", "Exercices"]) +
      W("Le CR note « Glasgow 4/5 » au stade 1 (et 3/15 dans le cas du 19/12) : notation impossible, le Glasgow est sur 15.") });
    RE.qcm.push(
      q("nx_qr1", "nx_stades", "Patient intubé et sédaté, encombré (CR 12/12/2024) :", ["Ausculter et aspirer : il ne peut pas expectorer"], ["AFE active", "Spirométrie incitative", "Toux dirigée"], "nx_1212"),
      q("nx_qr2", "nx_stades", "Motomed au MS en soins intensifs chez cet hémiplégique flasque :", ["Non (subluxation, douleur)"], ["Oui, 30 min", "Oui, à haute résistance", "Obligatoire"], "nx_1212"),
      q("nx_qr3", "nx_stades", "Pourquoi utiliser des balles de même taille pour la sensibilité (stade 4) ?", ["Sinon le patient déduit par la taille et on travaille la préhension"], ["Pour la sécurité", "Pour le coût", "Ce n'est pas important"], "nx_1212"),
      q("nx_qr4", "nx_stades", "Écrire des lettres au mur avec un bâton pose problème car :", ["Le patient triche par syncinésies de coordination"], ["C'est trop facile", "Cela augmente la déglutition", "Le mur est trop loin"], "nx_1212"),
      q("nx_qr5", "nx_stades", "Pendant une verticalisation au stade 2, on surveille :", ["La saturation et la pression artérielle"], ["La glycémie seulement", "Le Barthel", "La spasticité en Tardieu"], "nx_1212"),
      q("nx_qr6", "nx_stades", "La « négligence » droite de ce patient est décrite comme :", ["Liée à la perte de sensibilité (pas une vraie héminégligence)"], ["Une héminégligence gauche classique", "Une hémianopsie", "Une apraxie"], "nx_1212")
    );
    RE.patients.push({ id: "nx_p1212b", nom: "Homme de 65 ans · hémiplégie droite, pneumonie d'inhalation (4 stades)", origine: "cours", src: "nx_1212", desc: "Hémorragie intraparenchymateuse drainée, intubation 15 jours, flasque puis spastique 2/4.", attrs: { hemi: "D", flasque: true, intube: true, deglut: true } });
    RE.cas.push({ id: "nx_cas1212b", origine: "cours", src: ["nx_1212"], patient: "nx_p1212b", titre: "Hémiplégie droite et pneumonie d'inhalation : 3 exercices par stade",
      fiche: "Patient de 65 ans, hémorragie intraparenchymateuse drainée, pneumonie d'inhalation, 15 jours d'USI intubé. Flasque, comprend les consignes simples, sensibilité non testable (hypoesthésie droite probable).",
      etapes: [
        { type: "choix", titre: "Stade 1 : soins intensifs", consigne: "Coche les 3 exercices proposés en cours.", src: "nx_1212", items: [
          { t: "Auscultation et aspiration si besoin, surveillance des paramètres", ok: true, why: "Intubé sédaté." },
          { t: "Mobilisation passive du MS avec recentrage de la tête humérale, main ++", ok: true, why: "Flasque : risque de subluxation." },
          { t: "Verticalisation et changements de position", ok: true, why: "Escarres, ventilation." },
          { t: "Motomed au MS", ok: false, why: "Subluxation, douleur." }
        ] },
        { type: "choix", titre: "Stades 3 et 4", consigne: "Coche les exercices adaptés.", src: "nx_1212", items: [
          { t: "Verrouillage du coude en chaîne fermée face au plan Bobath, puis 4 pattes", ok: true, why: "Stade 3." },
          { t: "Coussin incliné sous le coude pour inhiber avant le travail sensitif", ok: true, why: "Stade 4." },
          { t: "Relever un bâton à deux bras pour travailler le côté atteint", ok: false, why: "Le côté sain compense." }
        ] }
      ] });
  }

  // ═════════════ REMARQUES (nouvelles seulement) ═════════════
  M.REMARQUES.push(
    { g: "Contradictions entre supports", t: "Sens de la subluxation de l'épaule flasque", s: "nx_1912", txt: "Postérieure (cours M3, CR 19/12/2024) ou antérieure / antéro-externe (CR 12/12/2024, condensé M2). Classiquement, la subluxation de l'hémiplégique flasque est inférieure (complément hors cours)." },
    { g: "Erreurs repérées", t: "Glasgow « 4/5 »", s: "nx_1212", txt: "Le CR 12/12/2024 note « Glasgow 4/5 » : le score de Glasgow va de 3 à 15." },
    { g: "Contradictions entre supports", t: "Ashworth 2 : amplitude complète ou non ?", s: "nx_1505", txt: "Le CR 15/05/2025 décrit 2 = résistance sur toute l'amplitude avec amplitude complète et 3 = amplitude incomplète ; la fiche du tonus et le M2 décrivent 3 comme « mobilisation passive difficile ». Les deux sont proches ; l'Ashworth modifié publié dit « mobilisation facile » pour 2." },
    { g: "À vérifier avec tes profs", t: "Tardieu V1 = rétraction ?", s: "nx_1505", txt: "Beaucoup d'étudiants écrivent « spastique en V1 = rétraction » ; le CR 15/05/2025 rappelle que c'est une hypothèse et non un fait établi." },
    { g: "Contradictions entre supports", t: "Inhiber avant le bilan ?", s: "nx_1505", txt: "« Ne pas inhiber la spasticité avant le bilan du tonus » (15/05/2025) mais « inhiber avant l'articulaire » et « toujours mettre en position d'inhibition avant le Bobath » (cours 1). L'inhibition vaut pour l'articulaire et le moteur, pas pour le tonus." },
    { g: "Contradictions entre supports", t: "Place du bilan sensitif", s: "nx_l09", txt: "Après l'articulaire et le tonus (correction 25.04.03), avant tout bilan moteur dans l'AVC (cours 1), « avant la douleur » (CR SEP 24/04/2025). Retiens : articulaire, tonus, sensibilité, moteur." },
    { g: "Contradictions entre supports", t: "Sens du bilan de la sensibilité superficielle", s: "nx_l2504", txt: "« Du distal au proximal : si rien en proximal, rien en distal » (15/05/2025, phrase illogique telle quelle), « du proximal au distal en aigu » (2504), « commencer par les extrémités » (cours 1). Le principe commun : affiner là où les points sont perdus et vérifier le proximal même si le distal va bien." },
    { g: "Contradictions entre supports", t: "Articulaire actif ou passif", s: "nx_l09", txt: "« Toujours en passif en neuro » (cours 1) ; le CR 2902 réalise un actif fonctionnel au lit ; le correcteur du rapport demande de « préciser actif ou passif ». Précise toujours ce que tu fais." },
    { g: "Contradictions entre supports", t: "Testing en pathologie centrale", s: "lise", txt: "« Pas de TU en central » (15/05/2025, cours 1) mais « autorisé, voire nécessaire » quand rien ne le fausse (2902) ; la synthèse dit que la prof « aime bof ». L'outil est appelé « Held » ou « Help » selon les supports." },
    { g: "Contradictions entre supports", t: "10 m ou 14 m, 6MWT ou 2MWT", s: "nx_synth", txt: "La synthèse recommande 14 m et 2MWT en neuro ; le cours 1 décrit le 10 m et dit « 6MWT… 2 minutes en neuro » ; le TUG du cours SEP a des seuils < 10, < 20, > 30 s (20-30 s non attribué)." },
    { g: "À vérifier avec tes profs", t: "Barthel sur 120 ?", s: "nx_m3t", txt: "Le cours M3 donne des seuils « 60/120 » et « 90/120 » ; l'index de Barthel standard est sur 100 (la MIF est sur 126)." },
    { g: "Contradictions entre supports", t: "Seuils du MMSE", s: "nx_cogn", txt: "« < 23 atteinte ; 24-26 examens complémentaires ; > 27 normal » (fiche 3) mais « minimum 27/30 » (synthèse) : 27 tombe dans deux catégories." },
    { g: "Erreurs repérées", t: "Hyperalgie ou hyperesthésie", s: "nx_compl", txt: "Le condensé complet et les notes d'alice appellent « hyperesthésie » la douleur à un stimulus nociceptif ; le terme exact (M2) est hyperalgie." },
    { g: "Erreurs repérées", t: "Perfetti et inhibition réciproque", s: "nx_m3t", txt: "La théorie M3 écrit « activation des antagonistes et inhibition réciproque des agonistes » ; la pratique écrit « inhibition des antagonistes lors de la contraction des agonistes ». Seule la seconde correspond à la définition." },
    { g: "Erreurs repérées", t: "RTAC décrit de travers", s: "nx_m3t", txt: "Le cours M3 écrit « extension de l'hémicorps du côté de la rotation et extension de l'hémicorps controlatéral » : le côté controlatéral est en flexion." },
    { g: "À vérifier avec tes profs", t: "« Godivilla » et « Chignon »", s: "nx_m3t", txt: "Noms écrits ainsi dans tous les supports ; il s'agit probablement de l'attelle de Codivilla et d'une orthèse articulée de marque. Les indications (sans spasticité / spasticité jusqu'à 2) diffèrent un peu entre M3 et Marie." },
    { g: "Contradictions entre supports", t: "Retrait de l'écharpe", s: "nx_m3t", txt: "« Minimum 2/4 de spasticité pour l'enlever », mais le cas « héminégligent spastique 2/4 » est confus, alors que l'héminégligence forte est une indication de l'écharpe." },
    { g: "Contradictions entre supports", t: "Valeurs de délestage du tapis", s: "nx_m3t", txt: "Délestage 40 % puis « mise en charge à 60 % », « idéalement 30 à 40 % (≈ 70 % en charge) », « 15 % » dans une étude, « 70 % chez le paraplégique » : retiens 30-40 % pour l'hémiparétique." },
    { g: "Contradictions entre supports", t: "Cross-éducation : concentrique ou excentrique ?", s: "nx_m3t", txt: "« En neuro c'est difficile de faire de l'excentrique, on se tourne vers le concentrique » puis l'excentrique est recommandé (exemple du tibial antérieur sain)." },
    { g: "Contradictions entre supports", t: "CIMT « en phase aiguë (6 premiers mois) »", s: "nx_m3t", txt: "La phase aiguë est définie comme les 6 premiers mois pour la CIMT, alors que la récupération neurologique est « d'environ 100 jours » et qu'un patient à 3 semaines est « aigu » pour la cross-éducation." },
    { g: "Erreurs repérées", t: "« Plus d'hémiplégiques gauches que droits »", s: "nx_m3t", txt: "Affirmation du cours M3 non étayée et non reprise ailleurs." },
    { g: "Erreurs repérées", t: "Toxine botulique « à la jonction myo-tendineuse »", s: "nx_compl", txt: "Le condensé complet situe l'injection à la jonction myo-tendineuse puis neuromusculaire ; le mécanisme (blocage présynaptique de l'acétylcholine) se situe à la jonction neuromusculaire, l'injection se fait dans le muscle." },
    { g: "Erreurs repérées", t: "Négligence et « partie droite de l'assiette »", s: "nx_m2", txt: "Le M2 décrit une négligence gauche (hémisphère droit) puis un patient qui « manque la partie droite de l'assiette ». Un négligent gauche ne mange que la partie DROITE et laisse la gauche." },
    { g: "À vérifier avec tes profs", t: "« L'AVC est surtout lié à l'artère vertébrale »", s: "nx_m2", txt: "Phrase du M2 contraire au reste des cours (80 % des AVC sont sylviens, territoire carotidien)." },
    { g: "Erreurs repérées", t: "« Produits thrombotiques » et « choc spinal » dans l'AVC", s: "nx_m2", txt: "La thrombolyse utilise des produits thrombolytiques ; le « choc spinal » décrit au départ la moelle : pour l'AVC, on parle de stade flasque." },
    { g: "Contradictions entre supports", t: "Syncinésies : 2 ou 3 types", s: "nx_m2", txt: "Globales, de coordination et d'imitation dans le M2 ; seulement globales et de coordination dans le condensé complet et le CR 15/05/2025." },
    { g: "Contradictions entre supports", t: "Stimuler le côté sain", s: "cr1911", txt: "CR 19/11/2026 : « tous les exercices qui stimulent le côté sain inhibent le côté atteint » ; ailleurs, la cross-éducation du côté sain est recommandée en phase chronique. Tout dépend de la phase." },
    { g: "Contradictions entre supports", t: "Accoudoirs pour se lever et s'asseoir", s: "lise", txt: "CR 2902 : accoudoirs pour se lever mais pas pour se rasseoir ; transferts neuro : « pivoter avant de prendre les accoudoirs » pour s'asseoir. Les deux visent à éviter le déséquilibre." },
    { g: "Contradictions entre supports", t: "Freins du fauteuil", s: "nx_transf", txt: "« Freins mis » pour le transfert au fauteuil puis « pas de frein » pour le retour au lit. Le fauteuil est freiné ; la mention vise sans doute la chaise que le kiné repousse." },
    { g: "Erreurs repérées", t: "Cotations sur 5 dans le cas du 09/11", s: "nx_l0911", txt: "« Bobath 2,5/5 » et « Ashworth 1/5 » : le Bobath est coté 0-2 et l'Ashworth 0-4." },
    { g: "Erreurs repérées", t: "Baclofène « 3 fois par jour » (rapport)", s: "nx_rapport", txt: "Le rapport écrit 3 prises par jour puis détaille 1 + 2 + 1 = 4 comprimés en 3 prises : précise doses et prises." },
    { g: "Contradictions entre supports", t: "CR 19/12/2024 : épaule et sensibilité", s: "nx_1912", txt: "Douleur à « l'épaule droite » (côté sain) au stade 2 puis « épaule saine » au stade 3 ; « aucun trouble de la sensibilité » mais exercices sensitifs proposés." },
    { g: "Contradictions entre supports", t: "Formulation des objectifs", s: "nx_trame", txt: "La trame et les grilles demandent court, moyen et long terme ; certains CR conseillent de lister puis de classer par priorité ; la trame dit « positif (ex. ne pas perdre la marche) », exemple qui est lui-même négatif." }
  );
})();
