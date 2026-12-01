"use strict";
// MSP Gériatrie : socle de la cellule (examen, anamnèse en 10 blocs, bilans et échelles, chute et syndrome post-chute,
// désadaptation psychomotrice et syndrome de glissement, immobilisation, dénutrition et sarcopénie, AEG, patient dément, transferts).
// Sources : CR MSP géria 2026-27 (24/09 au 19/11/2026), notes de cours MSP 2024-25, cours de base (GÉRIATRIE, ECHELLES-SYNDROME,
// Points importants), synthèses (Résumé gériatrie MSP, Conseils patients transferts, BILANS GÉRIA, TESTS GÉRIA), formulaires d'échelles,
// notes de Lise (1804 chute, 1910 déconditionnement, 0404, 2504), rapport de stage « chute », cas inventés AEG PP et DEB.
// Les prothèses, arthroses et fractures sont traitées dans un autre pack (on y renvoie seulement).
(function () {
  const M = window.MSPDATA; if (!M) return;
  const LIB = "Bibliothèque MSP › ";
  const S = (k, t, f, kind) => (M.SRC[k] = { t, k: kind || "Cours géria", f: f ? LIB + f : undefined });
  const A = "06_GERIATRIE › A_Comptes rendus MSP 2026-27 (cette annee) › ";
  const B = "06_GERIATRIE › B_Comptes rendus MSP annees precedentes › Notes de cours MSP 2024-25 › ";
  const BM = "06_GERIATRIE › B_Comptes rendus MSP annees precedentes › Mes notes 2024-25 › ";
  const C = "06_GERIATRIE › C_Cours de base et fiches de cours › ";
  const D = "06_GERIATRIE › D_Syntheses et fiches d'etudiants › ";
  const T7 = "07_TRANSVERSAL - bilans, tests et echelles › ";
  const EX = "01_EXAMEN - fonctionnement, grilles, planning › ";
  const LO = "04_OTR (ortho - rachis - membres) › B_Comptes rendus MSP annees precedentes › Notes de cours MSP de Lise (annee anterieure) › ";
  const CI = "09_Mes travaux et cas inventes › Cas inventes › ";
  // ---- CR 2026-27
  S("gb_cr2409", "MSP géria cours 1 (24/09/2026) : anamnèse + cas glioblastome", A + "2026-09-24 - Geria - Cours 1 anamnese.pdf", "CR 2026-27");
  S("gb_cr0110", "MSP géria cours 1 + 2 (01/10/2026) : bilans du cas glioblastome, cas épaule 68 ans", A + "2026-10-01 - Geria - Cours 1 + 2.pdf", "CR 2026-27");
  S("gb_cr0810", "MSP géria 08/10/2026 : structure de l'anamnèse, début des bilans", A + "2026-10-08 - Geria - Anamnese.pdf", "CR 2026-27");
  S("gb_cr1510", "MSP géria 15/10/2026 : anamnèse, bilans articulaire, musculaire, fonctionnel", A + "2026-10-15 - Geria - CR.pdf", "CR 2026-27");
  S("gb_cr2210", "MSP géria 22/10/2026 : méthodologie d'anamnèse en 9 points", A + "2026-10-22 - Geria - Methodologie anamnese.pdf", "CR 2026-27");
  S("gb_cr0511", "MSP géria 05/11/2026 (cours 6) : bilans", A + "2026-11-05 - Geria - Cours 6 bilans.pdf", "CR 2026-27");
  S("gb_cr1211", "MSP géria 12/11/2026 (+ 19/11) : anamnèse en 10 blocs, conseils d'examen", A + "2026-11-12 - Geria - CR anamnese par blocs.pdf", "CR 2026-27");
  // geriaTeams (oral 12/11 sur Teams) existe déjà dans msp-data.js : on le réutilise.
  // ---- CR 2024-25
  S("gb_0926", "MSP géria 26/09/2024 : lombosciatalgie (anamnèse)", B + "24.09.26_Lombosciatalgie.pdf", "CR 2024-25");
  S("gb_1003", "MSP géria 03/10/2024 : lombosciatalgie (fonctionnel, objectifs)", B + "24.10.03_Lombosciatalgie .pdf", "CR 2024-25");
  S("gb_1011", "MSP géria 11/10/2024 : PTEI (anamnèse, constat)", B + "24.10.11_PTEI.pdf", "CR 2024-25");
  S("gb_1017", "MSP géria 17/10/2024 : suite PTEI", B + "24.10.17_Suite et fin PTEI.pdf", "CR 2024-25");
  S("gb_1024", "MSP géria 24/10/2024 : fracture de la branche ilio-pubienne (82 ans)", B + "24.10.24_Fracture de la branche ilio-pubienne.pdf", "CR 2024-25");
  S("gb_1107", "MSP géria 07/11/2024 : suite ilio-pubienne (objectifs, traitement)", B + "24.11.07_Suite fracture branche ilio-pubienne.pdf", "CR 2024-25");
  S("gb_1114", "MSP géria 14 et 21/11/2024 : réadmission après échec du retour à domicile", B + "24.11.21_Réadmission pour revalidation par suite de l'échec du retour au domicile.pdf", "CR 2024-25");
  S("gb_1128", "MSP géria 28/11/2024 : pratique simulée (genou, 65 ans)", B + "24.11.28_Pratique simulée.pdf", "CR 2024-25");
  S("gb_1205", "MSP géria 05/12/2024 : debrief de la pratique simulée", B + "24.12.05_PS suite.pdf", "CR 2024-25");
  S("gb_1212", "MSP géria 12/12/2024 : opération de cheville (70 ans), conseils de méthode", B + "24.12.12_Opération cheville géria OTR.pdf", "CR 2024-25");
  S("gb_1219", "MSP géria 19/12/2024 : chute sur PTG avec clou Gamma (80 ans)", B + "24.12.19_Chute sur PTG.pdf.pdf", "CR 2024-25");
  S("gb_0220", "MSP géria 20/02/2025 : entraînement à l'examen (3 cas)", B + "25.02.20_Cas cliniques.pdf", "CR 2024-25");
  S("gb_0227", "MSP géria 27/02/2025 groupe A : cas Marion, Baptiste, Manon, Charles, Hugo", B + "25.02.27_groupe A_PTG-Cervicalgie-infection pulmonaire .pdf", "CR 2024-25");
  S("gb_0313", "MSP géria 13/03/2025 groupe A : chutes (Charles 79 ans, Hugo 95 ans)", B + "25.03.13_Groupe A_PTG et Chutes .pdf", "CR 2024-25");
  S("gb_0327", "MSP géria 27/03/2025 groupe B : préparation de l'examen (dont dégradation de l'état général)", B + "25.03.27_Groupe B_Préparation examen.pdf", "CR 2024-25");
  S("gb_0424", "MSP géria 24/04/2025 groupe C : récapitulatif de la pratique simulée", B + "25.04.24_Groupe C_PS récap.pdf", "CR 2024-25");
  S("gb_0515", "MSP géria 15/05/2025 : résumé MSP final (questions-réponses sur l'examen)", B + "25.05.15_Résumé MSP final + Notes sur webinaire céphalées.pdf", "CR 2024-25");
  S("gb_perso", "Notes d'étudiant 2024-25 (groupe D 03/04/2025, MSP GERIATRIE, PS GERIA)", BM + "25.04.03_Groupe D_GERIA.docx", "Synthèse d'étudiant");
  // ---- Cours de base et synthèses géria
  S("gb_ech", "Cours « Norme / échelle / seuil géria » + syndromes (ECHELLES-SYNDROME)", C + "ECHELLES-SYNDROME.docx", "Cours géria");
  S("gb_gerdoc", "Cours de base « Gériatrie » (vieillissement, chutes, DPM, alitement, échelles, trame MSP)", C + "GÉRIATRIE.docx", "Cours géria");
  S("gb_pts", "Points importants géria (conseils du jury pour l'examen)", C + "Points-importants-GERIA.docx", "Cours géria");
  S("gb_resume", "Résumé gériatrie MSP (synthèse d'étudiant)", D + "Résumé gériatrie_MSP.pdf", "Synthèse d'étudiant");
  S("gb_transf", "Conseils patients : transferts (gériatrie et neuro, synthèse d'étudiant)", D + "Conseils patients transferts.pdf", "Synthèse d'étudiant");
  // ---- Transversal et examen
  S("gb_bilg", "BILANS GÉRIA MSP (conseils de prof : anamnèse, bilans, objectifs, traitement)", T7 + "BILANS GÉRIA MSP.docx", "Cours géria");
  S("gb_testsgn", "Tests gériatrie et neurologie (synthèse d'étudiant, normes)", T7 + "TESTS GERIATRIE ET NEUROLOGIE.docx", "Synthèse d'étudiant");
  S("gb_testsg", "Tests de gériatrie (tableau, synthèse d'étudiant)", T7 + "Tests de gériatrie.docx", "Synthèse d'étudiant");
  S("gb_tinf", "Formulaire de Tinetti (adapté de Tinetti 1986)", T7 + "Tinetti.pdf", "Formulaire d'échelle");
  S("gb_bergf", "Berg Balance Scale : formulaire 14 items + fiche d'interprétation", T7 + "Berg Balance Scale.pdf", "Formulaire d'échelle");
  S("gb_tugf", "Fiche « Timed Up & Go test / test unipodal »", T7 + "Time up and go.pdf", "Formulaire d'échelle");
  S("gb_mmsef", "MMSE, version consensuelle du GRECO", T7 + "Mini-Mental-State.pdf", "Formulaire d'échelle");
  S("gb_gdsf", "Geriatric Depression Scale (GDS 15, Yesavage 1983)", T7 + "echelle-depression-geriatrique-gds_f.pdf", "Formulaire d'échelle");
  S("gb_hamf", "Échelle de dépression de Hamilton (HDRS 17 items)", T7 + "echelle-hamilton.pdf", "Formulaire d'échelle");
  S("gb_cornf", "Échelle de Cornell (dépression dans la démence)", T7 + "Cornell.pdf", "Formulaire d'échelle");
  S("gb_katzf", "Échelle de Katz (formulaire belge, demande d'intervention en institution)", T7 + "echelle de katz.pdf", "Formulaire d'échelle");
  S("gb_lawf", "Échelle de Lawton (IADL)", T7 + "Échelle de Lawton.pdf", "Formulaire d'échelle");
  S("gb_barf", "Index de Barthel", T7 + "Index-de-Barthel.pdf", "Formulaire d'échelle");
  S("gb_q2d", "Questionnaire QD2A de Pichot (dépression) + anxiété", T7 + "Q2D-Pichot-2-anxiété.pdf", "Formulaire d'échelle");
  S("gb_trame", "Trame de fiche patient (règles des objectifs)", T7 + "1. TRAME.pdf", "Synthèse d'étudiant");
  S("gb_adapt", "Adapter un exercice (si douleur)", T7 + "Adapter un exercice.pdf", "Synthèse d'étudiant");
  S("gb_fiche", "Fiche officielle d'évaluation MSP gériatrie (/100)", EX + "Fiche évaluation cas MSP_GERIA.pdf", "Grille d'examen");
  S("gb_fond", "Les fondamentaux de MSP (cadrage, évaluation, rapport de stage)", EX + "LES FONDAMENTAUX DE MSP.docx", "Grille d'examen");
  S("gb_carte", "Carte MSP (synthèse générée des fiches et CR, 2026-27)", EX + "Carte_MSP.md", "Synthèse d'étudiant");
  S("gb_plan", "Planning de révision et cas possibles en MSP", EX + "PLANNING RÉVISION.pdf", "Grille d'examen");
  // ---- Notes de Lise (années antérieures), rapport de stage, cas inventés
  S("gb_l1804", "MSP « 1804 chute » : Mme B., 92 ans, chutes à répétition + désadaptation psychomotrice", LO + "1804 chute.docx", "CR années antérieures");
  S("gb_l1910", "MSP géria « 1910 » : déconditionnement et anémie, 76 ans", LO + "1910 déconditionnement et anémie.docx", "CR années antérieures");
  S("gb_l0404", "MSP géria « 0404 » : préparation d'un cas + 3 corrections (cervicalgie, chute, genou)", LO + "0404 cervicalgie + chute + entorse LLE genou.docx", "CR années antérieures");
  S("gb_l2504", "MSP géria 25/04/2024 : rééducation à la marche (72 ans, chutes) + pratique simulée DPM", LO + "2504 rééducation à la marche.docx", "CR années antérieures");
  S("gb_rchute", "Rapport de stage corrigé « chute » (76 ans, hématome sous-dural, chirurgie générale)", "04_OTR (ortho - rachis - membres) › E_Rapports de stage (exemples) › rapport chute.pdf", "Rapport de stage");
  S("gb_aegpp", "Cas inventé « AEG PP » (chute à domicile, hospitalisée)", CI + "AEG PP .docx", "Cas inventé");
  S("gb_deb", "Cas « DEB » : Mme D., 86 ans, dégradation de l'état général", CI + "AEG › DEB.docx", "Cas inventé");
  // ---- Compléments hors cours (connaissances standard, signalées comme telles dans le texte)
  S("gb_hors", "Compléments hors cours : références standard (HAS 2021 dénutrition, EWGSOP2 2019 sarcopénie, Guralnik 1994 SPPB, Vellas 1997 unipodal, Norton 1962, Braden 1987, Borg, MNA Guigoz 1994, Wells, mMRC, Sadoul)", undefined, "Référence scientifique (hors de tes cours)");

  const T = (rows, head) => `<table class="mt">${head ? `<tr>${head.map(h => `<th>${h}</th>`).join("")}</tr>` : ""}${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</table>`;
  const W = t => `<p class="small warn">⚠️ ${t}</p>`;
  const HC = t => `<p class="small">🔎 <b>Complément hors cours</b> : ${t}</p>`;
  const q = (id, part, txt, a, d, src, expl) => ({ id, part, q: txt, a, d, src, expl });
  const yt = s => "https://www.youtube.com/results?search_query=" + encodeURIComponent(s);

  // =====================================================================
  // FICHE 1 : L'EXAMEN MSP GÉRIATRIE
  // =====================================================================
  const examen = {
    id: "gb_examen", cell: "geria", titre: "L'examen MSP gériatrie : déroulement, barème, attitude et conseils du jury", court: "Examen MSP géria",
    statut: "Construit à partir de la fiche officielle d'évaluation géria, des CR 2026-27 (12/11 et oral Teams), des conseils « Points importants géria », « BILANS GÉRIA » et des CR 2024-25. La grille 2026-27 de la cellule géria n'est pas dans tes fichiers : la fiche /100 connue peut avoir changé.",
    resume: [
      "45 minutes devant le jury : <b>anamnèse 5 min (/20)</b>, <b>bilans choisis + pratiqués 20 min (/40)</b>, <b>objectifs 5 min (/15)</b>, <b>plan de traitement + pratique 5 + 10 min (/25)</b>.",
      "Note finale de 1re session : rapport de stage /20 + jury mixte /50 + jury de cellule /30 (= 20 % stage, 80 % jury). En 2e session : 100 % jury.",
      "Le jour J on te donne : carte d'identité, bloc médical (antécédents datés, examens, médication), histoire de la pathologie, informations supplémentaires et une <b>photo du patient</b>. C'est à toi de repérer ce qui manque.",
      "L'histoire de la pathologie donnée est <b>toujours juste et suffisante</b> : pas de piège, pas de diagnostic différentiel, ne pas re-demander les antécédents ou la médication.",
      "Pas de matériel : une table, une chaise, un fauteuil et tes mains.",
      "On évalue le <b>raisonnement</b> : chaque question, chaque bilan, chaque installation doit être justifié. Le « bon sens » seul n'est pas accepté.",
      "En géria, deux incontournables : le <b>bilan psycho-cognitif</b> et le <b>bilan des membres supérieurs</b>, même si le diagnostic concerne le genou.",
      "Liste tous les bilans possibles, puis dis lesquels tu fais et pourquoi tu n'en fais pas certains.",
      "Objectifs : listés par priorité, court/moyen/long terme sans les mélanger, verbe « améliorer » (pas « renforcer », jamais « travailler »).",
      "Traitement : joue le jeu comme avec un vrai patient, prises de main, sécurité, consignes claires ; « 10 répétitions » se montrent 3 fois.",
      "Maîtrise tes réactions face aux réponses (ou sache justifier chaque réaction), et reformule tant que tu n'as pas l'information cherchée.",
      "Connaître la fonction des principaux médicaments (antihypertenseurs, anticoagulants, antalgiques, diurétiques…)."
    ],
    pro: [
      { id: "fmt", titre: "1. Format, timing et barème", src: ["gb_fiche", "gb_pts", "gb_fond", "gb_carte"], html: `
<p>L'examen MSP est une <b>mise en situation professionnelle</b>. Tu reçois une fiche patient, tu prépares, puis tu déroules devant le jury : anamnèse, bilans (choisis et pratiqués), objectifs, plan de traitement avec manœuvres pratiques.</p>
${T([
  ["Anamnèse du patient", "5 min", "/20", "Structurée par priorités ; questions utiles ; réflexion, logique ; vision claire du patient avant la prise en charge"],
  ["Bilan utile + pratique", "20 min", "/40", "Ordre logique général ; structure par bilan ; fil conducteur, réflexion ; tests en lien avec la personne âgée ; « confusion OTR1 » (ne pas faire un bilan d'orthopédie pure)"],
  ["Objectifs", "5 min", "/15", "Ordre par priorités ; perception de la personne âgée"],
  ["Plan de traitement + pratique", "5 + 10 min", "/25", "Cohérence du traitement en fonction du patient et de la personne âgée ; réflexion ; prises de main ; adapté"]
], ["Partie", "Temps", "Points", "Critères de la fiche officielle"])}
<p>Critères transversaux : capacité de raisonnement clinique général, attitude générale de l'étudiant, gestion du patient dans sa globalité. Durée totale : <b>45 minutes</b>.</p>
<p><b>Timing donné dans « Points importants géria »</b> : anamnèse 5 min, bilans 20 min, objectifs 5 min, traitement 15 min. Dans les CR, l'anamnèse représente environ 1/5 du temps total ; un cas d'entraînement (Marion) a pris 6 min d'anamnèse et 22 min de bilans : c'est trop.</p>
<p><b>Évaluation de l'année</b> : une évaluation formative au 1er quadrimestre et une certificative au 2e. En 1re session : rapport de stage /20, jury mixte /50, jury de cellule /30 (total /100), soit 20 % de stage et 80 % de jury. En 2e session : 100 % jury.</p>
<p><b>Profs de la cellule géria</b> : Mme Devroey, M. Duquesnoy, M. Gontier. Cours « fondamentaux » à revoir : kiné orthopédique, traumato, respi et neuro, cours pratique, cours de gériatrie et tests et échelles (GDS, Tinetti…).</p>
<p><b>Cas qui peuvent tomber en géria</b> (planning de révision et carte MSP) : PTG, PTH, PTE (dont PTEI), coxarthrose, gonarthrose, omarthrose, AEG en hospitalisation, fracture en hospitalisation (branche ilio- ou ischio-pubienne, cheville), chute, chute sur PTG, réadmission après échec du retour à domicile, reconditionnement à la marche, déconditionnement et anémie, patient dément, lombosciatalgie du sujet âgé, cervicalgie, infection pulmonaire. « On peut avoir un cas de cervicalgie en MSP géria. »</p>
${W("La grille 2026-27 de la cellule géria n'est pas dans tes fichiers (seule la grille neuro /200 est connue). La répartition /20, /40, /15, /25 vient de la fiche officielle des années précédentes : fais-la confirmer.")}` },
      { id: "jourj", titre: "2. Le jour J : ce qu'on te donne, la préparation", src: ["gb_cr1211", "geriaTeams", "gb_0515", "gb_0424", "gb_0227"], html: `
<p><b>Ce qui est fourni (CR 12/11/2026)</b> : une feuille avec l'identité du patient, le bloc médical (antécédents datés, examens complémentaires, médication), l'histoire de la pathologie, des informations supplémentaires (hygiène de vie, conduite… : « il faut trier les infos par rapport à ce qu'on a déjà ») et une <b>photo du patient</b> pour te le représenter comme en pratique. « C'est à nous de repérer ce qui manque et de demander les compléments au professeur. »</p>
<p><b>Ce qu'il ne faut pas faire</b> : « L'histoire de la pathologie sera toujours bonne, pas d'arnaque : on ne doit pas faire de diagnostic différentiel. » « Ne pas se lancer dans quelque chose qu'on ne sait pas, qui n'est pas notre compétence. » « Pas trop creuser l'histoire de la patho, la médication : ce qu'ils donnent est suffisant. » Demander s'il a été opéré ou ses examens est une perte de temps : c'est noté sur la feuille.</p>
<p><b>Quart d'heure de préparation</b> : prépare tes questions, note les réponses d'une autre couleur, annote la marge : <b>rouge</b> = ce qui ne va pas, <b>orange</b> = ce qui va à moitié, <b>vert</b> = on oublie. L'évaluateur externe regarde ton raisonnement et ta façon d'interpréter les réponses.</p>
<p><b>Matériel</b> : « on n'en aura pas : une table, une chaise, un fauteuil, nos mains. On part du principe qu'on n'a rien sous la main. »</p>
<p><b>Comment s'entraîner</b> : prendre des cas vus en stage qu'on ne connaît pas en détail, travailler par 2 ou 3 avec un petit résumé et une prise de notes rapide ; installer des routines d'examen (« bilan = automatisme ») pour éviter hésitations et stress ; préparer des fiches d'exercices par région et par pathologie avec une progression du plus simple au plus difficile, en positions assis, debout, couché (« ne pas penser complexe, juste avec une progression »).</p>` },
      { id: "attitude", titre: "3. Attitude, communication, réactions", src: ["gb_cr1211", "gb_1205", "gb_0313", "gb_0515", "gb_1212", "gb_0424", "gb_cr2210"], html: `
<ul>
<li><b>Maîtriser ses réactions</b> : ne pas réagir verbalement ou non verbalement à une réponse, car cela sous-entend une notion théorique. Exemple : patient resté 2 h au sol, tu dis « ah oui quand même » : il faudra justifier (rhabdomyolyse, hypothermie, escarres, syndrome post-chute). Mieux vaut rester stoïque.</li>
<li><b>Pertinence</b> : « ne pas poser une question juste parce qu'on l'a entendue en cours si l'on n'attend pas une réponse concrète et utile pour le cas. » Chaque question doit être justifiée ; les questions dans l'ordre rapportent plus de points.</li>
<li><b>Reformuler</b> : si le patient ou le prof ne répond pas, reformuler et revenir dessus jusqu'à obtenir l'information.</li>
<li>Une ou deux questions à la fois ; grouper les questions fermées (« chambre et salle de bain à l'étage ? »). Question ciblée, réponse précise, gain de temps.</li>
<li>Débit de parole ni trop lent ni trop rapide ; questions d'anamnèse à l'<b>imparfait</b> (état antérieur).</li>
<li>Ne rien suggérer : pas « vous buvez bien 1,5 L par jour ? » ; ne pas annoncer une perte de force (effet nocebo).</li>
<li>Recentrer un patient bavard en se raccrochant au bloc en cours plutôt que couper sèchement.</li>
<li>Consentement avant un bilan douloureux ou articulaire ; empathie, pas de jugement ; accompagner le patient à la marche ; sécuriser (baisser la table, calmer un patient trop rapide).</li>
<li>Pour chaque bilan, <b>annoncer ce qu'on teste</b> (muscle ou mouvement) et la cotation obtenue. Pour un transfert, ne pas dire seulement « transfert assis-debout » : dire ce qu'on va observer.</li>
<li>Ne pas laisser de blanc ; justifier sans attendre qu'on te le demande ; répondre avec assurance.</li>
<li>Prises de main : s'imaginer avec un vrai patient, s'impliquer, être sûr de soi ; voix claire, pas les mains dans les poches.</li>
</ul>
${W("Contradiction entre supports : en 2024-25 (cas OTR du 12/12/2024) on te disait de « réagir directement aux réponses » (ex. perte de poids). Le CR 2026-27 (12/11) dit de rester stoïque. Retiens la version 2026-27 : ne réagis que si tu sais justifier la notion qui se cache derrière.")}` },
      { id: "raison", titre: "4. Raisonnement et organisation des bilans", src: ["gb_cr0110", "gb_cr0511", "gb_cr2409", "gb_1128", "gb_perso", "gb_0515", "gb_pts", "gb_bilg", "gb_cr0810"], html: `
<p><b>Règle d'or 2026-27</b> : « Le simple bon sens n'est pas accepté à l'examen, il faut savoir justifier chaque choix technique et chaque installation. Toujours faire des liens avec ce qui a été vu avant (anamnèse et bilans précédents). Ce sont ces liens qui sont importants. »</p>
<p><b>Bilans obligatoires en géria</b> (M. Duquesnoy) : le <b>bilan psycho-cognitif</b> et le <b>bilan des membres supérieurs</b>, même si le diagnostic est une entorse du genou. Si les MS sont normaux au bilan, on ne les travaille pas.</p>
<p><b>Méthode de choix</b> : « on fait la liste de tous les bilans puis, en fonction du cas, on regarde les bilans intéressants et on explique pourquoi on n'en fait pas certains. » « Gériatrie = on voit le patient dans sa globalité : même si on ne fait pas le test, on doit en parler. » Si d'après l'anamnèse un bilan ne semble pas nécessaire, <b>dis-le</b> pour montrer ton raisonnement (ex. le patient ne devrait pas être désorienté, mais on demande si un MMSE a été fait, car « il peut y avoir une fluctuation de la démence »).</p>
<p><b>Ordre classique</b> : constat d'attitude, psycho-cognitif (avec la fatigue), douleur, cutané-trophique, (respiratoire au repos), sensitif si justifié, articulaire, musculaire, fonctionnel (transferts, équilibre assis, équilibre debout, marche, tests, escaliers, relevé du sol). Le morphostatique est <b>inutile en géria</b> (déformations anciennes, inévitables avec l'âge ; le fonctionnel répond aux questions).</p>
<p><b>Organisation pratique</b> :</p>
<ul>
<li>Déplacer le patient le moins possible : tout tester par position avant d'en changer (évite les transferts inutiles).</li>
<li>Pas de patient qui a déjà chuté en bord de table ; pieds au sol si bilan assis.</li>
<li>Demander au prof le contexte et la position du patient. « Partir du principe qu'on ne connaît pas le patient, on ne l'a pas vu se déplacer. »</li>
<li>Commencer les tests par le côté sain (références et mise en confiance).</li>
<li>Poser vite les questions des premiers bilans pour garder du temps pour l'articulaire, le musculaire et le fonctionnel.</li>
<li>Avoir une logique dans les tests fonctionnels selon les capacités : ne pas faire un test plus dur si le précédent n'est pas réussi.</li>
<li>Lésion secondaire en géria : « investiguer et justifier par l'âge, puis par la lésion ».</li>
</ul>
<p>Le détail bilan par bilan est dans la fiche « Bilans gériatriques », les normes dans la fiche « Échelles et tests ».</p>` },
      { id: "obj", titre: "5. Objectifs : règles du jury", src: ["gb_pts", "gb_bilg", "gb_1003", "gb_1107", "gb_0515", "gb_0424", "gb_trame", "gb_l1804", "gb_1017", "gb_1024"], html: `
<ul>
<li><b>Lister</b> d'abord tous les problèmes trouvés aux bilans (« fluoter »), puis <b>hiérarchiser</b>. Les objectifs découlent des bilans et des objectifs du patient.</li>
<li>Dans l'ordre logique : la personne doit savoir se lever avant de faire les escaliers ; l'équilibre debout après la force ; diminuer la douleur avant les escaliers.</li>
<li>Ne pas mélanger court, moyen et long terme. Les délais dépendent du nombre de séances (patient hospitalisé : court terme = durée de l'hospitalisation).</li>
<li>Verbe : « <b>améliorer</b> » en priorité ; « améliorer la force » et non « renforcer » ; jamais « travailler ». On peut étaler l'amélioration de la force sur les 3 termes.</li>
<li>« Diminuer la douleur » est un objectif <b>trop global, voire final</b> : tout ce qu'on fait diminue la douleur.</li>
<li>Objectif final : retrouver l'état antérieur. Objectifs cohérents avec l'état antérieur (ne pas viser la marche sans canne s'il en avait une avant).</li>
<li>Sujets tabous (tabac, alcool, poids) : « <b>sensibiliser</b> le patient aux effets néfastes ». Le reste : « <b>éduquer</b> le patient » (hydratation !). « Éducation du patient » seul est trop vague : dire ce qu'on explique.</li>
<li>Anxiété : <b>rassurer</b>. Motivation : <b>remotiver</b>. Post-chute : stimuler et rassurer +++.</li>
<li>Référer à un psychologue : on y pense, mais ce n'est pas un objectif kiné. Un objectif ne peut pas être « opération prévue ».</li>
<li>La partie objectifs doit durer très peu de temps.</li>
</ul>
${W("Contradictions : « Éduquer le patient sur son poids ou le tabac n'est pas un objectif nécessaire » (notes 03/04/2025) alors que l'éducation à l'hygiène de vie figure en court terme dans plusieurs cas corrigés. « Ne pas mettre entretenir les amplitudes en court terme en géria » (1804) mais « entretien des amplitudes » en court terme dans le cas ilio-pubienne. Retiens : mets d'abord les objectifs de gain, à la fin ceux d'entretien, et n'éduque que ce qui est utile au cas.")}` },
      { id: "ttt", titre: "6. Traitement pratique devant le jury", src: ["gb_0515", "gb_0424", "gb_pts", "gb_bilg", "gb_0220", "gb_1205", "gb_l2504", "gb_adapt"], html: `
<ul>
<li><b>Jouer le jeu</b> : faire comme avec le patient, être investi, toucher et sécuriser, mettre une vraie résistance quand on renforce. « L'attitude est très importante. » Les profs notent la technique ET l'attitude.</li>
<li>Montrer en même temps qu'on explique ; ne jamais donner un exercice qu'on ne saurait pas expliquer (dire « perturbation de l'équilibre » plutôt que « vestibulaire »).</li>
<li>« 10 répétitions » : tu les montres 3 fois. Savoir de quelle cotation on part pour adapter l'exercice.</li>
<li>Rythme : enchaîner les exercices, des idées qui viennent tout de suite ; rentabiliser le temps ; exercices dans la position où le patient se trouve.</li>
<li>Installation : <b>pas de décubitus dorsal strict</b> (dossier relevé, environ 30°), coussin sous la nuque et les genoux ; pas de décubitus ventral ni de 4 pattes ; pied au sol quand il est assis sur la table ; pas de pont dans un lit (trop mou).</li>
<li>Ordre logique pour renforcer : hanche, genou, cheville, puis MS (planifier pour ne rien oublier).</li>
<li>Première séance : contact, travail avec les mains plutôt qu'avec du matériel ; un peu de matériel pour les progressions.</li>
<li>Encourager, rassurer, stimuler selon le cas. Mises en situation du jury : « montre-moi comment tu renforces ça sachant qu'il a des troubles de l'équilibre ».</li>
<li>Coordination lors du renforcement (travailler les deux côtés en même temps), bien toucher le patient, expliquer les consignes.</li>
</ul>
<p><b>Adapter un exercice si douleur</b> : diminuer la charge, modifier le placement, la vitesse, diminuer l'amplitude, passer en isométrique à un angle non douloureux, déplacer l'exercice dans la séance (fatigue), détourner l'attention (métronome, musique).</p>` },
      { id: "jury", titre: "7. Questions du jury et pièges connus", src: ["gb_pts", "gb_bilg", "gb_cr1211", "geriaTeams", "gb_0227", "gb_1114", "gb_cr0110", "gb_0313"], html: `
${T([
  ["Qu'est-ce qui peut déclencher une confusion chez une personne hospitalisée ?", "Déshydratation ; changement de lieu ou d'environnement ; la cause de l'hospitalisation ; la médication ; l'anesthésie."],
  ["Quels sont les signes de TVP ?", "Rougeur, chaleur, gonflement du mollet, perte ou douleur au ballant du mollet ; signe de Homans (DD, jambe tendue, flexion dorsale avec pression modérée : positif si douleur au mollet) ; score de Wells = score de suspicion."],
  ["Patient resté longtemps au sol : à quoi penses-tu ?", "Rhabdomyolyse (risque rénal), hypothermie, escarres, syndrome post-chute. 50 % des chuteurs restés plus d'1 h au sol décèdent dans les 6 mois."],
  ["Qu'est-ce que l'état antérieur ? Comment le découvre-t-on ?", "C'est l'anamnèse : toutes les questions amènent à découvrir l'état antérieur. Il sert à fixer des objectifs cohérents."],
  ["Fonction d'un médicament (Coversyl, bisoprolol, Xarelto, Burinex, Dafalgan…) ?", "Connaître les grandes familles : voir le tableau ci-dessous."],
  ["Différence entre testing (TU) et break test ?", "Question posée, réponse non notée dans le CR (le break test part de la position de test tenue contre une résistance qui cherche à « casser » la position)."],
  ["Crochetage chez un patient âgé ?", "Non : patients souvent sous anticoagulants : 0 direct."]
], ["Question", "Réponse attendue"])}
<p><b>Médicaments cités dans les cas</b> (à connaître) :</p>
${T([
  ["Coversyl (périndopril), Coveram, Triplixam, Amlor, Lisinopril, Losartan", "Antihypertenseurs : vertiges, fatigue, hypotension (risque de chute, hypotension orthostatique)"],
  ["Bisoprolol, Atenolol, propranolol", "Bêtabloquants (arythmie, insuffisance cardiaque, HTA) : bradycardie, mains et pieds froids, fatigue ; la FC monte peu à l'effort"],
  ["Xarelto, warfarine, Clexane (HBPM)", "Anticoagulants : hématomes, peau fragile, pas de crochetage"],
  ["Asaflow", "Antiagrégant plaquettaire (traitement cardiovasculaire)"],
  ["Burinex, Lasix", "Diurétiques : déshydratation, mictions fréquentes (levers nocturnes, chutes)"],
  ["Dafalgan (paracétamol), Tradonal (tramadol), Durogesic (fentanyl en patch)", "Antalgiques ; demander l'heure de la dernière prise (bilan de la douleur faussé)"],
  ["Voltaren", "Anti-inflammatoire (AINS)"],
  ["Temesta, Xanax, Sedistress", "Anxiolytiques / sédatifs : somnolence, chute"],
  ["Sipralexa, Serlain", "Antidépresseurs : on peut alors parler du moral dès l'anamnèse"],
  ["Metformine, Unidiamicron", "Antidiabétiques : penser au bilan sensitif (polyneuropathie)"],
  ["Simvastatine, atorvastatine", "Hypocholestérolémiants : douleurs musculaires possibles"],
  ["Atrovent", "Bronchodilatateur (BPCO)"]
], ["Médicament", "Famille, ce qui compte pour le kiné"])}
${W("Erreur repérée : un CR du 12/11/2026 présente le Dafalgan comme un anti-inflammatoire. Le Dafalgan est du paracétamol : antalgique et antipyrétique, pas anti-inflammatoire.")}
${HC("les effets secondaires des familles de médicaments (bradycardie des bêtabloquants, hypotension des antihypertenseurs, sédation des anxiolytiques, douleurs musculaires des statines) sont des connaissances pharmacologiques standard.")}` },
      { id: "vieil", titre: "8. Vieillissement et profil du patient gériatrique", src: ["gb_gerdoc", "gb_resume"], html: `
<p><b>Définitions</b> : selon l'OMS, la vieillesse commence à <b>65 ans</b>. Le vieillissement est la diminution de la capacité de l'organisme à assurer son <b>homéostasie</b>. C'est un processus irréversible, universel, inéluctable et progressif, conditionné par le temps, mais <b>jamais uniforme</b> (vitesse et modalités très variables). Espérance de vie : femmes > hommes, mais espérance de vie <b>sans incapacité</b> (EVSI) : hommes > femmes.</p>
<p><b>Objectif de la prise en charge</b> : « Ce n'est pas d'ajouter des années à la vie mais de la vie aux années » : vivre de manière autonome le plus longtemps possible. Le plus grand risque pour la personne âgée est la <b>sédentarité</b> ; l'activité physique est le meilleur moyen d'améliorer la mobilité et de prolonger l'autonomie.</p>
${T([
  ["Composition corporelle", "↓ masse maigre, ↑ masse grasse, résistance à l'insuline"],
  ["Système nerveux", "Temps de réaction ↑ ; mémoire modérément ↓ ; sommeil ↓ et déstructuré ; ↓ sensibilité des récepteurs de la soif ; ↓ proprioception = instabilité posturale ; perte de 5 à 10 % de masse cérébrale"],
  ["Cardio-vasculaire", "↑ masse cardiaque ; ↑ TA au repos ; calcification des valves ; débit cardiaque maximal ↓ de 40 %"],
  ["Respiratoire", "↓ débit expiratoire ; PaO2 ↓ progressivement ; ↓ compliance pulmonaire et thoracique ; ↓ force des muscles respiratoires"],
  ["Digestif / urinaire", "↓ salive et transit ; ↓ filtration glomérulaire ; mictions plus fréquentes et moins abondantes ; ↑ infections urinaires"],
  ["Sens", "↓ audition ; presbytie, cataracte"],
  ["Peau", "Tissu élastique altéré, peau plus pâle et sèche, ↓ mélanocytes"],
  ["Immunité", "↓ réponse immunitaire"],
  ["Intellect et psychisme", "Performances ↓ mais pas l'intelligence (QI stable) ; plus d'anxiété et de prudence devant un test ; ralentissement psychomoteur ; difficulté à manipuler les informations récentes"]
], ["Domaine", "Effets du vieillissement (cours)"])}
<p><b>Profil du patient gériatrique</b> : homéostasie diminuée ; <b>polymorbidité</b> avec rétablissement total impossible ; risque d'incapacité et de <b>polymédication</b> ; tableau clinique et évolution modifiés ; imbrication des aspects somatiques, psychologiques et sociaux.</p>
<p><b>Prévention du vieillissement</b> : alimentation méditerranéenne, restriction diététique, activité physique modérée et régulière, activité mentale régulière, style de vie sain, prévention médicale.</p>
<p><b>Indépendance</b> = comportements observables et mesurables (se laver, s'habiller, manger) : capacité physique. <b>Autonomie</b> = capacité de se gouverner soi-même : capacité cognitive de décider pour soi.</p>
<p>Les 3 grands syndromes gériatriques du cours : <b>désadaptation psychomotrice</b>, <b>syndrome post-chute</b>, <b>syndrome de glissement</b> (voir leurs fiches).</p>` }
    ],
    qcm: [
      q("ex1", "fmt", "Durée totale de l'examen MSP géria :", ["45 minutes"], ["30 minutes", "60 minutes", "20 minutes"], "gb_fiche"),
      q("ex2", "fmt", "Sur la fiche officielle géria, l'anamnèse vaut :", ["/20 en 5 min"], ["/10 en 5 min", "/40 en 20 min", "/15 en 5 min"], "gb_fiche"),
      q("ex3", "fmt", "La partie la plus lourde de la grille géria est :", ["Le bilan utile + pratique (/40, 20 min)"], ["L'anamnèse (/20)", "Les objectifs (/15)", "Le traitement (/25)"], "gb_fiche"),
      q("ex4", "fmt", "Les objectifs valent, sur la fiche géria :", ["/15 en 5 min"], ["/25 en 15 min", "/5 en 5 min", "/30 en 10 min"], "gb_fiche"),
      q("ex5", "fmt", "Le plan de traitement + pratique vaut :", ["/25 (5 min + 10 min)"], ["/40 (20 min)", "/15 (5 min)", "/55 (15 min)"], "gb_fiche"),
      q("ex6", "fmt", "Critères de la partie « bilan » de la fiche géria (plusieurs réponses) :", ["Ordre logique général", "Fil conducteur, réflexion", "Tests en lien avec la personne âgée"], ["Nombre maximal de tests réalisés", "Utilisation de matériel spécialisé"], "gb_fiche"),
      q("ex7", "fmt", "« Confusion OTR1 » sur la grille géria signifie qu'on sanctionne :", ["Un bilan d'orthopédie pure qui oublie la globalité de la personne âgée"], ["Une confusion entre deux patients", "Un patient désorienté", "Un oubli du bilan respiratoire"], "gb_fiche", "Interprétation : la grille rappelle que le bilan doit être celui d'une personne âgée, pas un bilan OTR."),
      q("ex8", "fmt", "En 1re session, la note MSP se compose de (plusieurs réponses) :", ["Rapport de stage /20", "Jury mixte /50", "Jury de cellule /30"], ["Examen écrit /40", "Présence aux cours /10"], "gb_fiche"),
      q("ex9", "fmt", "En 2e session, la note MSP repose sur :", ["100 % le jury MSP"], ["50 % stage, 50 % jury", "20 % stage, 80 % jury", "Un écrit seulement"], "gb_fond"),
      q("ex10", "fmt", "Selon « Points importants géria », le temps conseillé pour le traitement est :", ["15 minutes"], ["5 minutes", "25 minutes", "2 minutes"], "gb_pts"),
      q("ex11", "fmt", "Professeurs de la cellule géria (plusieurs réponses) :", ["Mme Devroey", "M. Duquesnoy", "M. Gontier"], ["Mme Delobel", "M. Crombin"], "gb_fond", "Delobel est en neuro, Crombin en respi."),
      q("ex12", "fmt", "Cas cités comme possibles en géria (plusieurs réponses) :", ["AEG en hospitalisation", "Patient dément", "Reconditionnement à la marche"], ["Bronchiolite", "LCA du sportif"], "gb_plan"),
      q("ex13", "jourj", "Que contient la feuille remise le jour J (plusieurs réponses) ?", ["L'identité et une photo du patient", "Le bloc médical (antécédents, examens, médication)", "L'histoire de la pathologie"], ["Les résultats des bilans", "Les objectifs à atteindre"], "gb_cr1211"),
      q("ex14", "jourj", "L'histoire de la pathologie donnée par les profs :", ["Est juste et suffisante : pas de diagnostic différentiel à faire"], ["Contient souvent un piège à démasquer", "Doit être entièrement re-questionnée", "Est volontairement incomplète sur la médication"], "gb_0515"),
      q("ex15", "jourj", "Demander « avez-vous été opéré ? » quand c'est écrit sur la feuille est :", ["Une perte de temps"], ["Indispensable pour montrer sa rigueur", "La première question à poser", "Une question de sécurité obligatoire"], "gb_1024"),
      q("ex16", "jourj", "Matériel disponible à l'examen :", ["Une table, une chaise, un fauteuil et tes mains"], ["Un plateau technique complet", "Des haltères et des élastiques", "Un tapis de marche"], "gb_0515"),
      q("ex17", "jourj", "Au quart d'heure de préparation, le code couleur conseillé en marge :", ["Rouge = ne va pas, orange = va à moitié, vert = on oublie"], ["Vert = urgent, rouge = normal", "Bleu = anamnèse, noir = bilans", "Aucun code, tout écrire en noir"], "gb_0515"),
      q("ex18", "jourj", "Que regarde surtout l'évaluateur externe ?", ["Le raisonnement et l'interprétation des réponses"], ["La vitesse d'écriture", "Le nombre de tests cités", "La connaissance des noms d'auteurs"], "gb_0515"),
      q("ex19", "jourj", "Pour s'entraîner, les profs conseillent (plusieurs réponses) :", ["Reprendre des cas de stage peu connus, à 2 ou 3", "Installer des routines d'examen"], ["Apprendre un cas par cœur et le réciter", "Ne jamais pratiquer avant l'examen"], "gb_cr1211"),
      q("ex20", "attitude", "Le patient dit être resté 2 h au sol. Tu t'exclames « ah oui quand même ». Le jury peut te demander :", ["De justifier ta réaction (rhabdomyolyse, hypothermie, escarres, syndrome post-chute)"], ["De changer de cas", "De refaire l'anamnèse", "Rien, c'est de l'empathie"], "gb_cr1211"),
      q("ex21", "attitude", "Le patient ne comprend pas ta question. Tu :", ["Reformules jusqu'à obtenir l'information cherchée"], ["Passes à la question suivante", "Demandes au jury de répondre à sa place", "Notes « ne sait pas »"], "gb_cr1211"),
      q("ex22", "attitude", "Les questions d'anamnèse se posent de préférence :", ["À l'imparfait (état antérieur)"], ["Au futur", "Au conditionnel", "Uniquement au présent"], "gb_perso"),
      q("ex23", "attitude", "« Vous buvez bien 1,5 L d'eau par jour ? » est une question :", ["À éviter : elle influence la réponse"], ["Idéale : fermée et rapide", "Obligatoire en géria", "Réservée au bilan de la fatigue"], "gb_1205"),
      q("ex24", "attitude", "Pourquoi ne pas annoncer au patient qu'il « risque d'avoir perdu de la force » ?", ["Effet nocebo : il peut se brider pendant le testing"], ["C'est interdit par la loi", "Ça allonge l'anamnèse", "Ce n'est jamais vrai"], "gb_cr1211"),
      q("ex25", "attitude", "Quand tu évalues un transfert, il faut :", ["Dire ce que tu vas observer (sécurité, appuis, compensations…)"], ["Dire seulement « transfert assis-debout »", "Le faire sans parler", "Le noter sur 5"], "gb_1003"),
      q("ex26", "attitude", "Pour chaque test musculaire, on annonce (plusieurs réponses) :", ["Le muscle ou le mouvement testé", "La cotation obtenue"], ["La norme chez le sportif", "Le nom de l'auteur du test"], "gb_cr1211"),
      q("ex27", "attitude", "Patient bavard qui déborde : la bonne attitude est de :", ["Le recentrer en se raccrochant au bloc en cours"], ["Le couper sèchement", "Le laisser parler 10 minutes", "Passer directement aux bilans"], "gb_cr2210"),
      q("ex28", "raison", "Les deux bilans à ne jamais oublier en géria (plusieurs réponses) :", ["Le bilan psycho-cognitif", "Le bilan des membres supérieurs"], ["Le bilan morphostatique", "L'épreuve d'effort"], "gb_1128", "Même pour une entorse de genou, on bilante les MS ; s'ils sont normaux on ne les travaille pas."),
      q("ex29", "raison", "Le bilan morphostatique en gériatrie est :", ["Inutile : déformations anciennes, le fonctionnel répond aux questions"], ["Obligatoire en premier", "Le bilan le plus coté", "À faire en couché ventral"], "gb_cr0810"),
      q("ex30", "raison", "Méthode pour choisir ses bilans à l'examen :", ["Lister tous les bilans, garder les utiles et expliquer pourquoi on n'en fait pas certains"], ["Faire tous les bilans possibles sans commentaire", "Ne faire que ceux qu'on maîtrise", "Demander au jury lesquels faire"], "gb_cr0110"),
      q("ex31", "raison", "Patient qui a déjà chuté : on évite de :", ["Le mettre en bord de table"], ["Lui faire un bilan psycho-cognitif", "Le faire asseoir pieds au sol", "Commencer par le côté sain"], "gb_cr1510"),
      q("ex32", "raison", "Pour gagner du temps pendant les bilans :", ["Tout tester dans une position avant d'en changer"], ["Changer de position à chaque mouvement", "Faire marcher le patient entre chaque bilan", "Commencer debout puis couché puis debout"], "geriaTeams"),
      q("ex33", "raison", "Le patient ne devrait pas être désorienté d'après l'anamnèse. Que dis-tu au psycho-cognitif ?", ["Il semble orienté, mais je demande si un MMSE a été fait car la démence peut fluctuer"], ["Je ne parle pas du psycho-cognitif", "Je fais d'office MMSE, Hamilton, HAD et Cornell", "Je demande au patient s'il est dément"], "gb_pts"),
      q("ex34", "raison", "Lésion secondaire découverte chez une personne âgée : on justifie :", ["D'abord par l'âge, puis par la lésion"], ["Uniquement par la lésion", "Par le métier antérieur", "On ne la mentionne pas"], "gb_cr1510"),
      q("ex35", "raison", "Ordre des bilans fonctionnels :", ["Transferts, équilibre assis, équilibre debout, marche, tests, escaliers"], ["Marche, transferts, escaliers, équilibre", "Escaliers d'abord pour voir le maximum", "Tests chronométrés en premier"], "gb_0515"),
      q("ex36", "obj", "« Diminuer la douleur » comme objectif est jugé :", ["Trop global, voire final"], ["Idéal en court terme", "Obligatoire en premier", "Réservé au long terme"], "gb_bilg"),
      q("ex37", "obj", "Formulation préférée par le jury pour la force :", ["Améliorer la force du moyen fessier"], ["Renforcer le moyen fessier", "Travailler le moyen fessier", "Muscler les fessiers"], "gb_pts"),
      q("ex38", "obj", "Pour le tabac, l'alcool ou le poids, on écrit plutôt :", ["Sensibiliser le patient aux effets néfastes"], ["Interdire le tabac", "Éduquer fermement le patient", "Ne jamais en parler"], "gb_pts"),
      q("ex39", "obj", "Objectif d'un patient anxieux après une chute :", ["Rassurer (et stimuler)"], ["Remotiver", "Sevrer l'aide technique d'emblée", "Référer chez le psychiatre comme objectif kiné"], "gb_bilg"),
      q("ex40", "obj", "Patient hospitalisé : le court terme correspond à :", ["La durée de l'hospitalisation"], ["Une année", "La première minute de séance", "La période après le retour à domicile uniquement"], "gb_1003"),
      q("ex41", "obj", "Avant de viser les escaliers, il faut que le patient :", ["Sache se lever et marcher en sécurité"], ["Sache se relever du sol", "Ait 5/5 partout", "Ait arrêté son aide technique"], "gb_0515"),
      q("ex42", "obj", "« Référer à un psychologue » :", ["On y pense, mais ce n'est pas un objectif kiné"], ["Est l'objectif n°1", "Est interdit d'en parler", "Remplace le bilan psycho-cognitif"], "gb_1114"),
      q("ex43", "obj", "Patient qui avait une canne avant sa chute. Objectif final cohérent :", ["Retrouver la marche avec sa canne (état antérieur)"], ["Marcher sans aucune aide", "Courir 5 km", "Se déplacer en fauteuil"], "gb_1024"),
      q("ex44", "ttt", "Tu proposes « 10 répétitions » : devant le jury tu en montres :", ["3"], ["10", "1", "Aucune, tu l'expliques"], "gb_pts"),
      q("ex45", "ttt", "Installation de la personne âgée sur la table (plusieurs réponses) :", ["Dossier relevé (pas de DD strict)", "Coussin sous la nuque et sous les genoux"], ["Décubitus ventral pour le grand fessier", "Position 4 pattes pour le gainage"], "gb_bilg"),
      q("ex46", "ttt", "Pourquoi ne pas faire un pont fessier dans le lit ?", ["Le lit est trop mou"], ["C'est contre-indiqué chez tous les patients", "Le lit est trop haut", "Le pont n'existe pas en géria"], "gb_pts"),
      q("ex47", "ttt", "Ordre logique pour renforcer le membre inférieur :", ["Hanche, genou, cheville, puis membres supérieurs"], ["Cheville, MS, hanche, genou", "Au hasard pour varier", "MS uniquement"], "gb_pts"),
      q("ex48", "ttt", "À la première séance, les profs préfèrent :", ["Travailler avec les mains, sans matériel"], ["Utiliser des haltères lourds", "Mettre le patient sur un tapis de course", "Donner une feuille d'exercices"], "gb_0220"),
      q("ex49", "ttt", "Exercice douloureux : moyens d'adaptation (plusieurs réponses) :", ["Diminuer la charge ou l'amplitude", "Passer en isométrique à un angle non douloureux", "Changer la vitesse d'exécution"], ["Augmenter la résistance", "Arrêter toute séance"], "gb_adapt"),
      q("ex50", "jury", "Facteurs de confusion chez une personne hospitalisée (plusieurs réponses) :", ["Déshydratation", "Changement d'environnement", "Médication", "Anesthésie"], ["Une hydratation de 1,5 L/j", "La visite des petits-enfants"], "gb_pts"),
      q("ex51", "jury", "Le signe de Homans se recherche :", ["En DD jambe tendue, flexion dorsale de cheville avec pression modérée"], ["Debout en appui unipodal", "En DV genou fléchi à 90°", "Assis, extension active du genou"], "gb_bilg"),
      q("ex52", "jury", "Le score de Wells sert à :", ["Estimer la probabilité d'une TVP"], ["Coter une escarre", "Mesurer la dépression", "Évaluer la dénutrition"], "geriaTeams"),
      q("ex53", "jury", "Pourquoi pas de crochetage en géria selon les profs ?", ["Patients souvent sous anticoagulants"], ["La technique n'est pas efficace après 65 ans", "C'est trop long", "Le jury ne la connaît pas"], "gb_0227"),
      q("ex54", "jury", "Le Dafalgan est :", ["Du paracétamol : antalgique et antipyrétique"], ["Un anti-inflammatoire non stéroïdien", "Un anticoagulant", "Un antihypertenseur"], "gb_carte", "Un CR 2026-27 se trompait en le présentant comme anti-inflammatoire."),
      q("ex55", "jury", "Xarelto : conséquence pratique pour le kiné :", ["Anticoagulant : hématomes, prudence avec les techniques agressives"], ["Il provoque une bradycardie", "Il augmente la force musculaire", "Il impose un bilan sensitif"], "gb_0313"),
      q("ex56", "jury", "Burinex (diurétique) : pourquoi s'y intéresser chez un chuteur ?", ["Mictions fréquentes, levers nocturnes, déshydratation : facteurs de chute"], ["Il donne des vertiges rotatoires vrais", "Il fait monter la tension", "Il n'a aucun intérêt"], "gb_0313", "Lien raisonné à partir du cas Hugo (chutes nocturnes) : complément de raisonnement."),
      q("ex57", "jury", "Bisoprolol : effet à connaître pour l'effort :", ["Bradycardie : la FC monte peu, on surveille plutôt la dyspnée et la fatigue"], ["Tachycardie de repos", "Hypertension sévère", "Aucun effet cardiaque"], "gb_0313"),
      q("ex58", "jury", "L'état antérieur se découvre :", ["Par l'anamnèse : toutes les questions y mènent"], ["Par le bilan morphostatique", "Par la radio", "Par le Tinetti"], "gb_1024"),
      q("ex59", "vieil", "Selon l'OMS, la vieillesse commence à :", ["65 ans"], ["60 ans", "75 ans", "80 ans"], "gb_gerdoc"),
      q("ex60", "vieil", "Le vieillissement est défini comme :", ["La diminution de la capacité à assurer son homéostasie"], ["Une maladie à traiter", "Un processus uniforme chez tous", "Une perte de l'intelligence"], "gb_gerdoc"),
      q("ex61", "vieil", "Espérance de vie sans incapacité :", ["Plus longue chez les hommes que chez les femmes"], ["Plus longue chez les femmes", "Identique dans les deux sexes", "Toujours égale à l'espérance de vie"], "gb_resume"),
      q("ex62", "vieil", "Le plus grand risque pour la personne âgée selon le cours :", ["La sédentarité"], ["L'activité physique", "Le jardinage", "La lecture"], "gb_resume"),
      q("ex63", "vieil", "Avec l'âge, le débit cardiaque maximal diminue d'environ :", ["40 %"], ["5 %", "80 %", "Il augmente"], "gb_gerdoc"),
      q("ex64", "vieil", "Effets du vieillissement sur le système nerveux (plusieurs réponses) :", ["Temps de réaction augmenté", "Baisse de la sensibilité des récepteurs de la soif", "Baisse de la proprioception (instabilité)"], ["Augmentation du QI", "Sommeil plus long et plus profond"], "gb_gerdoc"),
      q("ex65", "vieil", "Profil du patient gériatrique (plusieurs réponses) :", ["Polymorbidité", "Polymédication", "Imbrication somatique, psychologique et sociale"], ["Rétablissement total habituel", "Tableau clinique toujours typique"], "gb_gerdoc"),
      q("ex66", "vieil", "L'indépendance, c'est :", ["La capacité physique de réaliser les gestes (se laver, s'habiller)"], ["La capacité de décider pour soi", "Vivre seul", "Ne pas avoir d'aide technique"], "gb_gerdoc", "L'autonomie est la capacité de se gouverner soi-même (cognitive)."),
      q("ex67", "vieil", "Les 3 grands syndromes gériatriques du cours (plusieurs réponses) :", ["Désadaptation psychomotrice", "Syndrome post-chute", "Syndrome de glissement"], ["Syndrome du canal carpien", "Syndrome rotulien"], "gb_resume"),
      q("ex68", "vieil", "« Ajouter de la vie aux années » résume :", ["L'objectif de la prise en charge gériatrique : rester autonome le plus longtemps"], ["Le but de la chirurgie", "L'objectif de longévité maximale", "Le principe de la restriction calorique"], "gb_resume"),
      q("ex69", "vieil", "Avec l'âge, la composition corporelle évolue vers :", ["Moins de masse maigre, plus de masse grasse"], ["Plus de masse maigre", "Aucune modification", "Plus d'eau intracellulaire"], "gb_gerdoc")
    ],
    patients: [
      { id: "gb_pex", nom: "Illustration : patiente type d'examen géria (photo de l'énoncé)", origine: "invente", src: "gb_cr1211", desc: "Dame âgée assise au fauteuil, déambulateur à côté, faciès fatigué : c'est le type d'image donnée sur l'énoncé pour se représenter le patient. Construite d'après le CR du 12/11/2026, ce n'est pas un cas réel.", attrs: { aide: "deamb", fatigue: true, flexion: true } }
    ],
    cas: [
      { id: "gb_cex1", origine: "invente", src: ["gb_fiche", "gb_cr1211", "gb_pts", "gb_bilg"], patient: "gb_pex", titre: "Entraînement : gérer son temps et son attitude devant le jury",
        fiche: "Mme V., 84 ans, hospitalisée en gériatrie depuis 8 jours pour une infection pulmonaire, revalidation à la marche avant retour à domicile. Déambulateur. Tu as 45 minutes.",
        etapes: [
          { type: "anamnese", titre: "Anamnèse (5 min)", consigne: "Choisis les questions utiles, dans l'ordre.", items: [
            { q: "Quels sont votre poids et votre taille ? Avez-vous perdu du poids récemment ?", r: "52 kg pour 1,58 m, 3 kg perdus pendant l'hospitalisation.", p: 1 },
            { q: "Aviez-vous déjà chuté avant ? Combien de fois, la dernière quand, avez-vous su vous relever ?", r: "Une chute en mars dans la cuisine, relevée seule en 5 minutes.", p: 1 },
            { q: "Combien de mètres marchiez-vous avant, et combien de fois par jour ?", r: "Jusqu'à la boulangerie (300 m) tous les matins, avec une canne.", p: 1 },
            { q: "Depuis quand avez-vous le déambulateur et pourquoi ?", r: "Depuis l'hospitalisation, la kiné le lui a donné par sécurité.", p: 1 },
            { q: "Votre chambre et votre salle de bain sont-elles à l'étage ?", r: "Tout est au rez-de-chaussée, 2 marches pour entrer.", p: 1 },
            { q: "Qui vous aide à la maison ?", r: "Aide-ménagère 1 fois/semaine, sa fille passe 3 fois/semaine.", p: 1 },
            { q: "Avez-vous été opérée récemment ?", r: "Information déjà sur la feuille : question inutile.", p: 3 },
            { q: "Êtes-vous déprimée ?", r: "À ne pas poser de but en blanc : le moral relève du bilan psycho-cognitif.", p: 3 },
            { q: "Votre sommeil est-il récupérateur ? Combien d'eau buvez-vous ?", r: "Se réveille 2 fois pour uriner, boit 3 verres d'eau par jour.", p: 2 },
            { q: "Qu'aimeriez-vous retrouver ?", r: "Rentrer chez elle et retourner seule à la boulangerie.", p: 1 }
          ] },
          { type: "bilans", titre: "Bilans (20 min)", consigne: "Choisis les bilans utiles, dans l'ordre.", ordre: ["Constat d'attitude", "Bilan psycho-cognitif", "Bilan respiratoire au repos", "Bilan des membres supérieurs (fonctionnel)", "Bilan musculaire des MI (verrouillage du genou)", "Transferts et équilibre", "Tinetti"], items: [
            { b: "Constat d'attitude", r: "Au fauteuil, déambulateur à portée, chaussons ouverts, lunettes.", ok: true },
            { b: "Bilan psycho-cognitif", r: "Orientée, discours cohérent ; MMSE du service 27/30 ; un peu anxieuse à l'idée de tomber.", ok: true, tests: ["mmse"] },
            { b: "Bilan respiratoire au repos", r: "Justifié par l'infection pulmonaire : SpO2 94 %, pas d'encombrement, dyspnée légère aux transferts.", ok: true },
            { b: "Bilan des membres supérieurs (fonctionnel)", r: "Main-tête, main-bouche, main-dos complets ; triceps 4/5 (utile pour les transferts).", ok: true },
            { b: "Bilan musculaire des MI (verrouillage du genou)", r: "Verrouillage correct des deux côtés ; moyen fessier 3+/5 à droite.", ok: true, tests: ["tu"] },
            { b: "Transferts et équilibre", r: "Se lève en 2 tentatives avec les accoudoirs ; équilibre assis stable ; debout base large.", ok: true },
            { b: "Tinetti", r: "17/28 : risque de chute multiplié par 5.", ok: true, tests: ["gb_tinetti"] },
            { b: "Bilan morphostatique", r: "Inutile en géria.", ok: false },
            { b: "Appui unipodal", r: "Pas avec un moyen fessier à 3+/5 : on le dit et on explique pourquoi.", ok: false }
          ] },
          { type: "choix", titre: "Objectifs (5 min)", consigne: "Coche les formulations que le jury accepte.", src: "gb_pts", items: [
            { t: "Rassurer la patiente face à la peur de tomber", ok: true },
            { t: "Améliorer la sécurité des transferts assis-debout", ok: true },
            { t: "Améliorer la force du moyen fessier droit", ok: true },
            { t: "Éduquer la patiente à l'hydratation (raisons et quantité)", ok: true },
            { t: "Diminuer la douleur", ok: false, why: "Trop global, voire final, et elle n'a pas mal." },
            { t: "Travailler l'équilibre", ok: false, why: "Jamais « travailler » : « améliorer l'équilibre debout »." },
            { t: "Renforcer les fessiers", ok: false, why: "Préférer « améliorer la force »." }
          ] },
          { type: "choix", titre: "Traitement (15 min)", consigne: "Coche les attitudes attendues.", src: "gb_0515", items: [
            { t: "Installer la patiente dossier relevé, coussin sous les genoux", ok: true },
            { t: "Montrer chaque exercice 3 fois en expliquant, mains sur la patiente", ok: true },
            { t: "Commencer par des exercices qu'elle réussit pour la mettre en confiance", ok: true },
            { t: "Mettre la patiente en décubitus ventral pour le grand fessier", ok: false, why: "Évité en géria." },
            { t: "Faire l'exercice sans la toucher pour la laisser autonome", ok: false, why: "Le jury veut voir les prises de main et la sécurité." }
          ] },
          { type: "lecture", titre: "Ce que le jury retient", html: "<p>Une anamnèse <b>par blocs et par priorités</b>, des bilans <b>justifiés</b> (dire pourquoi on ne fait pas l'unipodal, pourquoi le bilan respi est utile ici), des objectifs <b>hiérarchisés</b> avec « améliorer », et un traitement <b>joué</b> comme avec une vraie patiente. Cas inventé pour l'entraînement, construit uniquement avec les règles des cours.</p>" }
        ] }
    ]
  };

  // =====================================================================
  // FICHE 2 : L'ANAMNÈSE GÉRIATRIQUE EN 10 BLOCS
  // =====================================================================
  const anam = {
    id: "gb_anam", cell: "geria", titre: "L'anamnèse gériatrique en 10 blocs (méthodologie des CR 2026-27)", court: "Anamnèse géria",
    statut: "Structure officielle du CR du 12/11/2026 (10 blocs), complétée par l'oral Teams (version en 2 blocs), la méthodologie du 22/10, les CR des 08/10 et 15/10, et les règles 2024-25. Les divergences de détail entre années sont signalées.",
    resume: [
      "10 blocs : <b>1 informations personnelles</b>, <b>2 histoire de la pathologie</b>, <b>3 médical</b>, <b>4 autonomie (état antérieur)</b>, <b>5 paramédical (marche, aide technique, chutes)</b>, <b>6 habitation</b>, <b>7 entourage</b>, <b>8 loisirs</b>, <b>9 hygiène de vie</b>, <b>10 objectifs du patient</b>.",
      "5 minutes seulement : structurer par priorités, une ou deux questions à la fois, grouper les questions fermées.",
      "Le BMI et la variation de poids se demandent <b>tout au début</b> : ils permettent de visualiser le patient.",
      "Antécédents notés « date : antécédent » par ordre chronologique ; examens complémentaires : date, type, résultat.",
      "Marche : <b>distance</b> (avec des repères concrets) et <b>fréquence</b>, avant et après l'événement.",
      "Aide technique : laquelle, quand (intérieur/extérieur), pourquoi (équilibre, appréhension, douleur, endurance), depuis quand, qui l'a prescrite, utilisée lors de la chute ?",
      "Chutes : partir de la <b>dernière</b> puis remonter ; circonstances, cause, relevé seul ou non, <b>temps au sol</b>, fréquence ; toute question de chute doit être justifiée.",
      "Habitation : étages et usage réel, salle de bain/chambre/toilettes, tapis, lit médicalisé, téléassistance. En home : pas d'escaliers à investiguer.",
      "Entourage : qui, à quelle fréquence, pour quoi faire (un passage infirmier pour la médication peut cacher un trouble cognitif).",
      "Hygiène de vie : brève, en fin d'anamnèse ; sommeil <b>récupérateur</b> (pas le nombre d'heures), hydratation, alimentation, tabac, alcool ; creuser si perte de poids.",
      "Le <b>moral</b> ne se demande pas en anamnèse (c'est le bilan psycho-cognitif), sauf traitement antidépresseur.",
      "Toujours demander l'état avant l'événement ET l'évolution depuis."
    ],
    pro: [
      { id: "blocs", titre: "1. Les 10 blocs du CR du 12/11/2026", src: ["gb_cr1211"], html: `
${T([
  ["1. Informations personnelles", "Âge, poids (prise ou perte), taille, BMI, sexe, latéralité, (ancienne profession)."],
  ["2. Histoire de la pathologie", "Résumé en 2-3 lignes : motif d'admission ou de consultation, événement déclencheur, chronologie récente."],
  ["3. Médical", "Antécédents médicaux et chirurgicaux, datés, par ordre chronologique ; examens complémentaires (résultat + date) ; médication."],
  ["4. Autonomie", "État antérieur, comparé à l'état actuel."],
  ["5. Paramédical", "Marche (périmètre avec des repères, fréquence) ; aide technique (type, quand, pourquoi, depuis quand) ; chutes (date de la dernière, relevé seul ou aidé, temps mis, temps passé au sol et pourquoi)."],
  ["6. Habitation", "Étage (monte-t-il régulièrement ?), type de logement, seul ou accompagné, salle de bain, lit médicalisé, téléassistance / téléalarme."],
  ["7. Entourage", "Famille présente ou non, enfants et petits-enfants (les voit-il ?), aide ménagère (fréquence, tâches), aide infirmière."],
  ["8. Loisirs", "Sport, activités (jardinage, activité physique importante)."],
  ["9. Hygiène de vie", "Hydratation, alimentation, sommeil, tabac ; aussi conduite, animal de compagnie, kiné antérieure."],
  ["10. Objectifs du patient", "Ce qu'il veut retrouver, pourquoi il vient."]
], ["Bloc", "Contenu"])}
<p>« Toute information récoltée doit être utile. » Exemples donnés au cours : pour un patient de 70 ans sportif, inutile de demander s'il a un lit médicalisé ; pour un patient actif de 70 ans lombalgique, creuser le jardinage pour voir s'il y a un lien avec son dos (à investiguer ensuite aux bilans). « Si perte de poids importante, creuser l'hygiène de vie. » Kiné antérieure : ne pas s'attarder si aucun lien avec la pathologie ; s'il y a un lien (lombalgie), demander ce qui a été fait et pourquoi ça n'a pas marché.</p>` },
      { id: "med", titre: "2. Blocs 1 à 3 : identité, histoire, médical", src: ["gb_cr1211", "geriaTeams", "gb_cr2210", "gb_cr0810", "gb_cr1510", "gb_cr2409", "gb_1024", "gb_1114", "gb_0926"], html: `
<p><b>Identité</b> : taille et poids sont « la 1re question en théorie pour savoir visualiser le patient » ; le BMI construit le raisonnement (traitement différent si mince ou en surpoids). Demander une <b>prise ou perte de poids récente</b>. Latéralité : seulement si pertinente. Profession : à nuancer selon l'âge et le lien avec la pathologie (à 67 ans il peut y avoir un lien, à 90 ans non) ; demander si encore en activité, fréquent chez les indépendants et les agriculteurs.</p>
<p><b>Histoire de la pathologie</b> : dater le début des symptômes avec des repères temporels (vacances, fêtes, saisons, Noël) plutôt qu'une date ; « les patients sous-estiment souvent depuis quand ils ont mal » ; distinguer la date de l'opération (connue) de la date réelle d'apparition de la gêne. « Pourquoi une prise en charge maintenant et pas avant ? Changement dans le quotidien ? »</p>
<p><b>Médical</b> : antécédents datés (« date : antécédent ») ; examens complémentaires : date, examen, résultat (ex. hernies discales : préciser le niveau) ; médication : chercher HTA, diabète, cholestérol, savoir si les pathologies sont sous contrôle (« non prioritaire dans l'anamnèse »). Se concentrer sur ce qui est en lien avec la problématique actuelle. À l'examen, le bloc médical est donné : pas d'intérêt à creuser des antécédents cardiaques connus (« pas de piège »).</p>
<p><b>Kiné antérieure</b> : pertinente si pathologie récurrente suivie en cabinet (contenu, échec et cause de l'échec) ; aussi « administrative » (quota de séances de l'année) ; moins utile en post-opératoire immédiat à l'hôpital.</p>
<p><b>Pathologies qui limitent la marche</b> (le patient fait des pauses) : BPCO, artériosclérose, canal lombaire étroit : claudication intermittente <b>neurogène ou vasculaire</b>. Demander si le patient est suivi ; sinon, le référer au médecin.</p>
<p>En pratique (cabinet, domicile), on n'a pas le dossier : on peut consulter le <b>Réseau Santé Wallon</b> via la carte d'identité électronique du patient.</p>` },
      { id: "param", titre: "3. Blocs 4 et 5 : autonomie, marche, aide technique, chutes", src: ["gb_cr1211", "geriaTeams", "gb_cr2210", "gb_cr0810", "gb_cr1510", "gb_cr2409", "gb_perso", "gb_0313", "gb_0327", "gb_pts", "gb_0424", "gb_gerdoc"], html: `
<p><b>État antérieur</b> : « savoir comment était la patiente avant sa 1re hospitalisation et essayer de la ramener à cet état-là. » S'il y a eu un trauma : l'état avant le trauma ET l'évolution entre le trauma et maintenant. Questions précises : « Avait-il des limitations dans les AVJ ? » est jugé trop vague.</p>
<p><b>Marche</b> : distance (« savez-vous marcher jusqu'à la porte ? », « venez-vous à pied au cabinet ? »), fréquence (« combien de fois par jour marchez-vous ? »), temps, pourquoi elle s'arrête (douleur, essoufflement…), avant et après l'événement. Si essoufflement : <b>bilan respiratoire</b> (Sadoul). Chez un patient encore très actif, la marche a peu d'intérêt.</p>
<p><b>Aide technique</b> : laquelle ; quand (intérieur, extérieur) ; <b>pourquoi</b> : « déterminer si c'est un problème d'équilibre, d'appréhension, de douleur ou d'endurance » ; depuis quand ; qui l'a prescrite ; capable de marcher sans ? était-elle utilisée au moment de la chute (usage réel) ? « Mieux de démarrer par la marche ou les chutes, puis demander l'aide technique. »</p>
<p><b>Chutes</b> (toutes les questions de chute sont importantes, mais il faut savoir pourquoi on les pose) :</p>
<ul>
<li>Date et endroit de la <b>dernière</b> chute, puis remonter plus antérieurement ; nombre par mois, sur l'année ; augmentation depuis l'événement ?</li>
<li>Circonstances, cause (trébucher, vertige, malaise…), moment de la journée ; « chute avant LA chute ? vertige ? crainte de chuter ? appréhension à la marche avant ? ».</li>
<li>Relevé seul ou avec aide, temps mis ; <b>temps passé au sol</b> et pourquoi (ex. 30 min : pourquoi 30 min ?) : risque de rhabdomyolyse. Si la chute date de longtemps, inutile de demander le temps au sol.</li>
<li>Conséquences de la dernière chute ; peur de chuter actuellement.</li>
<li>Si absence récente de chute : qu'est-ce qui a changé (traitement, aide, prudence) ?</li>
<li>Si la personne ne sait plus quand : rattacher à un événement de l'année.</li>
</ul>
${W("« Ne pas chercher à poser un diagnostic via les questions de chute : rester factuel, ne pas trop creuser (ex. temps au sol) sauf si pertinent » (22/10/2026). Mais le 08/10 : « le pronostic de la personne âgée au sol est engagé ». Les deux se concilient : on demande le temps au sol pour une chute récente, on ne s'y attarde pas pour une chute ancienne.")}` },
      { id: "habit", titre: "4. Blocs 6 et 7 : habitation et entourage", src: ["gb_cr1211", "geriaTeams", "gb_cr2210", "gb_cr0810", "gb_pts", "gb_0424", "gb_bilg"], html: `
<p><b>Habitation</b> : type (maison, appartement, maison de repos) ; étages : y a-t-il des escaliers, <b>monte-t-il encore</b> et combien de fois (rampe, nombre de marches) ; emplacement de la chambre, de la salle de bain et des toilettes (même niveau ?) ; baignoire ; tapis et meubles (risque de chute) ; lit médicalisé ; téléassistance ; jardin ou balcon. « Cibler d'emblée les infos utiles au cas. »</p>
<p><b>En home</b> : « pas lieu de s'y intéresser » : chambre et salle de bain à l'étage, escaliers, ne sont pas à investiguer.</p>
<p><b>Entourage</b> : vit seul ou non ; le conjoint est-il autonome ? ; enfants, petits-enfants, visites (« régulièrement » : tous les jours ? combien de fois par semaine ?) ; aide ménagère (fréquence, ce qu'elle fait : courses, ménage, repas) ; soins infirmiers : <b>préciser la nature de l'aide</b> (toilette ou contrôle de la médication : « un passage infirmier pour contrôle de médication peut sous-entendre un trouble cognitif sous-jacent ») ; repas livrés ; animaux (motivation, mais risque de chute).</p>` },
      { id: "hyg", titre: "5. Blocs 8 à 10 : loisirs, hygiène de vie, objectifs", src: ["gb_cr1211", "geriaTeams", "gb_cr2210", "gb_cr0810", "gb_cr1510", "gb_pts", "gb_0313", "gb_0327", "gb_1212", "gb_0926"], html: `
<p><b>Loisirs</b> : isoler l'activité physique ou sportive des loisirs classiques (TV, tricot, cartes) ; « à demander systématiquement, même chez la personne âgée (certains pratiquent un sport exigeant) ». Exemple oral : vélo 3 fois par semaine, jardinage (terrain accidenté, AVJ, effort physique) : les douleurs augmentent-elles en jardinant ? Un loisir important nourrit les objectifs.</p>
<p><b>Hygiène de vie</b> : « être bref, souvent perte de temps à l'examen » ; à placer à la fin. Cinq points : <b>hydratation</b> (quantité, sensation de soif, café), <b>alimentation</b> (variée, appétit, qui prépare les repas), <b>sommeil</b> (récupérateur ? nombre et cause des réveils, sieste, altération depuis l'événement), <b>tabac</b> (quantité, depuis quand, si arrêt depuis quand), <b>alcool</b> (quantité, fréquence ; « attention, des fois les patients n'osent pas dire qu'ils boivent »). Si perte ou prise de poids récente : se pencher sur le changement alimentaire. <b>Conduite</b> : renseigne sur l'autonomie.</p>
<p><b>Sommeil</b> : « le nombre d'heures ne veut rien dire ». Si le sommeil est dit récupérateur même avec 4-5 h par nuit, pas de bilan de la fatigue. S'il n'est pas récupérateur : bilan de la fatigue (échelle avant et après l'effort).</p>
<p><b>Objectifs du patient</b> : en fin d'anamnèse ; ils dépendent de pourquoi il vient (reprendre le sport, rentrer chez lui, ne plus avoir mal). « Qu'est-ce que vous attendez de moi ? » n'est pas utile dans tous les cas, mais l'est pour un problème fonctionnel gériatrique. Demander aussi les attentes du chirurgien après une opération.</p>
<p><b>Appareillage</b> (lunettes, appareil auditif) : se demande ou se voit au constat d'attitude.</p>` },
      { id: "versions", titre: "6. Les autres trames de l'année et comment les concilier", src: ["geriaTeams", "gb_cr2210", "gb_cr0810", "gb_cr1510", "gb_perso", "gb_0220", "gb_0227", "gb_gerdoc", "gb_bilg"], html: `
${T([
  ["Oral Teams 12/11/2026", "Identité + histoire, puis bloc 1 médical (antécédents, chirurgie, examens, médication, kiné antérieure), bloc 2 paramédical (marche, chutes, aides techniques), puis habitation, entourage, loisirs, hygiène de vie (+ conduite, animal), motivation et objectifs."],
  ["Méthodologie 22/10/2026 (9 points)", "1 identité ; 2 histoire ; 3 médical (+ kiné antérieure) ; 4 paramédical ; 5 hygiène de vie ; 6 entourage ; 7 habitation (+ animaux) ; 8 loisirs et activité physique ; 9 objectifs."],
  ["CR 08/10 et 15/10/2026", "Identité, histoire, médical (ordre chronologique), paramédical (aides techniques, marche, chute), hygiène de vie, habitation, entourage, divers (loisirs, conduite, kiné antérieure), objectifs."],
  ["Notes 2024-25", "Coordonnées (BMI + variation de poids) ; chutes, aide technique, marche, autonomie ; aides (domicile, familiales, médicales) ; habitation ; hygiène de vie ; AVJ, loisirs, conduite ; objectifs."],
  ["Trame du cours GÉRIATRIE", "Identité, diagnostic, histoire, antécédents, médication, examens ; chute avant LA chute ? vertige ? crainte de chuter ? circonstances ? ; aide technique ; habitation, entourage, aide au domicile ; hygiène de vie ; loisirs, AVJ, sport, ancienne profession ; objectifs personnels."]
], ["Source", "Ordre"])}
<p><b>Ce qui ne change jamais</b> : identité et BMI d'abord, médical regroupé, paramédical (marche, aides, chutes) tôt car c'est le cœur de la géria, hygiène de vie brève à la fin, objectifs du patient en dernier. L'ordre des blocs 6 à 9 varie selon les CR : <b>retiens les 10 blocs du 12/11/2026</b>, version la plus récente.</p>
${W("Contradiction : le CR 2024-25 « 25.04.03 » place l'hygiène de vie avant les loisirs, la méthodologie du 22/10/2026 met l'entourage avant l'habitation alors que le CR du 12/11/2026 fait l'inverse. Ce n'est pas grave tant que tu restes structuré ; garde l'ordre du 12/11/2026 par défaut.")}` },
      { id: "pieges", titre: "7. Questions oubliées, refusées ou mal placées", src: ["gb_perso", "gb_0227", "gb_1114", "gb_0220", "gb_1212", "gb_1011", "gb_0424", "gb_rchute", "gb_l0404"], html: `
<p><b>Données souvent oubliées</b> : marche (distance + fréquence), habitation (salle de bain, chambre, toilettes), kiné antérieure (traitement reçu, échec), chute (cause, temps au sol, comment il s'est relevé, fréquence, la dernière). Dans un cas corrigé (Marion), la chute avait été oubliée. Une anamnèse notée 10-11/20 manquait d'infos sur la situation familiale et sur ce que la patiente sait faire seule (ménage, cuisine).</p>
<p><b>Le moral</b> : « comment vous sentez-vous ? » ne se pose pas en anamnèse : c'est le bilan psycho-cognitif. Exception : traitement antidépresseur (demander depuis quand, événement récent comme un décès).</p>
<p><b>Les escarres</b> : ne pas demander « y a-t-il des escarres ? » ; dire plutôt « au vu de l'hospitalisation, des escarres peuvent apparaître rapidement chez certaines personnes : y a-t-il déjà une petite rougeur, stade 1 ou plus ? ». Chez une patiente qui vient d'arriver et était dynamique, cette question serait même éliminatoire.</p>
<p><b>Le sommeil actuel</b> se demande au bilan de la fatigue, pas en anamnèse (cas OTR 12/12/2024). Le périmètre de marche, lui, se demande en anamnèse (« ça ne se met pas dans le bilan, il faut demander avant combien elle marchait »).</p>
<p><b>Rapport de stage corrigé (chute)</b> : BMI au début, habitation et aides techniques plus tôt, pas de paragraphe narratif « contexte » ; « interdit de parler du présent en gériatrie dans l'anamnèse, sinon c'est du bilan » ; une prothèse est un <b>antécédent</b>, pas l'histoire de la pathologie (écrire « revalidation à la marche »).</p>
<p><b>Ce qu'on ne fait pas</b> : éduquer pendant l'anamnèse ; « se prendre pour un médecin » ; suggérer la réponse ; poser une question dont on n'attend rien.</p>` }
    ],
    qcm: [
      q("an1", "blocs", "Combien de blocs compte l'anamnèse géria du CR du 12/11/2026 ?", ["10"], ["5", "7", "12"], "gb_cr1211"),
      q("an2", "blocs", "Le bloc 1 (informations personnelles) contient (plusieurs réponses) :", ["Âge, poids, taille, BMI", "Variation de poids", "Latéralité, sexe"], ["La médication", "Le nombre de chutes"], "gb_cr1211"),
      q("an3", "blocs", "Le bloc 2 (histoire de la pathologie) se résume en :", ["2-3 lignes : motif, événement déclencheur, chronologie récente"], ["Une page détaillée", "La liste des médicaments", "Les objectifs du patient"], "gb_cr1211"),
      q("an4", "blocs", "Le bloc 4 « autonomie » correspond à :", ["L'état antérieur comparé à l'état actuel"], ["Le score de Katz", "La conduite automobile", "Les loisirs"], "gb_cr1211"),
      q("an5", "blocs", "Le bloc 5 « paramédical » regroupe (plusieurs réponses) :", ["Marche", "Aide technique", "Chutes"], ["Sommeil", "Tabac"], "gb_cr1211"),
      q("an6", "blocs", "La téléassistance se demande dans le bloc :", ["Habitation"], ["Hygiène de vie", "Médical", "Loisirs"], "gb_cr1211"),
      q("an7", "blocs", "La conduite automobile et l'animal de compagnie sont rangés (CR 12/11) dans le bloc :", ["Hygiène de vie"], ["Identité", "Médical", "Objectifs"], "gb_cr1211"),
      q("an8", "blocs", "Patient de 70 ans sportif : demander s'il a un lit médicalisé est :", ["Inutile"], ["Indispensable", "La première question", "Obligatoire pour la sécurité"], "gb_cr1211"),
      q("an9", "blocs", "Patient de 70 ans actif, lombalgique, qui jardine beaucoup : on :", ["Creuse le jardinage pour chercher un lien avec le dos"], ["Ignore le jardinage", "Lui interdit le jardinage", "Demande un MMSE"], "gb_cr1211"),
      q("an10", "blocs", "Le dernier bloc de l'anamnèse est :", ["Les objectifs du patient"], ["Le BMI", "La médication", "Les chutes"], "gb_cr1211"),
      q("an11", "blocs", "« Si perte de poids importante », il faut :", ["Creuser l'hygiène de vie (alimentation)"], ["Arrêter l'anamnèse", "Demander un Tinetti", "Passer au bilan respiratoire"], "gb_cr1211"),
      q("an12", "med", "Pourquoi demander taille et poids en tout premier ?", ["Pour visualiser le patient et adapter la prise en charge"], ["Pour calculer la dose de médicaments", "C'est une obligation légale", "Pour remplir le Barthel"], "gb_1024"),
      q("an13", "med", "Comment noter les antécédents dans le rapport ?", ["« Date : antécédent », par ordre chronologique"], ["Par ordre alphabétique", "Sans date", "Uniquement les chirurgicaux"], "gb_cr0810"),
      q("an14", "med", "Pour un examen complémentaire, on note :", ["La date, l'examen et le résultat"], ["Seulement le nom de l'examen", "Le prix de l'examen", "Le nom du radiologue"], "gb_cr0810"),
      q("an15", "med", "Pour dater le début des symptômes, on aide le patient avec :", ["Des repères temporels (vacances, fêtes, saisons)"], ["Un calendrier imprimé", "Le dossier de la mutuelle", "Rien, il doit savoir"], "gb_cr2210"),
      q("an16", "med", "Les patients ont tendance à :", ["Sous-estimer depuis quand ils ont mal"], ["Surestimer depuis quand ils ont mal", "Toujours donner une date exacte", "Ne jamais se souvenir"], "gb_cr2210"),
      q("an17", "med", "La profession chez un patient de 90 ans :", ["N'est pas prioritaire (à poser en fin, si utile)"], ["Est la 1re question", "Est indispensable pour le Tinetti", "Doit être détaillée"], "gb_perso"),
      q("an18", "med", "Chez qui demander si le patient est encore en activité (plusieurs réponses) ?", ["Les indépendants", "Les agriculteurs"], ["Les patients de 95 ans en home", "Personne"], "gb_cr2210"),
      q("an19", "med", "Un patient fait des pauses à la marche. Causes à évoquer (plusieurs réponses) :", ["BPCO", "Artériosclérose (claudication vasculaire)", "Canal lombaire étroit (claudication neurogène)"], ["Presbytie", "Hypothyroïdie"], "gb_cr2409"),
      q("an20", "med", "La kiné antérieure est surtout pertinente :", ["Pour une pathologie récurrente suivie en cabinet (contenu, échec)"], ["En post-opératoire immédiat à l'hôpital", "Jamais en géria", "Seulement pour les sportifs"], "gb_cr2210"),
      q("an21", "med", "En cabinet, sans dossier médical, on peut consulter :", ["Le Réseau Santé Wallon via la carte d'identité électronique"], ["Le dossier de l'hôpital par téléphone", "Le carnet de vaccination", "Rien"], "gb_cr2210"),
      q("an22", "param", "L'état antérieur sert à :", ["Fixer des objectifs cohérents (ramener le patient à cet état)"], ["Poser un diagnostic médical", "Remplacer les bilans", "Calculer le BMI"], "gb_1114"),
      q("an23", "param", "« Avait-il des limitations dans les AVJ avant ? » a été refusé car :", ["Trop vague : il faut être plus précis"], ["Hors sujet en géria", "Trop intime", "C'est une question de bilan"], "gb_1114"),
      q("an24", "param", "Pour la marche, on demande (plusieurs réponses) :", ["La distance, avec des repères", "La fréquence", "Avant et après l'événement"], ["La pointure", "La marque des chaussures"], "gb_cr1211"),
      q("an25", "param", "Le patient dit qu'il s'essouffle en marchant. Conséquence :", ["Prévoir un bilan respiratoire (Sadoul)"], ["Aucune", "Supprimer le bilan fonctionnel", "Demander une spirométrie au patient"], "gb_pts"),
      q("an26", "param", "Le « pourquoi » de l'aide technique permet de savoir si le problème est (plusieurs réponses) :", ["L'équilibre", "L'appréhension", "La douleur", "L'endurance"], ["La couleur de l'aide", "Le prix"], "gb_cr2210"),
      q("an27", "param", "Pourquoi demander si l'aide technique était utilisée lors de la chute ?", ["Pour connaître l'usage réel de l'aide technique"], ["Pour accuser le patient", "Pour l'assurance", "Ce n'est pas utile"], "gb_cr2210"),
      q("an28", "param", "Ordre conseillé (08/10/2026) :", ["Marche ou chutes d'abord, puis l'aide technique"], ["Aide technique avant tout", "Chutes à la fin de l'anamnèse", "Aide technique au bilan uniquement"], "gb_cr0810"),
      q("an29", "param", "Quelle chute investiguer en premier ?", ["La dernière, puis remonter plus antérieurement"], ["La toute première", "La plus grave seulement", "Aucune, on regarde le dossier"], "gb_cr1211"),
      q("an30", "param", "Pourquoi demander le temps passé au sol ?", ["Risque de rhabdomyolyse, hypothermie, escarres, syndrome post-chute"], ["Pour savoir s'il regardait la télé", "Pour le constat d'attitude", "Pour coter le Tinetti"], "gb_cr1211"),
      q("an31", "param", "La chute date de plusieurs années :", ["Inutile de demander le temps au sol"], ["Il faut le demander à la minute près", "Il faut refaire une radio", "On demande un MMSE"], "gb_cr0810"),
      q("an32", "param", "La patiente ne se souvient plus de la date de sa chute. Tu :", ["La rattaches à un événement de l'année (Noël, vacances, saison)"], ["Passes à autre chose", "Notes « date inconnue »", "Demandes au jury"], "gb_cr0810"),
      q("an33", "param", "Questions de la trame du cours GÉRIATRIE sur la chute (plusieurs réponses) :", ["Chute avant LA chute ?", "Vertige ?", "Crainte de chuter ?", "Appréhension à la marche avant ?"], ["Couleur du sol ?", "Heure du repas ?"], "gb_gerdoc"),
      q("an34", "param", "Le patient ne chute plus depuis 3 mois alors qu'il chutait chaque mois. Tu :", ["Cherches ce qui a changé (traitement, aide, prudence)"], ["Conclus qu'il est guéri", "Ne le notes pas", "Supprimes le Tinetti"], "gb_cr2210"),
      q("an35", "param", "Nombre de chutes : la question précise attendue est :", ["Combien par mois et sur l'année, la dernière quand"], ["Est-ce que vous tombez parfois ?", "Tombez-vous souvent ?", "Avez-vous peur ?"], "gb_0313"),
      q("an36", "habit", "Patient vivant en home : on n'investigue pas :", ["Les escaliers et la localisation chambre / salle de bain"], ["Les chutes", "L'aide technique", "Les objectifs"], "gb_pts"),
      q("an37", "habit", "Pour l'étage, la vraie question utile est :", ["Monte-t-il encore à l'étage, et combien de fois ?"], ["De quelle couleur est l'escalier ?", "Combien coûte la maison ?", "Qui a construit la maison ?"], "gb_cr1211"),
      q("an38", "habit", "Les tapis se recherchent car :", ["Ils sont un facteur extrinsèque de chute"], ["Ils gênent la kiné", "Ils retiennent la poussière", "Ils sont interdits par l'INAMI"], "geriaTeams"),
      q("an39", "habit", "Un passage infirmier quotidien « pour la médication » peut faire suspecter :", ["Un trouble cognitif sous-jacent"], ["Une insuffisance cardiaque", "Une fracture", "Une bonne autonomie"], "gb_cr2210"),
      q("an40", "habit", "L'entourage « vient régulièrement ». Tu demandes :", ["À quelle fréquence exactement (tous les jours ? combien de fois par semaine ?)"], ["Rien de plus", "Leurs noms", "Leur profession"], "gb_0424"),
      q("an41", "habit", "Pourquoi demander si le conjoint est autonome ?", ["Il peut aider au domicile, ou au contraire dépendre du patient"], ["Pour remplir un formulaire", "Pour l'inviter à la séance", "Ce n'est pas utile"], "gb_bilg"),
      q("an42", "habit", "Un animal de compagnie est à la fois (plusieurs réponses) :", ["Un facteur de motivation", "Un facteur de risque de chute"], ["Une contre-indication à la kiné", "Un antécédent médical"], "gb_cr2210"),
      q("an43", "hyg", "Le sommeil se juge surtout sur :", ["Son caractère récupérateur (et la cause des réveils)"], ["Le nombre d'heures", "L'heure du coucher", "La marque du matelas"], "gb_pts"),
      q("an44", "hyg", "Sommeil de 4-5 h mais récupérateur selon le patient :", ["Pas de bilan de la fatigue"], ["Bilan de la fatigue obligatoire", "MMSE obligatoire", "Échelle de Borg"], "gb_pts"),
      q("an45", "hyg", "Les 5 points rapides de l'hygiène de vie (plusieurs réponses) :", ["Hydratation", "Alimentation", "Sommeil", "Tabac", "Alcool"], ["Groupe sanguin"], "gb_0313"),
      q("an46", "hyg", "L'hygiène de vie à l'examen doit être :", ["Brève et placée en fin d'anamnèse"], ["Détaillée et placée en premier", "Supprimée", "Placée dans les bilans"], "gb_cr1510"),
      q("an47", "hyg", "La conduite automobile renseigne sur :", ["L'autonomie"], ["La force du quadriceps", "La cognition seulement", "La dénutrition"], "geriaTeams"),
      q("an48", "hyg", "Pourquoi l'activité physique se demande même chez la personne âgée ?", ["Certains pratiquent un sport exigeant"], ["C'est une question piège", "Pour la mutuelle", "Ce n'est pas utile"], "gb_cr2210"),
      q("an49", "hyg", "Quand demander les objectifs du patient ?", ["À la fin de l'anamnèse"], ["En tout premier", "Après le Tinetti", "Jamais : c'est le kiné qui décide"], "gb_cr0810"),
      q("an50", "hyg", "Alcool : remarque des profs :", ["Les patients n'osent pas toujours dire qu'ils boivent"], ["Ne jamais en parler", "Seulement chez les hommes", "Toujours demander un éthylotest"], "gb_cr0810"),
      q("an51", "versions", "Selon l'oral Teams, le « bloc 1 médical » comprend (plusieurs réponses) :", ["Antécédents médicaux et chirurgicaux", "Examens complémentaires", "Médication"], ["Marche", "Habitation"], "geriaTeams"),
      q("an52", "versions", "Le « bloc 2 paramédical » de l'oral Teams comprend :", ["Marche, chutes, aides techniques"], ["Sommeil, tabac, alcool", "Entourage, loisirs", "BMI, taille, poids"], "geriaTeams"),
      q("an53", "versions", "Combien de points compte la méthodologie du 22/10/2026 ?", ["9"], ["10", "5", "3"], "gb_cr2210"),
      q("an54", "versions", "En cas de conflit d'ordre entre les trames, on retient :", ["Les 10 blocs du CR du 12/11/2026"], ["La trame la plus ancienne", "L'ordre alphabétique", "Aucun ordre"], "gb_cr1211"),
      q("an55", "pieges", "Le moral en anamnèse :", ["Ne se demande pas (bilan psycho-cognitif), sauf antidépresseur"], ["Est la 1re question", "Se demande toujours en détail", "Se demande à la famille uniquement"], "gb_0220"),
      q("an56", "pieges", "Formulation correcte pour les escarres chez un patient hospitalisé longtemps :", ["« Au vu de l'hospitalisation, y a-t-il déjà une petite rougeur, stade 1 ou plus ? »"], ["« Avez-vous des escarres ? »", "« Vous êtes-vous lavé ? »", "On ne pose jamais la question"], "gb_1114"),
      q("an57", "pieges", "Donnée souvent oubliée selon les notes 2024-25 (plusieurs réponses) :", ["Distance et fréquence de marche", "Localisation salle de bain / chambre / toilettes", "Temps passé au sol"], ["La couleur des yeux", "Le groupe sanguin"], "gb_perso"),
      q("an58", "pieges", "Dans le rapport de stage corrigé « chute », le prof demande (plusieurs réponses) :", ["Le BMI au début de l'anamnèse", "Les aides techniques plus tôt", "Pas de paragraphe narratif « contexte »"], ["Le sommeil en premier", "Les objectifs au milieu"], "gb_rchute"),
      q("an59", "pieges", "Une prothèse de hanche posée il y a 2 ans est :", ["Un antécédent, pas l'histoire de la pathologie"], ["Le motif de consultation", "Une contre-indication à la marche", "Un loisir"], "gb_rchute"),
      q("an60", "pieges", "Parler du présent dans l'anamnèse gériatrique :", ["Est déconseillé : ce qui est actuel relève du bilan"], ["Est obligatoire", "Est la règle", "Remplace le constat d'attitude"], "gb_rchute"),
      q("an61", "pieges", "Le périmètre de marche se demande :", ["En anamnèse (avant et maintenant)"], ["Uniquement au bilan fonctionnel", "Jamais", "Au bilan respiratoire"], "gb_l0404"),
      q("an62", "pieges", "Une anamnèse notée 10-11/20 manquait surtout :", ["La situation familiale et ce que la patiente fait seule (ménage, cuisine)"], ["Le groupe sanguin", "La taille des chaussures", "La date de naissance des enfants"], "gb_l0404"),
      q("an63", "pieges", "Le patient prend un antidépresseur depuis 3 mois. En anamnèse :", ["On peut demander depuis quand et s'il y a eu un événement (deuil)"], ["On n'en parle jamais", "On arrête l'anamnèse", "On demande le score de Hamilton au patient"], "gb_1011")
    ],
    patients: [
      { id: "gb_pglio", nom: "M. G., 82 ans · perte d'équilibre, glioblastome (cas du 24/09/2026)", origine: "cours", src: "gb_cr2409", desc: "1,80 m, 70 kg (perte de poids ?), glioblastome depuis 6 mois sous chimio et radiothérapie, 3 chutes en 6 mois, pas d'aide technique, PTG droite depuis 8 mois, canal lombaire étroit. Marche voûtée en regardant le sol, à petits pas.", attrs: { flexion: true, petitsPas: true, chute: true, fatigue: true, cicatrices: [{ zone: "genouD", recent: false, horiz: false, long: 12, note: "PTG droite (8 mois)" }], douleurs: [{ zone: "genouG", type: "mecanique", eva: 4 }, { zone: "lombaire", type: "neuropathique", eva: 3 }] } }
    ],
    cas: [
      { id: "gb_canam1", origine: "cours", src: ["gb_cr2409", "gb_cr0110"], patient: "gb_pglio", titre: "Perte d'équilibre chez un homme de 82 ans (glioblastome) : l'anamnèse et le raisonnement",
        fiche: "Homme de 82 ans, 1,80 m, 70 kg. Glioblastome diagnostiqué il y a 6 mois (chimio + radiothérapie). Motif : perte d'équilibre. Antécédents : PTG droite il y a 8 mois, canal lombaire étroit depuis quelques années. Vu au cabinet.",
        etapes: [
          { type: "anamnese", titre: "Anamnèse", consigne: "Choisis les questions, dans l'ordre des blocs.", items: [
            { q: "Avez-vous perdu du poids ces derniers mois ?", r: "BMI 21,6 ; la question se pose vu la chimiothérapie (« perte de poids ? » dans l'énoncé).", p: 1 },
            { q: "Avez-vous chuté ? Quand pour la dernière fois ? Avez-vous su vous relever seul ?", r: "3 chutes en 6 mois (aucune avant), il s'est relevé seul à chaque fois, il ne comprend pas pourquoi il tombe.", p: 1 },
            { q: "Utilisez-vous une aide pour marcher ?", r: "Aucune aide technique.", p: 1 },
            { q: "Combien marchiez-vous avant, et maintenant ?", r: "2 km tous les 2 jours avec sa femme avant les 6 derniers mois ; visites de musées.", p: 1 },
            { q: "Votre chambre et votre salle de bain sont-elles au même niveau ?", r: "Maison à étages avec rampes : chambre à l'étage, salle de bain au rez-de-chaussée.", p: 1 },
            { q: "Qui vous entoure, qui vous aide ?", r: "Sa femme (le dépose au cabinet), enfants et petits-enfants ; femme de ménage 3 fois par semaine.", p: 1 },
            { q: "Quels sont vos loisirs ?", r: "Maquettes, vélo, potager.", p: 2 },
            { q: "Quel métier faisiez-vous ?", r: "Ancien ingénieur : peu utile à 82 ans.", p: 3 },
            { q: "Pouvez-vous me raconter précisément votre glioblastome ?", r: "L'histoire de la pathologie est donnée : inutile de creuser, ce n'est pas notre compétence.", p: 3 },
            { q: "Quels sont vos objectifs ?", r: "Retrouver son équilibre et ne plus tomber.", p: 1 }
          ] },
          { type: "bilans", titre: "Bilans", consigne: "Choisis les bilans utiles, dans l'ordre.", ordre: ["Constat d'attitude", "Bilan psycho-cognitif", "Bilan de la douleur", "Bilan trophique", "Bilan sensitif", "Bilan articulaire", "Bilan musculaire", "Bilan fonctionnel"], items: [
            { b: "Constat d'attitude", r: "Marche voûtée, regarde le sol, petits pas ; plusieurs essais pour se lever ; s'aide d'une main pour s'asseoir.", ok: true },
            { b: "Bilan psycho-cognitif", r: "Orienté, discours cohérent d'après l'anamnèse (sinon MMSE) ; Hamilton ou COVI à envisager vu la pathologie et les 3 chutes.", ok: true, tests: ["mmse", "hamilton", "gb_covi"] },
            { b: "Bilan de la douleur", r: "Genou G (EVA), genou D (inflammation possible après la PTG), paresthésies des MI (canal lombaire étroit), douleur lombaire ; repos et activité.", ok: true },
            { b: "Bilan trophique", r: "Hématome si chute récente ; amyotrophie du quadriceps D (perte de poids, inactivité, radiothérapie) ; cicatrice du genou D.", ok: true },
            { b: "Bilan sensitif", r: "Justifié : on suppose une atteinte possible (glioblastome de taille et localisation inconnues, canal lombaire étroit) ; répondre au conditionnel.", ok: true, tests: ["picTouche", "sensPos"] },
            { b: "Bilan articulaire", r: "Extension de hanche en DL (attention : elle ferme le canal lombaire) ; triple flexion, ABD, cheville, genou en DD ; MS sans limitation.", ok: true },
            { b: "Bilan musculaire", r: "Moyen fessier avec force (marche, unipodal), triceps sural debout mains sur les épaules, IJ assis, releveurs.", ok: true, tests: ["tu"] },
            { b: "Bilan fonctionnel", r: "Transferts, équilibre assis et debout, Tinetti d'abord ; selon le score, TUG, 2MWT plutôt que 6MWT, 30 s assis-debout, Berg, escaliers, relevé du sol (demander s'il sait le faire).", ok: true, tests: ["gb_tinetti", "tug", "gb_2mwt", "berg"] },
            { b: "Bilan morphostatique", r: "Inutile en géria.", ok: false },
            { b: "6MWT d'emblée", r: "Le 2MWT est préféré vu les antécédents, et l'espace manque souvent au cabinet.", ok: false }
          ] },
          { type: "choix", titre: "Conclure sur la cause du trouble d'équilibre", consigne: "Le prof (M. Duquesnoy) aime qu'on conclue sur la cause. Coche les éléments retenus.", src: "gb_cr0110", items: [
            { t: "Troubles proprioceptifs", ok: true },
            { t: "Déconditionnement lié au traitement et à la prothèse", ok: true },
            { t: "Parésie et paresthésies dues au canal lombaire étroit : la pointe du pied accroche (releveurs faibles)", ok: true },
            { t: "Penser au syndrome post-chute après 3 chutes", ok: true },
            { t: "Une simple maladresse sans cause", ok: false, why: "On cherche toujours une cause au trouble d'équilibre." }
          ] },
          { type: "lecture", titre: "Correction des profs", html: "<p>Le prof insiste sur trois points : (1) chaque question de chute doit être justifiée ; (2) au sensitif, raisonner au conditionnel « pour montrer qu'on cherche toutes les possibilités » ; (3) le Tinetti guide la suite : « si en dessous de 19, attention +++, le patient va plus se concentrer sur le fait de ne pas tomber qu'aller vite » au TUG. Le TUG se fait après avoir vu la marche, car c'est un test de vitesse. Conclusion attendue : trouble d'équilibre multifactoriel (proprioception, déconditionnement, canal lombaire étroit avec faiblesse des releveurs) et vigilance pour un syndrome post-chute. Objectifs et traitement de ce cas ne sont pas dans les CR.</p>" }
        ] }
    ]
  };

  // =====================================================================
  // FICHE 3 : LES BILANS GÉRIATRIQUES, BILAN PAR BILAN
  // =====================================================================
  const bilans = {
    id: "gb_bilans", cell: "geria", titre: "Les bilans gériatriques, bilan par bilan (ce qu'on dit, ce qu'on fait, pourquoi)", court: "Bilans géria",
    statut: "Synthèse des CR 2026-27 (08/10 au 19/11), de « BILANS GÉRIA », « Points importants géria », des CR 2024-25 et des notes de Lise. Les normes chiffrées sont dans la fiche « Échelles et tests ».",
    resume: [
      "Ordre : constat d'attitude, psycho-cognitif (+ fatigue), douleur, cutané-trophique, respiratoire si justifié, sensitif si justifié, articulaire, musculaire, fonctionnel.",
      "Constat : comment il arrive ou est installé, aide technique à portée, faciès, lunettes, appareil auditif, chaussures, bas de contention, sonde ; O2 seulement si antécédent respiratoire.",
      "Psycho-cognitif obligatoire : « semble-t-il orienté ? » puis MMSE si doute ou s'il a été fait ; Hamilton (dépression) et COVI (anxiété) seulement si justifiés ; motivation ; après une chute, chercher la peur de tomber.",
      "Douleur : localisation précise, EVA au repos et à l'effort (quel effort), type, facteurs, nuit, évolution, médication (dernière prise) ; <b>palpation après l'interrogatoire</b>.",
      "Fatigue : seulement si sommeil non récupérateur ; échelle /10 avant et après effort, matin et soir, sieste.",
      "Trophique : peau fragile (anticoagulants), hématomes (chute), œdème (Godet), <b>signes de TVP à citer si le patient bouge peu</b>, rougeurs et escarres si immobilisé, signes de dénutrition.",
      "Sensitif : seulement si justifié (diabète, alcool, canal lombaire étroit, chutes inexpliquées, fracture récente) ; commencer en distal et par le côté sain.",
      "Articulaire : actif d'abord (plus fonctionnel), passif si limitation ; MS en fonctionnel (main-tête, main-bouche, main-dos) ; D et G ; course, amplitude, fin de course, douleur.",
      "Musculaire : par groupes hanche, genou, cheville, MS ; <b>verrouillage du genou</b> avant toute mise debout ; moyen fessier (unipodal), triceps brachial (transferts).",
      "Fonctionnel : transferts, équilibre assis, équilibre debout, marche, tests (Tinetti d'abord), escaliers, relevé du sol ; ne pas faire un test plus dur si le précédent échoue."
    ],
    pro: [
      { id: "constat", titre: "1. Constat d'attitude", src: ["gb_cr0810", "gb_cr1211", "geriaTeams", "gb_gerdoc", "gb_bilg", "gb_1011", "gb_1114", "gb_1219", "gb_perso", "gb_l0404", "gb_l1804"], html: `
<p>« On observe comment la personne arrive, si aide technique, comment elle marche, la posture, boiterie ou essoufflement, faciès, regarder si la personne doit se lever. » « En MSP il faudra préciser ce que l'on regarde en fonction du cas. »</p>
<ul>
<li><b>Qui ouvre la porte</b>, combien de temps il met (peu pertinent : peut venir d'autre chose), s'il s'appuie aux meubles, s'il traîne les pieds.</li>
<li><b>Aide technique</b> : laquelle, et est-elle <b>à portée de main</b> ? Parfois placée loin exprès pour un patient qui n'a pas conscience de son état ; à l'hôpital, tablette ou contention pour l'empêcher de se lever seul. La tribune est-elle prise par précaution ou par peur ?</li>
<li><b>Installation</b> : chambre ou local, lit ou fauteuil, position dans le fauteuil (affalé, coussin, jambes surélevées), ce qu'il y a autour (tapis, obstacles, petite marche devant le lit), sangle si on enlève les aides.</li>
<li><b>Faciès</b> : souriant, triste, douloureux, fatigué, essoufflé.</li>
<li><b>Appareillage</b> : lunettes, appareil auditif (nous comprend-il ?), bas de contention (si sédentarité ou trouble circulatoire), sonde urinaire, perfusion, attelle (n'est pas forcément une aide technique).</li>
<li><b>Tenue</b> : chaussures ouvertes ou fermées, pantoufles, robe longue, tenue d'hôpital ou civile.</li>
<li><b>O2</b> : « pas la peine de demander s'il y a de l'oxygène s'il n'y a aucun antécédent respiratoire ». En cas de chute et dégradation de l'état général sans antécédent particulier, demander comment il est installé est plus intéressant.</li>
</ul>
<p>Exemples de cas : glioblastome (marche voûtée, regarde le sol, petits pas, plusieurs essais pour se lever) ; épaule 68 ans (tient son coude, pas de ballant du bras, poignée de main molle) ; chute sur PTG (s'accroche aux meubles, pantoufles, traîne les pieds, essoufflée à l'ouverture).</p>` },
      { id: "psy", titre: "2. Bilan psycho-cognitif (obligatoire) et fatigue", src: ["gb_cr0810", "gb_cr2409", "gb_cr1211", "geriaTeams", "gb_cr2210", "gb_perso", "gb_0515", "gb_0424", "gb_pts", "gb_bilg", "gb_1212", "gb_1011", "gb_gerdoc", "gb_rchute"], html: `
<p><b>Pourquoi</b> : « important pour les bilans après, pour la compréhension des consignes et la cohérence du discours ; important surtout après 65 ans. » « Savoir s'il est capable de répondre aux questions !! »</p>
<p><b>Les 4 points</b> : <b>démence</b> (MMSE), <b>dépression</b> (Hamilton ; Cornell si dément ; GDS), <b>anxiété</b> (COVI), <b>motivation</b> (syndrome de glissement ?).</p>
<ol>
<li>Première question : <b>semble-t-il orienté</b> dans le temps et l'espace ? On le voit en parlant avec lui pendant l'anamnèse.</li>
<li>Demander si un <b>MMSE</b> a été réalisé (dossier, bilan de sortie) ; si doute, le faire passer et se référer à l'entourage (et au neuropsychologue). « Attention, parfois ça paraît cohérent et le MMSE est mauvais. »</li>
<li>Dépression : Hamilton seulement si justifié (veuvage, douleur chronique, pathologie lourde, chutes).</li>
<li>Anxiété : COVI ; « demander +++ s'il y a eu des chutes » (post-fall syndrome). Sans COVI : demander subjectivement comment il va.</li>
<li>Motivation (et contexte psychologique : une reprise de prothèse est difficile à vivre).</li>
</ol>
<p>« Éviter de se prendre pour un médecin » : en dialogue, pas une liste MMSE + Hamilton + HAD. Après une anesthésie ou une hospitalisation, « les personnes âgées se dégradent très vite ». Une démence peut aussi être déclenchée par une pathologie, l'alcool, le tabac ou l'anesthésie.</p>
<p><b>Fatigue</b> (le rapport corrigé la range dans le psycho-cognitif) : à faire seulement si l'anamnèse l'indique (fatigue au réveil, sommeil non récupérateur, siestes). Échelle numérique /10 <b>avant et après l'effort</b>, au réveil et le soir ; moment de la journée le plus fatigant ; sieste. Exemples : réadmission 8/10 avec longues siestes ; PTEI impossible de faire de la kiné entre 8 h et 10 h.</p>` },
      { id: "douleur", titre: "3. Bilan de la douleur", src: ["gb_cr0810", "gb_cr1510", "gb_cr0511", "gb_cr1211", "geriaTeams", "gb_cr2210", "gb_pts", "gb_bilg", "gb_0424", "gb_1219", "gb_1024", "gb_1212", "gb_l1804", "gb_0313"], html: `
<p><b>Contenu</b> (CR 08/10 et 15/10) : localisation précise, intensité (EVA au repos et à l'effort, en précisant le type d'effort : marche, escaliers, aller aux toilettes), type, facteurs aggravants et soulageants, évolution, rythme (nuit, matin), impact dans les AVJ, médication (si antalgique : lequel, quand, dernière prise). Mnémotechnique <b>LITHIASE</b> : Localisation, Intensité, Type, Horaire, Irradiation, Aggravant, Soulageant, Évolution.</p>
<ul>
<li>« Demander au bout de combien de temps ou de distance il a mal. »</li>
<li>Douleur nocturne : se rendort-il ? Oui : plutôt positionnelle ou compression ; non : plutôt inflammatoire. Le réveil vient-il de la douleur ou d'un besoin d'uriner ?</li>
<li>Guider la personne âgée : lui montrer l'endroit ou le mouvement (« avez-vous mal si vous faites ça ? »), elles peuvent oublier une douleur. Préciser ce qu'on entend par « au repos » (« actuellement assis devant moi »).</li>
<li>Si « non » : rebondir, il n'a peut-être pas mal grâce aux médicaments.</li>
<li><b>Palpation</b> : « très importante, c'est là qu'on localise précisément », toujours <b>après</b> l'interrogatoire pour ne pas biaiser.</li>
<li>Méthode « Points importants » : dire où on s'attend à de la douleur, demander, puis demander s'il a mal ailleurs.</li>
<li>Si l'anamnèse ne laisse pas attendre de douleur (dégradation de l'état général) : le dire (« je pourrais le faire mais le patient tel qu'il est décrit ne devrait pas avoir de douleur ») ; s'il y a un œdème, demander s'il gêne.</li>
<li><b>Patient dément</b> : la demande orale ne suffit pas : palper et regarder le faciès.</li>
<li>« Raide » : penser articulaire ; « instable » : penser proprioception.</li>
</ul>
<p>Échelle : EVA ou ENA, 0 = aucune douleur, 10 = la pire douleur imaginable.</p>` },
      { id: "trophi", titre: "4. Bilan cutané-trophique (TVP, œdème, escarres, dénutrition)", src: ["gb_cr0810", "gb_cr1510", "gb_cr1211", "geriaTeams", "gb_pts", "gb_bilg", "gb_gerdoc", "gb_1114", "gb_0313", "gb_1212", "gb_l1804"], html: `
${T([
  ["Peau", "Fragilité, sécheresse, peau fine (attention aux médicaments : anticoagulants, corticoïdes), pli cutané (déshydratation), cyanose, marbrures"],
  ["Hématomes", "Si chute récente ; une peau fine + anticoagulants donnent des hématomes ; beaucoup d'hématomes : penser aussi aux troubles sensitifs"],
  ["Cicatrice", "Aspect, adhérences, mobilité, douleur, chéloïde"],
  ["Signes inflammatoires", "Douleur, rougeur, chaleur, tuméfaction (DRCT)"],
  ["Œdème", "Signe du Godet ; veineux = mobilisable (Godet +) ; lymphatique = non mobilisable (Stemmer +) ; cardiaque : rester prudent (pas de bas de contention avant l'avis cardio)"],
  ["TVP", "Rougeur, chaleur, gonflement du mollet, perte ou douleur du ballant du mollet, signe de Homans ; score de Wells avant de s'alarmer ; à investiguer systématiquement si le patient bouge peu"],
  ["Escarres / rougeurs", "Si immobilisation, alitement, déconditionnement : points d'appui (sacrum, talons)"],
  ["Amyotrophie", "Visuelle, éventuellement périmétrie ; la fonte des espaces interosseux, des temporaux, de la crête tibiale, des masséters oriente vers une <b>dénutrition</b>"]
], ["Quoi regarder", "Détail"])}
<p>« Ne pas oublier les signes de TVP si le patient ne bouge pas beaucoup : les citer. » Homans « pas très pertinent si le patient marche quotidiennement » ; si la flexion dorsale est impossible (cheville plâtrée), préférer le ballant du mollet. « Attention, une déchirure musculaire peut causer une douleur à l'étirement des gastrocnémiens. » Piège : les signes de l'<b>algodystrophie</b> peuvent être confondus avec ceux d'une TVP (voir le pack prothèses).</p>
<p>« Objectiver l'amyotrophie est important en OTR ; en géria on veut de la force » : une différence de volume n'est pas une différence de force (œdème ?). Une périmétrie n'est utile que si on en connaît les normes ou pour suivre l'évolution.</p>` },
      { id: "sensresp", titre: "5. Bilans sensitif et respiratoire (au cas par cas)", src: ["gb_cr0110", "gb_cr0810", "gb_cr1510", "gb_perso", "gb_1114", "gb_1219", "gb_bilg", "gb_pts", "gb_0515", "gb_0424", "gb_gerdoc", "gb_1024"], html: `
<p><b>Sensitif</b> : à faire si troubles de l'équilibre, chutes répétées sans explication, fracture récente, <b>diabète</b> (polyneuropathie), <b>alcool</b> (polyneuropathie éthylique), canal lombaire étroit, corticoïdes. Pas systématiquement sur toute chute.</p>
<ul>
<li>Superficielle : pic-touche (éventuellement juste les pieds pour le risque de chute) ; profonde : sens des positions (test des 3 positions : montrer sur le membre sain, yeux fermés, placer le membre atteint ; hallux ; reproduire la position de l'autre pied) ; stéréognosie.</li>
<li>Toujours <b>commencer en distal</b> (si les extrémités sont touchées, il y a déjà une atteinte plus proximale) et par le <b>côté sain</b> ; se mettre à la hauteur du patient.</li>
<li>Si trouble de la sensibilité profonde : renforcement musculaire (atteinte du schéma corporel et de la vitesse de conduction neuromotrice, ex. ancienne PTG non rééduquée) et travail proprioceptif.</li>
<li>« De radiculaire jusqu'à tronculaire : paresthésies et parésie (superficiel) ; si SNC ou médullaire : atteintes profondes. »</li>
</ul>
<p><b>Respiratoire</b> : si essoufflement, antécédent respiratoire, BPCO, sortie de soins intensifs, déconditionnement complet ; sinon non pertinent. On peut le couper en deux : <b>au repos</b> au début des bilans (dyspnée, FR, SpO2, toux, expectoration, tirage) et <b>à l'effort</b> dans le fonctionnel (Sadoul, Borg, mMRC). « On ne fait pas le Sadoul maintenant car on ne connaît pas encore ses capacités de marche. » Auscultation toujours comparative D/G.</p>` },
      { id: "artic", titre: "6. Bilan articulaire", src: ["gb_cr1510", "gb_cr1211", "geriaTeams", "gb_cr2409", "gb_cr0511", "gb_perso", "gb_bilg", "gb_pts", "gb_0515", "gb_1024", "gb_1114", "gb_rchute", "gb_l0404"], html: `
<ul>
<li><b>Actif d'abord</b> (« plus limitant et plus fonctionnel que le passif »), puis <b>passif si restriction</b> en actif (« se demander pourquoi ça bloque et si c'était déjà le cas avant »). On peut aller directement en passif si une restriction est attendue (douleur aiguë). « Analytique en actif : si rien, il n'y aura rien en passif. »</li>
<li><b>Côté sain d'abord</b> pour avoir des références ; comparer D et G : « on ne se réfère pas aux normes mais au patient ».</li>
<li>Se mettre face au patient et lui montrer le mouvement ; si test debout avec trouble de l'équilibre, le rassurer et le sécuriser.</li>
<li>Dire : D et G, course, amplitude, fin de course (<b>fin de course molle = capsulo-ligamentaire</b>), douleur. Ne pas dire « crépitement ».</li>
<li><b>MS en fonctionnel</b> (même avec un diagnostic au MI) : main-tête, main-bouche, main-dos, main-oreille, main-épaule opposée, main-pied, élévation antérieure et latérale. « L'amplitude physiologique ne vaut pas le coup d'aller voir en analytique. »</li>
<li><b>MI</b> : triple flexion, triple extension, pointe de pied, ABD, ADD, extension de hanche, flexion de genou, FD, FP (inversion-éversion si utile). Fonctionnel si pas de pathologie ortho ; analytique au goniomètre sur l'articulation touchée (trauma, chirurgie, lombalgie).</li>
<li>Positions : en géria toujours sur table ou chaise ; DD à 30° plutôt que DD strict ; coussin sous les genoux (insuffisance passive, FD de cheville) ; pas les rotations de hanche debout (compensation du bassin) ; extension de hanche en DL (main sur l'iliaque, hanche opposée fléchie), ou debout tronc posé sur la table ; le DV est souvent mal supporté.</li>
<li>Le rapport corrigé : « en géria, pas nécessaire de faire en DD » ; « amplitude physiologique, c'est trop vague » : dire actif ou passif, MS ou MI, et les degrés quand on mesure.</li>
</ul>` },
      { id: "musc", titre: "7. Bilan musculaire", src: ["gb_cr2409", "gb_cr1510", "gb_cr0511", "gb_cr1211", "gb_perso", "gb_bilg", "gb_pts", "gb_0327", "gb_0515", "gb_1114", "gb_1024", "gb_0424", "gb_1219"], html: `
<p><b>Organisation</b> : par groupes musculaires dans l'ordre <b>hanche, genou, cheville, puis MS</b> ; en assis pieds au sol avec dossier (trouble de l'équilibre) ou sur table ; main en contre-appui contre les compensations ; « pas le mettre dans 36 positions ». Le TU se fait <b>dans les amplitudes du patient</b> (pas anatomiques) : on veut estimer la force des muscles de la station debout et de la marche.</p>
${T([
  ["Verrouillage du genou (quadriceps)", "À tester AVANT de mettre debout. Vérifier que c'est le quadriceps et pas les extenseurs de hanche : demander de décoller le talon. Certains patients verrouillent passivement."],
  ["Moyen fessier", "Mettre de la force : il sert à la marche et à l'unipodal. À 3/5 ou 3+/5 : ne pas tester l'unipodal et expliquer pourquoi."],
  ["Grand fessier", "Stabilité du bassin ; pont hors du lit (trop mou) ; en assis, mains sous la cuisse, pousser vers le bas ; pas en DV chez un patient à BMI élevé."],
  ["Psoas, IJ", "Triple flexion contre résistance (psoas + IJ) ; IJ assis bord de table, résistance à la cheville."],
  ["Triceps sural", "Muscle très puissant : sur table on ne cote qu'un 4 ; pour un 5 il faut une mise en charge (debout, mains du kiné sur les épaules). En DD on dit qu'on « active »."],
  ["Releveurs, fibulaires", "Sur table avec résistance ; faiblesse : pied qui accroche, steppage, chutes."],
  ["MS : triceps brachial, biceps, préhension", "Essentiels pour les transferts (pousser sur les accoudoirs) et l'utilisation de la tribune ; handgrip au dynamomètre (Jamar)."]
], ["Groupe", "Ce qui compte en géria"])}
<p>« Pour le TU, ce qui est intéressant c'est de savoir si c'est 2, 3 ou 4 et plus. » « Bilan musculaire fonctionnel si pathologie globale (dégradation de l'état général) ; analytique si pathologie localisée (PTG : analytique pour le genou, fonctionnel pour le reste). » Hypo-extensibilités : peu testées chez la personne âgée ; pas en couché ventral ; pas si l'articulaire est déjà limité. Senior fitness test et tests d'endurance : dans le <b>fonctionnel</b>, pas dans le musculaire. Si EVA 8/10 au mouvement, justifier que le musculaire sera faussé.</p>
${W("Erreur probable : « le TU réalisé sur table permet d'obtenir max 4/5, pour être à 5/5 il faut mettre en charge » (BILANS GÉRIA, CR 27/03/2025). Selon la cotation de Daniels, 5 = amplitude complète contre résistance maximale, sans exigence de mise en charge. La règle vaut surtout pour le triceps sural, trop puissant pour être vaincu à la main : retiens-la pour lui.")}` },
      { id: "fonct", titre: "8. Bilan fonctionnel : transferts, équilibre, marche, tests, escaliers, relevé", src: ["gb_cr0110", "gb_cr1510", "gb_cr1211", "gb_cr0511", "gb_0515", "gb_bilg", "gb_pts", "gb_perso", "gb_1114", "gb_0327", "gb_0313", "gb_1024", "gb_rchute", "gb_gerdoc", "gb_l2504"], html: `
<p><b>Ordre</b> : transferts, équilibre assis, équilibre debout, marche, tests (Tinetti, TUG, 2MWT/6MWT), escaliers, relevé du sol. « Avoir une logique, un cheminement des capacités physiques par rapport aux infos récoltées. » « Connaître tout ce que l'on fait dans un bilan fonctionnel puis enlever ce qui n'est pas utile. »</p>
<p><b>Transferts</b> (décubitus latéral, dorsal, assis, debout, retournements) : sécuritaire ? autonome ou aide du kiné ? appui des bras ? nombre de tentatives ? compensations (flexion excessive du tronc, report sur le côté sain) ? rétropulsion ? écartement des pieds ? Debout-assis : contrôle la descente ou se laisse tomber ? « Demander ce que je dois savoir du transfert : sécuritaire, aide. »</p>
<p><b>Équilibre assis</b> : décoller le dos du dossier, maintien de l'axe, décoller un pied, poussées (en assurant), yeux fermés (« si déjà du mal yeux ouverts, on ne fait pas yeux fermés »), mouvements de tête (hypotension : la tête peut tourner). <b>Équilibre debout</b> : base de sustentation spontanée puis réduite, yeux fermés, mouvements de tête, poussées, unipodal (seulement si moyen fessier suffisant).</p>
<p><b>Marche</b> : qualité (boiterie, base, déroulé du pas, longueur, hauteur, symétrie, ligne médiane, dissociation des ceintures, demi-tours, fauchage, steppage) puis quantité ; utilisation de l'aide technique (réglée ? à portée ? séquence correcte ?) ; toujours accompagner le patient.</p>
<p><b>Tests</b> : <b>Tinetti d'abord</b> (« on regarde le score et en fonction on juge des autres tests qu'on pourrait faire sans créer de situation à risque ») ; le TUG après avoir vu la marche (test de vitesse) ; Tinetti avant 6MWT ; TUG et 6MWT inutiles si Tinetti mauvais ; 2MWT plutôt que 6MWT (espace, patient fragile) ; lever de chaise, senior fitness test. Tinetti « pas devant les profs, mais on peut l'expliquer » : dire quels thèmes il analyse.</p>
<p><b>Escaliers</b> : selon le domicile ; avec un step ou 2 marches s'il n'y en a pas. <b>Relevé du sol</b> : demander s'il sait le faire, sinon l'expliquer et le montrer ; « ça procure de l'anxiété de retourner au sol : il faut justifier pourquoi on le ferait » (voir fiche Chute).</p>
<p>Barthel : « pas forcément, car il la ramène à son échec et c'est plus l'ergo qui le fait ».</p>
${W("Le rapport de stage corrigé place l'équilibre assis AVANT les transferts et dit « 6MWT pas utile en géria », alors que les CR 2026-27 mettent les transferts en premier et citent le 6MWT parmi les tests. Retiens l'ordre des CR 2026-27 et préfère le 2MWT chez un patient fragile.")}` }
    ],
    qcm: [
      q("bi1", "constat", "Au constat d'attitude, à propos de l'aide technique on vérifie surtout :", ["Si elle est à portée de main (et pourquoi pas)"], ["Sa marque", "Son prix", "Sa couleur"], "gb_cr1211"),
      q("bi2", "constat", "À l'hôpital, une tribune placée loin du patient peut être :", ["Volontaire, pour un patient qui n'a pas conscience de son état"], ["Une erreur à signaler à la direction", "Le signe d'une démence certaine", "Sans intérêt"], "gb_cr1211"),
      q("bi3", "constat", "Demander s'il y a de l'oxygène chez un patient sans antécédent respiratoire :", ["N'a pas d'intérêt"], ["Est obligatoire", "Est la 1re chose à faire", "Remplace le bilan respi"], "gb_cr1211"),
      q("bi4", "constat", "Éléments du constat d'attitude (plusieurs réponses) :", ["Faciès", "Lunettes, appareil auditif", "Chaussures, bas de contention", "Position dans le fauteuil"], ["Score MMSE", "Force du quadriceps"], "gb_gerdoc"),
      q("bi5", "constat", "Les bas de contention se cherchent surtout si :", ["Sédentarité ou trouble circulatoire"], ["Le patient est sportif", "Le patient est dément", "Toujours, sans raison"], "gb_bilg"),
      q("bi6", "constat", "Une attelle, au constat :", ["N'est pas forcément considérée comme une aide technique"], ["Est toujours une aide technique", "Doit être retirée", "Remplace la canne"], "gb_1011"),
      q("bi7", "psy", "Première question du bilan psycho-cognitif :", ["Le patient semble-t-il orienté dans le temps et l'espace ?"], ["Quel est votre score de Hamilton ?", "Êtes-vous déprimé ?", "Savez-vous compter à rebours ?"], "gb_pts"),
      q("bi8", "psy", "Les 4 points du psycho-cognitif géria (plusieurs réponses) :", ["Démence", "Dépression", "Anxiété", "Motivation"], ["Force", "Douleur"], "gb_perso"),
      q("bi9", "psy", "Échelle d'anxiété citée dans la trame géria :", ["COVI"], ["Hamilton", "MMSE", "Katz"], "gb_gerdoc"),
      q("bi10", "psy", "Quand demander « +++ » s'il y a eu des chutes au psycho-cognitif ?", ["Pour l'anxiété (peur de tomber, post-fall syndrome)"], ["Pour la démence", "Pour la douleur", "Jamais"], "gb_pts"),
      q("bi11", "psy", "Sans échelle de COVI disponible, on :", ["Demande subjectivement comment il va"], ["Fait un MMSE", "N'évalue pas l'anxiété", "Utilise le Barthel"], "gb_pts"),
      q("bi12", "psy", "Pourquoi le psycho-cognitif est-il fait tôt ?", ["Compréhension des consignes et cohérence du discours pour les bilans suivants"], ["Pour finir plus vite", "Parce que le patient est fatigué après", "Ce n'est pas tôt, c'est à la fin"], "gb_cr0810"),
      q("bi13", "psy", "Énumérer MMSE + Hamilton + HAD + Cornell d'emblée :", ["Est à éviter : on raisonne en dialogue et on justifie chaque échelle"], ["Est la meilleure stratégie", "Rapporte le maximum de points", "Est demandé par la grille"], "gb_0515"),
      q("bi14", "psy", "Après une anesthésie ou une hospitalisation, la personne âgée :", ["Peut se dégrader très vite sur le plan cognitif"], ["Est toujours mieux orientée", "Ne change pas", "Doit passer un Tinetti en premier"], "gb_1212"),
      q("bi15", "psy", "Le bilan de la fatigue se fait :", ["Si l'anamnèse l'indique (sommeil non récupérateur, fatigue au réveil)"], ["Toujours en premier", "Jamais en géria", "Uniquement chez les BPCO"], "gb_0424"),
      q("bi16", "psy", "Échelle de fatigue : on la demande (plusieurs réponses) :", ["Avant et après l'effort", "Au réveil et le soir"], ["Uniquement la nuit", "Une seule fois par semaine"], "gb_pts"),
      q("bi17", "douleur", "La palpation de la zone douloureuse se fait :", ["Après l'interrogatoire, pour ne pas biaiser les réponses"], ["Avant toute question", "Jamais en géria", "Seulement en DV"], "gb_cr1211"),
      q("bi18", "douleur", "EVA à l'effort : il faut préciser :", ["Quel effort (marche, escaliers, aller aux toilettes)"], ["La vitesse du vent", "Le moment du repas", "Rien de plus"], "gb_cr0810"),
      q("bi19", "douleur", "Douleur nocturne et le patient se rendort facilement : plutôt :", ["Positionnelle ou de compression"], ["Inflammatoire", "Neuropathique centrale", "Cancéreuse"], "gb_cr2210"),
      q("bi20", "douleur", "Le patient dit ne pas avoir mal. Tu penses à :", ["Vérifier s'il a pris un antalgique et quand"], ["Ne plus jamais en parler", "Supprimer le bilan articulaire", "Le noter « simulateur »"], "gb_1212"),
      q("bi21", "douleur", "Patient dément : pour évaluer la douleur, on :", ["Palpe et observe le faciès (la demande orale ne suffit pas)"], ["Lui fait remplir une EVA seul", "N'évalue pas la douleur", "Demande un MMSE"], "gb_l1804"),
      q("bi22", "douleur", "Que signifie LITHIASE ?", ["Localisation, Intensité, Type, Horaire, Irradiation, Aggravant, Soulageant, Évolution"], ["Lever, Inspirer, Tenir, Hausser, Inspirer…", "Liste des tests de l'équilibre", "Une échelle de dépression"], "gb_aegpp"),
      q("bi23", "douleur", "Dégradation de l'état général sans douleur attendue. Au bilan douleur, tu :", ["Le dis (pas de douleur attendue) et vérifies rapidement"], ["Fais un bilan de 10 minutes", "Sautes le bilan sans rien dire", "Fais un DN4"], "gb_0424"),
      q("bi24", "douleur", "Le patient dit se sentir « instable » : tu penses d'abord à :", ["La proprioception"], ["L'articulaire", "La cognition", "La respiration"], "gb_1212"),
      q("bi25", "trophi", "Signes de TVP (plusieurs réponses) :", ["Rougeur et chaleur du mollet", "Gonflement", "Perte ou douleur du ballant du mollet", "Signe de Homans"], ["Pâleur et froideur du pied", "Crépitements du genou"], "gb_bilg"),
      q("bi26", "trophi", "Le signe de Homans est peu pertinent si :", ["Le patient marche quotidiennement"], ["Le patient est alité depuis 10 jours", "Le patient vient d'être opéré", "Le mollet est rouge"], "gb_bilg"),
      q("bi27", "trophi", "Cheville plâtrée : pour la TVP, on préfère :", ["Le ballant du mollet (FD impossible)"], ["Le signe de Homans", "Le Godet du pied", "Rien"], "gb_1212"),
      q("bi28", "trophi", "Un œdème lymphatique est :", ["Non mobilisable (Stemmer positif)"], ["Mobilisable, Godet positif", "Toujours d'origine cardiaque", "Toujours chaud et rouge"], "gb_cr1510"),
      q("bi29", "trophi", "Un œdème veineux est :", ["Mobilisable (Godet positif)"], ["Non mobilisable", "Rouge et douloureux", "Toujours bilatéral et dur"], "gb_cr1510"),
      q("bi30", "trophi", "Zones dont la fonte oriente vers une dénutrition (plusieurs réponses) :", ["Temporaux", "Crête tibiale", "Espaces interosseux des mains", "Masséters"], ["Quadriceps seul après PTG", "Cuir chevelu"], "gb_cr1211"),
      q("bi31", "trophi", "Peau fine + anticoagulants : on s'attend à :", ["Des hématomes"], ["Une cyanose", "Une escarre au front", "Un œdème lymphatique"], "gb_1114"),
      q("bi32", "trophi", "Une différence de volume de cuisse signifie :", ["Pas forcément une différence de force (œdème ?)"], ["Toujours un déficit de force", "Une TVP certaine", "Une fracture"], "gb_1219"),
      q("bi33", "trophi", "Piège du jury cité au trophique :", ["Les signes d'algodystrophie se confondent avec ceux d'une TVP"], ["Un hématome se confond avec une escarre", "Un Godet se confond avec un Stemmer", "Il n'y a pas de piège"], "gb_cr1211"),
      q("bi34", "sensresp", "Indications du bilan sensitif en géria (plusieurs réponses) :", ["Diabète", "Alcoolisme", "Chutes répétées inexpliquées", "Canal lombaire étroit"], ["Toute chute, systématiquement", "Hypertension isolée"], "gb_cr0110"),
      q("bi35", "sensresp", "Le bilan sensitif commence :", ["En distal et par le côté sain"], ["En proximal et par le côté atteint", "Par le tronc", "Par le visage"], "gb_bilg"),
      q("bi36", "sensresp", "Test des 3 positions (sensibilité profonde) :", ["On montre 3 positions avec le membre sain, puis yeux fermés on place le membre atteint et le patient reconnaît la position"], ["On pique 3 points de la plante du pied", "On demande 3 pas en tandem", "On compte 3 réveils nocturnes"], "gb_1219"),
      q("bi37", "sensresp", "Trouble de la sensibilité profonde : on propose aussi :", ["Du renforcement musculaire (schéma corporel, vitesse de conduction) et de la proprioception"], ["Le repos strict", "Un bilan respiratoire", "Le sevrage de l'aide technique"], "gb_bilg"),
      q("bi38", "sensresp", "Indications du bilan respiratoire en géria (plusieurs réponses) :", ["Essoufflement", "BPCO ou antécédent respiratoire", "Sortie de soins intensifs", "Déconditionnement complet"], ["Entorse de cheville isolée", "Patient de 70 ans sportif sans plainte"], "gb_0515"),
      q("bi39", "sensresp", "Pourquoi reporter le Sadoul au bilan fonctionnel ?", ["On ne connaît pas encore ses capacités de marche"], ["Il est interdit au repos", "Il faut d'abord le MMSE", "Il dure 30 minutes"], "gb_1114"),
      q("bi40", "artic", "En géria, on teste en premier les amplitudes :", ["En actif (plus fonctionnel et plus limitant)"], ["En passif", "Au goniomètre en DV", "Sous anesthésie"], "gb_cr1211"),
      q("bi41", "artic", "Le passif se fait :", ["Si l'actif est limité, pour comprendre pourquoi"], ["Toujours avant l'actif", "Jamais", "Uniquement aux MS"], "gb_cr1510"),
      q("bi42", "artic", "Une fin de course molle évoque :", ["Une limitation capsulo-ligamentaire"], ["Un blocage osseux", "Une fracture", "Un muscle sain"], "gb_pts"),
      q("bi43", "artic", "Gestes fonctionnels du MS testés en géria (plusieurs réponses) :", ["Main-tête", "Main-bouche", "Main-dos"], ["Main-genou opposé en DV", "Planche abdominale"], "gb_bilg"),
      q("bi44", "artic", "Pourquoi commencer par le côté sain ?", ["Pour avoir une référence et habituer le patient au mouvement"], ["Pour fatiguer le côté sain", "Pour gagner des points", "Parce que la norme l'impose"], "gb_cr1510"),
      q("bi45", "artic", "Rotations de hanche debout :", ["À éviter : compensation du bassin"], ["Position idéale", "Obligatoires en géria", "Plus précises qu'en DD"], "gb_cr1510"),
      q("bi46", "artic", "Extension de hanche chez un patient avec canal lombaire étroit :", ["Prudence : elle rétrécit le canal ; tester en DL en évitant la bascule du bassin"], ["À faire en DV avec hyperlordose", "Interdite à vie", "À faire debout sans appui"], "gb_cr2409"),
      q("bi47", "artic", "Comparer les amplitudes :", ["Au côté opposé du patient plutôt qu'aux normes"], ["Aux normes du jeune adulte uniquement", "À celles du kiné", "Ce n'est pas utile"], "gb_1024"),
      q("bi48", "musc", "Avant de mettre un patient debout, on teste :", ["Le verrouillage du genou (quadriceps)"], ["Le biceps", "La force de préhension", "L'extensibilité des IJ"], "gb_1114"),
      q("bi49", "musc", "Verrouillage du genou : pour s'assurer que c'est le quadriceps qui travaille :", ["Demander de décoller le talon (pas seulement écraser avec les extenseurs de hanche)"], ["Demander de fléchir la hanche", "Mettre le patient en DV", "Faire tousser le patient"], "gb_pts"),
      q("bi50", "musc", "Moyen fessier coté 3+/5 :", ["On ne teste pas l'unipodal et on explique pourquoi"], ["On teste l'unipodal yeux fermés", "On le renforce en DV", "On fait un 6MWT"], "gb_0327"),
      q("bi51", "musc", "Pourquoi tester le triceps brachial en géria ?", ["Il sert aux transferts (pousser sur les accoudoirs) et à la tribune"], ["Pour le tennis", "Il est toujours atteint", "Il remplace le quadriceps"], "gb_cr1211"),
      q("bi52", "musc", "Le triceps sural testé sur table :", ["Ne peut être coté qu'à 4 : pour 5 il faut une mise en charge"], ["Se cote toujours 5", "Ne se teste jamais", "Se teste en DV uniquement"], "gb_0327"),
      q("bi53", "musc", "Ordre des groupes musculaires à tester :", ["Hanche, genou, cheville, puis MS"], ["MS, cheville, genou, hanche", "Au hasard", "Seulement le genou"], "gb_pts"),
      q("bi54", "musc", "Le TU en géria se fait :", ["Dans les amplitudes du patient, souvent en assis"], ["Toujours dans l'amplitude anatomique complète", "Debout sur un pied", "En DV strict"], "gb_1114"),
      q("bi55", "musc", "Tests d'hypo-extensibilité chez la personne âgée :", ["Peu réalisés (et pas en couché ventral)"], ["Systématiques", "Obligatoires avant le Tinetti", "Faits en premier"], "gb_pts"),
      q("bi56", "musc", "Bilan musculaire fonctionnel ou analytique ?", ["Fonctionnel si pathologie globale (DEG), analytique si pathologie localisée"], ["Toujours analytique", "Toujours fonctionnel", "Jamais de bilan musculaire en géria"], "gb_0313"),
      q("bi57", "musc", "Le senior fitness test se range :", ["Dans le bilan fonctionnel"], ["Dans le bilan musculaire", "Dans le psycho-cognitif", "Dans le trophique"], "gb_1024", "« Il ne nous donne aucune valeur sur la fonction musculaire » analytique."),
      q("bi58", "musc", "Pont fessier pour tester le grand fessier :", ["Hors du lit (trop mou), sur table"], ["Dans le lit pour le confort", "En DV", "Debout"], "gb_pts"),
      q("bi59", "fonct", "Ordre du bilan fonctionnel selon les CR 2026-27 :", ["Transferts, équilibre assis, équilibre debout, marche, tests, escaliers"], ["Escaliers, marche, transferts", "Tests chronométrés d'abord", "Marche puis transferts"], "gb_0515"),
      q("bi60", "fonct", "Au transfert assis-debout on observe (plusieurs réponses) :", ["Sécurité, aide nécessaire", "Appui des bras, nombre de tentatives", "Compensations (flexion du tronc, report sur le côté sain)"], ["La couleur des chaussettes", "Le MMSE"], "gb_cr1211"),
      q("bi61", "fonct", "Au debout-assis, la question clé est :", ["Contrôle-t-il la descente ou se laisse-t-il tomber ?"], ["Combien de temps reste-t-il debout ?", "Sait-il courir ?", "A-t-il mal à l'épaule ?"], "gb_cr1211"),
      q("bi62", "fonct", "Le patient a déjà du mal yeux ouverts en équilibre assis. Yeux fermés :", ["On ne le fait pas"], ["On le fait quand même", "On le fait debout", "On le fait en unipodal"], "gb_1024"),
      q("bi63", "fonct", "Quel test fait-on en premier pour décider des autres ?", ["Le Tinetti"], ["Le 6MWT", "Le TUG", "Le relevé du sol"], "gb_cr0110"),
      q("bi64", "fonct", "Pourquoi voir la marche avant le TUG ?", ["Le TUG est un test de vitesse : risque chez un patient instable"], ["Le TUG mesure la cognition", "Le TUG se fait couché", "Pour gagner du temps"], "gb_cr0110"),
      q("bi65", "fonct", "Si le Tinetti est mauvais, TUG et 6MWT sont :", ["Inutiles (et risqués)"], ["Obligatoires", "À faire deux fois", "À faire yeux fermés"], "gb_cr1510"),
      q("bi66", "fonct", "Pas d'escalier disponible pour le bilan :", ["Utiliser un step ou 2 marches"], ["Ne jamais évaluer les escaliers", "Faire monter sur la table", "Demander au patient de monter chez lui"], "gb_1114"),
      q("bi67", "fonct", "Le Barthel en réadmission selon le prof :", ["Pas forcément : il ramène la patiente à son échec, l'ergo le fait plutôt"], ["Obligatoire en premier", "Remplace le Tinetti", "Interdit"], "gb_1114"),
      q("bi68", "fonct", "Pourquoi justifier le relevé du sol ?", ["Retourner au sol est anxiogène : il faut que les bilans précédents l'autorisent"], ["Il est interdit en Belgique", "Il dure 30 minutes", "Il remplace le Tinetti"], "gb_perso"),
      q("bi69", "fonct", "Le Tinetti devant le jury :", ["On ne le fait pas en entier mais on l'explique (thèmes analysés)"], ["Se fait toujours en entier", "Ne se cite jamais", "Se fait couché"], "gb_perso"),
      q("bi70", "fonct", "À la marche, défauts à rechercher (plusieurs réponses) :", ["Boiterie", "Fauchage, steppage", "Croisement de la ligne médiane", "Longueur et hauteur du pas"], ["Fréquence respiratoire seule", "Couleur des ongles"], "gb_cr1510")
    ],
    patients: [
      { id: "gb_preadm", nom: "Mme R., 80 ans · réadmission après échec du retour à domicile (CR 14 et 21/11/2024)", origine: "cours", src: "gb_1114", desc: "Veuve depuis environ 8 mois, vit seule ; hospitalisée en cardio il y a 20 jours, rentrée chez elle, revenue car trop fatiguée. Maigre, œdèmes des MI d'origine cardiaque, dyspnée ; au fauteuil, tribune (ou canne selon la version), bon faciès.", attrs: { aide: "deamb", fatigue: true, dyspnee: true, oedeme: ["chevilleD", "chevilleG", "molletD", "molletG"] } }
    ],
    cas: [
      { id: "gb_cbil1", origine: "cours", src: ["gb_1114"], patient: "gb_preadm", titre: "Réadmission pour revalidation après échec du retour à domicile (80 ans)",
        fiche: "Patiente de 80 ans hospitalisée, vit seule, veuve depuis 8 mois. Hospitalisation récente (20 jours) en cardiologie, retour à domicile trop difficile (fatigue), réadmise pour améliorer ses capacités. ATCD : anémie ferriprive, trouble de la coagulation, œdèmes des MI, PTG droite il y a 15 ans, dyspnée.",
        etapes: [
          { type: "anamnese", titre: "Anamnèse", consigne: "Choisis les questions utiles.", items: [
            { q: "Avez-vous perdu ou pris du poids cette année ?", r: "Maigre, pas d'évolution de poids sur l'année.", p: 1 },
            { q: "Comment marchiez-vous avant votre première hospitalisation ?", r: "Elle faisait des tours dans le quartier, canne à l'extérieur.", p: 1 },
            { q: "Êtes-vous déjà tombée ?", r: "Jamais.", p: 1 },
            { q: "Votre logement : chambre et salle de bain ?", r: "Rez-de-chaussée aménagé.", p: 1 },
            { q: "Qui vous aide à la maison ?", r: "Aide-ménagère, et sa fille 3 fois par semaine pour les courses ; toilette et repas seule.", p: 1 },
            { q: "Combien buvez-vous par jour ?", r: "Environ 500 mL ; mange équilibré en petite quantité ; ni alcool ni tabac.", p: 2 },
            { q: "Avez-vous des problèmes de cœur ? Expliquez-moi votre dyspnée.", r: "Origine cardiaque connue : « pas de piège », inutile de creuser.", p: 3 },
            { q: "Aviez-vous des limitations dans les AVJ avant ?", r: "Question refusée par le prof : trop vague, être précis (toilette, repas, courses).", p: 3 },
            { q: "Quels sont vos loisirs ?", r: "TV, crochet, tricot.", p: 2 },
            { q: "Avez-vous déjà eu de la kiné ?", r: "Éventuellement pendant le séjour en cardio (sait-elle ce qu'est la kiné ?).", p: 2 },
            { q: "Quel est votre objectif ?", r: "Rentrer chez elle.", p: 1 }
          ] },
          { type: "bilans", titre: "Bilans", consigne: "Choisis les bilans, dans l'ordre. Attention aux bilans inutiles.", ordre: ["Constat d'attitude", "Psycho-cognitif", "Fatigue", "Douleur", "Respiratoire au repos", "Cutané-trophique", "Articulaire fonctionnel", "Musculaire", "Fonctionnel"], items: [
            { b: "Constat d'attitude", r: "Pas d'appareillage, au fauteuil, bon faciès ; aide technique à côté (canne le 14/11, tribune le 21/11) ; chaussures, tenue d'hôpital ou civile.", ok: true },
            { b: "Psycho-cognitif", r: "MMSE 26 (dossier) « désorientée » ; Hamilton : dépressive (veuvage) ; motivée pour rentrer mais très déçue d'être revenue.", ok: true, tests: ["mmse", "hamilton"] },
            { b: "Fatigue", r: "EVA 8/10, longues siestes ; moment le plus fatigant de la journée, qualité du sommeil.", ok: true },
            { b: "Douleur", r: "« Pas censée avoir de douleur mais par principe on pose la question » : œdèmes gênants, pas de douleur.", ok: true },
            { b: "Respiratoire au repos", r: "Dyspnée, FR, SpO2 ; le Sadoul se fera au fonctionnel.", ok: true, tests: ["gb_sadoul"] },
            { b: "Cutané-trophique", r: "Peau sèche et fine ; hématomes possibles (peau fine + coagulation) ; œdème cardiaque : mesure non pertinente ; formulation correcte pour les escarres.", ok: true },
            { b: "Articulaire fonctionnel", r: "Pas de trouble aigu : pas de goniomètre ; triple flexion/extension, main-tête, main-bouche, main-ventre, main-dos, main-pied.", ok: true },
            { b: "Musculaire", r: "Verrouillage du genou OK ; TU en assis 4/5 en général ; MF (pousser en latéral), GF (pousser dans le fauteuil), triceps (accoudoirs).", ok: true, tests: ["tu"] },
            { b: "Fonctionnel", r: "Tinetti 15 ; unipodal ; distance de marche (quelques mètres en chambre) ; 2MWT plutôt que 6MWT ; escalier avec un step ; flexion de coude ; Sadoul.", ok: true, tests: ["gb_tinetti", "gb_2mwt", "gb_unipodal"] },
            { b: "Bilan sensitif", r: "Non pertinent : l'anamnèse n'oriente pas vers un trouble sensitif.", ok: false },
            { b: "TUG en plus du Tinetti", r: "Ses items sont déjà évalués au Tinetti : trop de tests, à enlever.", ok: false },
            { b: "Barthel", r: "Pas forcément : la ramène à son échec, plutôt fait par l'ergo.", ok: false }
          ] },
          { type: "choix", titre: "Objectifs", consigne: "Coche les objectifs retenus par le prof.", src: "gb_1114", items: [
            { t: "Informer la patiente (hydratation, entretien motivationnel)", ok: true },
            { t: "Sécuriser les transferts (éducation, exercices de transfert, rassurer)", ok: true },
            { t: "Améliorer l'équilibre pour tendre vers un sevrage de l'aide technique", ok: true },
            { t: "Améliorer et entretenir la force dans les amplitudes de la patiente (renforcement global actif)", ok: true },
            { t: "Corriger les défauts de marche vus au Tinetti", ok: true },
            { t: "Améliorer la distance de marche et l'endurance (cycloergomètre, marche en rythme, en musique, parcours)", ok: true },
            { t: "Référer à un suivi psychologique comme objectif kiné", ok: false, why: "On y pense, mais ce n'est pas dans nos objectifs." },
            { t: "Mesurer et drainer l'œdème", ok: false, why: "Œdème d'origine cardiaque : non pertinent pour le kiné ici." }
          ] },
          { type: "lecture", titre: "Correction des profs", html: "<p>But de l'anamnèse : « savoir comment était la patiente avant sa 1re hospitalisation et essayer de la ramener à cet état ». « Notre but n'est pas de diagnostiquer mais de récolter des infos pour orienter le traitement. » « Obligatoire de penser à la cognition ! » Au trophique, la question des escarres doit être bien formulée. Au fonctionnel, ne pas empiler les tests (TUG redondant avec le Tinetti). « Attention à ne pas donner des exercices que nous ne saurions pas expliquer. »</p>" }
        ] }
    ]
  };
  // =====================================================================
  // FICHE 4 : ÉCHELLES ET TESTS GÉRIATRIQUES (NORMES ET SEUILS)
  // =====================================================================
  const echelles = {
    id: "gb_echelles", cell: "geria", titre: "Échelles et tests en gériatrie : déroulement, normes et seuils", court: "Échelles géria",
    statut: "Construit à partir du cours « Norme / échelle / seuil », des formulaires (Tinetti, Berg, TUG/unipodal, MMSE GRECO, GDS, Hamilton, Cornell, Katz, Lawton, Barthel, QD2A) et des synthèses « Tests gériatrie ». Les supports donnent parfois des seuils différents : ils sont signalés. SPPB, MNA, Norton, Braden, Borg, mMRC et EWGSOP2 ne sont pas détaillés dans tes cours : ce sont des compléments hors cours.",
    resume: [
      "Une <b>échelle</b> mesure, un <b>seuil</b> (cut-off) sépare normal et pathologique, une <b>norme</b> donne la valeur attendue pour l'âge et le sexe.",
      "<b>Tinetti /28</b> (équilibre /16 + marche /12) : « LE test en gériatrie ». &lt; 26 = problème ; &lt; 19 = risque de chute × 5 ; 28 = normal.",
      "<b>TUG</b> : &lt; 10 s normal ; 10 à 20 s fragile ; &gt; 20 s = bilan approfondi. Normes 60-90 ans : 7 s (femme), 5 s (homme).",
      "<b>Berg /56</b> (14 items cotés 0 à 4) : 41-56 marche indépendante, 21-40 marche avec aide, 0-20 fauteuil ; seuil le plus cité 45.",
      "<b>Unipodal</b> ≥ 5 s ; <b>Romberg</b> tenu 30 s ; <b>vitesse de marche</b> &lt; 0,8 m/s = risque (0,7 m/s risque élevé) ; <b>handgrip</b> &lt; 15 kg = risque.",
      "<b>Lever de chaise 30 s</b> : 13 (femme), 14 (homme) ; <b>arm curl 30 s</b> : 13 (femme), 16 (homme) ; <b>6MWT</b> : 482 m (femme), 550 m (homme) ; &lt; 300 m réduit.",
      "<b>MMSE /30</b> : 27-30 normal ; 24-26 doute ou atteinte légère ; 18-23 modérée ; &lt; 18 sévère (les bornes se chevauchent selon les supports).",
      "<b>GDS 15</b> : 0-5 normal, 5-10 dépression légère, 11-15 sévère. <b>Cornell</b> (19 items /38) si MMSE &lt; 15, seuil 10. <b>Hamilton</b> 17 items : &gt; 15 significatif.",
      "<b>Katz</b> (AVJ de base, catégories O, A, B, C, Cd en Belgique), <b>Lawton</b> (8 AVJ instrumentales, 0 à 8, peu utile à l'hôpital), <b>Barthel /100</b> (100 = autonome).",
      "Ne pas empiler les tests : chaque test doit répondre à une question de ton anamnèse (exemple : TUG redondant avec le Tinetti).",
      "Hors cours : SPPB /12 (&lt; 10 risque), MNA (dépistage /14 : 12-14 normal, 8-11 risque, 0-7 dénutrition), Norton (≤ 14 risque) et Braden (≤ 18 risque) pour les escarres."
    ],
    pro: [
      { id: "princ", titre: "1. Norme, échelle, seuil : choisir un test", src: ["gb_ech", "gb_bilg", "gb_1114"], html: `
<p>Le cours « Norme / échelle / seuil » distingue trois notions. Une <b>norme</b> est la valeur attendue dans une population de référence (par âge et par sexe). Une <b>échelle</b> est l'outil qui cote une capacité (souvent un score total). Un <b>seuil</b> ou <i>cut-off</i> est la valeur à partir de laquelle on considère le résultat comme pathologique ou à risque.</p>
<ul>
<li>Un test doit être <b>reproductible</b> : même position, mêmes consignes, même aide technique, mêmes chaussures, à noter dans le bilan.</li>
<li>On choisit les tests en fonction de l'anamnèse : la plainte, le motif d'hospitalisation, le projet de sortie.</li>
<li>Ne pas empiler les tests qui mesurent la même chose : au cas de réadmission, le prof a enlevé le TUG car ses items sont déjà au Tinetti.</li>
<li>Tu dois connaître les normes et les seuils : le jury demande « et qu'est-ce que ça veut dire ? ».</li>
<li>Un test qui met le patient en échec (Barthel chez une patiente déçue d'être réhospitalisée) se justifie mal : souvent fait par l'ergothérapeute.</li>
</ul>
${T([
  ["Équilibre", "Tinetti, Berg, unipodal, Romberg, poussées sternales"],
  ["Mobilité et marche", "TUG / Get up and go, vitesse de marche, 2MWT, 6MWT, distance de marche"],
  ["Force fonctionnelle", "Lever de chaise 30 s, 5 levers, arm curl, handgrip, TU fonctionnel"],
  ["Cognition", "MMSE"],
  ["Thymie", "GDS, Cornell, Hamilton, QD2A, COVI (anxiété)"],
  ["Autonomie", "Katz, Lawton, Barthel"],
  ["Autres", "MNA (nutrition), Norton/Braden (escarres), Borg/Sadoul/mMRC (dyspnée), Schellong (hypotension orthostatique)"]
], ["Domaine", "Tests"])}` },
      { id: "equil", titre: "2. Équilibre : Tinetti, Berg, unipodal, Romberg", src: ["gb_tinf", "gb_testsgn", "gb_testsg", "gb_bergf", "gb_tugf"], html: `
<p><b>Tinetti (POMA)</b> : « C'est LE test en gériatrie », demandé par l'INAMI. Équilibre /16 sur chaise dure sans accoudoirs, puis marche /12 dans un couloir, d'abord à rythme ordinaire puis plus rapide mais sûr, avec l'aide technique habituelle.</p>
<ul>
<li>Équilibre (9 items) : équilibre assis, se lever, tentatives, équilibre debout les 5 premières secondes, équilibre debout, poussée sternale (3 fois pieds joints), yeux fermés, rotation de 360°, s'asseoir.</li>
<li>Marche (7 items) : mise en route, longueur et hauteur du pas (pied droit puis gauche), symétrie, continuité, trajectoire, tronc, écartement des pieds (talons).</li>
</ul>
${T([
  ["28", "Normal"],
  ["24-27", "Risque de chute peu élevé"],
  ["19-24", "Risque élevé"],
  ["&lt; 19", "Risque de chute multiplié par 5"]
], ["Score Tinetti /28", "Interprétation (TESTS GÉRIA+NEURO)"])}
<p>Le formulaire dit plus simplement : &lt; 26 = « généralement un problème » ; plus le score est bas, plus le problème est important ; &lt; 19 = risque × 5.</p>
<p><b>Berg Balance Scale</b> : 14 items cotés de 0 à 4 (assis-debout, debout sans appui, assis sans appui, debout-assis, transferts, yeux fermés, pieds joints, bras tendus vers l'avant, ramasser un objet, se retourner, tour de 360°, pied sur un marchepied, tandem, unipodal), score /56.</p>
${T([
  ["41-56", "Marche indépendante"],
  ["21-40", "Marche avec aide technique"],
  ["0-20", "Fauteuil roulant"],
  ["&lt; 45", "Seuil le plus cité de risque de chute"],
  ["≤ 51 avec antécédent de chute, ≤ 42 sans chute", "Risque de chute ≥ 50 %"],
  ["≤ 40", "Risque proche de 100 %"]
], ["Score Berg /56", "Interprétation"])}
<p><b>Test unipodal</b> : le patient tient sur un pied ; norme ≥ 5 s. Moins de 5 s signe un risque de chute (Vellas, repris par la fiche TUG/unipodal). <b>Romberg</b> : pieds joints, yeux fermés, tenu 30 s.</p>
${HC("le test unipodal de Vellas (1997) prédit les chutes traumatiques quand il est &lt; 5 s. Le Berg demande environ 15 à 20 minutes : en 20 minutes de bilans à l'examen, le Tinetti est plus réaliste.")}` },
      { id: "mob", titre: "3. Mobilité, marche, force fonctionnelle", src: ["gb_tugf", "gb_testsgn", "gb_testsg", "gb_bilg"], html: `
<p><b>Timed Up and Go (TUG)</b> : assis sur une chaise avec accoudoirs, se lever, marcher 3 m, faire demi-tour, revenir et se rasseoir, à vitesse habituelle avec l'aide technique habituelle, chronométré.</p>
${T([
  ["&lt; 10 s", "Normal"],
  ["10-20 s", "Personne fragile, risque de chute"],
  ["&gt; 20 s", "Bilan approfondi nécessaire (dépendance pour la mobilité)"],
  ["Normes 60-90 ans", "Femme ≈ 7 s, homme ≈ 5 s"]
], ["TUG", "Interprétation (fiche TUG / tests géria)"])}
<p>Le <b>Get up and go</b> (non chronométré) est coté de 1 (normal) à 5 (très anormal) selon l'observation du lever, de la marche, du demi-tour et de l'assise.</p>
${T([
  ["Vitesse de marche", "&lt; 0,8 m/s = risque ; 0,7 m/s = risque élevé (test de 14 m en neuro)"],
  ["2 minutes de marche (2MWT)", "Préféré au 6MWT chez le patient fatigable ; repère cours : 110-130 m pour ce type de patient"],
  ["6 minutes de marche (6MWT)", "Femme 482 m, homme 550 m ; &lt; 300 m = capacité réduite ; à faire après le Tinetti"],
  ["Lever de chaise 30 s (Senior Fitness Test)", "Femme 13, homme 14 (ou 12,8 / 14,3 selon le tableau)"],
  ["Arm curl 30 s (haltère 3 kg)", "Femme 13, homme 16"],
  ["Handgrip (dynamomètre)", "&lt; 15 kg = risque"]
], ["Test", "Normes et seuils des supports"])}
${HC("SPPB (Guralnik 1994) : équilibre pieds joints, semi-tandem, tandem + vitesse sur 4 m + 5 levers de chaise, chaque partie /4, total /12 ; &lt; 10 = risque de chute et de dépendance ; ≤ 8 retenu par l'EWGSOP2 pour une sarcopénie sévère. EWGSOP2 : 5 levers &gt; 15 s = force basse.")}` },
      { id: "cogn", titre: "4. Cognition : le MMSE", src: ["gb_mmsef", "gb_testsgn", "gb_testsg", "geria"], html: `
<p>Le <b>MMSE</b> (version consensuelle du GRECO) est un dépistage des troubles cognitifs sur 30 points. Il ne pose pas de diagnostic de démence.</p>
${T([
  ["Orientation", "10 (5 temps, 5 lieu)"],
  ["Apprentissage", "3 mots"],
  ["Attention et calcul", "5 (100 - 7 en série, ou épeler MONDE à l'envers)"],
  ["Rappel", "3 mots"],
  ["Langage", "8 (nommer, répéter, ordre en 3 temps, lire, écrire une phrase)"],
  ["Praxies constructives", "1 (copier les pentagones)"]
], ["Domaine", "Points"])}
${T([
  ["27-30", "Normal"],
  ["24-26", "Doute ou atteinte légère"],
  ["18-23", "Atteinte modérée (démence modérée)"],
  ["&lt; 18", "Atteinte sévère"],
  ["&lt; 24", "Seuil de démence le plus cité"]
], ["MMSE /30", "Interprétation"])}
<p>Le score dépend du niveau d'études, de la vue, de l'audition et de la langue : à interpréter avec prudence. En géria, le bilan psycho-cognitif est obligatoire : au minimum orientation et compréhension des consignes, et MMSE du dossier s'il existe.</p>
${W("Les supports donnent des tranches qui se chevauchent (24-26 et &lt; 24, 18-23 et &lt; 18) : retiens les seuils 24 et 18.")}` },
      { id: "thym", titre: "5. Thymie et anxiété : GDS, Cornell, Hamilton, QD2A, COVI", src: ["gb_gdsf", "gb_cornf", "gb_hamf", "gb_q2d", "gb_testsgn"], html: `
${T([
  ["GDS 15 (Yesavage)", "15 questions oui/non, auto-évaluation", "0-5 normal ; 5-10 dépression légère ; 11-15 sévère", "Existe en 30 items et en mini-GDS 4 items"],
  ["Cornell", "19 items cotés 0-1-2 (/38), hétéro-évaluation avec l'entourage", "≥ 10 = dépression probable", "Pour le patient dément (MMSE &lt; 15)"],
  ["Hamilton (HDRS 17)", "17 items, hétéro-évaluation par entretien", "&gt; 15 = dépression significative", "Échelle de dépression, pas d'anxiété"],
  ["QD2A (Pichot)", "13 items vrai/faux, auto-questionnaire", "≥ 7 = dépression", "Questionnaire de dépression, pas de douleur"],
  ["COVI", "3 items (discours, comportement, plaintes somatiques) cotés 1 à 5", "3 à 15 ; plus haut = plus anxieux", "Échelle d'anxiété"]
], ["Échelle", "Format", "Seuil", "Remarque"])}
${W("Les tranches de Cornell et de Hamilton diffèrent selon les supports (Hamilton : &lt; 7, 8-13, 14-18, 19-22, &gt; 23 dans une synthèse d'étudiant). Retiens : Hamilton &gt; 15 significatif, Cornell ≥ 10.")}` },
      { id: "auto", titre: "6. Autonomie : Katz, Lawton, Barthel", src: ["gb_katzf", "gb_lawf", "gb_barf", "gb_testsgn"], html: `
<p><b>Katz</b> : AVJ de base (se laver, s'habiller, transfert et déplacements, aller à la toilette, continence, manger). Le formulaire belge (demande d'intervention INAMI en institution) cote chaque item de 1 (indépendant) à 4 (dépendant) et classe le patient en catégorie O, A, B, C ou Cd (C + désorientation). Il conditionne le forfait de soins.</p>
<p><b>Lawton (IADL)</b> : 8 AVJ instrumentales (téléphone, courses, repas, ménage, lessive, transports, médicaments, argent), score 0 à 8 ; 8 = autonome. Peu applicable chez le patient hospitalisé, qui ne fait ni courses ni ménage.</p>
<p><b>Barthel /100</b> : alimentation, bain, toilette personnelle, habillage, selles, vessie, toilettes, transferts lit-fauteuil, déplacements, escaliers.</p>
${T([
  ["100", "Autonome"],
  ["91-99", "Dépendance légère"],
  ["61-90", "Dépendance modérée"],
  ["21-60", "Dépendance sévère"],
  ["0-20", "Dépendance totale"]
], ["Barthel /100", "Interprétation"])}` },
      { id: "autres", titre: "7. Autres échelles utiles : nutrition, escarres, dyspnée, tension", src: ["gb_hors", "gb_gerdoc", "gb_bilg"], html: `
<p>Les cours citent ces outils sans les détailler : les valeurs ci-dessous sont des compléments hors cours.</p>
${HC("MNA : dépistage en 6 items /14 (12-14 normal, 8-11 à risque, 0-7 dénutrition) puis évaluation complète /30 (≥ 24 normal, 17-23,5 risque, &lt; 17 dénutrition).")}
${HC("Norton (5 items cotés 1 à 4 : état général, mental, activité, mobilité, incontinence ; 5 à 20) : ≤ 14 = risque d'escarre. Braden (6 items : perception sensorielle, humidité, activité, mobilité, nutrition, friction ; 6 à 23) : ≤ 18 = risque. Plus le score est bas, plus le risque est grand.")}
${HC("Borg : effort perçu (6-20) ou dyspnée CR10 (0-10). mMRC 0 à 4 : stade 2 = marche plus lentement que les gens de son âge ou doit s'arrêter à son propre rythme à plat. Sadoul : 6 stades (0 à 5) de dyspnée selon l'effort, cité dans le cours respiratoire.")}
<p><b>Test de Schellong</b> (hypotension orthostatique) : TA et FC couché après repos, puis debout à 1, 3 et 5 minutes. Positif si chute de la TA systolique ≥ 20 mmHg ou diastolique ≥ 10 mmHg. Très utile avant le premier lever après alitement.</p>` }
    ],
    qcm: [
      q("ec1", "princ", "Une valeur à partir de laquelle un résultat est considéré comme pathologique s'appelle :", ["Un seuil (cut-off)"], ["Une norme", "Une échelle", "Une moyenne"], "gb_ech"),
      q("ec2", "princ", "La norme d'un test, c'est :", ["La valeur attendue dans une population de référence (âge, sexe)"], ["Le score maximal", "Le seuil de pathologie", "Le résultat du patient au premier bilan"], "gb_ech"),
      q("ec3", "princ", "Pour rendre un test reproductible, tu notes (plusieurs réponses) :", ["L'aide technique utilisée", "La position et les consignes", "Le chaussage"], ["La couleur de la tenue", "Le nom du stagiaire précédent"], "gb_bilg"),
      q("ec4", "princ", "Pourquoi le prof a-t-il retiré le TUG au cas de réadmission ?", ["Ses items sont déjà évalués au Tinetti"], ["Il est contre-indiqué après 80 ans", "Il n'a pas de norme", "Il faut un tapis roulant"], "gb_1114", "Ne pas empiler les tests redondants."),
      q("ec5", "princ", "Le Barthel n'a pas été retenu chez la patiente réhospitalisée parce que :", ["Il la ramène à son échec et il est plutôt fait par l'ergo"], ["Il est réservé à la neurologie", "Il n'existe pas en français", "Il dure plus d'une heure"], "gb_1114"),
      q("ec6", "princ", "Quel domaine utilise le MMSE ?", ["Cognition"], ["Équilibre", "Thymie", "Autonomie instrumentale"], "gb_ech"),
      q("ec7", "princ", "Quelles échelles évaluent l'autonomie ? (plusieurs réponses)", ["Katz", "Lawton", "Barthel"], ["Cornell", "Tinetti"], "gb_ech"),
      q("ec8", "equil", "Le Tinetti est noté sur :", ["28 (équilibre 16 + marche 12)"], ["56", "30", "100"], "gb_tinf"),
      q("ec9", "equil", "La partie équilibre du Tinetti est notée sur :", ["16"], ["12", "14", "28"], "gb_tinf"),
      q("ec10", "equil", "La partie marche du Tinetti est notée sur :", ["12"], ["16", "10", "14"], "gb_tinf"),
      q("ec11", "equil", "Au Tinetti, un score inférieur à 19 signifie :", ["Un risque de chute multiplié par 5"], ["Un équilibre normal", "Un risque multiplié par 2", "Une indication de fauteuil roulant"], "gb_tinf"),
      q("ec12", "equil", "Selon le formulaire, un Tinetti inférieur à 26 signifie :", ["Qu'il y a généralement un problème"], ["Que tout est normal", "Un risque × 5", "Une démence"], "gb_tinf"),
      q("ec13", "equil", "Un Tinetti de 25/28 est classé, selon TESTS GÉRIA+NEURO :", ["Risque de chute peu élevé (24-27)"], ["Normal", "Risque × 5", "Risque très élevé"], "gb_testsgn", "Attention, le formulaire dit aussi &lt; 26 = problème."),
      q("ec14", "equil", "Pour la partie équilibre du Tinetti, le patient est assis sur :", ["Une chaise dure sans accoudoirs"], ["Un fauteuil roulant", "La table de kiné", "Un ballon"], "gb_tinf"),
      q("ec15", "equil", "Items de la partie équilibre du Tinetti (plusieurs réponses) :", ["Poussée sur le sternum pieds joints", "Rotation de 360°", "Yeux fermés pieds joints"], ["Monter 3 marches", "Lever de chaise 30 s"], "gb_tinf"),
      q("ec16", "equil", "Items de la partie marche du Tinetti (plusieurs réponses) :", ["Mise en route", "Symétrie des pas", "Écartement des talons"], ["Rotation de 360°", "Poussée sternale"], "gb_tinf"),
      q("ec17", "equil", "Au Tinetti, la marche se fait :", ["D'abord à rythme ordinaire puis plus vite mais en sécurité, avec l'aide habituelle"], ["Sans aide technique obligatoirement", "Le plus vite possible sur 6 minutes", "Sur un tapis roulant"], "gb_tinf"),
      q("ec18", "equil", "Le Berg comporte :", ["14 items cotés de 0 à 4"], ["16 items cotés 0-1", "10 items cotés de 0 à 10", "7 items cotés 0 à 4"], "gb_bergf"),
      q("ec19", "equil", "Un score de Berg de 30/56 oriente vers :", ["Une marche avec aide technique (21-40)"], ["Une marche indépendante", "Un fauteuil roulant", "Un équilibre normal"], "gb_bergf"),
      q("ec20", "equil", "Un Berg entre 0 et 20 oriente vers :", ["Le fauteuil roulant"], ["La marche avec canne", "La marche indépendante", "La course"], "gb_bergf"),
      q("ec21", "equil", "Seuil de risque de chute le plus cité pour le Berg :", ["45/56"], ["28/56", "19/56", "52/56"], "gb_bergf"),
      q("ec22", "equil", "Au Berg, un risque de chute ≥ 50 % correspond à (plusieurs réponses) :", ["≤ 51 avec antécédent de chute", "≤ 42 sans antécédent de chute"], ["≥ 54 sans chute", "56 avec chute"], "gb_bergf"),
      q("ec23", "equil", "Norme du test unipodal chez la personne âgée :", ["≥ 5 secondes"], ["≥ 30 secondes", "≥ 1 minute", "≥ 1 seconde"], "gb_tugf"),
      q("ec24", "equil", "Durée de l'épreuve de Romberg :", ["30 secondes"], ["5 secondes", "2 minutes", "10 secondes"], "gb_testsgn"),
      q("ec25", "equil", "Pourquoi le Tinetti est souvent préféré au Berg à l'examen ?", ["Il est plus rapide et évalue équilibre et marche"], ["Le Berg est interdit en géria", "Le Berg ne mesure pas l'équilibre", "Le Tinetti est noté sur 100"], "gb_hors", "Le Berg prend 15 à 20 minutes (complément hors cours)."),
      q("ec26", "mob", "Déroulement du TUG :", ["Se lever d'une chaise à accoudoirs, marcher 3 m, demi-tour, revenir et se rasseoir"], ["Marcher 10 m le plus vite possible", "Se lever 5 fois", "Marcher 6 minutes"], "gb_tugf"),
      q("ec27", "mob", "TUG normal selon la fiche :", ["&lt; 10 s"], ["&lt; 30 s", "&lt; 20 s", "&lt; 3 s"], "gb_tugf"),
      q("ec28", "mob", "Un TUG de 15 s correspond à :", ["Une personne fragile (10-20 s)"], ["Un résultat normal", "Une dépendance complète", "Un test non valide"], "gb_tugf"),
      q("ec29", "mob", "Un TUG &gt; 20 s impose :", ["Un bilan approfondi"], ["Rien de particulier", "Le passage au 6MWT", "L'arrêt de la kiné"], "gb_tugf"),
      q("ec30", "mob", "Normes du TUG entre 60 et 90 ans :", ["Environ 7 s chez la femme et 5 s chez l'homme"], ["15 s et 12 s", "3 s pour tous", "20 s chez la femme"], "gb_testsg"),
      q("ec31", "mob", "Le Get up and go (non chronométré) est coté :", ["De 1 (normal) à 5 (très anormal)"], ["De 0 à 28", "En secondes", "De 0 à 100"], "gb_testsg", "Une synthèse écrit « 1-15 » : erreur, voir les remarques."),
      q("ec32", "mob", "Vitesse de marche considérée comme à risque :", ["&lt; 0,8 m/s"], ["&lt; 1,5 m/s", "&lt; 0,2 m/s", "&gt; 1 m/s"], "gb_testsgn"),
      q("ec33", "mob", "Pourquoi choisir le 2MWT plutôt que le 6MWT chez une patiente âgée fatiguée ?", ["Il est moins épuisant et reste informatif"], ["Il est plus précis pour le VO2max", "Le 6MWT n'a pas de norme", "Il se fait couché"], "gb_1114"),
      q("ec34", "mob", "Normes du 6MWT données dans tes supports (plusieurs réponses) :", ["Femme 482 m", "Homme 550 m"], ["Femme 250 m", "Homme 1000 m"], "gb_testsgn"),
      q("ec35", "mob", "Un 6MWT &lt; 300 m signifie :", ["Une capacité à l'effort réduite"], ["Une performance normale", "Un excellent niveau", "Un test invalide"], "gb_testsgn"),
      q("ec36", "mob", "Norme du lever de chaise en 30 s chez la femme âgée :", ["Environ 13"], ["Environ 5", "Environ 30", "Environ 25"], "gb_testsg"),
      q("ec37", "mob", "L'arm curl test du Senior Fitness Test se fait avec :", ["Un haltère de 3 kg pendant 30 s (norme femme 13, homme 16)"], ["Un poids de 10 kg pendant 1 minute", "Un élastique rouge", "Sans charge pendant 2 minutes"], "gb_testsg"),
      q("ec38", "mob", "Handgrip considéré comme à risque dans tes supports :", ["&lt; 15 kg"], ["&lt; 40 kg", "&lt; 2 kg", "&gt; 30 kg"], "gb_testsgn"),
      q("ec39", "mob", "Le SPPB (hors cours) comprend (plusieurs réponses) :", ["Équilibre pieds joints, semi-tandem et tandem", "Vitesse de marche sur 4 m", "5 levers de chaise"], ["Un MMSE", "Un 6MWT"], "gb_hors"),
      q("ec40", "mob", "SPPB (hors cours) : un score &lt; 10/12 signifie :", ["Un risque de chute et de dépendance"], ["Une performance normale", "Une démence", "Une dénutrition"], "gb_hors"),
      q("ec41", "cogn", "Le MMSE est noté sur :", ["30"], ["28", "15", "100"], "gb_mmsef"),
      q("ec42", "cogn", "Au MMSE, l'orientation vaut :", ["10 points"], ["5 points", "3 points", "8 points"], "gb_mmsef"),
      q("ec43", "cogn", "L'épreuve d'attention du MMSE consiste à :", ["Compter 100 - 7 en série ou épeler MONDE à l'envers"], ["Répéter 3 mots", "Dessiner une horloge", "Nommer des animaux en 1 minute"], "gb_mmsef"),
      q("ec44", "cogn", "Un MMSE de 21/30 correspond à :", ["Une atteinte modérée (18-23)"], ["Un résultat normal", "Une atteinte sévère", "Un doute"], "gb_testsgn"),
      q("ec45", "cogn", "Un MMSE de 28/30 est :", ["Normal"], ["Une démence légère", "Une démence sévère", "Ininterprétable"], "gb_testsgn"),
      q("ec46", "cogn", "Le MMSE (plusieurs réponses) :", ["Dépiste des troubles cognitifs", "Dépend du niveau d'études et des déficits sensoriels"], ["Pose à lui seul le diagnostic d'Alzheimer", "Mesure la dépression"], "gb_mmsef"),
      q("ec47", "cogn", "L'item de praxie constructive du MMSE est :", ["Copier deux pentagones entrecroisés"], ["Dessiner une horloge", "Faire un nœud", "Mimer un brossage de dents"], "gb_mmsef"),
      q("ec48", "thym", "La GDS 15 est :", ["Une auto-évaluation de la dépression en 15 questions oui/non"], ["Une échelle d'équilibre", "Une hétéro-évaluation de la douleur", "Un test de mémoire"], "gb_gdsf"),
      q("ec49", "thym", "Une GDS 15 de 12 correspond à :", ["Une dépression sévère"], ["Un résultat normal", "Une dépression légère", "Une anxiété"], "gb_gdsf"),
      q("ec50", "thym", "L'échelle de Cornell s'utilise :", ["Chez le patient dément (MMSE &lt; 15), avec l'entourage"], ["Chez l'enfant", "Uniquement en auto-questionnaire", "Pour l'équilibre"], "gb_cornf"),
      q("ec51", "thym", "Seuil de dépression probable à la Cornell :", ["≥ 10"], ["≥ 30", "≥ 2", "≥ 19"], "gb_cornf"),
      q("ec52", "thym", "Hamilton (HDRS 17) mesure :", ["La dépression"], ["L'anxiété", "La douleur", "L'équilibre"], "gb_hamf", "Une synthèse la présente comme une échelle d'anxiété : faux."),
      q("ec53", "thym", "Seuil de dépression significative à l'Hamilton retenu :", ["&gt; 15"], ["&gt; 40", "&gt; 3", "&gt; 52"], "gb_hamf"),
      q("ec54", "thym", "Le QD2A de Pichot est :", ["Un questionnaire de dépression en 13 items (≥ 7 = dépression)"], ["Une échelle de douleur", "Un test d'équilibre", "Une échelle d'escarre"], "gb_q2d"),
      q("ec55", "thym", "L'échelle COVI évalue :", ["L'anxiété (3 items cotés 1 à 5)"], ["La dépression du dément", "La cognition", "La marche"], "gb_q2d"),
      q("ec56", "auto", "L'échelle de Katz évalue :", ["Les AVJ de base (se laver, s'habiller, transferts, toilette, continence, manger)"], ["Les AVJ instrumentales", "La cognition", "La marche"], "gb_katzf"),
      q("ec57", "auto", "En Belgique, la Katz classe le patient en catégories :", ["O, A, B, C, Cd"], ["1 à 10", "I à IV", "Léger, modéré, sévère"], "gb_katzf"),
      q("ec58", "auto", "La catégorie Cd de la Katz correspond à :", ["Un patient de catégorie C avec désorientation"], ["Un patient autonome", "Un patient diabétique", "Un patient décédé"], "gb_katzf"),
      q("ec59", "auto", "Lawton (IADL) comprend (plusieurs réponses) :", ["Utiliser le téléphone", "Gérer ses médicaments", "Faire les courses"], ["Se lever d'une chaise", "Marcher 3 m"], "gb_lawf"),
      q("ec60", "auto", "Pourquoi le Lawton est peu adapté au patient hospitalisé ?", ["Il ne réalise pas ces activités instrumentales à l'hôpital"], ["Il est trop long", "Il est réservé aux enfants", "Il demande un tapis"], "gb_lawf"),
      q("ec61", "auto", "Le Barthel est noté sur :", ["100"], ["28", "30", "56"], "gb_barf"),
      q("ec62", "auto", "Un Barthel de 75/100 signifie :", ["Une dépendance modérée (61-90)"], ["Une autonomie", "Une dépendance totale", "Une dépendance sévère"], "gb_barf"),
      q("ec63", "auto", "Items du Barthel (plusieurs réponses) :", ["Escaliers", "Transferts lit-fauteuil", "Continence vésicale"], ["Utiliser le téléphone", "Gérer l'argent"], "gb_barf"),
      q("ec64", "autres", "MNA de dépistage (hors cours) à 9/14 :", ["Risque de dénutrition (8-11)"], ["État nutritionnel normal", "Dénutrition avérée", "Obésité"], "gb_hors"),
      q("ec65", "autres", "Norton (hors cours) : un score ≤ 14 signifie :", ["Un risque d'escarre"], ["Aucun risque", "Une dénutrition", "Une dépression"], "gb_hors"),
      q("ec66", "autres", "Braden (hors cours) : plus le score est bas,", ["Plus le risque d'escarre est grand"], ["Moins le risque est grand", "Plus le patient est autonome", "Meilleure est la marche"], "gb_hors"),
      q("ec67", "autres", "Le test de Schellong recherche :", ["Une hypotension orthostatique"], ["Une TVP", "Une démence", "Une dénutrition"], "gb_hors"),
      q("ec68", "autres", "Schellong positif (plusieurs réponses) :", ["Chute de TA systolique ≥ 20 mmHg debout", "Chute de TA diastolique ≥ 10 mmHg debout"], ["Hausse de FC de 2 bpm", "TA identique couché et debout"], "gb_hors"),
      q("ec69", "autres", "La dyspnée selon l'effort se cote avec (plusieurs réponses) :", ["Sadoul", "Borg ou mMRC"], ["Katz", "Norton"], "gb_hors"),
      q("ec70", "mob", "Norme des 5 levers de chaise (EWGSOP2, hors cours) indiquant une force basse :", ["&gt; 15 s"], ["&gt; 3 s", "&gt; 60 s", "&lt; 15 s"], "gb_hors")
    ],
    patients: [
      { id: "gb_pech", nom: "M. L., 81 ans · bilan d'entrée en revalidation gériatrique", origine: "invente", src: "gb_testsgn", desc: "Patient inventé pour l'entraînement à l'interprétation des scores. Marche au rollator, se plaint d'instabilité dans les demi-tours, se dit un peu « à plat » depuis le décès de son frère.", attrs: { aide: "deamb", fatigue: true, anxiete: true } }
    ],
    cas: [
      { id: "gb_cech1", origine: "invente", src: ["gb_testsgn", "gb_tinf", "gb_tugf", "gb_mmsef", "gb_gdsf"], patient: "gb_pech", titre: "Interpréter les scores d'un bilan d'entrée",
        fiche: "M. L., 81 ans, hospitalisé 10 jours pour une pneumonie. Avant : autonome au domicile avec une canne. Aujourd'hui au rollator, fatigable. Tu as ses scores, à interpréter et à relier aux objectifs.",
        etapes: [
          { type: "bilans", titre: "Choisir les tests", consigne: "Quels tests choisis-tu, dans l'ordre ? Évite les redondances.", ordre: ["MMSE (dossier ou court)", "GDS 15", "Tinetti", "Unipodal", "2MWT"], items: [
            { b: "MMSE (dossier ou court)", r: "25/30 : doute ou atteinte légère ; il comprend les consignes.", ok: true, tests: ["mmse"] },
            { b: "GDS 15", r: "7/15 : dépression légère, en lien avec le deuil.", ok: true, tests: ["gb_gds"] },
            { b: "Tinetti", r: "18/28 (équilibre 9/16, marche 9/12) : risque de chute multiplié par 5.", ok: true, tests: ["gb_tinetti"] },
            { b: "Unipodal", r: "2 s à droite, 3 s à gauche : &lt; 5 s, risque de chute.", ok: true, tests: ["gb_unipodal"] },
            { b: "2MWT", r: "85 m avec rollator, Borg 5 à la fin.", ok: true, tests: ["gb_2mwt"] },
            { b: "Berg en plus du Tinetti", r: "Redondant pour l'équilibre et trop long en 20 minutes.", ok: false },
            { b: "6MWT", r: "Trop épuisant pour ce patient fatigable : le 2MWT suffit.", ok: false },
            { b: "Lawton à l'hôpital", r: "Il ne fait ni courses ni ménage à l'hôpital : peu informatif.", ok: false }
          ] },
          { type: "choix", titre: "Interprétation", consigne: "Coche les interprétations correctes.", src: "gb_testsgn", items: [
            { t: "Le Tinetti à 18/28 signe un risque de chute multiplié par 5", ok: true },
            { t: "L'unipodal à 2-3 s est sous la norme de 5 s", ok: true },
            { t: "La GDS à 7 évoque une dépression légère à signaler", ok: true },
            { t: "Le MMSE à 25 pose le diagnostic de maladie d'Alzheimer", ok: false, why: "Le MMSE dépiste, il ne diagnostique pas ; 24-26 = doute ou atteinte légère." },
            { t: "Le 2MWT à 85 m est dans la norme de 110-130 m", ok: false, why: "85 m est en dessous du repère du cours (110-130 m)." }
          ] },
          { type: "lecture", titre: "À retenir", html: "<p>Chaque score doit être <b>interprété</b> (norme, seuil) et <b>relié à un objectif</b> : ici, sécuriser les demi-tours et l'équilibre (Tinetti, unipodal), améliorer l'endurance (2MWT), surveiller le moral (GDS) et adapter les consignes (MMSE). Recontrôle les mêmes tests, dans les mêmes conditions, pour objectiver les progrès.</p>" }
        ] }
    ]
  };
  // =====================================================================
  // FICHE 5 : CHUTE, SYNDROME POST-CHUTE, RELEVÉ DU SOL
  // =====================================================================
  const chute = {
    id: "gb_chute", cell: "geria", titre: "La chute de la personne âgée, le syndrome post-chute et le relevé du sol", court: "Chute et post-chute",
    statut: "Construit à partir du cours de base « Gériatrie », du cours ECHELLES-SYNDROME, du résumé géria MSP, des CR 2024-25 (13/03 cas Charles et Hugo, 24/04 post-chute), des notes de Lise (1804 Mme B., 2504) et du rapport de stage corrigé « chute ». Les fractures et prothèses consécutives aux chutes sont traitées dans le pack OTR.",
    resume: [
      "Chute (OMS) : se retrouver involontairement au sol ou sur une surface plus basse que celle où l'on se trouvait.",
      "30 % des plus de 65 ans vivant à domicile chutent chaque année, 40 % après 80 ans ; 2/3 des accidents après 60 ans sont des chutes.",
      "Facteurs de risque principaux : faiblesse musculaire (risque × 5), troubles de la marche et de l'équilibre (× 3), incapacité dans les AVJ (× 3).",
      "Causes <b>intrinsèques</b> (vieillissement, pathologies, médicaments, vue, hypotension orthostatique) et <b>extrinsèques</b> (tapis, éclairage, chaussures, animaux, obstacles).",
      "59 % des chutes sont des trébuchements ou glissades ; 44 % ont lieu lors d'un changement de position.",
      "Rester plus d'1 heure au sol : 50 % de décès dans les 6 mois ; risques de rhabdomyolyse (reins), d'hypothermie, d'escarres, de déshydratation.",
      "Syndrome post-chute : la <b>peur de chuter</b> est le 1er signe ; restriction d'activité, cercle vicieux de désadaptation.",
      "À l'anamnèse : nombre précis de chutes, la dernière, circonstances, s'est-il relevé seul, combien de temps au sol, pourquoi il chute.",
      "Bilan clé : Tinetti, unipodal, TUG, transferts, marche avec et sans aide technique ; penser à l'hypotension orthostatique si vertiges au lever.",
      "Prévention primaire (éviter la 1re chute), secondaire (éviter la récidive), tertiaire (limiter les conséquences : savoir se relever, téléalarme).",
      "« Parfois plus simple d'amortir une chute que de l'arrêter » : accompagner le patient sans le retenir à bout de bras."
    ],
    pro: [
      { id: "def", titre: "1. Définition et épidémiologie", src: ["gb_gerdoc", "gb_resume", "gb_ech"], html: `
<p>Selon l'OMS, la chute est l'événement à l'issue duquel une personne se retrouve, par inadvertance, sur le sol ou sur une surface située à un niveau inférieur à celui où elle se trouvait.</p>
${T([
  ["Personnes &gt; 65 ans à domicile qui chutent par an", "30 %"],
  ["Après 80 ans", "40 %"],
  ["Part des accidents après 60 ans", "2/3 sont des chutes"],
  ["Hospitalisations après 65 ans liées à une chute", "30 %"],
  ["Chutes avec fracture", "5 %"],
  ["Chutes avec lésion des tissus mous grave", "5 %"],
  ["Lésions mineures", "85 % en institution, 61 % à l'hôpital"],
  ["Trébuchement ou glissade", "59 %"],
  ["Lors d'un changement de position", "44 %"]
], ["Donnée", "Valeur des supports"])}
<p>Les faux pas et les pertes d'équilibre sont les 3e et 4e causes citées. La chute n'est pas une fatalité du vieillissement : elle est souvent le signe d'une pathologie ou d'une fragilité à chercher.</p>` },
      { id: "causes", titre: "2. Causes et facteurs de risque", src: ["gb_gerdoc", "gb_resume", "gb_ech"], html: `
${T([
  ["Faiblesse musculaire", "Risque × 5", "47 à 50 % des personnes âgées"],
  ["Troubles de la marche et de l'équilibre", "Risque × 3", "20 %"],
  ["Incapacité dans les AVJ", "Risque × 3", ""]
], ["Facteur", "Risque", "Fréquence"])}
<p><b>Causes intrinsèques</b> (liées au patient) :</p>
<ul>
<li>Vieillissement : baisse de force, de proprioception, de vue, d'audition, ralentissement des réactions d'équilibration.</li>
<li>Pathologies : neurologiques (Parkinson, AVC, démence, neuropathie), cardiovasculaires (arythmie, hypotension orthostatique, syncope), ostéo-articulaires (arthrose, déformations des pieds), vestibulaires (vertiges), incontinence (se lever vite la nuit), dénutrition, déshydratation.</li>
<li>Médicaments : psychotropes (anxiolytiques, somnifères, antidépresseurs), antihypertenseurs et diurétiques (hypotension), polymédication.</li>
<li>Psychologiques : peur de chuter, dépression, déni (refuser l'aide technique pour ne pas « passer pour une vieille »).</li>
</ul>
<p><b>Causes extrinsèques</b> (environnement) : tapis, fils, sol glissant ou mouillé, mauvais éclairage, escaliers sans rampe, chaussures inadaptées (pantoufles ouvertes), animaux de compagnie, lit trop haut ou trop bas, aide technique mal réglée.</p>
<p>Exemples des cas : Charles se prend le pied droit dans les obstacles (faiblesse des releveurs, TU fibulaire 3/5) ; Hugo chute la nuit en allant à la chaise percée ; Mme B. chute sur des vertiges en se relevant vite ou en tournant la tête ; M. Q. chute en allant aux toilettes avec sa tribune.</p>` },
      { id: "conseq", titre: "3. Conséquences de la chute", src: ["gb_gerdoc", "gb_resume", "gb_ech"], html: `
<ul>
<li><b>Physiques</b> : plaies, hématomes (peau fine, anticoagulants), fractures (poignet, col du fémur, bassin, vertèbres : voir le pack OTR), traumatisme crânien et hématome sous-dural.</li>
<li><b>Séjour prolongé au sol</b> : 50 % des personnes restées plus d'1 heure au sol décèdent dans les 6 mois. Complications : rhabdomyolyse (destruction musculaire, risque d'insuffisance rénale, parfois dialyse), hypothermie, déshydratation, escarres, pneumopathie.</li>
<li><b>Psychologiques</b> : peur de rechuter, perte de confiance, repli, dépression : c'est le syndrome post-chute.</li>
<li><b>Fonctionnelles et sociales</b> : restriction des activités, perte d'autonomie, entrée en institution, alitement avec ses complications (voir la fiche immobilisation).</li>
</ul>
${W("Le cours place la statistique « 50 % de décès à 6 mois » sous la rhabdomyolyse : elle concerne en fait le séjour prolongé au sol dans son ensemble.")}` },
      { id: "marche", titre: "4. Marche et équilibre de la personne âgée", src: ["gb_gerdoc", "gb_resume"], html: `
<p>La marche de la personne âgée normale : vitesse diminuée, pas plus courts, base de sustentation élargie, temps de double appui allongé, moins de ballant des bras, déroulé du pas moins complet, légère flexion du tronc et des genoux, demi-tours en plusieurs pas.</p>
<p><b>Stratégies d'équilibre</b> :</p>
<ul>
<li>Stratégie de cheville : petites perturbations sur sol stable, le corps oscille autour des chevilles.</li>
<li>Stratégie de hanche : perturbations plus grandes ou base étroite, flexion-extension de hanche.</li>
<li>Stratégie du pas : faire un pas pour élargir la base quand le centre de gravité sort du polygone.</li>
<li>Réactions parachutes des membres supérieurs : protection lors de la chute (absentes dans la désadaptation psychomotrice).</li>
</ul>
<p>Chez la personne âgée, la stratégie de cheville s'altère et la stratégie de hanche prend le relais ; le pas de rattrapage devient lent et court.</p>
${W("Une synthèse écrit que la stratégie de hanche est celle « qui vieillit le mieux » : c'est la stratégie de cheville qui se perd en premier, la hanche sert de compensation. À faire confirmer.")}` },
      { id: "postchute", titre: "5. Le syndrome post-chute", src: ["gb_gerdoc", "gb_ech", "gb_0424"], html: `
<p>Le syndrome post-chute apparaît après une chute, même sans lésion. Le <b>premier signe est la peur de chuter</b>. Le patient restreint ses activités, se déconditionne, ce qui augmente le risque de nouvelle chute : c'est un <b>cercle vicieux</b>.</p>
<ul>
<li>Signes à la marche : marche à petits pas, élargissement de la base, recherche d'appuis (murs, meubles), tronc en arrière, flexion des genoux, temps de double appui allongé.</li>
<li>Signes au lever : rétropulsion, lever en plusieurs tentatives, pieds trop en avant, se laisse tomber en s'asseyant.</li>
<li>Signes psychologiques : anxiété, refus de sortir, perte d'initiative ; peut évoluer vers la désadaptation psychomotrice.</li>
</ul>
<p>Prise en charge : rassurer, donner confiance, partir de ce que le patient sait faire, exercices fonctionnels réussis, éducation à la chute et au relevé, aide technique adaptée. Un syndrome post-chute non traité évolue vers la désadaptation psychomotrice (voir la fiche DPM).</p>` },
      { id: "anam", titre: "6. Anamnèse et bilans du chuteur", src: ["gb_0313", "gb_l1804", "gb_bilg", "gb_rchute"], html: `
<p>À l'anamnèse (CR 13/03/2025) : <b>nombre précis de chutes par mois</b>, la dernière, les circonstances (où, quand, comment, la nuit ?), <b>s'est-il relevé seul</b>, combien de temps au sol, perte de connaissance, <b>pourquoi il chute</b> (vertige, trébuchement, malaise). Demander aussi l'aide technique, la téléalarme (bracelet, sonnette), le logement (tapis, marches), les animaux.</p>
<ul>
<li>Constat : chaussures fermées ou pantoufles, aide technique proche ou non (s'en sert-elle seule ?), lunettes et appareils auditifs portés.</li>
<li>Psycho-cognitif : MMSE, anxiété (COVI), peur de chuter.</li>
<li>Douleur : la palper si le patient est couvert d'hématomes ou dément ; un trouble sensitif peut masquer une douleur.</li>
<li>Cutané : plaies, hématomes (attention aux positions), peau fine, pli cutané (hydratation), TVP.</li>
<li>Sensitif : si trébuchements (releveurs), neuropathie diabétique.</li>
<li>Fonctionnel : transferts (avec hypotension orthostatique si vertiges), Tinetti (obligatoire à connaître), unipodal, TUG, marche avec et sans aide technique, distance, escaliers.</li>
</ul>
<p>Objectifs typiques : améliorer l'équilibre selon les items déficitaires du Tinetti, éducation à la chute (se lever la nuit, chaussures, tapis, animaux, aide technique), améliorer la distance et la qualité de marche, apprendre l'utilisation de l'aide technique, éducation à l'hygiène de vie. Les notes de Lise insistent : « ne pas mettre entretenir les amplitudes en géria dans le court terme ».</p>` },
      { id: "relev", titre: "7. Le relevé du sol", src: ["gb_transf", "gb_gerdoc", "gb_l1804", "gb_0313"], html: `
<p>Apprendre à se relever limite le temps passé au sol. Étapes enseignées :</p>
<ol>
<li>Rester calme, vérifier si on a mal (ne pas se relever si douleur forte : appeler).</li>
<li>Se tourner sur le côté (« position dodo »).</li>
<li>Passer à 4 pattes.</li>
<li>Ramper jusqu'à un appui stable (chaise, lit, fauteuil).</li>
<li>Passer en chevalier servant en s'appuyant sur le support.</li>
<li>Se redresser et s'asseoir directement sur le support.</li>
</ol>
<p>Si le patient ne peut pas se relever : se couvrir, glisser un coussin sous la tête, se mettre au chaud, appeler (téléalarme), bouger pour éviter escarres et refroidissement.</p>
${W("Les supports se contredisent : les notes de Lise (1804) écrivent « PAS DE RELEVÉS DE SOL EN GÉRIATRIE » en court terme, alors que le cas Charles (13/03/2025) met « apprentissage des relevés de sol » en court terme. Retiens : le relevé n'est pas un objectif de départ chez le patient fragile ; il vient plus tard, quand l'équilibre et la force le permettent, et seulement chez un patient qui en est capable.")}` },
      { id: "prev", titre: "8. Prévention et rééducation", src: ["gb_gerdoc", "gb_resume", "gb_l1804"], html: `
${T([
  ["Primaire", "Éviter la 1re chute", "Activité physique, renforcement, équilibre, aménagement du domicile, revue des médicaments, vue, chaussures"],
  ["Secondaire", "Éviter la récidive", "Bilan des causes, rééducation de l'équilibre et de la marche, aide technique, traitement de l'hypotension orthostatique"],
  ["Tertiaire", "Limiter les conséquences", "Apprendre le relevé, téléalarme, traiter le syndrome post-chute, éviter l'alitement"]
], ["Prévention", "But", "Moyens"])}
<p>Éducation concrète : se lever la nuit en s'asseyant d'abord au bord du lit (hypotension orthostatique), lumière la nuit, chaussures fermées, enlever les tapis, attention aux animaux de compagnie, chaise percée près du lit, boire suffisamment.</p>
<p>Exercices : équilibre progressif (base large vers base étroite, yeux ouverts puis fermés, sol stable puis instable type airex, avec puis sans appui), transferts, marche en parcours avec demi-tours et doubles tâches, renforcement fonctionnel des membres inférieurs (lever de chaise, montée de step), endurance.</p>
<p>Sécurité : se placer du côté du risque, un peu en arrière, sans retenir le patient à bout de bras : « parfois plus simple d'amortir une chute que de l'arrêter ».</p>` }
    ],
    qcm: [
      q("ch1", "def", "La définition OMS de la chute :", ["Se retrouver par inadvertance au sol ou sur une surface plus basse"], ["Toute perte de connaissance", "Toute chute avec fracture", "Toute glissade sans contact avec le sol"], "gb_gerdoc"),
      q("ch2", "def", "Part des personnes de plus de 65 ans à domicile qui chutent chaque année :", ["30 %"], ["5 %", "60 %", "90 %"], "gb_gerdoc"),
      q("ch3", "def", "Après 80 ans, la proportion de chuteurs annuels monte à :", ["40 %"], ["10 %", "80 %", "20 %"], "gb_gerdoc"),
      q("ch4", "def", "Part des chutes entraînant une fracture :", ["5 %"], ["50 %", "30 %", "85 %"], "gb_gerdoc"),
      q("ch5", "def", "Les trébuchements et glissades représentent :", ["59 % des chutes"], ["5 %", "99 %", "20 %"], "gb_gerdoc"),
      q("ch6", "def", "44 % des chutes surviennent :", ["Lors d'un changement de position"], ["Dans l'escalier", "Pendant le sommeil", "En voiture"], "gb_gerdoc"),
      q("ch7", "def", "Après 60 ans, les chutes représentent :", ["2/3 des accidents"], ["1/10 des accidents", "La totalité des accidents", "1/3 des accidents"], "gb_gerdoc"),
      q("ch8", "causes", "Facteur multipliant par 5 le risque de chute :", ["La faiblesse musculaire"], ["Les lunettes", "Le veuvage", "Vivre en appartement"], "gb_gerdoc"),
      q("ch9", "causes", "Les troubles de la marche et de l'équilibre multiplient le risque de chute par :", ["3"], ["10", "1,1", "20"], "gb_gerdoc"),
      q("ch10", "causes", "Causes intrinsèques de chute (plusieurs réponses) :", ["Hypotension orthostatique", "Psychotropes", "Neuropathie"], ["Tapis glissant", "Mauvais éclairage"], "gb_gerdoc"),
      q("ch11", "causes", "Causes extrinsèques de chute (plusieurs réponses) :", ["Tapis", "Animaux de compagnie", "Pantoufles ouvertes"], ["Maladie de Parkinson", "Diurétiques"], "gb_gerdoc"),
      q("ch12", "causes", "Pourquoi Hugo chute-t-il la nuit ?", ["Il se lève pour aller à la chaise percée et se déséquilibre"], ["Il fait des crises d'épilepsie", "Il glisse dans la douche", "Il tombe de son vélo"], "gb_0313"),
      q("ch13", "causes", "Charles trébuche car :", ["Son pied droit se prend dans les obstacles (releveurs faibles, TU fibulaire 3/5)"], ["Il a une cataracte non opérée", "Il prend des somnifères", "Il a une hémiplégie gauche"], "gb_0313"),
      q("ch14", "causes", "Chez Mme B. (92 ans), les chutes sont liées à :", ["Des vertiges au lever rapide ou aux rotations de tête"], ["Une fracture du col", "Une crise d'épilepsie", "Une hypoglycémie connue"], "gb_l1804"),
      q("ch15", "causes", "Médicaments favorisant les chutes (plusieurs réponses) :", ["Anxiolytiques (Temesta)", "Antihypertenseurs et diurétiques"], ["Vitamine D", "Paracétamol à dose normale"], "gb_rchute"),
      q("ch16", "causes", "Refuser la tribune pour ne pas « passer pour une vieille » est :", ["Un facteur psychologique de risque de chute"], ["Un facteur protecteur", "Sans lien avec la chute", "Une cause extrinsèque"], "gb_l1804"),
      q("ch17", "conseq", "Rester plus d'1 heure au sol entraîne :", ["50 % de décès dans les 6 mois"], ["Aucune conséquence notable", "100 % de fractures", "5 % de décès à 10 ans"], "gb_gerdoc"),
      q("ch18", "conseq", "Complications d'un séjour prolongé au sol (plusieurs réponses) :", ["Rhabdomyolyse", "Hypothermie", "Escarres"], ["Hypertension intracrânienne systématique", "Hyperthermie maligne"], "gb_gerdoc"),
      q("ch19", "conseq", "La rhabdomyolyse menace surtout :", ["Les reins (insuffisance rénale, parfois dialyse)"], ["Les yeux", "Les poumons uniquement", "La peau uniquement"], "gb_gerdoc"),
      q("ch20", "conseq", "Une chute chez un patient sous anticoagulant (Xarelto) fait redouter :", ["Hématomes importants et saignement intracrânien"], ["Une hypoglycémie", "Une thrombose", "Une hyperthermie"], "gb_0313"),
      q("ch21", "conseq", "M. Q. (76 ans) a, après sa chute :", ["Une petite lame d'hématome sous-dural frontal gauche sans effet de masse"], ["Une fracture du col du fémur", "Un AVC ischémique", "Une luxation d'épaule"], "gb_rchute"),
      q("ch22", "marche", "Caractéristiques de la marche de la personne âgée (plusieurs réponses) :", ["Pas plus courts", "Double appui allongé", "Base élargie"], ["Vitesse augmentée", "Ballant des bras augmenté"], "gb_gerdoc"),
      q("ch23", "marche", "La stratégie d'équilibre utilisée pour de petites perturbations sur sol stable :", ["Stratégie de cheville"], ["Stratégie du pas", "Réaction parachute", "Stratégie de genou"], "gb_gerdoc"),
      q("ch24", "marche", "Quand le centre de gravité sort du polygone de sustentation :", ["Stratégie du pas"], ["Stratégie de cheville", "Rien, c'est normal", "Stratégie de poignet"], "gb_gerdoc"),
      q("ch25", "marche", "Les réactions parachutes servent à :", ["Protéger le corps lors de la chute avec les membres supérieurs"], ["Empêcher la chute en avançant le pied", "Fléchir les hanches", "Garder les yeux ouverts"], "gb_gerdoc"),
      q("ch26", "postchute", "Premier signe du syndrome post-chute :", ["La peur de chuter"], ["Une fracture", "Une fièvre", "Une aphasie"], "gb_gerdoc"),
      q("ch27", "postchute", "Le syndrome post-chute entraîne un cercle vicieux car :", ["La restriction d'activité déconditionne et augmente le risque de rechute"], ["Il guérit en 24 heures", "Il augmente la force musculaire", "Il ne touche que la cognition"], "gb_gerdoc"),
      q("ch28", "postchute", "Signes du syndrome post-chute à la marche (plusieurs réponses) :", ["Petits pas", "Recherche d'appuis sur les murs"], ["Marche rapide et ample", "Grand ballant des bras"], "gb_gerdoc"),
      q("ch29", "postchute", "Le syndrome post-chute peut survenir :", ["Même après une chute sans lésion"], ["Seulement après une fracture", "Seulement chez les déments", "Seulement chez l'enfant"], "gb_gerdoc"),
      q("ch30", "postchute", "Prise en charge du syndrome post-chute (plusieurs réponses) :", ["Rassurer et donner confiance", "Partir de ce que le patient sait faire"], ["Le laisser au lit pour le protéger", "Lui faire faire d'emblée un relevé du sol"], "gb_gerdoc"),
      q("ch31", "postchute", "Non traité, le syndrome post-chute évolue vers :", ["La désadaptation psychomotrice"], ["Une sclérose en plaques", "Une maladie de Parkinson", "Une hémiplégie"], "gb_gerdoc"),
      q("ch32", "anam", "Concernant les chutes, l'anamnèse doit préciser (plusieurs réponses) :", ["Le nombre précis par mois", "La dernière chute", "S'il s'est relevé seul", "Pourquoi il chute"], ["Sa couleur préférée"], "gb_0313"),
      q("ch33", "anam", "Pourquoi demander combien de temps le patient est resté au sol ?", ["Un séjour prolongé expose à des complications graves (rhabdomyolyse, hypothermie)"], ["Pour remplir le Katz", "Ce n'est pas utile", "Pour calculer le BMI"], "gb_gerdoc"),
      q("ch34", "anam", "Au constat d'attitude chez Mme B., pourquoi noter si la tribune est proche d'elle ?", ["Pour savoir si elle s'en sert et si elle a le droit de s'en servir seule"], ["Pour la décoration", "Pour mesurer la chambre", "Pour la peser"], "gb_l1804"),
      q("ch35", "anam", "Mme B. dit n'avoir aucune douleur malgré ses hématomes. Que faire ?", ["Palper et faire un bilan sensitif"], ["La croire et passer", "Faire un MMSE", "Lui donner un antidouleur"], "gb_l1804"),
      q("ch36", "anam", "Chez un patient qui chute sur des vertiges au lever, quel test ajouter au fonctionnel ?", ["La recherche d'hypotension orthostatique (Schellong)"], ["Le Lachman", "Le Jobe", "Le Lasègue"], "gb_l1804"),
      q("ch37", "anam", "Mme B. dévie vers l'arrière et la gauche au Romberg : on suppose :", ["Une atteinte vestibulaire, à confirmer par l'ORL"], ["Une fracture du bassin", "Une hémiplégie droite", "Un Parkinson certain"], "gb_l1804"),
      q("ch38", "anam", "Au rapport de stage de M. Q., le correcteur demande de placer plus tôt dans l'anamnèse (plusieurs réponses) :", ["Le BMI", "L'habitation", "Les aides techniques"], ["La profession", "Les loisirs"], "gb_rchute"),
      q("ch39", "anam", "Le correcteur de M. Q. juge le bilan cardio-respiratoire :", ["Pas utile dans ce cas"], ["Indispensable", "À faire en premier", "À remplacer par une spirométrie"], "gb_rchute"),
      q("ch40", "anam", "Objectif à NE PAS mettre en court terme en géria selon les notes de Lise :", ["Entretenir les amplitudes"], ["Éducation à la chute", "Améliorer l'équilibre", "Apprentissage de l'aide technique"], "gb_l1804"),
      q("ch41", "relev", "Première étape enseignée du relevé du sol :", ["Rester calme et vérifier si on a mal"], ["Se mettre debout d'un coup", "Ramper vers la porte", "Pousser sur les bras tendus"], "gb_transf"),
      q("ch42", "relev", "Ordre du relevé du sol :", ["Côté, 4 pattes, appui stable, chevalier servant, assis"], ["4 pattes, côté, debout, assis", "Assis, debout, côté", "Chevalier servant, côté, 4 pattes"], "gb_transf"),
      q("ch43", "relev", "Si le patient ne peut pas se relever (plusieurs réponses) :", ["Se couvrir et se mettre au chaud", "Appeler avec la téléalarme"], ["Forcer jusqu'à se relever", "Boire de l'alcool pour se réchauffer"], "gb_transf"),
      q("ch44", "relev", "Selon les notes de Lise (1804), en géria au court terme :", ["Pas de relevé du sol"], ["Relevé du sol en premier exercice", "Relevé du sol à chaque séance", "Le relevé est interdit à vie"], "gb_l1804", "Contredit par le cas Charles : voir les remarques."),
      q("ch45", "relev", "Le relevé du sol est surtout utile :", ["Quand l'équilibre et la force le permettent, pour limiter le temps passé au sol"], ["Chez tous les patients dès le premier jour", "Uniquement chez l'enfant", "Jamais"], "gb_gerdoc"),
      q("ch46", "prev", "La prévention secondaire de la chute vise :", ["À éviter la récidive"], ["À éviter la 1re chute", "À limiter les conséquences d'une chute", "À traiter une fracture"], "gb_gerdoc"),
      q("ch47", "prev", "Apprendre à se relever et installer une téléalarme relève de la prévention :", ["Tertiaire"], ["Primaire", "Secondaire", "Quaternaire"], "gb_gerdoc"),
      q("ch48", "prev", "Conseils d'éducation à la chute (plusieurs réponses) :", ["S'asseoir au bord du lit avant de se lever la nuit", "Chaussures fermées", "Enlever les tapis"], ["Marcher pieds nus pour mieux sentir le sol", "Éteindre toutes les lumières la nuit"], "gb_l1804"),
      q("ch49", "prev", "Progression d'un exercice d'équilibre (plusieurs réponses) :", ["De la base large vers la base étroite", "Des yeux ouverts vers les yeux fermés", "Du sol stable vers l'airex"], ["De l'unipodal vers le bipodal"], "gb_0313"),
      q("ch50", "prev", "Pour sécuriser la marche, le kiné se place :", ["Du côté du risque, un peu en arrière, prêt à accompagner la chute"], ["Devant le patient à 3 m", "Assis sur une chaise", "Du côté sain à bout de bras"], "gb_gerdoc"),
      q("ch51", "prev", "« Parfois plus simple d'amortir une chute que de… »", ["l'arrêter"], ["la prévenir", "la mesurer", "la filmer"], "gb_gerdoc"),
      q("ch52", "anam", "Charles : Tinetti 17/28, Berg 36/56, TUG 13 s, lever de chaise 8. Interprétation (plusieurs réponses) :", ["Risque de chute × 5 au Tinetti", "Berg dans la zone marche avec aide (21-40)", "Lever de chaise sous la norme de 13"], ["TUG normal", "Aucun risque de chute"], "gb_0313"),
      q("ch53", "anam", "Hugo : vitesse de marche 0,7 m/s signifie :", ["Un risque accru de chute et de perte d'autonomie"], ["Une marche normale", "Une marche de sportif", "Un test invalide"], "gb_0313"),
      q("ch54", "anam", "Hugo : handgrip 12,3 kg et 13,5 kg. Interprétation :", ["&lt; 15 kg : risque de dénutrition, de perte fonctionnelle et de dépendance"], ["Force normale", "Force supérieure à la norme", "Pas interprétable"], "gb_0313"),
      q("ch55", "anam", "Hugo : le lever de chaise chronométré n'a pas été fait car :", ["Il ne peut pas se lever sans les accoudoirs"], ["Il refuse", "Il est aphasique", "Il est trop rapide"], "gb_0313"),
      q("ch56", "anam", "Hugo a un BMI de 19,4 avec des tempes maigres et des tibias saillants : on note :", ["Des signes de dénutrition"], ["Une obésité", "Un état nutritionnel normal", "Une déshydratation isolée"], "gb_0313"),
      q("ch57", "postchute", "M. Q. dit vouloir « être moins anxieux à l'idée de tomber » : cela évoque :", ["Une peur de chuter (syndrome post-chute)"], ["Une démence", "Une dépression sévère certaine", "Une syncope"], "gb_rchute"),
      q("ch58", "prev", "Chez Mme B., avec la tribune, la marche devient beaucoup plus sécuritaire. Objectif à moyen terme :", ["Sevrage progressif de la tribune"], ["Fauteuil roulant définitif", "Interdiction de marcher seule", "Marche sans chaussures"], "gb_l1804")
    ],
    patients: [
      { id: "gb_pcharles", nom: "Charles (C. Christian), 79 ans · chute sur un tapis, PTH droite ancienne (CR 13/03/2025)", origine: "cours", src: "gb_0313", desc: "Chute vers l'avant sur un tapis : douleurs épaule et poignet gauches, plaie de l'arcade et de la pommette gauches. Cyphosé, canne tripode, légère boiterie de Duchenne droite, pied droit qui accroche (TU fibulaire 3/5).", attrs: { aide: "quadri", flexion: true, chute: true, cicatrices: [{ zone: "hancheD", recent: false, note: "PTH 2019" }], douleurs: [{ zone: "epauleG", type: "mécanique", eva: 6 }, { zone: "poignetG", type: "mécanique", eva: 5 }] } },
      { id: "gb_phugo", nom: "Hugo, 95 ans · chute nocturne, hématome trochantérien gauche (CR 13/03/2025)", origine: "cours", src: "gb_0313", desc: "Chute vers la gauche la nuit en allant à la chaise percée, 5 min au sol. Prothèse intermédiaire de hanche gauche (2022), FA sous Xarelto. Grand hématome trochantérien, maigre (BMI 19,4), anxieux, appareils auditifs.", attrs: { aide: "deamb", anxiete: true, chute: true, cicatrices: [{ zone: "hancheG", recent: false, note: "prothèse 2022" }], douleurs: [{ zone: "hancheG", type: "sourde", eva: 5 }], escarre: ["sacrum"] } },
      { id: "gb_pmmeb", nom: "Mme B., 92 ans · chutes à répétition sur vertiges (notes de Lise, 1804)", origine: "cours", src: "gb_l1804", desc: "Retrouvée au sol par sa fille avec une plaie à la tête. Hématomes du visage, de la jambe gauche et de l'avant-bras droit. Vertiges au lever rapide et aux rotations de tête, bilan ORL à venir. Souriante, motivée, refuse la tribune dehors.", attrs: { aide: "deamb", vertige: true, chute: true, cicatrices: [{ zone: "tete", recent: true, note: "plaie suturée" }] } },
      { id: "gb_pmq", nom: "M. Q., 76 ans · chute aux toilettes, hématome sous-dural (rapport de stage corrigé)", origine: "cours", src: "gb_rchute", desc: "Chute en allant aux toilettes avec sa tribune, 30 min au sol. Plaie de l'arcade gauche, petite lame d'hématome sous-dural. Obésité sévère (BMI 35,8), lymphœdème des jambes (Stemmer +), canal lombaire étroit, très anxieux à l'idée de tomber.", attrs: { aide: "deamb", anxiete: true, chute: true, oedeme: ["molletD", "molletG", "chevilleD", "chevilleG"], douleurs: [{ zone: "lombaire", type: "mécanique", eva: 3 }] } }
    ],
    cas: [
      { id: "gb_cchu1", origine: "cours", src: ["gb_0313"], patient: "gb_pcharles", titre: "Charles, 79 ans : chute sur un tapis",
        fiche: "Charles, 79 ans, ancien professeur des écoles. Chute à domicile le 05/02 en trébuchant sur un tapis : douleurs épaule et poignet gauches, plaie de l'arcade. SAMU appelé par son bracelet d'assistance. MMSE et radio sans particularité. ATCD : insuffisance cardiaque (2012), HTA (2023), PTH droite (2019). Coversyl, Bisoprolol.",
        etapes: [
          { type: "anamnese", titre: "Anamnèse", consigne: "Choisis les questions utiles.", items: [
            { q: "Combien de fois êtes-vous tombé, et pourquoi ?", r: "Plusieurs fois : son pied droit se prend dans les obstacles, dedans comme dehors.", p: 1 },
            { q: "Comment vous déplacez-vous ?", r: "Canne tripode, pas plus de 50 m par jour, uniquement dans la maison.", p: 1 },
            { q: "Qui vous aide ?", r: "Aide-ménagère, ses deux enfants font les courses et passent le dimanche ; veuf, vit seul.", p: 1 },
            { q: "Votre logement ?", r: "Plain-pied, une marche devant la maison et une vers le jardin.", p: 1 },
            { q: "Quels sont vos objectifs ?", r: "Retourner dans son club de marche et faire ses courses à pied à la supérette à 250 m.", p: 1 },
            { q: "Hydratation, alcool, sommeil ?", r: "1 L/j dont 6 à 7 cafés, un verre de vin rouge le soir, 6 h de sommeil, se sent reposé.", p: 2 },
            { q: "Voyez-vous et entendez-vous bien ?", r: "Myopie corrigée par lunettes, pas d'appareil auditif.", p: 2 },
            { q: "Avez-vous eu de la kiné ?", r: "Oui, pour la PTH.", p: 2 },
            { q: "Quelle est votre couleur préférée ?", r: "Question inutile.", p: 3 }
          ] },
          { type: "bilans", titre: "Bilans", consigne: "Choisis les bilans pertinents, dans l'ordre.", ordre: ["Constat d'attitude", "Psycho-cognitif", "Fatigue", "Cutané-trophique", "Douleur", "Sensitif", "Articulaire fonctionnel", "Musculaire", "Fonctionnel"], items: [
            { b: "Constat d'attitude", r: "Cyphosé, canne tripode, légère boiterie droite, souriant, chaussures adéquates.", ok: true },
            { b: "Psycho-cognitif", r: "MMSE 26/30 (05/02), pas de dépression ni d'anxiété.", ok: true, tests: ["mmse"] },
            { b: "Fatigue", r: "ENA 8/10 alors qu'il se dit reposé (incohérence à relever).", ok: true },
            { b: "Cutané-trophique", r: "Hématome de l'hémiface gauche, plaies qui se referment, pas d'œdème.", ok: true },
            { b: "Douleur", r: "Poignet 5/10, épaule 6/10, mécaniques, en diminution.", ok: true },
            { b: "Sensitif", r: "Pertinent (releveurs) : orteils 5/10 et cheville 7/10 à droite en sens des positions.", ok: true, tests: ["picTouche", "sensPos"] },
            { b: "Articulaire fonctionnel", r: "Flexion dorsale active limitée à droite, complète en passif ; membre supérieur non testé à cause de la douleur.", ok: true },
            { b: "Musculaire", r: "Psoas hypoextensibles ; verrouillage des genoux OK ; TU fibulaire D 3/5.", ok: true, tests: ["tu"] },
            { b: "Fonctionnel", r: "Transferts autonomes ; unipodal 2 s ; 2MWT 103 m ; Tinetti 17/28 ; Berg 36/56 ; TUG 13 s ; lever de chaise 8 en 30 s ; escaliers Sadoul 2/5.", ok: true, tests: ["gb_unipodal", "gb_2mwt", "gb_tinetti", "berg", "tug", "gb_chair30"] },
            { b: "Bilan respiratoire complet", r: "Jugé pas pertinent dans le cas.", ok: false }
          ] },
          { type: "choix", titre: "Objectifs", consigne: "Coche les objectifs retenus.", src: "gb_0313", items: [
            { t: "Éduquer le patient à une bonne hydratation (quantité et raisons)", ok: true },
            { t: "Améliorer les défauts de marche (déroulé du pas, éversion) sur parcours", ok: true },
            { t: "Améliorer l'extensibilité des psoas", ok: true },
            { t: "Stimuler les fibulaires et le tibial antérieur (exercices fonctionnels, électrostimulation)", ok: true },
            { t: "Améliorer l'équilibre bipodal et unipodal (base, appuis, airex)", ok: true },
            { t: "Atteindre les objectifs du patient : supérette et club de marche", ok: true },
            { t: "Mobiliser la PTH en force pour gagner des degrés", ok: false, why: "La PTH de 2019 n'est pas le problème : ce n'est pas un bilan d'orthopédie." }
          ] },
          { type: "lecture", titre: "Remarques du cours", html: "<p>Le groupe a mis « apprentissage des relevés de sol » en court terme, ce que d'autres supports déconseillent en géria (voir les remarques). Le TUG à 13 s est au-dessus de la norme de 10 s : boiterie et pas courts lui font perdre du temps. Pour les chutes, le prof attend : nombre précis, la dernière, le relevé, le pourquoi.</p>" }
        ] },
      { id: "gb_cchu2", origine: "cours", src: ["gb_0313"], patient: "gb_phugo", titre: "Hugo, 95 ans : chute nocturne en allant à la chaise percée",
        fiche: "Homme de 95 ans, 52,7 kg pour 165 cm. Chute vers la gauche la nuit du 28 au 29/09 en allant à la chaise percée, 5 min au sol, sans perte de connaissance. Hématome du grand trochanter gauche, douleur 7/10. Prothèse intermédiaire de hanche gauche (2022). FA, HTA. Bisoprolol, Xarelto, Coveram, Tradonal, Triplixam, Burinex. Radio et CT sans lésion.",
        etapes: [
          { type: "anamnese", titre: "Anamnèse", consigne: "Choisis les questions utiles.", items: [
            { q: "Combien de chutes, quand, comment ?", r: "Moins de 10 par an depuis 4-5 ans, surtout la nuit, moins depuis la prothèse ; sensation de perte d'équilibre sans peur de chuter.", p: 1 },
            { q: "Comment marchiez-vous avant ?", r: "Déambulateur depuis 10 ans, maison et petit jardin.", p: 1 },
            { q: "Aides à domicile ?", r: "Infirmière pour la toilette depuis 15 ans, enfants pour courses et ménage, repas livrés le soir, télévigilance.", p: 1 },
            { q: "Logement ?", r: "Maison à étage, rez-de-chaussée aménagé avec lit médical et perroquet.", p: 1 },
            { q: "Hydratation et appétit ?", r: "800 mL/j, petit appétit relevé par l'ergo.", p: 2 },
            { q: "Sommeil ?", r: "7 h, se lève 1 fois pour les toilettes, pas réveillé par la douleur.", p: 2 },
            { q: "Votre objectif ?", r: "Améliorer sa stabilité et ne plus avoir mal : « Vivate à 95 ans ».", p: 1 }
          ] },
          { type: "bilans", titre: "Bilans", consigne: "Choisis les bilans pertinents, dans l'ordre.", ordre: ["Constat d'attitude", "Psycho-cognitif", "Cutané-trophique", "Douleur", "Articulaire", "Musculaire", "Fonctionnel"], items: [
            { b: "Constat d'attitude", r: "Au lit, à peine réveillé, pantoufles fermées au pied du lit, appareils auditifs, chaise percée et déambulateur dans la chambre.", ok: true },
            { b: "Psycho-cognitif", r: "MMSE 25/30, pas toujours orienté dans le temps ; COVI 4/15 ; pas de peur de chuter.", ok: true, tests: ["mmse", "gb_covi"] },
            { b: "Cutané-trophique", r: "Grand hématome trochantérien, petits hématomes des bras, légère rougeur sacrée, tempes maigres et tibias saillants, Homans négatif.", ok: true, tests: ["gb_homans"] },
            { b: "Douleur", r: "Trochanter gauche 5/10 au repos, 7/10 à la palpation, sourde.", ok: true },
            { b: "Articulaire", r: "Hanche gauche limitée par la douleur (flexion 45°).", ok: true },
            { b: "Musculaire", r: "Amyotrophie jambes, cuisses, bras ; MF gauche 3,5/5 ; psoas et IJ hypoextensibles.", ok: true, tests: ["tu"] },
            { b: "Fonctionnel", r: "Unipodal impossible ; transferts seuls avec douleur ; Schellong négatif ; Tinetti 16/28 ; Get up and go 33 s ; handgrip 12,3 et 13,5 kg ; vitesse 0,7 m/s.", ok: true, tests: ["gb_unipodal", "gb_schellong", "gb_tinetti", "tug", "gb_handgrip", "tmw10"] },
            { b: "Lever de chaise 30 s", r: "Non réalisable : il ne se lève pas sans accoudoirs.", ok: false }
          ] },
          { type: "choix", titre: "Objectifs", consigne: "Coche les objectifs pertinents.", src: "gb_0313", items: [
            { t: "Diminuer la douleur du grand trochanter (froid, massage)", ok: true },
            { t: "Maintenir des transferts autonomes", ok: true },
            { t: "Améliorer la stabilité debout puis l'unipodal", ok: true },
            { t: "Améliorer la marche lors des demi-tours et la vitesse de marche", ok: true },
            { t: "Améliorer la force de préhension", ok: true },
            { t: "Faire un relevé du sol dès la première séance", ok: false, why: "Patient de 95 ans, douloureux, Tinetti 16 : prématuré." }
          ] },
          { type: "lecture", titre: "Points critiques", html: "<p>Le CR note « amyotrophie » alors que le quadriceps est coté 5/5, et un « Get up and go 33 s » alors que ce test n'est pas chronométré (il s'agit du TUG). Les objectifs utilisent « renforcer », verbe que les profs demandent de remplacer par « améliorer la force ». Le handgrip &lt; 15 kg et le BMI de 19,4 orientent vers une dénutrition et une sarcopénie : voir la fiche dénutrition.</p>" }
        ] },
      { id: "gb_cchu3", origine: "cours", src: ["gb_l1804"], patient: "gb_pmmeb", titre: "Mme B., 92 ans : chutes à répétition sur vertiges",
        fiche: "Mme B., 92 ans, BMI 23,7. Entrée en gériatrie le 03/05 après chutes à répétition ; retrouvée au sol par sa fille avec une plaie à la tête. Vertiges depuis quelques mois au lever rapide et aux rotations de tête. ATCD : insuffisance veineuse, hypoacousie appareillée, cataracte opérée, hyperuricémie. Asaflow, Zyloric. Scanner : hématome des tissus mous, pas d'hémorragie. Bilan ORL prévu.",
        etapes: [
          { type: "anamnese", titre: "Anamnèse", consigne: "Choisis les questions utiles.", items: [
            { q: "Quel est votre poids et votre taille ?", r: "170 cm, BMI 23,7 : bien demander pour se représenter la patiente.", p: 1 },
            { q: "Dans quelles circonstances tombez-vous ?", r: "Toujours après des vertiges, sans autre précision.", p: 1 },
            { q: "Où vivez-vous ?", r: "Seule, maison à étage aménagée en bas (lit, salle de bain, WC).", p: 1 },
            { q: "Utilisez-vous une aide technique ?", r: "Parfois une canne dehors, refuse la tribune pour ne pas « passer pour une vieille » ; ne sort plus car craint de tomber.", p: 1 },
            { q: "Quelles activités faisiez-vous ?", r: "Marche 1-2 km, tir sportif jusqu'à l'an dernier, jardin, chats, cuisine.", p: 2 },
            { q: "Mangez-vous et buvez-vous bien ?", r: "« Oubliait de manger et de boire » avant le portage des repas ; 1 L d'eau, un porto le midi.", p: 2 },
            { q: "Avez-vous des animaux ?", r: "2 chats (risque de chute à intégrer à l'éducation).", p: 2 },
            { q: "Votre objectif ?", r: "Résoudre son problème d'équilibre pour rentrer en sécurité, reprendre cuisine, jardin, tir.", p: 1 }
          ] },
          { type: "bilans", titre: "Bilans", consigne: "Choisis les bilans pertinents, dans l'ordre.", ordre: ["Constat d'attitude", "Psycho-cognitif", "Douleur", "Cutané-trophique", "Sensitif", "Articulaire fonctionnel", "Musculaire", "Fonctionnel"], items: [
            { b: "Constat d'attitude", r: "Au fauteuil, chaussures fermées, souriante, tribune dans la chambre, lunettes sur la table de nuit, appareils auditifs.", ok: true },
            { b: "Psycho-cognitif", r: "MMSE 26/30 (ergo) ; motivée, pas déprimée.", ok: true, tests: ["mmse"] },
            { b: "Douleur", r: "Aucune à l'interrogatoire : à confirmer à la palpation.", ok: true },
            { b: "Cutané-trophique", r: "Plaie suturée occipitale, hématomes visage, jambe G, avant-bras D ; peau fine et sèche ; pli cutané positif ; pas de TVP.", ok: true },
            { b: "Sensitif", r: "Utile pour vérifier qu'elle sent ses douleurs : statesthésie 9/10, pic-touche 9-10/10.", ok: true, tests: ["sensPos", "picTouche"] },
            { b: "Articulaire fonctionnel", r: "Au fauteuil en actif : amplitudes physiologiques ; extension de hanche testée plus tard (DL ou debout tenue).", ok: true },
            { b: "Musculaire", r: "Verrouillage du genou, psoas, quadriceps, IJ, triceps suraux, triceps brachiaux, grand fessier : OK.", ok: true },
            { b: "Fonctionnel", r: "Transferts autonomes ; Tinetti 18/28 sans aide ; marche plus sûre avec tribune ; 80 m ; TUG 12 s ; Romberg : déviation arrière-gauche ; 5 levers en 18 s.", ok: true, tests: ["gb_tinetti", "tug", "romberg", "gb_sts5"] },
            { b: "Fatigue détaillée", r: "Peu pertinent : elle dort bien et n'est pas plus fatiguée que d'habitude.", ok: false }
          ] },
          { type: "choix", titre: "Objectifs à court terme", consigne: "Coche les objectifs du court terme (hospitalisation).", src: "gb_l1804", items: [
            { t: "Améliorer l'équilibre debout selon les items déficitaires du Tinetti", ok: true },
            { t: "Éducation à la chute (lever la nuit, chaussures, tapis, chats, aide technique)", ok: true },
            { t: "Augmenter la distance de marche", ok: true },
            { t: "Apprendre l'utilisation de l'aide technique", ok: true },
            { t: "Éducation à l'hygiène de vie (hydratation, alimentation, alcool)", ok: true },
            { t: "Entretenir les amplitudes articulaires", ok: false, why: "« Ne pas mettre entretenir les amplitudes en géria dans le court terme » : moyen terme." },
            { t: "Relevé du sol", ok: false, why: "Les notes écrivent « pas de relevés de sol en gériatrie » (à nuancer, voir les remarques)." }
          ] },
          { type: "lecture", titre: "Moyen et long terme", html: "<p>Moyen terme : sevrage progressif de la tribune, entretien des amplitudes et de la fonction musculaire de façon fonctionnelle, endurance des membres inférieurs, reprise progressive des loisirs (tir, chats, jardin, cuisine). Long terme : entretien. Les notes insistent : pour la MSP, connaître le Tinetti, ses items et son interprétation.</p>" }
        ] }
    ]
  };
  // =====================================================================
  // FICHE 6 : DÉSADAPTATION PSYCHOMOTRICE ET SYNDROME DE GLISSEMENT
  // =====================================================================
  const dpm = {
    id: "gb_dpm", cell: "geria", titre: "Désadaptation psychomotrice (DPM) et syndrome de glissement", court: "DPM et glissement",
    statut: "Construit à partir du cours de base « Gériatrie », du cours ECHELLES-SYNDROME, du résumé géria MSP, des notes de Lise (1804 : exercices sur patiente en DPM ; 2504 : pratique simulée DPM) et du CR 24/04/2025 (post-fall syndrome, 90 ans). Le mécanisme sous-cortico-frontal est un complément hors cours.",
    resume: [
      "La DPM est une décompensation <b>globale</b> : motrice, psychologique, intellectuelle et affective. Elle est <b>pathologique</b>, ce n'est pas le vieillissement normal.",
      "Posture typique : au fauteuil, bassin glissé vers l'avant et tronc en arrière ; debout, <b>rétropulsion</b> (le patient « se jette en arrière »).",
      "Signes moteurs : hypertonie oppositionnelle, perte des réactions parachutes, marche provoquée, à petits pas, freezing, pieds collés au sol, genoux fléchis.",
      "Signes psychologiques : perte d'initiative, apathie, recherche de dépendance, anxiété, peur de tomber.",
      "Installation <b>brutale</b> (après chute, alitement, hospitalisation, infection) ou <b>progressive</b> (lésions vasculaires, démence).",
      "Lien direct avec le syndrome post-chute : la DPM en est souvent l'évolution non traitée.",
      "Rééducation : rassurer, donner confiance, partir de ce que le patient sait faire, exercices fonctionnels ; d'abord une bonne installation assise.",
      "Ordre des exercices (Mme B., notes de Lise) : fesses au fond du fauteuil, pieds rapprochés, équilibre assis vers l'avant, auto-agrandissement, attraper des objets, taper dans les mains, descendre vers le sol, transfert assis-debout avec consignes précises, marche avec tribune, équilibre debout.",
      "Syndrome de glissement : décompensation rapide après une maladie aiguë en voie de guérison, avec <b>refus de vivre</b> (anorexie, repli, mort).",
      "Glissement : pas seulement chez la personne âgée ; la privation sensorielle favorise hallucinations et confusion.",
      "Prévention du glissement : visites, revalorisation, petits défis réussis, stimulation sensorielle."
    ],
    pro: [
      { id: "def", titre: "1. Définition de la DPM", src: ["gb_gerdoc", "gb_ech", "gb_resume"], html: `
<p>La <b>désadaptation psychomotrice</b> est une décompensation des fonctions motrices et psychiques qui rend le sujet âgé incapable d'adapter sa posture et sa marche. Elle touche la personne dans sa globalité : <b>motrice, psychologique, intellectuelle et affective</b>.</p>
<p>Ce n'est <b>pas le vieillissement normal</b> : c'est un état pathologique, réversible en partie si on le prend en charge tôt.</p>
<ul>
<li>Installation <b>brutale</b> : après une chute, un alitement, une hospitalisation, une infection, une intervention, un déménagement.</li>
<li>Installation <b>progressive</b> : lésions vasculaires cérébrales, démence, polymédication, déconditionnement.</li>
</ul>
${HC("la DPM est décrite (Mourey, Manckoundia) comme une atteinte des fonctions sous-cortico-frontales, d'où les ressemblances avec un syndrome parkinsonien ou frontal (hypertonie oppositionnelle, freezing, perte des automatismes).")}` },
      { id: "clin", titre: "2. Signes cliniques", src: ["gb_gerdoc", "gb_ech", "gb_resume", "gb_l1804"], html: `
${T([
  ["Assis", "Bassin glissé vers l'avant, tronc en arrière contre le dossier, pieds en avant : le patient est « affalé » au fauteuil"],
  ["Lever", "Ne porte pas le tronc en avant, pieds trop en avant, se relève en plusieurs tentatives, part en arrière"],
  ["Debout", "Rétropulsion (projection du tronc en arrière), genoux fléchis, appui sur les talons"],
  ["Assis depuis debout", "Se laisse tomber, « se jette en arrière »"],
  ["Marche", "Provoquée (ne démarre pas seule), petits pas, freezing, pieds collés au sol, élargissement de la base"],
  ["Réactions", "Perte des réactions parachutes et des réactions d'équilibration"],
  ["Tonus", "Hypertonie oppositionnelle : résistance qui augmente quand on mobilise"]
], ["Situation", "Signes"])}
<p><b>Signes psychologiques</b> : perte d'initiative, apathie, recherche de dépendance, ralentissement, anxiété majeure et peur de tomber, parfois repli.</p>
${W("Certains supports écrivent « hypertonie appositionnelle » : le terme juste est « oppositionnelle » (opposition au mouvement imposé).")}` },
      { id: "lien", titre: "3. Lien avec le syndrome post-chute et diagnostics proches", src: ["gb_gerdoc", "gb_ech", "gb_0424"], html: `
<p>Le syndrome post-chute et la DPM forment un continuum : la peur de chuter entraîne une restriction des activités, une perte des automatismes posturaux, puis la DPM. Les deux se traitent avec la même logique : rassurer, faire réussir, répéter des situations fonctionnelles.</p>
<ul>
<li>À différencier d'un syndrome parkinsonien (tremblement de repos, amimie, traitement dopaminergique) et d'un syndrome frontal.</li>
<li>À différencier d'une simple faiblesse musculaire : ici, la force peut être correcte mais le patient n'arrive pas à organiser sa posture.</li>
<li>Au bilan psycho-cognitif : « anxiété : demander s'il y a eu une chute (post-fall syndrome) » (CR 24/04/2025).</li>
</ul>` },
      { id: "reeduc", titre: "4. Rééducation de la DPM", src: ["gb_l1804", "gb_l2504", "gb_gerdoc", "gb_0424"], html: `
<p>Principes : <b>rassurer</b>, construire la confiance, partir de ce que le patient sait faire, exercices <b>fonctionnels</b>, consignes simples et précises, montrer le mouvement (surtout si démence), toucher le patient, faire avec lui. Les profs insistent sur la coordination (travailler les deux côtés en même temps) et sur le fait de montrer en actif puis vérifier en passif.</p>
<p>Exercices proposés pour une patiente en DPM (notes de Lise, 1804) :</p>
<ol>
<li>Bien installer les fesses au fond du fauteuil.</li>
<li>Expliquer et montrer (démence) qu'il faut rapprocher les pieds du fauteuil.</li>
<li>Équilibre assis : une main devant, une main derrière, pour qu'elle comprenne qu'il faut se pencher en avant.</li>
<li>Idem avec une main sur la tête : auto-agrandissement axial actif (vers l'avant et vers le haut).</li>
<li>Aller chercher des objets dans l'espace, en descendant progressivement vers le sol (pas à la 1re séance si anxieuse ou chute vers l'avant).</li>
<li>Venir taper dans les mains du kiné en se penchant vers l'avant.</li>
<li>Progressivement, ramasser un objet en faisant glisser les mains jusqu'aux genoux puis jusqu'aux pieds.</li>
<li>Transfert assis-debout avec des consignes précises.</li>
<li>Marche avec une tribune (le patient en rétropulsion a besoin d'un appui antérieur).</li>
<li>Équilibre debout (bipodal sans appui, puis plus difficile).</li>
</ol>
<p>Pour la patiente de 90 ans en post-fall syndrome vue à J1-J2 (force 3-4 au maximum, anxiété élevée, transferts difficiles) : une partie reconditionnement et force (triple flexion actif-aidée puis freinage de la descente, moyen fessier, quadriceps sur coussin, activation du triceps sural en couché puis renforcement debout, releveurs, push-up des triceps sur la table pour les transferts) et une partie équilibre. « Avant de démarrer, il faut rassurer la patiente, tout de suite en parler à l'examen. »</p>` },
      { id: "glis", titre: "5. Le syndrome de glissement", src: ["gb_gerdoc", "gb_ech", "gb_resume"], html: `
<p>Le <b>syndrome de glissement</b> est une décompensation rapide de l'état général qui survient après une affection aiguë <b>en voie de guérison</b> (infection, chute, chirurgie, deuil). Le patient semble « se laisser mourir » : c'est un <b>refus de vivre</b>.</p>
<ul>
<li>Signes : anorexie, refus de boire et de manger, refus des soins, mutisme, repli, opposition, incontinence, grabatisation ; évolution vers la mort sans prise en charge.</li>
<li>Il ne touche pas que la personne âgée, mais elle y est la plus exposée.</li>
<li>La <b>privation sensorielle</b> (chambre isolée, lunettes ou appareils auditifs absents) favorise hallucinations et confusion.</li>
<li>Facteurs favorisants : isolement, deuil (exemple du cours : chute sur PTG chez une dame dont le mari venait de décéder), hospitalisation prolongée, perte d'autonomie brutale.</li>
</ul>
<p><b>Prévention et prise en charge</b> : visites de la famille, revalorisation du patient, petits défis réussis, stimulation sensorielle (lunettes, appareils auditifs, lumière, radio, sortir de la chambre), participation aux décisions, lever précoce. Le kiné est en première ligne : il voit le patient tous les jours et repère tôt le refus.</p>` }
    ],
    qcm: [
      q("dp1", "def", "La désadaptation psychomotrice touche le patient sur le plan (plusieurs réponses) :", ["Moteur", "Psychologique", "Intellectuel et affectif"], ["Uniquement cutané", "Uniquement respiratoire"], "gb_gerdoc"),
      q("dp2", "def", "La DPM est :", ["Un état pathologique, pas le vieillissement normal"], ["Le vieillissement normal", "Une maladie génétique", "Une forme de sclérose en plaques"], "gb_gerdoc"),
      q("dp3", "def", "Installation brutale de la DPM (plusieurs réponses) :", ["Après une chute", "Après un alitement ou une hospitalisation"], ["Après des années de sport", "Après un traitement par vitamine D"], "gb_gerdoc"),
      q("dp4", "def", "Installation progressive de la DPM :", ["Lésions vasculaires cérébrales, démence"], ["Fracture du poignet", "Entorse de cheville", "Grippe de 3 jours"], "gb_gerdoc"),
      q("dp5", "def", "Le mécanisme de la DPM décrit hors cours est :", ["Une atteinte sous-cortico-frontale"], ["Une atteinte médullaire", "Une atteinte du nerf sciatique", "Une atteinte cérébelleuse pure"], "gb_hors"),
      q("dp6", "clin", "Au fauteuil, le patient en DPM :", ["A le bassin glissé vers l'avant et le tronc en arrière"], ["Est penché en avant, mains sur les genoux", "Est parfaitement droit", "Est assis en tailleur"], "gb_gerdoc"),
      q("dp7", "clin", "Debout, le signe majeur de la DPM est :", ["La rétropulsion"], ["L'antépulsion", "Le genu recurvatum", "La scoliose"], "gb_gerdoc"),
      q("dp8", "clin", "Lors du passage debout-assis, le patient en DPM :", ["Se jette en arrière"], ["Freine parfaitement la descente", "S'assoit en tailleur", "Tourne sur lui-même"], "gb_gerdoc"),
      q("dp9", "clin", "L'hypertonie de la DPM est :", ["Oppositionnelle"], ["Appositionnelle", "Spastique pyramidale", "Flasque"], "gb_gerdoc", "« Appositionnelle » est une coquille d'un support."),
      q("dp10", "clin", "Signes de marche de la DPM (plusieurs réponses) :", ["Marche provoquée", "Petits pas", "Freezing"], ["Grande enjambée", "Marche en steppage"], "gb_gerdoc"),
      q("dp11", "clin", "En DPM, les réactions parachutes sont :", ["Perdues"], ["Exagérées", "Normales", "Inversées"], "gb_gerdoc"),
      q("dp12", "clin", "Signes psychologiques de la DPM (plusieurs réponses) :", ["Perte d'initiative", "Apathie", "Recherche de dépendance"], ["Euphorie", "Hyperactivité"], "gb_gerdoc"),
      q("dp13", "clin", "Au lever, le patient en DPM (plusieurs réponses) :", ["Ne porte pas le tronc en avant", "Laisse ses pieds trop en avant"], ["Se lève d'un seul coup sans aide", "Recule les pieds sous la chaise spontanément"], "gb_gerdoc"),
      q("dp14", "clin", "Debout, les genoux du patient en DPM sont souvent :", ["Fléchis, avec appui sur les talons"], ["En recurvatum", "Verrouillés en hyperextension", "En varus extrême"], "gb_gerdoc"),
      q("dp15", "lien", "Le syndrome post-chute non traité évolue vers :", ["La DPM"], ["Le syndrome de Guillain-Barré", "La sclérose latérale", "L'hémiplégie"], "gb_gerdoc"),
      q("dp16", "lien", "Diagnostic à différencier de la DPM :", ["Un syndrome parkinsonien"], ["Une entorse", "Une tendinopathie", "Une épicondylite"], "gb_gerdoc"),
      q("dp17", "lien", "Au bilan psycho-cognitif, une anxiété doit faire demander :", ["S'il y a eu une chute (post-fall syndrome)"], ["S'il fume", "S'il a des enfants", "S'il conduit"], "gb_0424"),
      q("dp18", "lien", "En DPM, la force musculaire peut être :", ["Correcte, mais le patient n'organise plus sa posture"], ["Toujours à 0/5", "Toujours supérieure à la normale", "Non évaluable par principe"], "gb_gerdoc"),
      q("dp19", "reeduc", "Premier principe de la rééducation de la DPM :", ["Rassurer et donner confiance"], ["Faire marcher vite et loin", "Faire un relevé du sol", "Étirer les ischio-jambiers"], "gb_gerdoc"),
      q("dp20", "reeduc", "Première étape de l'installation de la patiente en DPM :", ["Bien mettre les fesses au fond du fauteuil"], ["La faire marcher sans aide", "Lui faire faire un unipodal", "La coucher sur le dos strict"], "gb_l1804"),
      q("dp21", "reeduc", "Pourquoi rapprocher les pieds du fauteuil avant le lever ?", ["Pour placer le centre de gravité au-dessus des pieds et lutter contre la rétropulsion"], ["Pour étirer le triceps sural", "Pour tester la sensibilité", "Pour mesurer la taille"], "gb_l1804"),
      q("dp22", "reeduc", "Pourquoi « montrer » les exercices à la patiente démente ?", ["Elle comprend mieux par l'imitation que par la consigne verbale"], ["Pour la fatiguer", "Ce n'est pas utile", "Pour remplir le temps"], "gb_l1804"),
      q("dp23", "reeduc", "Une main devant et une main derrière en position assise sert à :", ["Faire comprendre qu'il faut se pencher vers l'avant"], ["Mesurer la cyphose", "Tester le Romberg", "Masser le dos"], "gb_l1804"),
      q("dp24", "reeduc", "Une main sur la tête pendant l'équilibre assis travaille :", ["L'auto-agrandissement axial actif"], ["La rotation cervicale", "La force du deltoïde", "La respiration"], "gb_l1804"),
      q("dp25", "reeduc", "Aller chercher des objets vers le sol n'est pas proposé à la 1re séance si :", ["La patiente est anxieuse ou a chuté vers l'avant"], ["Elle porte des lunettes", "Elle a un MMSE de 30", "Elle a déjà mangé"], "gb_l1804"),
      q("dp26", "reeduc", "Pour la marche du patient en rétropulsion, on choisit :", ["Une tribune (appui antérieur)"], ["Une canne en arrière", "Aucune aide, pour le stimuler", "Des béquilles axillaires"], "gb_l1804"),
      q("dp27", "reeduc", "Ordre correct dans la progression DPM :", ["Installation assise, équilibre assis, assis-debout, marche avec tribune, équilibre debout"], ["Équilibre debout, marche, installation assise", "Marche, relevé du sol, assis", "Unipodal, bipodal, assis"], "gb_l1804"),
      q("dp28", "reeduc", "Pour la pratique simulée DPM (80 ans), les profs insistent sur (plusieurs réponses) :", ["Montrer en actif puis vérifier en passif", "La coordination (les deux côtés en même temps)", "Toucher le patient et expliquer les consignes"], ["Ne jamais parler au patient"], "gb_l2504"),
      q("dp29", "reeduc", "Patiente de 90 ans en post-fall syndrome à J1-J2 : à dire d'emblée à l'examen :", ["Qu'on va la rassurer et la stimuler"], ["Qu'on va la faire courir", "Qu'elle doit rester au lit", "Qu'on ne peut rien faire"], "gb_0424"),
      q("dp30", "reeduc", "Triceps sural en décubitus dorsal chez cette patiente : on dit qu'on…", ["l'active, puis on le renforce debout en charge"], ["le renforce au maximum couché", "l'étire uniquement", "le laisse de côté"], "gb_0424"),
      q("dp31", "reeduc", "Pour préparer les transferts, on travaille les triceps brachiaux par :", ["Des push-up assis sur la table, appui des poignets"], ["Des tractions à la barre", "Un développé couché lourd", "Rien"], "gb_0424"),
      q("dp32", "reeduc", "Triple flexion chez la patiente très faible :", ["D'abord actif-aidée, puis avec la pesanteur en freinant la descente"], ["Directement contre forte résistance", "Uniquement en passif", "Interdite"], "gb_0424"),
      q("dp33", "glis", "Le syndrome de glissement survient :", ["Après une affection aiguë en voie de guérison"], ["Pendant une course à pied", "Uniquement à la naissance", "Avant toute maladie"], "gb_gerdoc"),
      q("dp34", "glis", "Le cœur du syndrome de glissement est :", ["Un refus de vivre"], ["Une fracture", "Une hyperactivité", "Une euphorie"], "gb_gerdoc"),
      q("dp35", "glis", "Signes du syndrome de glissement (plusieurs réponses) :", ["Anorexie", "Repli et refus des soins"], ["Augmentation de l'appétit", "Désir de sortir tous les jours"], "gb_gerdoc"),
      q("dp36", "glis", "Le syndrome de glissement touche :", ["Surtout la personne âgée, mais pas uniquement"], ["Uniquement les enfants", "Uniquement les sportifs", "Uniquement les hommes"], "gb_gerdoc"),
      q("dp37", "glis", "La privation sensorielle favorise :", ["Hallucinations et confusion"], ["Une meilleure mémoire", "Une hypertension", "Une fracture"], "gb_gerdoc"),
      q("dp38", "glis", "Prévention du syndrome de glissement (plusieurs réponses) :", ["Visites de la famille", "Petits défis réussis", "Stimulation sensorielle"], ["Isoler le patient dans le calme total", "Le laisser au lit"], "gb_gerdoc"),
      q("dp39", "glis", "Pourquoi le kiné est-il bien placé pour repérer un glissement ?", ["Il voit le patient tous les jours et note le refus de bouger et de manger"], ["Il prescrit les antidépresseurs", "Il fait les prises de sang", "Il pose le diagnostic médical"], "gb_gerdoc"),
      q("dp40", "glis", "Facteur favorisant le glissement cité dans un cas du cours :", ["Le décès récent du mari"], ["Un voyage à l'étranger", "Une promotion", "Une nouvelle voiture"], "gb_1219"),
      q("dp41", "glis", "Lunettes et appareils auditifs non portés à l'hôpital :", ["Augmentent la privation sensorielle et le risque de confusion"], ["Sont sans importance", "Protègent du glissement", "Améliorent l'équilibre"], "gb_gerdoc"),
      q("dp42", "def", "La DPM est réversible :", ["En partie, surtout si la prise en charge est précoce"], ["Jamais", "Toujours en 24 h", "Seulement par chirurgie"], "gb_gerdoc")
    ],
    patients: [
      { id: "gb_pdpm", nom: "Patiente en désadaptation psychomotrice, démente (pratique des notes de Lise, 1804)", origine: "cours", src: "gb_l1804", desc: "Patiente démente affalée au fauteuil, bassin vers l'avant, tronc en arrière ; en rétropulsion au lever, se jette en arrière à l'assise. Besoin de démonstration pour chaque consigne.", attrs: { flexion: true, petitsPas: true, freezing: true, aide: "deamb", anxiete: true } },
      { id: "gb_ppf90", nom: "Patiente de 90 ans · post-fall syndrome vue à J1-J2 (CR 24/04/2025)", origine: "cours", src: "gb_0424", desc: "Force 3 à 4/5 au maximum, anxiété élevée, transferts difficiles après une chute. À rassurer avant tout.", attrs: { anxiete: true, fatigue: true, chute: true, aide: "deamb" } },
      { id: "gb_pglis", nom: "Mme T., 87 ans · glissement après pneumonie (cas inventé)", origine: "invente", src: "gb_gerdoc", desc: "Pneumonie guérie, mais refuse de manger, de se lever et de voir sa famille ; reste au lit les yeux fermés, appareils auditifs dans le tiroir.", attrs: { fatigue: true, escarre: ["sacrum", "talonD", "talonG"] } }
    ],
    cas: [
      { id: "gb_cdpm1", origine: "cours", src: ["gb_l1804"], patient: "gb_pdpm", titre: "Pratique : améliorer l'équilibre d'une patiente en DPM",
        fiche: "Patiente démente en désadaptation psychomotrice, affalée au fauteuil, en rétropulsion. Objectif de la pratique : amélioration de l'équilibre. Tu as 10 minutes de pratique devant le jury.",
        etapes: [
          { type: "choix", titre: "Premiers gestes", consigne: "Coche ce que tu fais en premier.", src: "gb_l1804", items: [
            { t: "Installer les fesses au fond du fauteuil", ok: true },
            { t: "Montrer qu'il faut rapprocher les pieds du fauteuil", ok: true },
            { t: "Équilibre assis : une main devant, une main derrière pour la pencher en avant", ok: true },
            { t: "La mettre debout sans aide technique pour tester sa rétropulsion", ok: false, why: "Dangereux : on part d'une bonne installation assise." },
            { t: "Commencer par un relevé du sol", ok: false, why: "Pas adapté à une patiente en DPM au début de la prise en charge." }
          ] },
          { type: "choix", titre: "Progression", consigne: "Coche les étapes suivantes correctes.", src: "gb_l1804", items: [
            { t: "Auto-agrandissement axial avec une main sur la tête", ok: true },
            { t: "Aller chercher des objets dans l'espace, en descendant progressivement vers le sol", ok: true },
            { t: "Taper dans les mains du kiné en se penchant vers l'avant", ok: true },
            { t: "Transfert assis-debout avec consignes précises", ok: true },
            { t: "Marche avec tribune", ok: true },
            { t: "Marche avec une canne tenue en arrière du corps", ok: false, why: "La rétropulsion demande un appui antérieur : tribune." }
          ] },
          { type: "lecture", titre: "À retenir", html: "<p>Chez la patiente en DPM, on commence <b>toujours</b> par l'installation assise et l'équilibre assis vers l'avant. On montre chaque mouvement (démence), on donne des consignes très précises au lever, et on termine par la marche avec une tribune puis l'équilibre debout.</p>" }
        ] },
      { id: "gb_cdpm2", origine: "cours", src: ["gb_0424"], patient: "gb_ppf90", titre: "Patiente de 90 ans en post-fall syndrome (pratique simulée)",
        fiche: "Patiente de 90 ans, vue à J1-J2 après une chute. Musculaire 3 à 4/5 au maximum, anxiété élevée, transferts difficiles. Montre ton traitement.",
        etapes: [
          { type: "choix", titre: "Traitement", consigne: "Coche les éléments attendus par les profs.", src: "gb_0424", items: [
            { t: "Dire d'emblée qu'on va la rassurer et la stimuler", ok: true },
            { t: "Triple flexion actif-aidée puis avec la pesanteur en freinant la descente", ok: true },
            { t: "Moyen fessier jambe tendue avec support au pied", ok: true },
            { t: "Quadriceps : coussin sous la cuisse et tendre le genou", ok: true },
            { t: "Activer le triceps sural en couché, le renforcer debout plus tard", ok: true },
            { t: "Push-up sur la table pour préparer les transferts", ok: true },
            { t: "Couché sur le dos strict pour tous les exercices", ok: false, why: "« Couché sur le dos strict à éviter en gériatrie, relever un peu le dossier. »" },
            { t: "Renforcer au maximum le triceps sural en couché", ok: false, why: "En DD, on dit qu'on l'active ; le renforcement se fait en charge." }
          ] },
          { type: "lecture", titre: "Remarques du CR", html: "<p>« Faire une partie reconditionnement, amélioration de la force et une partie équilibre. » Mettre du rythme, enchaîner sans réfléchir, garder les pieds au sol quand le patient est assis sur la table, planifier les groupes musculaires de la hanche à la cheville pour ne pas en oublier.</p>" }
        ] },
      { id: "gb_cglis1", origine: "invente", src: ["gb_gerdoc", "gb_ech"], patient: "gb_pglis", titre: "Mme T., 87 ans : repérer un syndrome de glissement",
        fiche: "Mme T., 87 ans, hospitalisée 3 semaines pour une pneumonie, guérie selon le médecin. Depuis 5 jours, refuse ses repas, ne veut plus se lever, ne répond presque plus. Ses appareils auditifs sont dans le tiroir.",
        etapes: [
          { type: "anamnese", titre: "Recueil", consigne: "Choisis les informations utiles à demander à l'équipe.", items: [
            { q: "Depuis quand refuse-t-elle de manger et de boire ?", r: "5 jours ; elle a perdu 2 kg.", p: 1 },
            { q: "Reçoit-elle des visites ?", r: "Sa fille vit loin, plus de visites depuis 10 jours.", p: 1 },
            { q: "Porte-t-elle ses lunettes et appareils auditifs ?", r: "Non, ils sont rangés.", p: 1 },
            { q: "Comment était-elle avant l'hospitalisation ?", r: "Autonome avec une canne, faisait ses courses.", p: 1 },
            { q: "Quel est son groupe sanguin ?", r: "Inutile pour le kiné.", p: 3 }
          ] },
          { type: "choix", titre: "Actions", consigne: "Coche les actions pertinentes.", src: "gb_gerdoc", items: [
            { t: "Signaler rapidement au médecin et à l'équipe", ok: true },
            { t: "Remettre lunettes et appareils auditifs, ouvrir les volets, la sortir de la chambre", ok: true },
            { t: "Proposer de petits défis réussis (s'asseoir au bord du lit, faire quelques pas)", ok: true },
            { t: "Encourager les visites et les appels de la famille", ok: true },
            { t: "Prévenir les complications de l'alitement (escarres, positionnement)", ok: true },
            { t: "La laisser se reposer au lit jusqu'à ce qu'elle redemande à bouger", ok: false, why: "C'est le mécanisme même du glissement : il faut agir vite." }
          ] },
          { type: "lecture", titre: "À retenir", html: "<p>Une décompensation rapide, avec refus de manger et de bouger, <b>après</b> une maladie qui guérit, doit faire penser au syndrome de glissement. C'est une urgence gériatrique. La stimulation sensorielle et la revalorisation font partie du traitement.</p>" }
        ] }
    ]
  };
  // =====================================================================
  // FICHE 7 : SYNDROME D'IMMOBILISATION ET ALITEMENT
  // =====================================================================
  const immob = {
    id: "gb_immob", cell: "geria", titre: "Syndrome d'immobilisation, alitement et prévention des escarres", court: "Immobilisation",
    statut: "Construit à partir du cours de base « Gériatrie » (alitement), du cours ECHELLES-SYNDROME, du résumé géria MSP et de BILANS GÉRIA. Les échelles Norton et Braden ne sont que citées dans tes cours : leurs cotations sont des compléments hors cours.",
    resume: [
      "L'alitement est à la fois une <b>conséquence</b> (maladie, chute, douleur) et une <b>cause</b> de pathologie chez la personne âgée.",
      "56 % des alitements ont une cause médicale.",
      "Cutané : <b>escarres</b> (sacrum, talons, trochanters, ischions) ; changer de position toutes les 3 heures.",
      "Cardiovasculaire : travail cardiaque +30 %, <b>hypotension orthostatique</b> (baroréflexe déconditionné), <b>thrombo-embolie</b> (TVP, embolie pulmonaire).",
      "Respiratoire : baisse du volume courant, stase des sécrétions, infection, insuffisance respiratoire.",
      "Digestif : reflux, constipation, anorexie. Urinaire : stase, infections, incontinence.",
      "Ostéo-musculaire : amyotrophie, rétractions capsulaires, ostéoporose, perte des réflexes posturaux, troubles praxiques.",
      "Métabolique : perte de poids, déshydratation, intolérance au glucose. Psychologique : dépression, confusion, glissement.",
      "Kiné : lever précoce, verticalisation progressive avec surveillance de la TA, mobilisation, kiné respiratoire, positionnements, prévention TVP.",
      "Hors cours : Norton (≤ 14 risque) et Braden (≤ 18 risque) évaluent le risque d'escarre ; plus le score est bas, plus le risque est grand."
    ],
    pro: [
      { id: "def", titre: "1. L'alitement, cause et conséquence", src: ["gb_gerdoc", "gb_ech", "gb_resume"], html: `
<p>Chez la personne âgée, l'alitement est un cercle vicieux : il est la <b>conséquence</b> d'une maladie, d'une chute ou d'une douleur, et il devient lui-même la <b>cause</b> de nouvelles pathologies (syndrome d'immobilisation). 56 % des alitements ont une cause médicale.</p>
<p>Quelques jours suffisent pour perdre de la force et de l'endurance ; le temps de récupération est beaucoup plus long que la durée d'alitement. D'où l'importance du <b>lever précoce</b>.</p>
${HC("on cite souvent une perte de 1 à 5 % de force musculaire par jour d'alitement strict ; chez la personne âgée, une semaine d'alitement peut demander plusieurs semaines de récupération.")}` },
      { id: "compl", titre: "2. Complications par système", src: ["gb_gerdoc", "gb_ech", "gb_resume"], html: `
${T([
  ["Cutané", "Escarres (sacrum, talons, trochanters, ischions, coudes, occiput), macération"],
  ["Cardiovasculaire", "Travail cardiaque augmenté de 30 %, hypotension orthostatique (barorécepteurs déconditionnés), thrombo-embolie veineuse"],
  ["Respiratoire", "Baisse du volume courant, stase des sécrétions, infections (pneumopathie), insuffisance respiratoire"],
  ["Digestif", "Reflux, constipation (fécalome), anorexie"],
  ["Urinaire", "Stase, infections, incontinence, rétention"],
  ["Ostéo-musculaire", "Amyotrophie, rétractions capsulaires et tendineuses (flessum de hanche et de genou, équin), ostéoporose, perte des réflexes posturaux, troubles praxiques"],
  ["Métabolique", "Perte de poids, déshydratation, intolérance au glucose"],
  ["Psychologique", "Dépression, confusion, perte de repères, syndrome de glissement"]
], ["Système", "Complications"])}` },
      { id: "escarre", titre: "3. Escarres : mécanisme, zones, prévention", src: ["gb_gerdoc", "gb_bilg", "gb_hors"], html: `
<p>L'escarre est une lésion ischémique de la peau et des tissus sous-jacents due à une pression prolongée entre un plan osseux et un support. Le cisaillement, la friction, l'humidité (incontinence) et la dénutrition l'aggravent.</p>
<ul>
<li>Zones à risque en décubitus dorsal : sacrum, talons, occiput, coudes, omoplates. En décubitus latéral : trochanter, malléole externe, genou. Au fauteuil : ischions, sacrum.</li>
<li>Prévention : changer de position toutes les 3 heures (cours), matelas et coussins adaptés, décharge des talons, peau propre et sèche, nutrition et hydratation, lever.</li>
<li>Au bilan cutané-trophique : formuler correctement la question (« Avez-vous des rougeurs ou des plaies aux points d'appui ? ») et regarder sacrum et talons chez le patient alité.</li>
</ul>
${HC("stade 1 : rougeur qui ne blanchit pas à la pression ; stade 2 : phlyctène ou perte partielle du derme ; stade 3 : perte complète de la peau ; stade 4 : atteinte du muscle, de l'os ou du tendon (classification NPUAP).")}
${HC("Norton : 5 items (état général, état mental, activité, mobilité, incontinence) cotés de 1 à 4, total 5 à 20, risque si ≤ 14. Braden : 6 items (perception sensorielle, humidité, activité, mobilité, nutrition, friction et cisaillement), total 6 à 23, risque si ≤ 18.")}
${W("Un support présente Norton comme une échelle d'évaluation et Braden comme une échelle de prédiction : les deux sont en fait des échelles de prédiction du risque d'escarre.")}` },
      { id: "cv", titre: "4. Hypotension orthostatique et thrombose", src: ["gb_gerdoc", "gb_bilg", "gb_transf"], html: `
<p><b>Hypotension orthostatique</b> : après alitement, le baroréflexe est déconditionné ; au lever, la TA chute, avec vertiges, voile noir, malaise, chute. Test : Schellong (TA couché, puis debout à 1, 3 et 5 minutes ; positif si baisse de 20 mmHg de systolique ou 10 mmHg de diastolique).</p>
<p>Conseils : verticalisation progressive (dossier relevé, assis jambes pendantes quelques minutes, puis debout), mouvements des chevilles avant de se lever, bas de contention si prescrits, hydratation, se rasseoir si malaise.</p>
<p><b>Thrombose veineuse profonde</b> : à rechercher si alitement et trouble circulatoire (douleur du mollet, chaleur, œdème unilatéral, signe de Homans, ballant du mollet diminué). Une TVP suspectée contre-indique massage et mobilisation du membre jusqu'à avis médical (risque d'embolie pulmonaire).</p>
${HC("le score de Wells estime la probabilité clinique de TVP ; le signe de Homans seul est peu fiable.")}` },
      { id: "kine", titre: "5. Rôle du kiné face à l'immobilisation", src: ["gb_gerdoc", "gb_bilg", "gb_resume"], html: `
<ul>
<li><b>Lever précoce</b> et verticalisation progressive, sous surveillance de la TA et de la tolérance.</li>
<li>Mobilisations passives puis actives, postures contre les rétractions (extension de hanche et de genou, flexion dorsale de cheville).</li>
<li>Renforcement fonctionnel global, travail des transferts et de l'équilibre assis.</li>
<li>Kiné respiratoire : ventilation dirigée, désencombrement, positionnement (dossier relevé, éviter le décubitus strict).</li>
<li>Prévention des escarres : positionnements, décharge des talons, éducation de l'équipe et de la famille.</li>
<li>Prévention de la TVP : mouvements de chevilles, marche dès que possible.</li>
<li>Stimulation psychologique : buts concrets, revalorisation, prévention du glissement.</li>
</ul>` }
    ],
    qcm: [
      q("im1", "def", "L'alitement chez la personne âgée est :", ["À la fois une conséquence et une cause de pathologie"], ["Toujours bénéfique", "Sans conséquence", "Uniquement une conséquence"], "gb_gerdoc"),
      q("im2", "def", "Part des alitements d'origine médicale :", ["56 %"], ["5 %", "95 %", "25 %"], "gb_gerdoc"),
      q("im3", "def", "Pourquoi insister sur le lever précoce ?", ["La récupération est beaucoup plus longue que la durée de l'alitement"], ["Pour libérer le lit", "Pour fatiguer le patient", "Il n'y a pas de raison"], "gb_gerdoc"),
      q("im4", "compl", "Le travail cardiaque en alitement augmente d'environ :", ["30 %"], ["3 %", "100 %", "0 %"], "gb_gerdoc"),
      q("im5", "compl", "Complications respiratoires de l'alitement (plusieurs réponses) :", ["Baisse du volume courant", "Stase des sécrétions", "Pneumopathie"], ["Hyperventilation chronique", "Augmentation de la capacité vitale"], "gb_gerdoc"),
      q("im6", "compl", "Complications digestives de l'alitement (plusieurs réponses) :", ["Constipation", "Reflux", "Anorexie"], ["Diarrhée systématique", "Hyperphagie"], "gb_gerdoc"),
      q("im7", "compl", "Complications urinaires de l'alitement (plusieurs réponses) :", ["Stase et infections", "Incontinence"], ["Polyurie systématique", "Calculs rénaux de cholestérol"], "gb_gerdoc"),
      q("im8", "compl", "Complications ostéo-musculaires (plusieurs réponses) :", ["Amyotrophie", "Ostéoporose", "Rétractions capsulaires"], ["Hypertrophie musculaire", "Augmentation de la densité osseuse"], "gb_gerdoc"),
      q("im9", "compl", "Complications métaboliques (plusieurs réponses) :", ["Déshydratation", "Intolérance au glucose", "Perte de poids"], ["Hypercholestérolémie aiguë", "Prise de muscle"], "gb_gerdoc"),
      q("im10", "compl", "Complication psychologique grave de l'alitement :", ["Le syndrome de glissement"], ["L'euphorie", "L'hyperactivité", "La mégalomanie"], "gb_gerdoc"),
      q("im11", "compl", "La perte des réflexes posturaux et les troubles praxiques après alitement favorisent :", ["Les chutes au lever et à la marche"], ["La course", "La guérison rapide", "Une meilleure posture"], "gb_gerdoc"),
      q("im12", "compl", "Rétractions typiques de l'alité :", ["Flessum de hanche et de genou, équin de cheville"], ["Recurvatum de genou", "Hyperextension de hanche", "Valgus de coude"], "gb_gerdoc"),
      q("im13", "escarre", "Une escarre est due à :", ["Une pression prolongée entre un plan osseux et un support"], ["Une brûlure solaire", "Une allergie", "Une infection virale"], "gb_gerdoc"),
      q("im14", "escarre", "Fréquence de changement de position enseignée :", ["Toutes les 3 heures"], ["Toutes les 12 heures", "Une fois par jour", "Toutes les 10 minutes"], "gb_gerdoc"),
      q("im15", "escarre", "Zones à risque en décubitus dorsal (plusieurs réponses) :", ["Sacrum", "Talons", "Occiput"], ["Malléole externe", "Genou face latérale"], "gb_gerdoc"),
      q("im16", "escarre", "Zone à risque en décubitus latéral :", ["Trochanter"], ["Sacrum", "Occiput", "Omoplate"], "gb_gerdoc"),
      q("im17", "escarre", "Facteurs aggravants de l'escarre (plusieurs réponses) :", ["Cisaillement et friction", "Humidité (incontinence)", "Dénutrition"], ["Hydratation correcte", "Lever quotidien"], "gb_gerdoc"),
      q("im18", "escarre", "Stade 1 de l'escarre (hors cours) :", ["Rougeur qui ne blanchit pas à la pression"], ["Atteinte de l'os", "Plaie profonde", "Phlyctène"], "gb_hors"),
      q("im19", "escarre", "Norton (hors cours) : score total et seuil :", ["5 à 20, risque si ≤ 14"], ["0 à 100, risque si &lt; 90", "6 à 23, risque si ≤ 18", "0 à 28, risque si &lt; 19"], "gb_hors"),
      q("im20", "escarre", "Braden (hors cours) : score total et seuil :", ["6 à 23, risque si ≤ 18"], ["5 à 20, risque si ≤ 14", "0 à 30, risque si &lt; 24", "0 à 56, risque si &lt; 45"], "gb_hors"),
      q("im21", "escarre", "Items de la Braden (plusieurs réponses, hors cours) :", ["Humidité", "Nutrition", "Friction et cisaillement"], ["Mémoire des 3 mots", "Vitesse de marche"], "gb_hors"),
      q("im22", "escarre", "Norton et Braden sont :", ["Deux échelles de prédiction du risque d'escarre"], ["Deux échelles de dépression", "Deux tests d'équilibre", "Deux tests de mémoire"], "gb_hors"),
      q("im23", "cv", "Mécanisme de l'hypotension orthostatique après alitement :", ["Déconditionnement des barorécepteurs"], ["Excès de sel", "Hypertrophie cardiaque", "Hyperhydratation"], "gb_gerdoc"),
      q("im24", "cv", "Signes d'hypotension orthostatique au lever (plusieurs réponses) :", ["Vertiges", "Voile noir", "Malaise"], ["Hypertension", "Toux grasse"], "gb_gerdoc"),
      q("im25", "cv", "Verticalisation progressive correcte :", ["Dossier relevé, assis jambes pendantes quelques minutes, puis debout"], ["Debout directement depuis le décubitus", "Debout après 30 min de position tête en bas", "Jamais de verticalisation"], "gb_transf"),
      q("im26", "cv", "Avant de se lever, on conseille :", ["Des mouvements des chevilles (pompe musculaire)"], ["De retenir sa respiration", "De boire un café fort", "De se lever le plus vite possible"], "gb_transf"),
      q("im27", "cv", "Signes évoquant une TVP (plusieurs réponses) :", ["Douleur du mollet", "Œdème unilatéral", "Chaleur locale"], ["Pâleur bilatérale des orteils", "Douleur de l'épaule"], "gb_bilg"),
      q("im28", "cv", "Si une TVP est suspectée :", ["Pas de massage ni de mobilisation du membre jusqu'à avis médical"], ["Masser fort le mollet", "Faire marcher 1 km", "Appliquer du chaud"], "gb_bilg"),
      q("im29", "cv", "Le signe de Homans (hors cours) :", ["Est peu fiable seul"], ["Confirme toujours une TVP", "Est un test d'équilibre", "Mesure la TA"], "gb_hors"),
      q("im30", "kine", "Actions du kiné face à l'immobilisation (plusieurs réponses) :", ["Lever précoce", "Positionnements contre les escarres", "Kiné respiratoire"], ["Interdire le fauteuil", "Laisser en décubitus strict"], "gb_gerdoc"),
      q("im31", "kine", "Position à éviter en gériatrie pour les exercices :", ["Le couché sur le dos strict (relever un peu le dossier)"], ["L'assis au fauteuil", "L'assis bord de table pieds au sol", "Le debout avec appui"], "gb_0424"),
      q("im32", "kine", "Postures utiles contre les rétractions de l'alité (plusieurs réponses) :", ["Extension de hanche", "Flexion dorsale de cheville"], ["Flexion de genou maintenue sous coussin toute la nuit", "Équin maintenu"], "gb_gerdoc"),
      q("im33", "kine", "Prévention de la TVP par le kiné :", ["Mouvements de chevilles et marche dès que possible"], ["Repos strict", "Massage profond du mollet", "Chaleur sur le mollet"], "gb_gerdoc")
    ],
    patients: [
      { id: "gb_palit", nom: "M. G., 84 ans · alité 3 semaines après une infection urinaire (cas inventé)", origine: "invente", src: "gb_gerdoc", desc: "Alité depuis 3 semaines, rougeur sacrée et talons rouges, flessum de hanche débutant, vertiges au premier lever, constipé, mange peu.", attrs: { fatigue: true, escarre: ["sacrum", "talonD", "talonG"], vertige: true } }
    ],
    cas: [
      { id: "gb_cim1", origine: "invente", src: ["gb_gerdoc", "gb_bilg"], patient: "gb_palit", titre: "M. G., 84 ans : premier lever après 3 semaines d'alitement",
        fiche: "M. G., 84 ans, hospitalisé pour une pyélonéphrite, alité 3 semaines. Avant : marche avec une canne en appartement. Le médecin autorise le lever. Sous antihypertenseur.",
        etapes: [
          { type: "bilans", titre: "Bilans", consigne: "Choisis les bilans pertinents, dans l'ordre.", ordre: ["Constat d'attitude", "Psycho-cognitif", "Cutané-trophique", "Circulatoire (TVP)", "Respiratoire au repos", "Articulaire fonctionnel", "Musculaire", "Fonctionnel"], items: [
            { b: "Constat d'attitude", r: "Au lit, en décubitus, bas de contention, faciès fatigué.", ok: true },
            { b: "Psycho-cognitif", r: "Orienté, un peu ralenti, peu motivé.", ok: true, tests: ["mmse"] },
            { b: "Cutané-trophique", r: "Rougeur sacrée qui ne blanchit pas (stade 1), talons rouges ; Norton 12.", ok: true, tests: ["gb_norton"] },
            { b: "Circulatoire (TVP)", r: "Mollets souples, pas d'œdème unilatéral.", ok: true, tests: ["gb_homans"] },
            { b: "Respiratoire au repos", r: "SpO2 95 %, encombrement léger aux bases.", ok: true },
            { b: "Articulaire fonctionnel", r: "Flessum de hanche de 10° des deux côtés, flexion dorsale limitée.", ok: true },
            { b: "Musculaire", r: "Verrouillage du genou faible, triceps faibles pour pousser sur les accoudoirs.", ok: true, tests: ["tu"] },
            { b: "Fonctionnel", r: "Transferts avec aide, Schellong positif (-25 mmHg à 1 min), équilibre assis instable.", ok: true, tests: ["gb_schellong"] },
            { b: "6MWT", r: "Impossible et dangereux au premier lever.", ok: false }
          ] },
          { type: "choix", titre: "Objectifs du court terme", consigne: "Coche les objectifs prioritaires.", src: "gb_gerdoc", items: [
            { t: "Prévenir les escarres (positionnements, décharge des talons, éducation de l'équipe)", ok: true },
            { t: "Verticaliser progressivement en surveillant la TA", ok: true },
            { t: "Améliorer l'équilibre assis et sécuriser les transferts", ok: true },
            { t: "Améliorer la ventilation et désencombrer", ok: true },
            { t: "Lutter contre le flessum de hanche (postures)", ok: true },
            { t: "Escaliers dès le premier jour", ok: false, why: "Hiérarchiser : d'abord verticalisation, transferts, équilibre." }
          ] },
          { type: "lecture", titre: "À retenir", html: "<p>Après un alitement, le premier lever se prépare : verticalisation progressive, mouvements des chevilles, TA surveillée (Schellong). Les complications cutanées, respiratoires, circulatoires et ostéo-musculaires guident les objectifs. Le kiné prévient aussi le glissement en donnant des buts concrets.</p>" }
        ] }
    ]
  };
  // =====================================================================
  // FICHE 8 : DÉNUTRITION ET SARCOPÉNIE
  // =====================================================================
  const denut = {
    id: "gb_denut", cell: "geria", titre: "Dénutrition et sarcopénie de la personne âgée", court: "Dénutrition, sarcopénie",
    statut: "Construit à partir du cours de base « Gériatrie », du cours ECHELLES-SYNDROME, du résumé géria MSP, de BILANS GÉRIA et des cas (Hugo, CR 13/03/2025). La définition de la sarcopénie vient du cours ARTHROSE. Les critères HAS 2021, EWGSOP2 et le MNA détaillé sont des compléments hors cours.",
    resume: [
      "Repères du cours : BMI souhaité &gt; 21 chez la personne âgée ; perte de poids &gt; 5 % = alerte, &gt; 10 % = dénutrition sévère.",
      "Biologie : ionogramme et albumine ; dépistage : MNA.",
      "Besoins : homme 2000 kcal/j, femme 1800 kcal/j ; protéines 12-15 %, glucides 50-55 %, lipides 30-35 %.",
      "Facteurs de risque : isolement, dépression, bouche sèche, polymédication, reflux ; démence, AVC, Parkinson, BPCO.",
      "Signes de fonte : tempes creuses, crête tibiale saillante, interosseux, masséters, vaste médial.",
      "Traitement : repas fractionnés, enrichissement ; nutrition artificielle : IV centrale à court terme, sonde naso-gastrique &lt; 1 mois, sinon gastrostomie.",
      "Sarcopénie : diminution de la masse et de la force des muscles squelettiques (cours ARTHROSE).",
      "Repérage simple : handgrip &lt; 15 kg (cours), vitesse de marche &lt; 0,8 m/s, lever de chaise lent.",
      "Kiné : renforcement progressif et fonctionnel, activité physique, en lien avec l'apport protéique ; peser, informer, signaler.",
      "Hors cours : HAS 2021 (≥ 70 ans : BMI &lt; 22, perte ≥ 5 % en 1 mois ou ≥ 10 % en 6 mois ; sévère : BMI &lt; 20, albumine &lt; 30 g/L) ; EWGSOP2 (grip &lt; 27 kg homme, &lt; 16 kg femme)."
    ],
    pro: [
      { id: "def", titre: "1. Définir et dépister la dénutrition", src: ["gb_gerdoc", "gb_ech", "gb_resume"], html: `
<p>La dénutrition est un déséquilibre entre les apports et les besoins, avec perte de poids et de masse musculaire, qui augmente le risque de chute, d'infection, d'escarre et de dépendance.</p>
${T([
  ["BMI", "&gt; 21 souhaité chez la personne âgée (un BMI « normal » de l'adulte peut déjà être insuffisant)"],
  ["Perte de poids", "&gt; 5 % = alerte ; &gt; 10 % = dénutrition sévère"],
  ["Biologie", "Ionogramme, albumine"],
  ["Dépistage", "MNA (Mini Nutritional Assessment)"]
], ["Critère", "Repère du cours"])}
${HC("HAS 2021 (≥ 70 ans) : dénutrition si au moins un critère phénotypique (perte de poids ≥ 5 % en 1 mois ou ≥ 10 % en 6 mois, BMI &lt; 22, sarcopénie) et un critère étiologique (baisse des apports, malabsorption, maladie inflammatoire). Sévère si BMI &lt; 20, perte ≥ 10 % en 1 mois ou ≥ 15 % en 6 mois, albumine &lt; 30 g/L.")}
${HC("MNA : dépistage en 6 items /14 (12-14 normal, 8-11 à risque, 0-7 dénutrition) ; évaluation complète /30 (≥ 24 normal, 17-23,5 à risque, &lt; 17 dénutrition).")}
<p>Exemple : Hugo, 95 ans, 52,7 kg pour 165 cm, BMI 19,4 (maigreur), petit appétit relevé par l'ergo, tempes maigres et tibias saillants, handgrip &lt; 15 kg.</p>` },
      { id: "besoins", titre: "2. Besoins nutritionnels", src: ["gb_gerdoc", "gb_resume"], html: `
${T([
  ["Énergie", "Homme 2000 kcal/j, femme 1800 kcal/j"],
  ["Protéines", "12 à 15 % de l'apport"],
  ["Glucides", "50 à 55 %"],
  ["Lipides", "30 à 35 %"]
], ["Nutriment", "Apport recommandé (cours)"])}
<p>Les besoins de la personne âgée ne diminuent pas : c'est l'appétit et les apports qui baissent. L'hydratation est à surveiller (soif diminuée) : demander la quantité bue par jour à l'anamnèse.</p>
${HC("on recommande souvent 1 à 1,2 g de protéines par kg et par jour chez la personne âgée, plus en cas de maladie ou de rééducation.")}` },
      { id: "causes", titre: "3. Facteurs de risque et signes cliniques", src: ["gb_gerdoc", "gb_ech", "gb_bilg"], html: `
<ul>
<li><b>Facteurs psycho-sociaux</b> : isolement, veuvage, dépression, difficultés financières, perte d'autonomie pour les courses et les repas (« oubliait de manger » chez Mme B.).</li>
<li><b>Facteurs bucco-digestifs</b> : bouche sèche, problèmes dentaires, troubles de la déglutition, reflux.</li>
<li><b>Médicaments</b> : polymédication (perte d'appétit, goût modifié).</li>
<li><b>Maladies</b> : démence, AVC, Parkinson, BPCO, cancers, infections, insuffisance cardiaque.</li>
</ul>
<p><b>Signes de fonte musculaire</b> à regarder au bilan cutané-trophique et musculaire : muscles temporaux (tempes creuses), crête tibiale saillante, interosseux de la main, masséters, vaste médial.</p>` },
      { id: "ttt", titre: "4. Prise en charge", src: ["gb_gerdoc", "gb_resume"], html: `
<ul>
<li>Repas <b>fractionnés</b>, enrichis, collations, compléments nutritionnels oraux, aide au repas, adaptation des textures.</li>
<li>Nutrition artificielle si nécessaire : voie IV centrale à court terme ; <b>sonde naso-gastrique pour moins d'1 mois</b> ; au-delà, <b>gastrostomie</b>.</li>
<li>Le kiné : pèse et informe, signale une perte de poids, encourage l'hydratation (entretien motivationnel), adapte l'intensité à l'état nutritionnel, et associe toujours activité physique et apports pour reconstruire le muscle.</li>
</ul>` },
      { id: "sarco", titre: "5. La sarcopénie", src: ["gb_gerdoc", "gb_testsgn", "gb_hors"], html: `
<p>La <b>sarcopénie</b> est la diminution de la masse et de la force des muscles squelettiques liée à l'âge (définition du cours ARTHROSE). Elle est aggravée par l'inactivité, l'alitement et la dénutrition, et elle augmente le risque de chute.</p>
<p>Repérage dans tes cours : <b>handgrip &lt; 15 kg</b> = risque de dénutrition, de perte fonctionnelle et de dépendance ; vitesse de marche &lt; 0,8 m/s ; lever de chaise impossible sans accoudoirs.</p>
${HC("EWGSOP2 (2019) : sarcopénie probable si force basse (grip &lt; 27 kg homme, &lt; 16 kg femme, ou 5 levers de chaise &gt; 15 s) ; confirmée si masse musculaire basse ; sévère si performance basse (vitesse ≤ 0,8 m/s, SPPB ≤ 8, TUG ≥ 20 s). Dépistage SARC-F.")}
<p>Traitement kiné : renforcement <b>progressif</b> et fonctionnel (levers de chaise, montées de step, élastiques, haltères légers), exercices de puissance adaptés, marche, équilibre ; toujours en lien avec un apport protéique suffisant.</p>` }
    ],
    qcm: [
      q("dn1", "def", "BMI souhaité chez la personne âgée selon le cours :", ["&gt; 21"], ["&gt; 30", "&lt; 18,5", "&gt; 15"], "gb_gerdoc"),
      q("dn2", "def", "Une perte de poids de plus de 5 % est :", ["Un signe d'alerte"], ["Sans importance", "Une obésité", "Une déshydratation certaine"], "gb_gerdoc"),
      q("dn3", "def", "Une perte de poids de plus de 10 % signe :", ["Une dénutrition sévère"], ["Un régime réussi", "Un état normal", "Une prise de muscle"], "gb_gerdoc"),
      q("dn4", "def", "Examens biologiques cités pour la dénutrition (plusieurs réponses) :", ["Albumine", "Ionogramme"], ["Troponine", "PSA"], "gb_gerdoc"),
      q("dn5", "def", "Outil de dépistage nutritionnel cité :", ["Le MNA"], ["Le Tinetti", "La Katz", "Le MMSE"], "gb_gerdoc"),
      q("dn6", "def", "MNA de dépistage (hors cours) à 6/14 :", ["Dénutrition (0-7)"], ["Normal", "Risque (8-11)", "Obésité"], "gb_hors"),
      q("dn7", "def", "HAS 2021 (hors cours) : seuil de BMI de dénutrition à 70 ans et plus :", ["&lt; 22"], ["&lt; 18,5", "&lt; 30", "&lt; 15"], "gb_hors"),
      q("dn8", "def", "HAS 2021 (hors cours) : albumine de dénutrition sévère :", ["&lt; 30 g/L"], ["&lt; 50 g/L", "&gt; 40 g/L", "&lt; 5 g/L"], "gb_hors"),
      q("dn9", "def", "Hugo pèse 52,7 kg pour 1,65 m. Son BMI :", ["Environ 19,4 (maigreur)"], ["Environ 25", "Environ 32", "Environ 15"], "gb_0313", "52,7 / (1,65 × 1,65) = 52,7 / 2,72 ≈ 19,4."),
      q("dn10", "besoins", "Besoins énergétiques de l'homme âgé selon le cours :", ["2000 kcal/j"], ["1200 kcal/j", "3500 kcal/j", "800 kcal/j"], "gb_gerdoc"),
      q("dn11", "besoins", "Besoins énergétiques de la femme âgée selon le cours :", ["1800 kcal/j"], ["1000 kcal/j", "2800 kcal/j", "600 kcal/j"], "gb_gerdoc"),
      q("dn12", "besoins", "Part des protéines dans l'apport :", ["12 à 15 %"], ["50 à 55 %", "30 à 35 %", "1 à 2 %"], "gb_gerdoc"),
      q("dn13", "besoins", "Part des glucides dans l'apport :", ["50 à 55 %"], ["12 à 15 %", "80 %", "5 %"], "gb_gerdoc"),
      q("dn14", "besoins", "Part des lipides dans l'apport :", ["30 à 35 %"], ["5 %", "60 %", "12 à 15 %"], "gb_gerdoc"),
      q("dn15", "besoins", "Chez la personne âgée :", ["Les besoins ne diminuent pas, ce sont les apports qui baissent"], ["Les besoins sont divisés par deux", "Les protéines sont inutiles", "Boire est moins nécessaire"], "gb_gerdoc"),
      q("dn16", "causes", "Facteurs de risque de dénutrition (plusieurs réponses) :", ["Isolement", "Dépression", "Bouche sèche", "Polymédication"], ["Pratique sportive régulière"], "gb_gerdoc"),
      q("dn17", "causes", "Maladies favorisant la dénutrition (plusieurs réponses) :", ["Démence", "Parkinson", "BPCO"], ["Entorse de cheville", "Myopie"], "gb_gerdoc"),
      q("dn18", "causes", "Signes de fonte musculaire (plusieurs réponses) :", ["Tempes creuses", "Crête tibiale saillante", "Interosseux visibles"], ["Mollets hypertrophiés", "Joues rondes"], "gb_gerdoc"),
      q("dn19", "causes", "Autres muscles à regarder pour la fonte (plusieurs réponses) :", ["Masséters", "Vaste médial"], ["Diaphragme", "Muscles de l'œil"], "gb_gerdoc"),
      q("dn20", "causes", "Mme B. « oubliait de manger » avant le portage des repas : c'est :", ["Un facteur de risque de dénutrition"], ["Sans importance", "Un signe de bonne santé", "Un trouble de la marche"], "gb_l1804"),
      q("dn21", "ttt", "Premier moyen diététique simple :", ["Fractionner et enrichir les repas"], ["Un seul gros repas par jour", "Supprimer les collations", "Jeûne intermittent"], "gb_gerdoc"),
      q("dn22", "ttt", "Sonde naso-gastrique : durée envisagée :", ["Moins d'1 mois"], ["Plus de 5 ans", "Toute la vie", "Moins de 2 heures"], "gb_gerdoc"),
      q("dn23", "ttt", "Au-delà d'1 mois de nutrition entérale, on envisage :", ["Une gastrostomie"], ["Une sonde naso-gastrique à vie", "Une trachéotomie", "Une perfusion périphérique"], "gb_gerdoc"),
      q("dn24", "ttt", "La voie IV centrale est utilisée :", ["À court terme"], ["À vie", "Jamais", "Uniquement chez l'enfant"], "gb_gerdoc"),
      q("dn25", "ttt", "Rôle du kiné face à la dénutrition (plusieurs réponses) :", ["Signaler une perte de poids", "Encourager l'hydratation", "Associer activité physique et apports"], ["Prescrire des compléments", "Poser une sonde"], "gb_gerdoc"),
      q("dn26", "sarco", "La sarcopénie est :", ["La diminution de la masse et de la force des muscles squelettiques"], ["Une inflammation du muscle", "Une rupture tendineuse", "Une augmentation du tissu adipeux seule"], "gb_gerdoc"),
      q("dn27", "sarco", "Handgrip évoquant un risque dans tes cours :", ["&lt; 15 kg"], ["&lt; 50 kg", "&gt; 30 kg", "&lt; 2 kg"], "gb_testsgn"),
      q("dn28", "sarco", "EWGSOP2 (hors cours) : force de préhension basse chez l'homme :", ["&lt; 27 kg"], ["&lt; 16 kg", "&lt; 50 kg", "&lt; 5 kg"], "gb_hors"),
      q("dn29", "sarco", "EWGSOP2 (hors cours) : force de préhension basse chez la femme :", ["&lt; 16 kg"], ["&lt; 27 kg", "&lt; 40 kg", "&lt; 5 kg"], "gb_hors"),
      q("dn30", "sarco", "EWGSOP2 (hors cours) : sarcopénie sévère si (plusieurs réponses) :", ["Vitesse de marche ≤ 0,8 m/s", "SPPB ≤ 8"], ["MMSE &lt; 24", "BMI &gt; 30"], "gb_hors"),
      q("dn31", "sarco", "Traitement kiné de la sarcopénie :", ["Renforcement progressif et fonctionnel, avec apport protéique suffisant"], ["Repos complet", "Étirements seuls", "Électrothérapie antalgique seule"], "gb_gerdoc"),
      q("dn32", "sarco", "Facteurs aggravants de la sarcopénie (plusieurs réponses) :", ["Alitement", "Dénutrition", "Inactivité"], ["Marche quotidienne", "Renforcement régulier"], "gb_gerdoc")
    ],
    patients: [
      { id: "gb_pdenut", nom: "Mme P., 83 ans · perte de 6 kg en 3 mois, veuve (cas inventé)", origine: "invente", src: "gb_gerdoc", desc: "Veuve depuis 6 mois, vit seule, mange une fois par jour, bouche sèche, 8 médicaments. 48 kg pour 1,60 m. Tempes creuses, crêtes tibiales saillantes. Se lève difficilement de sa chaise.", attrs: { fatigue: true, aide: "canne" } }
    ],
    cas: [
      { id: "gb_cdn1", origine: "invente", src: ["gb_gerdoc", "gb_testsgn"], patient: "gb_pdenut", titre: "Mme P., 83 ans : repérer la dénutrition et la sarcopénie",
        fiche: "Mme P., 83 ans, hospitalisée après un malaise à domicile. Poids habituel 54 kg, aujourd'hui 48 kg pour 1,60 m. Veuve depuis 6 mois. Polymédiquée. Albumine basse au dossier.",
        etapes: [
          { type: "anamnese", titre: "Anamnèse", consigne: "Choisis les questions utiles.", items: [
            { q: "Combien de repas prenez-vous par jour ?", r: "Un seul, « je n'ai pas faim ».", p: 1 },
            { q: "Combien buvez-vous par jour ?", r: "2 tasses de thé.", p: 1 },
            { q: "Qui fait vos courses ?", r: "Personne depuis le décès de son mari ; elle sort peu.", p: 1 },
            { q: "Avez-vous des problèmes de dents ou de bouche ?", r: "Bouche sèche, dentier mal ajusté.", p: 2 },
            { q: "Comment est votre moral ?", r: "« Pas terrible depuis que je suis seule. »", p: 1 },
            { q: "Quelle est votre voiture ?", r: "Inutile.", p: 3 }
          ] },
          { type: "bilans", titre: "Bilans", consigne: "Choisis les bilans utiles, dans l'ordre.", ordre: ["Psycho-cognitif", "Cutané-trophique", "Musculaire", "Fonctionnel"], items: [
            { b: "Psycho-cognitif", r: "GDS 15 à 8 : dépression légère.", ok: true, tests: ["gb_gds"] },
            { b: "Cutané-trophique", r: "Peau fine, pli cutané persistant, tempes creuses, crêtes tibiales saillantes.", ok: true },
            { b: "Musculaire", r: "Handgrip 13 kg ; amyotrophie du vaste médial.", ok: true, tests: ["gb_handgrip"] },
            { b: "Fonctionnel", r: "5 levers de chaise en 19 s avec les bras ; vitesse de marche 0,7 m/s.", ok: true, tests: ["gb_sts5", "tmw10"] },
            { b: "Test d'effort maximal sur tapis", r: "Inadapté et dangereux.", ok: false }
          ] },
          { type: "choix", titre: "Interprétation et actions", consigne: "Coche ce qui est correct.", src: "gb_gerdoc", items: [
            { t: "La perte de 6 kg sur 54 (11 %) dépasse le seuil de 10 % : dénutrition sévère selon le cours", ok: true },
            { t: "Le handgrip à 13 kg est sous le seuil de 15 kg du cours", ok: true },
            { t: "Signaler au médecin et à la diététicienne, conseiller des repas fractionnés et enrichis", ok: true },
            { t: "Renforcement fonctionnel progressif (levers de chaise, step) associé aux apports", ok: true },
            { t: "Différer toute activité jusqu'à la reprise de poids", ok: false, why: "L'activité physique et les apports vont ensemble pour reconstruire le muscle." }
          ] },
          { type: "lecture", titre: "Calcul", html: "<p>BMI = 48 / (1,60 × 1,60) = 48 / 2,56 ≈ 18,8, sous le repère de 21. Perte de poids = 6 / 54 ≈ 11 %. Isolement, veuvage, bouche sèche et polymédication sont les facteurs de risque du cours.</p>" }
        ] }
    ]
  };
  // =====================================================================
  // FICHE 9 : AEG, PERTE D'AUTONOMIE, DÉCONDITIONNEMENT
  // =====================================================================
  const aeg = {
    id: "gb_aeg", cell: "geria", titre: "Altération de l'état général (AEG), perte d'autonomie et déconditionnement", court: "AEG et déconditionnement",
    statut: "Construit à partir du cours de base « Gériatrie » (perte d'autonomie), du cours ECHELLES-SYNDROME, du résumé géria MSP, des CR (24/04/2025) et des cas « AEG PP » (cas inventé de la bibliothèque), « 1910 déconditionnement et anémie » (notes de Lise). La triade asthénie-anorexie-amaigrissement et les critères de fragilité de Fried sont des compléments hors cours.",
    resume: [
      "La perte d'autonomie est un syndrome clinique, « prototype de la maladie du vieillard » : signes physiques, psychologiques et sociaux intriqués.",
      "Forme <b>aiguë</b> (installation en jours, après une cause identifiable : infection, chute, déshydratation) ou <b>subaiguë</b> (en semaines, plus insidieuse).",
      "Traitement : traiter la cause, prévenir les complications de l'immobilisation, nutrition, puis rééducation.",
      "Dans un DEG/AEG, le patient « n'est pas censé avoir de douleur » : on peut dire qu'on y pense, mais un bilan doit toujours se justifier.",
      "Bilans phares : psycho-cognitif, fatigue, cutané (œdèmes, escarres), musculaire <b>fonctionnel</b> (pathologie globale), transferts, Tinetti, TUG, distance de marche.",
      "Bilan musculaire : fonctionnel si pathologie globale (DEG), analytique si pathologie localisée.",
      "Ne pas mettre le patient en échec au bilan : on ne teste pas un relevé du sol qu'on sait impossible.",
      "Premier objectif fréquent : <b>rassurer</b> le patient anxieux, puis sécuriser les transferts, améliorer l'équilibre et l'endurance.",
      "Déconditionnement : essoufflement rapide, désaturation, fatigue ; l'effort se dose (Borg, SpO2, FC) et l'endurance s'améliore par petites étapes.",
      "Hors cours : triade AEG = asthénie, anorexie, amaigrissement ; fragilité de Fried = 3 critères sur 5 (perte de poids, épuisement, faible activité, lenteur, faiblesse de préhension)."
    ],
    pro: [
      { id: "def", titre: "1. AEG et perte d'autonomie : définitions", src: ["gb_gerdoc", "gb_ech", "gb_resume"], html: `
<p>La <b>perte d'autonomie</b> du sujet âgé est un syndrome clinique décrit par le cours comme le « prototype de la maladie du vieillard » : une maladie banale (infection, déshydratation, chute) déclenche une cascade de décompensations qui fait perdre au patient ses capacités antérieures.</p>
<ul>
<li>Signes <b>physiques</b> : fatigue, perte de poids, faiblesse, troubles de la marche, chutes, incontinence, alitement.</li>
<li>Signes <b>psychologiques</b> : apathie, confusion, dépression, repli.</li>
<li>Signes <b>sociaux</b> : isolement, incapacité à rester seul à domicile, épuisement des aidants.</li>
</ul>
${T([
  ["Aiguë", "Installation en quelques jours", "Cause souvent identifiable : infection, déshydratation, chute, médicament"],
  ["Subaiguë", "Installation en quelques semaines", "Plus insidieuse : dénutrition, dépression, cancer, déconditionnement"]
], ["Forme", "Délai", "Causes"])}
${W("Un support écrit pour la forme subaiguë « semaines/jours » : retiens aiguë = jours, subaiguë = semaines.")}
${HC("l'AEG associe classiquement asthénie, anorexie et amaigrissement. La fragilité (Fried) associe au moins 3 critères sur 5 : perte de poids involontaire, épuisement, activité faible, vitesse de marche lente, force de préhension faible.")}` },
      { id: "ttt", titre: "2. Principes de prise en charge", src: ["gb_gerdoc", "gb_resume", "gb_bilg"], html: `
<ol>
<li><b>Traiter la cause</b> (rôle médical) : infection, déshydratation, anémie, médicaments.</li>
<li><b>Prévenir les complications de l'immobilisation</b> : lever, positionnements, escarres, TVP, respiratoire.</li>
<li><b>Nutrition et hydratation</b>.</li>
<li><b>Rééducation</b> : récupérer l'autonomie d'avant (« savoir comment était la patiente avant sa 1re hospitalisation et essayer de la ramener à cet état »).</li>
</ol>
<p>Le projet de sortie (domicile, aides, institution) guide les objectifs : transferts, toilette, marche jusqu'aux toilettes, escaliers si la chambre est à l'étage.</p>` },
      { id: "bilans", titre: "3. Bilans dans un DEG / AEG", src: ["gb_0424", "gb_0313", "gb_bilg", "gb_l1910"], html: `
<ul>
<li><b>Psycho-cognitif</b> : orientation, MMSE du dossier, anxiété (COVI), dépression (Hamilton seulement si justifié), motivation, peur de chuter.</li>
<li><b>Fatigue</b> : seulement si l'anamnèse la signale (sommeil non récupérateur) ; échelle avant et après l'effort.</li>
<li><b>Douleur</b> : « si dégradation de l'état général, le patient n'est pas censé avoir de douleur, donc dire : je pourrais faire mais le patient tel qu'il a été décrit ne devrait pas avoir de douleur ». Mais un œdème ou une chute justifient la question.</li>
<li><b>Cardio-respiratoire</b> : si essoufflement ou antécédent ; SpO2, FC, Sadoul ou Borg.</li>
<li><b>Cutané-trophique</b> : œdèmes (godet), signes de TVP, escarres, hématomes, peau.</li>
<li><b>Articulaire fonctionnel</b> et <b>musculaire fonctionnel</b> : « fonctionnel si pathologique global (DEG), analytique si pathologie localisée ».</li>
<li><b>Fonctionnel</b> : transferts (assis-debout, debout-assis, couché-assis), équilibre du plus simple au plus difficile, Tinetti, TUG, distance de marche, escaliers selon le domicile.</li>
</ul>
<p>« Éviter de mettre le patient en échec sur un bilan » : chez le patient de 76 ans (1910) qui ne sait pas se relever du sol (son voisin l'a relevé), on ne teste pas le relevé.</p>` },
      { id: "decond", titre: "4. Le déconditionnement à l'effort", src: ["gb_l1910", "gb_bilg"], html: `
<p>Le déconditionnement est la perte des capacités physiques (endurance, force) liée à l'inactivité, à la maladie ou à l'hospitalisation. Exemple des notes de Lise (1910) : homme de 76 ans, leucémie chronique, anémie perfusée toutes les deux semaines, deux chutes récentes, essoufflement rapide, désaturation à l'effort, œdèmes des membres inférieurs (godet +), Tinetti 21/28, TUG 15 s avec aide des bras.</p>
<ul>
<li>Doser l'effort : SpO2, FC, Borg ou Sadoul, pauses ; oxygène à portée si désaturation.</li>
<li>Endurance par petites étapes (fractionné, cycloergomètre, marche en rythme ou en musique, parcours).</li>
<li>Renforcement fonctionnel des groupes faibles (moyen fessier 3/5 dans ce cas).</li>
<li>Rassurer : « Rassurer le patient (PREMIER OBJECTIF) », surtout s'il parle de la mort.</li>
<li>Éviter les exercices anxiogènes : toucher ses pieds chez un patient qui a peur de tomber vers l'avant.</li>
</ul>` },
      { id: "obj", titre: "5. Objectifs typiques", src: ["gb_aegpp", "gb_1114", "gb_l1910", "gb_trame"], html: `
${T([
  ["Court terme", "Rassurer, éduquer (hydratation, entretien motivationnel), sécuriser les transferts, améliorer l'équilibre assis et debout, diminuer la douleur si elle existe"],
  ["Moyen terme", "Améliorer la force dans les amplitudes du patient, corriger les défauts de marche du Tinetti, augmenter la distance de marche et l'endurance, sevrage progressif de l'aide technique"],
  ["Long terme", "Retour à l'état antérieur, reprise des activités, entretien"]
], ["Terme", "Objectifs"])}
<p>Règles : hiérarchiser, commencer par le verbe « améliorer » (pas « renforcer », jamais « travailler »), ne pas mettre « entretenir les amplitudes » en court terme, ne pas mettre en objectif kiné ce qui revient à un autre professionnel (suivi psychologique : on y pense, on le conseille, mais ce n'est pas notre objectif).</p>` }
    ],
    qcm: [
      q("ag1", "def", "Le cours décrit la perte d'autonomie comme :", ["Le prototype de la maladie du vieillard"], ["Une maladie rare", "Une maladie de l'enfant", "Un état normal sans conséquence"], "gb_gerdoc"),
      q("ag2", "def", "Signes de la perte d'autonomie (plusieurs réponses) :", ["Physiques", "Psychologiques", "Sociaux"], ["Uniquement dermatologiques", "Uniquement génétiques"], "gb_gerdoc"),
      q("ag3", "def", "La forme aiguë de la perte d'autonomie s'installe en :", ["Quelques jours"], ["Quelques années", "Quelques minutes", "Plusieurs décennies"], "gb_gerdoc"),
      q("ag4", "def", "La forme subaiguë s'installe en :", ["Quelques semaines"], ["Quelques heures", "Quelques secondes", "Un siècle"], "gb_gerdoc"),
      q("ag5", "def", "Triade classique de l'AEG (hors cours) :", ["Asthénie, anorexie, amaigrissement"], ["Fièvre, toux, dyspnée", "Douleur, rougeur, chaleur", "Tremblement, rigidité, akinésie"], "gb_hors"),
      q("ag6", "def", "Critères de fragilité de Fried (hors cours, plusieurs réponses) :", ["Perte de poids involontaire", "Vitesse de marche lente", "Faiblesse de préhension"], ["MMSE &lt; 24", "Tabagisme actif"], "gb_hors"),
      q("ag7", "ttt", "Première étape de la prise en charge de la perte d'autonomie :", ["Traiter la cause"], ["Faire les escaliers", "Faire un relevé du sol", "Prescrire un fauteuil roulant"], "gb_gerdoc"),
      q("ag8", "ttt", "Ordre de prise en charge du cours :", ["Cause, prévention des complications de l'immobilisation, nutrition, rééducation"], ["Rééducation, cause, nutrition", "Nutrition, escaliers, cause", "Aucun ordre"], "gb_gerdoc"),
      q("ag9", "ttt", "But de l'anamnèse selon le prof (réadmission) :", ["Savoir comment était le patient avant la 1re hospitalisation pour l'y ramener"], ["Poser le diagnostic médical", "Remplir le dossier administratif", "Vérifier l'assurance"], "gb_1114"),
      q("ag10", "bilans", "Dans un DEG, la douleur :", ["N'est pas attendue : on peut dire qu'on y pense, mais tout bilan doit se justifier"], ["Est toujours à 10/10", "Ne doit jamais être évoquée", "Doit être traitée en premier par massage"], "gb_0424"),
      q("ag11", "bilans", "Un œdème découvert au bilan cutané justifie :", ["De poser quand même la question de la douleur"], ["D'arrêter le bilan", "Un relevé du sol", "Un 6MWT"], "gb_0424"),
      q("ag12", "bilans", "Bilan musculaire dans un DEG :", ["Fonctionnel (pathologie globale)"], ["Analytique muscle par muscle uniquement", "Isocinétique", "Aucun"], "gb_0313"),
      q("ag13", "bilans", "Le bilan de la fatigue se fait :", ["Si l'anamnèse signale un sommeil non récupérateur ou une fatigue"], ["Toujours en premier", "Jamais en géria", "Uniquement chez l'enfant"], "gb_0424"),
      q("ag14", "bilans", "Le bilan respiratoire se justifie (plusieurs réponses) :", ["Si le patient parle d'essoufflement", "S'il a un antécédent respiratoire"], ["Toujours, même sans indication", "Jamais en géria"], "gb_0424"),
      q("ag15", "bilans", "Hamilton chez le patient en DEG :", ["Seulement si justifié"], ["Systématiquement", "Jamais", "Remplacé par le Tinetti"], "gb_0424"),
      q("ag16", "bilans", "Chez le patient de 76 ans (1910) qui ne sait pas se relever du sol :", ["On ne teste pas le relevé pour ne pas le mettre en échec"], ["On le teste quand même", "On le fait tomber exprès", "On fait le relevé en premier"], "gb_l1910"),
      q("ag17", "bilans", "Équilibre au bilan fonctionnel :", ["Commencer au plus simple puis augmenter la difficulté"], ["Commencer par l'unipodal yeux fermés", "Commencer debout sur airex", "Ne pas tester"], "gb_0313"),
      q("ag18", "bilans", "Ordre du bilan fonctionnel selon le CR 13/03/2025 :", ["Assis-debout, équilibre, puis debout-assis"], ["Debout-assis, assis-debout, marche", "Marche, escaliers, assis", "Escaliers d'abord"], "gb_0313"),
      q("ag19", "bilans", "Le test d'extensibilité :", ["N'est pas fait s'il y a déjà une limitation articulaire (il sera forcément positif)"], ["Se fait toujours en couché ventral", "Remplace le bilan articulaire", "Est obligatoire en géria"], "gb_0424"),
      q("ag20", "bilans", "Le MMSE à 30 du patient de 1910 : selon les notes de Lise,", ["Ce n'est logiquement pas au kiné de le faire si le discours est cohérent"], ["Le kiné doit toujours le refaire", "Il est faux", "Il signe une démence"], "gb_l1910"),
      q("ag21", "decond", "Patient de 76 ans (1910) : pourquoi ne pas faire de test d'endurance ?", ["Il s'essouffle et désature vite, sans O2 à portée"], ["Il refuse de marcher", "Il est en fauteuil roulant", "Il a 30 au MMSE"], "gb_l1910"),
      q("ag22", "decond", "Premier objectif du patient de 76 ans anxieux qui parle de la mort :", ["Le rassurer"], ["Renforcer le quadriceps", "Faire les escaliers", "Lui parler de sa leucémie"], "gb_l1910"),
      q("ag23", "decond", "Exercice jugé anxiogène pour ce patient qui a peur de tomber en avant :", ["Venir toucher ses pieds"], ["Toucher la main du kiné dans plusieurs positions", "Auto-agrandissement bras levés", "Rotations du tronc assis"], "gb_l1910"),
      q("ag24", "decond", "Pour doser l'effort d'un patient déconditionné (plusieurs réponses) :", ["SpO2", "Borg ou Sadoul", "FC"], ["MMSE", "Katz"], "gb_l1910"),
      q("ag25", "decond", "Moyens d'améliorer l'endurance en géria (plusieurs réponses) :", ["Cycloergomètre", "Marche en rythme ou en musique", "Parcours"], ["Sprint maximal", "Test de Léger"], "gb_1114"),
      q("ag26", "decond", "Patient de 1910 : TUG 15 s. Les notes disent « &lt; 20 s = indépendant ». Selon la fiche TUG du cours, 15 s est :", ["La zone fragile (10-20 s)"], ["Normal (&lt; 10 s)", "Très pathologique (&gt; 30 s)", "Impossible à interpréter"], "gb_tugf"),
      q("ag27", "decond", "Patient de 1910 : Tinetti 21/28 signifie :", ["Un risque de chute élevé (19-24)"], ["Normal", "Risque × 5", "Fauteuil roulant"], "gb_testsgn"),
      q("ag28", "obj", "Verbe à utiliser pour un objectif :", ["Améliorer"], ["Travailler", "Renforcer", "Faire"], "gb_0424"),
      q("ag29", "obj", "Suivi psychologique chez un patient déprimé :", ["On y pense et on le conseille, mais ce n'est pas un objectif kiné"], ["C'est le 1er objectif kiné", "On le fait nous-mêmes", "On n'en parle jamais"], "gb_1114"),
      q("ag30", "obj", "Hiérarchiser les objectifs signifie par exemple :", ["Atteindre 90° de flexion de genou avant de faire les escaliers"], ["Faire les escaliers avant de marcher", "Tout mettre au même niveau", "Mettre l'entretien en premier"], "gb_0424"),
      q("ag31", "obj", "Cas AEG PP : un objectif écrit « Soulager la douleur » :", ["Devrait commencer par « diminuer » ou « améliorer » et être relié à un moyen"], ["Est parfait tel quel", "Est interdit en géria", "Doit être mis en long terme"], "gb_aegpp"),
      q("ag32", "obj", "Cas AEG PP : Tinetti 14/28, transferts non sécuritaires. Objectifs prioritaires (plusieurs réponses) :", ["Améliorer les transferts", "Améliorer la station bipodale"], ["Courir 5 km", "Monter 3 étages"], "gb_aegpp"),
      q("ag33", "bilans", "Cas AEG PP : restée toute la nuit au sol après avoir oublié son bip. Ce qu'il faut retenir :", ["Risque grave (rhabdomyolyse, hypothermie) et éducation à la téléalarme"], ["Rien de particulier", "Elle peut rentrer sans conseil", "Il faut lui retirer le bip"], "gb_aegpp")
    ],
    patients: [
      { id: "gb_p1910", nom: "Homme de 76 ans · déconditionnement et anémie (notes de Lise, 1910)", origine: "cours", src: "gb_l1910", desc: "Leucémie chronique, anémie perfusée, deux chutes récentes (relevé par le voisin). Essoufflé et désature à l'effort, œdèmes des jambes (godet +), lombalgie et gonalgie 4/10, avachi au fauteuil, anxieux, parle de la mort.", attrs: { dyspnee: true, anxiete: true, fatigue: true, oedeme: ["molletD", "molletG", "chevilleD", "chevilleG"], douleurs: [{ zone: "lombaire", type: "mécanique", eva: 4 }, { zone: "genouD", type: "mécanique", eva: 4 }, { zone: "genouG", type: "mécanique", eva: 4 }] } },
      { id: "gb_paegpp", nom: "Patiente « AEG PP » · chute en nourrissant son chien, nuit au sol (cas inventé de la bibliothèque)", origine: "invente", src: "gb_aegpp", desc: "Vit seule, a perdu l'équilibre en se penchant pour nourrir son chien, restée toute la nuit au sol (bip oublié). Hématome et rougeur du genou droit, douleur 8/10 à la marche, quadriceps droit 3/5, bas de contention, rollator 4 roues dans la chambre.", attrs: { aide: "deamb", chute: true, fatigue: true, douleurs: [{ zone: "genouD", type: "mécanique", eva: 8 }], oedeme: ["genouD"] } }
    ],
    cas: [
      { id: "gb_cag1", origine: "cours", src: ["gb_l1910"], patient: "gb_p1910", titre: "Homme de 76 ans : déconditionnement et anémie",
        fiche: "Homme de 76 ans, BMI normal. Kiné à domicile pour reconditionnement et anémie. Il y a un an, oppression thoracique (examens négatifs). Chute il y a 2 semaines, réhospitalisé 2 semaines. Essoufflement à l'effort, raideurs de hanches, œdème pulmonaire en cours d'exploration (suspicion de lymphome). ATCD : leucémie chronique, hypotension, œdèmes des MI. Dafalgan, traitement de la leucémie, perfusions pour l'anémie.",
        etapes: [
          { type: "anamnese", titre: "Anamnèse", consigne: "Choisis les questions utiles.", items: [
            { q: "Combien de chutes ? Combien de temps au sol ? Comment ?", r: "Deux (2 semaines et 3 mois), relevé vite par le voisin ; trébuchement, « coup de mou », en journée ; pas d'appareil d'appel.", p: 1 },
            { q: "Comment marchiez-vous avant la chute ?", r: "Dans la maison et jusqu'au voisin (30 m) sans pause ; canne dehors.", p: 1 },
            { q: "Votre maison ?", r: "À étage : chambre et salle de bain en haut, toilettes en bas ; essoufflé dans l'escalier.", p: 1 },
            { q: "Qui vous aide ?", r: "Personne, veuf depuis 10 ans, ne voit plus ses enfants ; aimerait de l'aide.", p: 1 },
            { q: "Hydratation, alimentation, sommeil ?", r: "Boit peu, cuisine équilibré, dort bien, jamais fumé, pas d'alcool.", p: 2 },
            { q: "Votre objectif ?", r: "Aller mieux globalement, ne plus avoir mal, être moins essoufflé.", p: 1 }
          ] },
          { type: "bilans", titre: "Bilans", consigne: "Choisis les bilans pertinents, dans l'ordre.", ordre: ["Constat d'attitude", "Psycho-cognitif", "Respiratoire et paramètres", "Douleur", "Cutané-trophique", "Articulaire", "Musculaire", "Fonctionnel"], items: [
            { b: "Constat d'attitude", r: "Vient ouvrir sans aide technique, chaussures fermées, environnement rangé, avachi au fauteuil ; 1,70 m, 65 kg.", ok: true },
            { b: "Psycho-cognitif", r: "MMSE 30 ; discours positif mais peur de ce qui va arriver, parle de la mort ; anxieux (COVI) ; pas de peur de la chute.", ok: true, tests: ["gb_covi"] },
            { b: "Respiratoire et paramètres", r: "SpO2 95 %, FC 70 ; Sadoul impossible car il désature vite ; pas d'encombrement.", ok: true, tests: ["gb_sadoul"] },
            { b: "Douleur", r: "Lombaire basse 4/10 au fauteuil prolongé, genoux 4/10 au mouvement, en lente aggravation depuis 3 ans.", ok: true },
            { b: "Cutané-trophique", r: "Œdèmes des deux jambes, godet +, pas de contention avant les résultats cardiologiques ; peau rouge et fine.", ok: true },
            { b: "Articulaire", r: "Hanches légèrement limitées, flessum bilatéral des genoux non réductible.", ok: true },
            { b: "Musculaire", r: "Quadriceps 4/5, moyen fessier 3/5, releveurs 4/5, grand fessier 4/5 ; contracture des carrés des lombes.", ok: true, tests: ["tu"] },
            { b: "Fonctionnel", r: "Tinetti 21/28 ; transferts avec les bras, se laisse tomber en fin de descente ; TUG 15 s.", ok: true, tests: ["gb_tinetti", "tug"] },
            { b: "Relevé du sol", r: "On sait qu'il ne sait pas le faire : on ne le met pas en échec.", ok: false },
            { b: "Lever de chaise 30 s", r: "Trop difficile pour lui et teste l'endurance alors qu'il désature.", ok: false }
          ] },
          { type: "choix", titre: "Objectifs du court terme", consigne: "Coche les objectifs retenus.", src: "gb_l1910", items: [
            { t: "Rassurer le patient (premier objectif)", ok: true },
            { t: "Conseiller de voir un psychologue (conseil, pas objectif kiné)", ok: true },
            { t: "Diminuer les douleurs lombaires (auto-mobilisation, position au fauteuil, massage des carrés des lombes)", ok: true },
            { t: "Améliorer l'équilibre assis (toucher la main du kiné dans plusieurs positions, auto-agrandissement)", ok: true },
            { t: "Toucher ses pieds dès la première séance", ok: false, why: "Exercice anxiogène pour un patient qui a peur de tomber vers l'avant." }
          ] },
          { type: "lecture", titre: "Remarques", html: "<p>Les notes écrivent pour le TUG « &lt; 20 s considéré comme indépendant », alors que la fiche TUG classe 10-20 s comme « fragile » : à 15 s, le patient est autonome mais à risque. Elles disent aussi du Tinetti « 26 ça va encore, dessous risque de chute ». Au constat, « on observe la marche, on ne quantifie rien ».</p>" }
        ] },
      { id: "gb_cag2", origine: "invente", src: ["gb_aegpp"], patient: "gb_paegpp", titre: "« AEG PP » : nuit au sol après une perte d'équilibre",
        fiche: "Patiente de 1,72 m pour 70 kg (BMI 24), vit seule de plain-pied. A perdu l'équilibre en se penchant pour donner à manger au chien ; l'infirmière l'a retrouvée au sol le matin, elle avait oublié son bip. Canne quadripode à domicile, marche 20 m chez elle. Diabétique.",
        etapes: [
          { type: "bilans", titre: "Bilans", consigne: "Choisis les bilans pertinents, dans l'ordre.", ordre: ["Constat d'attitude", "Psycho-cognitif", "Douleur", "Cutané-trophique", "Sensitif", "Articulaire", "Musculaire", "Fonctionnel"], items: [
            { b: "Constat d'attitude", r: "Au lit, rollator 4 roues dans la chambre, chaussures fermées, bas de contention.", ok: true },
            { b: "Psycho-cognitif", r: "Pas dépressive, stressée (chien, chute), motivée ; légère désorientation temporelle : MMSE ; fatigue 5/10.", ok: true, tests: ["mmse"] },
            { b: "Douleur", r: "Genou droit 8/10 à la marche, 6/10 au repos ; soulagée par repos et antalgique.", ok: true },
            { b: "Cutané-trophique", r: "Hématome du genou droit et de la hanche droite, rougeur et œdème du genou : périmétrie.", ok: true },
            { b: "Sensitif", r: "Justifié par le diabète : chaud-froid, tact, piqûre aux extrémités.", ok: true, tests: ["picTouche"] },
            { b: "Articulaire", r: "Triple flexion incomplète à droite (hanche 90°, genou 90°), léger flessum du genou droit.", ok: true },
            { b: "Musculaire", r: "Amyotrophie du quadriceps ; quadriceps D 3/5, ABD D 3/5, IJ D 3/5.", ok: true, tests: ["tu"] },
            { b: "Fonctionnel", r: "Transferts non sécuritaires, se reprend plusieurs fois, se laisse tomber ; boiterie, base élargie ; Tinetti 14/28.", ok: true, tests: ["gb_tinetti"] },
            { b: "6MWT", r: "Impossible et non pertinent : elle marche 20 m chez elle.", ok: false }
          ] },
          { type: "choix", titre: "Objectifs", consigne: "Coche les objectifs pertinents et bien formulés.", src: "gb_aegpp", items: [
            { t: "Diminuer la douleur du genou droit", ok: true },
            { t: "Éduquer la patiente (hydratation, port du bip)", ok: true },
            { t: "Améliorer les transferts", ok: true },
            { t: "Améliorer la station bipodale et les défauts de marche", ok: true },
            { t: "Améliorer la force du quadriceps, des IJ et des abducteurs droits", ok: true },
            { t: "Entretenir les amplitudes déjà fonctionnelles en court terme", ok: false, why: "« Ne pas mettre entretenir les amplitudes en géria dans le court terme. »" }
          ] },
          { type: "lecture", titre: "Incohérences du cas", html: "<p>Le cas cite successivement une canne quadripode, un rollator 4 roues dans la chambre et un appui sur une tribune aux transferts : à l'examen, demande quelle aide technique est réellement utilisée, depuis quand, qui l'a prescrite et pourquoi. L'objectif « soulager la douleur » est à reformuler (« diminuer la douleur »), avec un moyen.</p>" }
        ] }
    ]
  };
  // =====================================================================
  // FICHE 10 : LE PATIENT DÉMENT ET LA CONFUSION
  // =====================================================================
  S("gb_dlr", "Cours transversal « Bilan de la douleur » (outils pour patients non communicants : DECLIC, DOLOPLUS)", T7 + "4 Douleur", "Cours transversal");
  const dement = {
    id: "gb_dement", cell: "geria", titre: "Le patient dément et la confusion : bilan, communication et rééducation", court: "Patient dément",
    statut: "Tes cours géria parlent peu de la démence elle-même : la fiche rassemble ce qu'ils disent (MMSE, Cornell, Katz Cd, causes de confusion à l'hôpital, douleur chez le dément, démonstration des exercices, cas DEB et patiente DPM démente) et ajoute des compléments hors cours signalés (types de démence, confusion aiguë, Algoplus, conseils de communication).",
    resume: [
      "Le MMSE <b>dépiste</b> : &lt; 24 oriente vers une démence, mais ne pose pas le diagnostic (le cours ECHELLES écrit « 24 ou moins : c'est sûr qu'il est dément », ce qui est excessif).",
      "La démence peut <b>fluctuer</b> : même si l'anamnèse ne l'évoque pas, demander si un MMSE a été fait.",
      "Causes de confusion chez le patient hospitalisé : déshydratation, changement de lieu et d'environnement, cause de l'hospitalisation (infection), médicaments, anesthésie.",
      "Dépression du dément : Cornell (MMSE &lt; 15), avec l'entourage ; la GDS n'est plus fiable.",
      "Douleur du dément : la demande orale ne suffit pas ; palper en regardant le faciès ; outils : DECLIC (outil pédagogique), DOLOPLUS.",
      "Katz : la catégorie Cd correspond au patient dépendant et désorienté.",
      "Rééducation : consignes courtes, une à la fois, <b>montrer</b> le mouvement, faire avec le patient, répéter, routines, environnement calme.",
      "Exercices fonctionnels et automatiques (transferts, marche, AVJ) plutôt qu'analytiques ; attention à la sécurité et aux chutes.",
      "Cas DEB : Mme D., 86 ans, MMSE 11/30, Tinetti 12/28 : « stimuler Mme afin de travailler la marche avec rollator ».",
      "Hors cours : Alzheimer, démence vasculaire, à corps de Lewy, fronto-temporale ; confusion = aiguë et fluctuante, démence = chronique."
    ],
    pro: [
      { id: "def", titre: "1. Démence et confusion : les distinguer", src: ["gb_ech", "gb_pts", "gb_mmsef", "gb_hors"], html: `
<p>La <b>démence</b> est un déclin cognitif durable (mémoire, langage, praxies, fonctions exécutives) qui retentit sur l'autonomie. La <b>confusion</b> est un trouble aigu, souvent réversible, de la vigilance et de l'attention, fréquent à l'hôpital, qui peut se surajouter à une démence.</p>
<p>Le cours « Points importants géria » demande de connaître les déclencheurs de confusion chez le patient hospitalisé :</p>
<ul>
<li>déshydratation ;</li>
<li>changement de lieu, d'environnement ;</li>
<li>cause de l'hospitalisation (infection, douleur, fièvre) ;</li>
<li>médication ;</li>
<li>anesthésie.</li>
</ul>
<p>Et de penser à la <b>fluctuation</b> : « d'après l'anamnèse le patient ne devrait pas être désorienté mais on peut quand même demander si un MMSE a été fait : il peut y avoir une fluctuation de la démence ».</p>
${HC("principaux types : maladie d'Alzheimer (la plus fréquente, mémoire récente d'abord), démence vasculaire (en marches d'escalier, après AVC), démence à corps de Lewy (fluctuations, hallucinations, signes parkinsoniens, chutes), dégénérescence fronto-temporale (troubles du comportement). La confusion s'installe en heures ou jours et fluctue dans la journée ; la démence évolue sur des mois ou des années.")}
${W("Le cours ECHELLES écrit « score de 24 ou moins : c'est sûr qu'il est dément ». Le MMSE est un outil de dépistage : un score bas peut venir d'une confusion, d'une dépression, d'un faible niveau d'études ou d'un déficit sensoriel.")}` },
      { id: "bilan", titre: "2. Bilans chez le patient dément", src: ["gb_mmsef", "gb_cornf", "gb_katzf", "gb_l1804", "gb_dlr"], html: `
<ul>
<li><b>Psycho-cognitif</b> : MMSE du dossier (ne pas le refaire si récent), orientation, compréhension des consignes, comportement (agitation, opposition), thymie avec la <b>Cornell</b> si MMSE &lt; 15.</li>
<li><b>Douleur</b> : « si la patiente était démente, la demande orale ne suffirait pas car on ne pourrait pas la croire. Il faut alors bien confirmer à la palpation en regardant le faciès du patient. » Outils pour patient non communicant : fiche DECLIC (décryptage des cris, outil pédagogique, pas un score), échelle DOLOPLUS.</li>
<li><b>Fonctionnel</b> : privilégier l'observation des activités (transferts, marche, Tinetti) plutôt que des tests qui demandent des consignes complexes.</li>
<li><b>Autonomie</b> : Katz (catégorie Cd = dépendant et désorienté), Barthel.</li>
</ul>
${HC("Algoplus (5 items : visage, regard, plaintes, corps, comportements ; ≥ 2/5 = douleur probable) et Doloplus (10 items, /30, ≥ 5 = douleur) sont les échelles d'hétéro-évaluation de la douleur les plus utilisées chez le dément.")}` },
      { id: "comm", titre: "3. Communiquer et rééduquer", src: ["gb_l1804", "gb_l2504", "gb_gerdoc"], html: `
<ul>
<li>Se placer face au patient, à sa hauteur, capter son regard, se présenter à chaque séance.</li>
<li>Consignes <b>courtes</b>, une à la fois, avec des mots simples ; <b>montrer</b> le mouvement (« expliquer à la patiente et lui montrer, car démence ») ; faire avec lui (imitation).</li>
<li>Guider par le toucher : prises de main claires, accompagner le mouvement.</li>
<li>Privilégier les activités <b>fonctionnelles</b> et automatiques : se lever, marcher, s'asseoir, attraper un objet, plutôt que des exercices analytiques.</li>
<li>Répéter, garder des routines (même heure, même lieu, même kiné si possible), féliciter.</li>
<li>Environnement calme, lunettes et appareils auditifs en place, éviter de mettre en échec.</li>
<li>Sécurité : risque de chute élevé (troubles de l'attention, de l'équilibre, déambulation) ; aide technique simple (rollator) et surveillée.</li>
</ul>` },
      { id: "deb", titre: "4. Le cas DEB : Mme D., 86 ans", src: ["gb_deb"], html: `
<p>Mme D., 86 ans, admise aux urgences le 26/10/2023 à la demande du médecin traitant pour « DEG, diarrhées, incontinence, ne s'alimente plus, soins corporels douteux ». MMSE 11/30 (17/08/2021). ATCD : HTA, diabète de type 2, dyslipidémie, hypothyroïdie, lombarthrose avec polyarthralgies, colite et sigmoïdite. Positive au covid. Vit à domicile, famille demandeuse d'aide ; aurait mis l'aide-ménagère dehors. Tinetti de rentrée 12/28 ; transfert avec les accoudoirs ; déplacement avec aide humaine. Consigne de l'équipe : « stimuler Mme afin de travailler la marche avec rollator ».</p>
<p>Traitement : Amlor, Atenolol, Losartan (HTA), Sedistress, Xamas (anxiété), Durogesic patch (douleur chronique), L-thyroxine, Oméprazole, Unidiamicron et Metformine (diabète), Steovit D3, Atorvastatine, Asaflow, Serlain (dépression).</p>
${W("Le cas écrit « Asaflow = HTA » : l'Asaflow (acide acétylsalicylique à faible dose) est un antiagrégant plaquettaire, pas un antihypertenseur.")}
<p>Points de raisonnement : MMSE 11 = atteinte sévère, donc Cornell plutôt que GDS ; douleur à évaluer par l'observation (patch de fentanyl, polyarthralgies) ; polymédication avec psychotropes (risque de chute) ; dénutrition probable (« ne s'alimente plus ») ; covid : surveiller la respiration ; Tinetti 12 : risque × 5.</p>` }
    ],
    qcm: [
      q("de1", "def", "La confusion se distingue de la démence car elle est :", ["Aiguë et souvent réversible"], ["Chronique et progressive", "Toujours génétique", "Toujours définitive"], "gb_hors"),
      q("de2", "def", "Déclencheurs de confusion chez le patient hospitalisé selon le cours (plusieurs réponses) :", ["Déshydratation", "Changement d'environnement", "Médication", "Anesthésie"], ["Visite de la famille"], "gb_pts"),
      q("de3", "def", "Pourquoi demander si un MMSE a été fait même si l'anamnèse n'évoque pas de désorientation ?", ["La démence peut fluctuer"], ["C'est obligatoire légalement", "Pour gagner du temps", "Le MMSE remplace le Tinetti"], "gb_pts"),
      q("de4", "def", "Un MMSE à 22/30 :", ["Oriente vers une atteinte cognitive mais ne pose pas seul le diagnostic de démence"], ["Prouve une maladie d'Alzheimer", "Est normal", "Signe une confusion certaine"], "gb_mmsef"),
      q("de5", "def", "Démence la plus fréquente (hors cours) :", ["La maladie d'Alzheimer"], ["La démence fronto-temporale", "La démence de Creutzfeldt-Jakob", "La démence alcoolique"], "gb_hors"),
      q("de6", "def", "Démence avec fluctuations, hallucinations, signes parkinsoniens et chutes (hors cours) :", ["Démence à corps de Lewy"], ["Alzheimer typique", "Démence vasculaire pure", "Confusion post-opératoire"], "gb_hors"),
      q("de7", "def", "Démence évoluant « en marches d'escalier » après des AVC (hors cours) :", ["Démence vasculaire"], ["Alzheimer", "Fronto-temporale", "Corps de Lewy"], "gb_hors"),
      q("de8", "bilan", "Échelle de dépression adaptée au patient dément (MMSE &lt; 15) :", ["Cornell"], ["GDS 15", "QD2A", "Lawton"], "gb_cornf"),
      q("de9", "bilan", "La Cornell s'appuie sur :", ["L'observation et l'entourage (hétéro-évaluation)"], ["Un auto-questionnaire du patient seul", "Une prise de sang", "Un scanner"], "gb_cornf"),
      q("de10", "bilan", "Chez une patiente démente qui dit ne pas avoir mal :", ["Confirmer à la palpation en regardant le faciès"], ["La croire et passer", "Ne pas évaluer la douleur", "Faire un MMSE à la place"], "gb_l1804"),
      q("de11", "bilan", "Outils de douleur pour patient non communicant cités au cours (plusieurs réponses) :", ["DOLOPLUS", "Fiche DECLIC"], ["EVA seule", "DN4 seul"], "gb_dlr"),
      q("de12", "bilan", "La fiche DECLIC est :", ["Un outil pédagogique de décryptage des cris, pas un score"], ["Une échelle de 0 à 10", "Un test d'équilibre", "Un score de démence"], "gb_dlr"),
      q("de13", "bilan", "Algoplus (hors cours) : douleur probable si :", ["≥ 2/5"], ["≥ 25/30", "≥ 10/10", "≥ 50/100"], "gb_hors"),
      q("de14", "bilan", "Catégorie Katz du patient dépendant et désorienté :", ["Cd"], ["O", "A", "B"], "gb_katzf"),
      q("de15", "bilan", "Pour le bilan fonctionnel du patient dément, on privilégie :", ["L'observation d'activités (transferts, marche, Tinetti)"], ["Des tests à consignes complexes", "Aucun bilan", "Un test d'effort maximal"], "gb_l1804"),
      q("de16", "comm", "Consignes au patient dément :", ["Courtes, une à la fois, avec démonstration"], ["Longues et détaillées", "Écrites uniquement", "Données toutes en même temps"], "gb_l1804"),
      q("de17", "comm", "Pourquoi montrer le mouvement au patient dément ?", ["Il comprend mieux par imitation"], ["Pour le distraire", "Ce n'est pas utile", "Pour gagner du temps"], "gb_l1804"),
      q("de18", "comm", "Types d'exercices à privilégier chez le dément :", ["Fonctionnels et automatiques (se lever, marcher)"], ["Analytiques complexes", "Exercices de mémoire de chiffres", "Aucun exercice"], "gb_gerdoc"),
      q("de19", "comm", "Bonnes pratiques de communication (plusieurs réponses) :", ["Se placer face au patient, à sa hauteur", "Se présenter à chaque séance", "Garder des routines"], ["Parler fort de dos", "Changer de kiné chaque jour"], "gb_hors"),
      q("de20", "comm", "Environnement favorable au patient dément (plusieurs réponses) :", ["Calme", "Lunettes et appareils auditifs en place"], ["Bruyant", "Sombre"], "gb_gerdoc"),
      q("de21", "comm", "Le patient dément a un risque de chute :", ["Élevé (attention, équilibre, déambulation)"], ["Nul", "Plus faible que la moyenne", "Uniquement la nuit"], "gb_gerdoc"),
      q("de22", "deb", "Mme D. (DEB) a un MMSE de 11/30 :", ["Atteinte sévère (&lt; 18)"], ["Normal", "Atteinte légère", "Doute"], "gb_deb"),
      q("de23", "deb", "Mme D. (DEB) : Tinetti de rentrée 12/28 :", ["Risque de chute multiplié par 5"], ["Risque faible", "Normal", "Non interprétable"], "gb_deb"),
      q("de24", "deb", "Consigne de l'équipe pour Mme D. :", ["La stimuler pour travailler la marche avec rollator"], ["La laisser au lit", "La faire courir", "Lui interdire la marche"], "gb_deb"),
      q("de25", "deb", "Le cas DEB décrit l'Asaflow comme un traitement de l'HTA. En réalité c'est :", ["Un antiagrégant plaquettaire"], ["Un diurétique", "Un bêtabloquant", "Un antidiabétique"], "gb_deb"),
      q("de26", "deb", "Chez Mme D., quelle échelle de thymie choisir ?", ["Cornell (MMSE &lt; 15)"], ["GDS 15", "QD2A", "Hamilton en auto-questionnaire"], "gb_cornf"),
      q("de27", "deb", "Éléments du cas DEB qui augmentent le risque de chute (plusieurs réponses) :", ["Psychotropes (Xamas, Sedistress, Serlain)", "Antihypertenseurs multiples", "Démence"], ["Vitamine D", "Statine"], "gb_deb"),
      q("de28", "deb", "« Ne s'alimente plus, diarrhées » chez Mme D. orientent vers :", ["Un risque de dénutrition et de déshydratation"], ["Une obésité", "Une hyperhydratation", "Rien de particulier"], "gb_deb"),
      q("de29", "deb", "Le Durogesic (patch de fentanyl) chez Mme D. indique :", ["Une douleur chronique, à évaluer par l'observation"], ["Une absence de douleur", "Un diabète", "Une infection"], "gb_deb")
    ],
    patients: [
      { id: "gb_pdeb", nom: "Mme D., 86 ans · DEG chez une patiente démente (cas DEB)", origine: "cours", src: "gb_deb", desc: "Admise pour DEG, diarrhées, incontinence, ne s'alimente plus. MMSE 11/30, Tinetti 12/28, transferts avec accoudoirs, déplacements avec aide humaine. Polymédiquée, covid positive.", attrs: { fatigue: true, aide: "deamb", douleurs: [{ zone: "lombaire", type: "chronique", eva: 4 }] } }
    ],
    cas: [
      { id: "gb_cde1", origine: "cours", src: ["gb_deb", "gb_pts", "gb_cornf"], patient: "gb_pdeb", titre: "Mme D., 86 ans : DEG chez une patiente démente",
        fiche: "Mme D., 86 ans, admise aux urgences le 26/10/2023 pour DEG, diarrhées, incontinence, ne s'alimente plus, soins corporels douteux. MMSE 11/30 en 2021. HTA, diabète de type 2, hypothyroïdie, lombarthrose, colite. Positive au covid. Tinetti de rentrée 12/28.",
        etapes: [
          { type: "anamnese", titre: "Anamnèse (avec la famille si besoin)", consigne: "Choisis les questions utiles.", items: [
            { q: "Comment marchait-elle avant l'hospitalisation ?", r: "Information manquante dans le dossier : à demander à la famille.", p: 1 },
            { q: "Qui l'aide à domicile ?", r: "Famille demandeuse d'aide ; aide-ménagère mise en place mais congédiée.", p: 1 },
            { q: "Boit-elle et mange-t-elle ?", r: "Ne s'alimente plus, diarrhées.", p: 1 },
            { q: "A-t-elle des douleurs ?", r: "Elle dit non, mais elle a un patch de Durogesic : à vérifier par l'observation.", p: 1 },
            { q: "Est-elle déjà tombée ?", r: "Non précisé : à demander (nombre, dernière, relevé).", p: 1 },
            { q: "Que pensez-vous du traitement de la thyroïde ?", r: "Hors champ kiné.", p: 3 }
          ] },
          { type: "bilans", titre: "Bilans", consigne: "Choisis les bilans adaptés à une patiente démente, dans l'ordre.", ordre: ["Constat d'attitude", "Psycho-cognitif", "Douleur par observation", "Respiratoire", "Cutané-trophique", "Fonctionnel"], items: [
            { b: "Constat d'attitude", r: "Au fauteuil, regard perdu, chaussures ? lunettes ? rollator dans la chambre ?", ok: true },
            { b: "Psycho-cognitif", r: "MMSE 11 (dossier) ; Cornell avec l'équipe et la famille.", ok: true, tests: ["mmse", "gb_cornell"] },
            { b: "Douleur par observation", r: "Faciès à la palpation et aux mobilisations (DOLOPLUS).", ok: true },
            { b: "Respiratoire", r: "Covid positive : SpO2, FR, toux.", ok: true },
            { b: "Cutané-trophique", r: "Incontinence et dénutrition : sacrum, talons, pli cutané.", ok: true, tests: ["gb_braden"] },
            { b: "Fonctionnel", r: "Transferts avec accoudoirs ; Tinetti 12/28 ; marche avec rollator et aide humaine.", ok: true, tests: ["gb_tinetti"] },
            { b: "GDS 15", r: "Pas fiable avec un MMSE à 11 : Cornell.", ok: false },
            { b: "Testing analytique complet muscle par muscle", r: "Consignes trop complexes : bilan fonctionnel.", ok: false }
          ] },
          { type: "choix", titre: "Traitement", consigne: "Coche les éléments adaptés.", src: "gb_deb", items: [
            { t: "Stimuler la marche avec rollator, en sécurité", ok: true },
            { t: "Consignes courtes, démonstration, répétition", ok: true },
            { t: "Transferts fonctionnels répétés (assis-debout du fauteuil)", ok: true },
            { t: "Prévention des escarres et de l'alitement", ok: true },
            { t: "Exercices de mémorisation de listes de mots par le kiné", ok: false, why: "Pas le rôle du kiné ; on reste sur des activités fonctionnelles." }
          ] },
          { type: "lecture", titre: "Erreurs du cas", html: "<p>Le cas range l'Asaflow parmi les antihypertenseurs : c'est un antiagrégant plaquettaire. Les rubriques hygiène de vie, profession, AVJ et kiné antérieure sont vides : à l'examen, c'est à toi de repérer ce qui manque et de le demander.</p>" }
        ] }
    ]
  };
  // =====================================================================
  // FICHE 11 : TRANSFERTS ET CONSEILS AU PATIENT
  // =====================================================================
  const transf = {
    id: "gb_transferts", cell: "geria", titre: "Transferts, aides techniques et conseils au patient âgé", court: "Transferts et conseils",
    statut: "Construit à partir de « Conseils patients : transferts » (synthèse d'étudiant), du cours de base « Gériatrie », des notes de Lise (1804, DPM), des CR 2024-25 (24/10 et 07/11 : conseils de transfert, 24/04 : pratique) et de BILANS GÉRIA. Les conseils propres aux prothèses sont dans le pack OTR (ici seulement rappelés).",
    resume: [
      "Assis-debout : avancer les fesses au bord, reculer les pieds sous la chaise, mains sur les accoudoirs, pencher le tronc en avant (« nez au-dessus des orteils »), pousser et se redresser.",
      "Debout-assis : reculer jusqu'à sentir la chaise derrière les mollets, mains sur les accoudoirs, pencher en avant et <b>freiner</b> la descente (ne pas se laisser tomber).",
      "Ne pas se lever en tirant sur le rollator : il roule. On pousse sur les accoudoirs, puis on prend les poignées.",
      "Réglage du rollator ou de la canne : poignée à hauteur du grand trochanter ou du poignet, bras le long du corps, coude fléchi d'environ 30°.",
      "Marche au rollator : rester entre les pieds arrière, ne pas pousser le rollator trop loin devant ; freins serrés pour s'asseoir.",
      "Lever la nuit : s'asseoir au bord du lit quelques instants avant de se lever (hypotension orthostatique), lumière, chaussures fermées.",
      "Éviter le trapèze (perroquet) pour se redresser : il fait tirer sur les bras et ne travaille pas le transfert fonctionnel.",
      "Relevé du sol : côté, 4 pattes, appui stable, chevalier servant, assis ; ne pas se relever si douleur forte.",
      "Escaliers avec une prothèse ou un côté faible : on monte avec la bonne jambe, on descend avec la jambe opérée (« le bon monte au ciel, le mauvais descend en enfer »).",
      "Donner des consignes précises, une à la fois, et faire répéter ; sécuriser en se plaçant du côté du risque."
    ],
    pro: [
      { id: "ad", titre: "1. Le transfert assis-debout", src: ["gb_transf", "gb_gerdoc", "gb_l1804"], html: `
<ol>
<li>Vérifier que le fauteuil est stable (freins serrés si fauteuil roulant, repose-pieds relevés).</li>
<li>Avancer les fesses vers l'avant de l'assise.</li>
<li>Reculer les pieds sous la chaise, écartés de la largeur du bassin.</li>
<li>Placer les mains sur les accoudoirs (pas sur le rollator).</li>
<li>Pencher le tronc en avant : « le nez au-dessus des orteils ».</li>
<li>Pousser sur les bras et les jambes en même temps.</li>
<li>Se redresser complètement, regarder devant.</li>
<li>Attendre quelques secondes debout (stabilité, vertiges).</li>
<li>Prendre ensuite l'aide technique, une main après l'autre.</li>
</ol>
<p>Chez le patient en rétropulsion (DPM), les étapes 2, 3 et 5 sont les plus importantes : il faut lui montrer et répéter. « Transfert assis-debout en donnant des consignes précises ! »</p>
${W("Une version du support GERIA demande de mettre « les fesses au fond du fauteuil » avant le lever, alors que la synthèse des transferts demande d'avancer au bord : les fesses au fond, c'est pour l'<b>installation</b> assise (DPM) ; pour se <b>lever</b>, on avance au bord.")}` },
      { id: "da", titre: "2. Le transfert debout-assis et les transferts assis-assis", src: ["gb_transf", "gb_gerdoc"], html: `
<ol>
<li>S'approcher du siège, faire demi-tour complet avec l'aide technique.</li>
<li>Reculer jusqu'à sentir le siège derrière les mollets.</li>
<li>Serrer les freins du rollator, lâcher une main puis l'autre pour prendre les accoudoirs.</li>
<li>Pencher le tronc en avant et fléchir les genoux en <b>freinant</b> la descente.</li>
<li>S'asseoir doucement, puis reculer les fesses au fond.</li>
</ol>
<p>Défaut fréquent : se laisser tomber (faiblesse du quadriceps en excentrique, rétropulsion, peur). Exercice : levers et assises freinés, hauteur d'assise progressivement abaissée.</p>
<p><b>Assis-assis</b> (fauteuil roulant vers chaise, lit ou toilette) : rapprocher les deux sièges avec un petit angle, freins serrés, repose-pieds enlevés, avancer au bord, une main sur le siège d'arrivée, pivoter sur les pieds. Une planche de transfert aide le patient qui ne peut pas se mettre debout.</p>
<p><b>Couché-assis</b> : se tourner sur le côté, descendre les jambes du lit, pousser sur le coude puis la main pour s'asseoir (évite de forcer sur les abdominaux et le dos). Ne pas compter sur le trapèze : « éviter le perroquet ».</p>` },
      { id: "at", titre: "3. Aides techniques : choix et réglages", src: ["gb_transf", "gb_gerdoc", "gb_0424"], html: `
${T([
  ["Canne simple", "Léger déséquilibre ou douleur unilatérale", "Tenue du côté sain, avancée avec la jambe atteinte"],
  ["Canne tripode ou quadripode", "Besoin d'un appui plus stable", "Même principe, plus lourde"],
  ["Rollator (2 ou 4 roues, tribune)", "Instabilité, fatigue, rétropulsion", "Siège pour les pauses, freins ; tribune sans roues plus stable mais à soulever"],
  ["Fauteuil roulant", "Marche impossible ou limitée", "Freins, repose-pieds, coussin anti-escarre"]
], ["Aide", "Indication", "Remarques"])}
<p><b>Réglage</b> : patient debout, chaussé, bras le long du corps ; poignée à hauteur du <b>grand trochanter</b> ou du pli du <b>poignet</b>, ce qui donne un coude fléchi d'environ <b>30°</b>.</p>
<p><b>Marche au rollator</b> : rester « dans » le rollator (entre les pieds arrière), ne pas le pousser trop loin devant, regarder devant ; on peut faire compter jusqu'à 10 pas pour garder un rythme régulier.</p>
<p>À l'anamnèse : « si aide technique, demander depuis quand, qui l'a prescrite, pourquoi » (CR 24/04/2025). Au constat : est-elle à portée de main ? Le patient a-t-il le droit de s'en servir seul ?</p>` },
      { id: "cons", titre: "4. Conseils au patient et à l'entourage", src: ["gb_transf", "gb_gerdoc", "gb_l1804", "gb_1107"], html: `
<ul>
<li><b>Hypotension orthostatique</b> : se lever en deux temps (assis au bord du lit quelques instants, mouvements de chevilles), se rasseoir si la tête tourne, boire suffisamment.</li>
<li><b>Nuit</b> : veilleuse, chaise percée ou urinal près du lit, chemin dégagé jusqu'aux toilettes.</li>
<li><b>Logement</b> : enlever les tapis et les fils, barres d'appui dans la salle de bain et aux toilettes, rehausseur de toilette, chaise de douche, lit à bonne hauteur.</li>
<li><b>Chaussures</b> fermées, à talon bas, bien attachées ; pas de pantoufles ouvertes.</li>
<li><b>Animaux</b> : attention au chien ou au chat dans les jambes ; ne pas se pencher brusquement pour remplir la gamelle.</li>
<li><b>Téléalarme</b> : la porter en permanence (patiente « AEG PP » qui avait oublié son bip).</li>
<li><b>Escaliers</b> : tenir la rampe ; avec un côté faible ou opéré, monter avec la bonne jambe et descendre avec la jambe atteinte ; pour les précautions propres à la prothèse, voir le pack OTR.</li>
<li><b>Hydratation</b> : quantité précise par jour et raisons (entretien motivationnel), surtout chez celui qui boit peu pour éviter de se lever la nuit.</li>
</ul>` },
      { id: "limit", titre: "5. Quand le transfert pose problème", src: ["gb_transf", "gb_bilg", "gb_gerdoc"], html: `
${T([
  ["Faiblesse des membres inférieurs (quadriceps, fessiers)", "Levers de chaise progressifs, hauteur d'assise plus haute au début, renforcement fonctionnel"],
  ["Faiblesse des triceps brachiaux", "Push-up sur les accoudoirs ou sur la table"],
  ["Rétropulsion (DPM, post-chute)", "Installation, pieds reculés, tronc en avant, démonstration, tribune"],
  ["Hypotension orthostatique", "Lever en deux temps, surveillance de la TA (Schellong)"],
  ["Douleur", "Antalgie avant la séance, technique adaptée, aide humaine"],
  ["Troubles cognitifs", "Consignes courtes, montrer, répéter"],
  ["Peur de tomber", "Rassurer, se placer à côté, réussir des étapes simples"]
], ["Cause", "Réponse"])}
<p>Au bilan, le transfert s'observe : « Montrez-moi comment vous faites pour vous lever » ; on n'aide pas trop pour voir ce que le patient sait faire, et on cote : seul, seul mais pas sécuritaire, avec aide, impossible. L'équilibre assis se teste entre les transferts.</p>` }
    ],
    qcm: [
      q("tr1", "ad", "Pour se lever d'une chaise, le patient avance d'abord :", ["Les fesses au bord de l'assise"], ["Les pieds loin devant", "Le rollator à 1 m", "La tête en arrière"], "gb_transf"),
      q("tr2", "ad", "Position des pieds pour se lever :", ["Reculés sous la chaise, écartés de la largeur du bassin"], ["Joints et tendus devant", "Croisés", "Sur le repose-pieds"], "gb_transf"),
      q("tr3", "ad", "Consigne pour le tronc au lever :", ["Pencher en avant, le nez au-dessus des orteils"], ["Rester droit contre le dossier", "Se pencher en arrière", "Tourner le tronc"], "gb_transf"),
      q("tr4", "ad", "Où le patient place-t-il les mains pour se lever ?", ["Sur les accoudoirs"], ["Sur les poignées du rollator", "Sur la tête", "Sur les genoux du kiné"], "gb_transf"),
      q("tr5", "ad", "Pourquoi ne pas se lever en tirant sur le rollator ?", ["Il roule et peut partir vers l'avant"], ["Il est trop lourd", "C'est interdit par la loi", "Il se plie toujours"], "gb_transf"),
      q("tr6", "ad", "Une fois debout, avant de marcher :", ["Attendre quelques secondes pour vérifier stabilité et vertiges"], ["Partir tout de suite vite", "Fermer les yeux", "S'asseoir aussitôt"], "gb_transf"),
      q("tr7", "ad", "Étapes les plus importantes chez le patient en rétropulsion (plusieurs réponses) :", ["Pieds reculés", "Tronc penché en avant"], ["Tête en extension", "Fesses au fond de l'assise pour se lever"], "gb_l1804"),
      q("tr8", "da", "Pour s'asseoir, le patient recule jusqu'à :", ["Sentir le siège derrière les mollets"], ["Voir le siège en tournant la tête", "Toucher le siège avec la main en avançant", "Entendre le kiné compter"], "gb_transf"),
      q("tr9", "da", "Défaut fréquent au debout-assis :", ["Se laisser tomber"], ["Freiner trop", "S'asseoir trop lentement", "Fermer les yeux"], "gb_transf"),
      q("tr10", "da", "Se laisser tomber à l'assise traduit souvent (plusieurs réponses) :", ["Une faiblesse excentrique du quadriceps", "Une rétropulsion ou une peur"], ["Une hyperforce", "Une bonne maîtrise"], "gb_gerdoc"),
      q("tr11", "da", "Avant de s'asseoir avec un rollator :", ["Serrer les freins et lâcher une main après l'autre"], ["Lâcher le rollator d'un coup", "Pousser le rollator devant", "Laisser les freins desserrés"], "gb_transf"),
      q("tr12", "da", "Transfert fauteuil roulant vers chaise : préparation (plusieurs réponses) :", ["Freins serrés", "Repose-pieds enlevés", "Petit angle entre les deux sièges"], ["Sièges éloignés de 1 m", "Freins desserrés"], "gb_transf"),
      q("tr13", "da", "Aide pour un patient qui ne peut pas se mettre debout pour passer d'un siège à l'autre :", ["Planche de transfert"], ["Trapèze", "Canne simple", "Béquilles"], "gb_transf"),
      q("tr14", "da", "Couché-assis conseillé :", ["Se tourner sur le côté, descendre les jambes, pousser sur le coude puis la main"], ["Se redresser d'un coup en tirant sur le trapèze", "Rouler sur le ventre", "Se faire tirer par les bras"], "gb_transf"),
      q("tr15", "da", "Le trapèze (perroquet) est à éviter car :", ["Il fait tirer sur les bras et ne travaille pas le transfert fonctionnel"], ["Il est toujours cassé", "Il est réservé aux enfants", "Il fait mal au dos du kiné"], "gb_transf"),
      q("tr16", "at", "Hauteur de la poignée de canne ou de rollator :", ["Grand trochanter ou pli du poignet, coude fléchi d'environ 30°"], ["Hauteur de l'épaule", "Hauteur du genou", "Coude tendu à 0°"], "gb_transf"),
      q("tr17", "at", "La canne simple se tient :", ["Du côté sain"], ["Du côté atteint", "Des deux côtés alternativement", "Derrière le dos"], "gb_transf"),
      q("tr18", "at", "Aide la plus adaptée au patient en rétropulsion :", ["Rollator ou tribune (appui antérieur)"], ["Canne simple", "Aucune aide", "Béquilles axillaires"], "gb_l1804"),
      q("tr19", "at", "Marche au rollator : consigne (plusieurs réponses) :", ["Rester entre les pieds arrière", "Ne pas pousser le rollator trop loin devant"], ["Regarder ses pieds en permanence", "Marcher à 1 m derrière"], "gb_transf"),
      q("tr20", "at", "Si un patient a une aide technique, on demande (plusieurs réponses) :", ["Depuis quand", "Qui l'a prescrite", "Pourquoi"], ["Sa couleur", "Son prix exact"], "gb_0424"),
      q("tr21", "at", "La tribune sans roues :", ["Est plus stable mais doit être soulevée à chaque pas"], ["Roule toute seule", "Est un fauteuil roulant", "Ne sert qu'aux escaliers"], "gb_transf"),
      q("tr22", "cons", "Lever la nuit : conseil principal :", ["S'asseoir au bord du lit quelques instants avant de se lever"], ["Se lever d'un bond", "Garder la lumière éteinte", "Marcher pieds nus"], "gb_transf"),
      q("tr23", "cons", "Aménagements du logement conseillés (plusieurs réponses) :", ["Barres d'appui", "Rehausseur de toilette", "Enlever les tapis"], ["Ajouter des tapis épais", "Cirer le sol"], "gb_transf"),
      q("tr24", "cons", "Escaliers avec un côté opéré : on monte avec :", ["La bonne jambe"], ["La jambe opérée", "Les deux pieds joints en sautant", "Les mains seulement"], "gb_transf"),
      q("tr25", "cons", "Escaliers avec un côté opéré : on descend avec :", ["La jambe opérée"], ["La bonne jambe", "En courant", "À reculons sans rampe"], "gb_transf"),
      q("tr26", "cons", "Pourquoi insister sur le port de la téléalarme ?", ["Pour limiter le temps passé au sol après une chute"], ["Pour éviter les chutes", "Pour mesurer la TA", "Pour la décoration"], "gb_aegpp"),
      q("tr27", "cons", "Chez un patient qui boit peu pour ne pas se lever la nuit :", ["Donner une quantité précise et les raisons, et organiser le lever nocturne"], ["L'encourager à moins boire", "Ne rien dire", "Supprimer la chaise percée"], "gb_0313"),
      q("tr28", "cons", "Chaussures conseillées :", ["Fermées, talon bas, bien attachées"], ["Pantoufles ouvertes", "Talons hauts", "Chaussettes seules"], "gb_transf"),
      q("tr29", "limit", "Patient qui ne peut pas pousser sur les accoudoirs : exercice :", ["Push-up sur les accoudoirs ou la table (triceps)"], ["Étirement du psoas", "Marche rapide", "Relevé du sol"], "gb_0424"),
      q("tr30", "limit", "Pour un lever difficile par faiblesse des jambes, au début :", ["Assise plus haute, puis abaisser progressivement"], ["Assise la plus basse possible", "Lever sans les bras d'emblée", "Supprimer les levers"], "gb_transf"),
      q("tr31", "limit", "Au bilan des transferts, le kiné :", ["Observe en aidant le moins possible et cote le niveau d'autonomie"], ["Fait le transfert à la place du patient", "Ne regarde que la vitesse", "Ne fait pas de bilan"], "gb_bilg"),
      q("tr32", "limit", "Consigne de bilan des transferts :", ["« Montrez-moi comment vous faites pour vous lever »"], ["« Levez-vous le plus vite possible »", "« Je vais vous porter »", "« Ne bougez pas »"], "gb_bilg"),
      q("tr33", "ad", "Fesses « au fond du fauteuil » : quand ?", ["Pour l'installation assise (DPM), pas pour se lever"], ["Toujours pour se lever", "Jamais", "Uniquement au lit"], "gb_l1804")
    ],
    patients: [
      { id: "gb_ptr", nom: "M. F., 85 ans · transferts difficiles au retour d'hospitalisation (cas inventé)", origine: "invente", src: "gb_transf", desc: "Se lève en tirant sur son rollator, se laisse tomber à l'assise, se lève vite la nuit pour uriner. Vit seul avec un chat.", attrs: { aide: "deamb", fatigue: true, vertige: true } }
    ],
    cas: [
      { id: "gb_ctr1", origine: "invente", src: ["gb_transf", "gb_gerdoc"], patient: "gb_ptr", titre: "M. F., 85 ans : sécuriser les transferts avant le retour à domicile",
        fiche: "M. F., 85 ans, hospitalisé 12 jours pour une déshydratation avec chute. Rentre à domicile dans 5 jours. Rollator 4 roues. Se lève en tirant sur le rollator, se laisse tomber à l'assise, vertiges au lever.",
        etapes: [
          { type: "bilans", titre: "Bilans", consigne: "Choisis les bilans utiles, dans l'ordre.", ordre: ["Constat d'attitude", "Musculaire", "Fonctionnel"], items: [
            { b: "Constat d'attitude", r: "Rollator loin du fauteuil, freins non serrés, pantoufles ouvertes.", ok: true },
            { b: "Musculaire", r: "Quadriceps et triceps brachiaux 4/5 en fonctionnel.", ok: true, tests: ["tu"] },
            { b: "Fonctionnel", r: "Lever en tirant sur le rollator, assise non freinée, Schellong positif.", ok: true, tests: ["gb_schellong", "gb_tinetti"] },
            { b: "Berg et Tinetti et TUG à la suite", r: "Trop de tests redondants.", ok: false }
          ] },
          { type: "choix", titre: "Conseils", consigne: "Coche les conseils corrects.", src: "gb_transf", items: [
            { t: "Avancer au bord, reculer les pieds, mains sur les accoudoirs, nez au-dessus des orteils", ok: true },
            { t: "Prendre le rollator une fois debout et stable", ok: true },
            { t: "Reculer jusqu'à sentir le siège derrière les mollets, freins serrés, freiner la descente", ok: true },
            { t: "S'asseoir au bord du lit avant de se lever la nuit, urinal près du lit, veilleuse", ok: true },
            { t: "Chaussures fermées, attention au chat", ok: true },
            { t: "Se lever en tirant sur le rollator, freins desserrés pour aller plus vite", ok: false, why: "Le rollator roule : risque de chute vers l'avant." },
            { t: "Utiliser le trapèze au lit pour se redresser", ok: false, why: "À éviter : il ne travaille pas le transfert fonctionnel." }
          ] },
          { type: "lecture", titre: "À retenir", html: "<p>Les consignes de transfert se donnent étape par étape, se montrent et se font répéter. Le kiné vérifie le réglage du rollator (poignées au grand trochanter ou au poignet, coude à 30°), l'environnement et la tension au lever.</p>" }
        ] }
    ]
  };
  // =====================================================================
  // ENREGISTREMENT, TESTS, REMARQUES
  // =====================================================================
  const FICHES = [examen, anam, bilans, echelles, chute, dpm, immob, denut, aeg, dement, transf];
  for (const p of FICHES) M.PATHOS[p.id] = p;
  const CELL = M.CELLS.find(c => c.id === "geria");
  if (CELL) {
    CELL.pathos = CELL.pathos || [];
    for (const p of FICHES) if (!CELL.pathos.includes(p.id)) CELL.pathos.push(p.id);
    CELL.bientot = (CELL.bientot || []).filter(x => !/chute|alt[ée]ration|AEG|dément|démence|glissement|désadaptation|immobilisation|dénutrition|sarcopénie|transfert/i.test(x));
  }

  const TT = {
    gb_tinetti: { nom: "Tinetti (POMA) : équilibre et marche", cat: "Équilibre", but: "Évaluer l'équilibre et la marche de la personne âgée et estimer le risque de chute.",
      deroul: "Équilibre (/16) sur chaise dure sans accoudoirs : équilibre assis, se lever, tentatives, équilibre debout immédiat et prolongé, poussées sternales pieds joints, yeux fermés, tour de 360°, s'asseoir. Marche (/12) dans un couloir, rythme habituel puis plus rapide mais sûr, avec l'aide technique habituelle : mise en route, longueur et hauteur du pas, symétrie, continuité, trajectoire, tronc, écartement des talons.",
      faux: ["Se lever, marcher 3 m, faire demi-tour et se rasseoir, chronométré.", "14 items cotés de 0 à 4, score sur 56.", "Marcher 6 minutes le plus loin possible."],
      cot: "Score /28 (équilibre /16 + marche /12).", positif: "&lt; 26 = problème ; 24-27 risque peu élevé ; 19-24 risque élevé ; &lt; 19 = risque de chute × 5 ; 28 normal.", diag: "Risque de chute, troubles de l'équilibre et de la marche.", incl: "Échelle clinique, « LE test en gériatrie », à connaître item par item pour la MSP.", src: ["gb_tinf", "gb_testsgn", "gb_testsg"], video: yt("Tinetti test équilibre marche") },
    gb_unipodal: { nom: "Test unipodal (appui monopodal)", cat: "Équilibre", but: "Dépister un risque de chute par la tenue sur un pied.",
      deroul: "Debout, yeux ouverts, sans appui, le patient lève un pied ; on chronomètre jusqu'à 30 s maximum ; meilleur de 2 ou 3 essais, de chaque côté.",
      faux: ["Pieds joints, yeux fermés, 30 s.", "Marcher en tandem sur une ligne de 3 m.", "Se lever 5 fois d'une chaise."],
      cot: "Temps en secondes.", positif: "&lt; 5 s = risque de chute.", diag: "Risque de chute, déficit d'équilibre.", incl: "Test de dépistage simple.", src: ["gb_tugf", "gb_hors"], video: yt("test appui unipodal personne âgée") },
    gb_2mwt: { nom: "Test de marche de 2 minutes (2MWT)", cat: "Marche", but: "Mesurer la capacité de marche et l'endurance d'un patient fatigable.",
      deroul: "Dans un couloir balisé, le patient marche 2 minutes à son rythme, le plus loin possible, avec son aide technique ; on note la distance, la dyspnée (Borg, Sadoul), la SpO2 et les arrêts.",
      faux: ["Marcher 10 m le plus vite possible.", "Monter le plus de marches possible en 2 minutes.", "Faire des levers de chaise pendant 2 minutes."],
      cot: "Distance en mètres.", positif: "Repère du cours : 110 à 130 m pour un patient âgé avec aide technique ; en dessous, endurance réduite.", diag: "Déconditionnement, endurance de marche.", incl: "Mesure ; préféré au 6MWT chez le patient fatigable.", src: ["gb_0313", "gb_1114"], video: yt("2 minute walk test") },
    gb_6mwt: { nom: "Test de marche de 6 minutes (6MWT)", cat: "Marche", but: "Évaluer la capacité fonctionnelle à l'effort sous-maximal.",
      deroul: "Couloir de 30 m balisé ; marcher le plus loin possible en 6 minutes, pauses autorisées ; encouragements standardisés ; SpO2, FC et Borg avant et après.",
      faux: ["Courir 6 minutes sur un tapis à vitesse imposée.", "Marcher 6 m chronométrés.", "Marcher 2 minutes."],
      cot: "Distance en mètres.", positif: "Normes des supports : femme 482 m, homme 550 m ; &lt; 300 m = capacité réduite.", diag: "Capacité à l'effort.", incl: "Mesure ; à faire après le Tinetti, souvent trop long en géria.", src: ["gb_testsgn", "gb_bilg"], video: yt("6 minute walk test") },
    gb_chair30: { nom: "Lever de chaise en 30 secondes (Senior Fitness Test)", cat: "Force", but: "Évaluer la force fonctionnelle des membres inférieurs.",
      deroul: "Chaise sans accoudoirs contre un mur, bras croisés sur la poitrine ; se lever complètement et se rasseoir le plus de fois possible en 30 s.",
      faux: ["Se lever 5 fois le plus vite possible, chronométré.", "Se lever une fois et marcher 3 m.", "Tenir accroupi 30 s."],
      cot: "Nombre de levers en 30 s.", positif: "Normes : femme ≈ 13, homme ≈ 14 (12,8 / 14,3 selon le tableau) ; en dessous, force insuffisante.", diag: "Faiblesse des membres inférieurs, risque de chute.", incl: "Mesure de performance.", src: ["gb_testsg", "gb_0313"], video: yt("30 second chair stand test") },
    gb_sts5: { nom: "5 levers de chaise chronométrés (5 times sit to stand)", cat: "Force", but: "Mesurer la force fonctionnelle des membres inférieurs.",
      deroul: "Bras croisés, se lever et se rasseoir 5 fois le plus vite possible ; on chronomètre.",
      faux: ["Compter les levers en 30 s.", "Se lever une seule fois.", "Lever de chaise avec les bras obligatoirement."],
      cot: "Temps en secondes.", positif: "Hors cours (EWGSOP2) : &gt; 15 s = force basse.", diag: "Faiblesse, sarcopénie probable.", incl: "Mesure.", src: ["gb_hors", "gb_l1804"], video: yt("five times sit to stand test") },
    gb_armcurl: { nom: "Arm curl test 30 s (Senior Fitness Test)", cat: "Force", but: "Évaluer la force des membres supérieurs.",
      deroul: "Assis, haltère de 3 kg (femme : souvent 2,3 kg dans la version d'origine), flexions complètes du coude le plus de fois possible en 30 s.",
      faux: ["Serrer un dynamomètre 3 fois.", "Push-up sur les accoudoirs pendant 1 minute.", "Lever les bras au-dessus de la tête 10 fois."],
      cot: "Nombre de flexions en 30 s.", positif: "Normes des supports : femme 13, homme 16.", diag: "Force des membres supérieurs.", incl: "Mesure.", src: ["gb_testsg"], video: yt("arm curl test senior fitness") },
    gb_handgrip: { nom: "Force de préhension (handgrip, dynamomètre)", cat: "Force", but: "Mesurer la force globale, marqueur de sarcopénie et de dénutrition.",
      deroul: "Assis, coude à 90°, avant-bras neutre ; serrer le dynamomètre au maximum ; 3 essais par main, on garde la meilleure valeur.",
      faux: ["Soulever un haltère de 3 kg en 30 s.", "Pincer une feuille entre pouce et index.", "Serrer la main du kiné et coter de 0 à 5."],
      cot: "kg.", positif: "Cours : &lt; 15 kg = risque de dénutrition, de perte fonctionnelle et de dépendance. Hors cours (EWGSOP2) : &lt; 27 kg homme, &lt; 16 kg femme.", diag: "Sarcopénie, fragilité.", incl: "Mesure.", src: ["gb_0313", "gb_testsgn", "gb_hors"], video: yt("handgrip dynamometer test") },
    gb_sppb: { nom: "SPPB (Short Physical Performance Battery)", cat: "Fonctionnel", but: "Évaluer la performance physique des membres inférieurs (hors cours).",
      deroul: "Équilibre pieds joints, semi-tandem, tandem (10 s chacun) ; vitesse de marche sur 4 m ; 5 levers de chaise chronométrés. Chaque partie /4.",
      faux: ["Se lever, marcher 3 m, revenir.", "14 items d'équilibre cotés de 0 à 4.", "Marcher 6 minutes."],
      cot: "Score /12.", positif: "&lt; 10 = risque de chute et de dépendance ; ≤ 8 = performance basse (sarcopénie sévère selon EWGSOP2).", diag: "Fragilité, sarcopénie.", incl: "Batterie de performance, complément hors cours.", src: ["gb_hors"], video: yt("SPPB short physical performance battery") },
    gb_gds: { nom: "Geriatric Depression Scale (GDS 15)", cat: "Psycho-cognitif", but: "Dépister une dépression chez la personne âgée.",
      deroul: "15 questions fermées oui/non posées au patient (auto-évaluation) sur la semaine écoulée.",
      faux: ["19 items observés avec l'entourage.", "17 items cotés par entretien clinique.", "30 points d'orientation, mémoire et langage."],
      cot: "Score /15.", positif: "0-5 normal ; 5-10 dépression légère ; 11-15 dépression sévère.", diag: "Dépression.", incl: "Dépistage ; peu fiable si troubles cognitifs sévères (préférer la Cornell).", src: ["gb_gdsf", "gb_testsgn"], video: yt("Geriatric Depression Scale") },
    gb_cornell: { nom: "Échelle de Cornell (dépression dans la démence)", cat: "Psycho-cognitif", but: "Évaluer une dépression chez le patient dément.",
      deroul: "19 items cotés 0, 1 ou 2 à partir de l'entretien avec le soignant ou la famille puis avec le patient (humeur, comportement, signes physiques, rythmes, idéation).",
      faux: ["15 questions oui/non posées au patient seul.", "3 items d'anxiété cotés de 1 à 5.", "13 items vrai/faux en auto-questionnaire."],
      cot: "Score /38.", positif: "≥ 10 = dépression probable (les tranches varient selon les supports).", diag: "Dépression du dément.", incl: "Hétéro-évaluation, si MMSE &lt; 15.", src: ["gb_cornf", "gb_testsgn"] },
    gb_covi: { nom: "Échelle d'anxiété de Covi", cat: "Psycho-cognitif", but: "Évaluer l'intensité de l'anxiété.",
      deroul: "3 items cotés de 1 à 5 par le soignant : discours du patient, comportement, plaintes somatiques.",
      faux: ["15 questions oui/non sur la dépression.", "19 items avec l'entourage.", "Questionnaire de 13 items vrai/faux."],
      cot: "Score de 3 à 15.", positif: "Plus le score est élevé, plus l'anxiété est importante.", diag: "Anxiété.", incl: "Hétéro-évaluation rapide.", src: ["gb_q2d", "gb_0313"] },
    gb_q2d: { nom: "QD2A de Pichot", cat: "Psycho-cognitif", but: "Dépister une dépression.",
      deroul: "Auto-questionnaire de 13 affirmations, réponse vrai ou faux.",
      faux: ["Échelle visuelle de la douleur de 0 à 10.", "3 items d'anxiété de 1 à 5.", "19 items avec l'entourage."],
      cot: "Score /13.", positif: "≥ 7 = dépression probable.", diag: "Dépression.", incl: "Auto-questionnaire (ce n'est pas une échelle de douleur).", src: ["gb_q2d"] },
    gb_katz: { nom: "Échelle de Katz (AVJ de base)", cat: "Autonomie", but: "Évaluer la dépendance dans les activités de base.",
      deroul: "Cotation de se laver, s'habiller, transfert et déplacements, aller à la toilette, continence, manger ; formulaire belge : chaque item de 1 (indépendant) à 4 (dépendant), plus l'orientation dans le temps et l'espace.",
      faux: ["8 activités instrumentales (téléphone, courses, argent).", "10 items notés sur 100.", "14 items d'équilibre."],
      cot: "Catégories O, A, B, C, Cd.", positif: "Plus la catégorie est élevée, plus la dépendance est grande ; Cd = C + désorientation.", diag: "Dépendance, forfait de soins INAMI.", incl: "Échelle administrative et clinique.", src: ["gb_katzf"] },
    gb_lawton: { nom: "Échelle de Lawton (IADL)", cat: "Autonomie", but: "Évaluer l'autonomie dans les activités instrumentales.",
      deroul: "8 items : téléphone, courses, préparation des repas, ménage, lessive, transports, médicaments, gestion de l'argent.",
      faux: ["Se laver, s'habiller, manger, continence.", "10 items sur 100 dont escaliers.", "Questionnaire de dépression."],
      cot: "Score de 0 à 8.", positif: "8 = autonome ; plus le score est bas, plus la dépendance est grande.", diag: "Perte d'autonomie instrumentale.", incl: "Peu adapté au patient hospitalisé.", src: ["gb_lawf"] },
    gb_barthel: { nom: "Index de Barthel", cat: "Autonomie", but: "Mesurer l'indépendance fonctionnelle.",
      deroul: "10 items : alimentation, bain, toilette personnelle, habillage, selles, vessie, toilettes, transferts lit-fauteuil, déplacements, escaliers.",
      faux: ["8 activités instrumentales.", "Catégories O, A, B, C, Cd.", "28 points d'équilibre et de marche."],
      cot: "Score /100.", positif: "100 autonome ; 91-99 dépendance légère ; 61-90 modérée ; 21-60 sévère ; 0-20 totale.", diag: "Dépendance.", incl: "Souvent réalisé par l'ergothérapeute.", src: ["gb_barf"] },
    gb_mna: { nom: "MNA (Mini Nutritional Assessment)", cat: "Nutrition", but: "Dépister la dénutrition de la personne âgée.",
      deroul: "Dépistage en 6 items (appétit, perte de poids, motricité, stress aigu, troubles neuropsychologiques, BMI) puis, si besoin, évaluation complète en 18 items.",
      faux: ["Mesurer le pli cutané seul.", "Peser une fois sans calcul.", "15 questions sur l'humeur."],
      cot: "Dépistage /14, total /30.", positif: "Dépistage : 12-14 normal, 8-11 risque, 0-7 dénutrition. Total : ≥ 24 normal, 17-23,5 risque, &lt; 17 dénutrition.", diag: "Dénutrition.", incl: "Cité au cours, cotation hors cours.", src: ["gb_gerdoc", "gb_hors"] },
    gb_norton: { nom: "Échelle de Norton (risque d'escarre)", cat: "Cutané", but: "Estimer le risque d'escarre (hors cours pour la cotation).",
      deroul: "5 items cotés de 1 à 4 : état général, état mental, activité, mobilité, incontinence.",
      faux: ["6 items dont humidité et friction, total 6 à 23.", "Mesure de la taille de l'escarre.", "Test de pression capillaire."],
      cot: "Score de 5 à 20.", positif: "≤ 14 = risque d'escarre.", diag: "Risque d'escarre.", incl: "Échelle de prédiction.", src: ["gb_hors", "gb_gerdoc"] },
    gb_braden: { nom: "Échelle de Braden (risque d'escarre)", cat: "Cutané", but: "Estimer le risque d'escarre (hors cours pour la cotation).",
      deroul: "6 items : perception sensorielle, humidité, activité, mobilité, nutrition (cotés 1 à 4), friction et cisaillement (1 à 3).",
      faux: ["5 items cotés 1 à 4, total 5 à 20.", "Mesure du diamètre de la plaie.", "Test du godet."],
      cot: "Score de 6 à 23.", positif: "≤ 18 = risque ; plus le score est bas, plus le risque est grand.", diag: "Risque d'escarre.", incl: "Échelle de prédiction.", src: ["gb_hors", "gb_gerdoc"] },
    gb_sadoul: { nom: "Échelle de dyspnée de Sadoul", cat: "Respiratoire", but: "Coter la dyspnée selon le niveau d'effort.",
      deroul: "On demande au patient à partir de quel effort il est essoufflé : stade 0 (aucune dyspnée) à 5 (dyspnée au moindre effort ou au repos).",
      faux: ["Le patient cote son effort de 6 à 20.", "On compte la fréquence respiratoire pendant 1 minute.", "On mesure la SpO2 au repos."],
      cot: "Stades 0 à 5 (6 stades).", positif: "Plus le stade est élevé, plus la dyspnée est invalidante.", diag: "Dyspnée fonctionnelle.", incl: "Échelle clinique (détails hors cours géria).", src: ["gb_hors", "gb_0313"] },
    gb_borg: { nom: "Échelle de Borg", cat: "Respiratoire", but: "Mesurer l'effort ou la dyspnée perçus.",
      deroul: "Pendant ou après l'effort, le patient montre sur l'échelle son niveau : RPE de 6 à 20, ou CR10 de 0 à 10 pour la dyspnée.",
      faux: ["Stades 0 à 4 selon la marche à plat.", "Cotation de la douleur de 0 à 100.", "Comptage des pas."],
      cot: "6-20 (effort) ou 0-10 (dyspnée).", positif: "Sert à doser l'intensité (souvent 3-4/10 ou 12-14/20 en réentraînement).", diag: "Tolérance à l'effort.", incl: "Auto-évaluation.", src: ["gb_hors"] },
    gb_mmrc: { nom: "Échelle mMRC de dyspnée", cat: "Respiratoire", but: "Coter la dyspnée dans la vie quotidienne.",
      deroul: "Le patient choisit la phrase qui le décrit : 0 (dyspnée à l'effort intense) à 4 (trop essoufflé pour sortir ou s'habiller).",
      faux: ["Échelle de 6 à 20 pendant l'effort.", "Stades 0 à 5 de Sadoul.", "Score de 0 à 28."],
      cot: "Stades 0 à 4.", positif: "Stade 2 : marche plus lentement que les gens de son âge ou doit s'arrêter à son propre rythme à plat.", diag: "Dyspnée chronique.", incl: "Échelle déclarative (hors cours).", src: ["gb_hors"] },
    gb_schellong: { nom: "Test de Schellong (hypotension orthostatique)", cat: "Cardio-vasculaire", but: "Rechercher une hypotension orthostatique.",
      deroul: "TA et FC après 5 à 10 minutes couché, puis debout à 1, 3 et 5 minutes ; on note les symptômes.",
      faux: ["TA prise une seule fois assis.", "Marcher 6 minutes puis prendre la TA.", "Mesurer la SpO2 couché puis debout."],
      cot: "Variation de TA (mmHg) et de FC.", positif: "Baisse de la systolique ≥ 20 mmHg ou de la diastolique ≥ 10 mmHg.", diag: "Hypotension orthostatique.", incl: "Test clinique ; utile si vertiges au lever ou après alitement.", src: ["gb_0313", "gb_hors"] },
    gb_homans: { nom: "Signe de Homans (TVP)", cat: "Cardio-vasculaire", but: "Rechercher une thrombose veineuse du mollet.",
      deroul: "Décubitus dorsal, jambe tendue : flexion dorsale passive du pied avec pression modérée ; on cherche une douleur du mollet. Associer la recherche d'œdème, chaleur, diminution du ballant.",
      faux: ["Flexion de hanche jambe tendue jusqu'à la douleur lombaire.", "Pression sur le talon en position debout.", "Percussion du tendon d'Achille."],
      cot: "Positif / négatif.", positif: "Douleur du mollet à la flexion dorsale ; signe peu fiable seul (hors cours : score de Wells).", diag: "Suspicion de TVP : pas de massage ni de mobilisation, avis médical.", incl: "Signe clinique.", src: ["gb_bilg", "gb_hors"] }
  };
  for (const k in TT) if (!M.TESTS[k]) M.TESTS[k] = TT[k];

  const R = (g, t, s, txt) => M.REMARQUES.push({ g, t, s, txt });
  const CO = "Contradictions entre supports", ER = "Erreurs repérées", AV = "À vérifier avec tes profs";
  R(CO, "MMSE : tranches qui se chevauchent", "gb_testsgn", "Les supports donnent 24-26 = doute ou léger, &lt; 24 = démence, 18-23 = modéré, &lt; 18 = sévère : les bornes se recouvrent. Retiens les seuils 24 et 18.");
  R(ER, "MMSE ≤ 24 : « c'est sûr qu'il est dément »", "gb_ech", "Le cours ECHELLES l'écrit, mais le MMSE est un dépistage : un score bas peut venir d'une confusion, d'une dépression, du niveau d'études ou d'un déficit sensoriel.");
  R(CO, "Tinetti : deux grilles d'interprétation", "gb_tinf", "Le formulaire dit &lt; 26 = problème et &lt; 19 = risque × 5 ; TESTS GÉRIA+NEURO dit 24-27 risque peu élevé, 19-24 élevé, 28 normal ; les notes 1910 disent « 26 ça va encore ». Retiens 28 normal, &lt; 26 problème, &lt; 19 risque × 5.");
  R(CO, "TUG : seuils différents", "gb_tugf", "Fiche TUG : &lt; 10 s normal, 10-20 s fragile, &gt; 20 s bilan approfondi ; M.TESTS (pack de base) : &gt; 13,5 s ; rapport de stage : 14 s ; notes 1910 : « &lt; 20 s = indépendant ». Pour la géria, utilise la fiche TUG du cours.");
  R(ER, "Get up and go chronométré à 33 s", "gb_0313", "Le cas Hugo écrit « Get up and go : 33 s (&gt; 30 s risque très élevé) ». Le Get up and go n'est pas chronométré (cotation de 1 à 5) : il s'agit du TUG. Une synthèse cote aussi le Get up and go « de 1 à 15 », ce qui est faux.");
  R(CO, "Berg : plusieurs seuils", "gb_bergf", "41-56 / 21-40 / 0-20 pour le niveau de marche, 45 comme seuil de chute, ≤ 51 avec chute ou ≤ 42 sans chute pour un risque ≥ 50 %. Ce ne sont pas des contradictions mais des usages différents : précise lequel tu cites.");
  R(CO, "Cornell et Hamilton : tranches variables", "gb_cornf", "Les tranches de la Cornell diffèrent entre trois supports ; pour l'Hamilton, une synthèse donne &lt; 7, 8-13, 14-18, 19-22, &gt; 23 alors que le formulaire retient &gt; 15. Retiens Cornell ≥ 10, Hamilton &gt; 15.");
  R(ER, "Hamilton présentée comme échelle d'anxiété", "gb_hamf", "Une synthèse range l'Hamilton (HDRS 17) dans l'anxiété : c'est une échelle de dépression. L'anxiété se cote avec la COVI.");
  R(ER, "QD2A présenté comme échelle de douleur", "gb_q2d", "Le QD2A de Pichot est un questionnaire de dépression (13 items, ≥ 7), pas une échelle de douleur.");
  R(CO, "GDS 15 : borne 5 dans deux tranches", "gb_gdsf", "0-5 normal et 5-10 dépression légère : 5 appartient aux deux. Considère ≥ 6 comme suspect, à confirmer.");
  R(CO, "Barthel : « 90/120 » et autres versions", "gb_barf", "Une synthèse mentionne un Barthel « sur 120 » ; le formulaire est sur 100. La Katz existe aussi en version 6-0 et en version belge 1-4 par item.");
  R(CO, "Relevé du sol en gériatrie", "gb_l1804", "Notes de Lise : « PAS DE RELEVÉS DE SOL EN GÉRIATRIE » ; cas Charles (13/03/2025) : « apprentissage des relevés de sol » en court terme ; d'autres supports le placent en long terme ou « toujours en dernier ». Retiens : pas en début de prise en charge chez le patient fragile, oui plus tard si le patient en est capable. À faire confirmer.");
  R(CO, "Fesses au fond ou au bord du fauteuil", "gb_transf", "Le support GERIA demande les fesses au fond du fauteuil, la synthèse des transferts demande d'avancer au bord pour se lever. Les deux sont justes à des moments différents : fond = installation assise (DPM), bord = lever.");
  R(ER, "Hypertonie « appositionnelle »", "gb_gerdoc", "Le terme juste est hypertonie oppositionnelle.");
  R(ER, "50 % de décès placé sous la rhabdomyolyse", "gb_gerdoc", "La statistique « 50 % des personnes restées plus d'1 h au sol décèdent dans les 6 mois » concerne le séjour prolongé au sol, pas la seule rhabdomyolyse.");
  R(AV, "Stratégie de hanche « qui vieillit le mieux »", "gb_resume", "Une synthèse l'écrit ; en pratique, la stratégie de cheville s'altère et la hanche compense. Demande la formulation attendue.");
  R(AV, "« 1er exercice : diminuer la base »", "gb_resume", "Une synthèse commence la progression d'équilibre par réduire la base de sustentation ; les CR progressent de la base large vers la base étroite. Partir du plus facile.");
  R(ER, "Forme subaiguë « semaines/jours »", "gb_gerdoc", "Aiguë = jours, subaiguë = semaines.");
  R(ER, "Coquilles « 65 % » et « 80 % »", "gb_gerdoc", "Certains chiffres d'épidémiologie des chutes sont recopiés avec des pourcentages incohérents (65 %, 80 %) entre supports : retiens 30 % après 65 ans, 40 % après 80 ans.");
  R(CO, "Norton et Braden : rôles", "gb_gerdoc", "Un support présente Norton comme « évaluation » et Braden comme « prédiction » ; les deux sont des échelles de prédiction du risque d'escarre (cotations hors cours).");
  R(AV, "Lawton à l'hôpital", "gb_lawf", "Le Lawton est noté « non applicable au patient hospitalisé » : à utiliser plutôt en anamnèse de l'état antérieur.");
  R(CO, "6MWT : inutile ou utilisé ?", "gb_1114", "Le prof préfère le 2MWT chez la patiente fatigable, d'autres supports proposent le 6MWT « après le Tinetti ». Choisis selon la fatigue et justifie.");
  R(CO, "Ordre : transferts ou équilibre assis d'abord", "gb_0313", "Le CR 13/03 donne assis-debout, équilibre, debout-assis ; d'autres supports testent l'équilibre assis avant tout transfert. Justifie ton ordre par la sécurité.");
  R(ER, "Asaflow classé comme antihypertenseur", "gb_deb", "Le cas DEB écrit « Asaflow = HTA » : c'est un antiagrégant plaquettaire (aspirine à faible dose). Mme B. (1804) le cite correctement comme antithrombotique.");
  R(CO, "Cas AEG PP : quelle aide technique ?", "gb_aegpp", "Canne quadripode à domicile, rollator 4 roues dans la chambre, appui « sur tribune » aux transferts : à clarifier. L'objectif « Soulager la douleur » est à reformuler (« diminuer la douleur »).");
  R(ER, "Charles : fatigue 8/10 alors qu'il est reposé", "gb_0313", "Le bilan donne une fatigue ENA 8/10 tout en notant qu'il se sent reposé, sans sieste : incohérence (peut-être 2/10).");
  R(ER, "Hugo : amyotrophie avec quadriceps 5/5", "gb_0313", "Amyotrophie des jambes et des cuisses mais quadriceps 5/5 bilatéral : surprenant chez un homme de 95 ans dénutri, handgrip 12 kg, qui ne se lève pas sans accoudoirs. Le testing « fonctionnel adapté » surestime probablement.");
  R(CO, "Réadmission : canne ou tribune", "gb_1114", "Le même cas cite une canne le 14/11 et une tribune le 21/11 : demande l'aide technique réellement utilisée.");
  R(AV, "Dates du cas 1804", "gb_l1804", "Le document est daté du 18/04/2023 mais décrit une entrée le 03/05/23 et un scanner le 07/05 : dates incohérentes, sans conséquence clinique.");
  R(ER, "« Relevé de chaise en 30 s : 18 s pour en faire 5 »", "gb_l1804", "Ce n'est pas un lever de chaise en 30 s mais un 5 levers chronométré (18 s, au-dessus du seuil de 15 s de l'EWGSOP2, hors cours).");
  R(AV, "Grille d'évaluation géria 2026-27", "gb_fiche", "La fiche /100 connue date des années précédentes ; la grille 2026-27 de la cellule géria n'est pas dans tes fichiers.");
  R(AV, "Verbes des objectifs dans les cas", "gb_0313", "Plusieurs cas (Hugo, Charles) utilisent « renforcer », « travailler » ; les profs demandent « améliorer » (« améliorer la force »).");
})();
