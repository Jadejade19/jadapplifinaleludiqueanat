"use strict";
// MSP Neuro : troubles du mouvement (syndrome extrapyramidal et maladie de Parkinson, syndrome cérébelleux non vasculaire, syndrome vestibulaire).
// Sources : CR MSP neuro 2026-27 (cours 1, 3, Delobel, oral 22/10, exercices 05/11), CR 2024-25 (Parkinson 13/02, 20/02, 27/02, 13/03 ; cérébelleux 20/03, 27/03 ; bilans 03/10 ; exercices 17/10 et 28/11), notes de Lise (2023-24), cours « Kiné neurologique 1 », fiches de cours et synthèses.
(function () {
  const M = window.MSPDATA; if (!M) return;
  const LIB = "Bibliothèque MSP › ";
  const S = (k, t, f, kind) => (M.SRC[k] = { t, k: kind || "Cours neuro", f: f ? LIB + f : undefined });
  const NA = "02_NEURO › A_Comptes rendus MSP 2026-27 (cette annee) › ";
  const NB = "02_NEURO › B_Comptes rendus MSP annees precedentes › Notes de cours MSP 2024-25 › ";
  const NL = "02_NEURO › B_Comptes rendus MSP annees precedentes › Notes de cours MSP de Lise (annee anterieure) › ";
  const NC = "02_NEURO › C_Cours de base et fiches de cours › ";
  const ND = "02_NEURO › D_Syntheses et fiches d'etudiants › ";
  S("nm_or2210", "MSP neuro 22/10/2026 : déroulement de l'oral et cas Parkinson (patiente de 67 ans)", NA + "2026-10-22 - Neuro - Oral MSP + cas Parkinson.docx", "CR 2026-27");
  S("nm_ex0511", "MSP neuro 05/11/2026 : exercices pour une patiente parkinsonienne (posture, réactions posturales, relevé du sol, marche)", NA + "2026-11-05 - Neuro - Parkinson exercices.pdf", "CR 2026-27");
  S("nm_b1003", "MSP neuro 26/09/2024 (fichier 24.10.03) : entraînement pratique des bilans par pathologie", NB + "24.10.03_Entraînement-pratique-des-bilans .pdf", "CR 2024-25");
  S("nm_b1017", "MSP neuro 17/10/2024 : bilans et exercices du membre supérieur (AVC pariétal, GB, cérébelleux, Parkinson)", NB + "24.10.17_MS_Exercices AVC pariétal _ GB _ Cérébelleux _ Parkinson.pdf", "CR 2024-25");
  S("nm_b1128", "MSP neuro 28/11 et 05/12/2024 : exercices (Parkinson 56 ans, AVC cérébelleux 60 ans, rappels cérébelleux)", NB + "24.11.28_24.12.05_Exercices AVC sylvien G _ Para _ Parkinson _ AVC cérébelleux.pdf", "CR 2024-25");
  S("nm_p1302", "MSP neuro 13/02/2025 : situation d'examen Parkinson (homme de 72 ans) et correction", NB + "25.02.13_Parkinson.pdf", "CR 2024-25");
  S("nm_p2002", "MSP neuro 20/02/2025 : débriefing du cas Parkinson et exercices", NB + "25.02.20_parkinson debriefing.pdf", "CR 2024-25");
  S("nm_p2702", "MSP neuro 27/02/2025 : cas Parkinson 73 ans (données, anamnèse, bilans, objectifs, plan)", NB + "25.02.27_Parkinson.pdf", "CR 2024-25");
  S("nm_p2702b", "MSP neuro 27/02/2025 (version bis) : pratique simulée Parkinson et corrections des profs", NB + "25.02.27_Parkison bis.pdf", "CR 2024-25");
  S("nm_p1303", "MSP neuro 13/03/2025 : suite Parkinson et plan de traitement corrigé", NB + "25.03.13_Suite parkinson + Plan de traitement.pdf", "CR 2024-25");
  S("nm_c2003", "MSP neuro 20/03/2025 : pratique simulée, syndrome cérébelleux (M. D., 73 ans) et rééducation", NB + "25.03.20_Syndrome cérébelleux pratique + traitement.pdf", "CR 2024-25");
  S("nm_c2703", "MSP neuro 27/03/2025 : correction du bilan cérébelleux et plan de traitement (deux phases)", NB + "25.03.27_Suite bilan cérébelleux et plan de traitement.pdf", "CR 2024-25");
  S("nm_g1505", "MSP neuro + respi 15/05/2025 (groupe C) : consignes d'examen et rappels de bilans", NB + "25.05.15 - Groupe C - MSP Neuro+Respi.pdf", "CR 2024-25");
  S("nm_g2404", "MSP neuro 17/04/2025 (fichier 25.04.24) : les 3 situations d'examen possibles, cas SEP", NB + "25.04.24_Bilan + traitement SEP.pdf", "CR 2024-25");
  S("nm_m1", "Cours « Kiné neurologique 1 » (notes 2019-2020) : syndromes cérébelleux, vestibulaire, extrapyramidal, Parkinson", NB + "Neuro M1 alice.pdf", "Cours de prof");
  S("nm_l0510", "Notes de Lise, MSP 05/10/2023 : Parkinson stade avancé, bilans et rééducation", NL + "0510 parkinson MS.docx", "CR années précédentes");
  S("nm_l0911", "Notes de Lise, MSP 09/11/2023 : Parkinson, 8 exercices d'équilibre", NL + "0911 parkinson.docx", "CR années précédentes");
  S("nm_l1804", "Notes de Lise : « Parkinson différents stades », 4 cas de traitement", NL + "1804 parkinson.docx", "CR années précédentes");
  S("nm_l2311p", "Notes de Lise, MSP 23/11 : Parkinson, améliorer la marche et le freezing (57 ans)", NL + "2311 Parkinson.docx", "CR années précédentes");
  S("nm_l2311m", "Notes de Lise, MSP 23/11 : « améliorer la marche » (restitution du groupe Parkinson)", NL + "2311 améliorer la marche.docx", "CR années précédentes");
  S("nm_l0612", "Notes de Lise, MSP 06/12 : fin de séance, parcours de marche du parkinsonien", NL + "0612 GB marche.docx", "CR années précédentes");
  S("nm_l09", "Notes de Lise : « MSP Neuro cours 1 », tous les bilans par pathologie", NL + "09 cours 1 tous les bilans.docx", "CR années précédentes");
  S("nm_l1210i", "Notes de Lise, MSP 12/10 : cérébelleux, bilans et rééducation du membre inférieur", NL + "1210 Cérébelleux MI.docx", "CR années précédentes");
  S("nm_l1210s", "Notes de Lise, MSP 12/10 : cérébelleux, membre supérieur", NL + "1210 cérébelleux MS.docx", "CR années précédentes");
  S("nm_l1611", "Notes de Lise, MSP 16/11 et 23/11/2023 : équilibre du cérébelleux, adapter un exercice à plusieurs pathologies", NL + "1611 TTT équilibre cérébelleux.docx", "CR années précédentes");
  S("nm_l1910", "Notes de Lise, pratique simulée 19-26/10/2023 : ataxie cérébelleuse (72 ans)", NL + "1910 ataxie cérébelleuse pratique simulée.docx", "CR années précédentes");
  S("nm_l2311c", "Notes de Lise, MSP 23/11 : AVC cérébelleux subaigu, traitement de l'équilibre", NL + "2311 TTT cérébelleux.docx", "CR années précédentes");
  S("nm_glob", "Synthèse « 1_NEURO GLOBAL » (compilation des cours : cérébelleux, Parkinson, extrapyramidal, vestibulaire)", NC + "1_NEURO GLOBAL.docx", "Synthèse d'étudiant");
  S("nm_fpk", "Fiche « Maladie de Parkinson » annotée (remarques des profs, plan de traitement MSP corrigé)", NC + "MALADIE DE PARKINSON.docx", "Fiche de cours");
  S("nm_fep", "Fiche de cours « Syndrome extra-pyramidal »", NC + "SYNDROME EXTRA-PYRAMIDAL.docx", "Fiche de cours");
  S("nm_fvest", "Fiche de cours « Syndrome vestibulaire »", NC + "SYNDROME VESTIBULAIRE.docx", "Fiche de cours");
  S("nm_compl", "« Condensé de neuro complet » (tableaux objectifs / exercices par syndrome, article sur la prise en charge du parkinsonien)", NC + "Condensé de neuro complet (2).docx", "Synthèse d'étudiant");
  S("nm_m2", "« Condensé Neuro M2 (Delobel) » : syndromes, tests de l'ataxie", NC + "Condensé Neuro M2 (1).docx", "Synthèse d'étudiant");
  S("nm_marie", "Synthèse « NEURO MARIE » (vestibulaire, cérébelleux, extrapyramidal, Parkinson)", NC + "NEURO MARIE.docx", "Synthèse d'étudiant");
  S("nm_pkmsp", "Synthèse « Maladie de Parkinson MSP » (triade TRA, phases, rôle du kiné ON / OFF)", ND + "Maladie de Parkinson MSP.pdf", "Synthèse d'étudiant");
  S("nm_cermsp", "Synthèse « Syndrome cérébelleux MSP » (bilans utiles et inutiles)", ND + "Syndrome cérébelleux_MSP.pdf", "Synthèse d'étudiant");
  S("nm_transv", "« MSP NEURO synthèse des questions » et fiches de bilans transversales", "07_TRANSVERSAL - bilans, tests et echelles › MSP NEURO synthèse des questions.pdf", "Synthèse d'étudiant");
  S("nm_hy", "Hoehn MM, Yahr MD. Parkinsonism: onset, progression and mortality. Neurology. 1967;17:427-442.", null, "Référence scientifique (hors de tes cours)");
  S("nm_big", "Farley BG, Koshland GF. Training BIG to move faster: the application of the speed-amplitude relation as a rehabilitation strategy for people with Parkinson's disease. Exp Brain Res. 2005;167:462-467 ; Ebersbach G et al. Comparing exercise in Parkinson's disease: the Berlin LSVT BIG study. Mov Disord. 2010;25:1902-1908.", null, "Référence scientifique (hors de tes cours)");
  S("nm_cue", "Nieuwboer A et al. Cueing training in the home improves gait-related mobility in Parkinson's disease: the RESCUE trial. J Neurol Neurosurg Psychiatry. 2007;78:134-140.", null, "Référence scientifique (hors de tes cours)");
  S("nm_sara", "Schmitz-Hübsch T et al. Scale for the assessment and rating of ataxia (SARA): development of a new clinical scale. Neurology. 2006;66:1717-1720.", null, "Référence scientifique (hors de tes cours)");
  S("nm_frk", "Frenkel HS. Die Behandlung der tabischen Ataxie mit Hülfe der Übung. Leipzig : Vogel, 1900 (exercices de coordination de Frenkel, repris dans les manuels de rééducation).", null, "Référence scientifique (hors de tes cours)");
  S("nm_fuk", "Fukuda T. The stepping test: two phases of the labyrinthine reflex. Acta Otolaryngol. 1959;50:95-108.", null, "Référence scientifique (hors de tes cours)");

  const T = (rows, head) => `<table class="mt">${head ? `<tr>${head.map(h => `<th>${h}</th>`).join("")}</tr>` : ""}${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</table>`;
  const W = t => `<p class="small warn">⚠️ ${t}</p>`;
  const H = t => `<p class="small">💡 ${t}</p>`;
  const q = (id, part, txt, a, d, src, expl) => ({ id, part, q: txt, a, d, src, expl });
  const A = (qq, p, r) => ({ q: qq, r, p });
  const B = (b, r, ok, tests) => (tests ? { b, r, ok, tests } : { b, r, ok });
  const C = (t, ok, why) => (why ? { t, ok, why } : { t, ok });
  const yt = s => "https://www.youtube.com/results?search_query=" + encodeURIComponent(s);

  // ---------------- Tests et échelles ajoutés ----------------
  Object.assign(M.TESTS, {
    nm_hy: { nom: "Stades de Hoehn et Yahr (1967)", cat: "Échelle globale", but: "Situer le stade évolutif de la maladie de Parkinson.",
      deroul: "On classe le patient d'après l'anamnèse et l'examen : côté(s) atteint(s), instabilité posturale, marche, autonomie.",
      faux: ["On chronomètre le patient sur 10 m et on convertit la vitesse en stade.", "On additionne 6 parties notées de 0 à 4.", "On compte le nombre de pas lors d'un demi-tour."],
      cot: "0 : pas de signe · I : signes unilatéraux sans handicap dans la vie quotidienne · II : signes à prédominance unilatérale entraînant un certain handicap (cours) · III : atteinte bilatérale avec une certaine instabilité posturale, malade autonome · IV : handicap sévère, marche encore possible, perte partielle de l'autonomie · V : fauteuil roulant ou alité, plus autonome.",
      positif: "Phase initiale = stades I et II ; phase évoluée (d'installation) = III ; phase grabataire = IV et V.",
      diag: "Stade de la maladie de Parkinson (oriente les objectifs).", incl: "Classification descriptive, pas un test diagnostique. Dans la publication originale, le stade II correspond à une atteinte bilatérale sans trouble de l'équilibre (voir Remarques).",
      src: ["nm_m1", "nm_glob", "nm_hy"], video: yt("Hoehn and Yahr scale Parkinson") },
    nm_updrs: { nom: "UPDRS (Unified Parkinson's Disease Rating Scale)", cat: "Échelle globale", but: "Évaluer de façon complète la maladie de Parkinson et suivre son évolution.",
      deroul: "Questionnaire et examen en 6 parties : I état mental, comportemental et thymique (4 items) ; II activités de la vie quotidienne en ON et en OFF (13 items : parole, déglutition, habillage, se retourner au lit…) ; III examen moteur en ON et en OFF (14 items : expression faciale, tremblement de repos, rigidité, se lever d'une chaise, bradykinésie…) ; IV complications du traitement (dyskinésies, fluctuations, troubles digestifs, insomnie, hypotension orthostatique) ; V stades de Hoehn et Yahr ; VI échelle de Schwab et England (indépendance).",
      faux: ["Une seule question : « Combien de fois êtes-vous tombé ce mois-ci ? »", "Le patient transfère des cubes pendant 60 s.", "On cote seulement la rigidité de 0 à 4 au coude."],
      cot: "Items cotés de 0 (normal) à 4 (sévère) ; plus le score est haut, plus l'atteinte est importante.",
      positif: "Sert au suivi : une hausse du score en partie III signe une aggravation motrice. Le freezing, la longueur du pas, la festination, le ballant des bras s'objectivent en partie avec les parties II et III.",
      diag: "Maladie de Parkinson (suivi).", incl: "Échelle de suivi, pas un test diagnostique. Noter si l'évaluation est faite en ON ou en OFF.",
      src: ["nm_m1", "nm_glob", "nm_b1003"], video: yt("UPDRS part III examination") },
    nm_14m: { nom: "Test de marche des 14 mètres (10 m chronométrés)", cat: "Marche", but: "Quantifier la vitesse de marche et le nombre de pas (suivi), version utilisée en neuro dans tes cours.",
      deroul: "Parcours de 14 m : le patient part 2 m avant la ligne de départ (phase de démarrage et de stabilisation, ça le déstresse) ; le chrono démarre au franchissement de la ligne et s'arrête à la ligne d'arrivée 10 m plus loin ; le patient s'arrête réellement 2 m après. Consigne : marcher le plus vite possible sans prendre de risque. On note le temps et le nombre de pas.",
      faux: ["Le chrono tourne sur les 14 m, départ arrêté.", "On mesure la distance parcourue en 2 minutes.", "Le patient se lève d'une chaise, marche 3 m, fait demi-tour et se rassoit."],
      cot: "Temps (s), nombre de pas, vitesse (m/s ou km/h).",
      positif: "Diminution du temps et du nombre de pas = évolution positive, SAUF chez le parkinsonien festinant (une marche plus rapide peut être plus dangereuse).",
      diag: "Suivi de la marche (AVC, Parkinson, SEP…).", incl: "Mesure. Chez le cérébelleux, l'intérêt est faible (pas irréguliers) : demander d'abord la distance de marche.",
      src: ["nm_b1003", "nm_glob", "cr3"], video: yt("10 meter walk test") },
    nm_fukuda: { nom: "Test de piétinement de Fukuda", cat: "Équilibre", but: "Mettre en évidence une asymétrie vestibulaire (déviation lors du piétinement yeux fermés).",
      deroul: "Cercle tracé au sol avec 8 rayons de 1 m. Patient au centre, pieds joints, bras tendus à 90° de flexion, yeux fermés ; il piétine sur place 50 pas en montant les genoux (flexion de hanche d'environ 45°). Le kiné montre le test avant, ne donne aucune indication pendant, et arrête si risque de chute.",
      faux: ["Le patient marche 3 pas en avant puis 3 pas en arrière, cinq fois.", "Le patient se tient pieds joints 30 s yeux ouverts puis fermés.", "Le patient touche son nez avec l'index, bras tendu."],
      cot: "Angle de rotation et déplacement à la fin des 50 pas.",
      positif: "Positif si rotation > 45° et/ou déplacement > 1 m ; le côté de la rotation indique le côté de la lésion (vestibulaire périphérique). Chez le cérébelleux : troubles dès le début, peu majorés yeux fermés, non latéralisés.",
      diag: "Syndrome vestibulaire (périphérique surtout).", incl: "Test de dépistage : peu spécifique à lui seul (faire aussi Romberg, index, marche en étoile).",
      src: ["nm_compl", "nm_b1003", "nm_fuk"], video: yt("Fukuda stepping test") },
    nm_etoile: { nom: "Marche aveugle (marche en étoile de Babinski-Weil)", cat: "Équilibre", but: "Révéler une déviation vestibulaire à la marche quand la vue est supprimée.",
      deroul: "Yeux fermés, le patient fait 3 pas en avant puis 3 pas en arrière sur une ligne, plusieurs fois de suite (d'abord yeux ouverts pour comparer). Le kiné sécurise.",
      faux: ["Le patient piétine 50 pas sur place bras tendus.", "Le patient monte et descend un step 10 fois.", "Le patient marche en tandem talon contre orteils, yeux ouverts."],
      cot: "Observation de la trajectoire.", positif: "Positif si les trajets dessinent une étoile : déviation progressive du côté atteint (vestibulaire). Impossible si vertiges intenses.",
      diag: "Syndrome vestibulaire.", incl: "Test clinique d'orientation.", src: ["nm_m1", "nm_glob", "cr3"], video: yt("Babinski Weil star walking test") },
    nm_index: { nom: "Épreuve des bras tendus (déviation des index)", cat: "Équilibre", but: "Rechercher une déviation tonique vestibulaire des membres supérieurs.",
      deroul: "Assis ou debout, bras tendus devant, index pointés ; le kiné se place en face dans la même position (repère). Le patient ferme les yeux et garde la position une vingtaine de secondes. Répéter 3 fois.",
      faux: ["Le patient touche alternativement son nez avec les deux index, yeux ouverts.", "Le kiné lâche brusquement l'avant-bras fléchi contre résistance.", "Le patient fait des marionnettes le plus vite possible."],
      cot: "Présence et sens de la déviation.", positif: "Positif si les deux index dévient du même côté à chaque essai (côté atteint dans l'atteinte périphérique, déviation horizontale) ; asymétrique dans l'atteinte centrale.",
      diag: "Syndrome vestibulaire.", incl: "Test clinique d'orientation.", src: ["nm_m1", "nm_compl", "nm_glob"], video: yt("past pointing test vestibular") },
    nm_sara: { nom: "SARA (Scale for the Assessment and Rating of Ataxia)", cat: "Coordination", but: "Quantifier la sévérité d'une ataxie cérébelleuse et suivre son évolution.",
      deroul: "8 items : marche, station debout, station assise, parole, poursuite du doigt, épreuve doigt-nez, mouvements alternatifs rapides des mains, talon-tibia (les items des membres sont faits à droite et à gauche, on garde la moyenne).",
      faux: ["6 parties dont une en phase ON et une en phase OFF.", "Le patient piétine 50 pas yeux fermés.", "On compte le nombre de blocs déplacés en 60 s."],
      cot: "Score de 0 (pas d'ataxie) à 40 (ataxie la plus sévère) (complément hors cours : détail des items d'après Schmitz-Hübsch 2006).",
      positif: "Plus le score est élevé, plus l'ataxie est sévère ; utile pour le suivi.", diag: "Ataxie cérébelleuse (AVC, dégénérative, SEP…).", incl: "Échelle de suivi.",
      src: ["cr3", "nm_c2003", "nm_sara"], video: yt("SARA scale ataxia assessment") },
    nm_froment: { nom: "Manœuvre de Froment (sensibilisation de la rigidité)", cat: "Tonus", but: "Révéler ou majorer une rigidité extrapyramidale (roue dentée) peu visible.",
      deroul: "Le kiné mobilise passivement un segment (coude, poignet) pendant que le patient fait un mouvement volontaire de l'autre membre (marionnettes de l'autre main, ouvrir-fermer la main) ou un effort mental (répondre à des questions, compter).",
      faux: ["Le kiné lâche brusquement l'avant-bras fléchi contre résistance.", "On percute le tendon et on observe un ballant prolongé.", "On mobilise le membre à trois vitesses et on note l'angle d'accrochage."],
      cot: "Présent / absent ; léger, modéré, sévère ; unilatéral ou bilatéral.",
      positif: "Positif si la rigidité (résistance cédant par à-coups) apparaît ou augmente pendant le mouvement controlatéral ou l'effort mental.",
      diag: "Syndrome extrapyramidal (Parkinson).", incl: "Manœuvre de sensibilisation ; pas de cotation standardisée dans tes cours.",
      src: ["nm_fep", "nm_compl", "cr3"], video: yt("Froment maneuver rigidity Parkinson") },
    nm_pull: { nom: "Pull test (test de rétropulsion)", cat: "Équilibre", but: "Évaluer les réactions posturales vers l'arrière chez le parkinsonien.",
      deroul: "Patient debout, pieds légèrement écartés, yeux ouverts, prévenu. Le kiné, derrière lui (avec un mur ou une aide derrière soi), tire brusquement les épaules vers l'arrière et observe la réaction.",
      faux: ["Le kiné pousse le patient vers l'avant au niveau du sternum, patient assis.", "Le patient se tient sur un pied, yeux fermés, 30 s.", "Le patient marche à reculons sur 10 m."],
      cot: "Nombre de pas de rattrapage (complément hors cours : normal si 1 ou 2 pas ; anormal si 3 pas ou plus, ou chute sans réaction).",
      positif: "Rétropulsion : pas de rattrapage multiples ou chute en bloc = perte des réactions posturales.",
      diag: "Instabilité posturale parkinsonienne (stade III et plus).", incl: "Cité dans le condensé (« pull test ») sans protocole détaillé : à faire en sécurité.",
      src: ["nm_compl", "nm_b1003"], video: yt("pull test Parkinson retropulsion") }
  });

  // ======================= FICHE 1 : SYNDROME EXTRAPYRAMIDAL ET MALADIE DE PARKINSON =======================
  const pk = {
    id: "nm_parkinson", cell: "neuro", titre: "Syndrome extrapyramidal et maladie de Parkinson", court: "Parkinson",
    statut: "Construit à partir des CR 2026-27 (cours 1, 3, Delobel, oral du 22/10, exercices du 05/11), de tous les CR Parkinson 2024-25 (13/02, 20/02, 27/02, 13/03), des notes de Lise et des fiches de cours. LSVT BIG et indiçage : seulement cités dans tes cours, complétés « hors cours ».",
    resume: [
      "<b>Syndrome extrapyramidal</b> : atteinte des ganglions de la base (« système de <b>précommande</b> du mouvement volontaire ») → akinésie, rigidité <b>plastique</b> (tuyau de plomb, roue dentée), mouvements anormaux, tremblement de repos. <b>Pas de spasticité</b>.",
      "<b>Parkinson</b> : dégénérescence des neurones dopaminergiques de la substance noire (locus niger) → déficit en dopamine dans le striatum. Début souvent entre 55 et 65 ans, hommes un peu plus touchés. ≠ syndrome parkinsonien (neuroleptiques).",
      "<b>Triade</b> : tremblement de repos (unilatéral puis bilatéral, disparaît au mouvement et au sommeil), akinésie (initiation et exécution, volontaire ET automatique), hypertonie plastique prédominant sur les fléchisseurs.",
      "<b>Statique et marche</b> : attitude en flexion, centre de gravité vers l'arrière (<b>rétropulsion</b>), perte des réactions posturales → chutes ; latence au démarrage, <b>freezing</b>, petits pas, <b>festination</b>, perte du ballant, blocage aux obstacles et aux demi-tours.",
      "<b>Hoehn et Yahr</b> : I unilatéral sans gêne, II prédominance unilatérale avec gêne (cours), III bilatéral + instabilité posturale, IV handicap sévère, V fauteuil ou lit. Phase initiale I-II (« lune de miel »), évoluée III (fluctuations ON / OFF, dyskinésies), grabataire IV-V.",
      "<b>Avant tout bilan</b> : heure de la dernière prise de L-dopa, phase ON / OFF / dyskinésies. Évaluer en ON (environ 1 h après la prise), toujours au même moment du cycle pour comparer.",
      "<b>Bilans clés</b> (ordre du cours 3) : constat d'attitude (faciès), psycho-cognitif, douleur, <b>morphostatique</b> (très pertinent), cutané-trophique si chute, fatigue, tonus (roue dentée, Froment), <b>articulaire en passif</b>, fonctionnel (14 m, TUG + double tâche, 2MWT, transferts, relevé du sol, réactions posturales), respiratoire.",
      "<b>Inutiles</b> en principe : sensibilité, Bobath, testing (« 5/5 sauf raison orthopédique »), coordination. Préhension fine : <b>Box and Block</b> ou Nine Hole Peg test, pas Bobath.",
      "<b>Objectif principal</b> : prévenir les chutes. Puis réactions posturales et de redressement, rétropulsion, freezing, demi-tours, posture et amplitudes (extension), respiratoire, transferts et relevé du sol, entretien de la forme physique, AVJ.",
      "<b>Traitement</b> : <b>rythme</b> (« 1 ET 2 », décompte « 3-2-1 GO », taper des mains), voix forte qui monte à l'approche des obstacles, grands espaces, amplitudes maximales, kiné en face qui fait l'exercice, un thème par séance, répétitions, chercher l'échec dans les réactions d'équilibration.",
      "<b>Freezing</b> : un seul départ puis ne plus s'arrêter, décompte, pas en arrière pour se relancer, enjamber un objet, bruit sec du bâton, repartir avec le pied du côté le <b>moins</b> atteint, « stop et un pas seulement ».",
      "<b>Piège du jury</b> : toujours demander POURQUOI le patient a un problème. Transferts difficiles = akinésie, rigidité, rétropulsion, initiation : le <b>renforcement musculaire ne sert à rien</b>.",
      "<b>ON / OFF</b> : en ON, rééducation active (akinésie, marche, équilibre, rétropulsion, transferts, écriture, respiration) ; en OFF, prévenir les troubles orthopédiques et diminuer les douleurs."
    ],
    pro: [
      { id: "ep", titre: "1. Le syndrome extrapyramidal", src: ["nm_m1", "nm_fep", "nm_compl", "nm_glob"], html: `
<p><b>Définition</b> : atteinte d'un ou de plusieurs <b>ganglions de la base</b> (noyaux gris centraux) : striatum (putamen et noyau caudé), pallidum, substance noire (locus niger), thalamus, noyau sous-thalamique (corps de Luys), noyau rouge. Les symptômes dépendent du noyau atteint (Parkinson : locus niger ; chorée de Huntington : putamen et noyau caudé ; hémiballisme : noyau sous-thalamique controlatéral).</p>
<p><b>Rôle</b> : boucles non motrices (cognition, émotions) et boucle motrice avec le cervelet. Les ganglions de la base sont le <b>système de précommande du mouvement volontaire</b> : ils préparent les zones motrices, anticipent et maintiennent l'action jusqu'au bout. Ils interviennent dans : le déclenchement et l'arrêt précis des mouvements, la coordination mouvement-posture, l'inhibition des mouvements indésirables, la régulation du tonus.</p>
${T([["Voie pyramidale", "Exécution du mouvement", "Paralysie, spasticité (hypertonie élastique, signe du canif), Babinski"], ["Cervelet", "Feed-back, correction, schéma moteur", "Ataxie, hypotonie, tremblement intentionnel"], ["Ganglions de la base", "Précommande (déclenchement, maintien, arrêt)", "Akinésie, rigidité plastique, tremblement de repos, mouvements anormaux"]], ["Système", "Rôle", "Atteinte"])}
<p><b>Symptomatologie</b> :</p><ol>
<li><b>Trouble de la réalisation du mouvement</b> : <b>akinésie</b> = raréfaction de l'activité motrice, trouble de l'initiation et de l'exécution des mouvements volontaires et automatiques ; activité spontanée réduite, gestes rares et de faible amplitude ; <b>bradykinésie</b> = mouvement ralenti.</li>
<li><b>Trouble du tonus</b> : <b>hypertonie rigide dite « plastique »</b> (le membre résiste mais garde la position où on le laisse) ; <b>tuyau de plomb</b> (si la mobilisation passive s'arrête, le membre reste dans la position) ; <b>roue dentée</b> (la rigidité cède par à-coups successifs, mieux sentie au début de la maladie et à vitesse élevée, surtout poignet et coude) ; majorée par un mouvement volontaire de l'autre membre (<b>manœuvre de Froment</b> : marionnettes de l'autre main) ou par un effort mental (poser des questions). Dystonies possibles (contractures, crampes). <b>Pas de spasticité.</b> Une hypotonie existe dans certaines formes (chorée de Huntington), pas dans le Parkinson.</li>
<li><b>Mouvements anormaux involontaires</b> (voir tableau).</li></ol>
${T([["Athétosiques", "Petits, lents, arythmiques, « reptiliens », de faible amplitude", "Extrémités", "Majorés par l'effort musculaire ou intellectuel, le bruit, la fatigue, les émotions"], ["Choréiques et dyskinésies", "Anarchiques, spontanés, asymétriques, rapides, brusques, de grande amplitude", "Racines des membres, face, cou, axe (haussement d'épaules, contorsions des mains)", "Huntington ; dyskinésies dopa-induites du Parkinson"], ["Balliques", "Rares, explosifs, très intenses, amplitude extrême (lésions traumatiques possibles), rythmés, stéréotypés", "Racines des membres", "Le plus souvent unilatéral = hémiballisme (noyau sous-thalamique controlatéral)"], ["Tremblement d'attitude", "Au maintien d'une position ou d'un geste précis (tenir un verre), faible amplitude", "Extrémités", "Disparaît au repos"], ["Tremblement de repos", "Lent, régulier, faible amplitude", "Extrémités, sphère bucco-faciale", "Disparaît au mouvement volontaire ; augmente avec la fatigue, l'effort intellectuel, les émotions = tremblement parkinsonien"]], ["Type", "Caractères", "Localisation", "Remarque"])}
<p><b>Retentissement</b> : écriture, alimentation, habillage, station debout et marche difficiles, voire impossibles.</p>
<p><b>Étiologies</b> : maladie de Parkinson (la plus fréquente), athétose, chorée de Huntington, hémiballisme, tumeur, AVC ou infection d'un noyau.</p>
${T([["Spasticité (pyramidal)", "Élastique : revient à la position de départ", "Dépend de la vitesse ; cède en fin d'amplitude (signe du canif)", "Ashworth, Tardieu"], ["Rigidité (extrapyramidal)", "Plastique : garde la position", "Cède par à-coups (roue dentée) ou résistance constante (tuyau de plomb)", "Recherche de la roue dentée, Froment ; pas de cotation standard"], ["Hypotonie (cérébelleux)", "Ballant exagéré, ROT pendulaires", "Défaut de freinage (Stewart-Holmes)", "Subjectif : léger, modéré, sévère"]], ["Trouble", "Type", "Signe", "Bilan"])}
${H("« Tremblement du mouvement volontaire = cérébelleux ; tremblement de repos = Parkinson. » (condensé)")}` },

      { id: "def", titre: "2. Maladie de Parkinson : définition et physiopathologie", src: ["nm_m1", "nm_compl", "nm_pkmsp", "nm_glob"], html: `
<p><b>Épidémiologie</b> : décrite en 1817 par James Parkinson ; environ 30 000 personnes en Belgique ; début généralement entre <b>55 et 65 ans</b> (5 à 10 % des patients entre 30 et 55 ans) ; hommes un peu plus touchés ; maladie <b>neurodégénérative progressive</b>. Le patient parkinsonien n'est donc <b>pas forcément âgé</b> (cas de 39, 53, 56 et 57 ans dans tes cours).</p>
<p><b>Causes</b> : idiopathique le plus souvent ; susceptibilité génétique ; facteurs environnementaux (milieu rural, agriculteurs, pesticides).</p>
<p><b>Physiopathologie</b> : dégénérescence progressive des <b>neurones dopaminergiques de la substance noire</b> (locus niger) qui projettent sur le striatum (putamen). Le striatum reçoit le cortex moteur et y renvoie ses projections par les voies directe et indirecte : le déficit en dopamine perturbe la précommande du mouvement. <b>Corps de Lewy</b> : agrégats d'alpha-synucléine qui s'accumulent dans les neurones et se transmettent de cellule en cellule (caractère progressif).</p>
<p><b>Rôles de la dopamine</b> : initiation et régulation de l'ordre moteur ; régulation de la sécrétion d'acétylcholine (effet sur le tonus) ; système limbique (émotions, plaisir) ; péristaltisme digestif, miction, système cardiovasculaire, vision : d'où les signes non moteurs.</p>
<p><b>Phase pré-clinique</b> : 10 à 15 ans pendant lesquels la plasticité compense, jusqu'à la destruction de 50 à 70 % des neurones dopaminergiques. Signes <b>prodromiques</b> : constipation, perte de l'odorat, troubles du sommeil, dépression ou anxiété, hypotension orthostatique, troubles urinaires ou sexuels.</p>
<p><b>À ne pas confondre</b> : <b>syndrome parkinsonien</b> = mêmes signes avec une autre cause : iatrogène (neuroleptiques, « camisole chimique »), artériosclérotique (moins d'irrigation du locus niger), post-traumatique (possible chez le jeune), intoxication au CO.</p>` },

      { id: "clin", titre: "3. Symptômes : triade, statique, marche et troubles associés", src: ["nm_m1", "nm_glob", "nm_compl", "nm_pkmsp", "nm_fpk"], html: `
<p><b>Triade « TRA »</b> (tremblement, rigidité, akinésie) :</p>
${T([["Tremblement de repos", "Lent, régulier, faible amplitude ; extrémités des MS (« compteur de sous », « émietter du pain »), pieds (pédalage), sphère bucco-faciale ; d'abord <b>unilatéral puis bilatéral</b> ; disparaît à l'activité volontaire et au sommeil ; augmente avec l'effort intellectuel, la fatigue, les émotions ; varie avec la prise des médicaments."], ["Akinésie", "Trouble de l'<b>initiation</b> et de l'<b>exécution</b> (hypokinésie, bradykinésie) ; touche la motricité volontaire ET automatique ; « le patient doit penser chacun de ses gestes » (compensation : rendre conscient ce qui n'est plus automatique) ; gestes de faible amplitude, moins de ballant des bras, moins de clignements, faciès figé (amimie), exploration visuelle réduite, mouvements respiratoires peu amples."], ["Hypertonie plastique", "Rigidité prédominant sur les <b>fléchisseurs</b> → attitude en flexion (tronc, MS, MI) ; tuyau de plomb, roue dentée ; augmentée par les émotions, l'effort intellectuel, la fatigue ; diminuée par le sommeil."]], ["Signe", "Description"])}
<p><b>Pour qu'une action soit efficace</b>, il faut 4 phases : motivation vers un but, planification des actions, activation des séquences motrices, contrôle (comparaison du modèle en mémoire avec le retour sensoriel). L'akinésie touche la phase motivationnelle et l'activation.</p>
<p><b>Statique</b> : attitude figée en flexion (tête et tronc fléchis en avant, coudes semi-fléchis près du corps, genoux légèrement fléchis) ; centre de gravité déplacé vers l'arrière (<b>rétropulsion</b>) ; perte des automatismes d'adaptation posturale et d'ajustement du centre de gravité (transferts, changements de position, marche) → <b>chutes</b>.</p>
<p><b>Marche</b> : temps de latence au démarrage ; <b>freezing</b> (piétinement sur place, pieds « collés », au démarrage, au demi-tour, aux passages étroits) ; <b>piétinement</b> (tout petits pas, hauteur de pas diminuée) ; <b>festination</b> (petits pas de plus en plus rapides, tronc penché : il « court après son centre de gravité ») ; diminution ou disparition du ballant des bras ; blocage au passage d'un obstacle ; tendance aux chutes. Pas de mouvement de rattrapage comme chez le cérébelleux.</p>
<p><b>Troubles associés</b> :</p><ul>
<li><b>Écriture</b> : <b>micrographie</b>, précoce et typique (lettres de plus en plus petites, illisibles).</li>
<li><b>Parole</b> : dysarthrie hypokinétique (lente, monocorde, peu audible), due à l'akinésie.</li>
<li><b>Déglutition</b> : dysphagie (phase automatique atteinte, muscles du larynx rigides) → pneumopathie d'inhalation. « Attention si on donne un verre d'eau en rééducation ! »</li>
<li><b>Respiratoire</b> : pneumopathie de déglutition ; syndrome restrictif (déformations rachidiennes, moins d'ampliation : CV et CPT diminuées, VEMS/CV normal) ; syndrome obstructif décrit dans les cours (débits expiratoires diminués par l'hypertonie et l'akinésie des expirateurs : VEMS diminué, CV normale, VEMS/CV diminué).</li>
<li><b>Neuropsychiatriques</b> : syndrome dépressif primaire (lié au mécanisme de la maladie), anxiété, apathie, addictions (dopa-induites).</li>
<li><b>Cognitifs</b> : démence sous-corticale (attention, concentration, ralentissement de la pensée, fonctions exécutives, mémoire des gestes).</li>
<li><b>Sommeil</b> : insomnie nocturne, réveils pour uriner (parfois toutes les 2 h), somnolence diurne, troubles du sommeil paradoxal, <b>syndrome des jambes sans repos</b> (envie impérieuse de bouger en fin de journée ou la nuit, soulagée par le mouvement).</li>
<li><b>Végétatifs (« les 3 H »)</b> : hypersialorrhée, hypersudation, <b>hypotension orthostatique</b> (« attention en rééducation ! ») ; constipation, anosmie, troubles vésico-sphinctériens. La chaleur peut aussi gêner le patient (à demander).</li>
<li><b>Douleurs</b> : musculaires (crampes, contractures des mollets et du cou, crampe de l'écrivain = dystonie focalisée) ; articulaires pseudo-rhumatismales (déformations → douleurs rachidiennes) ; neurologiques (jambes sans repos : plus une gêne qu'une douleur).</li></ul>
<p><b>Déformations orthopédiques</b> (phase évoluée) : main pseudo-rhumatismale (coup de vent ulnaire, adduction du pouce, flexion des MCP, extension des IPP et IPD), torticolis spasmodique, <b>« col de cerf »</b> (hyperflexion des dernières cervicales et hyperextension des premières ; appelé aussi « cou de vautour »), cyphose dorsale avec enroulement des épaules, scoliose dorsale ou dorso-lombaire, flessum de hanches voire <b>camptocormie</b> (flexion majeure du tronc sur le bassin), syndrome de Pisa (inclinaison latérale), antécolis, flessum de genoux, varus équin, orteils en griffe.</p>` },

      { id: "evol", titre: "4. Évolution : stades, UPDRS, phases ON / OFF, traitements", src: ["nm_m1", "nm_glob", "nm_compl", "nm_hy"], html: `
<p><b>Stades de Hoehn et Yahr (1967)</b>, tels que donnés dans tes cours :</p>
${T([["0", "Pas de signes parkinsoniens", "—"], ["I", "Signes unilatéraux, pas de handicap dans la vie quotidienne", "Phase initiale"], ["II", "Signes à prédominance unilatérale entraînant un certain handicap", "Phase initiale"], ["III", "Atteinte bilatérale avec une certaine instabilité posturale ; malade autonome", "Phase évoluée"], ["IV", "Handicap sévère ; marche encore possible ; perte partielle de l'autonomie", "Phase grabataire"], ["V", "En fauteuil roulant ou alité ; n'est plus autonome", "Phase grabataire"]], ["Stade", "Description", "Phase"])}
${W("Dans la publication originale de Hoehn et Yahr, le stade II est une atteinte BILATÉRALE sans trouble de l'équilibre. Tes cours écrivent « prédominance unilatérale » : donne la version du cours à l'examen, mais sache que le stade III se reconnaît à l'instabilité posturale (voir Remarques).")}
<p><b>UPDRS</b> (6 parties) : I état mental, comportemental, thymique (4 items) ; II AVQ en ON et en OFF (13 items) ; III examen moteur en ON et en OFF (14 items) ; IV complications du traitement ; V Hoehn et Yahr ; VI Schwab et England (indépendance). Elle reprend « globalement tous les troubles du Parkinson ».</p>
<p><b>Les 3 phases</b> :</p>
${T([["Initiale (« lune de miel »)", "I-II ; 1 à 10 ans selon les cours", "Syndrome dépressif, ralentissement, triade, asymétrie (tremblement d'une main), <b>bonne réponse à la L-dopa</b> (symptômes très diminués)", "Préventive : informer, éduquer, anticiper ; activité physique régulière (marche, natation, aquagym, yoga) ; maintenir capacités posturales, respiratoires, fonctionnelles"], ["Évoluée (d'installation)", "III ; peut durer 20 ans", "Akinésie, instabilité posturale, blocages inopinés de la marche ; doses de L-dopa augmentées → troubles <b>dopa-induits</b> : akinésie de fin de dose, fluctuations ON / OFF de plus en plus imprévisibles et intenses, dyskinésies, hallucinations, déformations", "Rééducation +++ adaptée à la phase ON ou OFF ; programme à domicile ; retarder la phase grabataire"], ["Grabataire", "IV-V", "Perte d'efficacité de la L-dopa ; déclin moteur ; troubles neurovégétatifs et psychiques majeurs ; escarres, phlébites, pneumopathies, infections urinaires, déshydratation (peuvent mener au décès)", "Stimuler AVJ et transferts, encourager à marcher, limiter les déformations (retentissement respiratoire), diminuer les douleurs, éviter les complications de l'alitement (kiné de confort, respiratoire)"]], ["Phase", "Stade, durée", "Clinique", "Rôle du kiné"])}
<p><b>Phase ON</b> : le traitement agit, symptômes atténués voire absents, durée 2 à 4 h selon le patient ; des dyskinésies peuvent apparaître. <b>Phase OFF</b> : le traitement n'agit plus, les symptômes reviennent, le patient est « bloqué » dans sa marche, ses AVJ, ses transferts jusqu'à la dose suivante.</p>
<p><b>Dyskinésies</b> : de début et de fin de dose = mouvements dystoniques ou balliques ; de milieu de dose (bénéfice maximal) = mouvements choréiques.</p>
<p><b>Traitements médicaux</b> : L-dopa (précurseur de la dopamine) associée à un inhibiteur de la décarboxylase périphérique (Modopar, Prodopa…) ; agonistes dopaminergiques ; anticholinergiques ; ICOMT ; IMAO-B (rasagiline, cas du 13/02/2025) ; pompe Duodopa (gel dans l'intestin grêle, effet plus continu). <b>Neurochirurgie</b> : stimulation cérébrale profonde (électrodes + boîtier sous la clavicule) : thalamus → tremblement ; noyau sous-thalamique et pallidum interne → akinésie et rigidité. Recherche : greffes de neurones, thérapie génique. Autres intervenants : logopède (parole, déglutition), ergothérapeute (écriture, préhension fine, aménagements), neurologue, diététicien, psychologue.</p>
<p><b>Effets secondaires à connaître</b> : dyskinésies, hypotension orthostatique, hallucinations ou confusion, nausées, somnolence, fatigue, comportements impulsifs (jeu, achats compulsifs). Savoir distinguer ce qui vient de la maladie et ce qui vient du traitement.</p>` },

      { id: "anam", titre: "5. Anamnèse ciblée", src: ["cr1", "cr3", "crC", "nm_p1302", "nm_p2702b", "nm_p2702"], html: `
<p><b>Trame générique</b> (voir les fiches AVC) puis questions propres au Parkinson. À l'examen, une bonne partie de l'anamnèse est donnée : ne perds pas de temps sur ce qui est fourni, mais « chaque question doit pouvoir être justifiée et tu dois dire à quoi tu t'attends chez ce patient ».</p>
${T([["Histoire", "Âge de début, date du diagnostic, comment la maladie s'est déclarée, premiers symptômes (tremblement, rigidité, lenteur, dystonie), <b>côté de début</b> et côté prédominant, évolution, stade (Hoehn et Yahr, UPDRS) ; troubles qui précédaient (constipation, hypotension orthostatique, troubles urinaires ou sexuels, anxiété, dépression)", "Le côté le plus atteint sert à choisir le pied de départ (le moins atteint) ; le stade oriente les objectifs"], ["Médication", "Molécules, <b>heures de prise</b>, nombre de prises, depuis quand, changement récent et pourquoi, délai d'action, durée d'efficacité, épisodes OFF, effets secondaires ; « Avez-vous déjà pris vos médicaments aujourd'hui ? » ; prise avant la séance ?", "Situe la phase ON / OFF du bilan et l'heure idéale de séance"], ["Chutes", "« Êtes-vous déjà tombé ? » : dates, fréquence, circonstances (demi-tour, double tâche, freezing, se retourner), direction, temps au sol, relevé seul ou aidé, séquelles", "Objectif principal = prévenir les chutes ; un patient qui ne tombe pas peut être à risque"], ["Freezing et fluctuations", "Où, quand (portes, demi-tours, passages piétons), fin de dose, ON / OFF", "Choix des exercices et des astuces"], ["Hygiène de vie", "Sommeil (insomnie, levers nocturnes, jambes sans repos, siestes), hydratation et alimentation (« vous arrive-t-il de vous étrangler en mangeant ? »), poids (variation : dépression, déglutition, inactivité), tabac, alcool, chaleur", "On s'attend à des insomnies et à des troubles de déglutition"], ["Respiratoire", "Essoufflement, toux, encombrement, fumeur", "Syndrome restrictif, pneumopathie d'inhalation"], ["Vie et environnement", "Habitation (étages, salle de bain, tapis), entourage (qui aide, depuis quand, état de l'aidant), AVJ (habillage, écriture), conduite, profession, loisirs, aides techniques, distance de marche", "Objectifs fonctionnels et sécurité"], ["Vécu", "« Que connaissez-vous de votre maladie ? », « Comment vivez-vous au quotidien avec elle ? », moral, motivation, kiné antérieure (depuis quand, quoi, pourquoi changer de kiné), objectifs, « Qu'est-ce qui vous gêne le plus ? »", "Acceptation, adhésion, objectifs partagés"]], ["Thème", "Questions", "Pourquoi"])}
<p><b>Corrections des profs</b> :</p><ul>
<li>BMI : « on s'imagine le patient » ; une obésité va dans les objectifs ; demander surtout la prise ou la perte de poids (dépression, déglutition, inactivité).</li>
<li>Latéralité : « carton rouge » si on ne sait pas la justifier (elle sert seulement pour l'écriture) ; ce qui compte, c'est le <b>côté le plus atteint</b>.</li>
<li>Formulation : ne pas dire « êtes-vous <b>encore</b> capable de monter les escaliers ? » ; donner des exemples pour aider le patient (« difficulté à passer un obstacle ? ») ; poser une question précise sur la connaissance de la maladie (sinon il répondra toujours oui).</li>
<li>Entourage : petits-enfants (âge : joue-t-il avec eux ?) ; pourquoi et depuis quand il vit avec sa fille (aide, évolution de la maladie).</li></ul>` },

      { id: "bilans", titre: "6. Bilans : ordre, pratique et pertinence", src: ["cr3", "crC", "nm_b1003", "nm_b1017", "nm_or2210", "nm_p2002", "nm_l0510", "nm_glob"], html: `
<p class="tip">« Noter quand les bilans ont été faits par rapport à la prise de médicaments (ON / OFF) » et les refaire au même moment du cycle. Évaluer de préférence en ON, environ 1 h après la L-dopa.</p>
${T([
["1. Constat d'attitude", "Faciès figé (amimie), exploration visuelle réduite, tremblement (côté), akinésie et lenteur au démarrage, dyskinésies, attitude en flexion, enroulement des épaules, coudes fléchis, déformations (col de cerf, coup de vent ulnaire, flessums), aide technique, chaussures, comment il se déplace (petits pas, freezing, ballant), parole, objets et boisson à portée", "L'akinésie n'a pas de bilan propre : la décrire quand on l'observe"],
["2. Psycho-cognitif", "Orientation, cohérence, moral, motivation ; dépression (Hamilton, GDS), anxiété (Covi), MMSE ou MoCA (démence sous-corticale)", "Pas de MMSE si repères corrects ; Hamilton discuté (voir Remarques)"],
["3. Douleur", "Localisation, type, moment (matin, soir, nuit), depuis quand, facteurs, EVA repos / effort ; on s'attend à : cervicales (col de cerf), rachis, crampes, dystonie, jambes sans repos", "Dire à quelle douleur on s'attend"],
["4. Morphostatique", "Cyphose, antéflexion du tronc, camptocormie, syndrome de Pisa, antécolis, col de cerf, enroulement des épaules, flessums ; côté, sévérité chiffrée, <b>réductibilité</b> debout et couché", "« Très pertinent : on te demandera à quoi t'attendre selon la maladie »"],
["5. Cutané-trophique", "Hématomes (traces de chute), plaies, rougeurs, escarres au stade grabataire", "Seulement si chute récente, ATCD ou patient peu mobile"],
["6. Fatigue", "EVA, PFS-16 ou FSS ; quand (matin, après la séance), siestes ; distinguer somnolence (Epworth) et apathie", "La fatigue majore les tremblements"],
["7. Tonus", "Rigidité plastique : roue dentée (surtout <b>coude, biceps</b> ; « si le biceps est positif, le reste l'est aussi »), tuyau de plomb ; présent ou non, léger / modéré / sévère (1-2-3), uni ou bilatéral, moment de l'amplitude ; <b>Froment</b> pour sensibiliser", "Pas en analytique ; roue dentée parfois absente au début. Le Stewart-Holmes est un test cérébelleux"],
["8. Articulaire", "<b>En passif</b>, couché ou dossier à 30°, articulation par articulation, goniomètre, sensation de fin de course, <b>toujours comparer G et D</b> ; déficit surtout dans le sens de l'<b>ouverture</b> : extension cervicale et thoracique, rotations du tronc, ABD et RE d'épaule, extension de coude, extension du poignet et inclinaison radiale, extension des MCP et flexion des IPP / IPD, extension de hanche et de genou, flexion dorsale de cheville, orteils", "« Hyper important » aux stades intermédiaires ; en actif, la limite peut venir de la bradykinésie"],
["9. Musculaire", "Palpation : contractures (trapèzes, sous-occipitaux, petit pectoral, paravertébraux), dystonies, crampes de l'écrivain ; extensibilité si flessum (ischio-jambiers)", "Testing inutile : « 5/5 sauf raison orthopédique »"],
["10. Fonctionnel", "Transferts (début de séance : akinésie), relevé du sol, escaliers, préhension (Box and Block, Nine Hole Peg, Purdue), écriture (micrographie), réactions posturales et d'équilibration, marche (voir chapitre 7)", "Chronométrer pour comparer ON / OFF"],
["11. Respiratoire", "Fumeur, dyspnée à l'effort, toux efficace, encombrement, déglutition, ampliation thoracique, posture (enroulement)", "Le faire selon la posture et la phase"]], ["Bilan", "Contenu", "Remarques des profs"])}
<p><b>Bilans en principe inutiles</b> : <b>sensibilité</b> (« il n'y a pas de troubles sensitifs dans Parkinson », sauf diabète ou polyneuropathie) ; <b>bilan Bobath</b> (n'évalue pas la lenteur au démarrage ; trop grossier pour la préhension fine) ; <b>testing</b> (pas de problème de force mais de commande) ; <b>coordination</b> ; motricité spontanée ; hypo-extensibilité « redondante avec le tonus » (pas une erreur mais peu utile), sauf flessum.</p>
<p><b>Bilan postural</b> (assis sur table pieds au sol, kiné à côté, genou derrière le dos, une main pousse, l'autre sécurise ; poussées dans tous les sens, surtout <b>vers l'arrière</b>) : 0 ne tient pas ; 1 tient avec appuis ou aide ; 2 tient seul sans appui mais ne résiste pas aux poussées ; 3 résiste aux poussées. Debout : 0 ne tient pas ; 1 avec aide ; 2 seul mais instable ; 3 seul sur 2 jambes ; 4 résiste aux poussées. « Le parkinsonien tombe en bloc » : ses réactions d'équilibration (motricité automatique) sont diminuées, « il faut pousser plus fort ». Comparer le temps de réaction à droite et à gauche.</p>
${W("« Un bilan d'équilibre, c'est trop général » : il faut trouver POURQUOI il se déséquilibre (absence de réactions posturales, rétropulsion, akinésie, base de sustentation réduite, freezing).")}` },

      { id: "marche", titre: "7. Bilan de la marche et de l'équilibre", src: ["nm_b1003", "nm_l09", "nm_glob", "nm_p2702b", "nm_p2702", "nm_transv"], html: `
<p><b>Défauts de marche du parkinsonien et leur cause</b> (notes du cours 1) :</p>
${T([["Dissociation des ceintures, ballant", "OUI", "Akinésie, tout petits pas"], ["Stabilisation antéro-postérieure ou latérale de hanche", "NON", "Pas de déficit moteur"], ["Fauchage", "NON", "Pas de spasticité"], ["Croisement de la ligne médiane", "NON", "Petits pas, base réduite"], ["Verrouillage du genou", "NON", "Pas de déficit moteur"], ["Steppage", "NON (doute : akinésie)", "Il peut relâcher le pied par akinésie"], ["Longueur du pas", "OUI", "Petits pas"], ["Hauteur du pas", "OUI", "Akinésie : relâche le pied, pieds qui raclent"], ["Changements de direction, demi-tours", "OUI", "Piétinement, freezing"]], ["Défaut", "Présent ?", "Cause"])}
<p>Les 3 symptômes typiques à la marche : <b>freezing</b> (n'arrive pas à se lancer), <b>piétinement</b> (tout petits pas), <b>festination</b> (court après son centre de gravité). Le déroulé du pas est absent (rigidité plastique, pas un déficit de commande ni une spasticité) ; <b>pas de symétrie à chercher</b> (pas d'hémiplégie, pas de trouble de transfert d'appui : pas de Bobath).</p>
${T([["Test des 14 m (10 m chronométrés)", "Temps + nombre de pas ; vitesse", "Consigne : le plus vite possible. La qualité se juge au <b>nombre de pas</b>. Une baisse du temps n'est pas forcément un progrès si le patient festine"], ["TUG (+ version double tâche)", "Chrono quand le dos décolle du dossier ; 3 m, demi-tour, retour assis", "Objective en partie le freezing (démarrage retardé, demi-tour), la festination ; observer se lever (se jette ?), cadence, continuité des pas, remise au fauteuil. Plus pertinent que le 14 m chez le patient qui vit seul (toilettes, cuisine)"], ["2MWT ou 6MWT", "Distance, FC, SpO2", "Endurance"], ["UPDRS (parties II et III)", "Freezing, longueur de pas, ballant, antéprojection", "Suivi global"], ["Berg Balance Scale", "Statique et dynamique", "Plus représentatif que le Tinetti chez le parkinsonien (notes du cours 1)"], ["Tinetti", "Équilibre et marche", "« Mme Weenen n'aime pas Tinetti » ; utile si marche vacillante pour discuter une aide technique"], ["APA, poussées, pull test", "Ajustements posturaux anticipatoires, réactions de rattrapage", "Vérifier les réactions des MI, du tronc ET des bras, de façon symétrique"], ["Distance de marche réelle", "Dehors, pas seulement au cabinet", "« Le cabinet est un lieu très sécurisé »"]], ["Test", "Mesure", "Interprétation"])}
<p><b>Équilibre selon le stade</b> (notes non corrigées) : en début de maladie, pieds joints est plus difficile que base élargie ; aux stades avancés (patient « renfermé sur lui-même »), il tient mieux pieds joints, et c'est écarter les pieds qui est difficile. Tests : base spontanée, pieds joints, yeux fermés, mouvements de tête, double tâche, plan instable, unipodal (sans se tenir avec les bras), poussées.</p>
<p><b>Repères chiffrés</b> (fiches transversales) : Berg chez le parkinsonien : seuil de risque de chute 52/56 (sensibilité 0,64, spécificité 0,70), changement minimal détectable de 5 points.</p>` },

      { id: "obj", titre: "8. Problèmes et objectifs (court, moyen, long terme)", src: ["nm_or2210", "nm_p1302", "nm_p1303", "nm_p2002", "nm_m1", "nm_compl", "cr3"], html: `
<p><b>Règles du jury</b> : classer les problèmes selon la CIF (déficiences, limitations d'activité, restrictions de participation, facteurs contextuels) ; objectifs SMART, avec le patient ; « reprendre le bilan point par point et fixer les objectifs au fur et à mesure » ; chaque objectif correspond à un élément du bilan ; être précis (« améliorer les relevés du sol » est trop vague : quelle partie est défaillante ?) ; « équilibre » est trop vague : le vrai problème, c'est qu'elle n'a pas les réactions pour se rééquilibrer. L'ordre importe peu si tous les objectifs y sont ; on peut lister puis classer par priorité.</p>
${T([
["Court terme", "Prévenir les chutes (objectif principal) ; sécuriser les demi-tours ; stimuler les réactions posturales, de redressement et parachutes ; lutter contre la rétropulsion ; diminuer le freezing ; entretenir les amplitudes et prévenir les déformations (posture en extension) ; maintenir les transferts ; diminuer les douleurs (antalgie : chaleur, mobilisations, massage) ; prévenir les troubles respiratoires ; éduquer (maladie, activité physique, troubles associés) ; orienter (logopède, ergothérapeute, diététicien, psychologue)"],
["Moyen terme", "Améliorer les défauts de marche (longueur et cadence du pas, ballant, dissociation des ceintures) ; apprendre le relevé du sol (chevalier servant) ; améliorer la préhension fine ; réentraînement à l'effort ; programme d'auto-rééducation à domicile (étirements, postures)"],
["Long terme", "Entretenir les capacités fonctionnelles et la forme physique ; freiner l'aggravation, retarder la phase grabataire ; maintenir l'indépendance aux AVJ, l'écriture, la distance de marche et la qualité de vie ; activités du patient (randonnée, bricolage) ; si alité : prévenir les complications de l'alitement"]], ["Terme", "Objectifs types"])}
<p><b>Par phase</b> (cours « Kiné neurologique 1 ») : phase initiale = prévention et éducation ; phase évoluée en <b>ON</b> = maintenir la respiration, lutter contre l'akinésie (initiation et vitesse), améliorer la marche (dissociation des ceintures, ballant, obstacles, déroulé du pas), équilibre et réactions posturales, lutter contre la rétropulsion, maintenir les transferts, stimuler l'écriture ; en <b>OFF</b> = prévenir les troubles orthopédiques +++ et diminuer les douleurs (mobilisations, étirements, postures, installation, massages) ; phase grabataire = AVJ, transferts, marche, déformations, douleurs, alitement.</p>
<p><b>Muscles</b> (article du condensé) : à étirer en priorité : ilio-psoas, triceps sural, quadriceps, ischio-jambiers, grands dorsaux, adducteurs ; à renforcer : grands fessiers, abducteurs, érecteurs du rachis (stimuler la chaîne postérieure, ouvrir le thorax).</p>
${W("Le renforcement des triceps (« dips ») pour les transferts figure dans des objectifs NON corrigés : le jury l'a refusé le 13/03 (le problème n'est pas musculaire). Le sevrage d'une aide technique n'est pas un objectif thérapeutique.")}` },

      { id: "ttt", titre: "9. Principes de traitement : rythme, indiçage, freezing, LSVT BIG", src: ["nm_l1804", "nm_l2311p", "nm_l2311m", "nm_l0612", "nm_compl", "nm_b1128", "nm_big", "nm_cue"], html: `
<p><b>Principes communs à TOUS les exercices</b> (« mettre les composantes du Parkinson dans tout ce qu'on fait, MSP !! ») :</p><ul>
<li><b>Rythme</b> : « 1 ET 2 » (le « et » compte), décompte « 3-2-1 GO », taper dans les mains, bâton frappé au sol ; rythme lent au départ puis accélérer ; respiration calée sur le patient (« inspire ET expire »).</li>
<li><b>Voix</b> : parler fort, ordres clairs et courts ; la voix monte fortement à l'approche d'un endroit où il risque de s'arrêter (porte, demi-tour, obstacle), jusqu'à presque crier ; ne pas noyer le patient sous les consignes.</li>
<li><b>Amplitudes maximales</b> (haut, bas, avant, arrière, extrémités) ; le kiné se place <b>en face</b>, à la même hauteur, et fait l'exercice avec lui (miroir) ; varier les vitesses ; arrêter et relancer l'exercice pour travailler l'initiation (akinésie).</li>
<li><b>Grands espaces</b> (sinon petits pas et petits mouvements) ; progression du facile au difficile ; bien montrer l'exercice ; un thème par séance, beaucoup de répétitions ; corriger quand l'exécution est mauvaise.</li>
<li><b>Réactions d'équilibration</b> : chercher l'<b>échec</b> du patient (« plus c'est lent, plus c'est difficile ; plus c'est loin, plus c'est difficile ») ; sans dire « équilibre » ; travailler MI, tronc ET bras.</li>
<li><b>Sécurité</b> : observer jusqu'au bout (demi-tours, changements de direction), hypotension orthostatique, déglutition (verre d'eau), séance en phase ON ; impliquer les proches (leur apprendre le tempo).</li>
<li><b>Se demander pourquoi</b> le patient a un problème avant de choisir un exercice.</li></ul>
<p><b>Indiçage (cueing)</b> : utiliser des stimuli externes pour remplacer l'automatisme défaillant : <b>auditifs</b> (rythme, métronome, musique, voix), <b>visuels</b> (lignes ou repères au sol, empreintes en début de parcours), <b>tactiles</b> (tapotement) et <b>cognitifs</b> (décomposer un mouvement complexe en étapes simples, dans un ordre précis, penser consciemment au grand pas). Tes cours : les repères visuels doivent avoir du sens ; les empreintes « bridage » de la marche et augmentent le freezing si elles sont partout, mais servent à <b>lancer</b> le patient en début de parcours. But ultime : bonne longueur de pas et gestion du freezing <b>sans</b> aide visuelle ni auditive.</p>
<p><b>Freezing</b> : astuces vues en cours :</p><ol>
<li>Donner le départ une seule fois, puis faire en sorte qu'il ne s'arrête plus (pas de départs-arrêts répétés).</li>
<li>Décompte, puis rythme à la voix ou au bâton.</li>
<li>Faire un <b>pas en arrière</b> pour se relancer, puis se rattraper vers l'avant.</li>
<li>Enjamber un objet (ou un repère), bruit sec avec un bâton.</li>
<li>Repartir avec le pied du côté le <b>moins atteint</b> (côté de début à l'anamnèse, ou côté avec moins de tremblement et de rigidité).</li>
<li>« Stop et un pas seulement » (transformer l'automatique en volontaire) ; balancer volontairement les bras pour se débloquer (passages étroits).</li>
<li>Tapis roulant, tango, réduire le nombre de pas au cours des répétitions.</li></ol>
<p><b>Rythme imposé ou rythme du patient ?</b> On donne un rythme de départ, puis <b>on s'adapte au rythme du patient</b> : une fois lancé, il peut marcher normalement ; le plus délétère est le démarrage et le freezing, pas le rythme. Pour de grands pas, on ne travaille pas le pas comme en orthopédie : c'est le rythme qui doit être adapté.</p>
<p><b>LSVT BIG</b> (cité comme concept « BIG » dans le condensé : grands mouvements de très grande amplitude des MI avec ordres à voix haute, pour allonger le pas et améliorer l'équilibre). <i>Complément hors cours</i> : programme standardisé de 16 séances individuelles d'1 h en 4 semaines (4 par semaine), basé sur des mouvements de très grande amplitude répétés avec un effort maximal, et le transfert dans les gestes quotidiens ; il est dérivé du LSVT LOUD des logopèdes (parler fort). Idée-clé : le patient sous-estime l'amplitude de ses gestes ; on recalibre en lui faisant produire des mouvements « trop grands » qui sont en réalité normaux.</p>
<p><b>Autres approches citées</b> : musicothérapie, danse (tango), balnéothérapie, taï-chi, tapis roulant (aussi en marche arrière contre la rétropulsion), vélo, elliptique, gants de boxe.</p>` },

      { id: "exos", titre: "10. Banque d'exercices (par objectif)", src: ["nm_ex0511", "nm_b1017", "nm_b1128", "nm_l0911", "nm_l0510", "nm_l2311p", "nm_p2002", "nm_compl"], html: `
<p><b>Posture, amplitudes, ouverture thoracique</b> (cours du 05/11/2026 et 2024) :</p><ul>
<li>Poulie (facilitatrice) : élévations antérieures, tenir 2 s en haut, redescendre doucement. Bâton : amplitude maximale en ABD d'épaule.</li>
<li>Ballon derrière le dos (niveau dorso-lombaire), bâton : lever les bras vers l'avant et chercher l'extension thoracique maximale. Assis bord de table, ballon au niveau lombaire : <b>à l'expiration</b> s'appuyer sur la balle pour l'extension thoracique, revenir à l'inspiration.</li>
<li>Décubitus latéral, hanche et genou à 90° : ouverture du bras supralatéral (rotation du tronc) ; ajouter un tempo et un élastique, retour passif.</li>
<li>Ballon contre le mur : se redresser en montant la balle le plus haut possible bras tendus (prévention de la camptocormie ; le patient doit être près du ballon, sinon il ne lève que les bras) ; plus difficile = se rapprocher du mur (risque de rétropulsion).</li>
<li>4 pattes : ouverture du bras en amplitude maximale (rythme lent puis rapide) ; sphinx en rentrant le menton + respiration ; dos au mur « rentrer la tête » ; auto-agrandissement sur la pointe des pieds avec ballon lesté.</li>
<li>En fin d'amplitude, ajouter des inspirations et expirations pour gagner le maximum.</li>
<li>Assis face à un <b>miroir</b>, bâton : s'auto-agrandir et lever le bâton à l'inspiration, redescendre à l'expiration (version corrigée de l'exercice « dos au mur avec ballon », qui majorait la rétropulsion).</li></ul>
<p><b>Réactions posturales et équilibre</b> (toujours un miroir devant) :</p><ul>
<li>Assis sur ballon : élévations antérieures, puis rebonds, jambes rapprochées, rotations et flexions du tronc, lever une jambe (retirer un appui) ; se déséquilibrer soi-même avec un bâton.</li>
<li>Debout : attraper une balle à droite avec la main gauche et inversement ; pieds joints, balle plus haut ou plus bas, un pied devant l'autre, pied arrière sur une mousse.</li>
<li>Bâtons de marche : fentes avant et arrière ; marche sur terrain instable (objets sous un tapis), s'arrêter, regarder à droite et à gauche.</li>
<li>Kiné qui tient un bâton : le patient enfile des cerceaux pendant que le kiné déplace le bâton (réactions du tronc).</li>
<li>Chevalier servant : poser une balle sur 2 cônes de plus en plus écartés, sur le côté, derrière ; surface instable sous le genou.</li>
<li>Échanges de balle face au kiné, lancers latéraux (pas latéraux), mur de couleurs ; un pied sur un cône ; assis sur tapis, poussé : se rattraper avec les bras (réactions des bras).</li>
<li>Gainage, pont, 4 pattes avec poussées (laisser le temps de se rééquilibrer). En ON : lever un bras et une jambe + lancer de balle ; en OFF : seulement une jambe ou un bras.</li>
<li>Exercice « en Y » (aller toucher des cibles) ; « 1, 2, 3, soleil » (initier puis s'arrêter net, par exemple en unipodal).</li>
<li>Cibles au sol de couleurs : le kiné annonce une couleur en rythme (« 1, 2, 3 vert ») et le patient y pose le pied, latéralement et d'avant en arrière, pour <b>élargir</b> la base de sustentation ; d'abord travailler l'ouverture du tronc.</li></ul>
<p><b>Rétropulsion</b> : assis, bâton à l'horizontale tenu à deux (kiné en face) : se pencher en avant en poussant contre une petite résistance, revenir ; s'il retombe en arrière, recommencer ; idem pour le transfert assis-debout ; barres parallèles en diminuant les appuis jusqu'à résister aux déséquilibres postérieurs ; travailler le pas en arrière.</p>
<p><b>Transferts</b> : assis-debout en 2 phases (avancer le bassin, antéprojeter le tronc en allant toucher la main du kiné, puis se lever) ; couché-assis décomposé (plier les genoux, rouler en latéral, pousser sur les <b>deux</b> bras, « 1, 2, 3, GO ») ; retournement au lit : étirer les flancs, puis rotation du tronc puis du bassin ; transfert au fauteuil : pieds au sol, base large, se pencher en avant, « 1, 2, 3, GO » (ne pas trop détailler la consigne : « pivoter d'un quart de tour » le fait glisser des pieds) ; coussin sur la chaise pour déstabiliser.</p>
<p><b>Relevé du sol</b> : on l'apprend si le patient bouge (risque de chute). Ne pas passer par le ventre (aucun intérêt, inconfortable au stade avancé, surtout si cyphose) : décubitus dorsal → fléchir la jambe du côté opposé à la rotation, lever le bras opposé → décubitus latéral (commencer par le côté le plus facile, le plus sain) → 4 pattes → aller vers un support stable (chaise) → chevalier servant → debout, avec un tempo 1-2-3-4. Préparation : squat avec balle entre les scapulas ; descendre au sol par une fente, s'asseoir puis s'allonger ; pont puis pont sur une jambe ; sphinx avec respiration (le ventre est permis pour étirer la chaîne antérieure au début de la maladie) ; 4 pattes et bird dog ; marche à 4 pattes jusqu'à la chaise ; à genoux bras croisés, se redresser (lest pour progresser).</p>
<p><b>Marche</b> : monter un step et redescendre sur le côté ; grands pas en suivant des cônes réglés sur sa longueur de pas (ramasser, déposer des objets) ; obstacles (toucher le genou levé avec la main opposée) ; cerceaux au sol déplacés avec un bâton pour faire chaque pas ; marche soldat ; marche avec 2 bâtons (dissociation des ceintures, kiné derrière qui tient les bâtons avec lui) ; balle tenue à deux, l'un derrière l'autre, ballant exagéré en rythme 1-2-3-4 ; steps à traverser sans s'arrêter, slalom entre 3 cerceaux, « portes » plus ou moins larges ; passage de porte en fonctionnel ; déplacer des objets d'une table à l'autre (démarrages, demi-tours, festination) ; passer la jambe d'un côté à l'autre d'un bâton en rythme ; course avant, arrière, de côté vers des plots.</p>
<p><b>Akinésie MS et préhension</b> : à chaque « top », mettre une petite balle dans un cerceau ; le kiné montre 3 positions du bras et annonce un chiffre, le patient prend la position le plus vite possible ; travail en miroir (lever le bras au signal, le patient dit « droite », « gauche ») ; gants de boxe (1 direct, 2 crochet, 3 uppercut) ; cibles hautes et basses ; dos au mur, une balle dans chaque main, bras tendus, 2 positions tenues 30 s ; mikados, cône percé, dames chinoises, panneau de bricolage d'ergothérapie.</p>
<p><b>Endurance et respiration</b> : vélo à bras, vélo, elliptique ; couché en légère déclive, bâton : inspiration = monter le bâton, expiration = le baisser ; respiration diaphragmatique ; à domicile : balle dans les mains, monter à l'inspiration, descendre à l'expiration ; lancer de ballon vers le haut avec contrôle respiratoire ; ventilation dirigée avant et après la séance au stade grabataire.</p>
<p><b>Double tâche</b> : chiffre pair → toucher le bras droit, impair → le gauche, contient un 3 → les deux ; décubitus dorsal, bras tendus au plafond : descendre bras et jambe opposés à l'inspiration, revenir à l'expiration.</p>` },

      { id: "plan", titre: "11. Plans de traitement corrigés (13/03/2025, 20/02/2025, 13/02/2025)", src: ["nm_p1303", "nm_p2002", "nm_p1302", "nm_fpk"], html: `
<p><b>Structure d'une séance</b> : « Comment va-t-on engager la séance ? Cette partie doit avoir une structure. » Échauffement (mobilisations actives complétées en passif, surtout en cervical : on sent les premiers degrés perdus → prévention) → exercice ciblé → mise en situation fonctionnelle → étirements. L'article du condensé : phase initiale « passive » (étirements, stimulation des extenseurs, ouverture du thorax), puis exercice ciblé et situation fonctionnelle.</p>
${T([
["Prévention des chutes : parcours de marche", "Assis, se lever au signal → enjamber un obstacle → empreintes → obstacle → coussins inclinés et Airex → step → tourner autour de cerceaux, avec rythme", "Trop compliqué (surfaces instables, tours de cerceaux). Grands espaces, chronologie de difficulté (espacer les obstacles, les abaisser au début), bien montrer le parcours"],
["Améliorer les transferts", "Renforcement des triceps (extension de coude avec bâton, push-up assis sur step), des abdos (crunch avec bâton), assis-debout avec bâton en rythme", "<b>Pas pertinent</b> : le problème est l'akinésie, la rigidité, la rétropulsion, l'initiation, pas les muscles. À faire : bâton tenu à deux, se pencher en avant contre résistance (lutte contre la rétropulsion)"],
["Lutter contre les déformations", "Debout dos au mur, petit ballon Bobath dans le dos, s'auto-agrandir et monter le bâton à l'inspiration", "Le ballon majore l'extension mais aussi la <b>rétropulsion</b> (il pousse en arrière) : faire l'exercice <b>assis face à un miroir</b>"],
["Conserver les amplitudes (20/02)", "Décubitus latéral, rotation pour ouvrir la cage thoracique", "Ajouter tempo et élastique, retour passif"],
["Relevé du sol (20/02)", "À genoux, bras croisés, se redresser (genoux à 90° en fin de mouvement)", "Progression : ajouter un poids ; corriger si mal exécuté"],
["Cas du 13/02 (72 ans, stade II)", "Mobiliser les articulations en flessum et le rachis thoracique ; préhension fine ; équilibre debout ; éducation au freezing ; transfert sol-debout ; lancer de ballon bras en haut avec respiration ; à domicile : respiration avec une balle, étirement du triceps sural debout", "Objectifs retenus : réduire la fatigue, préhension fine à droite, entretenir transferts, amplitudes, escaliers"]], ["Objectif", "Proposition des étudiants", "Correction des profs"])}
<p><b>Parcours corrigé du 27/02/2025</b> : échauffement, transfert, posture, puis parcours dans les barres parallèles (ou kiné à côté) : steps → longueur de pas sur deux empreintes → barre à surmonter (hauteur du pas) → coussin Airex → barre → cerceau (demi-tour) ; exercice 2 : planche de Freeman avec montée de ballon.</p>` },

      { id: "jury", titre: "12. Pièges, conseils du jury et sécurité", src: ["nm_or2210", "nm_p1302", "nm_p2002", "nm_p2702b", "nm_p1303", "nm_g2404", "nm_g1505"], html: `
<ul>
<li>L'oral dure <b>45 min</b> ; il faut aller jusqu'au bout de la pratique du traitement pour que l'examen soit valide. Le Parkinson fait partie des 3 situations proposées (avec le cérébelleux et la SEP). Les profs peuvent demander de <b>montrer</b> un bilan cité, puis choisir un objectif et demander 3 exercices du plus simple au plus difficile.</li>
<li>Pas de bilan musculaire chez la patiente du 22/10 : « ce n'est pas grave » ; l'endurance peut être mesurée pour avoir un repère dans le temps.</li>
<li>Le bilan morphostatique est « très pertinent dans la maladie de Parkinson » ; cutané-trophique inutile si la chute date de 6 mois.</li>
<li>« En neuro, pas de bilan articulaire actif : la limitation peut venir de la bradykinésie. » Soigner la prise de main.</li>
<li>Ne pas faire de bilan de sensibilité sans raison (diabète, polyneuropathie). Préhension fine : <b>Box and Block</b>, pas Bobath, et se demander pourquoi elle est perturbée (tremblement ? akinésie ? déformation ?).</li>
<li>Toujours <b>creuser</b> l'akinésie (le patient peut dire non) et mettre un rythme.</li>
<li>Savoir dire à quoi on s'attend : insomnie, levers nocturnes, troubles de déglutition, douleurs articulaires et musculaires, crampes, dystonie, inconfort respiratoire, dysarthrie (due à l'akinésie, dans « troubles associés »).</li>
<li>Une diminution du temps au 14 m n'est pas forcément un progrès (festination).</li>
<li>Évaluer la marche en conditions réelles, dehors : le cabinet est très sécurisé.</li>
<li>Peut-on conseiller des auto-étirements en prévention, avant toute hypo-extensibilité ? <b>Oui.</b></li>
<li>Danger d'un gros hématome chez la personne âgée : insuffisance rénale par dégradation des protéines.</li>
<li>Communication : rester accessible, ne pas orienter les réponses, expliquer pourquoi on pose une question, être bienveillant.</li></ul>
<p><b>Red flags et arrêts</b> : chute avec choc à la tête ou douleur nouvelle, malaise orthostatique (asseoir ou allonger, jambes surélevées), fausse route (toux, voix mouillée), confusion ou hallucinations nouvelles (avis médical : effet du traitement ?), encombrement brutal (pneumopathie d'inhalation), fatigue excessive (adapter : séance plus courte, en phase ON).</p>` }
    ],
    qcm: [],
    patients: [
      { id: "nm_pp1", nom: "Patiente 67 ans · Parkinson depuis 10 ans, chutes au demi-tour (cas du 22/10/2026)", origine: "cours", src: "nm_or2210", desc: "Pharmacienne partiellement retraitée, marche avec bâtons 10 à 17 km le week-end ; rétropulsion et freezing en ON, majorés en OFF ; orteils en griffe ; akinésie et rigidité un peu plus à droite.", attrs: { amimie: true, flexion: true, freezing: true, chute: true, aide: "beq", dysarthrie: true, fatigue: true, douleurs: [{ zone: "cou", type: "mecanique", eva: 6 }, { zone: "lombaire", type: "mecanique", eva: 4 }] } },
      { id: "nm_pp2", nom: "Homme 72 ans · Parkinson stade II, tremblement de la main droite (cas du 13/02/2025)", origine: "cours", src: "nm_p1302", desc: "1,72 m, 93 kg ; rasagiline et Modopar 4 fois par jour ; micrographie ; fatigue 6/10 ; jambes sans repos ; bricoleur gêné par la lenteur.", attrs: { amimie: true, trembRepos: "D", fatigue: true } },
      { id: "nm_pp3", nom: "Patient(e) 73 ans · Parkinson depuis 2021, col de cerf douloureux (cas du 27/02/2025)", origine: "cours", src: "nm_p2702", desc: "Vit avec sa fille ; petits pas lents sans ballant, flexion du tronc et des hanches ; douleur de nuque 4/10 ; doigts en col de cygne ; essoufflement après 1 km.", attrs: { amimie: true, flexion: true, petitsPas: true, dyspnee: true, douleurs: [{ zone: "cou", type: "mecanique", eva: 4 }] } },
      { id: "nm_pp4", nom: "Homme 56 ans · Parkinson à prédominance gauche, chutes en OFF (cas du 28/11/2024)", origine: "cours", src: "nm_b1128", desc: "Sportif, mi-temps de bureau le matin ; marche sans aide ; en OFF : flexion cervicale et flessum hanches-genoux majorés, freezing léger, peu de réactions posturales à gauche.", attrs: { trembRepos: "G", freezing: true, chute: true } },
      { id: "nm_pp5", nom: "Homme 57 ans · freezing et lenteur, veut mieux marcher (notes de Lise, 23/11)", origine: "cours", src: "nm_l2311p", desc: "Malade depuis 6-7 ans, travail de bureau le matin ; conduit sans passagers ; dansait le rock, jouait au foot.", attrs: { freezing: true, petitsPas: true, amimie: true } },
      { id: "nm_pp6", nom: "Patiente 39 ans · Parkinson depuis 6 ans, chutes récentes (notes de Lise, « 1804 »)", origine: "cours", src: "nm_l1804", desc: "Institutrice maternelle, 2 enfants ; blocages et tremblements importants des mains ; prépare une marche de 6 jours à 15 km par jour.", attrs: { amimie: true, trembRepos: "D", fatigue: true, chute: true } },
      { id: "nm_pp7", nom: "Homme 73 ans · Parkinson avancé, dyskinésies, chutes (notes de Lise, « 1804 »)", origine: "cours", src: "nm_l1804", desc: "Médication 7 à 10 fois par jour, bâton de marche, racle des pieds, dysarthrie, troubles de déglutition ; épouse aidante.", attrs: { amimie: true, flexion: true, petitsPas: true, chute: true, deglut: true, dysarthrie: true, aide: "canne", aideCote: "D" } },
      { id: "nm_pp8", nom: "Homme 78 ans · Parkinson grabataire en maison de repos (notes de Lise, « 1804 »)", origine: "cours", src: "nm_l1804", desc: "Diagnostic à 60 ans ; pneumonie il y a 1 mois, ne sait plus marcher ; transferts impossibles seul ; douleurs neurogènes des pieds et des mains.", attrs: { amimie: true, flexion: true, deglut: true, dysarthrie: true, aide: "fauteuil", toux: true, douleurs: [{ zone: "piedD", type: "neuropathique" }, { zone: "piedG", type: "neuropathique" }, { zone: "mainD", type: "neuropathique" }, { zone: "mainG", type: "neuropathique" }] } },
      { id: "nm_pp9", nom: "Homme 53 ans · Parkinson débutant, randonneur (notes de Lise, « 1804 »)", origine: "cours", src: "nm_l1804", desc: "Diagnostic il y a 4 ans, traitement efficace ; conduit voiture et moto ; veut retourner en randonnée en montagne.", attrs: { trembRepos: "D" } },
      { id: "nm_pp10", nom: "Homme 64 ans · Parkinson stade III, freezing aux portes (cas d'entraînement)", origine: "invente", src: "nm_compl", desc: "Construit avec les données du cours : bilatéral, instabilité posturale, rétropulsion au pull test, freezing aux passages de porte en fin de dose.", attrs: { amimie: true, flexion: true, freezing: true, petitsPas: true, chute: true, trembRepos: "G" } }
    ],
    cas: []
  };

  // ---------------- QCM Parkinson ----------------
  pk.qcm.push(
    q("p1", "ep", "Les ganglions de la base sont décrits dans tes cours comme :", ["Le système de précommande du mouvement volontaire"], ["Le système d'exécution du mouvement volontaire", "Le système de feed-back et de correction du mouvement", "Le relais de la sensibilité profonde"], "nm_fep", "Exécution = pyramidal ; correction = cervelet ; précommande = ganglions de la base."),
    q("p2", "ep", "Rôles des ganglions de la base (plusieurs réponses) :", ["Déclenchement et arrêt précis des mouvements", "Inhibition des mouvements indésirables", "Régulation du tonus", "Coordination mouvement-posture"], ["Transmission de la sensibilité thermo-algique"], "nm_fep"),
    q("p3", "ep", "L'akinésie se définit comme :", ["Un trouble de l'initiation et de l'exécution des mouvements volontaires et automatiques"], ["Une paralysie due à une lésion pyramidale", "Une incoordination dans le temps et l'espace", "Une perte de force mesurable au testing"], "nm_m1"),
    q("p4", "ep", "La bradykinésie correspond à :", ["Un mouvement ralenti"], ["Une absence totale de mouvement", "Un mouvement trop ample", "Un mouvement involontaire rapide"], "nm_compl"),
    q("p5", "ep", "L'hypertonie plastique se caractérise par :", ["Une résistance à la mobilisation, le membre gardant la position où on le laisse"], ["Un retour du membre à sa position de départ (élastique)", "Une résistance qui cède brusquement en fin d'amplitude", "Une résistance qui dépend surtout de la vitesse d'étirement"], "nm_fep"),
    q("p6", "ep", "Le phénomène de la roue dentée, c'est :", ["Une rigidité qui cède par à-coups successifs lors de la mobilisation passive"], ["Une hypertonie qui cède d'un coup en fin d'amplitude", "Un ballant exagéré du membre", "Un clonus inépuisable"], "nm_fep", "Le signe du canif (cède en fin d'amplitude) est pyramidal."),
    q("p7", "ep", "Le signe du canif appartient au syndrome :", ["Pyramidal"], ["Extrapyramidal", "Cérébelleux", "Vestibulaire"], "nm_fep"),
    q("p8", "ep", "Le phénomène du tuyau de plomb :", ["Si la mobilisation passive s'arrête, le membre reste dans la position"], ["Le membre revient vivement en flexion", "Le tonus est nul, le membre tombe", "La résistance n'apparaît qu'à grande vitesse"], "nm_fep"),
    q("p9", "ep", "La rigidité extrapyramidale est majorée par (plusieurs réponses) :", ["Un mouvement volontaire de l'autre membre (manœuvre de Froment)", "Un effort intellectuel (poser des questions)", "Les émotions et la fatigue"], ["Le sommeil"], "nm_compl", "Le sommeil diminue la rigidité."),
    q("p10", "ep", "Dans un syndrome extrapyramidal, y a-t-il de la spasticité ?", ["Non"], ["Oui, toujours", "Oui, au stade grabataire uniquement", "Oui, au membre supérieur seulement"], "nm_compl", "« Pas de spasticité pour un syndrome extrapyramidal. »"),
    q("p11", "ep", "Où sent-on le mieux la roue dentée ?", ["Au membre supérieur (poignet, coude)"], ["À la cheville", "Au genou", "Au rachis lombaire"], "nm_b1003", "Rare au MI : tester surtout le coude / le biceps."),
    q("p12", "ep", "Mouvements de grande amplitude, brusques, rapides, prédominant aux racines, à la face et au cou :", ["Choréiques"], ["Athétosiques", "Tremblement de repos", "Tremblement d'attitude"], "nm_fep"),
    q("p13", "ep", "Mouvements petits, lents, « reptiliens », aux extrémités :", ["Athétosiques"], ["Balliques", "Choréiques", "Myocloniques de l'endormissement"], "nm_fep"),
    q("p14", "ep", "L'hémiballisme est dû le plus souvent à une lésion :", ["Du noyau sous-thalamique controlatéral"], ["Du cervelet homolatéral", "De la substance noire homolatérale", "De la moelle cervicale"], "nm_fep"),
    q("p15", "ep", "Le tremblement qui apparaît au maintien d'une position (tenir un verre) et disparaît au repos :", ["Tremblement d'attitude"], ["Tremblement de repos", "Tremblement intentionnel cérébelleux uniquement", "Clonus"], "nm_fep"),
    q("p16", "ep", "Étiologies d'un syndrome extrapyramidal (plusieurs réponses) :", ["Maladie de Parkinson", "Chorée de Huntington", "Hémiballisme"], ["Syndrome de Guillain-Barré"], "nm_m1"),
    q("p17", "ep", "« Tremblement de repos = … ; tremblement du mouvement volontaire = … »", ["Parkinson ; cérébelleux"], ["Cérébelleux ; Parkinson", "Vestibulaire ; Parkinson", "Pyramidal ; cérébelleux"], "nm_compl"),
    q("p18", "def", "Lésion à l'origine de la maladie de Parkinson :", ["Dégénérescence des neurones dopaminergiques de la substance noire"], ["Démyélinisation des nerfs périphériques", "Infarctus du cervelet", "Dégénérescence des motoneurones de la corne antérieure"], "nm_m1"),
    q("p19", "def", "Les neurones de la substance noire projettent surtout sur :", ["Le striatum (putamen)"], ["Le cortex visuel", "Le cervelet", "La corne postérieure de la moelle"], "nm_m1"),
    q("p20", "def", "Âge de début le plus fréquent selon tes cours :", ["55 à 65 ans"], ["20 à 30 ans", "35 à 45 ans", "Après 85 ans uniquement"], "nm_m1", "5 à 10 % débutent entre 30 et 55 ans : un parkinsonien n'est pas forcément âgé."),
    q("p21", "def", "Facteurs associés à la maladie (plusieurs réponses) :", ["Susceptibilité génétique", "Milieu rural, pesticides"], ["Vaccination", "Traumatisme du genou"], "nm_m1"),
    q("p22", "def", "Un syndrome parkinsonien iatrogène peut être causé par :", ["Les neuroleptiques"], ["Le paracétamol", "Les bêta-bloquants à faible dose", "Les antibiotiques"], "nm_m1"),
    q("p23", "def", "Les corps de Lewy sont :", ["Des agrégats d'alpha-synucléine dans les neurones"], ["Le noyau sous-thalamique", "Des plaques de démyélinisation", "Des calcifications du striatum"], "nm_compl", "Ne pas confondre avec le corps de Luys (noyau sous-thalamique)."),
    q("p24", "def", "Signes précurseurs non moteurs (plusieurs réponses) :", ["Constipation", "Perte de l'odorat", "Troubles du sommeil, dépression"], ["Paralysie faciale"], "nm_compl"),
    q("p25", "def", "Les symptômes moteurs apparaissent quand environ … des neurones dopaminergiques sont détruits :", ["50 à 70 %"], ["5 %", "10 à 20 %", "100 %"], "nm_compl"),
    q("p26", "clin", "La triade parkinsonienne (plusieurs réponses) :", ["Tremblement de repos", "Akinésie", "Hypertonie plastique"], ["Ataxie cinétique", "Spasticité"], "nm_m1"),
    q("p27", "clin", "Le tremblement parkinsonien (plusieurs réponses) :", ["Est lent, régulier, de faible amplitude", "Débute d'un côté puis devient bilatéral", "Disparaît au mouvement volontaire et au sommeil"], ["Augmente à l'approche d'une cible"], "nm_m1", "L'augmentation près de la cible est cérébelleuse."),
    q("p28", "clin", "Images classiques du tremblement de repos (plusieurs réponses) :", ["« Compteur de sous »", "« Émietter du pain »"], ["« Marionnettes »", "« Danse des tendons »"], "nm_m1"),
    q("p29", "clin", "La rigidité parkinsonienne prédomine sur :", ["Les fléchisseurs (attitude en flexion)"], ["Les extenseurs (attitude en extension)", "Les muscles de la face uniquement", "Les muscles respiratoires uniquement"], "nm_m1"),
    q("p30", "clin", "Signes de l'akinésie (plusieurs réponses) :", ["Faciès figé", "Diminution du ballant des bras", "Moins de clignements des yeux"], ["Hypermétrie"], "nm_m1"),
    q("p31", "clin", "« Le patient doit penser chacun de ses gestes » : cela traduit :", ["L'atteinte de la motricité automatique par l'akinésie"], ["Une démence", "Une ataxie sensitive", "Un trouble de compréhension des consignes"], "nm_glob"),
    q("p32", "clin", "Le centre de gravité du parkinsonien est déplacé :", ["Vers l'arrière (rétropulsion), malgré l'attitude en flexion"], ["Vers l'avant uniquement", "Vers le côté le plus atteint", "Il n'est pas modifié"], "nm_compl"),
    q("p33", "clin", "Le freezing, c'est :", ["Un piétinement sur place, pieds « collés », au démarrage, au demi-tour ou aux passages étroits"], ["Une marche ébrieuse en zig-zag", "Une chute en avant sans réaction", "Un tremblement des jambes à l'arrêt"], "nm_m1"),
    q("p34", "clin", "La festination, c'est :", ["Une marche à petits pas qui s'accélèrent, le patient « court après son centre de gravité »"], ["L'arrêt brutal de la marche", "Une marche talonnante", "Un fauchage bilatéral"], "nm_glob"),
    q("p35", "clin", "Le trouble de l'écriture typique et précoce :", ["La micrographie"], ["La macrographie cérébelleuse", "L'agraphie", "La dysgraphie spatiale"], "nm_m1"),
    q("p36", "clin", "La dysarthrie parkinsonienne est :", ["Lente, monocorde, peu audible"], ["Scandée et explosive", "Nasonnée par paralysie du voile", "Absente toujours"], "nm_m1", "Scandée et explosive = cérébelleuse."),
    q("p37", "clin", "Les « 3 H » végétatifs (plusieurs réponses) :", ["Hypersialorrhée", "Hypersudation", "Hypotension orthostatique"], ["Hypertonie élastique"], "nm_pkmsp"),
    q("p38", "clin", "Le syndrome des jambes sans repos :", ["Envie impérieuse de bouger en fin de journée ou la nuit, soulagée par le mouvement"], ["Douleur d'effort qui oblige à s'arrêter de marcher", "Paralysie nocturne des MI", "Crampe du mollet uniquement au réveil"], "nm_m1"),
    q("p39", "clin", "La crampe de l'écrivain est :", ["Une dystonie focalisée"], ["Une tendinopathie", "Une compression du nerf médian", "Un tremblement intentionnel"], "nm_m1"),
    q("p40", "clin", "Pourquoi le parkinsonien fait-il des pneumopathies d'inhalation ?", ["Troubles de la déglutition (muscles du larynx rigides, phase automatique atteinte)"], ["Paralysie du diaphragme", "Hypersécrétion bronchique primitive", "Corticothérapie"], "nm_pkmsp"),
    q("p41", "clin", "Le syndrome restrictif du parkinsonien vient surtout :", ["Des déformations rachidiennes et de la faible ampliation"], ["D'un emphysème", "D'un asthme associé", "D'une fibrose due à la L-dopa"], "nm_glob"),
    q("p42", "clin", "Le « col de cerf » correspond à :", ["Une hyperflexion des dernières cervicales et une hyperextension des premières"], ["Une déformation des doigts en col de cygne", "Une scoliose lombaire", "Un torticolis congénital"], "nm_glob"),
    q("p43", "clin", "La camptocormie est :", ["Une flexion majeure du tronc sur le bassin"], ["Une inclinaison latérale du tronc", "Une hyperlordose lombaire", "Une rotation de la tête"], "nm_m1", "L'inclinaison latérale = syndrome de Pisa."),
    q("p44", "clin", "Main pseudo-rhumatismale du parkinsonien (plusieurs réponses) :", ["Coup de vent ulnaire", "Flexion des MCP et extension des IPP et IPD", "Adduction du pouce"], ["Main en griffe cubitale par lésion nerveuse"], "nm_m1"),
    q("p45", "clin", "Troubles du sommeil attendus (plusieurs réponses) :", ["Insomnie nocturne", "Levers nocturnes pour uriner", "Somnolence diurne"], ["Sommeil parfaitement réparateur sans réveil"], "nm_p2702b"),
    q("p46", "clin", "Chez le parkinsonien, la démence éventuelle est de type :", ["Sous-cortical"], ["Cortical frontal pur", "Vasculaire uniquement", "Il n'y a jamais de trouble cognitif"], "nm_m1"),
    q("p47", "evol", "Hoehn et Yahr stade I (cours) :", ["Signes unilatéraux sans handicap dans la vie quotidienne"], ["Atteinte bilatérale avec instabilité posturale", "Fauteuil roulant", "Handicap sévère, marche possible"], "nm_m1"),
    q("p48", "evol", "Le stade qui introduit l'instabilité posturale :", ["Stade III"], ["Stade I", "Stade II", "Stade 0"], "nm_m1"),
    q("p49", "evol", "Stade IV :", ["Handicap sévère, marche encore possible, perte partielle de l'autonomie"], ["Malade alité, plus autonome", "Signes unilatéraux sans gêne", "Bilatéral, malade autonome"], "nm_m1"),
    q("p50", "evol", "Stade V :", ["En fauteuil roulant ou alité, n'est plus autonome"], ["Pas de signes", "Prédominance unilatérale", "Instabilité posturale légère"], "nm_m1"),
    q("p51", "evol", "Correspondance stades et phases :", ["Initiale I-II ; évoluée III ; grabataire IV-V"], ["Initiale I ; évoluée II-III ; grabataire IV-V", "Initiale 0-I ; évoluée II ; grabataire III-V", "Initiale I-III ; évoluée IV ; grabataire V"], "nm_glob"),
    q("p52", "evol", "La « lune de miel » :", ["Phase initiale où la L-dopa diminue fortement les symptômes"], ["Phase où le patient ne prend aucun traitement", "Période qui suit une stimulation cérébrale profonde", "Phase grabataire stabilisée"], "nm_m1"),
    q("p53", "evol", "Durée de la phase évoluée selon le cours :", ["Elle peut durer 20 ans"], ["Quelques semaines", "Toujours moins de 2 ans", "Elle n'existe pas"], "nm_m1"),
    q("p54", "evol", "La phase ON :", ["Le traitement agit, les symptômes sont atténués, des dyskinésies peuvent apparaître"], ["Le traitement n'agit plus et le patient est bloqué", "Le patient dort", "C'est la phase où l'on prévient surtout les déformations"], "nm_m1"),
    q("p55", "evol", "La phase OFF :", ["Le traitement n'agit plus, le patient est bloqué jusqu'à la dose suivante"], ["Le traitement est au maximum de son effet", "Il n'y a plus aucun symptôme", "Le patient fait des mouvements choréiques de milieu de dose"], "nm_m1"),
    q("p56", "evol", "Les dyskinésies de milieu de dose sont plutôt :", ["Choréiques"], ["Dystoniques", "Balliques", "Absentes toujours"], "nm_m1", "Début et fin de dose : dystoniques ou balliques."),
    q("p57", "evol", "L'UPDRS comprend (plusieurs réponses) :", ["Les AVQ en ON et en OFF", "Un examen moteur en ON et en OFF", "Les complications du traitement", "Les stades de Hoehn et Yahr et l'échelle de Schwab et England"], ["Un test de sensibilité au diapason"], "nm_m1"),
    q("p58", "evol", "Combien de parties compte l'UPDRS dans tes cours ?", ["6"], ["2", "4", "10"], "nm_glob"),
    q("p59", "evol", "La L-dopa est associée à :", ["Un inhibiteur de la décarboxylase périphérique"], ["Un anticoagulant", "Un neuroleptique", "Un corticoïde"], "nm_m1"),
    q("p60", "evol", "Stimulation cérébrale profonde du noyau sous-thalamique : effet surtout sur :", ["L'akinésie et la rigidité"], ["Le tremblement uniquement", "La dysarthrie uniquement", "Les troubles sensitifs"], "nm_m1", "Thalamus → tremblement."),
    q("p61", "evol", "Effets secondaires des antiparkinsoniens (plusieurs réponses) :", ["Dyskinésies", "Hypotension orthostatique", "Hallucinations, comportements impulsifs (jeu, achats)"], ["Paralysie flasque"], "nm_p1302"),
    q("p62", "evol", "Complications de la phase grabataire (plusieurs réponses) :", ["Escarres", "Pneumopathies", "Phlébites", "Infections urinaires, déshydratation"], ["Lune de miel"], "nm_m1"),
    q("p63", "anam", "Information à noter AVANT tout bilan :", ["L'heure de la dernière prise de L-dopa et la phase (ON / OFF / dyskinésies)"], ["La latéralité manuelle", "Le groupe sanguin", "Le métier des parents"], "cr3"),
    q("p64", "anam", "Quand évaluer de préférence ?", ["En phase ON, environ 1 h après la prise, et toujours au même moment du cycle pour comparer"], ["Toujours en OFF, juste avant la prise", "Au hasard, peu importe", "Uniquement le soir"], "cr3"),
    q("p65", "anam", "Pourquoi demander le côté de début des symptômes ?", ["Pour connaître le côté le plus atteint et faire démarrer la marche avec le pied le moins atteint"], ["Pour choisir le côté de la canne", "Pour savoir quel bras est spastique", "Pour coter la latéralité"], "nm_l2311p"),
    q("p66", "anam", "La latéralité manuelle chez le parkinsonien, selon le jury :", ["« Carton rouge » si on ne sait pas la justifier : elle sert surtout pour l'écriture"], ["C'est la question la plus importante", "Elle détermine le côté de début de la maladie", "Elle sert à coter Hoehn et Yahr"], "nm_p1302"),
    q("p67", "anam", "Pourquoi demander la variation de poids (plusieurs réponses) ?", ["Dépression", "Troubles de déglutition", "Inactivité"], ["Pour calculer la dose de L-dopa"], "nm_p1302"),
    q("p68", "anam", "Question à poser pour dépister une dysphagie :", ["« Vous arrive-t-il de vous étrangler en mangeant ? »"], ["« Mangez-vous bien ? »", "« Avez-vous faim ? »", "« Êtes-vous au régime ? »"], "nm_p2702b"),
    q("p69", "anam", "Formulation à éviter :", ["« Êtes-vous encore capable de monter les escaliers ? »"], ["« Comment montez-vous les escaliers ? »", "« Y a-t-il des escaliers chez vous ? »", "« Où se trouve votre chambre ? »"], "nm_p2702b"),
    q("p70", "anam", "Questions sur les chutes (plusieurs réponses) :", ["Circonstances (demi-tour, double tâche, freezing)", "Temps passé au sol", "Relevé seul ou avec aide, séquelles"], ["Couleur des chaussures"], "crC"),
    q("p71", "anam", "Pourquoi demander « Que connaissez-vous de votre maladie ? » plutôt que « Connaissez-vous votre maladie ? »", ["Une question précise évite le « oui » automatique et révèle l'acceptation"], ["Pour tester la mémoire (MMSE)", "Parce que c'est obligatoire pour le diagnostic", "Pour gagner du temps"], "nm_p2702"),
    q("p72", "anam", "Un facteur environnemental à demander chez le parkinsonien (cours Delobel) :", ["La chaleur"], ["Le bruit des voisins", "L'altitude du domicile", "La couleur des murs"], "crC"),
    q("p73", "bilans", "Ordre du cours 3 : quel bilan suit le bilan de la douleur ?", ["Le morphostatique"], ["La sensibilité", "Le testing", "Le bilan Bobath"], "cr3"),
    q("p74", "bilans", "L'akinésie a-t-elle un bilan spécifique ?", ["Non : on la décrit quand on l'observe (constat d'attitude, transferts, fonctionnel)"], ["Oui : le testing", "Oui : le bilan Bobath", "Oui : le pique-touche"], "nm_p2002"),
    q("p75", "bilans", "Bilan de sensibilité chez le parkinsonien :", ["Inutile sauf ATCD qui le justifient (diabète, polyneuropathie)"], ["Indispensable en premier", "Toujours au pique-touche sur 10 essais", "Obligatoire à l'examen"], "nm_p2002"),
    q("p76", "bilans", "Pourquoi le bilan articulaire se fait en passif ?", ["En actif, la limitation peut venir de la bradykinésie et non de l'articulation"], ["Parce que le patient a une paralysie", "Parce que c'est plus rapide", "Pour coter la force"], "nm_p1302"),
    q("p77", "bilans", "Position du bilan articulaire passif (cours) :", ["Sur table, décubitus dorsal, dossier relevé à 30° (couché)"], ["Debout contre un mur", "Assis sur ballon", "À 4 pattes"], "nm_b1017"),
    q("p78", "bilans", "Le déficit articulaire du parkinsonien porte surtout sur :", ["Le sens de l'ouverture (extensions, ABD, RE)"], ["Le sens de la fermeture (flexions)", "Uniquement les doigts", "Uniquement les chevilles"], "nm_glob"),
    q("p79", "bilans", "Doigts du parkinsonien : on teste surtout (plusieurs réponses) :", ["L'extension des MCP", "La flexion des IPP et IPD"], ["La flexion des MCP", "L'extension des IPD"], "nm_b1017", "Déformation = flexion MCP + extension IPP/IPD."),
    q("p80", "bilans", "Poignet du parkinsonien : on teste surtout :", ["L'extension et l'inclinaison radiale"], ["La flexion et l'inclinaison ulnaire", "La pronation seule", "La circumduction"], "nm_b1017"),
    q("p81", "bilans", "Erreur fréquente au bilan articulaire selon Mme Weenen :", ["Citer un muscle au lieu de dire articulation par articulation"], ["Comparer les deux côtés", "Utiliser un goniomètre", "Préciser la position"], "nm_glob"),
    q("p82", "bilans", "Articulations à ne pas oublier (plusieurs réponses) :", ["Cervicales (col de cerf)", "Orteils", "Doigts"], ["Articulation temporo-mandibulaire en priorité absolue"], "nm_b1003"),
    q("p83", "bilans", "Bilan du tonus chez le parkinsonien (plusieurs réponses) :", ["Rechercher la roue dentée, présente ou non, uni ou bilatérale", "Coter subjectivement légère, modérée, sévère", "Comparer au côté opposé"], ["Coter avec l'Ashworth modifié comme une spasticité"], "nm_l0510"),
    q("p84", "bilans", "« Si le biceps est positif… »", ["… le reste l'est aussi (tester surtout le biceps / coude)"], ["… le patient est spastique", "… il faut faire un testing", "… la maladie est au stade V"], "nm_l09"),
    q("p85", "bilans", "La roue dentée peut être absente :", ["Au début de la maladie"], ["Jamais : elle est toujours présente", "Seulement au stade V", "Seulement sous L-dopa"], "nm_b1003"),
    q("p86", "bilans", "Le testing musculaire chez le parkinsonien :", ["En principe inutile : « 5/5 sauf raison orthopédique », le problème est la commande"], ["Indispensable pour coter l'akinésie", "Le bilan principal", "Remplace le TUG"], "nm_b1017"),
    q("p87", "bilans", "Le bilan musculaire peut quand même servir à :", ["Palper des contractures ou dystonies (trapèzes, sous-occipitaux) et tester l'extensibilité si flessum"], ["Coter la roue dentée", "Évaluer la sensibilité", "Mesurer la vitesse de marche"], "nm_p1303"),
    q("p88", "bilans", "Pour quantifier la préhension fine (plusieurs réponses) :", ["Box and Block test", "Nine Hole Peg test", "Purdue Pegboard"], ["Bilan Bobath de la main"], "nm_p1303"),
    q("p89", "bilans", "Pourquoi chronométrer le Box and Block chez le parkinsonien ?", ["Pour la reproductibilité et comparer selon la médication (ON / OFF)"], ["Pour coter la spasticité", "Pour mesurer la sensibilité", "Pour le diagnostic"], "nm_b1017"),
    q("p90", "bilans", "Cutané-trophique chez le parkinsonien :", ["Seulement si chute récente, ATCD ou patient peu mobile (escarres au stade grabataire)"], ["Toujours en premier", "Jamais, même grabataire", "Uniquement aux mains"], "nm_p2002"),
    q("p91", "bilans", "Bilan respiratoire : éléments pertinents (plusieurs réponses) :", ["Dyspnée à l'effort, fumeur", "Toux efficace, encombrement", "Troubles de déglutition, enroulement des épaules"], ["Clonus achiléen"], "nm_or2210"),
    q("p92", "bilans", "Le bilan morphostatique est jugé par le jury :", ["Très pertinent dans le Parkinson"], ["Inutile", "Interdit", "Réservé à la SEP"], "nm_or2210"),
    q("p93", "bilans", "Déformation à décrire en précisant (plusieurs réponses) :", ["Le côté", "La sévérité chiffrée", "La réductibilité debout et couché"], ["La couleur de la peau uniquement"], "cr3"),
    q("p94", "bilans", "Bilan postural assis : position du kiné :", ["À côté, genou derrière le dos du patient, une main pousse et l'autre sécurise"], ["Devant, à 2 m", "Derrière, sans contact", "Assis sur le patient"], "nm_b1003"),
    q("p95", "bilans", "Direction des poussées la plus déstabilisante chez le parkinsonien :", ["Vers l'arrière"], ["Vers l'avant", "Il n'est jamais déséquilibré", "Vers le haut"], "nm_b1003"),
    q("p96", "bilans", "Les réactions d'équilibration absentes : que dit le prof ?", ["« Pousser plus fort », puis trouver la cause : un bilan d'équilibre est trop général"], ["Arrêter le bilan", "Faire un testing", "Conclure à une atteinte vestibulaire"], "nm_b1003"),
    q("p97", "bilans", "Le bilan Bobath (moteur 0-1-2) chez le parkinsonien :", ["À ne pas faire : il n'évalue pas la lenteur au démarrage"], ["Indispensable", "Le seul bilan moteur valable", "Remplace le tonus"], "nm_b1017"),
    q("p98", "bilans", "Le Stewart-Holmes est cité dans le tonus Parkinson du cours 3. En réalité c'est :", ["Une épreuve cérébelleuse (défaut de freinage, hypotonie)"], ["La manœuvre de Froment", "Un test de rigidité de référence", "Un test vestibulaire"], "nm_b1017"),
    q("p99", "bilans", "Psycho-cognitif : échelles citées (plusieurs réponses) :", ["Hamilton ou GDS (dépression)", "Covi (anxiété)", "MMSE ou MoCA"], ["Glasgow"], "nm_glob"),
    q("p100", "bilans", "Fatigue : la distinguer de (plusieurs réponses) :", ["La somnolence (Epworth)", "L'apathie"], ["La spasticité"], "cr3"),
    q("p101", "marche", "Défauts de marche ABSENTS chez le parkinsonien pur (plusieurs réponses) :", ["Fauchage", "Défaut de verrouillage du genou", "Croisement de la ligne médiane"], ["Diminution de la longueur du pas"], "nm_l09"),
    q("p102", "marche", "Faut-il chercher la symétrie du pas chez le parkinsonien ?", ["Non : pas d'hémiplégie ni de trouble de transfert d'appui"], ["Oui, c'est le défaut principal", "Oui, avec le bilan Bobath", "Seulement en OFF"], "nm_b1003"),
    q("p103", "marche", "Au test des 14 m, la qualité de marche s'apprécie surtout par :", ["Le nombre de pas"], ["Le fauchage", "La fréquence cardiaque", "Le Romberg"], "nm_p2702b"),
    q("p104", "marche", "Pourquoi le patient part-il 2 m avant la ligne au test des 14 m ?", ["Pour exclure le démarrage et la stabilisation, et le déstresser"], ["Pour l'échauffer 5 minutes", "Pour mesurer le freezing", "Par habitude, sans raison"], "nm_glob"),
    q("p105", "marche", "Un temps plus court au 14 m chez un parkinsonien festinant signifie :", ["Pas forcément un progrès : la marche peut être plus dangereuse"], ["Toujours une amélioration", "Une guérison", "Une erreur de chronométrage"], "nm_glob"),
    q("p106", "marche", "Le TUG chez le parkinsonien permet d'objectiver en partie :", ["Le freezing (démarrage retardé, demi-tour) et la festination"], ["La sensibilité", "La roue dentée", "La dysarthrie"], "nm_b1003"),
    q("p107", "marche", "Quand déclencher le chrono du TUG ?", ["Quand le dos décolle du dossier"], ["Quand le patient franchit 3 m", "Au premier pas", "Quand il se tourne"], "nm_p2702b"),
    q("p108", "marche", "Patient qui vit seul (toilettes, cuisine) : test plus pertinent que le 14 m ?", ["Le TUG"], ["Le 6MWT", "Le Fukuda", "Le doigt-nez"], "nm_b1003", "On ne mesure pas la même chose : transfert, 3 m, demi-tour, retour assis."),
    q("p109", "marche", "Chez le parkinsonien, quelle échelle d'équilibre est plus représentative selon les notes du cours 1 ?", ["Le Berg Balance Scale"], ["Le Tinetti", "Le Glasgow", "L'Ashworth"], "nm_l09"),
    q("p110", "marche", "Seuil du Berg chez le parkinsonien (fiches transversales) :", ["52/56"], ["45/56", "36/56", "20/56"], "nm_transv", "45 = AVC ; 52 = Parkinson."),
    q("p111", "marche", "En début de maladie, quelle position est la plus difficile ?", ["Pieds joints (plutôt que base élargie)"], ["Base élargie", "Assis sans dossier", "Couché"], "nm_glob", "Au stade avancé, c'est l'inverse."),
    q("p112", "marche", "Où évaluer la marche « réelle » ?", ["Dehors, en conditions réelles (le cabinet est trop sécurisé)"], ["Uniquement entre les barres", "Uniquement sur tapis roulant", "Assis"], "nm_p2702"),
    q("p113", "obj", "Objectif principal dans le cas du 22/10/2026 :", ["Prévenir les chutes"], ["Renforcer les quadriceps", "Supprimer les bâtons de marche", "Améliorer la sensibilité"], "nm_or2210"),
    q("p114", "obj", "« Améliorer l'équilibre » est trop vague. Formule plutôt :", ["Stimuler les réactions posturales, de redressement et parachutes"], ["Améliorer la force", "Améliorer la sensibilité", "Diminuer la spasticité"], "nm_or2210"),
    q("p115", "obj", "« Améliorer les relevés du sol » : critique du jury :", ["Trop vague : préciser quelle partie du relevé est défaillante"], ["C'est parfait", "Interdit chez le parkinsonien", "Objectif de long terme uniquement"], "nm_p2002"),
    q("p116", "obj", "En phase OFF, objectifs prioritaires :", ["Prévenir les troubles orthopédiques et diminuer les douleurs"], ["Parcours de marche complexe", "Double tâche rapide", "Course"], "nm_m1"),
    q("p117", "obj", "En phase ON, objectifs (plusieurs réponses) :", ["Lutter contre l'akinésie", "Améliorer la marche et l'équilibre", "Lutter contre la rétropulsion"], ["Ne rien faire, attendre le OFF"], "nm_m1"),
    q("p118", "obj", "Muscles à étirer en priorité (plusieurs réponses) :", ["Ilio-psoas", "Triceps sural", "Ischio-jambiers"], ["Grands fessiers"], "nm_compl", "À renforcer : grands fessiers, abducteurs, érecteurs du rachis."),
    q("p119", "obj", "Muscles à renforcer (plusieurs réponses) :", ["Grands fessiers", "Érecteurs du rachis"], ["Ilio-psoas", "Grands pectoraux"], "nm_compl"),
    q("p120", "obj", "Objectifs ajoutés par les profs le 13/03 (plusieurs réponses) :", ["Réentraînement à l'effort", "Sensibiliser aux troubles associés (vésico-sphinctériens)"], ["Renforcer les triceps pour les transferts"], "nm_p1303"),
    q("p121", "obj", "Peut-on conseiller des auto-étirements en prévention, avant toute hypo-extensibilité ?", ["Oui"], ["Non, jamais", "Seulement au stade V", "Seulement sous surveillance médicale à l'hôpital"], "nm_p2002"),
    q("p122", "ttt", "Pourquoi donner un rythme ?", ["Pour pallier l'akinésie (initiation)"], ["Pour diminuer la spasticité", "Pour tester la sensibilité", "Pour fatiguer le patient"], "nm_p2702b"),
    q("p123", "ttt", "Rythme verbal conseillé par la prof (« 1804 ») :", ["« 1 ET 2 » (le « et » compte)"], ["« Lentement… lentement »", "Silence total", "« Stop »"], "nm_l1804"),
    q("p124", "ttt", "À l'approche d'une porte ou d'un demi-tour, la voix du kiné :", ["Monte fortement (jusqu'à presque crier)"], ["Se tait", "Baisse pour le calmer", "Donne beaucoup de consignes détaillées"], "nm_l2311p"),
    q("p125", "ttt", "Contre le freezing, à propos des départs :", ["Donner le départ une seule fois puis faire en sorte qu'il ne s'arrête plus"], ["Multiplier les départs-arrêts", "Laisser le patient attendre que ça passe", "Le tirer par le bras"], "nm_l2311p"),
    q("p126", "ttt", "Astuces anti-freezing vues en cours (plusieurs réponses) :", ["Pas en arrière pour se relancer", "Enjamber un objet", "Décompte, bruit sec du bâton"], ["Se tenir immobile les yeux fermés"], "nm_l2311m"),
    q("p127", "ttt", "Avec quel pied repartir après un freezing ?", ["Celui du côté le moins atteint"], ["Celui du côté le plus atteint", "Toujours le droit", "Toujours le gauche"], "nm_l2311m"),
    q("p128", "ttt", "Rythme du kiné ou du patient ?", ["On donne un rythme de départ puis on s'adapte au rythme du patient"], ["On impose toujours un rythme rapide", "On ne donne jamais de rythme", "On copie le rythme d'un sujet sain"], "nm_l2311m"),
    q("p129", "ttt", "Les empreintes au sol chez le parkinsonien :", ["Utiles pour lancer le patient en début de parcours, néfastes si partout (bridage, freezing)"], ["Indispensables tout le long", "Interdites dans tous les cas", "Servent à mesurer la spasticité"], "nm_l2311m"),
    q("p130", "ttt", "Pour obtenir de grands pas, on travaille surtout :", ["Le rythme (et l'amplitude), pas le pas postérieur comme en ortho"], ["Le renforcement des quadriceps", "Le pas postérieur analytique", "La sensibilité plantaire"], "nm_l2311p"),
    q("p131", "ttt", "Pourquoi travailler dans de grands espaces ?", ["Dans un espace réduit, il fait de petits pas et de petits mouvements"], ["Pour le fatiguer", "Pour le faire tomber", "Par obligation légale"], "nm_p1303"),
    q("p132", "ttt", "Position du kiné pour les exercices d'amplitude :", ["En face du patient, à sa hauteur, en faisant l'exercice avec lui"], ["Derrière lui, sans rien montrer", "Assis loin", "Au téléphone"], "nm_l0510"),
    q("p133", "ttt", "Réactions d'équilibration : principe de la prof :", ["Rechercher l'échec du patient pour évaluer et stimuler ses réactions"], ["Ne jamais le déséquilibrer", "Le tenir fermement en permanence", "Travailler uniquement assis"], "nm_l1804"),
    q("p134", "ttt", "Réactions automatiques à ne surtout pas oublier :", ["Celles des bras"], ["Celles des oreilles", "Le réflexe rotulien", "Le réflexe cutané plantaire"], "nm_l0911"),
    q("p135", "ttt", "L'indiçage (cueing) utilise (plusieurs réponses) :", ["Des stimuli auditifs (rythme, métronome)", "Des stimuli visuels (lignes au sol)", "Des stratégies cognitives (décomposer le mouvement)"], ["Des électrodes intramusculaires"], "nm_compl"),
    q("p136", "ttt", "LSVT BIG repose sur :", ["Des mouvements de très grande amplitude répétés avec un effort maximal"], ["Des mouvements minuscules et lents", "Le renforcement isocinétique", "L'immobilisation"], "nm_big"),
    q("p137", "ttt", "Format standard du LSVT BIG (complément hors cours) :", ["16 séances d'1 h en 4 semaines"], ["1 séance par mois pendant 1 an", "3 séances au total", "Une séance unique de 4 h"], "nm_big"),
    q("p138", "ttt", "Le LSVT BIG dérive de :", ["LSVT LOUD (logopédie : parler fort)"], ["La méthode Kabat", "Le concept Perfetti", "La méthode Frenkel"], "nm_big"),
    q("p139", "ttt", "Approches citées pour le freezing ou la marche (plusieurs réponses) :", ["Tango", "Tapis roulant", "Musicothérapie"], ["Immobilisation plâtrée"], "nm_compl"),
    q("p140", "ttt", "« Un thème par séance » et « parler fort » viennent :", ["De l'article sur la prise en charge du parkinsonien (condensé)"], ["Du cours sur la SEP", "Du cours vestibulaire", "D'aucune source"], "nm_compl"),
    q("p141", "exos", "Ballon contre le mur, se redresser en montant la balle : objectif ?", ["Prévenir la camptocormie, ouvrir la cage thoracique"], ["Renforcer les quadriceps", "Travailler la sensibilité", "Inhiber la spasticité"], "nm_l2311p"),
    q("p142", "exos", "Si le patient est loin du ballon contre le mur :", ["Il lève seulement les bras sans redresser le buste"], ["L'exercice est plus efficace", "Il travaille mieux le rachis", "Il ne peut plus tomber"], "nm_l2311p"),
    q("p143", "exos", "Se rapprocher du mur dans cet exercice rend la tâche :", ["Plus difficile, avec risque de rétropulsion"], ["Plus facile", "Sans changement", "Impossible"], "nm_ex0511"),
    q("p144", "exos", "Assis bord de table, ballon lombaire : quand s'appuyer sur la balle pour l'extension ?", ["À l'expiration"], ["À l'inspiration", "En apnée longue", "Jamais"], "nm_ex0511"),
    q("p145", "exos", "Les exercices de réactions posturales du 05/11 se font :", ["Avec un miroir devant"], ["Yeux bandés", "Sans le kiné", "Dans l'eau"], "nm_ex0511"),
    q("p146", "exos", "Lutte contre la rétropulsion : exercice corrigé :", ["Assis, bâton tenu à deux, se pencher en avant contre une petite résistance du kiné"], ["Dos au mur, pousser contre un ballon", "Marche arrière rapide sans aide", "Pont fessier"], "nm_p1303"),
    q("p147", "exos", "Relevé du sol : passage par le ventre ?", ["Non : aucun intérêt, inconfortable, surtout si cyphose"], ["Oui, toujours", "Oui, au stade V", "Oui, c'est la seule méthode"], "nm_b1128"),
    q("p148", "exos", "Ordre du relevé du sol enseigné (plusieurs réponses) :", ["Décubitus latéral puis 4 pattes", "Vers un support stable puis chevalier servant"], ["Saut depuis le dos", "Passage par le décubitus ventral obligatoire"], "nm_b1128"),
    q("p149", "exos", "Côté du premier retournement au relevé du sol :", ["Le côté le plus facile (le plus sain)"], ["Le côté le plus atteint", "Peu importe, toujours à droite", "Celui de la main dominante"], "nm_b1128"),
    q("p150", "exos", "Exercice en ON vs OFF (28/11/2024) :", ["ON : lever un bras et une jambe + lancer de balle ; OFF : lever seulement une jambe ou un bras"], ["ON : rien ; OFF : parcours complexe", "Identiques", "OFF : course"], "nm_b1128"),
    q("p151", "exos", "« 1, 2, 3, soleil » travaille :", ["L'initiation, le démarrage et l'arrêt"], ["La sensibilité", "La force", "La spasticité"], "nm_b1128"),
    q("p152", "exos", "Transfert assis-debout du stade 3 : la phase clé :", ["L'antéprojection du tronc (avancer le bassin, aller toucher la main du kiné)"], ["Le saut", "L'extension cervicale", "La rotation de hanche"], "nm_l0510"),
    q("p153", "exos", "Transfert au fauteuil (78 ans) : erreur de consigne citée :", ["« Pivotez d'un quart de tour » : il risque de glisser des pieds"], ["« 1, 2, 3, GO »", "« Penchez-vous en avant »", "« Pieds au sol, base large »"], "nm_l1804"),
    q("p154", "exos", "Couché-assis décomposé : pousser sur :", ["Les deux bras"], ["Un seul bras", "La tête", "Les pieds uniquement"], "nm_l1804"),
    q("p155", "exos", "Cibles de couleur au sol pour un parkinsonien : but ?", ["Élargir la base de sustentation avec un tempo"], ["Réduire encore la base", "Tester la vision", "Travailler la dysmétrie cérébelleuse"], "nm_l1611"),
    q("p156", "exos", "Pourquoi travailler l'ouverture avant les déplacements ?", ["Sinon il se déplace recroquevillé, ce qui est peu utile"], ["Pour le fatiguer", "Parce que la marche est interdite", "Pour tester la sensibilité"], "nm_l1611"),
    q("p157", "plan", "Le 13/03/2025, renforcer triceps et abdos pour les transferts : avis du jury ?", ["Pas pertinent : le problème est l'akinésie, la rigidité, la rétropulsion, l'initiation"], ["Parfait", "À faire en priorité", "À faire en OFF seulement"], "nm_p1303"),
    q("p158", "plan", "Exercice « dos au mur, ballon dans le dos, auto-agrandissement » : problème ?", ["Le ballon augmente la rétropulsion ; le faire assis face à un miroir"], ["Il est trop facile", "Il fatigue trop les mains", "Aucun problème"], "nm_p1303"),
    q("p159", "plan", "Parcours de marche du 13/03 jugé trop compliqué. Conseils (plusieurs réponses) :", ["Chronologie de difficulté (espacer et abaisser les obstacles au début)", "Bien montrer le parcours", "Grands espaces"], ["Ajouter encore plus de plans instables dès la 1re séance"], "nm_p1303"),
    q("p160", "plan", "Structure de séance attendue :", ["Échauffement (mobilisations actives + passives) → exercice ciblé → mise en situation → étirements"], ["Uniquement des étirements", "Commencer par le parcours le plus difficile", "Aucune structure nécessaire"], "nm_p1303"),
    q("p161", "plan", "Pourquoi compléter les mobilisations actives par du passif ?", ["Pour sentir les premiers degrés perdus et prévenir"], ["Pour coter la force", "Pour tester la sensibilité", "Pour l'endormir"], "nm_p1303"),
    q("p162", "jury", "Durée de l'oral de MSP neuro :", ["45 min"], ["15 min", "2 h", "10 min"], "nm_or2210"),
    q("p163", "jury", "Condition de validité de l'examen :", ["Arriver au terme de la pratique du traitement"], ["Finir l'anamnèse", "Citer 20 bilans", "Ne poser aucune question"], "nm_or2210"),
    q("p164", "jury", "Les 3 situations possibles (CR 2024-25) :", ["Parkinson, syndrome cérébelleux, SEP"], ["AVC, BPCO, entorse", "GB, Parkinson, TC", "SEP, IMC enfant, SLA"], "nm_g2404"),
    q("p165", "jury", "Quand on corrige mal un exercice exécuté de travers :", ["Il est crucial de corriger le patient"], ["On laisse faire", "On passe à l'exercice suivant", "On arrête la séance"], "nm_p2002"),
    q("p166", "jury", "Danger d'un gros hématome chez la personne âgée :", ["Insuffisance rénale par dégradation des protéines"], ["Spasticité", "Paralysie faciale", "Aucun"], "nm_p2002"),
    q("p167", "jury", "Hypotension orthostatique pendant un transfert :", ["Asseoir ou allonger le patient, surveiller, adapter la séance"], ["Le faire marcher plus vite", "L'ignorer", "Lui donner un verre d'eau gazeuse et continuer debout"], "nm_pkmsp")
  );

  // ---------------- Cas Parkinson ----------------
  pk.cas.push(
    { id: "nm_cp1", origine: "cours", src: ["nm_or2210", "nm_ex0511"], patient: "nm_pp1", titre: "Parkinson depuis 10 ans, chutes au demi-tour (patiente de 67 ans, oral du 22/10/2026)",
      fiche: "Patiente de 67 ans, Parkinson diagnostiqué il y a 10 ans, traitement oral 4 fois par jour toutes les 3 h. Pharmacienne partiellement retraitée, marche avec bâtons 10 à 17 km presque tous les week-ends. Chutes 2 à 3 fois par an. Déroule ton examen.",
      etapes: [
        { type: "anamnese", titre: "Anamnèse", consigne: "Choisis les questions à poser, dans l'ordre.", items: [
          A("Avez-vous déjà pris vos médicaments aujourd'hui ? À quelle heure ?", 1, "Oui, traitement 4 fois par jour toutes les 3 h ; il a été modifié récemment."),
          A("Comment surviennent vos chutes ?", 1, "Quand je me retourne pour attraper quelque chose. Je tombais déjà avant le diagnostic (c'est ce qui m'a alertée) ; plus souvent depuis 3-4 ans, mais je marche aussi plus en terrain instable."),
          A("Comment vous relevez-vous ?", 1, "Avec une légère aide humaine ; pas de séquelles."),
          A("Quand voyez-vous votre neurologue ?", 2, "Une fois par an, il y a 6 mois ; je me demande si je dois le revoir (à discuter en fin de bilan)."),
          A("Où dormez-vous ? Comment est la maison ?", 1, "À l'étage, maison avec jardin, deux salles de bain (haut et bas)."),
          A("Comment dormez-vous ?", 1, "Je me lève plusieurs fois pour aller aux toilettes, pas de sieste, besoin de dormir très tôt (19-20 h)."),
          A("Hydratation, alimentation, transit ?", 2, "Presque 2 L par jour, je mange des fibres mais je suis constipée ; je porte une protection pour marcher (fuites urinaires)."),
          A("Quel côté est le plus touché ?", 1, "Plutôt à droite."),
          A("Quel est votre objectif ?", 1, "Continuer à marcher le plus possible et le plus longtemps possible."),
          A("Entourage ?", 2, "Époux en bonne santé, un enfant, un petit-enfant ; je ne conduis plus ; autonome aux AVJ."),
          A("Quelle est votre couleur préférée ?", 3, "Question inutile.")] },
        { type: "bilans", titre: "Bilans", consigne: "Choisis les bilans à réaliser, dans l'ordre.", ordre: ["Constat d'attitude", "Psycho-cognitif", "Douleur", "Morphostatique", "Fatigue", "Articulaire passif + tonus", "Fonctionnel : transferts, relevé du sol, réactions posturales", "Marche (ON / OFF)"], items: [
          B("Constat d'attitude", "Faciès figé ; marche avec bâtons ; akinésie et rigidité modérées en ON, plus à droite.", true),
          B("Psycho-cognitif", "Pas de trouble ; très résiliente, ne se plaint jamais.", true, ["mmse"]),
          B("Douleur", "Articulaires (cervicales, lombaires) et musculaires (crampes, contractures) 2 à 6/10 selon l'effort ; pas la nuit ; soulagée dans le canapé ; mal en écrivant.", true),
          B("Morphostatique", "Très pertinent : on s'attend à flexion, enroulement, flessums ; orteils en griffe.", true),
          B("Fatigue", "Modérée, 5/10.", true),
          B("Articulaire passif + tonus", "Limitations de 5 à 10° et hypo-extensibilité bilatérales et symétriques : cervicales, épaules (rotations), hanches (extension), genoux, chevilles, orteils (extension). Akinésie et rigidité modérées en ON, sévères en OFF (+ tremblement des MS).", true, ["nm_froment"]),
          B("Fonctionnel : transferts, relevé du sol, réactions posturales", "Transferts seule, presque sécurisés mais lents ; relevé du sol avec aide ; perte des réactions posturales, de redressement et d'équilibration.", true, ["nm_pull", "berg"]),
          B("Marche (ON / OFF)", "Distance limitée avec bâtons ; sans bâton seulement de courtes distances à l'intérieur ; rétropulsion et freezing en ON, majorés en OFF ; rythme bien précis.", true, ["tug", "nm_14m"]),
          B("Cutané-trophique", "Pas nécessaire : dernière chute il y a plusieurs mois, rien de concret.", false),
          B("Testing musculaire", "Pas indispensable (« ce n'est pas grave ») ; l'endurance peut servir de repère dans le temps.", false, ["tu"]),
          B("Sensibilité", "Pas de trouble sensitif attendu dans le Parkinson.", false, ["picTouche"])] },
        { type: "choix", titre: "Objectifs", consigne: "Coche les objectifs retenus en cours.", src: "nm_or2210", items: [
          C("Prévenir les chutes (objectif principal)", true), C("Sécuriser les demi-tours", true), C("Améliorer les réactions parachutes et de redressement (tout ce qui est automatique), lutter contre la rétropulsion", true),
          C("Diminuer le freezing ; améliorer les défauts de marche", true), C("Entretenir les amplitudes, lutter contre les déformations, améliorer la posture (redressement)", true),
          C("Apprendre les relevés du sol", true), C("Entretenir la forme physique, la distance de marche, l'écriture, la qualité de vie", true), C("Diminuer les douleurs ; entretenir les capacités respiratoires ; améliorer l'équilibre vésico-sphinctérien", true),
          C("Supprimer ses bâtons de marche", false, "Le sevrage d'une aide technique n'est pas un objectif thérapeutique ; elle marche en sécurité avec."),
          C("Renforcer la force maximale des quadriceps", false, "Pas de déficit de force : le problème est l'akinésie et les réactions posturales.")] },
        { type: "choix", titre: "Traitement (séance du 05/11/2026)", consigne: "Coche les exercices proposés en cours.", src: "nm_ex0511", items: [
          C("Posture : poulie, bâton en ABD maximale, ballon derrière le dos pour l'extension thoracique, à l'expiration", true),
          C("Décubitus latéral, hanches et genoux à 90°, ouverture du bras supralatéral (rotation du tronc)", true),
          C("Réactions posturales sur ballon devant un miroir : élévations, rebonds, jambes rapprochées, lever une jambe", true),
          C("Debout : attraper une balle à droite avec la main gauche, pieds joints, puis un pied devant l'autre, puis pied arrière sur mousse", true),
          C("Relevé du sol préparé : squat balle entre les scapulas, fente vers le sol, pont, sphinx, 4 pattes, bird dog, chevalier servant", true),
          C("Marche : step et descente latérale, grands pas entre cônes, obstacles, cerceaux déplacés au bâton", true),
          C("Double tâche : chiffre pair → bras droit, impair → bras gauche, contient un 3 → les deux", true),
          C("Testing analytique et renforcement isolé des ischio-jambiers comme exercice principal", false, "Hors sujet par rapport aux objectifs.")] },
        { type: "lecture", titre: "Correction des profs", html: "<p>« Équilibre » est vague : le problème est qu'elle n'a pas les réactions nécessaires pour se rééquilibrer. Le morphostatique est très pertinent. Pas de bilan musculaire : pas grave. Le cutané-trophique n'est pas utile si la chute date de 6 mois. On peut lister les objectifs puis les classer par priorité. Avant le parcours de marche, ajoute un travail respiratoire en fin d'amplitude pour gagner le maximum.</p>" }] },

    { id: "nm_cp2", origine: "cours", src: ["nm_p1302", "nm_p2002"], patient: "nm_pp2", titre: "Parkinson stade II, bricoleur ralenti (homme de 72 ans, examen simulé du 13/02/2025)",
      fiche: "Homme de 72 ans, droitier, 1,72 m, 93 kg. Tremblements depuis 2021, rasagiline puis Modopar depuis 2023. Gêné par la lenteur et le tremblement quand il bricole.",
      etapes: [
        { type: "anamnese", titre: "Anamnèse", consigne: "Choisis les questions à poser, dans l'ordre.", items: [
          A("Comment la maladie a-t-elle commencé ?", 1, "Tremblements dans les membres en 2021 ; diagnostic par un neurologue après un scanner ; rasagiline, début de la kiné."),
          A("Quels médicaments, à quelles heures ?", 1, "Rasagiline 1 fois par jour depuis 3 ans ; Modopar 4 fois par jour (8 h, 11 h, 16 h, 20 h) depuis 1 an."),
          A("Votre poids a-t-il changé ?", 2, "Stable (BMI 31,4 : obésité légère, à mettre dans les objectifs)."),
          A("Comment dormez-vous ?", 1, "Réveils toutes les 2 h par les jambes sans repos ; siestes arrêtées depuis 4 jours, la 1re période de nuit dure 4 h au lieu de 2."),
          A("Qui vit avec vous ? Aide ?", 1, "Ma femme, qui m'aide parfois à m'habiller pour aller plus vite ; pas d'aide à domicile ; j'aimerais un ergo et un logopède."),
          A("Votre maison ?", 1, "Maison avec escaliers et petit jardin (je m'en occupe, plus lentement)."),
          A("Vous arrive-t-il de vous étrangler en mangeant ?", 1, "Non, pas de trouble de déglutition."),
          A("Que connaissez-vous de votre maladie ?", 2, "Je connais son évolution (des amis en sont atteints) ; j'ai du mal à l'accepter."),
          A("Avez-vous des petits-enfants ? Quel âge ?", 2, "Question utile pour savoir s'il joue avec eux (entourage)."),
          A("Êtes-vous droitier ?", 3, "« Carton rouge » si on ne sait pas la justifier : seulement utile pour l'écriture."),
          A("Vos objectifs ?", 1, "Entretenir mon autonomie et améliorer la finesse de mes gestes.")] },
        { type: "bilans", titre: "Bilans", consigne: "Choisis les bilans pertinents, dans l'ordre.", ordre: ["Constat d'attitude", "Psycho-cognitif", "Fatigue", "Douleur", "Articulaire passif", "Fonctionnel et équilibre", "Préhension fine chiffrée", "Marche : 14 m et TUG"], items: [
          B("Constat d'attitude", "Arrive sans aide ; visage figé, traits fatigués ; léger tremblement de l'extrémité du MS droit ; pas de col de cygne, pas d'enroulement, pas de cyphose ni de flessum.", true),
          B("Psycho-cognitif", "Repères corrects, propos cohérents ; Hamilton 5 → pas de dépression ; pas de MMSE.", true, ["hamilton"]),
          B("Fatigue", "6/10 ; aggravée la nuit par les jambes sans repos ; forte l'après-midi ; impact sur le tremblement et l'humeur.", true),
          B("Douleur", "Aucune (mais on pourrait en attendre : cyphose, genou, intestinale).", true),
          B("Articulaire passif", "Doigt-sol 15 cm (ischio-jambiers hypo-extensibles) ; MS et MI physiologiques en passif.", true),
          B("Fonctionnel et équilibre", "Hoehn et Yahr II ; assis 4/4 ; debout pieds joints yeux fermés avec poussées, unipodal > 5 s sur chaque pied ; transferts et relevé avec appui sur chaise en sécurité ; escaliers fluides sans rampe ; résiste aux poussées.", true, ["nm_hy", "postural"]),
          B("Préhension fine chiffrée", "Préhension fine compliquée à droite (tremblement) ; micrographie. À chiffrer : Box and Block ou Nine Hole Peg.", true, ["bbt", "nhpt"]),
          B("Marche : 14 m et TUG", "14 m : 12 s 52, 18 pas, pas de freezing, perte du ballant ; TUG 9 s 50 → pas de risque de chute.", true, ["nm_14m", "tug"]),
          B("Bilan Bobath de la main", "À éviter : évaluation grossière, non adaptée à la préhension fine.", false),
          B("Sensibilité", "Pas de trouble sensitif dans le Parkinson (sauf ATCD).", false, ["picTouche"]),
          B("Testing global", "5/5 partout ici : inutile chez ce patient (« pas chez tous les parkinsoniens »).", false, ["tu"])] },
        { type: "choix", titre: "Objectifs", consigne: "Coche les objectifs pertinents.", src: "nm_p1302", items: [
          C("Réduire la fatigue (sommeil, organisation des séances)", true), C("Améliorer la préhension fine à droite (bricolage)", true), C("Entretenir les transferts, les amplitudes, la montée des escaliers", true),
          C("Prévenir les déformations posturales, améliorer l'extensibilité des ischio-jambiers", true), C("Automatiser le ballant des bras ; stimuler les réactions parachutes", true),
          C("Éduquer au freezing ; conseiller diététicien, logopède, ergothérapeute", true),
          C("Récupérer la sensibilité de la main droite", false, "Pas de trouble sensitif."), C("Diminuer la spasticité du biceps", false, "Pas de spasticité dans le Parkinson.")] },
        { type: "choix", titre: "Traitement", consigne: "Coche les exercices proposés en correction.", src: "nm_p1302", items: [
          C("Mobiliser surtout les articulations avec flessum et le rachis thoracique", true), C("Lancer de ballon bras vers le haut avec contrôle respiratoire", true),
          C("À domicile : balle dans les mains, monter à l'inspiration, descendre à l'expiration ; étirement du triceps sural debout", true),
          C("Mikados, cône percé, dames chinoises, panneau de bricolage (préhension fine)", true), C("Chevalier servant pour se relever ; unipodal avec poussées ; transferts sur coussin", true),
          C("Décubitus latéral, rotation pour ouvrir le thorax, avec tempo et élastique (20/02)", true),
          C("Inhibition de la spasticité selon Bobath", false, "Pas de spasticité.")] },
        { type: "lecture", titre: "Débriefing du 20/02/2025", html: "<ul><li>Soigner la prise de main au bilan articulaire ; en neuro pas d'articulaire actif (bradykinésie).</li><li>Akinésie : pas de bilan propre, la décrire quand on l'observe.</li><li>Pas de bilan sensitif sans raison ; cutané-trophique seulement si risque (patient peu mobile, ATCD).</li><li>Respiratoire : ampliation thoracique ou dyspnée.</li><li>Préhension fine : Box and Block, pas Bobath, et se demander POURQUOI elle est perturbée.</li><li>Équilibre : base de sustentation, centre de gravité, réactions d'équilibration comparées à droite et à gauche.</li><li>Objectifs précis, chacun lié à un bilan.</li></ul>" + W("Le CR cote « stade II » avec « prédominance unilatérale » et calcule une vitesse de 4,03 km/h, qui correspond à 14 m en 12,52 s alors que le protocole chronomètre 10 m (voir Remarques).") }] },

    { id: "nm_cp3", origine: "cours", src: ["nm_p2702", "nm_p2702b"], patient: "nm_pp3", titre: "Parkinson, col de cerf douloureux, vit avec sa fille (73 ans, pratique simulée du 27/02/2025)",
      fiche: "73 ans, Parkinson diagnostiqué en 2021, kiné 2 fois par semaine au cabinet. Ancien prothésiste dentaire, divorcé, vit avec sa fille dans une maison à étage. ATCD : PTG (2018), HTA traitée. Médication : bêta-bloquant, Prodopa.",
      etapes: [
        { type: "anamnese", titre: "Anamnèse", consigne: "Choisis les questions à poser, dans l'ordre.", items: [
          A("Pourquoi consultez-vous ?", 1, "C'est ma fille qui a remarqué des tremblements."),
          A("Avez-vous d'autres difficultés, par exemple pour passer un obstacle ?", 1, "Oui (donner des exemples aide le patient)."),
          A("À quelles heures prenez-vous la L-dopa ? Effet ?", 1, "7 h, 11 h, 16 h, 20 h depuis le début ; pas vraiment d'amélioration après la prise."),
          A("Êtes-vous déjà tombé(e) ?", 1, "Non."),
          A("Distance de marche ?", 1, "1 km avec une pause, à cause du souffle."),
          A("Comment vivez-vous avec la maladie ? Motivation ?", 1, "Mal ; c'est ma fille qui m'oblige à venir."),
          A("Depuis quand vivez-vous avec votre fille ? Vous aide-t-elle ?", 2, "Pour savoir si c'est lié à la maladie et quelle aide elle apporte."),
          A("Combien dormez-vous ? Vous levez-vous la nuit ?", 1, "7 h, pas fatigué(e) ; on s'attendrait à des insomnies."),
          A("Poids, hydratation, alimentation ?", 2, "BMI 20,9 ; +2 kg récemment ; 1 à 1,5 L d'eau ; 3 repas sains ; pas de tabac ni drogue."),
          A("Depuis quand faites-vous de la kiné ? Pourquoi avoir changé ?", 2, "À investiguer."),
          A("Comment venez-vous au cabinet ?", 2, "Seul(e), en voiture.")] },
        { type: "bilans", titre: "Bilans", consigne: "Choisis les bilans, dans l'ordre.", ordre: ["Constat d'attitude", "Douleur", "Respiratoire", "Articulaire passif", "Tonus", "Extensibilité (flessums)", "Fonctionnel : transferts, relevé du sol, TUG", "Troubles associés"], items: [
          B("Constat d'attitude", "Pas d'aide ; flexion du tronc et des hanches debout ; petits pas lents sans ballant ; pas de latence pour se lever.", true),
          B("Douleur", "Cou 4/10, permanente, type crampe, soulagée par la chaleur, sans médicament : col de cerf.", true),
          B("Respiratoire", "Essoufflement à 1 km ; toux efficace ? encombrement ? lien avec la déglutition.", true),
          B("Articulaire passif", "Flessums de hanche et de genou réductibles ; doigts en col de cygne non réductibles ; ne pas oublier les cervicales.", true),
          B("Tonus", "Pas de roue dentée chez ce patient.", true, ["nm_froment"]),
          B("Extensibilité (flessums)", "Ischio-jambiers hypo-extensibles des deux côtés ; palper trapèzes et sous-occipitaux (col de cerf).", true),
          B("Fonctionnel : transferts, relevé du sol, TUG", "Transferts OK ; relevé du sol ; TUG 15 s (se lève du premier coup, sécuriser, corréler à la prise de médicament) ; Tinetti vu la marche vacillante.", true, ["tug"]),
          B("Troubles associés", "Dysarthrie (due à l'akinésie).", true),
          B("Échelle de Hamilton", "« Ne jamais le faire en kinésithérapie : travail du psychologue » (avis du 27/02, contesté ailleurs).", false, ["hamilton"]),
          B("Testing", "Pas de raison d'atteinte motrice.", false, ["tu"])] },
        { type: "choix", titre: "Objectifs", consigne: "Coche les objectifs justes.", src: "nm_p2702", items: [
          C("Accompagner l'acceptation de la maladie (orientation psychologique)", true), C("Prévenir l'aggravation du col de cerf et sa douleur", true),
          C("Lutter contre les flessums, le col de cygne, le col de cerf", true), C("Maintenir les transferts", true),
          C("Évaluer la marche en conditions réelles (dehors)", true), C("Améliorer cadence et longueur du pas, l'équilibre ; diminuer le risque de chute", true),
          C("Réentraînement à l'effort (essoufflement à 1 km)", true), C("Corriger la PTG par une nouvelle chirurgie", false, "Hors champ kiné.")] },
        { type: "choix", titre: "Plan de traitement", consigne: "Coche ce qui correspond au plan corrigé.", src: "nm_p2702", items: [
          C("Échauffement, transfert, posture", true),
          C("Parcours entre les barres : steps → longueur de pas sur deux empreintes → barre à enjamber → Airex → barre → demi-tour dans un cerceau", true),
          C("Planche de Freeman avec montée de ballon", true),
          C("Test des 10 / 14 m en corrigeant les défauts pendant le test", false, "On demande d'aller le plus vite possible : on ne s'occupe pas des défauts dans ce test.")] },
        { type: "lecture", titre: "Corrections des profs", html: "<p>Mettre un rythme (akinésie : toujours creuser, le patient peut dire non). Penser au bilan respiratoire. Savoir justifier chaque question et dire à quoi on s'attend (insomnie, levers nocturnes, crampes, dystonie, inconfort respiratoire). Demander s'il s'étrangle en mangeant. Ne pas dire « encore capable ». Le 10 m : qualité jugée au nombre de pas.</p>" + W("Les deux CR du 27/02 décrivent le même cas avec des écarts : « divorcé » (homme) vs « la patiente », 1 L vs 1,5 L d'eau. Les faits cliniques sont identiques.") }] },

    { id: "nm_cp4", origine: "cours", src: ["nm_b1128"], patient: "nm_pp4", titre: "Parkinson du sportif, chutes en phase OFF (homme de 56 ans, 28/11/2024)",
      fiche: "Homme de 56 ans, BMI normal, sportif, mi-temps de bureau le matin. En ON ça va, en OFF il chute. Marche sans aide. Bilan fait en OFF.",
      etapes: [
        { type: "bilans", titre: "Bilans (en OFF)", consigne: "Choisis les bilans utiles, dans l'ordre.", ordre: ["Morphostatique ON / OFF", "Transferts et relevé du sol", "Équilibre bipodal avec poussées", "Unipodal statique et dynamique", "Marche"], items: [
          B("Morphostatique ON / OFF", "ON : légère flexion cervicale, flessum genoux et hanches ; OFF : idem, majoré.", true),
          B("Transferts et relevé du sol", "Transferts OK et sûrs ; relevé du sol difficile.", true),
          B("Équilibre bipodal avec poussées", "Déséquilibre aux poussées, double tâche, yeux fermés, plan instable ; peu de réactions posturales à GAUCHE (début unilatéral gauche).", true, ["postural"]),
          B("Unipodal statique et dynamique", "Statique OK ; dynamique instable.", true),
          B("Marche", "Difficulté au démarrage et aux demi-tours, freezing léger, passage d'obstacle difficile.", true, ["tug"]),
          B("Sensibilité au pique-touche", "Inutile.", false, ["picTouche"])] },
        { type: "choix", titre: "Traitement selon la phase", consigne: "Coche les propositions justes.", src: "nm_b1128", items: [
          C("ON : posture contre le mur en ouverture (« rentrer la tête ») + respiration", true),
          C("ON : auto-agrandissement sur la pointe des pieds avec ballon lesté", true),
          C("ON : gainage, pont, 4 pattes avec poussées, lever un bras et une jambe + lancer de balle", true),
          C("OFF : seulement lever une jambe ou un bras, sans ballon", true),
          C("Relevé du sol : couché latéral → 4 pattes → chaise, en commençant par le côté le plus sain, tempo 1-2-3-4", true),
          C("« 1, 2, 3, soleil » pour l'initiation et l'arrêt", true),
          C("Relevé du sol par le ventre, comme chez tout le monde", false, "Jamais par le ventre chez le parkinsonien."),
          C("Mêmes exercices complexes en OFF qu'en ON", false, "En OFF on simplifie et on cible orthopédie et douleur.")] },
        { type: "lecture", titre: "À retenir", html: "<p>Causes principales du risque de chute : akinésie, freezing, absence de réactions d'équilibration et posturales. Mettre du rythme (« 1, 2, 3 on lève le bras » + tapoter le membre) à TOUS les exercices. Le parkinsonien n'est pas forcément âgé : ici un jeune sportif peut faire la transition latérale du relevé.</p>" }] },

    { id: "nm_cp5", origine: "cours", src: ["nm_l2311p", "nm_l2311m"], patient: "nm_pp5", titre: "Améliorer la marche et le freezing (homme de 57 ans, notes de Lise)",
      fiche: "Homme de 57 ans, malade depuis 6-7 ans, mi-temps de bureau le matin, conduit mais n'a plus le droit de prendre des passagers. Autonome mais très lent ; symptômes principaux : freezing et lenteur. Objectif : améliorer la marche.",
      etapes: [
        { type: "choix", titre: "Principes", consigne: "Coche les principes justes.", src: "nm_l2311p", items: [
          C("Donner le départ une fois, puis faire en sorte qu'il ne s'arrête plus", true),
          C("Monter fortement la voix à l'approche des endroits où il pourrait s'arrêter", true),
          C("Repartir avec le pied du côté le moins atteint", true),
          C("Empreintes au sol tout le long du parcours", false, "Brident la marche et augmentent le freezing ; au mieux en début de parcours pour le lancer."),
          C("Travailler le pas postérieur et la longueur du pas comme en orthopédie", false, "C'est le rythme qui doit être adapté.")] },
        { type: "choix", titre: "Exercices", consigne: "Coche les exercices de la séance.", src: "nm_l2311p", items: [
          C("Ballon Bobath contre le mur : lever les bras en se redressant (camptocormie)", true),
          C("Traverser 2 steps sans s'arrêter, puis les enjamber", true),
          C("Slalom entre 3 cerceaux en soignant l'intonation", true),
          C("Marche avec bâtons, kiné derrière qui les tient avec lui (dissociation des ceintures)", true),
          C("« Portes » de plots plus ou moins larges", true),
          C("Respiration avec bâton levé au-dessus de la tête, au « Go », face au patient puis seul puis yeux fermés, sans pause entre les répétitions", true),
          C("Stop-départ toutes les 3 secondes pour l'entraîner", false, "Contraire à la consigne.")] },
        { type: "lecture", titre: "But ultime", html: "<p>À la fin de la rééducation : bonne longueur de pas et gestion du freezing sans aide visuelle ni auditive. Contre le freezing : décompte, enjamber un objet, pas en arrière, bruit sec avec un bâton. On donne un rythme de départ puis on s'adapte au patient.</p>" }] },

    { id: "nm_cp6", origine: "cours", src: ["nm_l1804"], patient: "nm_pp9", titre: "Parkinson à différents stades (1) : randonneur de 53 ans",
      fiche: "Homme de 53 ans, travail sédentaire, diagnostic il y a 4 ans, médication efficace, conduit voiture et moto, marche tous les week-ends, kiné 3 fois par semaine. Objectif : retourner en randonnée en montagne sans difficulté.",
      etapes: [
        { type: "choix", titre: "Plan de séance", consigne: "Coche ce que la prof a validé.", src: "nm_l1804", items: [
          C("Mobilisation globale active et auto-agrandissement (ballon derrière le dos), au maximum des amplitudes, kiné en face", true),
          C("Respiration rythmée : « inspire ET expire »", true),
          C("Réactions de rééquilibration et initiation (exercice en Y), en recherchant l'échec, sans dire « équilibre »", true),
          C("Force et endurance : monter sur une chaise avec poids en rythme « 1 et 2 », fentes avec dissociation des ceintures", true),
          C("Course avant, arrière, de côté vers des plots, à vitesse spontanée puis variée", true),
          C("Rester en position assise toute la séance par prudence", false, "Patient jeune, stade initial : on vise la randonnée.")] },
        { type: "lecture", titre: "Règles générales de la prof", html: "<p>Amplitudes maximales, vitesses variées, sécurité, « 1 ET 2 », respiration calée sur le patient, kiné en face qui fait l'exercice, rechercher l'échec dans les réactions de rééquilibration. Plus c'est lent et loin, plus c'est difficile.</p>" }] },

    { id: "nm_cp7", origine: "cours", src: ["nm_l1804"], patient: "nm_pp6", titre: "Parkinson à différents stades (2) : institutrice de 39 ans qui chute",
      fiche: "Patiente de 39 ans, diagnostic il y a 6 ans, médication 4 fois par jour, institutrice maternelle, plusieurs chutes ces 3 derniers mois, blocages et tremblements importants des mains, grande fatigue, conduit avec difficulté, 2 enfants (12 et 14 ans), maison à 2 étages. Se prépare à marcher 6 jours à 15 km par jour.",
      etapes: [
        { type: "choix", titre: "Exercices", consigne: "Coche les exercices proposés.", src: "nm_l1804", items: [
          C("Sphinx en rentrant le menton + inspiration / expiration", true),
          C("Mobilisation du rachis sur ballon, kiné à côté (risque de chute) ; difficulté : sur 1 pied", true),
          C("Step « touch and go » à différentes vitesses, « 1 ET 2 » et claquements de mains ; kiné derrière comme repère pour ouvrir le thorax", true),
          C("Dissociation des ceintures et marche avec bâtons en rythme", true),
          C("Parcours sur plans instables avec 2 béquilles, mais chaque élément isolément d'abord", true),
          C("Repos complet jusqu'à la marche de 6 jours", false, "Contraire à l'objectif et à la prévention des chutes.")] }] },

    { id: "nm_cp8", origine: "cours", src: ["nm_l1804"], patient: "nm_pp7", titre: "Parkinson à différents stades (3) : 73 ans, dyskinésies et chutes",
      fiche: "Homme de 73 ans, médication 7 à 10 fois par jour, bâton de marche, faciès figé, blocages, troubles de déglutition et dysarthrie, maison de plain-pied, épouse en bonne santé qui l'aide. Marche sans assurance, racle des pieds, beaucoup de chutes, transferts très difficiles, dyskinésies ++. Objectif : marcher longtemps.",
      etapes: [
        { type: "choix", titre: "Exercices", consigne: "Coche les exercices proposés.", src: "nm_l1804", items: [
          C("Assis, pousser avec le bâton contre la résistance du kiné en face : travail de l'antépulsion", true),
          C("Dissociation des ceintures : lever jambe gauche et bras droit, amplitude maximale, rythme imposé pas trop rapide", true),
          C("Donner un verre d'eau sans précaution pendant l'exercice", false, "Troubles de déglutition : prudence avec les liquides."),
          C("Course rapide sur tapis roulant dès la 1re séance", false, "Chutes fréquentes, dyskinésies : trop risqué.")] }] },

    { id: "nm_cp9", origine: "cours", src: ["nm_l1804", "nm_m1"], patient: "nm_pp8", titre: "Parkinson à différents stades (4) : 78 ans, grabataire en maison de repos",
      fiche: "Homme de 78 ans en maison de repos, diagnostic à 60 ans ; pas d'aide technique mais grosses difficultés de marche ; pneumonie il y a 1 mois, ne sait plus marcher ; médication moins efficace ; ne fait pas ses transferts seul ; dysarthrie compréhensible, troubles de déglutition, douleurs neurogènes des pieds et des mains.",
      etapes: [
        { type: "choix", titre: "Objectifs", consigne: "Coche les objectifs de la phase grabataire.", src: "nm_m1", items: [
          C("Stimuler la participation aux AVJ et aux transferts", true), C("Encourager à remarcher", true),
          C("Éviter l'aggravation des déformations (retentissement respiratoire)", true), C("Diminuer les douleurs", true),
          C("Éviter les complications de l'alitement (kiné respiratoire, confort)", true),
          C("Préparer un marathon", false, "Irréaliste au stade V.")] },
        { type: "choix", titre: "Exercices", consigne: "Coche les exercices proposés.", src: "nm_l1804", items: [
          C("Mobilisations en amplitudes maximales", true),
          C("Ventilation dirigée avant et après la séance ; mobilisations actives avec bâton puis dissociation des ceintures (MS d'abord, puis MI)", true),
          C("Couché-assis : plier les genoux, couché latéral, pousser sur les deux bras, « 1, 2, 3, GO »", true),
          C("Assis : toucher la balle tenue par le kiné dans différentes directions", true),
          C("Lit-fauteuil : pieds au sol, base large, se pencher en avant, « 1, 2, 3, GO », sans trop de consignes", true),
          C("Consigne « pivotez d'un quart de tour »", false, "Le patient risque de glisser des pieds.")] }] },

    { id: "nm_cp10", origine: "invente", src: ["nm_compl", "nm_l2311p", "nm_m1"], patient: "nm_pp10", titre: "Entraînement : stade III, freezing aux portes en fin de dose (64 ans)",
      fiche: "Homme de 64 ans, Parkinson depuis 8 ans, atteinte bilatérale à prédominance gauche, L-dopa 5 fois par jour ; bloque aux portes et au demi-tour surtout avant la prise suivante ; 3 chutes en arrière cette année ; vit avec son épouse, appartement avec ascenseur. Séance à 10 h (prise à 9 h).",
      etapes: [
        { type: "anamnese", titre: "Anamnèse", consigne: "Choisis les questions utiles, dans l'ordre.", items: [
          A("À quelle heure avez-vous pris votre dernière dose ?", 1, "À 9 h : la séance est en phase ON."),
          A("Où et quand bloquez-vous ?", 1, "Aux portes, au demi-tour dans la cuisine, surtout juste avant la dose suivante."),
          A("Comment tombez-vous ?", 1, "En arrière, quand je recule ou me retourne."),
          A("De quel côté la maladie a-t-elle commencé ?", 1, "À gauche."),
          A("Vous arrive-t-il de vous étrangler ?", 2, "Parfois avec l'eau."),
          A("Quel est votre signe astrologique ?", 3, "Inutile.")] },
        { type: "bilans", titre: "Bilans", consigne: "Choisis les bilans, dans l'ordre.", ordre: ["Constat d'attitude", "Morphostatique", "Articulaire passif + tonus", "Réactions posturales (pull test, poussées)", "TUG et TUG double tâche", "Berg"], items: [
          B("Constat d'attitude", "Amimie, flexion, petits pas, tremblement de repos à gauche.", true),
          B("Morphostatique", "Cyphose réductible, flessum de hanches 10°.", true),
          B("Articulaire passif + tonus", "Extension de hanche et rotation du tronc limitées ; roue dentée bilatérale, plus à gauche ; Froment positif.", true, ["nm_froment"]),
          B("Réactions posturales (pull test, poussées)", "4 pas de rattrapage en arrière ; réactions des bras retardées.", true, ["nm_pull", "postural"]),
          B("TUG et TUG double tâche", "TUG 16 s, freezing au demi-tour ; double tâche 22 s.", true, ["tug"]),
          B("Berg", "47/56 : sous le seuil Parkinson de 52.", true, ["berg"]),
          B("Bilan Bobath", "Inutile chez le parkinsonien.", false)] },
        { type: "choix", titre: "Objectifs et traitement", consigne: "Coche les propositions justes.", src: "nm_compl", items: [
          C("Priorité : rétropulsion et prévention des chutes", true),
          C("Rétropulsion : bâton tenu à deux, transfert du poids vers l'avant ; barres parallèles en diminuant les appuis contre des déséquilibres postérieurs ; pas en arrière contrôlé", true),
          C("Freezing aux portes : passage de porte répété, voix qui monte à l'approche, « stop et un pas », repartir du pied droit (moins atteint)", true),
          C("Demi-tour décomposé : chercher des objets à gauche avec la main droite, pas chassés, puis demi-tours", true),
          C("Éduquer l'épouse au tempo et aux astuces", true),
          C("Programmer les exercices difficiles juste avant la dose suivante", false, "C'est la fin de dose, période de blocage : travailler en ON.")] }] }
  );

  // ======================= FICHE 2 : SYNDROME CÉRÉBELLEUX (NON VASCULAIRE) =======================
  const ce = {
    id: "nm_cerebelleux", cell: "neuro", titre: "Syndrome cérébelleux (ataxie non vasculaire) : bilan et rééducation MS / MI", court: "Cérébelleux (ataxie)",
    statut: "Complète la fiche « AVC cérébelleux » (sémiologie, cas du cours 4) sans la répéter : ataxies dégénératives, idiopathiques ou de SEP, bilans pratiques détaillés, deux phases de rééducation, MS, MI, équilibre, marche. Frenkel absent de tes cours : ajouté « hors cours ».",
    resume: [
      "<b>Renvoi</b> : sémiologie de base (ataxie statique et cinétique, hypotonie, Romberg négatif) et cas vasculaire : voir la fiche <b>« AVC cérébelleux »</b>. Ici : causes non vasculaires (SEP, traumatisme crânien, tumeur, éthylisme, dégénératives, idiopathique) et la pratique.",
      "<b>TEC</b> : le cervelet gère Tonus, Équilibre, Coordination. Il préprogramme le mouvement et le corrige (feed-back) : « le cérébelleux est comme un ordinateur qui s'est réinitialisé ».",
      "<b>Statique</b> (vermien, souvent bilatéral) vs <b>cinétique</b> (hémisphérique, homolatéral) ; souvent les deux dans un même cas.",
      "<b>Romberg négatif</b> (déjà instable yeux ouverts) ; dysmétrie présente <b>yeux ouverts</b> (≠ ataxie sensitive, corrigée par la vue) ; troubles non latéralisés, anarchiques (≠ vestibulaire).",
      "<b>Bilans utiles</b> : constat d'attitude, transferts (accoudoirs), équilibre assis et debout (« hyper important »), coordination (doigt-nez, talon-genou, marionnettes, paillasson, Stewart-Holmes, bouteille), oculomoteur, fatigue (cognitive ++), marche (distance de marche d'abord), Berg, SARA, préhension fine, écriture.",
      "<b>Souvent inutiles</b> (sauf contexte) : sensibilité, tonus analytique, testing (fluctuant, « le testing ne montrera pas la faiblesse »), articulaire (sauf patient raide, âgé, chuteur : cervicales).",
      "<b>Deux phases de rééducation</b> : 1) ANCRER au maximum avec des « béquilles » (vue, miroir, point fixe, contacts, lestage, appuis, encouragements) ; 2) ENLEVER progressivement les béquilles et déséquilibrer.",
      "<b>Lestage</b> : 500 g au poignet ou gilet / bandes d'environ 10 % du poids du corps ; seulement du côté atteint si unilatéral ; diminue le tremblement et la dysmétrie (mouvement plus grossier).",
      "<b>Base de sustentation</b> : ne pas chercher à la réduire au bilan ; en traitement, autonomiser AVEC la base élargie, sauf si l'objectif est de le mettre en difficulté pour progresser.",
      "<b>MS</b> : balle dans des cerceaux (taille d'après le doigt-nez), lourde → légère, grosse → petite, couché → assis → debout, labyrinthe au tableau, bâton à repères, objets du quotidien, les deux mains travaillent.",
      "<b>MI et marche</b> : assis (plots, ballon sous le pied, paillasson), debout statique puis dynamique (step, cerceaux, cibles), barres parallèles avec appuis dégressifs, arrêts au « stop », demi-tours, slaloms, double tâche ; empreintes peu utiles.",
      "<b>Sécurité</b> : chutes dans tous les sens ; travailler derrière ou à côté, apprendre à chuter ; vertiges et vomissements au demi-tour ; stress = « effet boule de neige » (tremblement, dysarthrie) : calmer, pauses."
    ],
    pro: [
      { id: "def", titre: "1. Causes non vasculaires et rôle du cervelet (renvoi AVC cérébelleux)", src: ["nm_m1", "nm_compl", "nm_cermsp", "fcer"], html: `
<p>La sémiologie complète et le cas d'AVC cérébelleux du cours 4 sont dans la fiche <b>« AVC cérébelleux »</b>. Cette fiche traite les <b>ataxies non vasculaires</b>, plus lentes et souvent évolutives, et détaille la pratique.</p>
<p><b>Étiologies non vasculaires</b> : SEP (plaques cérébelleuses), traumatisme crânien (choc postérieur), tumeurs, éthylisme chronique ou intoxication alcoolique aiguë, affections dégénératives (ataxies héréditaires, dégénérescence cérébelleuse), malformations, IMC chez l'enfant, ataxie idiopathique (cas de M. D. : « sans origine »).</p>
<p><b>Rôle du cervelet (« TEC »)</b> : tonus, équilibre, coordination. Il <b>préprogramme</b> le mouvement (le patient n'élabore plus de bon modèle) et le <b>corrige</b> en cours de route (feed-back) : d'où la sur-correction, le mouvement saccadé et imprécis, et un apprentissage moteur difficile → gestes et objets de la vie courante, <b>répétition</b>.</p>
${T([["Archéocérébellum (lobe flocculo-nodulaire, vestibulo-cervelet)", "Infos vestibulaires → équilibre", "Difficulté à tenir debout, assis, sur un pied, escaliers ; nystagmus"], ["Paléocérébellum (vermis, spino-cervelet)", "Infos proprioceptives → tonus postural", "Ataxie statique, hypotonie"], ["Néocérébellum (hémisphères, cérébro-cervelet)", "Infos corticales → planification et régulation du mouvement volontaire", "Ataxie cinétique homolatérale"]], ["Partie", "Rôle", "Atteinte"])}
<p><b>Statique ou cinétique ?</b> « Pas totalement l'un ou l'autre : il peut y avoir du cinétique et du statique dans le même cas. » Quand on dit « prédominant d'un côté », c'est cinétique. Au début tout va mal, puis certains symptômes persistent. L'évolution peut aller de sévère (ne tient même pas assis) à léger (marche).</p>
<p><b>Termes</b> : symptôme = un signe ; syndrome = ensemble de symptômes ; pathologie = diagnostic avec une cause. Ne pas dire « hémiplégie cérébelleuse » (pas de paralysie).</p>` },

      { id: "diff", titre: "2. Reconnaître l'ataxie cérébelleuse (diagnostic différentiel)", src: ["nm_m2", "nm_compl", "nm_b1003", "nm_glob"], html: `
${T([
["Romberg", "Négatif : instable dès les yeux ouverts, pas d'aggravation yeux fermés", "Positif : chute immédiate, non latéralisée", "Positif, latéralisé, avec temps de latence"],
["Doigt-nez", "Dysmétrie yeux ouverts ET fermés", "Présente yeux fermés, corrigée yeux ouverts", "Normal"],
["Marche", "Ébrieuse, zig-zag, polygone élargi, bras écartés, rattrapages", "Talonnante, majorée dans l'obscurité", "Déviée du côté atteint, en étoile yeux fermés"],
["Tests dynamiques (tandem, étoile, Fukuda)", "Troubles dès le début, peu majorés yeux fermés, dans tous les sens", "Majorés yeux fermés", "Latéralisés du côté de la lésion, majorés yeux fermés"],
["Tonus", "Hypotonie, ROT pendulaires, Stewart-Holmes +", "Normal (ROT diminués si périphérique)", "Normal"],
["Tremblement", "Intentionnel (d'action), grande amplitude, près de la cible", "Main instable « ataxique » qui disparaît quand elle est posée", "Pas de tremblement"],
["Autres", "Dysarthrie scandée, écriture grande et irrégulière, nystagmus possible", "Troubles de la sensibilité profonde", "Vertiges, nausées, nystagmus, acouphènes"]], ["Signe", "Cérébelleux", "Ataxie sensitive (proprioceptive)", "Vestibulaire"])}
<p><b>Parkinson vs cérébelleux</b> : tremblement de repos vs intentionnel ; rigidité vs hypotonie ; petits pas et base réduite vs polygone élargi ; pas de rattrapage chez le parkinsonien. Le cas de M. D. arrive avec « suspicion de Parkinson » et une micrographie : « quand on nous envoie un patient avec un diagnostic, il faut toujours avoir un regard critique ».</p>
<p><b>Faiblesse cérébelleuse</b> : retard à la contraction, force maximale diminuée, relâchement lent, production irrégulière ; à la 3e contraction on voit la fatigabilité ; serrer la main 3-4 fois : de moins en moins fort, la force revient après 2 min. « Le testing universel ne mettra pas en évidence la faiblesse d'un cérébelleux » (fluctuante).</p>` },

      { id: "anam", titre: "3. Anamnèse ciblée", src: ["nm_c2703", "nm_c2003", "nm_l1910", "nm_cermsp", "nm_glob"], html: `
<ul>
<li>Histoire et étiologie, premier symptôme, <b>évolution</b> (rapide ou non, nouveaux symptômes), diagnostic posé et par qui, examens (IRM, EMG, PET-scan), médication.</li>
<li><b>Distance de marche</b> : « à poser ABSOLUMENT » ; ce qui l'oblige à s'arrêter ; comment il marchait avant.</li>
<li><b>Chutes</b> (« !!!!!! ») : fréquence, direction (tous les sens), moment (fin de journée = fatigue attentionnelle), circonstances (vélo, se pencher), relevé seul ou avec support, blessures.</li>
<li>Aides techniques (depuis quand, où, se sent-il en sécurité avec ?), aménagements (monte-escalier, rampe, siège de douche).</li>
<li>Fatigue : physique ou <b>cognitive</b> (devoir penser à chaque geste, double tâche), sommeil, siestes.</li>
<li>Troubles associés : parole (dysarthrie : réponses brèves ?), écriture, vue (oculomoteur), <b>déglutition</b>, vertiges, crispations musculaires.</li>
<li>Entourage (peut-il aider ?), AVJ (toilette, habillage : si aide, savoir pourquoi), conduite, loisirs (tricycle, jardinage), autres intervenants (logopède, ophtalmologue, neurologue, kiné vestibulaire antérieure).</li>
<li>Moral, anxiété, objectifs du patient.</li></ul>
<p><b>Communication</b> : « Quel âge avez-vous ? » ou « Puis-je vous demander votre âge ? » plutôt que « vous avez quel âge ? » ; donner des exemples pour cibler ; écouter avant d'écrire, être face au patient.</p>` },

      { id: "bilans", titre: "4. Bilans : lesquels, comment, pourquoi", src: ["nm_c2703", "nm_c2003", "nm_l1910", "nm_b1017", "nm_l1210i", "nm_l1210s", "nm_l09", "nm_cermsp"], html: `
${T([
["Constat d'attitude", "Démarche ébrieuse, polygone élargi, bras écartés, rattrapages, ballant exagéré (ou absent s'il se rattrape), tronc avachi, danse des tendons, regard, aide technique, utilisation des bras aux transferts", "Oriente tous les bilans"],
["Douleur", "Pas un symptôme cérébelleux ; crampes, jambes lourdes, douleurs liées aux chutes ; demander précisément ce qui majore ou soulage (le « type » est difficile à comprendre pour le patient)", "Pertinente pour Mmes Weenen et Delobel, pas pour M. Hanuise / M. Anuyse : dis à quelle douleur tu t'attends"],
["Cutané-trophique", "Bleus, plaies dues aux chutes", "Demander suffit : « on lui fait confiance »"],
["Psycho-cognitif", "Orientation dans l'espace et le temps par questions ; anxiété (Covi), dépression", "Pas de MMSE nécessaire, sauf patient âgé ou pathologie mixte ; le patient comprend, le kiné peut ne pas le comprendre (dysarthrie)"],
["Fatigue", "EVA au repos et après l'effort ; ce qui fatigue (concentration)", "Adapter : alterner physique et cognitif"],
["Articulaire", "Surtout <b>cervicales</b> (souvent sous tension, aident l'équilibre), au maximum des amplitudes", "En général non (« bouge comme nous ») ; oui si âgé, raide, immobile 6 mois, chutes, diagnostic flou"],
["Tonus", "Hypotonie subjective (léger, modéré, sévère), ballant, ROT pendulaires, Stewart-Holmes ; étirer pour sentir une « crispation » surajoutée", "Pas d'Ashworth en atteinte pure"],
["Musculaire", "Fatigabilité (répéter la contraction) ; moyen fessier, stabilité du bassin si doute", "Testing inutile en atteinte pure ; pas de Bobath"],
["Oculomoteur", "Poursuite du doigt (droite-gauche, haut-bas, diagonales), regard fixe tête qui bouge ; nystagmus", "À intégrer dans les exercices ; résultats variables selon les jours"],
["Coordination", "Doigt-nez, talon-genou, marionnettes, paillasson, Stewart-Holmes, bouteille ; yeux ouverts puis fermés ; comparer les deux côtés ; accélérer si normal", "La taille de cible des exercices se déduit du doigt-nez"],
["Transferts", "Assis-debout, debout-assis, assis-couché, DD-DL ; atteinte des accoudoirs (dysmétrie, tremblement)", "« Hyper important, observer » ; relevé du sol si chutes"],
["Équilibre", "Assis puis debout, poussées dans <b>tous les sens</b>, pieds rapprochés, tandem, unipodal (kiné à côté, pas contre un mur ni une table derrière les genoux), anticipatoire (balle annoncée) et compensatoire (lâcher le patient penché)", "« Hyper important » ; Berg (statique + dynamique)"],
["Marche", "Distance, défauts, arrêts, demi-tours, changements de direction, marche arrière, double tâche (compter à l'envers), plusieurs allers-retours ; 2MWT / 6MWT, TUG ; temps d'appui unipodal", "Observer sans forcément corriger ; 10 m seulement si l'on connaît la distance de marche ; nombre de pas peu utile (pas irréguliers)"],
["Fonctionnel MS", "Préhension globale (cônes) et fine (bic dans les trous du cône), écriture (phrase plutôt que nom et prénom ; barreaux d'échelle, spirale)", "Cotation possible des AVJ : 0 aucun, 1 moyen, 2 sévère"],
["Échelle globale", "SARA (marche, station, assis, parole, coordination MS / MI)", "Suivi"],
["Endurance", "Lever de chaise 30 s (se relever complètement, sans appui)", "Si fatigue rapportée"]], ["Bilan", "Contenu et pratique", "Pertinence"])}
<p><b>Doigt-nez (pratique)</b> : assis, position stable ; bras tendus à l'horizontale (abduction bilatérale), toucher alternativement le bout du nez avec l'index, sans bouger la tête, regard fixe, puis plus vite ; bras bien tendus = trajet plus long → dyschronométrie visible ; « top » pour partir, « stop » pour s'arrêter. Le faire lentement d'abord (sinon on teste l'adiadococinésie).</p>
<p><b>Stewart-Holmes</b> : le kiné retient les poignets pendant une flexion contre résistance (contraction statique du biceps) puis lâche brusquement sans prévenir : positif si le patient ne freine pas et se frappe la poitrine (asynergie + hypotonie). Les deux côtés en même temps, en protégeant le visage.</p>
<p><b>Talon-genou</b> : en décubitus ou assis ; repères fixés (départ cheville, arrivée genou, en longeant la crête tibiale sans la toucher) ; met en évidence l'hypermétrie ; demander plus vite pour la dyschronométrie.</p>
<p><b>Défauts de marche du cérébelleux</b> (notes du cours 1) : dissociation des ceintures OUI ; stabilisation de hanche NON ; fauchage NON (impression trompeuse) ; croisement de la ligne médiane OUI (démarche ébrieuse) ; verrouillage du genou NON ; steppage NON (risque d'entorse) ; longueur et hauteur du pas OUI (dysmétrie) ; changements de direction et demi-tours OUI.</p>` },

      { id: "obj", titre: "5. Problèmes et objectifs", src: ["nm_compl", "nm_cermsp", "nm_c2003", "nm_c2703"], html: `
${T([["Court terme", "Prévenir les chutes (apprendre à chuter, sécuriser l'environnement) ; améliorer l'équilibre assis (si sévère) puis debout ; sécuriser les transferts ; diminuer l'appréhension ; gérer la fatigue (pauses, alternance physique / cognitif) ; éducation (déglutition, fatigue)"], ["Moyen terme", "Diminuer la dysmétrie et améliorer la coordination MS (préhension, AVJ) et MI (placement du pied) ; améliorer arrêts, démarrages, demi-tours, changements de direction ; marcher hors des barres ; escaliers (montée, descente d'une marche) ; marche arrière"], ["Long terme", "Indépendance à la marche avec sa base élargie et ses défauts, sur la distance utile ; maintenir loisirs (tricycle, jardin) ; entretien (pathologie évolutive) ; aides techniques adaptées"]], ["Terme", "Objectifs"])}
<p>« L'objectif n'est pas d'avoir une marche parfaite, c'est de permettre au patient de marcher même avec des défauts. » Selon l'objectif, on peut soit le mettre en difficulté (marcher sur une ligne, pied devant l'autre) pour progresser, soit travailler une marche fonctionnelle avec sa base élargie si le déficit n'évoluera plus.</p>` },

      { id: "princ", titre: "6. Principes de rééducation : ancrer puis déséquilibrer", src: ["nm_c2703", "nm_b1128", "nm_compl", "nm_b1017", "nm_l1210s"], html: `
<p><b>« Le patient cérébelleux est comme un ordinateur qui s'est réinitialisé. »</b> Deux phases :</p><ol>
<li><b>Ancrer</b> le patient au maximum avec des « béquilles » : vue (fixer un point, miroir devant), entrées proprioceptives (contacts +++, bloquer les genoux, faire conscientiser le ressenti), lestage, appuis des mains, encouragements, réassurance. Kiné toujours <b>à la hauteur</b> du patient.</li>
<li><b>Enlever progressivement</b> les béquilles et déséquilibrer : retirer un appui de main, lever une jambe, bouger la tête, fermer les yeux, surface instable, double tâche.</li></ol>
<p><b>Progressions</b> : lourd → léger, gros → petit, grande cible → petite, couché → assis → debout (assis sans dossier ; le ballon est souvent trop difficile), yeux ouverts → fermés, lent → rapide, une tâche → double tâche, stable → instable.</p>
<p><b>Lestage</b> : diminue l'importance de la coordination spatio-temporelle (les unités motrices s'activent ensemble, mouvement plus grossier), augmente les afférences, diminue tremblement et dysmétrie. Poids de 500 g au poignet ; gilets ou bandes d'environ 10 % du poids du corps ; seulement côté atteint si unilatéral. Pour l'oscillation du MI : lest ou feuille sous le pied (frottement).</p>
<p><b>Miroir</b> : utilise la vue pour compenser ; utile pour la mise en station debout, moins en dynamique (perturbe). Attention à la <b>dépendance visuelle</b> (passer ensuite aux yeux fermés).</p>
<p><b>Autres règles</b> : laisser le patient utiliser ses compensations et toutes les voies d'entrée ; objets fonctionnels de la vie courante (facilitent la construction d'un nouveau modèle) ; répétition ; travailler les <b>deux membres</b> même si l'atteinte est unilatérale ; exercices oculomoteurs avant la séance ; cacher l'œil du côté de la lésion si vertiges ou nausées ; tapis roulant (environnement visuel fixe) ; environnement dégagé ; alterner physique et cognitif si fatigue ; corriger le patient ; éviter l'effet boule de neige (stress → tremblement, dysarthrie) ; travail avec la logopède pour la respiration et la parole.</p>
<p><b>Pré-requis aux barres parallèles</b> : station assise fonctionnelle (sans appui, résiste aux déséquilibres de la tête et des MS).</p>` },

      { id: "ms", titre: "7. Rééducation du membre supérieur", src: ["nm_b1017", "nm_l1210s", "nm_c2703", "nm_compl", "nm_glob"], html: `
<ul>
<li><b>Balle dans des cerceaux</b> posés devant lui : balle lourde puis légère, plus petite ; cerceaux plus petits (taille choisie d'après le doigt-nez) ; couché, assis, debout ; « top » pour changer de cerceau.</li>
<li><b>Coordination bimanuelle</b> : poser avec la main atteinte, reprendre avec la saine, redonner… « Ce sont les 2 membres qui travaillent. »</li>
<li><b>Cerceau tenu par le kiné</b> : amener la balle au-dessus et la lâcher sur demande ; puis mouvements d'ABD / ADD horizontales en lâchant au passage ; le kiné rattrape les erreurs (ne pas trop mettre en échec).</li>
<li><b>Labyrinthe au tableau blanc</b> : tracer sans toucher les parois ; s'appuyer sur le marqueur stabilise et réduit l'hypermétrie ; variantes : index sans appui, bâton à distance (plus d'oscillations) ; largeur des voies, nombre de virages.</li>
<li><b>Passes kiné-patient</b>, panier de basket ; bras tendus en élévation latérale avec cerceaux autour des poignets (cercles même sens puis opposés, avant-bras lestés possibles).</li>
<li><b>Bâton à repères</b> (couleurs, chiffres) puis signaux auditifs : la main glisse au-dessus du bâton et s'arrête au « stop » ou sur la couleur (dyschronométrie).</li>
<li>Récupérer des cerceaux avec un bâton (lester le bâton si trop dur) ; balle lestée à poser sur un cône, puis légère, puis petite balle dans les trous du cône, en décollant le dos du dossier.</li>
<li><b>AVJ</b> : bouteille, cartes, livre, médicaments, brosse à dents, coton-tige ; pince pouce-index pour de petits objets à ranger dans un pot ; tapoter les doigts alternativement ; écriture.</li></ul>` },

      { id: "mi", titre: "8. Rééducation du MI, de l'équilibre et de la marche", src: ["nm_l1210i", "nm_l1611", "nm_l2311c", "nm_c2703", "nm_c2003", "nm_compl", "nm_b1128"], html: `
<p><b>Patient sévère (au lit)</b> : redresser le dossier progressivement jusqu'à 90° ; assis bord de lit avec transfert sécurisé ; assis avec appui des 2 mains → retirer un appui → lever une jambe → bouger la tête → fermer les yeux ; 4 pattes et table Bobath avant le debout ; au fauteuil, se décoller du dossier, chercher des cônes devant puis sur le côté (dysmétrie), mains qui glissent vers l'arrière, balle passée derrière soi.</p>
<p><b>Assis (MI)</b> : toucher 2 plots de couleurs avec le pied, suivre un cerceau ou un bâton avec le pied, ballon sous le pied (avant, arrière, cercles), toucher la main du kiné avec le pied, frotter les pieds sur un paillasson (adiadococinésie).</p>
<p><b>Debout statique d'abord</b> (s'il arrive en marchant) : barres parallèles avec 2 appuis, kiné devant ; le kiné prend la main (moins fixe que la barre), puis l'autre ; réduire la base, un pied devant, tandem ; mouvements de tête (oui-non), du tronc, des bras ; objets en haut et en bas ; lancer une balle au mur (mousse plus facile que tennis) ; Airex ; unipodal.</p>
<p><b>Dynamique</b> : step (pied atteint qui vise = précision ; pied sain qui vise = équilibre sur l'atteint ; hauteur du step pour allonger l'appui unipodal) ; pas antérieurs et latéraux ; viser entre puis sur des cibles (plus la jambe croise la ligne médiane et plus les cibles sont proches, plus c'est dur) ; glissement d'une feuille pour dessiner des formes ; anneaux à retirer d'une tour et poser au sol ; pied dans un cerceau large (ataxie cinétique) ou petit (ataxie statique de l'autre jambe) ; « montée au paradis, descente en enfer » au step.</p>
<p><b>Marche</b> : barres avec 2 appuis → appuis réduits (mains du kiné) → bâton glissé sur les barres → sans appui ; <b>demi-tour</b> dans les barres (très important ; risque de vomissements) ; arrêts sur une zone de plus en plus petite et au signal « stop » avec ballons repères ; puis hors des barres, demi-tour près des barres, slaloms ; passage d'obstacles bas (dysmétrie, transfert de poids), marche arrière, latérale, sur une ligne, entre deux bandes ; parcours (se lever, marquages, demi-tour, se rasseoir) ; tapis roulant ; double tâche ; escaliers (step puis marches). <b>Les empreintes et parcours à suivre sont peu utiles</b> chez le cérébelleux (sa base élargie lui permet de marcher, lutter contre peut le mettre en échec), mais utiles pour la dysmétrie au passage d'obstacle.</p>
<p><b>Prévention des chutes</b> : se placer derrière ou à côté, lui apprendre à chuter ; relevé du sol si chuteur.</p>` },

      { id: "frenkel", titre: "9. Exercices de Frenkel (complément hors cours)", src: ["nm_frk", "nm_cermsp"], html: `
<p>Tes notes signalent l'absence de la méthode de Frenkel. <i>Complément hors cours</i> (méthode historique, conçue pour l'ataxie tabétique, utilisée aussi dans l'ataxie cérébelleuse) :</p><ul>
<li><b>Principe</b> : rééduquer la coordination par des mouvements précis, <b>lents</b>, <b>répétés</b>, contrôlés par la <b>vue</b> (puis sans), sur des repères tracés, avec concentration et commandement rythmé du kiné.</li>
<li><b>Progression</b> : couché → assis → debout → marche ; mouvements simples d'une articulation → plusieurs articulations ; grande amplitude → petite ; lent → plus rapide ; yeux ouverts → fermés ; avec repos fréquents (fatigue).</li>
<li><b>Exemples couché</b> : fléchir et étendre une jambe en faisant glisser le talon sur la table ; poser le talon sur le genou opposé, sur la rotule, sur le tibia ; s'arrêter à mi-course sur ordre.</li>
<li><b>Assis</b> : poser le pied sur des empreintes dessinées ; se lever et se rasseoir en rythme ; garder la position assise correcte en bougeant les bras.</li>
<li><b>Debout et marche</b> : marcher sur des empreintes ou entre deux lignes parallèles, pas de côté, demi-tours décomposés, en comptant à voix haute.</li></ul>
${W("Les principes de Frenkel recoupent tes cours (progression, répétition, repères, arrêts sur ordre), mais l'usage d'empreintes à la marche est jugé peu utile chez le cérébelleux dans tes notes : à discuter avec tes profs avant de le citer à l'examen.")}` },

      { id: "jury", titre: "10. Pièges et conseils du jury", src: ["nm_c2003", "nm_c2703", "nm_l1910", "nm_cermsp", "nm_g2404"], html: `
<ul>
<li>Le syndrome cérébelleux fait partie des 3 situations d'examen (avec Parkinson et SEP).</li>
<li>Poser <b>la distance de marche</b> ; ne demander le 10 m qu'après.</li>
<li>Regard critique sur le diagnostic de prescription (« suspicion de Parkinson »), sur une « crispation » surajoutée qui empêche de conduire (étirer pour s'en rendre compte).</li>
<li>Ne pas laisser le patient s'appuyer à la table ou au mur pendant les tests d'équilibre (réactions bloquées).</li>
<li>Faire marcher <b>en arrière</b> ; tester la préhension fine ; associer mouvements oculaires et de tête aux tests d'équilibre.</li>
<li>Dire à quelle douleur on s'attend (crampes, chutes) ; demander pour quelle douleur il prend des antidouleurs.</li>
<li>Alterner exercices physiques et cognitifs s'il fatigue vite ; ne pas proposer des exercices trop faciles (le patient l'a dit : il fallait des obstacles un peu hauts et une marche à monter).</li>
<li>Pas de kiné respiratoire si elle est faite par la logopède (sinon l'intégrer).</li></ul>` }
    ],
    qcm: [
      q("c1", "def", "Où trouves-tu le cas d'AVC cérébelleux droit J+28 du cours 4 ?", ["Dans la fiche « AVC cérébelleux »"], ["Dans cette fiche uniquement", "Dans la fiche Parkinson", "Il n'existe pas"], "fcer"),
      q("c2", "def", "Étiologies non vasculaires d'un syndrome cérébelleux (plusieurs réponses) :", ["SEP", "Éthylisme chronique", "Tumeur", "Affections dégénératives"], ["Hernie discale lombaire"], "nm_m1"),
      q("c3", "def", "« TEC » résume les rôles du cervelet :", ["Tonus, Équilibre, Coordination"], ["Tremblement, Écriture, Cognition", "Tact, Équilibre, Chaleur", "Tonus, Endurance, Contraction"], "nm_cermsp"),
      q("c4", "def", "Le cervelet intervient dans le mouvement en :", ["Le préprogrammant et en le corrigeant (feed-back)"], ["L'exécutant (voie motrice principale)", "Le déclenchant uniquement", "Transmettant la sensibilité thermique"], "nm_compl"),
      q("c5", "def", "Le paléocérébellum (vermis) gère surtout :", ["Le tonus postural à partir d'infos proprioceptives"], ["La planification du geste fin", "L'audition", "La vision des couleurs"], "nm_m1"),
      q("c6", "def", "Le néocérébellum (hémisphères) gère :", ["La planification et la régulation du mouvement volontaire"], ["L'équilibre via le vestibule uniquement", "La sensibilité de la face", "La déglutition seule"], "nm_m1"),
      q("c7", "def", "Une atteinte « prédominant d'un côté » évoque :", ["Un syndrome cinétique (hémisphérique, homolatéral)"], ["Un syndrome statique vermien", "Un syndrome vestibulaire central", "Un Parkinson"], "nm_compl"),
      q("c8", "def", "Peut-on avoir du statique et du cinétique chez le même patient ?", ["Oui"], ["Non, jamais", "Seulement chez l'enfant", "Seulement après un AVC"], "nm_cermsp"),
      q("c9", "def", "Terme à NE PAS utiliser :", ["« Hémiplégie cérébelleuse »"], ["« Ataxie cinétique »", "« Dysmétrie »", "« Adiadococinésie »"], "nm_compl"),
      q("c10", "def", "« Le patient cérébelleux est comme un ordinateur qui s'est réinitialisé » signifie :", ["Il doit réapprendre les modèles moteurs : objets du quotidien et répétition"], ["Il a perdu la mémoire", "Il est dément", "Il n'a besoin d'aucune rééducation"], "nm_c2703"),
      q("c11", "diff", "Romberg du cérébelleux :", ["Négatif : instable dès les yeux ouverts, pas d'aggravation yeux fermés"], ["Positif avec chute immédiate", "Positif latéralisé après latence", "Impossible à faire"], "nm_m1"),
      q("c12", "diff", "Doigt-nez : dysmétrie présente yeux ouverts et fermés :", ["Cérébelleux"], ["Ataxie sensitive", "Vestibulaire", "Parkinson"], "nm_compl", "Ataxie sensitive : corrigée par la vue."),
      q("c13", "diff", "Tests dynamiques (tandem, étoile, Fukuda) chez le cérébelleux :", ["Troubles dès le début, peu majorés yeux fermés, non latéralisés"], ["Déviation progressive du côté lésé yeux fermés", "Normaux", "Améliorés yeux fermés"], "nm_b1003"),
      q("c14", "diff", "Direction des chutes du cérébelleux :", ["Dans tous les sens"], ["Toujours du côté de la lésion", "Toujours en arrière", "Jamais de chute"], "nm_b1128"),
      q("c15", "diff", "Marche talonnante majorée dans l'obscurité :", ["Ataxie sensitive"], ["Cérébelleux", "Parkinson", "Vestibulaire"], "nm_m2"),
      q("c16", "diff", "Signe présent chez le cérébelleux mais PAS chez le parkinsonien :", ["Mouvements de rattrapage avec bras écartés"], ["Tremblement de repos", "Rigidité en roue dentée", "Micrographie"], "nm_compl"),
      q("c17", "diff", "Écriture cérébelleuse :", ["Grande, irrégulière, jambages démesurés"], ["Micrographie", "Normale", "En miroir"], "nm_glob"),
      q("c18", "diff", "Test de fatigabilité cérébelleuse :", ["Serrer la main 3-4 fois : de moins en moins fort, récupération après 2 min de repos"], ["Testing unique 5/5", "Romberg", "Pique-touche"], "nm_m1"),
      q("c19", "diff", "« Le testing universel ne mettra pas en évidence la faiblesse d'un cérébelleux » car :", ["La force fluctue d'un essai à l'autre (retard et irrégularité)"], ["Il n'a jamais de faiblesse", "Le testing est interdit", "Il est spastique"], "nm_l1910"),
      q("c20", "diff", "La dysarthrie cérébelleuse est :", ["Scandée, explosive, irrégulière"], ["Lente, monocorde, peu audible", "Absente", "Nasonnée"], "nm_compl"),
      q("c21", "anam", "Question « à poser ABSOLUMENT » chez le cérébelleux (27/03/2025) :", ["La distance de marche"], ["Le groupe sanguin", "La latéralité", "Le nombre de frères et sœurs"], "nm_c2703"),
      q("c22", "anam", "Chutes en fin de journée chez M. D. : à relier à :", ["Une fatigue attentionnelle"], ["Une hypoglycémie certaine", "La spasticité", "Un Parkinson confirmé"], "nm_c2003"),
      q("c23", "anam", "Questions utiles chez le cérébelleux (plusieurs réponses) :", ["Déglutition", "Ce qui l'oblige à s'arrêter de marcher", "Chutes et relevé"], ["Date des dernières règles sans raison"], "nm_l1910"),
      q("c24", "anam", "Formulation conseillée pour l'âge :", ["« Puis-je vous demander votre âge ? »"], ["« Vous avez quel âge ? »", "« T'as quel âge ? »", "Ne jamais le demander"], "nm_c2003"),
      q("c25", "anam", "Réponses très brèves du patient : deux hypothèses ?", ["Personnalité ou dysarthrie"], ["Démence ou surdité certaines", "Mauvaise volonté ou ennui", "Aphasie de Broca ou de Wernicke"], "nm_c2003"),
      q("c26", "bilans", "Bilan articulaire chez un cérébelleux pur :", ["En général non, sauf patient raide, âgé, immobile, chuteur ou diagnostic flou (cervicales surtout)"], ["Toujours complet en actif", "Toujours au goniomètre de toutes les articulations", "Interdit"], "nm_c2703"),
      q("c27", "bilans", "Pourquoi tester les cervicales du cérébelleux raide ?", ["Elles aident à l'équilibre (mouvements de tête) et sont souvent sous tension"], ["Pour chercher une roue dentée", "Pour coter la spasticité", "Pour diagnostiquer un AVC"], "nm_l1910"),
      q("c28", "bilans", "MMSE chez le cérébelleux :", ["Pas nécessaire : des questions d'orientation suffisent (sauf patient âgé ou pathologie mixte)"], ["Toujours obligatoire", "Remplace le doigt-nez", "Uniquement chez l'enfant"], "nm_c2703"),
      q("c29", "bilans", "Cutané-trophique chez M. D. :", ["Lui demander s'il a des bleus suffit : on lui fait confiance"], ["Le déshabiller entièrement", "Le faire en premier", "Inutile de demander"], "nm_c2703"),
      q("c30", "bilans", "Test d'équilibre : erreur commise en pratique simulée :", ["Le patient était en appui sur la table (creux poplités)"], ["Le kiné était à côté", "Le test était fait yeux ouverts puis fermés", "On avait demandé la distance de marche"], "nm_c2703"),
      q("c31", "bilans", "Pour l'unipodal, où se place le kiné ?", ["Latéralement, à côté d'une table, sans laisser d'appui"], ["Devant, à 3 m", "En le collant contre un mur", "Derrière, assis"], "nm_l1910", "Contre un mur, les réactions d'équilibration sont bloquées."),
      q("c32", "bilans", "Le nombre de pas sur 14 m chez le cérébelleux :", ["Peu d'intérêt : il fait de grands et de petits pas"], ["Indispensable", "Seul bilan de marche", "Interdit"], "nm_c2703"),
      q("c33", "bilans", "Où évaluer finement la dysmétrie ?", ["Au membre supérieur (plus fin qu'au MI)"], ["Au tronc", "À la tête", "Au pied uniquement"], "nm_c2703"),
      q("c34", "bilans", "Adiadococinésie des MI :", ["Frotter les pieds comme sur un paillasson (assis)"], ["Monter un escalier", "Romberg", "Fukuda"], "nm_c2703"),
      q("c35", "bilans", "Équilibre anticipatoire testé chez M. D. :", ["Attraper une balle en le prévenant de la direction"], ["Le pousser par surprise", "Le faire tourner sur lui-même", "Fermer les yeux"], "nm_c2003"),
      q("c36", "bilans", "Équilibre compensatoire chez M. D. : comment ?", ["Il se penche en avant et le kiné le lâche d'un coup"], ["Il marche en arrière", "Il saute", "Il ferme les yeux assis"], "nm_c2003"),
      q("c37", "bilans", "Doigt-nez : pourquoi le faire d'abord lentement ?", ["Sinon on teste l'adiadococinésie"], ["Pour l'endormir", "Pour coter la force", "Ce n'est pas nécessaire"], "nm_m1"),
      q("c38", "bilans", "Stewart-Holmes : précaution pratique :", ["Faire les deux côtés en même temps et protéger le visage (il peut se frapper)"], ["Le faire yeux fermés debout sans protection", "Prévenir le patient du lâcher", "Ne tester que le côté sain"], "nm_b1017"),
      q("c39", "bilans", "Échelle de suivi de l'ataxie citée dans les cours :", ["SARA"], ["UPDRS", "EDSS", "Hoehn et Yahr"], "cr3"),
      q("c40", "bilans", "Score maximal de la SARA (complément hors cours) :", ["40"], ["10", "56", "100"], "nm_sara"),
      q("c41", "bilans", "Écriture : que demander ?", ["Une phrase (pas nom et prénom), barreaux d'échelle ou spirale"], ["Uniquement sa signature", "Rien, c'est l'ergo", "Un dessin libre"], "nm_m1", "Moins blessant pour le moral."),
      q("c42", "bilans", "Oculomoteur : directions à tester en plus de droite-gauche :", ["Haut-bas et diagonales"], ["Aucune", "Seulement vers le bas", "Uniquement yeux fermés"], "nm_c2003"),
      q("c43", "bilans", "Échelle d'équilibre recommandée chez M. D. :", ["Berg (items statiques et dynamiques)"], ["Glasgow", "Ashworth", "Barthel uniquement"], "nm_c2703"),
      q("c44", "bilans", "Bilan sensitif chez le cérébelleux pur :", ["Pas nécessaire"], ["Indispensable en premier", "Uniquement au diapason", "Remplace le Romberg"], "nm_cermsp"),
      q("c45", "bilans", "Ataxie importante : le plus difficile ?", ["Enfiler un fil dans une aiguille"], ["Porter un sac de 10 kg", "Rester couché", "Parler"], "nm_b1017"),
      q("c46", "bilans", "Test d'endurance cité (pratique simulée 2023) :", ["Lever de chaise 30 s, en se relevant complètement sans appui"], ["Course de 5 km", "Fukuda", "Pull test"], "nm_l1910"),
      q("c47", "obj", "Objectif de marche réaliste :", ["Permettre au patient de marcher même avec des défauts"], ["Obtenir une marche parfaite", "Réduire la base à celle d'un sujet sain", "Interdire la marche"], "nm_compl"),
      q("c48", "obj", "Marcher sur une ligne, pied devant l'autre, est utile si :", ["On veut le mettre en difficulté pour faire progresser sa marche"], ["Le déficit est fixé et l'objectif est fonctionnel", "Il a des vertiges intenses", "Jamais"], "nm_c2003"),
      q("c49", "princ", "Phase 1 de rééducation :", ["Ancrer au maximum avec des « béquilles » (vue, contacts, lestage, appuis)"], ["Déséquilibrer d'emblée", "Yeux fermés sur plan instable", "Repos complet"], "nm_c2703"),
      q("c50", "princ", "Phase 2 :", ["Enlever progressivement les béquilles et déséquilibrer"], ["Ajouter encore des appuis", "Arrêter la rééducation", "Immobiliser"], "nm_c2703"),
      q("c51", "princ", "Position du kiné pour le patient cérébelleux sévère :", ["Toujours à sa hauteur"], ["Debout au-dessus de lui", "Loin pour ne pas l'aider", "Derrière la porte"], "nm_c2703"),
      q("c52", "princ", "Poids du lestage au poignet cité :", ["500 g"], ["5 kg", "50 g", "2 kg"], "nm_compl"),
      q("c53", "princ", "Gilet lesté : environ :", ["10 % du poids du corps"], ["50 %", "1 %", "25 %"], "nm_b1128"),
      q("c54", "princ", "Lestage unilatéral :", ["Seulement du côté atteint"], ["Seulement du côté sain", "Des deux côtés toujours", "Jamais"], "nm_b1128"),
      q("c55", "princ", "Pourquoi le lestage aide ?", ["Il rend le mouvement plus grossier et augmente les afférences : moins de tremblement et de dysmétrie"], ["Il renforce la spasticité", "Il diminue la sensibilité", "Il fatigue volontairement"], "nm_b1128"),
      q("c56", "princ", "Le miroir chez le cérébelleux :", ["Utile pour la mise en station debout, moins en dynamique (perturbe)"], ["Indispensable à la marche rapide", "Toujours interdit", "Uniquement pour l'écriture"], "nm_b1128"),
      q("c57", "princ", "Pré-requis pour passer aux barres parallèles :", ["Station assise fonctionnelle sans appui, résistante aux mouvements de tête et des MS"], ["Marcher 100 m seul", "Monter 2 étages", "Romberg positif"], "nm_compl"),
      q("c58", "princ", "Si vertiges et nausées pendant les exercices :", ["Cacher l'œil du côté de la lésion"], ["Augmenter la vitesse", "Fermer les deux yeux et tourner", "Faire des demi-tours rapides"], "nm_b1017"),
      q("c59", "princ", "Intérêt du tapis roulant :", ["Environnement visuel fixe, MI en mouvement"], ["Il renforce le quadriceps", "Il supprime la dysmétrie", "Aucun"], "nm_b1017"),
      q("c60", "princ", "« Effet boule de neige » :", ["Stress et émotion majorent tremblement et dysarthrie : calmer, faire des pauses"], ["Le patient grossit", "La fatigue disparaît", "La spasticité augmente"], "nm_compl"),
      q("c61", "ms", "Comment choisir la taille du cerceau-cible ?", ["D'après le résultat du doigt-nez"], ["Au hasard", "D'après le Romberg", "Toujours le plus petit"], "nm_b1017"),
      q("c62", "ms", "Progression de la balle (plusieurs réponses) :", ["Lourde puis légère", "Grosse puis petite"], ["Légère puis lourde", "Petite puis grosse"], "nm_b1017"),
      q("c63", "ms", "Atteinte unilatérale : membres à faire travailler :", ["Les deux (coordination bimanuelle)"], ["Uniquement l'atteint", "Uniquement le sain", "Aucun"], "nm_b1017"),
      q("c64", "ms", "Labyrinthe au tableau : s'appuyer sur le marqueur :", ["Stabilise et réduit l'hypermétrie"], ["Augmente les oscillations", "Est interdit", "Teste la sensibilité"], "nm_l1210s"),
      q("c65", "ms", "Plus difficile au labyrinthe :", ["Tracer avec un bâton à distance"], ["Appuyer fort sur le marqueur", "Voies très larges", "Pas de virage"], "nm_l1210s"),
      q("c66", "ms", "Bâton à repères avec « stop » : symptôme travaillé :", ["Dyschronométrie"], ["Rigidité", "Spasticité", "Négligence"], "nm_glob"),
      q("c67", "ms", "Ballon de Klein (assis dessus) pour un exercice MS cérébelleux :", ["Souvent trop compliqué"], ["Toujours idéal au début", "Obligatoire", "Sans risque"], "nm_b1017"),
      q("c68", "mi", "Patient qui arrive en marchant sans aide : par quoi commencer ?", ["Directement debout, versant statique d'abord"], ["Couché uniquement", "Course", "Marche yeux fermés"], "nm_l1210i"),
      q("c69", "mi", "Step : pied atteint qui vise la cible =", ["Travail de précision du pied atteint"], ["Travail d'équilibre sur l'atteint", "Travail respiratoire", "Rien"], "nm_l1611"),
      q("c70", "mi", "Augmenter la hauteur du step pour le pied qui monte :", ["Allonge le temps d'appui unipodal de l'autre jambe"], ["Rend l'exercice plus facile", "Ne change rien", "Supprime l'équilibre"], "nm_l1611"),
      q("c71", "mi", "Cibles au sol : ce qui rend plus difficile (plusieurs réponses) :", ["Croiser la ligne médiane", "Rapprocher les cibles"], ["Écarter les cibles et rester du même côté"], "nm_l1611"),
      q("c72", "mi", "Travail le « plus important » dans les barres :", ["Le demi-tour"], ["Le saut", "La course", "La marche yeux fermés d'emblée"], "nm_compl"),
      q("c73", "mi", "Progression de la marche dans les barres :", ["2 appuis → mains du kiné → bâton glissé → aucun appui"], ["Aucun appui → 2 appuis", "Bâton → 2 appuis → course", "Yeux fermés → yeux ouverts"], "nm_compl"),
      q("c74", "mi", "Empreintes de parcours chez le cérébelleux :", ["Peu utiles (risquent de le mettre en échec), sauf pour la dysmétrie au passage d'obstacle"], ["Indispensables partout", "Interdites même pour la dysmétrie", "Uniquement pour le Parkinson"], "nm_b1128"),
      q("c75", "mi", "Oscillation trop forte du MI pendant un exercice de cible :", ["Lest ou feuille sous le pied (frottement)"], ["Augmenter la vitesse", "Fermer les yeux", "Supprimer le kiné"], "nm_l2311c"),
      q("c76", "mi", "Ce que M. D. aurait aimé travailler :", ["Monter et descendre une marche, enjamber des obstacles un peu hauts"], ["Rester assis", "Courir 10 km", "La sensibilité"], "nm_c2003"),
      q("c77", "frenkel", "Les exercices de Frenkel reposent sur (complément hors cours) :", ["Des mouvements lents, précis, répétés, contrôlés par la vue"], ["Des mouvements balistiques rapides", "Le renforcement maximal", "L'immobilisation"], "nm_frk"),
      q("c78", "frenkel", "Progression de Frenkel :", ["Couché → assis → debout → marche"], ["Marche → couché", "Debout → couché → course", "Uniquement assis"], "nm_frk"),
      q("c79", "jury", "Prescription « suspicion de Parkinson » chez un ataxique :", ["Garder un regard critique sur le diagnostic"], ["L'appliquer sans réfléchir", "Refuser le patient", "Faire un bilan respiratoire seulement"], "nm_c2003"),
      q("c80", "jury", "Kiné respiratoire chez M. D. :", ["Non, car il la travaille avec la logopède"], ["Oui, en priorité absolue", "Interdite chez le cérébelleux", "Toujours à faire en premier"], "nm_c2003")
    ],
    patients: [
      { id: "nm_pc1", nom: "M. D., 73 ans · ataxie cérébelleuse idiopathique évolutive (pratique simulée 20/03/2025)", origine: "cours", src: "nm_c2003", desc: "Ancien professeur d'économie ; canne à l'extérieur depuis 1 an ; chutes en arrière en fin de journée ; jambes lourdes EN 7 ; fatigue intellectuelle 7 ; écriture altérée depuis 10 ans ; tricycle.", attrs: { polygone: true, aide: "canne", aideCote: "D", dysarthrie: true, fatigue: true, anxiete: true, chute: true, douleurs: [{ zone: "molletD", type: "nociplastique", eva: 7 }, { zone: "molletG", type: "nociplastique", eva: 7 }] } },
      { id: "nm_pc2", nom: "Homme 72 ans · ataxie cérébelleuse sans origine depuis 2 ans (pratique simulée 2023)", origine: "cours", src: "nm_l1910", desc: "1,80 m, 90 kg ; hypotension (vertiges) ; dernière chute à vélo il y a 15 jours ; très raide ; fatigue 2-3/10 avant, 4/10 après la séance.", attrs: { polygone: true, bras: "ecartes", fatigue: true, chute: true, vertige: true } },
      { id: "nm_pc3", nom: "Femme 41 ans · syndrome cérébelleux de SEP, tremblement intentionnel droit (cas d'entraînement)", origine: "invente", src: "nm_compl", desc: "Construit avec les données du cours : ataxie cinétique droite, dysarthrie, fatigue, marche avec base élargie sans aide.", attrs: { trembAction: "D", polygone: true, dysarthrie: true, nystagmus: true, fatigue: true } }
    ],
    cas: [
      { id: "nm_cc1", origine: "cours", src: ["nm_c2003", "nm_c2703"], patient: "nm_pc1", titre: "M. D., 73 ans : ataxie idiopathique, bilans et plan de traitement (20 et 27/03/2025)",
        fiche: "M. D., 73 ans, ancien professeur d'économie. Troubles de l'équilibre depuis 2-3 ans, gestes de moins en moins précis, chutes répétées à vélo. Prescription : « trouble de l'équilibre avec suspicion de Parkinson ». Le neurologue parle d'ataxie idiopathique, évolutive, aggravée depuis 1 an. (L'anamnèse détaillée est aussi dans la fiche « AVC cérébelleux ».)",
        etapes: [
          { type: "anamnese", titre: "Compléments d'anamnèse", consigne: "Choisis les questions à ajouter, dans l'ordre.", items: [
            A("Quelle distance pouvez-vous marcher ? Qu'est-ce qui vous arrête ?", 1, "À demander absolument (pas posée en pratique simulée)."),
            A("Comment marchiez-vous avant ? L'évolution est-elle rapide ?", 1, "Aggravation nette depuis 1 an ; vue et élocution qui baissent progressivement."),
            A("Traitement ?", 2, "Aucun médicament ; électrostimulation du cervelet ; kiné 2 fois par semaine depuis 5 ans ; kiné vestibulaire antérieure."),
            A("Prenez-vous des antidouleurs ? Pour quelle douleur ?", 2, "Jambes lourdes qui augmentent dans la journée."),
            A("Quelque chose vous empêche-t-il de conduire ?", 2, "Une « crispation des muscles » : problème surajouté à investiguer."),
            A("Quel est votre plat préféré ?", 3, "Inutile.")] },
          { type: "bilans", titre: "Bilans", consigne: "Choisis les bilans pertinents, dans l'ordre.", ordre: ["Fatigue", "Douleur", "Articulaire (cervicales surtout)", "Équilibre statique, anticipatoire et compensatoire", "Coordination", "Oculomoteur", "Fonctionnel : Berg, préhension fine, écriture", "Marche (avant, arrière, arrêts, demi-tours)"], items: [
            B("Fatigue", "Soir EN 7, à la marche EN 7, plutôt intellectuelle (attention) ; pas de sieste.", true),
            B("Douleur", "Jambes lourdes EN 7, augmentant dans la journée ; à préciser (ce qui majore, soulage).", true),
            B("Articulaire (cervicales surtout)", "À faire : âge et diagnostic imprécis ; on s'attend à des limitations.", true),
            B("Équilibre statique, anticipatoire et compensatoire", "Assis et debout : tient aux poussées ; unipodal < 3 s des deux côtés ; compensatoire : se rattrape devant et à gauche, chute à droite.", true, ["romberg"]),
            B("Coordination", "Doigt-nez sans tremblement ; marionnettes ; talon-genou assis gauche puis droit, se corrige en semi-assis ; paillasson.", true, ["doigtNez", "marionnettes", "talonGenou"]),
            B("Oculomoteur", "Poursuite du crayon OK, fixation tête qui bouge OK ; pas de nystagmus horizontal ; atteinte oculomotrice probable à intégrer aux exercices.", true),
            B("Fonctionnel : Berg, préhension fine, écriture", "Berg recommandé ; préhension fine à tester (ataxie des gestes fins) ; écriture altérée.", true, ["berg", "nm_sara"]),
            B("Marche (avant, arrière, arrêts, demi-tours)", "Pas de déséquilibre particulier sans canne en ligne droite ; il fallait le faire marcher en arrière.", true),
            B("Testing (TU)", "Pas d'intérêt.", false, ["tu"]),
            B("Nombre de pas sur 14 m", "Peu d'intérêt (pas irréguliers) ; préférer le temps d'appui unipodal et la symétrie du pas.", false, ["nm_14m"]),
            B("MMSE et Hamilton", "Pas nécessaires : orientation vérifiée par questions.", false, ["mmse"])] },
          { type: "choix", titre: "Objectifs", consigne: "Coche les objectifs justes.", src: "nm_c2003", items: [
            C("Gagner en équilibre (unipodal, réactions compensatoires vers la droite)", true), C("Rendre la marche plus souple et sûre (demi-tours, marche arrière, obstacles, marche)", true),
            C("Améliorer la précision des gestes fins", true), C("Gérer la fatigue attentionnelle et la double tâche", true), C("Prévenir les chutes", true),
            C("Réduire sa base de sustentation à celle d'un sujet sain", false, "On l'autonomise avec sa base élargie.")] },
          { type: "choix", titre: "Traitement", consigne: "Coche les exercices proposés ou validés.", src: "nm_c2703", items: [
            C("Passer au-dessus de marquages (avec une petite hauteur), marche arrière, slalom, marche latérale", true),
            C("Couleurs sur la table : le kiné annonce l'ordre, le patient pointe", true),
            C("Pince pouce-index pour ranger de petits objets dans un pot", true),
            C("Balle lestée posée sur un cône → balle légère → petite balle dans les trous du cône, dos décollé du dossier", true),
            C("Parcours : cônes et obstacle, cercle au mur avec balle lestée puis légère, demi-tour, retour, pause dans le cerceau", true),
            C("Mobilisations (triple flexion, rotations de hanche), étirements des adducteurs et des ischio-jambiers", true),
            C("Alterner exercices physiques et cognitifs", true),
            C("Une séance entière de doigt-nez yeux fermés sans pause", false, "Fatigue attentionnelle : alterner, varier, progresser.")] },
          { type: "lecture", titre: "Principe retenu par les profs", html: "<p>Deux phases : ancrer avec un maximum de béquilles, puis les enlever et déséquilibrer. Toujours un regard critique sur le diagnostic (Parkinson ? crispation surajoutée ?). Intégrer l'oculomoteur aux exercices. Faire un Berg.</p>" }] },

      { id: "nm_cc2", origine: "cours", src: ["nm_l1910"], patient: "nm_pc2", titre: "Ataxie cérébelleuse sans origine, 72 ans (pratique simulée 2023)",
        fiche: "Monsieur de 72 ans, ataxie cérébelleuse sans origine depuis 2 ans ; professeur d'économie ; ATCD appendicite, hypotension (vertiges) ; quelques chutes, la dernière à vélo il y a 15 jours, se relève avec un support ; maison à étage ; douche sur siège avec l'épouse présente ; conduit ; tricycle ; n'ose plus se pencher au jardin. Objectifs : stabilité, concentration, demi-tours, se lever.",
        etapes: [
          { type: "bilans", titre: "Bilans", consigne: "Choisis les bilans utiles, dans l'ordre.", ordre: ["Fatigue", "Articulaire cervical", "Transferts", "Équilibre", "Marche", "Endurance (lever de chaise 30 s)", "Coordination et préhension"], items: [
            B("Fatigue", "2-3/10 avant la séance, 4/10 après ; la concentration le fatigue énormément.", true),
            B("Articulaire cervical", "Très raide : tester la colonne cervicale (aide à l'équilibre) au maximum des amplitudes.", true),
            B("Transferts", "Assis-debout, couché-assis, DD-DL ; relevé du sol plus tard.", true),
            B("Équilibre", "Pieds rapprochés, un pied devant l'autre, unipodal à côté d'une table (kiné latéral), Berg, step.", true, ["berg"]),
            B("Marche", "Ébrieuse, sur le « qui-vive », base élargie, rattrapages, perte du ballant, difficultés aux changements de direction ; plusieurs allers-retours.", true),
            B("Endurance (lever de chaise 30 s)", "Se relever complètement, sans appui sur la table.", true),
            B("Coordination et préhension", "Doigt-nez, marionnettes plus vite, paillasson, talon-genou avec repères (hypermétrie), cônes à empiler, bic dans les trous du cône, écriture.", true, ["doigtNez", "talonGenou"]),
            B("Douleur", "Aucune : pas de bilan détaillé.", false),
            B("Testing analytique", "Fluctuant, ne montrera pas une faiblesse légère.", false, ["tu"])] },
          { type: "lecture", titre: "À retenir", html: "<p>Même patient standardisé que M. D. (2025), avec des détails différents selon l'année : ne mélange pas les données. Investiguer la déglutition. Ne pas le mettre contre un mur pour l'équilibre. La section « Traitement » de ce CR est vide : utilise les exercices de la fiche.</p>" }] },

      { id: "nm_cc3", origine: "invente", src: ["nm_compl", "nm_b1017", "nm_c2703"], patient: "nm_pc3", titre: "Entraînement : syndrome cérébelleux de SEP, gêne pour écrire et se servir à boire (41 ans)",
        fiche: "Femme de 41 ans, SEP depuis 9 ans, dernière poussée cérébelleuse il y a 4 mois ; tremblement intentionnel du bras droit (dominant), renverse son verre ; marche sans aide avec base élargie, 800 m ; fatigue l'après-midi. Objectif : écrire et cuisiner.",
        etapes: [
          { type: "bilans", titre: "Bilans", consigne: "Choisis les bilans, dans l'ordre.", ordre: ["Fatigue", "Coordination MS (doigt-nez, bouteille)", "Préhension fine et écriture", "Équilibre debout", "Marche"], items: [
            B("Fatigue", "EVA 6/10 l'après-midi : séances le matin.", true),
            B("Coordination MS (doigt-nez, bouteille)", "Dysmétrie et tremblement intentionnel à droite, yeux ouverts et fermés ; renverse la bouteille légère.", true, ["doigtNez", "stewart"]),
            B("Préhension fine et écriture", "Nine Hole Peg droit lent ; écriture grande et irrégulière.", true, ["nhpt"]),
            B("Équilibre debout", "Romberg négatif ; tandem difficile ; Berg 48/56.", true, ["romberg", "berg"]),
            B("Marche", "Base élargie, arrêts imprécis ; 800 m.", true),
            B("Bilan Bobath", "Non adapté à l'ataxie.", false)] },
          { type: "choix", titre: "Traitement MS", consigne: "Coche les propositions justes.", src: "nm_b1017", items: [
            C("Lest de 500 g au poignet droit pour les tâches fines au début", true),
            C("Balle dans des cerceaux dont la taille est choisie d'après le doigt-nez, puis réduite", true),
            C("Gestes réels : verser de l'eau dans un verre lesté, puis léger", true),
            C("Labyrinthe au tableau en s'appuyant sur le marqueur, puis à distance", true),
            C("Travail bimanuel (main gauche qui stabilise, main droite qui saisit)", true),
            C("Séance l'après-midi pour profiter de la fatigue", false, "Fatigue = majoration des troubles ; préférer le matin.")] }] }
    ]
  };

  // ======================= FICHE 3 : SYNDROME VESTIBULAIRE =======================
  const vs = {
    id: "nm_vestibulaire", cell: "neuro", titre: "Syndrome vestibulaire : reconnaître, bilanter, rééduquer (ce que disent tes cours)", court: "Vestibulaire",
    statut: "Peu développé dans tes supports : sémiologie, tests (index, étoile, Fukuda, Romberg), tableau périphérique / central et quelques exercices. Les techniques spécifiques (manœuvres du VPPB, habituation, adaptation du réflexe vestibulo-oculaire, DHI) ne sont pas dans tes cours : signalées en fin de fiche, à compléter plus tard.",
    resume: [
      "<b>Vestibule</b> : organe de l'oreille interne qui renseigne sur la position et les accélérations de la tête ; ses infos passent par le nerf vestibulaire jusqu'aux noyaux du tronc et au cervelet (archéocérébellum).",
      "<b>Périphérique</b> (labyrinthe, nerf vestibulaire ; le plus fréquent) vs <b>central</b> (noyaux, tronc cérébral, cervelet : AVC, SEP, tumeur).",
      "<b>Signes</b> : vertiges (rotatoires, avec nausées, vomissements, sueurs), ataxie <b>purement statique</b>, nystagmus, déviation latéralisée.",
      "<b>Romberg positif, latéralisé, après un temps de latence</b> (≠ cérébelleux : négatif ; ≠ sensitif : chute immédiate, non latéralisée).",
      "<b>Tests</b> : index tendus (déviation lente du côté lésé), marche en étoile (yeux fermés, aller-retour), Fukuda (50 pas sur place yeux fermés : rotation > 45° ou déplacement > 1 m), nystagmus (nommé par sa phase rapide, battant du côté opposé à la lésion en périphérique).",
      "<b>Harmonieux en périphérique</b> : toutes les déviations (Romberg, index, marche) vont du même côté, celui de la lésion ; nystagmus horizonto-rotatoire vers le côté sain. <b>Dysharmonieux en central</b> : nystagmus multidirectionnel, vertical, déviations incohérentes, autres signes neuro.",
      "<b>Doigt-nez normal</b> (pas de dysmétrie) : élément clé contre un cérébelleux.",
      "<b>Bilans</b> : anamnèse des vertiges (déclencheurs, durée), chutes, anxiété (Covi, Hamilton), dépression (GDS chez l'âgé), équilibre (Berg, Romberg), marche, oculomoteur ; tonus, moteur et sensibilité seulement si central.",
      "<b>Rééducation (cours)</b> : sécurité, mouvements de tête assis puis debout, barres yeux ouverts puis fermés, guides tactiles ou empreintes pour marcher droit, escaliers en partant d'une marche ; progression vers l'autonomie."
    ],
    pro: [
      { id: "def", titre: "1. Définition, anatomie, causes", src: ["nm_m1", "nm_compl", "nm_fvest", "nm_b1003"], html: `
<p>Le <b>système vestibulaire</b> (canaux semi-circulaires : accélérations angulaires ; utricule et saccule : accélérations linéaires et gravité) informe sur la position et les mouvements de la tête. Avec la vue et la proprioception, il fait partie des trois entrées de l'équilibre. Le vestibulo-cervelet (archéocérébellum) en reçoit les infos.</p>
${T([["Périphérique", "Labyrinthe ou nerf vestibulaire (VIII)", "Le plus fréquent ; signes harmonieux ; vertiges intenses, nausées, parfois acouphènes ou baisse d'audition"], ["Central", "Noyaux vestibulaires, tronc cérébral, cervelet", "AVC du tronc (ex. Wallenberg), SEP, tumeur ; signes dysharmonieux, autres signes neurologiques"]], ["Type", "Siège", "Caractéristiques"])}
<p><i>Complément hors cours</i> : causes périphériques fréquentes : vertige positionnel paroxystique bénin (VPPB), névrite vestibulaire, maladie de Ménière. Pour l'atteinte du tronc, voir les fiches « Wallenberg » et « AVC du tronc ».</p>` },

      { id: "clin", titre: "2. Signes cliniques", src: ["nm_m1", "nm_compl", "nm_b1003", "nm_glob"], html: `
<ul>
<li><b>Vertiges</b> : illusion de mouvement (rotatoire le plus souvent), avec signes neurovégétatifs (nausées, vomissements, pâleur, sueurs) ; majorés par les mouvements de tête.</li>
<li><b>Ataxie purement statique</b> : déséquilibre en station debout et à la marche, sans trouble de la coordination des membres (doigt-nez normal).</li>
<li><b>Romberg</b> positif, <b>latéralisé</b> (chute du côté lésé), apparaissant après un <b>temps de latence</b> les yeux fermés.</li>
<li><b>Déviation des index</b> : bras tendus, yeux fermés, les index dévient lentement du côté lésé (répéter 3 fois).</li>
<li><b>Marche</b> : déviation du côté lésé ; yeux fermés, en aller-retour, trajectoire « en étoile ».</li>
<li><b>Nystagmus</b> : mouvement oculaire involontaire à deux phases (lente = vestibulaire, rapide = correction) ; il est nommé par sa phase rapide ; en périphérique, il bat du côté opposé à la lésion.</li>
<li>Signes auditifs (acouphènes, hypoacousie) possibles en périphérique.</li></ul>
<p><b>Trois types de Romberg à connaître</b> : cérébelleux (négatif : instable yeux ouverts, pas pire yeux fermés), sensitif / proprioceptif (positif : chute immédiate yeux fermés, non latéralisée), vestibulaire (positif : latéralisé, après latence).</p>
${W("Vignette gériatrique des cours : chez la personne âgée, un Romberg ou un test de marche douteux se <b>refait</b> (anxiété, fatigue, compréhension) avant de conclure.")}` },

      { id: "diff", titre: "3. Périphérique ou central ? Vestibulaire ou cérébelleux ?", src: ["nm_m1", "nm_compl", "nm_b1003"], html: `
${T([["Vertiges", "+++", "±"], ["Nausées, vomissements", "+++", "− (ou modérés)"], ["Acouphènes, hypoacousie", "Possibles (+++ si labyrinthe)", "−"], ["Nystagmus", "Horizonto-rotatoire, bat du côté opposé à la lésion, inhibé par la fixation", "Multidirectionnel, vertical, non inhibé"], ["Romberg", "Déviation du côté lésé, après latence", "Variable, rétropulsion"], ["Index", "Déviation horizontale du côté lésé", "Asymétrique, incohérente"], ["Marche", "Déviation du côté lésé", "Titube, ébrieuse"], ["Autres signes neurologiques", "−", "+++ (paires crâniennes, syndrome cérébelleux, déficit moteur ou sensitif)"]], ["Signe", "Périphérique (harmonieux)", "Central (dysharmonieux)"])}
<p><b>Vestibulaire vs cérébelleux</b> : le vestibulaire a des vertiges, un Romberg positif latéralisé, un doigt-nez normal et une ataxie statique pure ; le cérébelleux a un Romberg négatif, une dysmétrie, une adiadococinésie, une hypotonie, des chutes dans tous les sens. Détails dans la fiche « Cérébelleux (ataxie) ».</p>` },

      { id: "anam", titre: "4. Anamnèse et bilans", src: ["nm_compl", "nm_glob", "nm_b1003", "nm_m2"], html: `
<p><b>Anamnèse</b> : début (brutal, progressif), type de vertige, durée des crises (secondes, heures, jours), déclencheurs (se coucher, se tourner dans le lit, lever la tête), signes associés (nausées, audition, acouphènes), chutes, peur de tomber, restriction d'activités, conduite, traitement (anti-vertigineux), examens ORL, autres intervenants.</p>
${T([["Psycho-cognitif", "Anxiété (Covi), dépression (Hamilton ; GDS chez l'âgé)", "L'anxiété entretient les vertiges et l'évitement des mouvements"], ["Oculomoteur", "Nystagmus spontané, poursuite, fixation tête qui bouge", "Suivi et base d'exercices"], ["Équilibre", "Assis puis debout, Romberg, tandem, unipodal, Berg", "Quantifier, suivre"], ["Tests vestibulaires", "Index tendus (3 fois), marche en étoile, Fukuda", "Latéraliser"], ["Coordination", "Doigt-nez", "Normal : élimine un cérébelleux"], ["Marche", "Distance, déviation, demi-tours, TUG, 10 m", "Fonctionnel"], ["Tonus, moteur, sensibilité", "Seulement si atteinte centrale suspectée", "Pas d'intérêt en périphérique pur"]], ["Bilan", "Contenu", "Intérêt"])}` },

      { id: "ttt", titre: "5. Objectifs et rééducation (contenu de tes cours)", src: ["nm_compl", "nm_glob", "nm_b1003"], html: `
<p><b>Court terme</b> : sécuriser (chutes), diminuer l'appréhension, retrouver un équilibre assis puis debout avec mouvements de tête, transferts sûrs. <b>Long terme</b> : marche autonome droite, escaliers, reprise des activités (conduite, sorties).</p>
<ul>
<li><b>Assis</b> : mouvements de tête (oui, non, diagonales) lents puis plus rapides ; suivre un objet des yeux ; fixer un point en bougeant la tête.</li>
<li><b>Debout dans les barres</b> : yeux ouverts puis fermés, base réduite, mouvements de tête, transferts de poids.</li>
<li><b>Marche</b> : guides tactiles (barre, main sur un mur) puis empreintes ou ligne au sol pour marcher droit ; demi-tours ; marche en tournant la tête.</li>
<li><b>Escaliers</b> : en partant d'une seule marche (step), puis plusieurs.</li>
<li>Progression : yeux ouverts → fermés, sol stable → instable, lent → rapide, simple → double tâche. Rassurer, expliquer que les vertiges provoqués en séance sont attendus (complément hors cours : la répétition favorise la compensation centrale).</li></ul>` },

      { id: "manques", titre: "6. Ce qui manque dans tes supports (à voir plus tard)", src: ["nm_compl"], html: `
<p>Les notions suivantes ne figurent pas dans tes cours. Elles sont seulement listées ici, pour savoir qu'elles existent :</p><ul>
<li>Manœuvres de repositionnement du VPPB (Dix-Hallpike pour le diagnostic ; Epley, Sémont, Brandt-Daroff pour le traitement).</li>
<li>Exercices d'adaptation du réflexe vestibulo-oculaire (stabilisation du regard, « X1 / X2 »), d'habituation, de substitution.</li>
<li>Échelles spécifiques : Dizziness Handicap Inventory (DHI), vidéo-Head Impulse Test (vHIT), Head Shaking Test.</li>
<li>Délais de compensation et prise en charge selon la cause (névrite, Ménière, déficit bilatéral).</li></ul>
${W("Ne présente pas ces techniques à l'examen MSP sans les avoir revues avec tes profs : elles ne sont pas dans les supports.")}` }
    ],
    qcm: [
      q("v1", "def", "Le syndrome vestibulaire le plus fréquent est :", ["Périphérique"], ["Central", "Cortical", "Médullaire"], "nm_m1"),
      q("v2", "def", "Siège d'une atteinte vestibulaire périphérique (plusieurs réponses) :", ["Labyrinthe", "Nerf vestibulaire"], ["Noyaux du tronc", "Cortex moteur"], "nm_compl"),
      q("v3", "def", "Causes d'atteinte vestibulaire centrale (plusieurs réponses) :", ["AVC du tronc cérébral", "SEP"], ["Entorse de cheville", "Arthrose de hanche"], "nm_compl"),
      q("v4", "def", "Les trois entrées de l'équilibre :", ["Vue, vestibule, proprioception"], ["Ouïe, goût, odorat", "Vue, toucher thermique, odorat", "Cortex, moelle, muscle"], "nm_compl"),
      q("v5", "clin", "Type d'ataxie du vestibulaire :", ["Purement statique"], ["Cinétique", "Statique et cinétique avec dysmétrie", "Sensitive"], "nm_m1"),
      q("v6", "clin", "Signes neurovégétatifs accompagnant les vertiges (plusieurs réponses) :", ["Nausées", "Vomissements", "Sueurs"], ["Hypertonie"], "nm_compl"),
      q("v7", "clin", "Romberg vestibulaire :", ["Positif, latéralisé, après un temps de latence"], ["Négatif", "Positif avec chute immédiate non latéralisée", "Impossible yeux ouverts"], "nm_m1"),
      q("v8", "clin", "Index tendus yeux fermés : déviation :", ["Lente, du côté lésé"], ["Brusque, du côté sain", "Verticale vers le haut", "Aucune"], "nm_b1003"),
      q("v9", "clin", "Combien de fois répéter le test des index ?", ["3 fois"], ["1 fois", "10 fois", "Jamais"], "nm_b1003"),
      q("v10", "clin", "Un nystagmus est nommé d'après :", ["Sa phase rapide"], ["Sa phase lente", "L'œil le plus atteint", "La couleur de l'iris"], "nm_m1"),
      q("v11", "clin", "En vestibulaire périphérique, le nystagmus bat :", ["Du côté opposé à la lésion"], ["Du côté de la lésion", "Verticalement", "Dans toutes les directions"], "nm_compl"),
      q("v12", "clin", "Marche en étoile : principe :", ["Aller-retour de quelques pas yeux fermés : la trajectoire dévie et dessine une étoile"], ["Marcher vite sur une ligne yeux ouverts", "Courir en cercle", "Monter des escaliers"], "nm_b1003"),
      q("v13", "clin", "Fukuda : nombre de pas sur place (yeux fermés) :", ["50"], ["5", "10", "200"], "nm_fuk"),
      q("v14", "clin", "Fukuda positif si (plusieurs réponses) :", ["Rotation > 45°", "Déplacement > 1 m"], ["Rotation < 10°", "Patient yeux ouverts"], "nm_fuk"),
      q("v15", "clin", "Doigt-nez du vestibulaire :", ["Normal"], ["Dysmétrique", "Tremblant au repos", "Impossible"], "nm_m1"),
      q("v16", "clin", "Chez la personne âgée, Romberg douteux :", ["Refaire le test avant de conclure"], ["Conclure à une démence", "Ne jamais le refaire", "Faire un EMG"], "geria"),
      q("v17", "clin", "Romberg négatif (instable dès les yeux ouverts) :", ["Cérébelleux"], ["Vestibulaire", "Sensitif", "Normal"], "nm_m1"),
      q("v18", "clin", "Romberg positif, chute immédiate, non latéralisée :", ["Ataxie sensitive (proprioceptive)"], ["Vestibulaire", "Cérébelleux", "Parkinson"], "nm_m1"),
      q("v19", "diff", "Signes harmonieux (toutes les déviations du même côté) :", ["Périphérique"], ["Central", "Cérébelleux", "Parkinson"], "nm_compl"),
      q("v20", "diff", "Nystagmus vertical ou multidirectionnel :", ["Évoque une atteinte centrale"], ["Évoque un VPPB typique", "Est normal", "Évoque une entorse"], "nm_compl"),
      q("v21", "diff", "Acouphènes et hypoacousie orientent vers :", ["Une atteinte périphérique (labyrinthe)"], ["Une atteinte corticale", "Un Parkinson", "Une ataxie sensitive"], "nm_m1"),
      q("v22", "diff", "Signes neurologiques associés (paires crâniennes, déficit moteur) :", ["Central"], ["Périphérique", "Rien de particulier", "Psychogène"], "nm_m1"),
      q("v23", "diff", "Vertiges ± et nausées absentes, troubles marqués de la marche :", ["Plutôt central"], ["Plutôt périphérique", "Normal", "VPPB certain"], "nm_m1"),
      q("v24", "diff", "Ce qui distingue le vestibulaire du cérébelleux (plusieurs réponses) :", ["Vertiges", "Doigt-nez normal", "Romberg positif latéralisé"], ["Dysmétrie", "Adiadococinésie"], "nm_compl"),
      q("v25", "anam", "Déclencheurs à rechercher (plusieurs réponses) :", ["Se tourner dans le lit", "Lever la tête"], ["Manger épicé", "Écouter de la musique douce"], "nm_compl"),
      q("v26", "anam", "Échelle d'anxiété citée dans tes notes :", ["Covi"], ["Glasgow", "Ashworth", "Tinetti"], "nm_glob"),
      q("v27", "anam", "Tonus, moteur et sensibilité chez un vestibulaire :", ["Seulement si une atteinte centrale est suspectée"], ["Toujours en premier", "Jamais, même si AVC", "Uniquement à la sortie"], "nm_compl"),
      q("v28", "anam", "Pourquoi évaluer l'anxiété ?", ["Elle entretient les vertiges et l'évitement des mouvements"], ["Pour poser le diagnostic ORL", "Elle n'a aucun lien", "Pour coter le Fukuda"], "nm_compl"),
      q("v29", "anam", "Chez le sujet âgé dépressif, échelle de dépression adaptée :", ["GDS (Geriatric Depression Scale)"], ["UPDRS", "SARA", "MAS"], "nm_glob"),
      q("v30", "ttt", "Premier niveau de travail des mouvements de tête :", ["Assis, lentement"], ["Debout yeux fermés sur mousse", "En courant", "Sur un trampoline"], "nm_compl"),
      q("v31", "ttt", "Pour aider à marcher droit (cours) :", ["Guides tactiles puis empreintes ou ligne au sol"], ["Marcher les yeux fermés d'emblée", "Tourner sur soi", "Courir"], "nm_glob"),
      q("v32", "ttt", "Escaliers chez le vestibulaire :", ["Commencer par une seule marche (step)"], ["Commencer par 3 étages", "Interdits à vie", "Uniquement en descente rapide"], "nm_compl"),
      q("v33", "ttt", "Progression logique (plusieurs réponses) :", ["Yeux ouverts → yeux fermés", "Sol stable → instable"], ["Rapide → lent", "Double tâche → simple tâche"], "nm_compl"),
      q("v34", "ttt", "Vertiges provoqués par les exercices (complément hors cours) :", ["Attendus ; la répétition favorise la compensation centrale"], ["Signe d'aggravation obligatoire : arrêter définitivement", "Impossibles", "Signe de cérébelleux"], "nm_compl"),
      q("v35", "manques", "Manœuvre de traitement du VPPB (hors cours) :", ["Epley"], ["Lasègue", "Stewart-Holmes", "Pull test"], "nm_compl"),
      q("v36", "manques", "Le DHI est :", ["Un questionnaire de handicap lié aux vertiges (hors cours)"], ["Un test de force", "Un test de sensibilité", "Une échelle de Parkinson"], "nm_compl")
    ],
    patients: [
      { id: "nm_pv1", nom: "Femme 58 ans · névrite vestibulaire gauche J+10 (cas d'entraînement)", origine: "invente", src: "nm_compl", desc: "Vertiges rotatoires et vomissements les premiers jours ; marche en déviant à gauche ; peur de sortir.", attrs: { vertige: true, nystagmus: true, anxiete: true, polygone: true } },
      { id: "nm_pv2", nom: "Homme 66 ans · syndrome vestibulaire central après AVC du tronc (cas d'entraînement)", origine: "invente", src: "nm_compl", desc: "Vertiges modérés, nystagmus multidirectionnel, dysarthrie, troubles de la déglutition, marche titubante avec déambulateur.", attrs: { vertige: true, nystagmus: true, dysarthrie: true, deglut: true, aide: "deamb", chute: true } }
    ],
    cas: [
      { id: "nm_cv1", origine: "invente", src: ["nm_compl", "nm_b1003", "nm_m1"], patient: "nm_pv1", titre: "Entraînement : névrite vestibulaire gauche (58 ans)",
        fiche: "Femme de 58 ans, secrétaire. Il y a 10 jours, vertige rotatoire brutal avec vomissements pendant 2 jours, sans baisse d'audition. Diagnostic ORL : névrite vestibulaire gauche. Elle marche seule mais dévie à gauche et n'ose plus tourner la tête ni sortir.",
        etapes: [
          { type: "anamnese", titre: "Anamnèse", consigne: "Choisis les questions utiles, dans l'ordre.", items: [
            A("Quand et comment les vertiges ont-ils commencé ?", 1, "Brutalement, au réveil, il y a 10 jours."),
            A("Qu'est-ce qui les déclenche aujourd'hui ?", 1, "Tourner la tête vite, se retourner dans le lit."),
            A("Avez-vous des acouphènes ou une baisse d'audition ?", 1, "Non."),
            A("Êtes-vous tombée ?", 1, "Non, mais je me tiens aux murs."),
            A("Que n'osez-vous plus faire ?", 2, "Sortir seule, conduire, faire les courses."),
            A("Quel est votre signe astrologique ?", 3, "Inutile.")] },
          { type: "bilans", titre: "Bilans", consigne: "Choisis les bilans, dans l'ordre.", ordre: ["Anxiété (Covi)", "Oculomoteur et nystagmus", "Romberg", "Index tendus", "Fukuda", "Doigt-nez", "Équilibre (Berg) et marche"], items: [
            B("Anxiété (Covi)", "Anxiété modérée, évitement des mouvements.", true),
            B("Oculomoteur et nystagmus", "Nystagmus horizontal battant à droite (côté sain), atténué par la fixation.", true),
            B("Romberg", "Positif après quelques secondes, chute vers la gauche.", true, ["romberg"]),
            B("Index tendus", "Déviation lente des deux index vers la gauche, 3 essais concordants.", true, ["nm_index"]),
            B("Fukuda", "Rotation de 60° vers la gauche en 50 pas.", true, ["nm_fukuda"]),
            B("Doigt-nez", "Normal des deux côtés.", true, ["doigtNez"]),
            B("Équilibre (Berg) et marche", "Berg 46/56 ; marche déviée à gauche, ralentie aux demi-tours.", true, ["berg", "tug"]),
            B("Ashworth", "Pas d'atteinte centrale : inutile.", false, ["mas"]),
            B("Testing analytique", "Inutile en périphérique pur.", false, ["tu"])] },
          { type: "choix", titre: "Interprétation et traitement", consigne: "Coche les propositions justes.", src: "nm_m1", items: [
            C("Syndrome harmonieux : toutes les déviations vers la gauche, côté lésé", true),
            C("Mouvements de tête assis, lents puis plus rapides, en fixant un point", true),
            C("Barres parallèles yeux ouverts puis fermés, base réduite", true),
            C("Marche le long d'un guide tactile puis sur une ligne, demi-tours", true),
            C("Rassurer et expliquer que les vertiges provoqués sont attendus", true),
            C("Repos strict et éviter tout mouvement de tête", false, "L'évitement entretient le handicap (complément hors cours).")] }] },

      { id: "nm_cv2", origine: "invente", src: ["nm_compl", "nm_m1"], patient: "nm_pv2", titre: "Entraînement : vestibulaire central après AVC du tronc (66 ans)",
        fiche: "Homme de 66 ans, AVC du tronc cérébral il y a 3 semaines. Vertiges modérés, nystagmus qui change de direction selon le regard, dysarthrie, fausses routes, marche titubante avec déambulateur.",
        etapes: [
          { type: "choix", titre: "Raisonnement", consigne: "Coche les affirmations justes.", src: "nm_m1", items: [
            C("Le nystagmus multidirectionnel et les signes associés orientent vers une atteinte centrale", true),
            C("Tonus, moteur et sensibilité doivent être bilantés", true),
            C("La déglutition est à surveiller (fausses routes)", true),
            C("Il faut aussi chercher un syndrome cérébelleux (doigt-nez, talon-genou)", true),
            C("Les signes sont harmonieux comme dans une névrite", false, "Central = dysharmonieux."),
            C("Une manœuvre d'Epley est le traitement de première intention", false, "Réservée au VPPB, et hors de tes cours.")] },
          { type: "lecture", titre: "Renvoi", html: "<p>Pour la prise en charge globale de l'AVC du tronc (Wallenberg, paires crâniennes, déglutition), voir les fiches « Wallenberg » et « AVC du tronc ».</p>" }] }
    ]
  };

  // ======================= ENREGISTREMENT =======================
  const NEWF = [pk, ce, vs];
  for (const p of NEWF) M.PATHOS[p.id] = p;
  const NC0 = M.CELLS.find(c => c.id === "neuro");
  if (NC0) {
    for (const p of NEWF) if (!NC0.pathos.includes(p.id)) NC0.pathos.push(p.id);
    NC0.bientot = (NC0.bientot || []).filter(x => !/Parkinson/i.test(x));
  }

  // ======================= ENRICHISSEMENT « AVC CÉRÉBELLEUX » (cas vasculaires des CR) =======================
  const CV = M.PATHOS["avc-cerebelleux"];
  if (CV) {
    CV.pro.push({ id: "nm_renvoi", titre: "Pour aller plus loin : ataxies non vasculaires et exercices détaillés", src: ["nm_cermsp"], html: `<p>Bilans pratiques détaillés, deux phases de rééducation (ancrer puis enlever les béquilles), exercices MS et MI, lestage et Frenkel (hors cours) : voir la fiche <b>« Cérébelleux (ataxie) »</b>. Le cas de M. D. (73 ans) y est repris en entier : son ataxie est idiopathique, pas vasculaire.</p>` });
    CV.patients.push(
      { id: "nm_pcv1", nom: "Homme 60 ans · AVC cérébelleux droit à 3-4 semaines, jardinier très actif (CR 28/11/2024, 16/11 et 23/11)", origine: "cours", src: "nm_b1128", desc: "Marche sans aide à domicile mais s'accroche à tout ; légère ataxie cinétique droite, gestes fins très difficiles ; tient debout au bord du lit ou entre les barres, base élargie.", attrs: { polygone: true, trembAction: "D", bras: "ecartes" } },
      { id: "nm_pcv2", nom: "Homme 50 ans · AVC cérébelleux sévère, se cramponne assis (correction 27/03/2025, groupe 1)", origine: "cours", src: "nm_c2703", desc: "Patient au lit ; problème d'équilibre plutôt que moteur ; objectif : de la station assise vers la station debout.", attrs: { anxiete: true, nystagmus: true, fatigue: true } }
    );
    CV.cas.push(
      { id: "nm_ccv1", origine: "cours", src: ["nm_b1128", "nm_l1611", "nm_l2311c"], patient: "nm_pcv1", titre: "AVC cérébelleux à 3-4 semaines, 60 ans : équilibre et gestes fins",
        fiche: "Homme de 60 ans, très actif (conduite, jardinage intensif, gros bricolage, randonnées avec son épouse). AVC cérébelleux il y a 3 à 4 semaines, arrive au centre de rééducation. Autonome (s'habille, se lave, mange) mais gestes fins très compliqués ; légère ataxie cinétique droite ; équilibre assis en train de récupérer ; debout avec appui, base élargie ; pas de chute.",
        etapes: [
          { type: "choix", titre: "Exercices d'équilibre et de MI (16/11 et 23/11)", consigne: "Coche les exercices proposés et validés.", src: "nm_l1611", items: [
            C("Step : le pied atteint vise la cible (précision), puis le pied sain vise (équilibre sur l'atteint)", true),
            C("Augmenter la hauteur du step pour allonger l'appui unipodal", true),
            C("Cibles au sol de plus en plus proches et croisant la ligne médiane", true),
            C("Lest ou feuille sous le pied si l'oscillation est trop forte", true),
            C("Barres parallèles : 2 appuis, puis mains du kiné, puis bâton glissé, puis sans appui ; demi-tours", true),
            C("Empreintes partout pour imposer une base étroite", false, "Peu utiles chez le cérébelleux ; sa base élargie lui permet de marcher.")] },
          { type: "choix", titre: "Gestes fins (MS)", consigne: "Coche les propositions justes.", src: "nm_b1128", items: [
            C("Balle dans des cerceaux, lourde puis légère, grosse puis petite", true),
            C("Lest de 500 g au poignet droit seulement", true),
            C("Objets du quotidien (bouteille, cartes, outils de jardin)", true),
            C("Travailler les deux mains", true),
            C("Lest des deux poignets alors que l'atteinte est unilatérale", false, "Lestage du côté atteint seulement.")] }] },

      { id: "nm_ccv2", origine: "cours", src: ["nm_c2703"], patient: "nm_pcv2", titre: "AVC cérébelleux sévère, 50 ans : de l'assis vers le debout (groupe 1, 27/03/2025)",
        fiche: "Homme de 50 ans, AVC cérébelleux sévère, au lit. Il se cramponne très fort dès qu'on l'assoit. Le problème n'est pas moteur mais d'équilibre.",
        etapes: [
          { type: "choix", titre: "Progression", consigne: "Coche ce que les profs ont validé.", src: "nm_c2703", items: [
            C("Redresser le dossier petit à petit jusqu'à 90°", true),
            C("Transfert sécurisé vers l'assis bord de lit (on le tient)", true),
            C("Ancrer : point fixe, miroir devant, contacts (bloquer les genoux), lestage, encouragements", true),
            C("Puis retirer un appui de main, lever une jambe, bouger la tête, fermer les yeux", true),
            C("Kiné toujours à sa hauteur ; 4 pattes et table Bobath avant le debout", true),
            C("Le mettre debout sans appui dès la première séance", false, "Station assise fonctionnelle d'abord.")] }] }
    );
  }

  // ======================= REMARQUES =======================
  (M.REMARQUES = M.REMARQUES || []).push(
    { g: "Contradictions entre supports", t: "Hoehn et Yahr : stade II", s: "nm_hy", txt: "Certains supports définissent le stade II comme une atteinte à prédominance unilatérale. Dans l'échelle d'origine, le stade II est une atteinte bilatérale sans trouble de l'équilibre (le stade I est unilatéral). Retiens la version d'origine et signale l'autre si on te la demande." },
    { g: "Contradictions entre supports", t: "Hoehn et Yahr : stade III « autonome » ou « perte d'autonomie » ?", s: "nm_fpk", txt: "Un support dit que le patient est encore autonome au stade III, un autre parle de début de perte d'autonomie. Dans l'échelle, le stade III associe instabilité posturale et indépendance physique conservée ; la dépendance apparaît au stade IV." },
    { g: "Erreurs repérées", t: "Test des 14 m : vitesse calculée", s: "nm_pkmsp", txt: "Une vitesse de 4,03 km/h est calculée sur 14 m alors que seuls les 10 m centraux sont chronométrés. La vitesse doit se calculer sur la distance chronométrée (10 m / temps)." },
    { g: "À vérifier avec tes profs", t: "TUG : « norme 20-30 s »", s: "tug", txt: "Une note donne 20-30 s comme norme du TUG. Le seuil habituel de risque de chute est autour de 13,5 s (normal < 10 s, > 20 s = mobilité très réduite). Demande quel seuil citer." },
    { g: "Contradictions entre supports", t: "Échelle de Hamilton en kiné", s: "nm_glob", txt: "Un CR recommande l'Hamilton, un autre dit qu'on ne la fait « jamais en kiné ». À clarifier : en pratique, une échelle d'anxiété ou de dépression brève (Covi, GDS) est plus réaliste." },
    { g: "Contradictions entre supports", t: "Bilan articulaire Parkinson : actif ou passif ?", s: "nm_pkmsp", txt: "Les supports demandent tantôt un articulaire actif, tantôt passif couplé au tonus. Le passif permet d'apprécier la rigidité ; l'actif renseigne sur l'akinésie et la fonction. Justifie ton choix à l'oral." },
    { g: "Erreurs repérées", t: "Stewart-Holmes cité pour le tonus du parkinsonien", s: "nm_glob", txt: "Le Stewart-Holmes recherche l'hypotonie et l'asynergie cérébelleuses ; il n'a pas sa place dans le bilan du tonus d'un Parkinson (rigidité plastique, roue dentée)." },
    { g: "Erreurs repérées", t: "« Hypertonie élastique » chez le parkinsonien", s: "nm_glob", txt: "L'hypertonie élastique (qui revient comme un ressort, vitesse-dépendante) est pyramidale (spasticité). Le parkinsonien a une hypertonie plastique (tuyau de plomb, roue dentée)." },
    { g: "Erreurs repérées", t: "« ROT pendulaires » et « hypotonie » dans l'extrapyramidal", s: "nm_glob", txt: "Des notes associent ROT pendulaires et hypotonie au syndrome extrapyramidal : ce sont des signes cérébelleux. Dans l'extrapyramidal, les ROT sont normaux et le tonus est augmenté (rigidité)." },
    { g: "Contradictions entre supports", t: "Indiçage : rythme imposé ou rythme du patient ?", s: "nm_cue", txt: "Un CR impose un rythme (métronome), un autre demande de partir du rythme propre du patient. Les deux se combinent : on part de la cadence spontanée et on l'augmente progressivement (complément hors cours)." },
    { g: "Contradictions entre supports", t: "Empreintes au sol", s: "nm_b1128", txt: "Les empreintes sont recommandées chez le parkinsonien (allonger le pas) et pour marcher droit en vestibulaire, mais jugées peu utiles chez le cérébelleux, sauf pour la dysmétrie au passage d'obstacle. Ne généralise pas d'une pathologie à l'autre." },
    { g: "Contradictions entre supports", t: "Tinetti ou Berg ?", s: "berg", txt: "Selon les CR, l'échelle d'équilibre attendue est Tinetti ou Berg. Les deux sont acceptés ; Berg est la plus citée dans les CR récents (seuil de risque de chute du parkinsonien cité : 52/56 dans tes notes)." },
    { g: "À vérifier avec tes profs", t: "« Dips » pour le triceps refusés", s: "nm_p2702", txt: "Un exercice de dips proposé pour le triceps a été refusé en correction (la raison n'est pas notée ; probablement trop sollicitant pour l'épaule d'un patient âgé). Prépare une alternative (extension de coude contre élastique, push-up au mur)." },
    { g: "Contradictions entre supports", t: "Cas du 27/02 : sexe du patient et hydratation", s: "nm_p2702", txt: "Les deux versions du cas du 27/02 diffèrent sur le sexe du patient et sur l'hydratation (1 L ou 1,5 L par jour). Retiens que l'hydratation est insuffisante dans les deux cas (constipation, hypotension orthostatique)." },
    { g: "Contradictions entre supports", t: "Cas de M. D. : 73 ou 72 ans, idiopathique et pas vasculaire", s: "nm_c2003", txt: "Le même patient standardisé apparaît à 73 ans (2025) et 72 ans (2023), avec des détails différents. Son ataxie est idiopathique : il est rangé dans la fiche « AVC cérébelleux » de la base mais n'a pas d'AVC. Il est repris dans la fiche « Cérébelleux (ataxie) »." },
    { g: "À vérifier avec tes profs", t: "Fil dans une aiguille vs 10 kg", s: "nm_b1017", txt: "La note dit qu'un cérébelleux sévère enfile plus difficilement un fil qu'il ne porte 10 kg : c'est cohérent (le lestage stabilise), mais une autre formulation semble l'inverser. Retiens : les gestes fins et légers sont les plus difficiles." },
    { g: "Contradictions entre supports", t: "Douleur chez le cérébelleux", s: "nm_c2703", txt: "Un prof dit que la douleur n'est pas un symptôme cérébelleux et qu'on peut s'en passer, un autre demande de toujours l'explorer (crampes, chutes, jambes lourdes). À l'examen : demande-la et explique à quelle douleur tu t'attends." },
    { g: "Contradictions entre supports", t: "Oculomoteur : nécessaire ou non ?", s: "nm_c2003", txt: "Certains CR l'omettent, d'autres le jugent indispensable chez le cérébelleux (nystagmus, poursuite). Fais-le : il guide les exercices." },
    { g: "Contradictions entre supports", t: "Miroir chez le cérébelleux", s: "nm_b1128", txt: "Le miroir est proposé pour ancrer la station debout, puis déconseillé en dynamique (il perturbe). Les deux sont vrais selon la phase." },
    { g: "Erreurs repérées", t: "Échelle de Borg pour la fatigue", s: "nm_glob", txt: "La Borg mesure l'essoufflement ou la perception de l'effort pendant l'exercice, pas la fatigue chronique. Pour la fatigue, une EVA ou une échelle de fatigue (FSS) est plus adaptée." },
    { g: "Erreurs repérées", t: "« Corps de Lewis » et « corps de Luys »", s: "nm_m1", txt: "Les corps de Lewy (inclusions neuronales) et le corps de Luys (noyau sous-thalamique, cible de la stimulation cérébrale profonde) sont deux choses différentes ; les notes les confondent ou écrivent « Lewis »." },
    { g: "Erreurs repérées", t: "Vestibulaire : « Romberg positif yeux ouverts et fermés »", s: "nm_fvest", txt: "Le Romberg se juge à l'aggravation à la fermeture des yeux. Le vestibulaire est stable yeux ouverts et dévie, après latence, yeux fermés." },
    { g: "Erreurs repérées", t: "« Mini FDS »", s: "nm_glob", txt: "Probablement la GDS (Geriatric Depression Scale) en version courte (« mini GDS »)." },
    { g: "À vérifier avec tes profs", t: "« Fatigue périphérique unilatérale »", s: "nm_pkmsp", txt: "La formulation est peu claire dans le Parkinson : la fatigue y est surtout centrale. Demande ce que les profs entendaient." },
    { g: "À vérifier avec tes profs", t: "« Syndrome obstructif » dans le Parkinson", s: "nm_pkmsp", txt: "Le Parkinson donne plutôt un syndrome restrictif (rigidité thoracique) et des troubles de la toux et de la déglutition ; un syndrome obstructif n'est pas caractéristique." },
    { g: "À vérifier avec tes profs", t: "« Lune de miel jusqu'à 10 ans »", s: "nm_fpk", txt: "La lune de miel de la lévodopa dure en général 3 à 7 ans ; 10 ans est la limite haute. Ne cite pas 10 ans comme une règle." },
    { g: "Erreurs repérées", t: "Orthographe des noms d'échelles", s: "nm_glob", txt: "Dans les notes : « Sarah » = SARA ; « Wagnier » ; « Help / Held » ; « Covy » = Covi. Utilise les noms corrects à l'oral." }
  );
})();
