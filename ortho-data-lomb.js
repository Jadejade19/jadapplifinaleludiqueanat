"use strict";
(function () {
  const O = window.ORTHO = window.ORTHO || { zones: [], src: {}, chapitres: [], pathos: [], qcm: [], questions: [], cas: [], remarques: [] };
  const add = (k, ...L) => O[k].push(...L);
  const DL = "9d7a57e6f3", DR = "f06f8b96b8", DS = "528d581a5d", DQ = "0933ee895a";
  // ---------- Sources ----------
  for (let p = 1; p <= 82; p++) O.src["lomb-L" + p] = { t: "Lombalgie (cours Desmet) – diapo p. " + p, doc: DL, p };
  for (let p = 1; p <= 67; p++) O.src["lomb-R" + p] = { t: "Radiculalgies lombaires (cours Desmet) – diapo p. " + p, doc: DR, p };
  O.src["lomb-syn"] = { t: "Synthèse de kiné orthopédique Desmet – partie lombalgie / radiculalgies MI", doc: DS };
  O.src["lomb-qe"] = { t: "Questions exam (oral Mme Desmet) – questions lombaires", doc: DQ };
  // liens vers les diapos
  const L = (p, t) => `<a href="#/ortho/doc/${DL}/${p}">${t || "diapo p. " + p}</a>`;
  const R = (p, t) => `<a href="#/ortho/doc/${DR}/${p}">${t || "diapo p. " + p}</a>`;
  const W = " ⚠️ voir remarques";
  const rng = (pre, a, b) => { const r = []; for (let i = a; i <= b; i++) r.push(pre + i); return r; };

  // ---------- Chapitres (ordre du cours) ----------
  add("chapitres",
  { id: "lomb-c01", zone: "lomb", titre: "1. La lombalgie : définition, classements, épidémiologie, facteurs de risque", src: rng("lomb-L", 1, 8).concat(["lomb-syn"]), html:
`<h3>Définition (${L(3)})</h3>
<p><b>Douleur de la région lombaire située entre la 12e côte et le pli fessier</b>, pouvant irradier dans les fesses ou la face postérieure des cuisses <b>sans dépasser les genoux</b>.</p>
<ul><li>La plus fréquente des manifestations ostéo-articulaires.</li>
<li>La lombalgie est un <b>symptôme</b> → imprécisions anatomiques, incertitudes physiopathologiques, complexité et difficulté de prévoir son évolution → difficultés de prise en charge.</li>
<li>Si la douleur va <b>en dessous du genou</b> → penser à une <b>compression radiculaire</b>.</li>
<li>L'arthrose facettaire peut donner des irradiations sans atteinte radiculaire ; si elle touche les trous de conjugaison, elle peut irradier.</li>
<li>La douleur se latéralise et ne se situe pas juste au niveau de la colonne vertébrale.</li></ul>
<h3>Classements (${L(4)})</h3>
<table class="mt"><tr><th>Selon la durée d'évolution</th><th>Selon le type</th></tr>
<tr><td>Aiguë : <b>&lt; 1 mois</b><br>Subaiguë : <b>1 à 3 mois</b><br>Chronique : <b>&gt; 3 mois</b></td><td>Spécifique ou « symptomatique »<br>Non spécifique ou « commune » (<b>la plus fréquente</b>)</td></tr></table>
<p>En chronique : sensibilisation → le patient ressent toujours de la douleur car le problème se situe au niveau neuronal.</p>
<h3>Évolution (${L(5)})</h3>
<ul><li>La lombalgie aiguë <b>guérit souvent spontanément</b> mais peut récidiver.</li>
<li>Si elle devient chronique : difficultés de pronostic et de traitement imparfaitement résolues → <b>PEC pluridisciplinaire</b> (ce n'est pas le cas dans les lombalgies aiguës).</li></ul>
<h3>Épidémiologie (${L(6)}, ${L(7)} – « ne pas retenir par cœur »)</h3>
<ul><li>Données très dépendantes du système de soins du pays.</li>
<li>Prévalence : symptômes très fréquents ; la prévalence dans les pays industrialisés ne diminue pas malgré la prévention primaire (inefficace ?).</li>
<li>Âge/sexe : varie selon les études ; l'âge influencerait peu la prévalence, mais pic entre <b>40 et 70 ans</b> ; plus sévère chez le sujet âgé ; l'âge favoriserait le passage à la chronicité.</li>
<li>Enfant (&lt; 18 ans) : plus rare, mais peut s'accompagner d'une raideur lombaire même si la douleur est minime.</li>
<li>Belgique (SSMG) : ~<b>70 %</b> des adultes au moins une fois dans leur vie, <b>42 %</b> au moins une fois par an, <b>5 %</b> de nouveaux cas par an.</li></ul>
<h3>Facteurs de risque et aspect socio-économique (${L(8)})</h3>
<ul><li>Terrain génétique (héritabilité = dégénérescence discale), obésité, métier (port de charges lourdes…).</li>
<li>Problème majeur de santé publique : nombreuses dépenses, perte de productivité.</li>
<li><b>1re cause d'accident du travail avec arrêt</b> et <b>1re cause d'accident du travail avec incapacité permanente partielle</b>.</li>
<li>Rôle du kiné : mettre en confiance, <b>rassurer</b> (reprendre le travail ne va pas refaire mal), raccourcir l'arrêt de travail.</li></ul>` },

  { id: "lomb-c02", zone: "lomb", titre: "2. Examen clinique du patient lombalgique", src: ["lomb-L9", "lomb-L10", "lomb-L11", "lomb-syn"], html:
`<p>Ordre : <b>constat d'attitude</b> puis anamnèse / bilan de la douleur (${L(9)}). Pas de question type sur l'examen clinique à l'examen, mais utile pour la MSP (${L(10)}).</p>
<h3>Bilan de la douleur (${L(9)})</h3>
<ul><li><b>Localisation</b> : souvent douleur bilatérale, en barre, dans le bas du dos.</li>
<li><b>Irradiations</b> : parfois juste un peu dans le MI (mollet ou cuisse de temps en temps) ; sous le genou → penser radiculaire.</li>
<li><b>Facteurs déclenchants</b>.</li>
<li><b>Évolution et ancienneté</b> : une douleur qui s'aggrave avec le temps doit interpeller ; si elle ne diminue pas → renvoyer au médecin. L'ancienneté dit si aigu/chronique et permet de savoir quelle kiné a déjà été faite et ce qui a marché.</li>
<li><b>Type</b> : <b>mécanique</b> (apparaît au mouvement, souvent un mouvement précis, soulagée au repos) ou <b>inflammatoire</b> (réveille la nuit, présente au repos, dure dans le temps, mieux en bougeant).</li>
<li><b>EVA</b>.</li>
<li><b>Traitements pharmacologiques et efficacité</b> : si les médicaments ne fonctionnent pas → renvoyer chez le médecin. Myorelaxants parfois prescrits si douleurs importantes.${W}</li>
<li><b>Antécédents</b>.</li></ul>
<h3>Examen (${L(10)})</h3>
<ul><li><b>Analyse morphostatique</b> (constat d'attitude).</li>
<li><b>Bilan articulaire</b> (données objectives et subjectives) → <b>étoile de Maigne avec marqueurs</b>. Le bilan articulaire <b>actif</b> est le plus important (laisser tomber le passif) :
<ul><li>Flexion : distance doigt-sol ou limitation notée sur l'étoile, gibbosité, courbures.</li>
<li>Extension : douleur en fin d'amplitude = convergence facettaire (normal).</li>
<li>Inclinaison, rotation : douleur, amplitude. Douleur en inclinaison du côté homolatéral → plutôt osseux/articulaire ; côté hétérolatéral → plutôt musculaire.</li>
<li>Noter surtout le <b>plan douloureux</b> (le plus souvent le plan sagittal), puis l'amplitude. <b>Marqueur</b> = mouvement qui reproduit la douleur ; but : que le patient n'ait plus de douleur.</li></ul></li>
<li><b>Bilan musculaire</b> : <b>activation du transverse et des multifides</b> (à faire en premier) ; force seulement si pertinent (Shirado/Sorensen seulement si réalisable, p. ex. sujet jeune ; à préciser dans le rapport) ; palpatoire (contractures des extenseurs – évaluation du tonus ok ; piriforme dans le syndrome du piriforme qui mime une fausse sciatique) ; extensibilité (chaîne postérieure, psoas, quadriceps, piriforme – étirements de préférence actifs).</li>
<li><b>Bilan fonctionnel – proprioceptif</b> : capacité à positionner bassin et colonne lombaire ; questionnaires (Roland-Morris, <b>Oswestry</b>, Dallas).</li>
<li><b>+ examen fonctionnel des sacro-iliaques et des coxo-fémorales</b> : toujours les investiguer, car S1 fonctionne avec les iliaques et les iliaques avec le fémur.</li></ul>
<h3>Bilan fonctionnel : questionnaires (${L(11)})</h3>
<p>Questionnaire <b>Oswestry</b> (sur Moodle) ; autres (voir site KCE) : <b>Örebro</b>, <b>STarT Back</b>.</p>
<p><i>Synthèse</i> : palpation (carré des lombes, paravertébraux, piriformes, psoas) ; extensibilité : quadriceps (talon-fesse), ischio-jambiers (doit atteindre 85°), psoas (test de Thomas), pelvi-trochantériens ; endurance (planche, chaise/test de Killy) selon le patient.</p>` },

  { id: "lomb-c03", zone: "lomb", titre: "3. Recommandations KCE, imagerie et affiche pour le cabinet", src: rng("lomb-L", 12, 19).concat(["lomb-syn", "lomb-qe"]), html:
`<h3>KCE – épisode aigu (semaine 1) (${L(12)} à ${L(14)})</h3>
<p>Lors d'un épisode aigu, les chances de guérison spontanée sont particulièrement élevées → <b>gestion plutôt expectative</b>.</p>
<ul><li><b>Faciliter l'auto-gestion</b> : rassurer (démédicaliser : la lombalgie est un problème qui guérit le plus souvent spontanément) ; gérer les inquiétudes ; <b>encourager l'activité physique</b> (bouger, reprendre au plus vite les activités quotidiennes, exercices à domicile) – l'inactivité compromet davantage la guérison que l'activité.</li>
<li><b>Médicaments si nécessaire</b> : AINS oraux à la dose efficace minimale le plus court possible ; <b>pas</b> de paracétamol comme seule médication systématique ; <b>pas</b> de morphiniques systématiques ; <b>pas</b> d'antidépresseurs, antiépileptiques ou myorelaxants.</li>
<li><b>Autres options</b> : pas de kinésithérapie systématique à ce stade ; pas de ceintures, corsets, semelles, chaussures instables, tractions, électrothérapie (ultrasons, PENS, TENS, interférentiels) ni d'injections rachidiennes non épidurales ; éviter de référer à un spécialiste (sauf drapeaux rouges) ; pas de chirurgie à ce stade.</li>
<li>Boîte à outils KCE : questionnaires Örebro, STarT Back, Oswestry (ODI).</li></ul>
<h3>Drapeaux rouges KCE (par clusters) (${L(15)})</h3>
<p>La spécificité d'un drapeau rouge isolé est limitée : c'est leur <b>combinaison (cluster)</b> qui doit faire suspecter une pathologie grave.</p>
<table class="mt"><tr><th>Immédiat → service d'urgence</th></tr>
<tr><td><b>Urgences neurologiques</b> : symptômes neurologiques étendus (signes pyramidaux, troubles de la coordination, déficit moteur/sensitif étendu, atteinte bilatérale…) ; symptômes neurologiques progressifs ; hypoesthésie/anesthésie périnéale « en selle », rétention urinaire, incontinence fécale ou urinaire, trouble de l'érection (<b>syndrome de la queue de cheval</b>) ; <b>déficience motrice grave (MRC ≤ 3) &lt; 48 h</b>.</td></tr>
<tr><td><b>Fracture traumatique</b> : douleurs lombaires importantes après traumatisme à haute énergie, OU après tout traumatisme en présence d'une spondylarthrite ankylosante.</td></tr></table>
<h3>Drapeaux jaunes : facteurs de risque psychologiques (${L(16)})</h3>
<ul><li><b>Croyances et perceptions</b> : lésion présentée comme incontrôlable ou susceptible de s'aggraver ; prévision de mauvais résultats, retour au travail retardé.</li>
<li><b>Réactions émotionnelles</b> : détresse (sans critères de maladie mentale), inquiétude, peurs, anxiété.</li>
<li><b>Comportement face à la douleur</b> : évitement d'activités par crainte de la douleur ou d'une nouvelle lésion ; dépendance excessive aux traitements passifs (hot/cold packs, analgésiques).</li>
<li>Percevoir sa situation comme <b>injuste</b> = facteur de risque supplémentaire.</li></ul>
<h3>Critères pour l'imagerie (${L(17)}, SSMG)</h3>
<ul><li>Suspicion de lombalgie non mécanique (sciatique déficitaire).</li><li>Suspicion de fracture-tassement.</li><li>Évolution rebelle &gt; 6 semaines.</li><li>Impact attendu sur le traitement envisagé.</li></ul>
<h3>Affiche KCE pour le cabinet (${L(18)})</h3>
<p>« Lombalgie &amp; sciatique » : les maux de dos sont généralement dus à une surcharge et/ou un manque d'activité ; le dos est une des structures les plus solides du corps ; la douleur disparaît spontanément en quelques jours/semaines. ✗ imagerie inutile (sauf signaux d'alarme ou chirurgie envisagée pour sciatique persistante), ✗ repos prolongé, ✗ médicaments inutiles dans la plupart des cas. ✓ continuer à bouger, les activités normales, travailler. <b>« Bouger est le meilleur médicament ! »</b></p>
<h3>Rôle du kiné (${L(19)}, KCE report 295)</h3>
<p>Compétences reconnues dans la PEC de la lombalgie, y compris la détection des drapeaux rouges. Thérapie manuelle orthopédique (IFOMPT) : domaine de la kinésithérapie spécialisé dans les problèmes neuro-musculo-squelettiques, basé sur un raisonnement clinique avancé, guidé par les preuves et le cadre biopsychosocial ; reconnue comme qualification particulière (décret du 8 août 2014).</p>` },

  { id: "lomb-c04", zone: "lomb", titre: "4. Lombalgie et drapeaux rouges", src: ["lomb-L20", "lomb-L21", "lomb-qe", "lomb-syn"], html:
`<p>Si présents : signes évocateurs d'une <b>cause sous-jacente</b> à la douleur (${L(20)}).</p>
<h3>Red flags du cours (${L(20)})</h3>
<ul><li>Âge <b>&lt; 20 ans et &gt; 55 ans</b></li><li>Douleur <b>non améliorée par le repos</b></li><li><b>Antécédent de tumeur maligne</b></li><li><b>Recrudescence nocturne</b> ou <b>raideur matinale &gt; 30 min</b></li><li><b>AEG</b> (altération de l'état général)</li><li><b>Perte de poids inexpliquée</b></li><li><b>Trauma</b></li></ul>
<ul><li>Les tumeurs de la colonne font mal en permanence, surtout la nuit ; tous les tests du bilan articulaire sont positifs au niveau douloureux.</li>
<li>Raideur matinale &gt; 30 min → rhumatisme inflammatoire ; &lt; 30 min → arthrose.</li>
<li>Ne pas traiter un patient qui n'a pas vu le médecin si drapeau rouge (ex. staphylocoque doré en D4, fracture de l'odontoïde) : « ne pas jouer au sauveur ».</li></ul>
<h3>Tableau « Red flags » (${L(21)})</h3>
<ul><li>Début des symptômes avant 20 ans ou après 55 ans ; antécédent néoplasique ; toxicomanie, immunodépression (VIH, immunosuppresseurs) ; corticothérapie générale ; traumatisme violent.</li>
<li>Douleur non mécanique : douleur du matin supérieure à celle du soir, raideur matinale de plus de 15 à 30 min${W}, réveils nocturnes non liés au changement de position.</li>
<li>Altération de l'état général : amaigrissement inexpliqué, fièvre, sueurs nocturnes.</li>
<li>Raideur lombaire persistante, déformation rachidienne importante.</li>
<li>Signes neurologiques dépassant le métamère (atteinte bilatérale, troubles sphinctériens, atteinte pyramidale).</li>
<li>Terrain vasculaire : pathologie anévrysmale aortique, douleur thoracique associée.</li></ul>
<p>Ils font suspecter : fracture (traumatique ou ostéoporotique), spondylodiscite infectieuse, tumeurs primitives ou métastases, myélome, spondylarthropathies, douleurs d'origine viscérale ou vasculaire.</p>
<p><i>Questions exam</i> ajoute les critères KCE : troubles neurologiques progressifs ou étendus, syndrome de la queue de cheval, déficit moteur grave &lt; 48 h (MRC ≤ 3), trauma à haute énergie ou tout trauma sur spondylarthrite.</p>` },

  { id: "lomb-c05", zone: "lomb", titre: "5. À propos de la douleur", src: ["lomb-L22", "lomb-L23", "lomb-L24", "lomb-syn"], html:
`<h3>Douleur et lésion (${L(22)})</h3>
<ul><li>Douleur sans lésion et lésion sans douleur ; la quantité de lésion n'est pas proportionnelle à la douleur (et inversement).</li>
<li>Fausses croyances : « si j'ai une lésion, je risque d'avoir mal », « plus j'ai mal, plus c'est grave ».</li>
<li>Les anomalies pathologiques ne sont pas prédictives de blessures (ex. lombalisation, sacralisation asymptomatiques : dissociation radio-clinique).</li>
<li>Ex. : douleur 9/10 pour une « simple » lombalgie aiguë → urgences, médicaments, sentiment de ne pas être pris au sérieux → l'anxiété augmente la douleur.</li></ul>
<h3>Théories de modulation (${L(23)})</h3>
<ul><li>Gate control ; modulation conditionnée de la douleur ; analgésie induite par le stress ; analgésie induite par l'exercice.</li>
<li>Attention aux différences sujet sain / pathologique : chez le douloureux chronique, <b>trop d'exercice peut avoir l'effet inverse</b> (système déjà sensibilisé).</li>
<li>Il faut <b>désensibiliser</b> : hands-on + attitude du thérapeute, discours, <b>alliance thérapeutique</b> ; modulation d'informations.</li></ul>
<h3>Floutage cortical (${L(24)})</h3>
<ul><li>Chez le douloureux chronique : <b>floutage cortical ou amnésie sensori-motrice</b> (changement de la perception du corps : amnésie sensorielle = moins bonne discrimination ; amnésie motrice = altération du schéma corporel).</li>
<li>Le système nerveux est <b>plastique</b> : rien n'est figé. Cela dépend de mouvements <b>actifs</b>, de <b>répétitions</b> +++, de <b>nouveauté</b>, d'<b>options</b>.</li></ul>` },

  { id: "lomb-c06", zone: "lomb", titre: "6. Lombalgie chronique", src: rng("lomb-L", 25, 30).concat(["lomb-qe", "lomb-syn"]), html:
`<h3>Facteurs de risque de passage à la chronicité (${L(25)}, ${L(26)}) – EXAMEN</h3>
<ul><li>Utilisation excessive du dos (manutention, postures prolongées)</li><li>Exposition aux vibrations (conduite d'engins…)</li><li>Travail physique difficile</li><li>Insatisfaction au travail</li><li>Stress</li><li>Inactivité</li><li>Gravité de l'atteinte confirmée par imagerie</li><li>Douleur +++</li><li>Absence de conseil de prévention au sein de l'entreprise</li><li>Facteurs psycho-sociaux (<b>yellow flags</b>) – <b>importance des facteurs psy !!!</b></li></ul>
<p>Mémo du cours : pas de conseil de prévention dans l'entreprise, marteau-piqueur (vibrations), douleur intense, boulot détesté et stress, imagerie « horrible », puis sédentaire/inactif chez lui.</p>
<h3>Bilans (${L(27)})</h3>
<p>Douleur, incapacité fonctionnelle, bilan clinique, évaluation socio-professionnelle, évaluation psychologique → <b>PEC pluridisciplinaire</b> (médecin, MPR, rhumato, neuro, psy, kiné, assistante sociale, médecine du travail, chirurgien, médecine de la douleur…) → milieu hospitalier.</p>
<h3>Moyens thérapeutiques (${L(28)} à ${L(30)})</h3>
<ul><li><b>Médicaments</b> : AINS, paracétamol ; opioïdes faibles (tramadol, codéine), seuls ou avec paracétamol : améliorent douleur, fonction et qualité de vie mais effets indésirables non négligeables ; morphiniques pour des lombalgiques chroniques « sélectionnés » (échec des traitements conventionnels), attention aux effets secondaires ; antidépresseurs et antiépileptiques si composante neuropathique (avec ou sans dépression).</li>
<li><b>Infiltrations</b> : but = soulager la douleur, mais <b>pas de preuve claire</b> d'efficacité marquée.</li>
<li><b>Exercices</b> : efficaces à court et long terme sur la douleur (moins d'antalgiques), la capacité fonctionnelle, la force, la durée d'arrêt de travail, le nombre de récidives.</li>
<li><b>TCC, hypnose</b> : semblent efficaces dans la gestion de la douleur ; l'hypnose agit sur la <b>composante émotionnelle</b>, la plus importante dans la douleur chronique.</li>
<li><b>Yoga / taï-chi</b> : semble efficace (quelques essais contrôlés) ; conseillé car diminue la perception de la douleur.</li>
<li><b>Acupuncture</b> : améliore la douleur à court terme, pas plus efficace traditionnelle que « placebo ».</li>
<li><b>Chirurgie</b> : méta-analyse → <b>pas de supériorité significative</b> de la chirurgie sur le traitement médical.</li></ul>` },

  { id: "lomb-c07", zone: "lomb", titre: "7. Lombalgie dans le cadre d'une fibromyalgie", src: rng("lomb-L", 31, 35).concat(["lomb-syn"]), html:
`<h3>Tableau (${L(31)})</h3>
<ul><li>La lombalgie peut être au premier plan, mais l'interrogatoire retrouve : <b>fatigue, troubles du sommeil, autres localisations douloureuses</b>.</li>
<li>Autres manifestations : neuropsy, uro-génitales, digestives, thoraciques, neurovégétatives…</li>
<li>= <b>Trouble de la modulation centrale de la douleur</b> (dysfonctionnement des voies nociceptives et neuropathiques) : seuil douloureux abaissé, anomalies des neurotransmetteurs (sérotonine), <b>allodynie</b>.</li>
<li>Diagnostics différentiels nombreux, mais <b>imagerie et biologie normales</b>.</li>
<li>Pas une question entière sur la fibromyalgie, mais une sous-question possible dans une question sur la lombalgie.</li></ul>
<h3>Diagnostic (${L(32)} à ${L(34)})</h3>
<ul><li>Points douloureux (${L(32)}) : occiput (insertion des sous-occipitaux), rachis cervical C5-C7, milieu du bord supérieur du trapèze, sus-épineux (insertion tendineuse), 2e côte (jonction chondro-sternale), 2 cm sous l'épicondyle, quadrant supéro-externe du fessier, bord postérieur du grand trochanter, genou (patte d'oie).${W}</li>
<li>${L(33)} : 19 zones de douleurs régionales (WPI : widespread pain index), score de 0 à 19.</li>
<li>${L(34)} : 3 symptômes clés : <b>fatigue, sommeil non réparateur, troubles de mémoire/concentration</b> + autres symptômes.</li></ul>
<h3>Traitement (${L(35)})</h3>
<ul><li><b>Non pharmacologique</b> : exercices physiques (étirements, aérobie/anaérobie), en piscine ou non, efficaces dès <b>2x/semaine, 30 à 60 min</b> ; méditation en mouvement (diminue la fatigue, améliore le sommeil) ; relaxation peu efficace ; pleine conscience et acupuncture semblent efficaces. <b>Actif +++</b>.</li>
<li><b>Pharmacologique</b> : antalgiques (paracétamol peu efficace ; tramadol, codéine, effets secondaires ; pas &gt; 30 %) ; antidépresseurs, antiépileptiques ; <b>pas</b> d'opioïdes forts, antipsychotiques, AINS, cannabinoïdes (effets secondaires, assuétudes).</li></ul>` },

  { id: "lomb-c08", zone: "lomb", titre: "8. Les différentes pathologies : classification et colonne postérieure", src: rng("lomb-L", 36, 40).concat(["lomb-qe", "lomb-syn"]), html:
`<h3>Lombalgie d'origine structurelle (${L(36)}, ${L(37)}) – à étudier par cœur</h3>
<table class="mt"><tr><th>Rachidienne</th><th>Non rachidienne</th></tr>
<tr><td><b>Colonne antérieure</b> : corps vertébraux, disques<br><b>Colonne postérieure</b> : isthmes, massifs articulaires, épineuses<br><b>Colonne intermédiaire</b> : contenu du canal rachidien et trous de conjugaison</td><td>Système urinaire, digestif, vasculaire, uro-génital (ex. infection urinaire → douleur projetée dans le bas du dos)</td></tr></table>
<h3>Colonne antérieure (${L(38)})</h3>
<ul><li>Corps vertébraux : fracture-tassement, néoplasie, infections.</li><li>Disques : dégénérescence discale, discite, hernies, protrusion discale…</li></ul>
<h3>Colonne postérieure (${L(39)})</h3>
<ul><li>Isthmes : spondylolyse / spondylolisthésis.</li><li>Massifs articulaires : arthrose, arthrite, variabilités anatomiques.</li><li>Épineuses : syndrome de Baastrup.</li></ul>
<h3>Signes communs d'atteinte de la colonne postérieure (${L(40)}) – par cœur</h3>
<ul><li>Douleur unilatérale ou bilatérale ; douleur centrale (Baastrup).</li>
<li>Irradiation fessière possible, qui <b>s'arrête au-dessus du genou</b> (hors compression nerveuse).</li>
<li>Douleur <b>debout &gt; assis</b> (convergence facettaire).</li>
<li>Douleur en <b>DD, MI étendus</b> (convergence facettaire).</li>
<li>Douleur aggravée en <b>extension</b> (+/-), en <b>inclinaison homolatérale</b>, en <b>rotation controlatérale</b>.</li>
<li>Douleur <b>soulagée par la flexion</b>.</li>
<li>Douleur <b>non influencée par la toux</b> (la toux augmente la pression intradiscale : concerne les disques, pas la colonne postérieure).</li></ul>` },

  { id: "lomb-c09", zone: "lomb", titre: "9. Syndrome des articulaires postérieures, DIM et anomalies anatomiques", src: rng("lomb-L", 41, 48).concat(["lomb-syn"]), html:
`<h3>Syndrome des articulaires postérieures = syndrome facettaire (${L(41)})</h3>
<ul><li><b>Très fréquent</b> ; souvent responsable de la lombalgie ; arthrose facilement visible sur Rx lombaires de face et de profil.</li>
<li>Le <b>scanner</b> précise si une ou les 2 articulaires sont touchées et s'il y a une calcification du ligament jaune.</li>
<li><b>Infiltration</b> des articulaires postérieures souvent efficace mais pas toujours durable (si plus de douleur après 9 séances de kiné, pas d'infiltration).</li>
<li>Étude scanner de <b>188 sujets</b> : arthrose prédominante aux <b>2 derniers étages lombaires</b>, augmentant avec l'âge, mais <b>sans corrélation avec une lombalgie</b>.</li>
<li>C'est de l'arthrose : on ne l'enlève pas, on diminue la douleur qu'elle cause.</li></ul>
<h3>Innervation (${L(42)})</h3>
<ul><li>Dès sa sortie du canal, la racine donne un <b>rameau postérieur sensitif</b> qui passe en dehors et en arrière du massif articulaire, plaqué par le ligament mamillo-accessoire.</li>
<li>Il se divise en <b>3 branches</b> : médiale pour l'étage concerné, une pour l'étage sus-jacent, une pour l'étage sous-jacent.</li>
<li>→ <b>Infiltration meilleure sur 3 étages</b> qu'à un seul ; la grande variabilité de l'innervation explique des échecs (surtout infiltration unique).</li></ul>
<h3>Causes (${L(44)}, ${L(43)})</h3>
<p>Multicausal : entorse ou subluxation des articulaires postérieures ; hypertrophie des articulaires (épaississement capsulaire, ostéophyte, kyste synovial…) → toute pathologie comprimant la branche postérieure.</p>
<h3>Dérangement intervertébral mineur (DIM) = syndrome de Maigne (${L(45)}, ${L(46)})</h3>
<ul><li>Fréquent, décrit par Maigne à la <b>charnière dorso-lombaire (D12-L1)</b>, peut toucher toute la colonne.</li>
<li>Lombalgie <b>mécanique</b>, souvent après un faux mouvement, raideur peu importante, n'intéresse qu'<b>un ou 2 mouvements analytiques</b>.</li>
<li><b>Palper-rouler</b> douloureux dans le territoire sensitif de l'articulaire en « dérangement », parfois à distance → indication du traitement <b>ostéopathique</b>.</li>
<li>Souvent confondu avec une <b>trochantérite</b> (la mettre en évidence : douleur à la palpation, à l'étirement et à la contraction isométrique, comparée au côté sain).</li>
<li>Diagnostics différentiels : pubalgie, hernie inguinale (pas de question dessus).</li></ul>
<h3>Remarques (${L(47)}, ${L(48)})</h3>
<ul><li>DIM et syndrome des articulaires postérieures sont mal définis (anatomie, physiopathologie) car décrits par 2 milieux différents (ostéopathe / médecin).</li>
<li>La <b>dégénérescence discale</b> est aussi présente chez les lombalgiques que chez les non-lombalgiques.</li>
<li>Épiphysite de croissance, anomalies transitionnelles (sacralisation de L5, lombalisation de S1), arthroses zygapophysaires : <b>peu spécifiques</b>.</li></ul>` },

  { id: "lomb-c10", zone: "lomb", titre: "10. Syndrome de Baastrup et maladie de Forestier (DISH)", src: rng("lomb-L", 49, 55).concat(["lomb-qe", "lomb-syn"]), html:
`<h3>Syndrome de Baastrup (kissing spine) (${L(49)} à ${L(51)})</h3>
<ul><li><b>Néoarthrose inter-épineuse</b> du <b>sujet âgé</b>, parfois avec <b>bursite inter-épineuse</b> ; douloureuse, <b>aggravée en extension</b>, <b>soulagée en flexion</b>.</li>
<li>Irradiation fessière possible jusqu'à mi-cuisse ; pathologie <b>rare</b>.</li>
<li>Imagerie : <b>Rx de profil</b> (néoarthrose) ; <b>IRM</b> (bursite éventuelle).</li>
<li><b>Guérit par infiltration</b> (la kiné ne peut pas faire grand-chose).</li>
<li>Signes cliniques : douleur de type <b>« brûlure »</b> (bursite) ; douleur à la palpation de l'épineuse et du ligament inter-épineux ; irradiation fessière possible ; douleur en extension (contact des épineuses), soulagée en flexion ; ostéophytes, densification osseuse (imagerie).</li></ul>
<h3>Maladie de Forestier et Rotès-Querol (${L(52)} à ${L(55)})</h3>
<ul><li>= « hyperostose vertébrale ankylosante et sénile » = « maladie hyperostosique » = <b>DISH</b> (hyperostose squelettique idiopathique diffuse).</li>
<li>Problème de définition → problème de diagnostic. Définition anatomique : maladie qui <b>ossifie les enthèses</b> ; au rachis : <b>ossification des LCV (surtout antérieur)</b>, <b>ponts osseux</b> ; incidences de face et de profil.</li>
<li>Épidémiologie (retenir) : <b>3 à 6 % de la population générale après 40 ans</b> ; augmente avec l'âge : <b>11 % &gt; 70 ans</b> ; <b>2x plus fréquente chez l'homme</b>.${W}</li>
<li>Clinique : <b>douleur et raideur</b>, mais les hyperostosiques seraient <b>moins lombalgiques que les lombarthrosiques</b>.</li>
<li>Traitement : travail global, actif ; le passif est peu intéressant ; mobilisations douces, exercices ; TENS contre la douleur si le temps le permet. C'est de l'arthrose avec déformation du rachis.</li></ul>
<p>À l'examen : savoir comparer DISH et Baastrup (les 2 liés à l'arthrose) (${L(82)}).</p>` },

  { id: "lomb-c11", zone: "lomb", titre: "11. Colonne antérieure : fracture-tassement", src: rng("lomb-L", 56, 62).concat(["lomb-qe", "lomb-syn"]), html:
`<h3>Contexte (${L(57)})</h3>
<ul><li><b>Terrain ostéoporotique</b> fréquent : alors un <b>trauma bénin</b> suffit ; souvent <b>choc indirect</b> (chute, souvent depuis la position debout, même petite ; port de charge).</li>
<li>Facteurs de risque de fracture ostéoporotique : âge élevé (<b>&gt; 65 ans</b>), <b>ménopause</b> (femme), <b>corticoïdes</b>, <b>tabagisme et alcoolisme</b>, certaines maladies rhumatologiques (troubles du calcium/phosphore), <b>insuffisance rénale chronique</b>, <b>antécédents de fractures ostéoporotiques</b> (col du fémur, poignet).</li></ul>
<h3>Signes cliniques (${L(58)}) – RETENIR</h3>
<ul><li>Douleur souvent à l'endroit de la fracture (colonne thoracique ou lombaire), <b>zone charnière dorso-lombaire</b>.</li>
<li>Radiculalgie possible mais rare.</li>
<li>Douleur <b>assis &gt; debout &gt; couché</b> (assis : compression de la partie antérieure du corps vertébral).</li>
<li><b>Augmente en flexion</b>, <b>diminue en extension</b>.</li>
<li><b>Soulagée au repos</b>, augmente au mouvement (particularité : pour les autres fractures, même le repos ne soulage pas).</li></ul>
<h3>Complications et examens (${L(59)}, ${L(60)}, ${L(61)})</h3>
<ul><li><b>Cascade fracturaire</b> : fractures successives → perte de taille, patient penché en avant → PEC précoce et adaptée.</li>
<li>Perte de hauteur des corps vertébraux → <b>cyphoscoliose</b>.</li>
<li>Examens : <b>Rx, scanner et/ou IRM</b> (étendue des lésions, choix du traitement) ; si suspicion d'ostéoporose : <b>ostéodensitométrie</b> (densité minérale osseuse) → traitement de l'ostéoporose + prévention des récidives.</li>
<li>Le radiologue peut distinguer fractures récentes et anciennes (${L(60)}) ; exemple : fracture de Th11 (${L(61)}).</li></ul>
<h3>Traitement (${L(62)}, Questions exam, Synthèse)</h3>
<ul><li>Chirurgical : injection de <b>ciment</b> (rendre de la hauteur) ou <b>vis/broches</b>.</li>
<li>Conservateur : <b>corset</b> (perte de masse musculaire, de mobilité, de schéma corporel) → kiné : renforcement actif <b>après 6 semaines</b> (fracture consolidée), dans tous les sens (extension et flexion), travail du schéma corporel.</li></ul>` },

  { id: "lomb-c12", zone: "lomb", titre: "12. Néoplasie, métastases osseuses et tumeurs primitives", src: rng("lomb-L", 63, 71).concat(["lomb-qe", "lomb-syn"]), html:
`<h3>Red flags (${L(63)}) – EXAMEN : à dire en premier</h3>
<ul><li>Âge &lt; 20 ans et &gt; 55 ans</li><li>Douleur <b>non améliorée par les antalgiques</b></li><li>Douleur <b>permanente, recrudescence nocturne</b></li><li><b>Antécédents de cancer</b></li><li><b>AEG</b> : grosse fatigue, pyrexie, amaigrissement, asthénie</li><li><b>Fracture-tassement spontanée</b></li><li><b>VS augmentée</b> (prise de sang : inflammation)</li></ul>
<p>!!! Attention si un patient a mal uniquement sur <b>une vertèbre</b> et que rien ne le soulage !!!</p>
<h3>Origine des métastases (${L(64)})</h3>
<ul><li>Cancers primitifs : <b>sein, prostate, poumon, thyroïde, rein, système digestif</b>.${W}</li>
<li>L'os est le <b>3e site métastatique</b> après le <b>poumon et le foie</b> ; endroit le plus fréquent : <b>squelette axial</b> (corps vertébraux).</li>
<li>Métastase = le cancer de base s'est étendu ailleurs que le lieu primitif ; un cancer du rachis peut être primitif ou secondaire.</li></ul>
<h3>Métastases osseuses (${L(65)}, ${L(66)})</h3>
<ul><li>Cancer secondaire des os = <b>affection maligne la plus fréquente chez l'adulte</b>.</li>
<li>Diagnostiquées quand le primitif est connu, mais <b>révélatrices dans 1 cas sur 5</b>.</li>
<li>Signes révélateurs : red flags, signes de compression neurologique, <b>fracture pathologique pour un trauma minime</b>, <b>hypercalcémie</b>, image radio suspecte devant des symptômes banals.</li>
<li>Exemple d'image : cancer de la prostate métastasé au rachis (${L(66)}).</li></ul>
<h3>Tumeurs primitives (${L(67)}, ${L(68)})</h3>
<ul><li>Tumeur primitive : plutôt le <b>sujet jeune</b>, rare mais souvent de mauvais pronostic ; métastases : plutôt le <b>sujet âgé</b>.</li>
<li>Les tumeurs osseuses <b>bénignes</b> sont les plus fréquentes ; risque fracturaire ; souvent découvertes sur une Rx faite pour autre chose.</li></ul>
<table class="mt"><tr><th></th><th>Bénigne</th><th>Maligne</th></tr>
<tr><td>Clinique</td><td>Douleur violente <b>calmée par un antalgique</b></td><td>Voir red flags (antalgiques et anti-inflammatoires ne soulagent pas)</td></tr>
<tr><td>Radio</td><td>Perte de substance osseuse <b>bien délimitée, sans réaction périostée</b></td><td>Lyse osseuse <b>mal délimitée</b>, os <b>« mité »</b>, <b>avec réaction périostée</b></td></tr></table>
<h3>Tumeurs bénignes (${L(69)}, ${L(70)}) – retenir les noms</h3>
<ul><li><b>Ostéome ostéoïde</b> : sujet jeune (10 à 35 ans) ; tout os, surtout les os longs ; douleurs exacerbées la nuit, soulagées par des antalgiques légers ; chez l'enfant, près d'un cartilage de croissance : excès de croissance localisé, inégalité de longueur des membres ; amyotrophie (sous-utilisation) ; traitement : ablation par radiofréquence (traitement à ne pas retenir).</li>
<li><b>Ostéoblastome</b> : surtout le garçon de 10 à 30 ans ; parfois comparé à de gros ostéomes ostéoïdes ; rachis, MI, mains, pieds ; grossit lentement, détruit l'os sain, douloureux ; traitement chirurgical.</li></ul>
<h3>Tumeurs malignes (${L(71)})</h3>
<ul><li><b>Ostéosarcome</b> : sujet jeune (&lt; 25 ans) ; zone <b>métaphysaire distale du fémur</b> ; hautement malin.</li>
<li><b>Sarcome d'Ewing</b> : garçons de 10 à 20 ans ; métaphyses ou diaphyses des os longs et <b>axe</b> (colonne) ; métastases fréquentes ; rare.</li></ul>` },

  { id: "lomb-c13", zone: "lomb", titre: "13. Colonne intermédiaire : canal lombaire étroit", src: rng("lomb-L", 72, 79).concat(["lomb-qe", "lomb-syn"]), html:
`<h3>Définition (${L(73)})</h3>
<p>« Douleur dans la fesse ou les MI, pouvant survenir <b>avec ou sans lombalgie</b>, avec <b>diminution de l'espace disponible pour les formations nerveuses et vasculaires</b> de la colonne lombaire ».</p>
<ul><li>Une des principales causes de « radiculites » <b>après 50 ans</b>.</li>
<li>Diagnostic <b>essentiellement clinique</b> ; l'<b>IRM confirme</b> le rétrécissement anatomique.</li>
<li>L'imagerie <b>ne permet pas de fixer un pronostic</b> (pas de corrélation significative entre clinique et importance du rétrécissement).</li>
<li>Mécanisme : épaississement/calcification du ligament jaune comprimant le nerf ; causes arthrosiques ou congénitales.</li></ul>
<h3>Évolution (${L(74)})</h3>
<ul><li>Jusqu'à <b>20 % des sujets &gt; 60 ans</b> asymptomatiques ont un CLE radiologique.</li>
<li>Évolution imprévisible : poussées et périodes stables.</li>
<li><b>Composante dynamique</b> : l'espace disponible <b>diminue en charge et en extension</b>, <b>augmente en flexion</b> ; idem pour le foramen.</li></ul>
<h3>Claudication neurogène vs artérielle (${L(75)}) – EXAMEN</h3>
<p>Artériopathie des MI : plaques d'athérome dans une artère des MI → perfusion diminuée → douleurs (dangereux si la plaque migre). « Syndrome du lèche-vitrine » : pauses fréquentes qui soulagent. La claudication artérielle est sous-diagnostiquée. Dans la réponse, expliquer d'abord la plaque d'athérome et le CLE.</p>
<table class="mt"><tr><th></th><th>Artérielle</th><th>Neurogène (CLE)</th></tr>
<tr><td>Douleur</td><td>Crampes, contractures</td><td>Douleur sourde, engourdissement</td></tr>
<tr><td>Périmètre de marche</td><td>Fixe</td><td>Variable (« en dents de scie »)</td></tr>
<tr><td>Cessation à l'arrêt</td><td>Immédiate</td><td>Quelques minutes</td></tr>
<tr><td>Montée / vélo</td><td>Douleur</td><td>Indolore</td></tr>
<tr><td>Amyotrophie</td><td>Rare</td><td>Parfois</td></tr>
<tr><td>Troubles trophiques</td><td>Possibles</td><td>Absents</td></tr>
<tr><td>Pouls des MI</td><td>Absents</td><td>Normaux</td></tr>
<tr><td>Déclenchement postural</td><td>Rare</td><td>Fréquent (hyperextension)</td></tr>
<tr><td>Lombalgies</td><td>Rares</td><td>Occasionnelles</td></tr>
<tr><td>Diminution de la douleur</td><td>Debout (à l'arrêt)</td><td>En flexion et assis</td></tr></table>
<h3>Clinique et causes (${L(76)} à ${L(78)})</h3>
<ul><li>Fréquent <b>au-delà de 50 ans</b> ; peut se manifester sur un mode aigu et purement lombaire.</li>
<li><b>Congénital ou acquis</b> ; l'IRM précise la topographie (<b>central ou foraminal</b>) et montre si une saillie discale aggrave l'étroitesse.</li>
<li>Signes : <b>réveil douloureux à l'hyperextension lombaire</b> ; <b>diminution des symptômes penché en avant</b> (et assis) ; <b>diminution du périmètre de marche</b> ; <b>« claudication lombaire » (neurogène)</b>.</li>
<li>Causes : troubles dégénératifs diminuant le diamètre du canal : <b>hypertrophie du ligament jaune</b>, <b>ostéophytes</b>, <b>hernie discale</b> (médiane)…</li>
<li>Flexion : augmente la lumière ; extension : la diminue.</li></ul>
<h3>Traitement (${L(79)})</h3>
<ul><li><b>Thérapies manuelles</b> adaptées (plutôt en flexion) ; <b>étirements</b> (actifs de préférence, selon le bilan) ; <b>renforcement du rachis et du bassin</b> (ex. pont, moyen fessier) recommandés mais peu d'essais contrôlés ; schéma corporel (dos rond/dos creux, ballon) ; réadaptation à l'effort : les faire bouger. Éviter de travailler en extension (pas interdit pour autant).</li>
<li><b>Injections épidurales</b> : ± 30 % pour le CLE ; bénéfices globalement limités.</li>
<li><b>Chirurgie</b> : décomprimer les racines en élargissant le canal → <b>laminectomie</b> le plus souvent ; nombre d'étages selon le bilan radio. On opère si déficit moteur/sensitif important (compression radiculaire), claudication sévère, impact majeur sur la vie quotidienne, ou si le patient ne supporte plus ses douleurs.</li>
<li>Lumière du canal : ~14 mm normalement (Questions exam) ; certains pays se basent sur une étroitesse de 12 mm.${W}</li></ul>` },

  { id: "lomb-c14", zone: "lomb", titre: "14. Syndrome de la queue de cheval et spondylodiscite", src: ["lomb-L80", "lomb-L81", "lomb-L82", "lomb-syn"], html:
`<h3>Syndrome de la queue de cheval (${L(80)}, ${L(81)})</h3>
<ul><li><b>Douleurs sacrées, périnéales et génitales</b>, favorisées par la <b>manœuvre de Valsalva</b>.</li>
<li><b>Troubles sensitifs marqués</b> : paresthésies ou anesthésie de topographie radiculaire aux MI ; <b>hypoesthésie du périnée, des organes génitaux externes et de l'anus (anesthésie en selle)</b>.</li>
<li><b>Troubles moteurs marqués</b> : paralysie des muscles des MI, amyotrophie, hypotonie.</li>
<li><b>Troubles sphinctériens</b> : incontinence, <b>rétention</b> ; troubles sexuels.</li>
<li>Causes les plus fréquentes : <b>hernie discale et canal lombaire étroit</b> (un CLE qui s'aggrave peut y mener).</li>
<li>Confirmé par <b>IRM</b> : <b>urgence neurochirurgicale</b> → orienter immédiatement vers les urgences.</li>
<li>Pronostic fonctionnel (surtout sphinctérien) : dépend de la <b>durée et de l'intensité de la compression</b> ; traitement : décompression par <b>laminectomie</b> et exérèse de la masse compressive.</li></ul>
<h3>Spondylodiscite (${L(82)})</h3>
<ul><li>Infection du disque pouvant s'étendre à la vertèbre ; germes : <b>BK (bacille de Koch), staphylocoque doré</b>.</li>
<li>Cause <b>iatrogène</b> : infiltration ou intervention chirurgicale (hygiène).</li>
<li>Anamnèse : antécédents médicaux ? épisode infectieux récent ? (l'enfant <b>refuse de s'asseoir</b>).</li>
<li>Signes <b>atypiques : mécaniques ET inflammatoires</b> ; douleur surtout <b>assis &gt; debout &gt; couché</b> (disque comprimé assis) ; <b>syndrome inflammatoire biologique</b>.</li>
<li>À l'imagerie, le disque infecté a un aspect différent d'un disque sain. Traitements cités : chirurgie, infiltration.</li></ul>
<h3>Examen oral (${L(82)})</h3>
<p>Question sur une pathologie + ses traitements ; <b>fracture-tassement, canal lombaire étroit, syndrome de la queue de cheval +++</b> ; comparer deux pathologies (ex. DISH et Baastrup).</p>` }
  );

  add("chapitres",
  { id: "lomb-c15", zone: "lomb", titre: "15. Radiculalgies du MI : définition KCE, introduction, rappels anatomiques", src: ["lomb-R1", "lomb-R2", "lomb-R3", "lomb-R4", "lomb-syn"], html:
`<h3>Définition KCE (${R(2)})</h3>
<ul><li>Douleur radiculaire = <b>douleur du membre inférieur provenant d'une inflammation ou d'une compression d'une racine nerveuse</b> (hernie discale, sténose dégénérative du canal ou du foramen).</li>
<li>Siège typiquement dans un (ou plusieurs) <b>dermatome(s)</b>.</li>
<li>Provoquée par la <b>flexion ou le Valsalva en cas de hernie</b>, par l'<b>extension en cas de sténose</b> ; associée ou non à des signes neurologiques (insensibilité/paresthésies dans le dermatome, réflexes perturbés, faiblesse dans le myotome).</li>
<li>Elle prédomine sur la lombalgie chez certains, est isolée chez d'autres. Sciatalgies et cruralgies sont des douleurs radiculaires ; radiculopathie et syndrome radiculaire sont inclus sous « douleur radiculaire ».</li>
<li><b>Composante neuropathique</b> possible (brûlure continue non modifiée par le mouvement, picotements, allodynie) : PEC très difficile (chirurgie de décompression rarement efficace) → à <b>éviter à tout prix</b>.</li>
<li>Annotations : douleur seule sans perte de force → on n'opère pas ; perte de force en plus → on opère. On peut avoir une hernie discale sans compression radiculaire (${R(1)}).</li></ul>
<h3>Introduction (${R(3)})</h3>
<ul><li>Principale <b>complication des lombalgies communes</b> ; dominée par la <b>sciatique commune</b> et la <b>cruralgie</b>.</li>
<li><b>Sciatique</b> : compression des racines <b>L5 ou S1</b> (douleur fesse, face postérieure de cuisse, mollet).</li>
<li><b>Cruralgie</b> (nerf crural) : compression des racines <b>L3 ou L4</b> (douleur face antérieure de cuisse).</li>
<li>Diagnostic souvent facile et clinique, mais certains tableaux sont plus difficiles.</li></ul>
<h3>Rappels anatomiques (${R(4)})</h3>
<ul><li>La racine <b>L5</b> sort par le trou de conjugaison <b>L5/S1</b> et est irritée en regard du <b>DIV L4/L5</b>.</li>
<li>La racine <b>S1</b> sort par le <b>1er trou sacré</b> et est irritée en regard du <b>DIV L5/S1</b>.</li>
<li>C'est la <b>dégénérescence du DIV</b> qui est source de hernie discale.</li>
<li>Selon la sortie du noyau : hernie <b>médiane</b> (au centre), <b>postéro-latérale</b> (comprime la racine sous-jacente), <b>foraminale</b> (plus latérale, comprime la racine qui sort du foramen de cet étage).</li></ul>` },

  { id: "lomb-c16", zone: "lomb", titre: "16. Le DIV : rappels, composition, innervation, douleur en barre", src: rng("lomb-R", 5, 12).concat(["lomb-syn"]), html:
`<p>(Les généralités sur le disque sont aussi traitées dans la zone « Généralités ».)</p>
<h3>Rappels (${R(5)})</h3>
<ul><li>Les DIV = <b>1/3 de la hauteur</b> de la colonne lombaire ; leur épaisseur conditionne l'amplitude.</li>
<li>Fibro-cartilage lenticulaire ; rôle d'<b>amortissement</b> (propriétés plutôt élastiques).</li>
<li>Le DIV est <b>précontraint</b> : la pression hydrostatique du noyau résiste à la compression, les lamelles de l'annulus au cisaillement (pression interne jamais nulle).</li></ul>
<h3>Composition (${R(6)}, ${R(7)})</h3>
<ul><li><b>Nucleus pulposus</b> : gel riche en protéoglycanes + collagène I (texte de la diapo ; annotation « + collagène II »)${W}, <b>80 % d'eau</b>, proche du cartilage hyalin, nourri par <b>imbibition</b> (compressions/décompressions).</li>
<li><b>Annulus fibrosus</b> : réseau de fibres de collagène en couches d'orientation différente (solidité), s'apparente à un ligament.</li>
<li><b>Plaque vertébrale</b> (cartilage hyalin) enchâssant le disque aux plateaux.</li>
<li><b>Point faible : partie postéro-latérale</b> de l'anneau (fibres postérieures plus minces, LCVP faible et mince à ce niveau, nucléus un peu plus en arrière).</li></ul>
<h3>Innervation (${R(8)} à ${R(11)})</h3>
<ul><li>Disque sain : <b>seule la périphérie de l'annulus est innervée</b> ; si dégénérescence : <b>néo-innervation</b> vers les couches internes.</li>
<li>Récepteurs à la douleur : <b>partie postérieure de l'annulus</b> ; lien avec l'innervation des paravertébraux (contractures).</li>
<li><b>Nerf sinu-vertébral</b> (racine antérieure) : fibres métamériques <b>25 %</b>, fibres orthosympathiques <b>75 %</b> (ganglion → chaîne sympathique → <b>racine L2</b> → moelle). Il innerve LCVP et LCVA, périphérie de l'annulus, partie antérieure de la dure-mère, corps vertébral, lames, ligaments jaunes.</li>
<li>La racine postérieure innerve tout le segment vertébral postérieur (ligamentaire, musculaire, cutané).</li></ul>
<h3>Douleur en barre (${R(11)}, ${R(12)})</h3>
<ul><li>Anomalie discale <b>sous L2</b> → <b>douleur en barre diffuse</b> lombaire : les afférences discales passent par la chaîne orthosympathique et rejoignent la moelle en <b>L2</b> → aucune discrimination possible.</li>
<li>Seule L2 a des rameaux sensitifs cutanés pour une grande bande du bas du dos → les douleurs discogènes peuvent être soulagées par des injections (corticoïdes) sur cette racine (diagnostic et thérapeutique).</li>
<li>Clinique : <b>discal</b> = mieux en extension, douleur en flexion, ne sait pas rester assis ; <b>arthrose</b> = mieux en flexion, douleur en inclinaison homolatérale, extension, rotation hétérolatérale, ne sait pas rester longtemps debout.</li></ul>` },

  { id: "lomb-c17", zone: "lomb", titre: "17. Vieillissement et dégénérescence discale", src: rng("lomb-R", 13, 19).concat(["lomb-qe", "lomb-syn"]), html:
`<h3>Vieillissement discal (${R(13)}, ${R(14)})</h3>
<ul><li>Diminution de la densité cellulaire, de la concentration en protéoglycanes et en eau, du renouvellement du collagène (fibres plus épaisses).</li>
<li>Pression hydrostatique du nucleus diminuée → zone centrale rétrécie → pression accrue sur l'annulus qui bombe (« pneu dégonflé »).</li>
<li>Visible à l'IRM (T2) ; <b>ne traduit pas un processus pathologique</b>.</li></ul>
<h3>Dégénérescence discale (${R(15)} à ${R(17)})</h3>
<ul><li><b>Fissures de l'anneau dès 20 ans</b> + dégénérescence du noyau.</li>
<li>Les fissures radiaires progressent vers la partie <b>postérieure ou postéro-latérale</b> → favorisent la <b>protrusion</b>.</li>
<li>Efforts de charge répétés, surtout <b>compression + flexion</b>, favorisent la progression des fissures et la protrusion du nucléus.</li>
<li>Hernie de Schmorl : hernie du noyau à travers la plaque sous-chondrale (plutôt Scheuermann) (${R(16)}).</li>
<li>Passage vieillissement → dégénérescence : <b>âge, stress mécanique (activité professionnelle), polymorphisme génétique</b> ; sous stress mécanique, le disque vieilli répartit mal les pressions (zones d'hyper- et d'hypopression), métabolisme diminué → <b>cercle vicieux et inflammation locale</b>.</li></ul>
<h3>Biomécanique de la dégénérescence (« cascade ») (${R(19)}) – EXAMEN</h3>
<ol><li>Débute dans le nucléus : <b>diminution des protéoglycanes</b>, <b>fibrose du collagène (II → I)</b>.</li>
<li><b>Déshydratation</b> (teneur en eau diminuée).</li>
<li><b>Diminution de la pression hydrostatique</b> (perte du pouvoir d'inflation du noyau).</li>
<li><b>Perte +++ de l'absorption des chocs</b>.</li>
<li><b>Disque instable</b> durant la phase initiale → changements morphologiques (classifications diverses).</li></ol>` },

  { id: "lomb-c18", zone: "lomb", titre: "18. Hernies discales : degrés, topographie, racines atteintes, remarques", src: rng("lomb-R", 18, 28).concat(["lomb-qe", "lomb-syn"]), html:
`<h3>Degré d'atteinte discale (${R(18)}, ${R(20)}, ${R(21)}) – EXAMEN : savoir dessiner</h3>
<table class="mt"><tr><th>Type</th><th>Description</th><th>Clinique</th></tr>
<tr><td><b>Bombement</b></td><td>Pas encore une hernie : débord global, concentrique, ± régulier et symétrique au-delà des plateaux, lié à la perte de hauteur du disque</td><td>« Le mieux »</td></tr>
<tr><td><b>Protrusion</b></td><td>Débord focal à <b>base frontale plus large</b> que ses autres dimensions ; annulus partiellement rompu ; limitée par la couche superficielle de l'annulus + <b>LCVP (non rompu)</b></td><td>Symptomatique dans <b>22 %</b> ; technique d'hyperextension possible</td></tr>
<tr><td><b>Extrusion</b></td><td>Débord focal à <b>base plus étroite</b> que le diamètre du débord, avec ou sans communication ; matériel passé à travers l'annulus externe, fragment pressurisé ; <b>LCVP déchiré</b></td><td>Symptômes dans <b>90 %</b> ; pas de technique d'hyperextension pour faire « rentrer » la hernie</td></tr>
<tr><td><b>Fragment exclu</b></td><td>Fragment loin du disque, <b>solution de continuité</b> avec le disque d'origine</td><td><b>100 %</b> symptomatique, « le pire »</td></tr></table>
<p>Une hernie peut se résorber seule ; bon taux de guérison naturelle en <b>8 à 12 mois</b>. Si pas de douleur en extension lors d'une extrusion, on peut travailler en extension.</p>
<h3>Topographie (${R(22)} à ${R(24)})</h3>
<ul><li><b>Médiane</b> : peu de chance de comprimer une racine ; si volumineuse : compression bilatérale ou <b>syndrome de la queue de cheval (6 %)</b>.</li>
<li><b>Postéro-latérale (80 %)</b> : comprime la racine <b>sous-jacente</b> (HD L4/L5 → <b>L5</b>).</li>
<li><b>Foraminale</b> : comprime la racine <b>de son étage</b> (HD L4/L5 → <b>L4</b>).</li>
<li>Extra-foraminale (rare).</li>
<li>Au <b>lombaire</b>, le nerf rachidien porte le nom de la vertèbre <b>sus-jacente</b> ; au <b>cervical</b>, de la vertèbre <b>sous-jacente</b>.</li></ul>
<h3>Atteintes correspondantes (${R(25)})</h3>
<table class="mt"><tr><th>Racine</th><th>HD postéro-latérale</th><th>HD foraminale</th></tr>
<tr><td>L3</td><td>L2/L3</td><td>L3/L4</td></tr><tr><td>L4</td><td>L3/L4</td><td>L4/L5</td></tr><tr><td>L5</td><td>L4/L5</td><td>L5/S1</td></tr><tr><td>S1</td><td>L5/S1</td><td>—</td></tr></table>
<p>Les 2 racines les plus souvent comprimées : <b>L5 et S1</b>. La hernie discale est une atteinte <b>périphérique</b> (${R(26)}).</p>
<h3>Selon la taille (${R(27)})</h3>
<ul><li>Risque de compression proportionnel à l'importance de la protrusion.</li>
<li><b>100 % des hernies exclues</b> et <b>90 % des trans-ligamentaires</b> sont symptomatiques ; <b>22 % des sous-ligamentaires</b>.</li>
<li>Les racines sont ± adhérentes de part et d'autre du DIV : compression au point de contact + <b>étirement</b> de la racine.</li>
<li>Ex. compression L3 : perte de force du quadriceps, douleur, perte de sensibilité.</li></ul>
<h3>Remarques (${R(28)})</h3>
<ul><li>Sévérité des symptômes pas toujours corrélée à la taille de la HD.</li><li>On peut guérir en gardant sa HD ; la chirurgie ne guérit pas tous les patients (échecs → douleurs neuropathiques).</li><li>Résorption spontanée → processus de cicatrisation ; amélioration par AINS → phénomène inflammatoire.</li><li>Sur cadavre : une pression axiale ne suffit pas à créer une HD ; il faut un DIV <b>déjà fissuré et dégénéré</b>.</li></ul>` },

  { id: "lomb-c19", zone: "lomb", titre: "19. Lombalgie discale, foramen, étiologies et mécanisme de compression, urgence", src: rng("lomb-R", 29, 35).concat(["lomb-qe", "lomb-syn"]), html:
`<h3>Lombalgie discale – signes cliniques (${R(29)}) – EXAMEN</h3>
<ul><li>Apparaît souvent après un effort en <b>flexion ou torsion</b>.</li>
<li>Douleur à la <b>toux, Valsalva, flexion, en position assise</b> ; douleur lors du <b>maintien d'une position</b>.</li>
<li>Douleur <b>en barre</b>, irradiation <b>inguinale</b> (innervation orthosympathique → L2).</li>
<li><b>Attitude antalgique</b> pour décomprimer une partie du disque (shift du bassin) – ne pas la corriger de force.</li>
<li>Douleur <b>assis &gt; debout &gt; marche</b> ; conduite très douloureuse.</li>
<li><b>Soulagée par l'accentuation de la lordose</b> (extension).</li></ul>
<p>Comparer avec une lombalgie « classique » (colonne postérieure) : voir chapitre 8. Exemple d'image HD L4/L5 (${R(30)}).</p>
<h3>Foramen intervertébral (${R(31)}, ${R(32)})</h3>
<ul><li>Limites : <b>avant</b> = face postérieure du corps vertébral + rebord discal postérieur + LCVP ; <b>arrière</b> = articulations interapophysaires + capsules + ligament jaune ; <b>haut</b> = pédicule de la vertèbre sus-jacente ; <b>bas</b> = pédicule de la sous-jacente.</li>
<li>Contenu : <b>nerf rachidien</b> (racine motrice antérieure, sensitive postérieure), <b>nerf sinu-vertébral</b>, <b>artère spinale latérale</b>, <b>veines spinales</b>.</li>
<li>Rapport contenant/contenu : de volumineux ostéophytes n'entraînent pas forcément de souffrance radiculaire. Sténose foraminale visible à l'IRM.</li></ul>
<h3>Étiologies des compressions radiculaires (${R(33)})</h3>
<p>HD, hypertrophie du ligament jaune, ostéophyte, kystes arthro-synoviaux, découverture du disque → <b>spondylolisthésis</b>, méningiome, neurinome, tumeur osseuse (mêmes causes en cervical et en lombaire).</p>
<h3>Mécanisme de la compression (${R(34)} – pas à apprendre)</h3>
<ol><li>Tronc fléchi : tassement discal antérieur, noyau chassé vers l'arrière à travers les déchirures de l'annulus.</li><li>Mise en compression (soulèvement) : le noyau recule au contact du LCVP richement innervé → douleur.</li><li>Redressement : les fissures se referment, le noyau reste coincé sous le LCVP → douleur violente, conflit avec le nerf rachidien (souvent postéro-latéral, là où le LCVP est le plus mince).</li></ol>
<h3>Quand la HD devient-elle une urgence ? (${R(35)})</h3>
<p><b>Quand il y a une perte de force (marquée +++)</b>. Une douleur lombaire très intense seule n'est pas une urgence (sauf trauma) : on n'opère pas sur la seule douleur (risque de douleurs neuropathiques). Le patient quasi paralysé est opéré ; les autres : on surveille l'évolution.</p>` },

  { id: "lomb-c20", zone: "lomb", titre: "20. Tests neurologiques : irritation dure-mérienne et pression intra-rachidienne", src: rng("lomb-R", 36, 50).concat(["lomb-qe", "lomb-syn"]), html:
`<h3>Examen neurologique (${R(36)})</h3>
<p><b>F + R + T + Se</b> (force, réflexes, tonus, sensibilité) : recherche d'irritation radiculaire, territoires sensitifs, ROT, force. Les tests peuvent être demandés en pratique (${R(37)}).</p>
<h3>Irritation dure-mérienne (${R(37)})</h3>
<ul><li>Douleurs lombaires déclenchées par la <b>traction sur la dure-mère</b> : Lasègue, flexion cervicale, Kernig (actif), Brudzinski (passif).</li>
<li>Par l'<b>élévation de la pression intra-rachidienne</b> : toux, Valsalva (Milgram : retiré).</li></ul>
<h3>Manœuvre de Lasègue (${R(38)} à ${R(42)})</h3>
<ul><li>Patient en DD ; le thérapeute réalise une <b>flexion de hanche passive, genou en extension</b> ; le patient dit stop quand il reconnaît sa douleur. Commencer par le côté <b>controlatéral</b> (sain), puis le côté de la radiculalgie.</li>
<li>Positif si reproduit la symptomatologie, normalement entre <b>20 et 70°</b> de flexion de hanche.</li>
<li>Douleur <b>lombaire</b> → irritation de la <b>dure-mère</b> ; <b>radiculalgie</b> → <b>Lasègue vrai</b>.</li>
<li>Essentiellement racines <b>L5/S1</b> (négatif pour une atteinte L3).</li>
<li>L'irritation est d'autant plus importante que le signe apparaît <b>tôt</b>.</li>
<li><b>Sensibilité 92 %, spécificité 28 %</b> → test pour déceler une radiculalgie, pas spécifiquement une HD ; intéressant quand il est négatif.</li>
<li><b>Manœuvres de sensibilisation</b> (on redescend de 10°) : <b>Bragard</b> = −10° + <b>flexion dorsale</b> de cheville ; <b>Néri</b> = + <b>flexion de nuque</b> ; −10° + <b>adduction et rotation interne</b> de hanche = <b>piriforme</b>. Si Lasègue négatif, on ne fait pas les autres.</li>
<li>Rapprochement des racines de la partie antérieure du canal lombaire (${R(41)}).</li>
<li><b>Faux positifs</b> : douleur liée à la prise à la cheville, tiraillement des IJ → demander si le patient <b>reconnaît sa douleur</b> ; tendinose des IJ : test aussi positif → confirmer par test isométrique.</li>
<li><b>Lasègue controlatéral positif → HD massive !!!</b> (bonne spécificité et sensibilité) (${R(42)}).</li></ul>
<h3>Slump test (${R(43)}, ${R(44)})</h3>
<ul><li>Positif si les <b>symptômes neurologiques</b> sont reproduits ; savoir le distinguer d'une raideur des IJ.</li>
<li>Séquentiel, <b>sensibilité +++</b> : assis en <b>délordose maximale</b> → <b>flexion cervicale</b> maximale → <b>flexion de hanche + extension de genou</b> → <b>flexion dorsale</b> de cheville → rotation interne du MI → <b>toux</b>.</li>
<li>Accumulation des contraintes d'origine discale sur les racines du nerf sciatique (racines L4-L5-S1 selon la Synthèse).</li></ul>
<h3>Tests retirés du cours (${R(45)} à ${R(48)}, ${R(50)})</h3>
<p>Brudzinski (passif), Kernig (actif), Bow-string (signe de la corde de l'arc : pied sur l'épaule de l'examinateur, hanche à 90°, pression forte dans le creux poplité), Milgram (flexion isométrique des hanches jambes tendues en DD, très sensible) : <b>« ON ENLÈVE »</b>.</p>
<h3>Élévation de la pression intra-rachidienne (${R(49)})</h3>
<p><b>Toux, Valsalva</b> (expiration forcée contre résistance) : <b>plutôt spécifique</b> ; bonne indication d'atteinte discale (demander au patient de tousser devant nous).</p>` },

  { id: "lomb-c21", zone: "lomb", titre: "21. ROT, force, sensibilité et racines L3-S1 ; mise en pratique", src: rng("lomb-R", 51, 64).concat(["lomb-qe", "lomb-syn"]), html:
`<h3>Contrôle des ROT (${R(52)}, ${R(53)})</h3>
<ul><li>Patient bien relâché, <b>hors du champ visuel</b>, <b>comparatif</b>, au marteau, tendon bien mis en tension ; si diminué → compression de racine ?</li>
<li><b>Manœuvre de Jendrassik</b> si nécessaire (MI : le patient accroche ses doigts et tire ; MS : serrer les dents).</li>
<li>2 ROT importants : <b>rotulien : L2, L3, L4</b> ; <b>achilléen : S1</b> ; <b>L5 : pas de ROT !!!</b></li>
<li>Positions : rotulien patient assis sur table ; achilléen genou sur une chaise (avec coussin), pied en dehors.</li></ul>
<h3>Contrôle de la force (${R(54)} à ${R(57)})</h3>
<ul><li>Tests <b>en charge</b>, <b>suffisamment longtemps</b> et <b>plusieurs fois</b> (éviter les faux négatifs ; déficit parfois très minime), comparatifs.</li>
<li>Muscle « révélateur » : <b>L3</b> : quadriceps → se relever d'une chaise en unipodal ; <b>L4</b> : releveurs du pied → dorsiflexion debout contre résistance ou marche sur les talons ; <b>L5</b> : <b>LEH</b> (relever le gros orteil contre résistance), marche sur les talons (aussi en unipodal), + <b>moyen fessier en DLAT</b> ; <b>S1</b> : <b>marche sur la pointe des pieds</b> (aussi en unipodal).</li>
<li>Détails (${R(57)}) : tibial antérieur (L4, L5), LEO (L5, S1), LEH (L5, S1) ; triceps sural (S1, S2), LFO et LFH (L5, S1, S2), tibial postérieur et fibulaires (L5, S1). Retenir <b>un muscle par racine</b>. Côté faible : le pied/talon descend vers le sol à la marche.</li></ul>
<h3>Racines (${R(58)} à ${R(61)}) – « Décrire les racines en lombaire »</h3>
<table class="mt"><tr><th></th><th>L3</th><th>L4</th><th>L5</th><th>S1</th></tr>
<tr><td>Hernie</td><td>Post-lat L2/L3 ; foraminale L3/L4</td><td>Post-lat L3/L4 ; foraminale L4/L5</td><td>Post-lat L4/L5 ; foraminale L5/S1</td><td>Post-lat L5/S1</td></tr>
<tr><td>Dermatome</td><td>Face antérieure de la cuisse et du genou</td><td>Face latérale (de la cuisse) puis bord interne de la jambe → malléole interne</td><td>Face externe de la jambe, bord interne et dos du pied</td><td>Malléole externe, bord externe du pied, plante du pied${W}</td></tr>
<tr><td>Myotome</td><td>Quadriceps</td><td>Quadriceps, tibial antérieur</td><td>Extenseur de l'hallux, releveurs (avec L4), moyen fessier (L4, S1)</td><td>Triceps sural, grand fessier (avec L5, S2), fibulaires (avec L5)</td></tr>
<tr><td>Réflexe</td><td>Rotulien</td><td>Rotulien</td><td><b>AUCUN</b></td><td>Achilléen</td></tr>
<tr><td>Sclérotome</td><td>—</td><td>LLI de cheville</td><td>Grand trochanter, « serrage coup de pied »</td><td>Ischion</td></tr></table>
<p>Sclérotome = partie du squelette plus sensible (à la palpation) ; toujours associé au dermatome.</p>
<h3>Examen des territoires sensitifs (${R(62)}, ${R(63)})</h3>
<p>Hypo- et (hyper)esthésie ; hors du champ visuel ; comparatif (les 2 côtés en même temps) ; rarement précis (variations anatomiques des dermatomes).</p>
<h3>Mise en pratique (${R(64)})</h3>
<p>Diapo de mise en pratique des tests (Lasègue, Slump, toux/Valsalva, ROT, force en charge, dermatomes). Retenir pour l'atteinte radiculaire : <b>toux, Valsalva, Slump, Lasègue</b> (Synthèse). Racine = émergence : on teste myotome, réflexe, dermatome ; tronc nerveux : territoires moteurs et sensitifs. Radiculopathie = maladie du nerf ; radiculalgie = douleur (${R(67)}).</p>` },

  { id: "lomb-c22", zone: "lomb", titre: "22. Lombalgies d'origine non rachidienne : syndrome abdominal aigu, lithiase rénale", src: ["lomb-R65", "lomb-R66", "lomb-R67", "lomb-qe", "lomb-syn"], html:
`<h3>Causes (${R(65)}) – question d'examen</h3>
<ul><li><b>Système urinaire</b> : lithiase, infection, tumeur.</li>
<li><b>Système génital</b> : fibrome utérin, rétroversion utérine, salpingite, endométriose.</li>
<li><b>Système digestif</b> : colite, appendicite…</li></ul>
<p>Ce qui irradie dans le bas du dos et le sacrum : systèmes urinaire, génital, digestif. Toute douleur non mécanique n'est pas de notre ressort : si on ne sait pas reproduire la douleur par un mouvement ou un test connu, il y a un souci.</p>
<h3>Syndrome abdominal aigu (${R(66)} – « pas apprendre » sur la diapo)${W}</h3>
<ul><li>Anamnèse : pyrexie, nausées/vomissements, douleur abdominale (et lombaire), absence de selles ; peut s'installer lentement ; symptômes pauvres chez la personne âgée.</li>
<li>Examen : absence de péristaltisme, défense et douleur à la palpation (Synthèse : test du rebond, test médical).</li></ul>
<h3>Lithiase rénale (${R(67)})</h3>
<ul><li>Contexte de <b>déshydratation</b> : personne âgée, chaleur.</li>
<li><b>Colique néphrétique</b> : la lithiase obstrue l'uretère.</li>
<li><b>Pas de douleur mécanique</b> ; douleur <b>latéralisée</b>, irradiations multiples ; douleur <b>en crampes</b> ; non améliorée par un changement de position ; <b>besoin de bouger ++</b> ; non améliorée par AINS/antalgiques.</li></ul>` }
  );

  // ---------- Pathologies ----------
  const P = (id, titre, court, resume, sections, src) => ({ id: "lomb-" + id, zone: "lomb", titre, court, resume, sections: sections.map(([t, h]) => ({ titre: t, html: h })), src });
  add("pathos",
  P("commune", "Lombalgie commune (aiguë, non spécifique)", "Douleur entre la 12e côte et le pli fessier, irradiation sans dépasser le genou ; guérit souvent spontanément.",
    ["Aiguë &lt; 1 mois, subaiguë 1-3 mois, chronique &gt; 3 mois.", "Non spécifique = « commune » : la plus fréquente.", "KCE : gestion expectative, rassurer, rester actif, <b>« bouger est le meilleur médicament »</b>."],
    [["Définition", `<p>Douleur de la région lombaire entre la <b>12e côte et le pli fessier</b>, pouvant irradier dans les fesses ou la face postérieure des cuisses <b>sans dépasser les genoux</b> (${L(3)}). Lombalgie = symptôme. Classement par durée (aiguë &lt; 1 mois, subaiguë 1-3 mois, chronique &gt; 3 mois) et par type (spécifique/symptomatique vs non spécifique/commune, la plus fréquente) (${L(4)}).</p>`],
     ["Épidémiologie et facteurs de risque", `<ul><li>Belgique : ~70 % des adultes au moins une fois dans leur vie, 42 % au moins une fois par an, 5 % de nouveaux cas/an (${L(7)}, ne pas retenir par cœur).</li><li>Pic 40-70 ans ; plus sévère chez le sujet âgé ; l'âge favorise la chronicité (${L(6)}).</li><li>FR : génétique (dégénérescence discale), obésité, métier (charges lourdes) ; 1re cause d'accident du travail avec arrêt et avec incapacité permanente partielle (${L(8)}).</li></ul>`],
     ["Clinique et bilan", `<ul><li>Douleur souvent bilatérale, en barre, dans le bas du dos ; <b>mécanique</b> (au mouvement, soulagée au repos). Un lombalgique classique n'est pas censé décrire une douleur inflammatoire (Synthèse).</li><li>Bilan : constat d'attitude, bilan de la douleur (localisation, irradiations, facteurs déclenchants, évolution, type, EVA, médicaments, antécédents), bilan articulaire actif (étoile de Maigne), activation transverse/multifides, extensibilité, proprioception, questionnaires (Oswestry, Örebro, STarT Back), sacro-iliaques et hanches (${L(9)}-${L(11)}).</li></ul>`],
     ["Drapeaux", `<p>Exclure les drapeaux rouges (âge &lt; 20 ou &gt; 55 ans, douleur non soulagée par le repos, antécédent de cancer, douleur nocturne/raideur matinale &gt; 30 min, AEG, perte de poids, trauma) (${L(20)}) ; dépister les drapeaux jaunes (croyances, émotions, évitement, dépendance aux traitements passifs) (${L(16)}).</p>`],
     ["Imagerie", `<p>Seulement si suspicion de lombalgie non mécanique (sciatique déficitaire), de fracture-tassement, évolution rebelle &gt; 6 semaines, ou impact attendu sur le traitement (${L(17)}). Sinon inutile (affiche KCE, ${L(18)}).</p>`],
     ["Traitement (KCE, épisode aigu)", `<ul><li>Gestion <b>expectative</b> ; <b>faciliter l'auto-gestion</b> : rassurer, démédicaliser, gérer les inquiétudes, <b>encourager l'activité</b> et la reprise rapide des activités et du travail (${L(12)}).</li><li>Médicaments si nécessaire : AINS oraux dose minimale, durée minimale ; pas de paracétamol seul systématique, pas de morphiniques systématiques, pas d'antidépresseurs/antiépileptiques/myorelaxants (${L(13)}).</li><li>Pas de kiné systématique à ce stade ; pas de ceinture, corset, semelles, tractions, électrothérapie (US, TENS…), ni d'injections non épidurales ; pas de référence au spécialiste sauf drapeaux rouges ; pas de chirurgie (${L(14)}).</li><li>Questions exam (TTT kiné aigu et chronique) : aigu = évolution spontanée, exercices ; rééducation par l'exercice (prouvée).</li></ul>`],
     ["Pronostic", `<p>Guérit souvent spontanément mais peut récidiver ; risque de chronicisation (voir lombalgie chronique) (${L(5)}).</p>`]],
    ["lomb-L3", "lomb-L4", "lomb-L5", "lomb-L9", "lomb-L12", "lomb-L13", "lomb-L14", "lomb-L17", "lomb-syn"]),

  P("chronique", "Lombalgie chronique", "Lombalgie &gt; 3 mois : sensibilisation centrale, floutage cortical, PEC pluridisciplinaire, exercice actif.",
    ["&gt; 3 mois d'évolution.", "Facteurs de chronicité : usage excessif du dos, vibrations, travail difficile, insatisfaction, stress, inactivité, imagerie « grave », douleur +++, pas de prévention, yellow flags.", "Exercice : efficace à court et long terme ; chirurgie : pas de supériorité."],
    [["Définition et physiopathologie", `<p>Lombalgie de plus de <b>3 mois</b> (${L(4)}). Système de la douleur <b>sensibilisé</b> ; <b>floutage cortical / amnésie sensori-motrice</b> : troubles de la perception du corps, moins bonne discrimination (amnésie sensorielle), altération du schéma corporel (amnésie motrice) (${L(24)}). Le système nerveux est plastique : rien n'est figé.</p>`],
     ["Facteurs de risque de passage à la chronicité", `<ul><li>Utilisation excessive du dos (manutention, postures prolongées)</li><li>Exposition aux vibrations</li><li>Travail physique difficile</li><li>Insatisfaction au travail</li><li>Stress</li><li>Inactivité</li><li>Gravité de l'atteinte confirmée par imagerie</li><li>Douleur +++</li><li>Absence de conseil de prévention dans l'entreprise</li><li>Facteurs psycho-sociaux (yellow flags) – importance des facteurs psy (${L(25)}, ${L(26)})</li></ul>`],
     ["Bilans", `<p>Douleur, incapacité fonctionnelle, bilan clinique, évaluation socio-professionnelle et psychologique → PEC <b>pluridisciplinaire</b> (médecin, MPR, rhumato, neuro, psy, kiné, assistante sociale, médecine du travail, chirurgien, médecine de la douleur), milieu hospitalier (${L(27)}).</p>`],
     ["Traitement kiné", `<ul><li><b>Exercices</b> : efficaces à court et long terme sur la douleur, la capacité fonctionnelle, la force, la durée d'arrêt de travail, les récidives (${L(29)}).</li><li>Désensibiliser : hands-on, attitude, discours, <b>alliance thérapeutique</b> ; doser l'exercice (trop d'exercice peut augmenter la douleur chez le sensibilisé) (${L(23)}).</li><li>Exercices <b>actifs</b>, <b>répétés</b>, <b>nouveaux</b>, avec options (${L(24)}).</li><li>Éducation, travail sur les croyances ; adresser au psychologue si stress/facteurs psy (Questions exam).</li></ul>`],
     ["Traitement médical et autres", `<ul><li>AINS, paracétamol ; opioïdes faibles (tramadol, codéine) : améliorent douleur, fonction, qualité de vie mais effets indésirables ; morphiniques pour patients sélectionnés (échec des traitements conventionnels) ; antidépresseurs/antiépileptiques si composante neuropathique (${L(28)}).</li><li>Infiltrations : pas de preuve claire d'efficacité marquée (${L(29)}).</li><li>TCC, hypnose (composante émotionnelle, la plus importante en chronique) ; yoga/taï-chi : semble efficace ; acupuncture : court terme, pas mieux que placebo ; chirurgie : pas de supériorité significative (${L(30)}).</li></ul>`]],
    rng("lomb-L", 23, 30).concat(["lomb-qe", "lomb-syn"])),

  P("fibro", "Lombalgie dans le cadre d'une fibromyalgie", "Trouble de la modulation centrale de la douleur ; lombalgie + fatigue, sommeil non réparateur, autres douleurs ; imagerie et biologie normales.",
    ["Seuil douloureux abaissé, anomalies de la sérotonine, allodynie.", "3 symptômes clés : fatigue, sommeil non réparateur, mémoire/concentration.", "Traitement : actif +++ (2x/semaine, 30-60 min)."],
    [["Définition", `<p>Trouble de la <b>modulation centrale</b> de la douleur : dysfonctionnement des voies nociceptives et neuropathiques ; seuil douloureux abaissé, anomalies des neurotransmetteurs (sérotonine), <b>allodynie</b> (${L(31)}).</p>`],
     ["Clinique", `<p>Lombalgie parfois au premier plan, mais aussi <b>fatigue, troubles du sommeil, autres localisations douloureuses</b> ; manifestations neuropsy, uro-génitales, digestives, thoraciques, neurovégétatives (${L(31)}).</p>`],
     ["Diagnostic", `<ul><li>Points douloureux listés (${L(32)}) : occiput, C5-C7, bord supérieur du trapèze, sus-épineux, 2e côte, 2 cm sous l'épicondyle, quadrant supéro-externe fessier, grand trochanter, patte d'oie.</li><li>19 zones de douleur (WPI, 0 à 19) (${L(33)}).</li><li>3 symptômes clés : fatigue, sommeil non réparateur, mémoire/concentration (${L(34)}).</li><li>Diagnostics différentiels nombreux ; <b>imagerie et biologie normales</b>.</li></ul>`],
     ["Traitement", `<ul><li>Non pharmacologique : exercices (étirements, aérobie/anaérobie), piscine ou non, efficaces dès <b>2x/sem, 30-60 min</b> ; méditation en mouvement (fatigue, sommeil) ; relaxation peu efficace ; pleine conscience et acupuncture semblent efficaces (${L(35)}).</li><li>Pharmacologique : paracétamol peu efficace ; tramadol, codéine (effets secondaires) ; antidépresseurs, antiépileptiques ; pas d'opioïdes forts, antipsychotiques, AINS, cannabinoïdes.</li></ul>`]],
    rng("lomb-L", 31, 35).concat(["lomb-syn"])),

  P("discale", "Lombalgie discale", "Douleur en barre, à la flexion, assis, toux/Valsalva ; soulagée par l'extension (lordose).",
    ["Effort en flexion/torsion.", "Douleur assis &gt; debout &gt; marche ; toux, Valsalva.", "Soulagée par l'accentuation de la lordose."],
    [["Physiopathologie", `<p>Disque dégénéré (fissures postéro-latérales) ; innervation discale orthosympathique rejoignant la moelle par <b>L2</b> → <b>douleur en barre</b> diffuse, irradiation inguinale (${R(11)}, ${R(12)}).</p>`],
     ["Signes cliniques", `<ul><li>Apparaît souvent après un effort en <b>flexion ou torsion</b>.</li><li>Douleur à la <b>toux, Valsalva, flexion, assis</b> ; douleur au <b>maintien d'une position</b>.</li><li>Douleur en barre, irradiation inguinale.</li><li>Attitude antalgique (shift du bassin) pour décomprimer le disque.</li><li>Douleur <b>assis &gt; debout &gt; marche</b>${W}.</li><li><b>Soulagée par l'accentuation de la lordose</b> (extension) (${R(29)}).</li><li>Questions exam (douleur discale) : douleur au Valsalva/toux, à la compression axiale, en flexion ; diminue en extension.</li></ul>`],
     ["Diagnostic différentiel", `<p>Atteinte de la colonne postérieure (facettaire) : douleur debout &gt; assis, en extension, inclinaison homolatérale, rotation controlatérale, soulagée en flexion, non influencée par la toux (${L(40)}).</p>`],
     ["Traitement kiné (Questions exam)", `<ul><li>Renforcement des muscles profonds (multifides, transverse)</li><li>Prise de conscience du schéma corporel</li><li>Mobilisations vers l'extension</li><li>Étirements dynamiques</li></ul><p>Synthèse : éviter les exercices en flexion et en rotation.</p>`],
     ["Traitement médical", `<p>Infiltrations ; chirurgie si perte de force (Questions exam).</p>`]],
    ["lomb-R11", "lomb-R12", "lomb-R29", "lomb-R30", "lomb-L40", "lomb-qe", "lomb-syn"]),

  P("hernie", "Hernie discale lombaire", "Issue du nucléus à travers l'annulus fissuré ; postéro-latérale (80 %) → racine sous-jacente ; urgence si perte de force.",
    ["Bombement → protrusion (22 % symptomatiques) → extrusion (90 %) → fragment exclu (100 %).", "HD L4/L5 postéro-latérale → L5 ; foraminale → L4.", "L5 et S1 sont les racines les plus touchées."],
    [["Définition et physiopathologie", `<ul><li>Source : <b>dégénérescence du DIV</b> (fissures dès 20 ans vers la partie postéro-latérale, point faible) ; la charge répétée en compression + flexion favorise la protrusion (${R(15)}).</li><li>Une pression axiale seule ne suffit pas : il faut un disque déjà fissuré et dégénéré (${R(28)}).</li><li>Mécanisme : flexion → noyau chassé en arrière ; compression → contact avec le LCVP ; redressement → noyau bloqué, conflit avec le nerf (${R(34)}).</li></ul>`],
     ["Classification (degré)", `<table class="mt"><tr><th>Type</th><th>Caractéristiques</th><th>% symptomatique</th></tr><tr><td>Bombement</td><td>Débord global concentrique, perte de hauteur ; pas une hernie</td><td>—</td></tr><tr><td>Protrusion (sous-ligamentaire)</td><td>Base plus large ; annulus partiellement rompu ; LCVP intact</td><td>22 %</td></tr><tr><td>Extrusion (trans-ligamentaire)</td><td>Base plus étroite ; LCVP déchiré</td><td>90 %</td></tr><tr><td>Fragment exclu</td><td>Solution de continuité avec le disque</td><td>100 %</td></tr></table><p>(${R(20)}, ${R(21)}, ${R(27)})</p>`],
     ["Topographie et racines", `<ul><li>Médiane : rarement compressive ; si volumineuse : bilatérale ou <b>queue de cheval (6 %)</b>.</li><li>Postéro-latérale (<b>80 %</b>) : racine <b>sous-jacente</b> (L4/L5 → L5).</li><li>Foraminale : racine <b>de l'étage</b> (L4/L5 → L4).</li><li>L3 : post-lat L2/L3, foram. L3/L4 ; L4 : post-lat L3/L4, foram. L4/L5 ; L5 : post-lat L4/L5, foram. L5/S1 ; S1 : post-lat L5/S1 (${R(23)}-${R(25)}).</li></ul>`],
     ["Clinique", `<p>Douleur radiculaire dans un dermatome (provoquée par la flexion et le Valsalva), ± troubles sensitifs, ROT diminués, déficit moteur (${R(2)}) ; lombalgie discale associée (${R(29)}). La douleur ne suit pas parfaitement le trajet du nerf (Synthèse).</p>`],
     ["Examen et tests", `<ul><li>Lasègue (20-70°, L5/S1, sens. 92 %, spéc. 28 %), Bragard, Néri ; Lasègue controlatéral + = HD massive ; Slump ; toux/Valsalva (plutôt spécifique) (${R(38)}-${R(49)}).</li><li>ROT (rotulien L2-L4, achilléen S1, pas de ROT pour L5), force en charge, dermatomes (${R(52)}-${R(62)}).</li></ul>`],
     ["Imagerie", `<p>IRM (degré, topographie). La sévérité n'est pas toujours corrélée à la taille ; on peut guérir en gardant sa HD (${R(28)}).</p>`],
     ["Traitement et pronostic", `<ul><li>Bon taux de guérison naturelle en <b>8 à 12 mois</b> ; résorption spontanée possible (${R(21)}).</li><li>Kiné : comme la lombalgie discale (muscles profonds, schéma corporel, mobilisations vers l'extension ; technique d'hyperextension possible pour une protrusion, pas pour une extrusion) (${R(20)}).</li><li>AINS (composante inflammatoire), infiltrations.</li><li><b>Urgence chirurgicale si perte de force marquée</b> ; jamais d'opération sur la seule douleur (${R(35)}).</li></ul>`]],
    rng("lomb-R", 15, 35).concat(["lomb-qe", "lomb-syn"])),

  P("radic", "Radiculalgie lombaire : sciatique et cruralgie", "Douleur du MI par inflammation/compression d'une racine : sciatique (L5, S1), cruralgie (L3, L4).",
    ["Principale complication des lombalgies communes.", "Examen F + R + T + Se ; Lasègue, Slump, toux/Valsalva.", "Perte de force = urgence."],
    [["Définition (KCE)", `<p>Douleur du membre inférieur provenant d'une inflammation ou d'une compression d'une racine (HD, sténose du canal ou du foramen), siégeant dans un ou plusieurs dermatomes ; provoquée par la flexion/Valsalva (hernie) ou l'extension (sténose) ; ± signes neurologiques. Sciatalgies et cruralgies sont des douleurs radiculaires (${R(2)}).</p>`],
     ["Sciatique et cruralgie", `<ul><li><b>Sciatique</b> : racines <b>L5 ou S1</b> → fesse, face postérieure de cuisse, mollet.</li><li><b>Cruralgie</b> : racines <b>L3 ou L4</b> → face antérieure de cuisse (${R(3)}).</li><li>L5 : sort par L5/S1, irritée en regard du DIV L4/L5 ; S1 : sort par le 1er trou sacré, irritée en regard de L5/S1 (${R(4)}).</li></ul>`],
     ["Étiologies", `<p>HD, hypertrophie du ligament jaune, ostéophyte, kystes arthro-synoviaux, spondylolisthésis, méningiome, neurinome, tumeur osseuse (${R(33)}).</p>`],
     ["Examen et tests", `<ul><li><b>F + R + T + Se</b> (${R(36)}).</li><li>Dure-mère : Lasègue (DD, flexion de hanche genou tendu, 20-70°, côté sain d'abord) + Bragard (−10° + FD), Néri (+ flexion de nuque), piriforme (−10° + add + RI) ; Slump (délordose, flexion cervicale, flexion de hanche + extension de genou, FD, RI, toux) (${R(38)}-${R(44)}).</li><li>Pression intra-rachidienne : toux, Valsalva (${R(49)}).</li><li>ROT : rotulien (L2-L4), achilléen (S1), L5 aucun ; force en charge (L3 squat unipodal/relever d'une chaise, L4 marche sur talons, L5 LEH, S1 marche sur pointes) ; dermatomes comparatifs (${R(52)}-${R(62)}).</li><li>Une cruralgie (L3) donne un Lasègue négatif (${R(40)}).</li></ul>`],
     ["Diagnostic différentiel", `<p>Syndrome du piriforme (fausse sciatique : légère douleur sans anesthésie ni perte de force) ; tendinose des IJ (faux positif du Lasègue) ; canal lombaire étroit (Lasègue négatif) (Synthèse, ${R(41)}).</p>`],
     ["Drapeaux / urgence", `<p>Perte de force marquée → urgence chirurgicale ; syndrome de la queue de cheval → urgences (${R(35)}, ${L(80)}).</p>`],
     ["Traitement", `<ul><li>Composante neuropathique à éviter à tout prix (${R(2)}).</li><li>Pas d'opération sur la seule douleur ; on opère si perte de force (${R(2)}, ${R(35)}).</li><li>Infiltrations (agissent surtout sur les radiculalgies selon la Synthèse) ; médrol si les douleurs ne diminuent pas ; neuro-stimulateur pour douleurs neuropathiques (Synthèse).</li></ul>`]],
    rng("lomb-R", 1, 4).concat(rng("lomb-R", 33, 62), ["lomb-syn"])),

  P("facette", "Syndrome des articulaires postérieures (syndrome facettaire)", "Arthrose/atteinte facettaire : douleur debout, en extension, inclinaison homo, rotation contro ; soulagée en flexion.",
    ["Très fréquent.", "Arthrose surtout aux 2 derniers étages, sans corrélation avec la lombalgie.", "Infiltration sur 3 étages (innervation par 3 branches)."],
    [["Définition", `<p>Atteinte des articulaires postérieures (colonne postérieure), très fréquente, souvent responsable de lombalgie ; arthrose visible sur Rx de face et de profil (${L(41)}).</p>`],
     ["Physiopathologie", `<ul><li>Rameau postérieur sensitif plaqué contre le massif articulaire (ligament mamillo-accessoire), divisé en 3 branches (étage, sus-jacent, sous-jacent) (${L(42)}).</li><li>Multicausal : entorse/subluxation ; hypertrophie (capsule, ostéophyte, kyste synovial) comprimant la branche postérieure (${L(44)}).</li></ul>`],
     ["Clinique", `<ul><li>Douleur uni- ou bilatérale ; irradiation fessière possible s'arrêtant au-dessus du genou ; debout &gt; assis ; douleur en DD MI tendus ; aggravée en extension, inclinaison homolatérale, rotation controlatérale ; soulagée en flexion ; non influencée par la toux (${L(40)}).</li></ul>`],
     ["Imagerie", `<p>Rx face/profil ; scanner (une ou deux articulaires, calcification du ligament jaune) ; étude de 188 sujets : arthrose aux 2 derniers étages, augmente avec l'âge, sans corrélation avec la lombalgie (${L(41)}).</p>`],
     ["Traitement kiné", `<ul><li>Expliquer qu'on n'enlève pas l'arthrose mais qu'on diminue la douleur (${L(41)}).</li><li>Synthèse : mobilisation vers la flexion/rétroversion (dos rond-dos creux, genoux vers soi en DD, posture de l'enfant), mobilisations, étirements, massage des contractures, renforcement des muscles profonds (transverse).</li></ul>`],
     ["Traitement médical", `<p>Infiltration souvent efficace mais pas toujours durable ; meilleure sur <b>3 étages</b> ; échecs expliqués par la variabilité de l'innervation (${L(41)}, ${L(42)}). Pas d'infiltration si plus de douleur après 9 séances de kiné.</p>`]],
    ["lomb-L40", "lomb-L41", "lomb-L42", "lomb-L43", "lomb-L44", "lomb-L47", "lomb-syn"]),

  P("dim", "Dérangement intervertébral mineur (DIM, syndrome de Maigne)", "Dysfonction segmentaire (souvent D12-L1) : lombalgie mécanique après faux mouvement, 1 ou 2 mouvements douloureux, palper-rouler douloureux à distance.",
    ["Décrit par Maigne à la charnière dorso-lombaire.", "Palper-rouler douloureux dans le territoire correspondant.", "Indication du traitement ostéopathique."],
    [["Définition", `<p>Fréquent, décrit par Maigne à la charnière dorso-lombaire (D12-L1) ; peut intéresser toute la colonne (${L(45)}).</p>`],
     ["Clinique", `<ul><li>Lombalgie <b>mécanique</b>, souvent après un faux mouvement ; raideur peu importante ; seulement 1 ou 2 mouvements analytiques douloureux.</li><li><b>Palper-rouler</b> douloureux dans le territoire sensitif de l'articulaire en « dérangement », parfois à distance (${L(45)}).</li></ul>`],
     ["Diagnostic différentiel", `<p>Trochantérite (douleur à la palpation, étirement, contraction isométrique comparées au côté sain) ; pubalgie, hernie inguinale (${L(45)}, ${L(46)}).</p>`],
     ["Traitement", `<p>Indication du traitement ostéopathique (${L(45)}) ; Synthèse : mobiliser la charnière en flexion ou extension selon les limitations.</p>`],
     ["Remarque", `<p>DIM et syndrome des articulaires postérieures sont mal définis (descriptions venant de l'ostéopathie et de la médecine) (${L(47)}).</p>`]],
    ["lomb-L45", "lomb-L46", "lomb-L47", "lomb-syn"]),

  P("baastrup", "Syndrome de Baastrup (kissing spine)", "Néoarthrose inter-épineuse du sujet âgé ± bursite : douleur centrale en brûlure, en extension, soulagée en flexion ; guérit par infiltration.",
    ["Rare.", "Rx de profil (néoarthrose), IRM (bursite).", "Kiné peu efficace ; infiltration."],
    [["Définition", `<p>Néoarthrose inter-épineuse survenant chez le <b>sujet âgé</b>, parfois avec <b>bursite inter-épineuse</b> ; aggravée en extension, soulagée en flexion ; pathologie rare ; irradiation fessière possible jusqu'à mi-cuisse (${L(49)}).</p>`],
     ["Signes cliniques", `<ul><li>Douleur de type <b>brûlure</b> (bursite)</li><li>Douleur à la palpation de l'épineuse et du ligament inter-épineux</li><li>Irradiation fessière possible</li><li>Douleur en extension (contact des épineuses), soulagée en flexion</li><li>Ostéophytes, densification osseuse (${L(50)}, ${L(51)})</li></ul>`],
     ["Imagerie", `<p>Radiographie lombaire de <b>profil</b> (néoarthrose) ; <b>IRM</b> (bursite) (${L(49)}).</p>`],
     ["Traitement", `<p>Guérit par <b>infiltration</b> ; on ne sait pas faire grand-chose en kiné (${L(49)}).</p>`],
     ["Diagnostic différentiel", `<p>À comparer avec la maladie de Forestier (DISH) : les deux sont liées à l'arthrose (${L(49)}).</p>`]],
    ["lomb-L49", "lomb-L50", "lomb-L51", "lomb-qe", "lomb-syn"]),

  P("forestier", "Maladie de Forestier et Rotès-Querol (DISH)", "Hyperostose ossifiant les enthèses (LCV antérieur, ponts osseux) : douleur et raideur, homme âgé.",
    ["3 à 6 % après 40 ans, 11 % &gt; 70 ans, 2x plus chez l'homme.", "Moins lombalgiques que les lombarthrosiques.", "Travail global actif."],
    [["Définition", `<p>« Hyperostose vertébrale ankylosante et sénile », « maladie hyperostosique », <b>DISH</b> ; problème de définition donc de diagnostic ; définition anatomique : ossification des enthèses ; rachis : ossification des LCV (surtout antérieur), ponts osseux ; incidences de face et de profil (${L(52)}).</p>`],
     ["Épidémiologie", `<p><b>3 à 6 %</b> de la population générale <b>après 40 ans</b> ; <b>11 % &gt; 70 ans</b> ; <b>2x plus fréquent chez l'homme</b> (${L(53)}).${W}</p>`],
     ["Clinique", `<p>Douleur et raideur ; mais les hyperostosiques seraient <b>moins lombalgiques que les lombarthrosiques</b> (${L(54)}).</p>`],
     ["Traitement kiné", `<p>Travail global, actif (le passif est peu intéressant) ; mobilisations douces, exercices, faire bouger ; TENS contre la douleur (${L(54)}, ${L(55)}) ; Synthèse : exercices d'ouverture de cage thoracique.</p>`]],
    ["lomb-L52", "lomb-L53", "lomb-L54", "lomb-L55", "lomb-qe", "lomb-syn"]),

  P("tassement", "Fracture-tassement vertébrale", "Fracture du corps vertébral sur terrain ostéoporotique (trauma bénin) : douleur assis &gt; debout &gt; couché, en flexion, soulagée au repos.",
    ["Charnière dorso-lombaire.", "FR ostéoporose : &gt; 65 ans, ménopause, corticoïdes, tabac/alcool, IRC, antécédents de fracture.", "Corset puis renforcement actif après 6 semaines."],
    [["Définition et contexte", `<p>Atteinte de la <b>colonne antérieure</b> (corps vertébral) ; terrain ostéoporotique fréquent → trauma bénin, souvent choc indirect (chute, port de charge) (${L(57)}).</p>`],
     ["Facteurs de risque (ostéoporose)", `<ul><li>Âge &gt; 65 ans</li><li>Ménopause</li><li>Corticoïdes</li><li>Tabagisme et alcoolisme</li><li>Maladies rhumatologiques (troubles calcium/phosphore)</li><li>Insuffisance rénale chronique</li><li>Antécédents de fractures ostéoporotiques (col du fémur, poignet) (${L(57)})</li></ul>`],
     ["Signes cliniques", `<ul><li>Douleur à l'endroit de la fracture, souvent <b>charnière dorso-lombaire</b> ; radiculalgie possible mais rare.</li><li><b>Assis &gt; debout &gt; couché</b>.</li><li>Augmente en <b>flexion</b>, diminue en <b>extension</b>.</li><li><b>Soulagée au repos</b>, augmente au mouvement (${L(58)}).</li></ul>`],
     ["Complications", `<p><b>Cascade fracturaire</b> (perte de taille, penché en avant) ; perte de hauteur → <b>cyphoscoliose</b> → PEC précoce (${L(59)}).</p>`],
     ["Examens", `<p>Rx, scanner et/ou IRM ; <b>ostéodensitométrie</b> si suspicion d'ostéoporose → traitement et prévention des récidives (${L(59)}).</p>`],
     ["Traitement", `<ul><li>Chirurgical : ciment ou vis/broches (${L(62)}).</li><li>Conservateur : corset → kiné : renforcement actif après <b>6 semaines</b> dans tous les sens, schéma corporel (Questions exam, Synthèse).</li></ul>`],
     ["Drapeaux", `<p>Une fracture-tassement <b>spontanée</b> est un red flag de néoplasie (${L(63)}) ; suspicion de fracture-tassement = indication d'imagerie (${L(17)}).</p>`]],
    rng("lomb-L", 56, 62).concat(["lomb-qe", "lomb-syn"])),

  P("tumeurs", "Néoplasies : métastases osseuses et tumeurs primitives", "Douleur permanente, nocturne, non soulagée, sur une vertèbre : red flags ; métastases (sujet âgé) vs tumeurs primitives (sujet jeune).",
    ["Primitifs : sein, prostate, poumon, thyroïde, rein, digestif.", "Os = 3e site métastatique (après poumon, foie).", "Bénigne : bien délimitée, sans réaction périostée ; maligne : os mité, réaction périostée."],
    [["Red flags", `<ul><li>Âge &lt; 20 et &gt; 55 ans</li><li>Douleur non améliorée par les antalgiques</li><li>Douleur permanente, recrudescence nocturne</li><li>Antécédents de cancer</li><li>AEG (fatigue, pyrexie, amaigrissement, asthénie)</li><li>Fracture-tassement spontanée</li><li>VS augmentée (${L(63)})</li></ul>`],
     ["Métastases osseuses", `<ul><li>Cancers primitifs : sein, prostate, poumon, thyroïde, rein, digestif ; os = 3e site métastatique après poumon et foie ; squelette axial (${L(64)}).</li><li>Affection maligne la plus fréquente de l'adulte ; révélatrices 1 fois sur 5 ; signes : red flags, compression neurologique, fracture pour trauma minime, hypercalcémie, image radio suspecte (${L(65)}).</li></ul>`],
     ["Tumeurs primitives", `<ul><li>Sujet jeune, rares, souvent de mauvais pronostic ; bénignes plus fréquentes ; risque fracturaire (${L(67)}).</li><li>Bénigne : douleur calmée par antalgique, lyse bien délimitée sans réaction périostée ; maligne : lyse mal délimitée, os mité, réaction périostée (${L(68)}).</li><li>Ostéome ostéoïde (10-35 ans, os longs, douleur nocturne soulagée par antalgiques légers, inégalité de longueur, amyotrophie) ; ostéoblastome (garçon 10-30 ans, rachis/MI/mains/pieds, chirurgie) (${L(69)}, ${L(70)}).</li><li>Ostéosarcome (&lt; 25 ans, métaphyse distale du fémur, hautement malin) ; sarcome d'Ewing (garçons 10-20 ans, os longs et axe, métastases fréquentes, rare) (${L(71)}).</li></ul>`],
     ["Conduite à tenir kiné", `<p>Ne pas traiter sans avis médical ; méfiance si douleur sur une seule vertèbre que rien ne soulage ; ne pas manipuler (os fragilisé) (${L(63)}, Synthèse).</p>`]],
    rng("lomb-L", 63, 71).concat(["lomb-qe", "lomb-syn"])),

  P("cle", "Canal lombaire étroit (CLE)", "Rétrécissement du canal (ligament jaune, ostéophytes, HD) : claudication neurogène, soulagée en flexion/assis, aggravée en extension ; &gt; 50 ans.",
    ["Diagnostic clinique, IRM confirme ; pas de valeur pronostique.", "Claudication neurogène ≠ artérielle (pouls, vélo, arrêt, position).", "Chirurgie : laminectomie ; complication : queue de cheval."],
    [["Définition", `<p>« Douleur dans la fesse ou les MI, avec ou sans lombalgie, avec diminution de l'espace disponible pour les formations nerveuses et vasculaires de la colonne lombaire » ; une des principales causes de radiculite après 50 ans (${L(73)}).</p>`],
     ["Épidémiologie et évolution", `<p>Fréquent après 50 ans ; jusqu'à 20 % des &gt; 60 ans asymptomatiques ont un CLE radiologique ; évolution imprévisible (poussées/périodes stables) ; composante dynamique : espace diminué en charge et en extension, augmenté en flexion (canal et foramen) (${L(74)}, ${L(76)}).</p>`],
     ["Causes", `<p>Congénital ou acquis ; troubles dégénératifs : hypertrophie du ligament jaune, ostéophytes, hernie discale (${L(76)}, ${L(78)}).</p>`],
     ["Signes cliniques", `<ul><li>Réveil douloureux à l'<b>hyperextension</b> lombaire</li><li>Diminution des symptômes <b>penché en avant</b> (et assis)</li><li>Diminution du <b>périmètre de marche</b></li><li><b>Claudication lombaire (neurogène)</b> (${L(78)})</li></ul>`],
     ["Diagnostic différentiel : claudication artérielle", `<table class="mt"><tr><th></th><th>Artérielle</th><th>Neurogène</th></tr><tr><td>Douleur</td><td>Crampes</td><td>Sourde, engourdissement</td></tr><tr><td>Périmètre</td><td>Fixe</td><td>Variable</td></tr><tr><td>Arrêt</td><td>Cesse immédiatement</td><td>Quelques minutes</td></tr><tr><td>Vélo/montée</td><td>Douloureux</td><td>Indolore</td></tr><tr><td>Pouls MI</td><td>Absents</td><td>Normaux</td></tr><tr><td>Troubles trophiques</td><td>Possibles</td><td>Absents</td></tr><tr><td>Soulagement</td><td>Debout</td><td>Flexion, assis</td></tr></table><p>(${L(75)}, Questions exam)</p>`],
     ["Examens", `<p>Diagnostic essentiellement clinique ; IRM confirme et précise la topographie (central/foraminal) et une éventuelle saillie discale ; pas de valeur pronostique (${L(73)}, ${L(76)}). Lasègue négatif dans le CLE (Synthèse).</p>`],
     ["Traitement kiné", `<p>Thérapie manuelle adaptée (en flexion), étirements actifs, renforcement du rachis et du bassin (peu d'essais contrôlés), schéma corporel, réadaptation à l'effort (${L(79)}).</p>`],
     ["Traitement médical/chirurgical", `<p>Injections épidurales (± 30 %, bénéfices limités) ; laminectomie (nombre d'étages selon la radio) si déficit moteur/sensitif, claudication sévère, retentissement important ou douleur insupportable (${L(79)}).</p>`],
     ["Complication", `<p>Syndrome de la queue de cheval → urgence (${L(80)}, ${L(81)}).</p>`]],
    rng("lomb-L", 72, 81).concat(["lomb-qe", "lomb-syn"])),

  P("qdc", "Syndrome de la queue de cheval", "Compression des racines lombo-sacrées : anesthésie en selle, troubles sphinctériens, déficits moteurs marqués ; urgence neurochirurgicale.",
    ["Causes principales : HD et CLE.", "IRM puis laminectomie + exérèse en urgence.", "Pronostic selon durée et intensité de la compression."],
    [["Signes cliniques", `<ul><li>Douleurs sacrées, périnéales, génitales, favorisées par le Valsalva.</li><li>Troubles sensitifs : paresthésies/anesthésie radiculaire des MI ; <b>anesthésie en selle</b>.</li><li>Troubles moteurs : paralysie, amyotrophie, hypotonie.</li><li>Troubles sphinctériens : incontinence, rétention (${L(80)}).</li></ul>`],
     ["Causes", `<p><b>Hernie discale</b> (médiane volumineuse : 6 % des cas) et <b>canal lombaire étroit</b> (${L(81)}, ${R(23)}).</p>`],
     ["Drapeau rouge / conduite", `<p>Urgence neurochirurgicale confirmée par IRM : envoyer immédiatement aux urgences (${L(81)}, ${L(15)}).</p>`],
     ["Traitement et pronostic", `<p>Décompression par laminectomie + exérèse de la masse ; pronostic (surtout sphinctérien) selon la durée et l'intensité de la compression (${L(81)}).</p>`]],
    ["lomb-L80", "lomb-L81", "lomb-L15", "lomb-R23", "lomb-syn"]),

  P("spondylodiscite", "Spondylodiscite", "Infection du disque (BK, staphylocoque doré), souvent iatrogène : douleur mixte mécanique et inflammatoire, assis &gt; debout &gt; couché.",
    ["Iatrogène : infiltration, chirurgie.", "Enfant qui refuse de s'asseoir.", "Syndrome inflammatoire biologique."],
    [["Définition", `<p>Infection du disque pouvant gagner la vertèbre ; germes : BK, staphylocoque doré (${L(82)}).</p>`],
     ["Causes", `<p>Iatrogène : infiltration, intervention chirurgicale (${L(82)}).</p>`],
     ["Clinique", `<ul><li>Anamnèse : antécédents, épisode infectieux récent ; enfant qui refuse de s'asseoir.</li><li>Atypique : à la fois mécanique et inflammatoire ; douleur assis &gt; debout &gt; couché ; syndrome inflammatoire biologique (${L(82)}).</li></ul>`],
     ["Imagerie et traitement", `<p>Disque infecté d'aspect différent à l'imagerie ; traitements cités : chirurgie, infiltration (${L(82)}). Red flag : ne pas traiter sans avis médical (${L(20)}).</p>`]],
    ["lomb-L82", "lomb-L20", "lomb-syn"]),

  P("spondylolisthesis", "Spondylolyse / spondylolisthésis", "Atteinte des isthmes (colonne postérieure) ; peut comprimer une racine. Peu développé dans le cours.",
    ["Colonne postérieure : isthmes.", "Cause possible de compression radiculaire (découverture du disque).", "Synthèse : ne pas mobiliser en hyperextension."],
    [["Place dans la classification", `<p>Pathologie de la <b>colonne postérieure</b> (isthmes) (${L(39)}). Citée parmi les pathologies de l'enfant dans la Synthèse.</p>`],
     ["Compression radiculaire", `<p>La « découverture du disque » liée au spondylolisthésis fait partie des étiologies des compressions radiculaires (${R(33)}).</p>`],
     ["Prudence", `<p>Une spondylolyse n'entraîne pas forcément de lombalgie (Synthèse). Synthèse : ne pas mobiliser en hyperextension. Le cours ne détaille pas davantage cette pathologie.${W}</p>`]],
    ["lomb-L39", "lomb-R33", "lomb-syn"]),

  P("visceral", "Lombalgies d'origine non rachidienne (viscérales)", "Douleurs lombaires non mécaniques d'origine urinaire, génitale ou digestive : lithiase rénale, syndrome abdominal aigu…",
    ["Pas de douleur mécanique : aucun mouvement ne la reproduit.", "Lithiase : crampes, besoin de bouger, non soulagée par AINS ni changement de position.", "Syndrome abdominal aigu : fièvre, vomissements, défense."],
    [["Causes", `<ul><li>Urinaire : lithiase, infection, tumeur.</li><li>Génital : fibrome utérin, rétroversion utérine, salpingite, endométriose.</li><li>Digestif : colite, appendicite… (${R(65)})</li><li>Vasculaire (${L(36)}).</li></ul>`],
     ["Comment les reconnaître", `<p>Douleur <b>non mécanique</b> : pas reproduite par un mouvement ou un test connu, présente quelle que soit la position ; une douleur mécanique s'arrête à l'arrêt de l'activité (Synthèse, ${R(67)}).</p>`],
     ["Lithiase rénale", `<ul><li>Contexte de déshydratation (personne âgée, chaleur) ; colique néphrétique (uretère obstrué).</li><li>Pas de douleur mécanique, latéralisée, irradiations multiples, en crampes, non améliorée par le changement de position, besoin de bouger ++, non améliorée par AINS/antalgiques (${R(67)}).</li></ul>`],
     ["Syndrome abdominal aigu", `<p>Pyrexie, nausées/vomissements, douleur abdominale (et lombaire), absence de selles, installation parfois lente, symptômes pauvres chez la personne âgée ; absence de péristaltisme, défense et douleur à la palpation (${R(66)}).</p>`],
     ["Conduite", `<p>Hors champ kiné : renvoyer au médecin (Synthèse).</p>`]],
    ["lomb-R65", "lomb-R66", "lomb-R67", "lomb-L36", "lomb-syn"])
  );

  // ---------- QCM ----------
  let qn = 0;
  const Q = (patho, chap, q, a, d, expl, src) => add("qcm", { id: "lomb-" + (++qn), zone: "lomb", patho: patho ? "lomb-" + patho : "", chap: chap ? "lomb-c" + chap : "", q, a: [].concat(a), d, expl, src });
  // Ch1 définition, classement
  Q("commune", "01", "Quelle est la limite inférieure de la région lombaire dans la définition de la lombalgie ?", "Le pli fessier", ["Le grand trochanter", "La crête iliaque", "Le genou"], "Douleur entre la 12e côte et le pli fessier, pouvant irradier aux fesses/face postérieure des cuisses sans dépasser les genoux.", "lomb-L3");
  Q("commune", "01", "Quelle est la limite supérieure de la région lombaire dans la définition de la lombalgie ?", "La 12e côte", ["La 10e côte", "L'angle inférieur de la scapula", "La vertèbre D10"], "Région située entre la 12e côte et le pli fessier.", "lomb-L3");
  Q("commune", "01", "Dans une lombalgie commune, jusqu'où l'irradiation peut-elle descendre ?", "Fesses ou face postérieure des cuisses sans dépasser le genou", ["Jusqu'au pied", "Jusqu'à la malléole externe", "Jusqu'au mollet systématiquement"], "Si la douleur va sous le genou, penser à une compression radiculaire.", "lomb-L3");
  Q("commune", "01", "Une lombalgie aiguë correspond à une évolution de :", "Moins de 1 mois", ["Moins de 6 semaines", "Moins de 3 mois", "Moins de 2 semaines"], "Aiguë moins de 1 mois, subaiguë 1 à 3 mois, chronique plus de 3 mois.", "lomb-L4");
  Q("chronique", "01", "À partir de quelle durée une lombalgie est-elle chronique ?", "Plus de 3 mois", ["Plus de 1 mois", "Plus de 6 semaines", "Plus de 6 mois"], "Lombalgie chronique : plus de 3 mois d'évolution.", "lomb-L4");
  Q("commune", "01", "Une lombalgie subaiguë évolue depuis :", "Entre 1 et 3 mois", ["Entre 2 et 4 semaines", "Entre 3 et 6 mois", "Entre 6 semaines et 6 mois"], "Classement selon la durée d'évolution.", "lomb-L4");
  Q("commune", "01", "Quel type de lombalgie est le plus fréquent ?", "La lombalgie non spécifique ou commune", ["La lombalgie spécifique ou symptomatique", "La lombalgie tumorale", "La lombalgie viscérale"], "La lombalgie commune (non spécifique) est la plus fréquente.", "lomb-L4");
  Q("commune", "01", "Pour quel type de lombalgie une prise en charge pluridisciplinaire est-elle indiquée selon le cours ?", "La lombalgie chronique", ["La lombalgie aiguë", "Toute lombalgie dès le premier jour", "Uniquement la lombalgie de l'enfant"], "La lombalgie aiguë guérit souvent spontanément ; la PEC pluridisciplinaire concerne la chronique.", "lomb-L5");
  Q("commune", "01", "Selon la SSMG, quelle proportion d'adultes belges souffre de lombalgie au moins une fois dans leur vie ?", "Environ 70 %", ["Environ 42 %", "Environ 5 %", "Environ 95 %"], "70 % au moins une fois dans la vie, 42 % au moins une fois par an, 5 % de nouveaux cas par an (à ne pas retenir par cœur).", "lomb-L7");
  Q("commune", "01", "Quelle tranche d'âge est la plus concernée par la lombalgie selon le cours ?", "40 à 70 ans", ["18 à 30 ans", "Moins de 18 ans", "Plus de 80 ans uniquement"], "L'âge influencerait peu la prévalence, mais entre 40 et 70 ans ; plus sévère chez le sujet âgé.", "lomb-L6");
  Q("commune", "01", "Quel est un facteur de risque de lombalgie cité par le cours ?", ["L'obésité", "Le port de charges lourdes au travail"], ["La pratique régulière du yoga", "Le jeune âge"], "Facteurs de risque : terrain génétique (dégénérescence discale), obésité, métier (charges lourdes).", "lomb-L8");
  Q("commune", "01", "Sur le plan socio-économique, la lombalgie est :", "La 1re cause d'accident du travail avec arrêt", ["La 3e cause d'accident du travail", "Une cause rare d'incapacité permanente", "Sans impact sur la productivité"], "1re cause d'accident du travail avec arrêt et avec incapacité permanente partielle.", "lomb-L8");
  // Ch2 examen
  Q("commune", "02", "Par quoi commence l'examen clinique du lombalgique selon le cours ?", "Le constat d'attitude", ["Le bilan articulaire passif", "Les tests de force de Sorensen", "La palpation des contractures"], "Commencer par le constat d'attitude puis l'anamnèse.", "lomb-L9");
  Q("commune", "02", "Quelle caractéristique correspond à une douleur mécanique ?", "Apparaît au mouvement et est soulagée au repos", ["Réveille la nuit et est présente au repos", "Est améliorée par le mouvement", "Dure toute la journée sans variation"], "Douleur mécanique : au mouvement (souvent un mouvement précis), soulagée au repos.", "lomb-L9");
  Q("commune", "02", "Quelle caractéristique correspond à une douleur inflammatoire ?", "Réveille la nuit, présente au repos, mieux en bougeant", ["Apparaît uniquement à l'effort", "Disparaît complètement au repos", "N'est jamais nocturne"], "Douleur inflammatoire : nocturne, au repos, durable, le patient est mieux quand il bouge.", "lomb-L9");
  Q("commune", "02", "Que faire si les médicaments ne soulagent pas un patient lombalgique ?", "Le renvoyer chez le médecin", ["Augmenter l'intensité des exercices", "Ignorer, c'est fréquent", "Proposer une manipulation immédiate"], "Si les médicaments ne fonctionnent pas, renvoyer chez le médecin.", "lomb-L9");
  Q("commune", "02", "Quel outil sert à noter le bilan articulaire actif lombaire ?", "L'étoile de Maigne avec marqueurs", ["L'échelle de Kellgren", "Le test de Tinel", "Le score MRC"], "Bilan articulaire : étoile de Maigne avec marqueurs (ou distance doigt-sol pour la flexion).", "lomb-L10");
  Q("commune", "02", "Quels muscles faut-il évaluer en premier dans le bilan musculaire du lombalgique ?", "Le transverse et les multifides (activation)", ["Le grand dorsal", "Le trapèze supérieur", "Le triceps sural"], "Activation musculaire du transverse et des multifides, à faire en premier.", "lomb-L10");
  Q("commune", "02", "Pourquoi faut-il toujours examiner les sacro-iliaques et les coxo-fémorales chez le lombalgique ?", "Car S1 fonctionne avec les iliaques et les iliaques avec le fémur", ["Car elles sont toujours la cause de la douleur", "Car le KCE l'interdit sinon", "Car le Lasègue l'exige"], "Interdépendance lombo-pelvi-fémorale.", "lomb-L10");
  Q("commune", "02", "Une douleur lombaire en fin d'amplitude d'extension s'explique le plus souvent par :", "La convergence facettaire (normal)", ["Une hernie discale certaine", "Une tumeur", "Une fracture-tassement"], "En extension, la douleur en fin d'amplitude vient de la convergence facettaire.", "lomb-L10");
  Q("commune", "02", "Quel questionnaire fonctionnel est présenté dans le cours (visible sur Moodle) ?", "Oswestry", ["DASH", "Constant", "WOMAC"], "Questionnaire Oswestry ; autres : Örebro, STarT Back.", "lomb-L11");
  Q("commune", "02", "Lesquels sont cités comme autres questionnaires (site KCE) ?", ["Örebro", "STarT Back"], ["Neck Disability Index", "Lequesne"], "Boîte à outils KCE : Örebro, STarT Back, Oswestry (ODI).", "lomb-L11");
  Q("commune", "02", "Quand ne pas réaliser les tests de Shirado et Sorensen ?", "Quand ils ne sont pas réalisables chez le patient (ex. déconditionnement)", ["Chez tout patient jeune", "Systématiquement chez tous", "Uniquement en lombalgie aiguë chez le sportif"], "Force à évaluer seulement si pertinent ; préciser dans le rapport.", "lomb-L10");
  // Ch3 KCE
  Q("commune", "03", "Selon le KCE, quelle attitude adopter lors d'un épisode aigu de lombalgie ?", "Une gestion plutôt expectative en facilitant l'auto-gestion", ["Une imagerie systématique", "Un repos strict au lit", "Une référence immédiate au chirurgien"], "Chances de guérison spontanée élevées : gestion expectative.", "lomb-L12");
  Q("commune", "03", "Quel médicament le KCE envisage-t-il en lombalgie aiguë si nécessaire ?", "Les AINS oraux à la dose efficace minimale et le plus court possible", ["Les morphiniques systématiques", "Les myorelaxants", "Les antidépresseurs"], "Ne pas proposer de morphiniques systématiques ni antidépresseurs, antiépileptiques, myorelaxants.", "lomb-L13");
  Q("commune", "03", "Que ne faut-il PAS proposer en lombalgie aiguë selon le KCE ?", ["Une ceinture ou un corset", "Du TENS ou des ultrasons"], ["Encourager l'activité physique", "Rassurer le patient"], "Pas de ceintures, corsets, semelles, tractions, électrothérapie (US, PENS, TENS, interférentiel).", "lomb-L14");
  Q("commune", "03", "Selon le KCE, la kinésithérapie en lombalgie aiguë (semaine 1) doit être :", "Non prescrite de manière systématique", ["Obligatoire dès le 1er jour", "Remplacée par la chirurgie", "Limitée à l'électrothérapie"], "Ne prescrivez pas de kinésithérapie de manière systématique à ce stade.", "lomb-L14");
  Q("qdc", "03", "Quel drapeau rouge KCE impose l'envoi immédiat aux urgences ?", "Anesthésie en selle avec rétention urinaire", ["Douleur lombaire depuis 2 jours", "Raideur matinale de 10 minutes", "Douleur à la flexion"], "Urgences neurologiques : syndrome de la queue de cheval, symptômes neuro étendus ou progressifs, déficit moteur grave.", "lomb-L15");
  Q("radic", "03", "Selon le KCE, quel déficit moteur impose les urgences ?", "Une déficience motrice grave (MRC 3 ou moins) depuis moins de 48 h", ["Un MRC 5", "Une légère fatigue musculaire", "Une raideur des ischio-jambiers"], "Déficience motrice grave (score MRC ≤ 3) < 48 h : urgence.", "lomb-L15");
  Q("commune", "03", "Selon le KCE, la spécificité d'un drapeau rouge isolé est :", "Limitée : c'est leur combinaison (cluster) qui doit alerter", ["Excellente", "De 100 %", "Sans importance"], "Drapeaux rouges groupés par clusters.", "lomb-L15");
  Q("commune", "03", "Quel élément est un drapeau jaune ?", ["L'évitement d'activités par peur de la douleur", "La dépendance excessive aux traitements passifs"], ["Une perte de poids inexpliquée", "Une fièvre"], "Drapeaux jaunes : croyances, réactions émotionnelles, comportements (évitement, dépendance aux traitements passifs).", "lomb-L16");
  Q("commune", "03", "Quel facteur supplémentaire de risque pour le rétablissement est cité sous les drapeaux jaunes ?", "Percevoir sa situation comme injuste", ["Pratiquer un sport", "Être âgé de moins de 30 ans", "Avoir une bonne alliance thérapeutique"], "Études plus récentes que Nicholas.", "lomb-L16");
  Q("commune", "03", "Quel est un critère pour réaliser une imagerie en lombalgie ?", ["Suspicion de fracture-tassement", "Évolution rebelle de plus de 6 semaines"], ["Toute première lombalgie", "Une douleur mécanique de 3 jours"], "Critères : lombalgie non mécanique (sciatique déficitaire), fracture-tassement, plus de 6 semaines, impact sur le traitement.", "lomb-L17");
  Q("commune", "03", "Quel est le slogan de l'affiche KCE pour le cabinet ?", "Bouger est le meilleur médicament", ["Le repos guérit tout", "L'imagerie avant tout", "Pas de travail pendant un mois"], "Affiche « Lombalgie et sciatique » : continuer à bouger, activités normales, travailler.", "lomb-L18");
  // Ch4 drapeaux rouges
  Q("commune", "04", "Quels âges sont des red flags dans la lombalgie ?", "Moins de 20 ans et plus de 55 ans", ["Entre 30 et 50 ans", "Plus de 40 ans uniquement", "Moins de 30 ans uniquement"], "Âge < 20 ans et > 55 ans.", "lomb-L20");
  Q("commune", "04", "Lesquels sont des red flags de la lombalgie ?", ["Antécédent de tumeur maligne", "Perte de poids inexpliquée"], ["Douleur soulagée par le repos", "Douleur à la fin de l'extension"], "Red flags : âge, douleur non soulagée par le repos, antécédent de cancer, recrudescence nocturne/raideur matinale > 30 min, AEG, perte de poids, trauma.", "lomb-L20");
  Q("commune", "04", "Une raideur matinale de plus de 30 minutes oriente vers :", "Un rhumatisme inflammatoire", ["De l'arthrose", "Une lombalgie commune", "Une contracture simple"], "Plus de 30 min : rhumatisme ; moins de 30 min : arthrose.", "lomb-L20");
  Q("tumeurs", "04", "Comment se comporte la douleur d'une tumeur de la colonne vertébrale ?", "Permanente, surtout la nuit, avec tous les tests positifs au niveau douloureux", ["Uniquement à l'effort", "Soulagée par le repos", "Disparaît la nuit"], "Les tumeurs font mal en permanence et surtout la nuit.", "lomb-L20");
  Q("commune", "04", "Dans le tableau des red flags (p. 21), lequel figure ?", ["Corticothérapie générale", "Immunodépression (VIH, immunosuppresseurs)"], ["Douleur mécanique qui cède au repos", "Âge de 35 ans"], "Également : toxicomanie, traumatisme violent, douleur non mécanique, AEG, déformation, signes neuro, terrain vasculaire.", "lomb-L21");
  // Ch5 douleur
  Q("chronique", "05", "Selon le cours, la quantité de lésion est :", "Non proportionnelle à la douleur", ["Toujours proportionnelle à la douleur", "Le meilleur prédicteur de la douleur", "Sans lien avec les croyances"], "Douleur sans lésion et lésion sans douleur.", "lomb-L22");
  Q("chronique", "05", "Chez le patient douloureux chronique, trop d'exercice peut :", "Avoir l'effet inverse et augmenter la douleur car le système est sensibilisé", ["Toujours diminuer la douleur", "Guérir l'arthrose", "Supprimer le floutage cortical en une séance"], "Analgésie induite par l'exercice différente chez le sujet sain et le sujet pathologique.", "lomb-L23");
  Q("chronique", "05", "Qu'appelle-t-on floutage cortical ?", "Une amnésie sensori-motrice avec changement de perception du corps chez le douloureux chronique", ["Une lésion de la moelle", "Une hernie discale médiane", "Un trouble visuel"], "Floutage cortical = amnésie sensori-motrice.", "lomb-L24");
  Q("chronique", "05", "De quoi dépend la plasticité du système nerveux selon le cours ?", ["De mouvements actifs", "De répétitions et de nouveauté"], ["Du repos strict", "Du passif uniquement"], "Actif, répétitions +++, nouveauté, options.", "lomb-L24");
  Q("chronique", "05", "Quelle théorie de modulation de la douleur est citée dans le cours ?", ["Le gate control", "L'analgésie induite par le stress"], ["La théorie de la convergence facettaire", "La loi de Wolff"], "Gate control, modulation conditionnée, analgésie induite par le stress et par l'exercice.", "lomb-L23");
  // Ch6 chronique
  Q("chronique", "06", "Lesquels sont des facteurs de risque de passage à la chronicité ?", ["Exposition aux vibrations", "Insatisfaction au travail"], ["Activité physique régulière", "Conseils de prévention donnés dans l'entreprise"], "Usage excessif du dos, vibrations, travail difficile, insatisfaction, stress, inactivité, imagerie, douleur, absence de prévention, yellow flags.", "lomb-L25");
  Q("chronique", "06", "Quel facteur de chronicité est lié à l'imagerie ?", "La gravité de l'atteinte confirmée par imagerie", ["L'absence d'imagerie", "Une IRM normale", "Une radio de contrôle à 1 an"], "Gravité de l'atteinte confirmée par imagerie.", "lomb-L25");
  Q("chronique", "06", "Quels bilans sont nécessaires dans la lombalgie chronique ?", ["Évaluation socio-professionnelle", "Évaluation psychologique"], ["Scintigraphie systématique", "EMG systématique"], "Douleur, incapacité fonctionnelle, bilan clinique, évaluation socio-pro et psy.", "lomb-L27");
  Q("chronique", "06", "Quels médicaments sont indiqués en lombalgie chronique en cas de composante neuropathique ?", "Antidépresseurs et antiépileptiques", ["Morphiniques en 1re intention", "Corticoïdes au long cours", "Antibiotiques"], "Indiqués lorsqu'une composante neuropathique est présente, avec ou sans dépression.", "lomb-L28");
  Q("chronique", "06", "Les morphiniques en lombalgie chronique sont réservés à :", "Des patients sélectionnés, en échec des traitements conventionnels", ["Tous les patients dès 3 mois", "Les enfants", "Les patients sans douleur"], "Attention aux effets secondaires.", "lomb-L28");
  Q("chronique", "06", "Que dit le cours sur les infiltrations dans la lombalgie chronique ?", "Pas de preuve claire d'une efficacité marquée", ["Efficacité prouvée à long terme", "Elles sont contre-indiquées", "Elles remplacent l'exercice"], "But : soulager la douleur mais pas de preuve claire.", "lomb-L29");
  Q("chronique", "06", "Sur quoi les exercices sont-ils efficaces en lombalgie chronique ?", ["La durée d'arrêt de travail", "Le nombre de récidives"], ["La disparition de l'arthrose", "La taille de la hernie"], "Douleur, capacité fonctionnelle, force, arrêt de travail, récidives.", "lomb-L29");
  Q("chronique", "06", "Sur quelle composante de la douleur l'hypnose agit-elle ?", "La composante émotionnelle, la plus importante en douleur chronique", ["La composante mécanique", "La composante inflammatoire", "La compression radiculaire"], "Hypnose : composante émotionnelle.", "lomb-L29");
  Q("chronique", "06", "Que conclut la méta-analyse sur la chirurgie dans la lombalgie chronique ?", "Absence de supériorité significative de la chirurgie", ["Supériorité nette de la chirurgie", "Chirurgie obligatoire après 6 mois", "Chirurgie toujours inefficace et dangereuse"], "Comparaison traitement chirurgical vs médical.", "lomb-L30");
  Q("chronique", "06", "Que dit le cours de l'acupuncture dans la lombalgie chronique ?", "Elle améliore la douleur à court terme mais n'est pas plus efficace que l'acupuncture placebo", ["Elle guérit à long terme", "Elle est interdite", "Elle est supérieure à l'exercice"], "Traditionnelle ou placebo : pas de différence.", "lomb-L30");
  // Ch7 fibro
  Q("fibro", "07", "La fibromyalgie est :", "Un trouble de la modulation centrale de la douleur", ["Une maladie inflammatoire articulaire", "Une compression radiculaire", "Une infection"], "Dysfonctionnement des voies nociceptives et neuropathiques.", "lomb-L31");
  Q("fibro", "07", "Quels résultats d'examens sont typiques de la fibromyalgie ?", "Imagerie et biologie normales", ["VS très élevée", "Ostéolyse à la radio", "Hernie discale à l'IRM"], "Diagnostics différentiels nombreux mais imagerie et biologie normales.", "lomb-L31");
  Q("fibro", "07", "Quels sont les 3 symptômes clés de la fibromyalgie ?", "Fatigue, sommeil non réparateur, troubles de mémoire/concentration", ["Fièvre, perte de poids, sueurs", "Paresthésies, perte de force, aréflexie", "Raideur matinale, synovite, déformations"], "3 symptômes clés.", "lomb-L34");
  Q("fibro", "07", "Quelle anomalie de neurotransmetteur est citée dans la fibromyalgie ?", "La sérotonine", ["L'acétylcholine uniquement", "L'insuline", "Le cortisol"], "Seuil de douleur abaissé, anomalies des NT (sérotonine), allodynie.", "lomb-L31");
  Q("fibro", "07", "À quelle fréquence l'exercice est-il déjà efficace dans la fibromyalgie ?", "2 fois par semaine, 30 à 60 minutes", ["1 fois par mois", "Tous les jours 3 heures", "Uniquement en piscine 1 fois par an"], "En piscine ou non.", "lomb-L35");
  Q("fibro", "07", "Quels traitements ne sont PAS recommandés dans la fibromyalgie ?", ["Opioïdes forts", "AINS"], ["Exercices aérobies", "Méditation en mouvement"], "Pas d'opioïdes forts, antipsychotiques, AINS, cannabinoïdes.", "lomb-L35");
  Q("fibro", "07", "Combien de zones de douleurs régionales compte le WPI présenté ?", "19", ["18", "11", "9"], "Widespread pain index de 0 à 19.", "lomb-L33");
  // Ch8 classification
  Q("", "08", "Que contient la colonne antérieure ?", "Les corps vertébraux et les disques", ["Les isthmes et les épineuses", "Le contenu du canal rachidien", "Les massifs articulaires"], "Colonne antérieure : corps vertébraux, disques.", "lomb-L37");
  Q("", "08", "Que contient la colonne postérieure ?", "Les isthmes, les massifs articulaires et les épineuses", ["Les disques", "Les corps vertébraux", "Les trous de conjugaison"], "Colonne postérieure.", "lomb-L37");
  Q("", "08", "Que contient la colonne intermédiaire ?", "Le contenu du canal rachidien et les trous de conjugaison", ["Les disques", "Les épineuses", "Les isthmes"], "Colonne intermédiaire.", "lomb-L37");
  Q("", "08", "Le syndrome de Baastrup touche quelle structure ?", "Les épineuses (colonne postérieure)", ["Les disques", "Les corps vertébraux", "Les isthmes"], "Épineuses : syndrome de Baastrup.", "lomb-L39");
  Q("", "08", "La spondylolyse/spondylolisthésis concerne :", "Les isthmes", ["Les épineuses", "Le disque", "Le ligament jaune uniquement"], "Colonne postérieure : isthmes.", "lomb-L39");
  Q("facette", "08", "Quel signe est commun aux atteintes de la colonne postérieure ?", ["Douleur debout plus qu'assis", "Douleur soulagée par la flexion"], ["Douleur augmentée par la toux", "Douleur assis plus que debout"], "Signes communs : uni/bilatérale, irradiation au-dessus du genou, debout > assis, DD MI tendus, extension, SB homo, ROT contro, soulagée en flexion, non influencée par la toux.", "lomb-L40");
  Q("facette", "08", "Dans une atteinte de la colonne postérieure, la douleur augmente en :", ["Extension", "Inclinaison homolatérale"], ["Flexion", "Toux et Valsalva"], "Aggravée en extension, SB homo, rotation controlatérale.", "lomb-L40");
  Q("facette", "08", "Pourquoi une atteinte de la colonne postérieure n'est-elle pas influencée par la toux ?", "La toux augmente la pression intradiscale, ce qui concerne le disque et non la colonne postérieure", ["La toux diminue la convergence facettaire", "La toux étire le ligament jaune", "La toux comprime les épineuses"], "Si pas d'atteinte des disques, pas d'influence de la toux.", "lomb-L40");
  Q("facette", "08", "Pourquoi le patient avec atteinte facettaire a-t-il mal couché sur le dos les jambes tendues ?", "Par la convergence facettaire", ["Par la compression discale", "Par l'étirement du nerf sciatique", "Par l'hypotonie des abdominaux"], "DD, MI étendus : convergence facettaire.", "lomb-L40");
  // Ch9 facettes, DIM
  Q("facette", "09", "Quel examen précise si une ou les deux articulaires sont touchées et s'il y a une calcification du ligament jaune ?", "Le scanner", ["La radiographie simple", "L'échographie", "L'EMG"], "Le scanner.", "lomb-L41");
  Q("facette", "09", "Que montre l'étude scannographique de 188 sujets ?", "Arthrose prédominante aux 2 derniers étages lombaires, augmentant avec l'âge, sans corrélation avec la lombalgie", ["Arthrose surtout en L1-L2 liée à la douleur", "Aucune arthrose avant 70 ans", "Corrélation parfaite arthrose-lombalgie"], "Arthrose fréquente mais non corrélée à la douleur.", "lomb-L41");
  Q("facette", "09", "Pourquoi l'infiltration facettaire donne-t-elle de meilleurs résultats sur 3 étages ?", "Le rameau postérieur se divise en 3 branches : étage concerné, sus-jacent et sous-jacent", ["Parce que le disque est innervé par L2", "Parce que le ligament jaune est triple", "Parce que l'aiguille est plus longue"], "Innervation à 3 étages ; variabilité = échecs.", "lomb-L42");
  Q("facette", "09", "Quelles sont des causes du syndrome des articulaires postérieures ?", ["Entorse ou subluxation des articulaires", "Hypertrophie des articulaires (ostéophyte, kyste synovial)"], ["Infection à BK", "Ossification du LCV antérieur"], "Syndrome multicausal comprimant la branche postérieure.", "lomb-L44");
  Q("dim", "09", "Où Maigne a-t-il décrit le dérangement intervertébral mineur ?", "À la charnière dorso-lombaire", ["À la charnière cervico-occipitale", "À la sacro-iliaque", "En L5-S1 uniquement"], "Souvent D12-L1, mais peut intéresser toute la colonne.", "lomb-L45");
  Q("dim", "09", "Quel test est douloureux dans le DIM ?", "Le palper-rouler dans le territoire de l'articulaire en dérangement", ["Le Lasègue", "Le test de Spurling", "Le Slump"], "Palper-rouler parfois douloureux à distance.", "lomb-L45");
  Q("dim", "09", "Avec quelle pathologie le DIM est-il souvent confondu ?", "La trochantérite", ["La hernie discale L5-S1", "La spondylodiscite", "Le syndrome de Baastrup"], "Mettre en évidence la trochantérite par palpation, étirement et contraction isométrique.", "lomb-L45");
  Q("dim", "09", "Combien de mouvements analytiques sont typiquement douloureux dans le DIM ?", "Un ou deux", ["Tous", "Aucun", "Au moins quatre"], "Raideur peu importante, 1 ou 2 mouvements.", "lomb-L45");
  Q("", "09", "La dégénérescence discale est :", "Aussi présente chez les lombalgiques que chez les non-lombalgiques", ["Toujours symptomatique", "Absente chez les non-lombalgiques", "La preuve d'une hernie"], "Comme sacralisation, lombalisation, arthrose zygapophysaire : peu spécifiques.", "lomb-L48");
  // Ch10 Baastrup Forestier
  Q("baastrup", "10", "Qu'est-ce que le syndrome de Baastrup ?", "Une néoarthrose inter-épineuse du sujet âgé", ["Une ossification des enthèses", "Une infection discale", "Une fracture de l'isthme"], "Kissing spine, parfois bursite inter-épineuse.", "lomb-L49");
  Q("baastrup", "10", "Quel type de douleur est typique de Baastrup avec bursite ?", "Une douleur de type brûlure", ["Une douleur en crampe", "Une décharge électrique jusqu'au pied", "Une douleur en barre à la toux"], "Brûlure due à la bursite.", "lomb-L50");
  Q("baastrup", "10", "Comment évolue la douleur de Baastrup avec les mouvements ?", "Aggravée en extension, soulagée en flexion", ["Aggravée en flexion, soulagée en extension", "Aggravée par la toux", "Indépendante des mouvements"], "Contact des épineuses en extension.", "lomb-L49");
  Q("baastrup", "10", "Quel traitement guérit le syndrome de Baastrup ?", "L'infiltration", ["La laminectomie", "Le corset", "L'antibiothérapie"], "Guérit par infiltration.", "lomb-L49");
  Q("baastrup", "10", "Quel examen montre la bursite inter-épineuse ?", "L'IRM", ["La radiographie de face", "L'ostéodensitométrie", "L'EMG"], "Rx de profil : néoarthrose ; IRM : bursite.", "lomb-L49");
  Q("forestier", "10", "Comment appelle-t-on aussi la maladie de Forestier ?", ["DISH", "Hyperostose vertébrale ankylosante et sénile"], ["Kissing spine", "Spondylodiscite"], "Aussi maladie hyperostosique.", "lomb-L52");
  Q("forestier", "10", "Quelle structure s'ossifie dans la maladie de Forestier au rachis ?", "Les ligaments communs vertébraux (surtout antérieur), avec ponts osseux", ["Le nucleus pulposus", "Le ligament jaune exclusivement", "Les épineuses par néoarthrose"], "Ossification des enthèses.", "lomb-L52");
  Q("forestier", "10", "Quelle est la prévalence de la maladie de Forestier après 70 ans ?", "11 %", ["3 %", "25 %", "50 %"], "3 à 6 % après 40 ans, 11 % après 70 ans.", "lomb-L53");
  Q("forestier", "10", "La maladie de Forestier touche :", "2 fois plus les hommes que les femmes", ["2 fois plus les femmes", "Autant les deux sexes", "Uniquement les enfants"], "2X plus fréquente chez l'homme.", "lomb-L53");
  Q("forestier", "10", "Les hyperostosiques sont, par rapport aux lombarthrosiques :", "Moins lombalgiques", ["Plus lombalgiques", "Toujours opérés", "Toujours asymptomatiques"], "Malgré douleur et raideur.", "lomb-L54");
  Q("forestier", "10", "Quel traitement kiné pour la maladie de Forestier ?", "Travail global actif, mobilisations douces, exercices", ["Passif exclusif", "Immobilisation par corset", "Infiltration seule"], "Passif peu intéressant ; TENS si temps.", "lomb-L54");
  // Ch11 fracture-tassement
  Q("tassement", "11", "Sur quel terrain survient fréquemment la fracture-tassement ?", "Ostéoporotique", ["Arthrosique facettaire", "Infectieux", "Hyperostosique"], "Si terrain ostéoporotique : trauma bénin.", "lomb-L57");
  Q("tassement", "11", "Quels sont des facteurs de risque de fracture ostéoporotique ?", ["Les corticoïdes", "L'insuffisance rénale chronique"], ["Le sport en charge", "Le jeune âge"], "Âge > 65 ans, ménopause, corticoïdes, tabac/alcool, maladies du calcium/phosphore, IRC, antécédents de fractures.", "lomb-L57");
  Q("tassement", "11", "Dans quelle position la douleur de fracture-tassement est-elle maximale ?", "Assis (assis > debout > couché)", ["Couché", "Debout", "En marchant"], "Assis : compression de la partie antérieure du corps vertébral.", "lomb-L58");
  Q("tassement", "11", "Comment varie la douleur de la fracture-tassement ?", ["Augmente en flexion", "Soulagée au repos"], ["Augmente en extension", "Augmente au repos"], "Augmente en flexion, diminue en extension, soulagée au repos, augmente au mouvement.", "lomb-L58");
  Q("tassement", "11", "Où se situe le plus souvent la fracture-tassement ?", "À la charnière dorso-lombaire", ["En C1-C2", "Au sacrum", "En L5-S1 exclusivement"], "Zone charnière dorso-lombaire.", "lomb-L58");
  Q("tassement", "11", "Qu'est-ce que la cascade fracturaire ?", "La succession de fractures-tassements entraînant perte de taille et inclinaison vers l'avant", ["Une fracture du sacrum après chute", "Une suite de hernies discales", "Une ossification des ligaments"], "Perte de hauteur : cyphoscoliose ; PEC précoce.", "lomb-L59");
  Q("tassement", "11", "Quel examen est demandé si on suspecte une ostéoporose ?", "L'ostéodensitométrie", ["L'EMG", "L'échographie", "Le test de Lasègue"], "Mesure de la densité minérale osseuse.", "lomb-L59");
  Q("tassement", "11", "Après le corset, quand débuter le renforcement actif dans tous les sens ?", "Après 6 semaines", ["Après 3 jours", "Après 1 an", "Jamais"], "Questions exam : renfo actif après 6 semaines, schéma corporel.", "lomb-qe");
  // Ch12 tumeurs
  Q("tumeurs", "12", "Quel est un red flag de néoplasie ?", ["Fracture-tassement spontanée", "VS augmentée"], ["Douleur soulagée par les antalgiques", "Douleur uniquement à l'effort"], "Red flags néoplasie.", "lomb-L63");
  Q("tumeurs", "12", "L'os est le combientième site métastatique ?", "Le 3e, après le poumon et le foie", ["Le 1er", "Le 2e après le cerveau", "Le 5e"], "Endroit le plus fréquent : squelette axial.", "lomb-L64");
  Q("tumeurs", "12", "Quels cancers primitifs donnent des métastases osseuses selon le cours ?", ["Sein", "Prostate"], ["Mélanome de l'œil exclusivement", "Leucémie de l'enfant exclusivement"], "Sein, prostate, poumon, thyroïde, rein, digestif.", "lomb-L64");
  Q("tumeurs", "12", "Dans quelle proportion les métastases osseuses sont-elles révélatrices du cancer ?", "1 cas sur 5", ["1 cas sur 2", "1 cas sur 100", "Jamais"], "Diagnostiquées quand le primitif est connu, mais révélatrices 1 fois sur 5.", "lomb-L65");
  Q("tumeurs", "12", "Quel signe biologique peut révéler des métastases osseuses ?", "Une hypercalcémie", ["Une hypoglycémie", "Une hyperkaliémie", "Une anémie ferriprive isolée"], "Signes : red flags, compression neuro, fracture pathologique, hypercalcémie, image radio suspecte.", "lomb-L65");
  Q("tumeurs", "12", "Quel est l'aspect radiologique d'une tumeur maligne ?", "Lyse mal délimitée, os mité, avec réaction périostée", ["Perte de substance bien délimitée sans réaction périostée", "Ossification du LCV antérieur", "Pincement discal isolé"], "Bénigne : bien délimitée, sans réaction périostée.", "lomb-L68");
  Q("tumeurs", "12", "Quelle tumeur bénigne donne des douleurs nocturnes calmées par des antalgiques légers ?", "L'ostéome ostéoïde", ["L'ostéosarcome", "Le sarcome d'Ewing", "La métastase de prostate"], "Sujet jeune 10-35 ans, os longs.", "lomb-L69");
  Q("tumeurs", "12", "L'ostéoblastome touche surtout :", "Le garçon de 10 à 30 ans", ["La femme ménopausée", "L'homme de plus de 70 ans", "Le nourrisson"], "Rachis, MI, mains, pieds ; traitement chirurgical.", "lomb-L70");
  Q("tumeurs", "12", "Quelle est la localisation préférentielle de l'ostéosarcome ?", "La zone métaphysaire distale du fémur", ["Le sacrum", "La clavicule", "Le calcanéus"], "Sujet jeune < 25 ans, hautement malin.", "lomb-L71");
  Q("tumeurs", "12", "Le sarcome d'Ewing touche :", "Les garçons de 10 à 20 ans, os longs et axe, avec métastases fréquentes", ["Les femmes de 60 ans au fémur distal", "Les nourrissons au crâne", "Les sujets âgés uniquement"], "Rare.", "lomb-L71");
  Q("tumeurs", "12", "Les tumeurs primitives touchent plutôt _ et les métastases plutôt _ :", "Le sujet jeune ; le sujet âgé", ["Le sujet âgé ; le sujet jeune", "Les femmes ; les hommes", "Le sujet jeune ; l'enfant"], "Tumeurs bénignes les plus fréquentes.", "lomb-L67");
  // Ch13 CLE
  Q("cle", "13", "Comment pose-t-on le diagnostic de canal lombaire étroit ?", "Essentiellement cliniquement, l'IRM confirme", ["Uniquement à l'EMG", "Par une prise de sang", "Par le Lasègue positif"], "L'imagerie ne fixe pas le pronostic.", "lomb-L73");
  Q("cle", "13", "Après quel âge le CLE est-il une des principales causes de radiculite ?", "50 ans", ["20 ans", "30 ans", "90 ans"], "Fréquent au-delà de 50 ans.", "lomb-L73");
  Q("cle", "13", "Quelle proportion de sujets de plus de 60 ans asymptomatiques ont un CLE radiologique ?", "Jusqu'à 20 %", ["Jusqu'à 2 %", "Jusqu'à 80 %", "0 %"], "Études sur population asymptomatique.", "lomb-L74");
  Q("cle", "13", "Comment varie l'espace disponible dans le canal lombaire ?", "Il diminue en charge et en extension, augmente en flexion", ["Il augmente en extension", "Il ne varie jamais", "Il diminue en flexion"], "Composante dynamique, idem pour le foramen.", "lomb-L74");
  Q("cle", "13", "Quels signes cliniques caractérisent le CLE ?", ["Réveil douloureux à l'hyperextension lombaire", "Diminution du périmètre de marche"], ["Douleur augmentée penché en avant", "Douleur augmentée assis"], "Diminution des symptômes penché en avant, claudication lombaire.", "lomb-L78");
  Q("cle", "13", "Quelles sont des causes de CLE ?", ["Hypertrophie du ligament jaune", "Ostéophytes"], ["Ossification du ligament supra-épineux", "Lithiase rénale"], "Et hernie discale.", "lomb-L78");
  Q("cle", "13", "Dans la claudication artérielle, le périmètre de marche est :", "Fixe", ["Variable en dents de scie", "Illimité", "Augmenté par l'extension"], "Neurogène : variable.", "lomb-qe");
  Q("cle", "13", "Quel élément oriente vers une claudication neurogène plutôt qu'artérielle ?", ["Vélo indolore", "Pouls des MI normaux"], ["Douleur en crampe qui cesse immédiatement à l'arrêt", "Troubles trophiques"], "Tableau comparatif artérielle/neurogène.", "lomb-qe");
  Q("cle", "13", "Comment se soulage le patient avec claudication neurogène ?", "En flexion et assis", ["Debout immobile", "En hyperextension", "En marchant plus vite"], "Artérielle : soulagée debout à l'arrêt.", "lomb-qe");
  Q("cle", "13", "Comment appelle-t-on le patient artéritique qui s'arrête régulièrement ?", "Syndrome du lèche-vitrine", ["Signe de la sonnette", "Syndrome du piriforme", "Kissing spine"], "Pauses qui soulagent car le débit diminue.", "lomb-L75");
  Q("cle", "13", "Quelle chirurgie est réalisée le plus souvent dans le CLE ?", "La laminectomie", ["La prothèse discale", "La vertébroplastie", "L'arthrodèse cervicale"], "Nombre d'étages selon le bilan radio.", "lomb-L79");
  Q("cle", "13", "Quel est le taux d'efficacité des injections épidurales dans le CLE ?", "Environ 30 %", ["Environ 90 %", "Environ 5 %", "100 %"], "Bénéfices globalement limités.", "lomb-L79");
  Q("cle", "13", "Dans quelle direction privilégier la thérapie manuelle dans le CLE ?", "En flexion", ["En hyperextension", "En rotation forcée", "En traction axiale uniquement"], "La flexion augmente la lumière du canal.", "lomb-qe");
  // Ch14 QDC, spondylodiscite
  Q("qdc", "14", "Lesquels sont des signes du syndrome de la queue de cheval ?", ["Anesthésie en selle", "Rétention ou incontinence"], ["Douleur soulagée par l'extension", "Lasègue négatif bilatéral isolé"], "Douleurs sacrées/périnéales, troubles sensitifs, moteurs, sphinctériens.", "lomb-L80");
  Q("qdc", "14", "Quelles sont les causes les plus fréquentes du syndrome de la queue de cheval ?", "La hernie discale et le canal lombaire étroit", ["La fibromyalgie et le DIM", "La lithiase et la colite", "Le Baastrup et le Forestier"], "Confirmé par IRM : urgence neurochirurgicale.", "lomb-L81");
  Q("qdc", "14", "De quoi dépend le pronostic du syndrome de la queue de cheval ?", "De la durée et de l'intensité de la compression", ["De l'âge uniquement", "Du nombre de séances de kiné", "Du côté atteint"], "Surtout pour les troubles sphinctériens.", "lomb-L81");
  Q("qdc", "14", "Quelle manœuvre favorise les douleurs sacrées et périnéales du syndrome de la queue de cheval ?", "La manœuvre de Valsalva", ["La flexion de hanche genou fléchi", "Le palper-rouler", "La traction axiale"], "Valsalva augmente la pression intra-rachidienne.", "lomb-L80");
  Q("spondylodiscite", "14", "Quels germes sont cités pour la spondylodiscite ?", ["Bacille de Koch (BK)", "Staphylocoque doré"], ["Virus de la grippe", "Candida"], "Cause souvent iatrogène.", "lomb-L82");
  Q("spondylodiscite", "14", "Quelle est une cause iatrogène de spondylodiscite ?", "Une infiltration ou une intervention chirurgicale", ["Un port de charge", "Une chute de sa hauteur", "La ménopause"], "Normes d'hygiène non respectées.", "lomb-L82");
  Q("spondylodiscite", "14", "Quel signe d'anamnèse chez l'enfant évoque une spondylodiscite ?", "L'enfant refuse de s'asseoir", ["L'enfant marche sur les talons", "L'enfant dort mieux", "L'enfant a une scoliose"], "Assis : compression discale.", "lomb-L82");
  Q("spondylodiscite", "14", "Le tableau clinique de la spondylodiscite est :", "Atypique : à la fois mécanique et inflammatoire", ["Purement mécanique", "Purement psychogène", "Toujours asymptomatique"], "Avec syndrome inflammatoire biologique.", "lomb-L82");

  // QCM radiculalgies
  Q("radic", "15", "Selon le KCE, la douleur radiculaire est provoquée par l'extension en cas de :", "Sténose", ["Hernie discale", "Fibromyalgie", "Lithiase"], "Flexion ou Valsalva en cas de hernie ; extension en cas de sténose.", "lomb-R2");
  Q("radic", "15", "Selon le KCE, quelle composante faut-il à tout prix éviter de voir se développer dans la douleur radiculaire ?", "La composante neuropathique", ["La composante mécanique", "La composante musculaire", "La composante articulaire"], "Brûlure continue, allodynie ; chirurgie de décompression rarement efficace.", "lomb-R2");
  Q("radic", "15", "Selon les annotations du cours, quand opère-t-on une radiculalgie ?", "Quand il y a une perte de force en plus de la douleur", ["Dès que la douleur dépasse 7/10", "Systématiquement après 1 semaine", "Jamais"], "Douleur seule sans perte de force : on n'opère pas.", "lomb-R2");
  Q("radic", "15", "La sciatique correspond à une compression des racines :", "L5 ou S1", ["L3 ou L4", "L1 ou L2", "S2 ou S3"], "Cruralgie : L3 ou L4.", "lomb-R3");
  Q("radic", "15", "La cruralgie correspond à une compression des racines :", "L3 ou L4", ["L5 ou S1", "S1 ou S2", "T12 ou L1"], "Douleur face antérieure de cuisse.", "lomb-R3");
  Q("radic", "15", "Les radiculalgies sont la principale complication de :", "Des lombalgies communes", ["De la fibromyalgie", "Des lithiases", "Du syndrome de Baastrup"], "Dominées par la sciatique commune et la cruralgie.", "lomb-R3");
  Q("radic", "15", "Par où sort la racine L5 et en regard de quel disque est-elle irritée ?", "Trou de conjugaison L5/S1 ; irritée en regard du DIV L4/L5", ["Trou L4/L5 ; irritée en regard du DIV L5/S1", "1er trou sacré ; irritée en regard du DIV L5/S1", "Trou L3/L4 ; irritée en regard du DIV L3/L4"], "Rappels anatomiques.", "lomb-R4");
  Q("radic", "15", "Par où sort la racine S1 ?", "Par le 1er trou sacré, irritée en regard du DIV L5/S1", ["Par le trou L4/L5", "Par le trou L5/S1, irritée en regard de L4/L5", "Par le 2e trou sacré"], "Rappels anatomiques.", "lomb-R4");
  Q("hernie", "16", "Quelle proportion de la hauteur de la colonne lombaire représentent les DIV ?", "1/3", ["1/10", "1/2", "2/3"], "Leur épaisseur conditionne l'amplitude.", "lomb-R5");
  Q("hernie", "16", "Quel est le pourcentage d'eau du nucleus pulposus ?", "80 %", ["40 %", "20 %", "99 %"], "Gel riche en protéoglycanes, nourri par imbibition.", "lomb-R6");
  Q("hernie", "16", "Quelle est la zone de faiblesse de l'anneau fibreux ?", "La partie postéro-latérale", ["La partie antérieure", "La partie médiane antérieure", "La plaque vertébrale"], "Fibres postérieures plus minces, LCVP mince latéralement, nucléus un peu en arrière.", "lomb-R7");
  Q("hernie", "16", "Dans un disque sain, quelle partie est innervée ?", "Seulement la périphérie de l'annulus", ["Tout le nucleus", "Le centre du disque", "Aucune"], "Si dégénérescence : néo-innervation vers les couches internes.", "lomb-R8");
  Q("discale", "16", "Quel pourcentage de fibres orthosympathiques compose le nerf sinu-vertébral ?", "75 %", ["25 %", "50 %", "100 %"], "Fibres métamériques 25 %, orthosympathiques 75 %.", "lomb-R9");
  Q("discale", "16", "Par quelle racine les afférences discales des disques bas lombaires rejoignent-elles la moelle ?", "L2", ["L5", "S1", "T10"], "D'où une douleur en barre diffuse sans discrimination.", "lomb-R11");
  Q("discale", "16", "Pourquoi une douleur discale sous L2 est-elle perçue en barre et diffuse ?", "Les afférences passent par la chaîne orthosympathique et rejoignent la moelle en L2, sans discrimination possible", ["Car le nucleus est très innervé", "Car le ligament jaune s'hypertrophie", "Car le nerf sciatique est étiré"], "Douleur en barre.", "lomb-R11");
  Q("discale", "16", "Quel tableau oriente vers une origine discale plutôt qu'arthrosique ?", "Mieux en extension, douleur en flexion, ne sait pas rester assis", ["Mieux en flexion, douleur en extension, ne sait pas rester debout", "Douleur en inclinaison homolatérale uniquement", "Douleur non mécanique la nuit"], "Arthrose : mieux en flexion, douleur en extension/SB homo/rotation hétéro.", "lomb-R12");
  Q("hernie", "17", "Dès quel âge apparaissent les fissures de l'anneau fibreux ?", "20 ans", ["50 ans", "70 ans", "10 ans"], "Associées à la dégénérescence du noyau.", "lomb-R15");
  Q("hernie", "17", "Quels efforts favorisent la progression des fissures discales ?", "Les efforts répétés en compression + flexion", ["L'extension douce", "La marche lente", "Le repos allongé"], "Protrusion du nucléus à travers l'annulus.", "lomb-R15");
  Q("hernie", "17", "Lesquels sont des facteurs de passage du vieillissement à la dégénérescence discale ?", ["Le stress mécanique", "Le polymorphisme génétique"], ["La prise de paracétamol", "La sacralisation de L5"], "Âge, stress mécanique (activité pro), polymorphisme génétique.", "lomb-R17");
  Q("hernie", "17", "Quelle est la première étape de la cascade de dégénérescence discale ?", "Diminution des protéoglycanes et fibrose du collagène dans le nucléus", ["Disque instable", "Perte de l'absorption des chocs", "Rupture du LCVP"], "Puis déshydratation, baisse de pression hydrostatique, perte d'amortissement, instabilité.", "lomb-R19");
  Q("hernie", "17", "Dans la dégénérescence, le collagène évolue de :", "Type II vers type I", ["Type I vers type II", "Type III vers type IV", "Il ne change pas"], "Fibrose progressive du collagène II vers I.", "lomb-R19");
  Q("hernie", "17", "Le vieillissement discal visible à l'IRM traduit-il un processus pathologique ?", "Non", ["Oui, toujours", "Oui, s'il y a de l'eau", "Uniquement chez l'homme"], "Image de pneu dégonflé, non pathologique en soi.", "lomb-R13");
  Q("hernie", "18", "Dans une protrusion discale :", "L'annulus est partiellement rompu et le LCVP n'est pas rompu", ["Le LCVP est déchiré", "Le fragment est séparé du disque", "Il n'y a aucune lésion de l'annulus"], "Symptomatique dans 22 %.", "lomb-R21");
  Q("hernie", "18", "Quelle forme de débord a une base plus étroite que le diamètre du débord ?", "L'extrusion", ["La protrusion", "Le bombement", "Le pincement"], "Protrusion : base frontale plus large.", "lomb-R21");
  Q("hernie", "18", "Quel pourcentage des hernies exclues est symptomatique ?", "100 %", ["22 %", "50 %", "6 %"], "100 % des exclues, 90 % des trans-ligamentaires, 22 % des sous-ligamentaires.", "lomb-R27");
  Q("hernie", "18", "Quel pourcentage des hernies sous-ligamentaires est symptomatique ?", "22 %", ["90 %", "100 %", "80 %"], "Sous-ligamentaire = protrusion.", "lomb-R27");
  Q("hernie", "18", "Le bombement discal est :", "Un débord global concentrique lié à la perte de hauteur, pas encore une hernie", ["Un fragment exclu", "Une rupture du LCVP", "Une hernie de Schmorl"], "Le mieux.", "lomb-R21");
  Q("hernie", "18", "Quel est le délai de guérison naturelle habituel d'une HD ?", "8 à 12 mois", ["1 semaine", "5 ans", "Jamais"], "Bon taux de guérison naturelle.", "lomb-R21");
  Q("hernie", "18", "Quelle topographie de HD est la plus fréquente ?", "Postéro-latérale (80 %)", ["Médiane (80 %)", "Foraminale (80 %)", "Extra-foraminale (80 %)"], "Elle comprime la racine sous-jacente.", "lomb-R23");
  Q("hernie", "18", "Une HD L4/L5 postéro-latérale comprime :", "La racine L5", ["La racine L4", "La racine S1", "La racine L3"], "Racine sous-jacente.", "lomb-R23");
  Q("hernie", "18", "Une HD L4/L5 foraminale comprime :", "La racine L4", ["La racine L5", "La racine S1", "La racine L3"], "Racine de son étage.", "lomb-R23");
  Q("qdc", "18", "Dans quel pourcentage une HD médiane volumineuse donne-t-elle un syndrome de la queue de cheval ?", "6 %", ["80 %", "22 %", "50 %"], "HD médiane : rarement compressive.", "lomb-R23");
  Q("hernie", "18", "Quelles hernies atteignent la racine L3 ?", ["Postéro-latérale L2/L3", "Foraminale L3/L4"], ["Postéro-latérale L4/L5", "Foraminale L5/S1"], "Atteintes correspondantes.", "lomb-R25");
  Q("hernie", "18", "Quelles hernies atteignent la racine L5 ?", ["Postéro-latérale L4/L5", "Foraminale L5/S1"], ["Postéro-latérale L5/S1", "Foraminale L3/L4"], "Atteintes correspondantes.", "lomb-R25");
  Q("hernie", "18", "Quelles sont les 2 racines les plus souvent comprimées ?", "L5 et S1", ["L2 et L3", "L3 et L4", "S2 et S3"], "Atteintes correspondantes.", "lomb-R25");
  Q("hernie", "18", "Au niveau lombaire, le nerf rachidien porte le nom de :", "La vertèbre sus-jacente", ["La vertèbre sous-jacente", "Le disque", "Le foramen sacré"], "Au cervical : vertèbre sous-jacente.", "lomb-R24");
  Q("hernie", "18", "Que montre l'étude sur cadavre concernant la HD ?", "Une pression axiale ne suffit pas : il faut un DIV déjà fissuré et dégénéré", ["Une pression axiale suffit toujours", "Le disque sain hernie facilement", "La HD est congénitale"], "Remarques p. 28.", "lomb-R28");
  Q("hernie", "18", "Que suggère l'amélioration des symptômes de HD sous AINS ?", "Un phénomène inflammatoire", ["Un phénomène infectieux", "Une compression vasculaire", "Une fracture"], "Remarques p. 28.", "lomb-R28");
  Q("discale", "19", "Quels sont des signes de lombalgie discale ?", ["Douleur à la toux et au Valsalva", "Douleur en barre avec irradiation inguinale"], ["Douleur soulagée en flexion", "Douleur debout plus qu'assis"], "Signes cliniques p. 29.", "lomb-R29");
  Q("discale", "19", "La lombalgie discale est soulagée par :", "L'accentuation de la lordose (extension)", ["La flexion", "La position assise prolongée", "La toux"], "Disque emmené vers l'avant.", "lomb-R29");
  Q("discale", "19", "Après quel type d'effort apparaît souvent une lombalgie discale ?", "Effort en flexion ou en torsion", ["Extension douce", "Marche", "Natation sur le dos"], "Port de charges, mouvements répétés.", "lomb-R29");
  Q("radic", "19", "Qu'est-ce qui limite le foramen intervertébral en arrière ?", "Les articulations interapophysaires, leurs capsules et le ligament jaune", ["Le corps vertébral", "Le pédicule sus-jacent", "Le LCVA"], "En avant : corps vertébral, rebord discal, LCVP.", "lomb-R31");
  Q("radic", "19", "Que contient le foramen intervertébral ?", ["Le nerf rachidien", "Le nerf sinu-vertébral"], ["Le nucleus pulposus", "L'artère vertébrale"], "Et artère spinale latérale, veines spinales.", "lomb-R31");
  Q("radic", "19", "Quelles sont des étiologies de compression radiculaire ?", ["Kyste arthro-synovial", "Neurinome"], ["Fibromyalgie", "Lithiase rénale"], "HD, ligament jaune, ostéophyte, kyste, spondylolisthésis, méningiome, neurinome, tumeur osseuse.", "lomb-R33");
  Q("hernie", "19", "Quand une HD devient-elle une urgence médicale/chirurgicale ?", "Quand il y a une perte de force marquée", ["Quand la douleur lombaire est très intense", "Dès que le Lasègue est positif", "Quand l'IRM montre une protrusion"], "La douleur seule n'est pas une urgence (sauf trauma).", "lomb-R35");
  Q("radic", "20", "Que signifie F + R + T + Se ?", "Force, réflexes, tonus, sensibilité", ["Flexion, rotation, traction, extension", "Fréquence, rythme, température, saturation", "Fibrose, résorption, tassement, sténose"], "Examen neurologique.", "lomb-R36");
  Q("radic", "20", "Quelles manœuvres mettent la dure-mère en traction ?", ["Lasègue", "Flexion cervicale"], ["Toux", "Valsalva"], "Toux et Valsalva augmentent la pression intra-rachidienne.", "lomb-R37");
  Q("radic", "20", "Le Lasègue est positif typiquement entre :", "20 et 70° de flexion de hanche", ["0 et 10°", "80 et 120°", "45 et 90° de flexion de genou"], "Plus la douleur apparaît tôt, plus l'irritation est importante.", "lomb-R38");
  Q("radic", "20", "Quel côté teste-t-on en premier au Lasègue ?", "Le côté controlatéral à la radiculalgie (sain)", ["Le côté douloureux", "Les deux simultanément", "Peu importe, jamais le sain"], "Puis le côté de la radiculalgie.", "lomb-R38");
  Q("radic", "20", "Au Lasègue, une douleur uniquement lombaire signe :", "Une irritation de la dure-mère", ["Un Lasègue vrai", "Une tendinite des IJ", "Une lithiase"], "Radiculalgie = Lasègue vrai.", "lomb-R39");
  Q("radic", "20", "Quelles racines le Lasègue teste-t-il essentiellement ?", "L5 et S1", ["L2 et L3", "C5 et C6", "S3 et S4"], "Négatif si atteinte L3.", "lomb-R39");
  Q("radic", "20", "Quelles sont la sensibilité et la spécificité du Lasègue selon le cours ?", "Sensibilité 92 %, spécificité 28 %", ["Sensibilité 28 %, spécificité 92 %", "Sensibilité 50 %, spécificité 50 %", "Sensibilité 100 %, spécificité 100 %"], "Test de radiculalgie (cause inconnue), pas spécifique de la HD.", "lomb-R40");
  Q("radic", "20", "En quoi consiste la manœuvre de Bragard ?", "Lasègue diminué de 10° + flexion dorsale de cheville", ["Lasègue + flexion de nuque", "Lasègue + adduction et RI de hanche", "Flexion de genou en DV"], "Néri : + flexion de nuque ; piriforme : −10° + add + RI.", "lomb-R40");
  Q("radic", "20", "En quoi consiste la manœuvre de Néri ?", "Lasègue (−10°) + flexion de nuque", ["Lasègue + flexion dorsale", "Lasègue + rotation externe", "Slump sans toux"], "Manœuvre de sensibilisation.", "lomb-R40");
  Q("radic", "20", "Lasègue −10° avec adduction et rotation interne de hanche teste :", "Le piriforme", ["Le psoas", "Le moyen fessier", "Le quadriceps"], "Syndrome du piriforme.", "lomb-R40");
  Q("radic", "20", "Quels sont des faux positifs du Lasègue ?", ["Douleur liée à la prise à la cheville", "Tiraillement des ischio-jambiers"], ["Douleur lombaire reconnue", "Radiculalgie reproduite"], "Demander au patient s'il reconnaît sa douleur.", "lomb-R41");
  Q("hernie", "20", "Que signifie un Lasègue controlatéral positif ?", "Une HD massive", ["Une fibromyalgie", "Un CLE", "Un DIM"], "Bonne spécificité et sensibilité.", "lomb-R42");
  Q("radic", "20", "Dans quel ordre se réalise le Slump test ?", "Délordose max, flexion cervicale, flexion de hanche + extension de genou, flexion dorsale, RI du MI, toux", ["Flexion dorsale, toux, délordose", "Extension lombaire, rotation cervicale, flexion de genou", "Lasègue puis Bragard puis Néri"], "Test séquentiel, sensibilité +++.", "lomb-R44");
  Q("radic", "20", "Quels tests ont été retirés du cours (« on enlève ») ?", ["Brudzinski", "Bow-string sign"], ["Lasègue", "Slump test"], "Kernig, Brudzinski, Bow-string, Milgram retirés.", "lomb-R45");
  Q("discale", "20", "Toux et Valsalva sont des tests :", "Plutôt spécifiques, d'élévation de la pression intra-rachidienne", ["De traction de la dure-mère", "De force", "Peu spécifiques et retirés"], "Valsalva : expiration forcée contre résistance.", "lomb-R49");
  Q("radic", "21", "Quel réflexe correspond aux racines L2, L3, L4 ?", "Le réflexe rotulien", ["Le réflexe achilléen", "Le réflexe bicipital", "Le réflexe cutané plantaire"], "Achilléen : S1.", "lomb-R52");
  Q("radic", "21", "Quel ROT correspond à la racine L5 ?", "Aucun", ["Rotulien", "Achilléen", "Médio-plantaire"], "L5 : pas de ROT !!!", "lomb-R52");
  Q("radic", "21", "Le réflexe achilléen teste la racine :", "S1", ["L5", "L4", "L1"], "Erreur dans Questions exam qui écrit L1.", "lomb-R52");
  Q("radic", "21", "Qu'est-ce que la manœuvre de Jendrassik au MI ?", "Le patient accroche ses doigts et tire pendant qu'on teste le réflexe", ["Le patient serre les dents", "On étire le nerf sciatique", "On percute deux fois"], "Standardise la réponse ; au MS : serrer les dents.", "lomb-R52");
  Q("radic", "21", "Comment tester la force pour éviter les faux négatifs ?", ["En charge", "Suffisamment longtemps et plusieurs fois"], ["Uniquement en décharge", "Une seule contraction brève"], "Déficit parfois très minime.", "lomb-R55");
  Q("radic", "21", "Quel test fonctionnel évalue la racine S1 ?", "Marcher sur la pointe des pieds", ["Marcher sur les talons", "Squat unipodal", "Relever le gros orteil"], "Triceps sural.", "lomb-R57");
  Q("radic", "21", "Quel test évalue la racine L3 ?", "Se relever d'une chaise en unipodal (quadriceps)", ["Marcher sur la pointe", "Relever le gros orteil", "Abduction en DLAT"], "Muscle révélateur : quadriceps.", "lomb-R56");
  Q("radic", "21", "Quel muscle révélateur pour la racine L5 ?", "Le long extenseur de l'hallux", ["Le triceps sural", "Le quadriceps", "Le psoas"], "Aussi moyen fessier en DLAT, marche sur talons.", "lomb-R56");
  Q("radic", "21", "Quel muscle faut-il aussi tester en décubitus latéral pour L5 ?", "Le moyen fessier", ["Le grand dorsal", "Le carré des lombes", "Le sartorius"], "Moyen fessier (L4, S1).", "lomb-R56");
  Q("radic", "21", "Quel est le dermatome de L5 ?", "Face externe de la jambe, bord interne et dos du pied", ["Malléole externe, bord externe et plante du pied", "Face antérieure de la cuisse", "Bord interne de la jambe jusqu'à la malléole interne"], "Racine L5.", "lomb-R60");
  Q("radic", "21", "Quel est le dermatome de S1 selon la diapo ?", "Malléole externe, bord externe du pied, plante du pied", ["Dos du pied et hallux", "Face antérieure du genou", "Malléole interne"], "Synthèse ajoute la face postérieure de cuisse et jambe.", "lomb-R61");
  Q("radic", "21", "Quel est le dermatome de L4 ?", "Face latérale puis bord interne de la jambe jusqu'à la malléole interne", ["Face externe de jambe et dos du pied", "Plante du pied", "Périnée"], "Racine L4.", "lomb-R59");
  Q("radic", "21", "Quel est le dermatome de L3 ?", "Face antérieure de la cuisse et du genou", ["Plante du pied", "Bord externe du pied", "Fesse uniquement"], "Racine L3.", "lomb-R58");
  Q("radic", "21", "Quel est le sclérotome de S1 ?", "L'ischion", ["Le grand trochanter", "Le LLI de cheville", "La rotule"], "L4 : LLI cheville ; L5 : grand trochanter, serrage coup de pied.", "lomb-R61");
  Q("radic", "21", "Quel est le sclérotome de L4 ?", "Le LLI de cheville", ["L'ischion", "Le grand trochanter", "Le coccyx"], "Racine L4.", "lomb-R59");
  Q("radic", "21", "Quels muscles composent le myotome S1 ?", ["Triceps sural", "Fibulaires (avec L5)"], ["Quadriceps", "Tibial antérieur seul"], "Et grand fessier (avec L5, S2).", "lomb-R61");
  Q("radic", "21", "Comment examiner la sensibilité ?", ["Hors du champ visuel du patient", "De façon comparative"], ["Uniquement d'un côté", "En regardant le patient faire le test lui-même"], "Hypo/hyperesthésie, rarement précis (variations).", "lomb-R62");
  Q("radic", "21", "Quelle différence entre radiculopathie et radiculalgie ?", "Radiculopathie = maladie du nerf ; radiculalgie = douleur", ["Ce sont des synonymes stricts", "Radiculalgie = maladie de l'os", "Radiculopathie = douleur viscérale"], "Annotations p. 67.", "lomb-R67");
  Q("visceral", "22", "Quels systèmes peuvent donner une lombalgie d'origine non rachidienne ?", ["Système urinaire", "Système génital"], ["Système nerveux périphérique du MS", "Système lymphatique cervical"], "Et digestif (colite, appendicite).", "lomb-R65");
  Q("visceral", "22", "Quelle pathologie génitale est citée comme cause de lombalgie non rachidienne ?", ["Endométriose", "Fibrome utérin"], ["Hernie inguinale", "Prostatite"], "Aussi rétroversion utérine, salpingite.", "lomb-R65");
  Q("visceral", "22", "Quel signe caractérise la douleur de lithiase rénale ?", ["Besoin de bouger", "Douleur en crampes"], ["Douleur soulagée par le repos allongé", "Douleur reproduite par l'extension"], "Pas de douleur mécanique.", "lomb-R67");
  Q("visceral", "22", "Dans quel contexte survient souvent la lithiase rénale ?", "La déshydratation (personne âgée, chaleur)", ["Le port de charge", "La flexion répétée", "La ménopause"], "Colique néphrétique : lithiase obstruant l'uretère.", "lomb-R67");
  Q("visceral", "22", "La douleur de lithiase est-elle améliorée par les AINS/antalgiques ou un changement de position ?", "Non, ni par l'un ni par l'autre", ["Oui, par les deux", "Oui, uniquement par le repos", "Oui, uniquement par la flexion"], "Douleur non mécanique.", "lomb-R67");
  Q("visceral", "22", "Quels signes d'anamnèse évoquent un syndrome abdominal aigu ?", ["Pyrexie", "Nausées et vomissements"], ["Douleur soulagée en flexion", "Douleur au Lasègue"], "Aussi douleur abdominale, absence de selles.", "lomb-R66");
  Q("visceral", "22", "À l'examen du syndrome abdominal aigu, on retrouve :", "Absence de péristaltisme, défense et douleur à la palpation", ["Lasègue positif", "Aréflexie achilléenne", "Douleur à l'extension lombaire"], "Symptômes pauvres chez la personne âgée.", "lomb-R66");
  Q("visceral", "22", "Comment différencier une lombalgie non rachidienne d'une rachidienne ?", "La douleur n'est pas mécanique : aucun mouvement ni test ne la reproduit", ["Elle est toujours bilatérale", "Elle est toujours soulagée par les AINS", "Elle dépasse toujours le genou"], "Si on ne sait pas reproduire la douleur, il y a un souci.", "lomb-R67");

  // ---------- Questions d'examen ----------
  let xn = 0;
  const X = (q, r, src) => add("questions", { id: "lomb-q" + (++xn), zone: "lomb", q, r, src });
  X("Définir la dégénérescence discale avec la cascade des mécanismes (biomécanique de la dégénérescence).",
`<p>La dégénérescence <b>suit le vieillissement discal</b> (${R(13)}) : <b>fissures de l'annulus dès 20 ans</b> + dégénérescence du noyau ; les fissures radiaires progressent vers la partie <b>postérieure/postéro-latérale</b> (point faible) ; les charges répétées en <b>compression + flexion</b> favorisent la protrusion du nucléus (${R(15)}).</p>
<p><b>Passage vieillissement → dégénérescence</b> : âge, <b>stress mécanique</b> (activité professionnelle), <b>polymorphisme génétique</b> ; le disque vieilli répartit mal les pressions (zones d'hyper/hypopression), métabolisme cellulaire diminué → cercle vicieux, inflammation locale (${R(17)}).</p>
<p><b>Cascade</b> (${R(19)}) : 1) dans le nucléus : diminution des protéoglycanes, fibrose du collagène II → I ; 2) déshydratation ; 3) diminution de la pression hydrostatique (perte du pouvoir d'inflation du noyau) ; 4) perte +++ de l'absorption des chocs ; 5) disque instable en phase initiale → changements morphologiques (bombement, protrusion, extrusion, exclusion – savoir dessiner, ${R(20)}).</p>`, ["lomb-R13", "lomb-R15", "lomb-R17", "lomb-R19", "lomb-R20", "lomb-qe"]);
  X("Donnez les signes cliniques d'une douleur discale / d'une lombalgie discale.",
`<ul><li>Apparaît souvent après un effort en <b>flexion ou torsion</b> (port de charge).</li><li>Douleur à la <b>toux, au Valsalva</b> (augmentation de la pression intra-rachidienne), à la <b>compression axiale</b>, en <b>flexion</b>, en position <b>assise</b>.</li><li>Douleur au <b>maintien d'une position</b>.</li><li>Douleur <b>en barre</b>, parfois <b>irradiation inguinale</b> (innervation orthosympathique du disque rejoignant L2).</li><li><b>Attitude antalgique</b> (shift du bassin) pour décomprimer le disque.</li><li>Douleur <b>assis &gt; debout &gt; marche</b> (diapo ; Questions exam : assis &gt; debout &gt; couché).</li><li><b>Soulagée par l'accentuation de la lordose (extension)</b>.</li></ul><p>(${R(29)}, ${R(11)})</p>`, ["lomb-R29", "lomb-R11", "lomb-qe"]);
  X("La lombalgie discale : signes cliniques et traitement.",
`<p><b>Signes</b> : voir question précédente (flexion/torsion, barre + irradiation inguinale, douleur en flexion diminuée en extension, attitude antalgique, assis &gt; debout, toux/Valsalva, maintien de position) (${R(29)}).</p>
<p><b>Traitement</b> (Questions exam) : renforcement des <b>muscles profonds (multifides, transverse)</b> ; <b>prise de conscience du schéma corporel</b> ; <b>mobilisations vers l'extension</b> ; <b>étirements dynamiques</b> ; infiltrations ; chirurgie si <b>perte de force</b> (${R(35)}). Éviter les exercices en flexion et rotation (Synthèse).</p>`, ["lomb-R29", "lomb-R35", "lomb-qe", "lomb-syn"]);
  X("Comparer les signes d'une lombalgie discale et d'une lombalgie « classique » (atteinte de la colonne postérieure).",
`<table class="mt"><tr><th></th><th>Discale (colonne antérieure)</th><th>Colonne postérieure (facettaire)</th></tr>
<tr><td>Position</td><td>Assis &gt; debout</td><td>Debout &gt; assis ; douleur en DD MI tendus</td></tr>
<tr><td>Flexion</td><td>Douloureuse</td><td>Soulage</td></tr>
<tr><td>Extension</td><td>Soulage (lordose)</td><td>Douloureuse (convergence) ; + SB homo, rotation contro</td></tr>
<tr><td>Toux/Valsalva</td><td>Douloureux</td><td>Non influencée</td></tr>
<tr><td>Topographie</td><td>En barre, irradiation inguinale</td><td>Uni/bilatérale, centrale si Baastrup, irradiation fessière au-dessus du genou</td></tr></table><p>(${R(29)}, ${L(40)})</p>`, ["lomb-R29", "lomb-L40"]);
  X("Signes cliniques en cas d'atteinte de la colonne postérieure.",
`<ul><li>Douleur <b>uni- ou bilatérale</b> ; douleur <b>centrale</b> dans le Baastrup.</li><li><b>Irradiation fessière</b> possible, s'arrêtant <b>au-dessus du genou</b> (hors compression nerveuse).</li><li>Douleur <b>debout &gt; assis</b> et en <b>DD, MI étendus</b> (convergence facettaire).</li><li>Douleur aggravée en <b>extension</b>, en <b>inclinaison homolatérale</b>, en <b>rotation controlatérale</b>.</li><li><b>Soulagée par la flexion</b> (divergence).</li><li><b>Non influencée par la toux</b>/Valsalva (concerne le disque).</li></ul><p>(${L(40)})</p>`, ["lomb-L40", "lomb-qe"]);
  X("Citer les facteurs de risque de passage à la chronicité pour une lombalgie (et comment agir dessus).",
`<ul><li>Utilisation excessive du dos (manutention, postures prolongées)</li><li>Exposition aux vibrations</li><li>Travail physique difficile</li><li>Insatisfaction au travail</li><li>Stress</li><li>Inactivité</li><li>Gravité de l'atteinte confirmée par imagerie</li><li>Douleur +++</li><li>Absence de conseil de prévention dans l'entreprise</li><li>Facteurs psycho-sociaux (yellow flags) – <b>importance des facteurs psy</b></li></ul>
<p><b>Agir</b> : PEC <b>pluridisciplinaire</b> (${L(27)}), éducation (rassurer, croyances), exercices actifs, reprise du travail, adresser au psychologue en cas de stress (Questions exam) ; KCE : auto-gestion, activité (${L(12)}).</p><p>(${L(25)}, ${L(26)})</p>`, ["lomb-L25", "lomb-L26", "lomb-L27", "lomb-L12", "lomb-qe"]);
  X("La chronicité de la lombalgie : prise en charge.",
`<p>Chronique = <b>&gt; 3 mois</b>. Floutage cortical / amnésie sensori-motrice : troubles de la perception du corps, amnésie sensorielle (discrimination), amnésie motrice (schéma corporel) ; le SN traite mal la douleur (${L(24)}).</p>
<p><b>Bilans</b> : douleur, incapacité, clinique, socio-professionnel, psychologique → <b>pluridisciplinaire</b> (${L(27)}).</p>
<ul><li><b>Médicaments</b> : AINS, paracétamol ; opioïdes faibles (douleur, fonction, qualité de vie mais effets indésirables) ; morphiniques si échec ; antidépresseurs/antiépileptiques si composante neuropathique (${L(28)}).</li>
<li><b>Infiltrations</b> : pas de preuve claire (${L(29)}).</li>
<li><b>Exercices</b> : douleur, fonction, force, arrêt de travail, récidives ; actifs, répétés, nouveaux, dosés (${L(29)}, ${L(24)}).</li>
<li><b>TCC, hypnose</b> (composante émotionnelle) ; <b>yoga/taï-chi</b> ; <b>acupuncture</b> court terme ; <b>chirurgie</b> : pas de supériorité (${L(30)}).</li></ul>`, ["lomb-L24", "lomb-L27", "lomb-L28", "lomb-L29", "lomb-L30", "lomb-qe"]);
  X("Citer les red flags pour la lombalgie (et détailler).",
`<ul><li>Âge <b>&lt; 20 ans et &gt; 55 ans</b></li><li>Douleur <b>non diminuée par le repos</b></li><li><b>Antécédent de cancer</b></li><li><b>Recrudescence nocturne</b>, <b>raideur matinale &gt; 30 min</b></li><li><b>AEG</b></li><li><b>Perte de poids</b> inexpliquée</li><li><b>Trauma</b></li></ul>
<p>KCE (urgence, ${L(15)}) : symptômes neurologiques étendus ou progressifs, syndrome de la queue de cheval (anesthésie en selle, rétention/incontinence), déficit moteur grave (MRC ≤ 3) &lt; 48 h, trauma à haute énergie ou tout trauma sur spondylarthrite ankylosante. Leur <b>combinaison</b> compte plus qu'un signe isolé. Autres (${L(21)}) : immunodépression, corticothérapie, fièvre, sueurs nocturnes, déformation, terrain vasculaire.</p><p>(${L(20)})</p>`, ["lomb-L20", "lomb-L21", "lomb-L15", "lomb-qe"]);
  X("Quels sont les critères pour effectuer une imagerie dans la lombalgie ?",
`<ul><li>Suspicion de lombalgie <b>non mécanique</b> (sciatique déficitaire)</li><li>Suspicion de <b>fracture-tassement</b></li><li>Évolution rebelle <b>&gt; 6 semaines</b></li><li><b>Impact attendu</b> sur le traitement</li></ul><p>Sinon, l'imagerie est inutile et peut renforcer les fausses croyances (affiche KCE) (${L(17)}, ${L(18)}).</p>`, ["lomb-L17", "lomb-L18", "lomb-qe"]);
  X("Comment différencier une lombalgie mécanique d'une non mécanique ?",
`<p><b>Mécanique</b> : apparaît au mouvement (souvent un mouvement précis), soulagée au repos, reproduite par un mouvement ou un test. <b>Inflammatoire / non mécanique</b> : réveille la nuit, présente au repos, mieux en bougeant, pas reproduite par un mouvement ; non soulagée par le repos ou les antalgiques → drapeau rouge, renvoyer au médecin (${L(9)}, ${L(20)}). Ex. lithiase rénale : crampes, besoin de bouger, pas de position soulageante (${R(67)}).</p>`, ["lomb-L9", "lomb-L20", "lomb-R67", "lomb-qe"]);
  X("Traitement kiné de la lombalgie aiguë et chronique.",
`<p><b>Aiguë</b> (KCE) : gestion expectative (évolution spontanée favorable), rassurer, faciliter l'auto-gestion, encourager l'activité et la reprise rapide ; pas de kiné systématique, pas d'électrothérapie, ceinture, tractions (${L(12)}-${L(14)}). Quand une kiné est faite : bilan, activation transverse/multifides, mobilité, exercices.</p>
<p><b>Chronique</b> : <b>rééducation par l'exercice</b> (là où il y a le plus de preuves), actif, répété, nouveau, dosé ; désensibilisation (hands-on, alliance thérapeutique) ; schéma corporel ; éducation ; PEC pluridisciplinaire (${L(23)}, ${L(24)}, ${L(29)}).</p>`, ["lomb-L12", "lomb-L13", "lomb-L14", "lomb-L23", "lomb-L24", "lomb-L29", "lomb-qe"]);
  X("Décrire les symptômes du syndrome de Baastrup.",
`<p>Néoarthrose <b>inter-épineuse</b> du <b>sujet âgé</b>, parfois avec <b>bursite inter-épineuse</b> ; rare (${L(49)}).</p><ul><li>Douleur de type <b>brûlure</b> (bursite)</li><li>Douleur à la <b>palpation de l'épineuse</b> et du ligament inter-épineux</li><li>Douleur en <b>extension</b> (contact des épineuses), <b>soulagée en flexion</b></li><li>Irradiation fessière possible (jusqu'à mi-cuisse)</li><li>Ostéophytes, densification osseuse</li></ul><p>Imagerie : Rx de profil, IRM (bursite). <b>Guérit par infiltration</b> ; peu d'effet de la kiné (${L(50)}).</p>`, ["lomb-L49", "lomb-L50", "lomb-qe"]);
  X("Décrire la maladie de Forestier (symptômes et épidémiologie).",
`<p>= Hyperostose vertébrale ankylosante et sénile, maladie hyperostosique, <b>DISH</b> : ossification des <b>enthèses</b>, au rachis des <b>LCV (surtout antérieur)</b>, ponts osseux (Rx face et profil) (${L(52)}).</p><ul><li>Épidémiologie : <b>3 à 6 % après 40 ans</b>, <b>11 % &gt; 70 ans</b>, <b>2x plus chez l'homme</b> (${L(53)}) (attention : Questions exam écrit « chez les &lt; 40 ans », erreur).</li><li>Clinique : <b>douleur et raideur</b> ; mais moins lombalgiques que les lombarthrosiques (${L(54)}).</li><li>Traitement : global, actif, mobilisations douces, TENS (${L(55)}).</li></ul>`, ["lomb-L52", "lomb-L53", "lomb-L54", "lomb-L55", "lomb-qe"]);
  X("Comparer le syndrome de Baastrup et la maladie de Forestier.",
`<table class="mt"><tr><th></th><th>Baastrup</th><th>Forestier (DISH)</th></tr>
<tr><td>Lésion</td><td>Néoarthrose inter-épineuse ± bursite</td><td>Ossification des enthèses, LCV antérieur, ponts osseux</td></tr>
<tr><td>Terrain</td><td>Sujet âgé ; rare</td><td>3-6 % après 40 ans, 11 % &gt; 70 ans, homme 2x</td></tr>
<tr><td>Clinique</td><td>Douleur centrale en brûlure, en extension, soulagée en flexion, palpation épineuse douloureuse, irradiation fessière possible</td><td>Douleur et raideur ; moins lombalgiques que les lombarthrosiques</td></tr>
<tr><td>Imagerie</td><td>Rx de profil, IRM (bursite)</td><td>Rx face et profil</td></tr>
<tr><td>Traitement</td><td>Infiltration</td><td>Kiné globale active, mobilisations douces, TENS</td></tr></table><p>Les deux sont liées à l'arthrose (${L(49)}, ${L(52)}).</p>`, ["lomb-L49", "lomb-L50", "lomb-L52", "lomb-L53", "lomb-L54"]);
  X("Parler de la fracture-tassement.",
`<p>Atteinte de la <b>colonne antérieure</b> (corps vertébral), sur <b>terrain ostéoporotique</b> avec trauma minime ou port de charge, souvent à la <b>charnière dorso-lombaire</b> (${L(57)}, ${L(58)}).</p>
<p><b>FR de fracture ostéoporotique</b> : âge &gt; 65 ans, ménopause, corticoïdes, tabac/alcool, maladies du calcium/phosphore, insuffisance rénale chronique, antécédents de fractures (col du fémur, poignet).</p>
<p><b>Signes</b> : douleur à l'endroit de la fracture ; assis &gt; debout &gt; couché ; augmente en flexion, diminue en extension ; soulagée au repos, augmente au mouvement ; radiculalgie rare.</p>
<p><b>Complications</b> : cascade fracturaire, perte de taille, cyphoscoliose (${L(59)}).</p>
<p><b>Examens</b> : Rx, scanner, IRM + ostéodensitométrie.</p>
<p><b>Traitement</b> : chirurgical (ciment, vis/broches) ; conservateur (corset) puis kiné : renforcement actif après 6 semaines dans tous les sens, schéma corporel (${L(62)}).</p>`, rng("lomb-L", 57, 62).concat(["lomb-qe"]));
  X("Tout sur les tumeurs (néoplasie, métastases, tumeurs primitives).",
`<p><b>Red flags</b> (à dire en premier) : âge &lt; 20 et &gt; 55 ans, douleur non calmée par les antalgiques, douleur permanente et nocturne, antécédent de cancer, AEG, fracture-tassement spontanée, VS élevée (${L(63)}).</p>
<p><b>Métastases</b> : primitifs sein, prostate, poumon, thyroïde, rein, digestif ; os = 3e site après poumon et foie ; squelette axial (${L(64)}) ; affection maligne la plus fréquente de l'adulte, révélatrice 1 fois sur 5 ; signes : red flags, compression neuro, fracture pour trauma minime, hypercalcémie, image radio suspecte (${L(65)}).</p>
<p><b>Tumeurs primitives</b> : sujet jeune (métastases : sujet âgé), bénignes les plus fréquentes (${L(67)}). Bénigne : douleur calmée par antalgique, lyse bien délimitée sans réaction périostée ; maligne : os mité, réaction périostée, non calmée (${L(68)}).</p>
<ul><li>Ostéome ostéoïde : 10-35 ans, os longs, douleur nocturne calmée par antalgiques légers, inégalité de longueur, amyotrophie (${L(69)}).</li><li>Ostéoblastome : garçon 10-30 ans, rachis/MI/mains/pieds, détruit l'os, chirurgie (${L(70)}).</li><li>Ostéosarcome : &lt; 25 ans, métaphyse distale du fémur, hautement malin ; sarcome d'Ewing : garçons 10-20 ans, os longs et axe, métastases fréquentes, rare (${L(71)}).</li></ul>`, rng("lomb-L", 63, 71).concat(["lomb-qe"]));
  X("Le canal lombaire étroit : définir, signes cliniques, causes, examens, comparaison claudication artérielle et neurogène, traitement.",
`<p><b>Définition</b> : douleur dans la fesse ou les MI, avec ou sans lombalgie, par diminution de l'espace pour les formations nerveuses et vasculaires ; principale cause de radiculite après 50 ans (${L(73)}).</p>
<p><b>Causes</b> : congénital ou acquis ; hypertrophie du ligament jaune, ostéophytes (arthrose), hernie discale (${L(76)}, ${L(78)}).</p>
<p><b>Signes</b> : réveil douloureux à l'hyperextension, diminution penché en avant et assis, diminution du périmètre de marche, claudication neurogène (${L(78)}).</p>
<p><b>Examens</b> : diagnostic clinique ; IRM confirme (central/foraminal, saillie discale) mais pas de valeur pronostique ; 20 % des &gt; 60 ans asymptomatiques ont un CLE radiologique ; composante dynamique (lumière diminuée en charge/extension) (${L(73)}, ${L(74)}).</p>
<p><b>Claudication</b> (expliquer d'abord athérome et CLE) (${L(75)}) :</p>
<table class="mt"><tr><th></th><th>Artérielle</th><th>Neurogène</th></tr><tr><td>Douleur</td><td>Crampes</td><td>Sourde, engourdissement</td></tr><tr><td>Périmètre</td><td>Fixe</td><td>Variable</td></tr><tr><td>Arrêt</td><td>Cessation immédiate</td><td>Quelques minutes</td></tr><tr><td>Montée/vélo</td><td>Douleur</td><td>Indolore</td></tr><tr><td>Amyotrophie</td><td>Rare</td><td>Parfois</td></tr><tr><td>Troubles trophiques</td><td>Possibles</td><td>Absents</td></tr><tr><td>Pouls MI</td><td>Absents</td><td>Normaux</td></tr><tr><td>Déclenchement postural</td><td>Rare</td><td>Fréquent</td></tr><tr><td>Lombalgies</td><td>Rares</td><td>Occasionnelles</td></tr><tr><td>Soulagement</td><td>Debout</td><td>Flexion, assis</td></tr></table>
<p><b>Traitement</b> (${L(79)}) : thérapie manuelle (flexion), étirements actifs, renforcement rachis et bassin, schéma corporel ; injections épidurales (± 30 %) ; laminectomie si déficit, claudication sévère ou douleur insupportable. Complication : queue de cheval (${L(80)}).</p>`, rng("lomb-L", 72, 80).concat(["lomb-qe"]));
  X("Syndrome de la queue de cheval.",
`<ul><li><b>Signes</b> : douleurs sacrées, périnéales, génitales (Valsalva) ; troubles sensitifs marqués (MI, <b>anesthésie en selle</b>) ; troubles moteurs marqués (paralysie, amyotrophie, hypotonie) ; <b>troubles sphinctériens</b> (incontinence, rétention) (${L(80)}).</li>
<li><b>Causes</b> : HD (médiane volumineuse) et CLE (${L(81)}).</li>
<li><b>Urgence neurochirurgicale</b> confirmée par IRM → envoyer immédiatement aux urgences ; laminectomie + exérèse ; pronostic selon durée et intensité de la compression (${L(81)}).</li></ul>`, ["lomb-L80", "lomb-L81", "lomb-L15"]);
  X("Spondylodiscite.",
`<p>Infection du disque (pouvant gagner la vertèbre) par <b>BK ou staphylocoque doré</b> ; cause <b>iatrogène</b> (infiltration, chirurgie). Anamnèse : antécédents, épisode infectieux récent, enfant qui refuse de s'asseoir. Clinique <b>atypique, mécanique et inflammatoire</b> ; douleur assis &gt; debout &gt; couché ; <b>syndrome inflammatoire biologique</b>. Imagerie : disque d'aspect anormal. Red flag → médecin (${L(82)}).</p>`, ["lomb-L82", "lomb-syn"]);
  X("Syndrome facettaire (syndrome des articulaires postérieures).",
`<ul><li>Très fréquent, souvent responsable de lombalgie ; arthrose visible sur Rx face/profil ; scanner : 1 ou 2 articulaires, calcification du ligament jaune (${L(41)}).</li>
<li>Étude de 188 sujets : arthrose aux 2 derniers étages, augmente avec l'âge, <b>sans corrélation</b> avec la lombalgie.</li>
<li>Innervation : rameau postérieur → 3 branches (étage, sus- et sous-jacent) → infiltration meilleure sur <b>3 étages</b> ; variabilité = échecs (${L(42)}).</li>
<li>Causes : entorse/subluxation, hypertrophie (capsule, ostéophyte, kyste synovial) (${L(44)}).</li>
<li>Clinique = signes de la colonne postérieure (${L(40)}).</li>
<li>Kiné : expliquer qu'on diminue la douleur sans enlever l'arthrose ; mobilisation vers la flexion, étirements, renforcement des muscles profonds (Synthèse).</li></ul>`, ["lomb-L40", "lomb-L41", "lomb-L42", "lomb-L44", "lomb-syn"]);
  X("Lombalgie et fibromyalgie.",
`<p>La lombalgie peut être au premier plan, mais on retrouve fatigue, troubles du sommeil, autres douleurs, signes neuropsy, digestifs, uro-génitaux… (${L(31)}). Trouble de la <b>modulation centrale</b> de la douleur (seuil abaissé, sérotonine, allodynie) ; <b>imagerie et biologie normales</b>. Diagnostic : points douloureux (${L(32)}), 19 zones WPI (${L(33)}), 3 symptômes clés (fatigue, sommeil non réparateur, mémoire/concentration) (${L(34)}). Traitement : exercice actif 2x/sem 30-60 min, méditation en mouvement, pleine conscience ; médicaments limités, pas d'opioïdes forts ni AINS (${L(35)}).</p>`, rng("lomb-L", 31, 35));
  X("Les types de hernie discale (degré et topographie) – expliquer en dessinant.",
`<p><b>Degré</b> (${R(20)}, ${R(21)}) : bombement (pas encore une hernie, débord concentrique) → <b>protrusion</b> (base large, annulus partiellement rompu, LCVP intact, 22 % symptomatiques) → <b>extrusion</b> (base étroite, LCVP déchiré, 90 %) → <b>fragment exclu</b> (séparé, 100 %).</p>
<p><b>Topographie</b> (${R(23)}) : <b>médiane</b> (rarement compressive ; si volumineuse : bilatérale ou queue de cheval 6 %) ; <b>postéro-latérale</b> (80 %, racine sous-jacente : L4/L5 → L5) ; <b>foraminale</b> (racine de l'étage : L4/L5 → L4) ; extra-foraminale (rare).</p>`, ["lomb-R20", "lomb-R21", "lomb-R23", "lomb-R27", "lomb-qe"]);
  X("Décrire les racines en lombaire (L3, L4, L5, S1).",
`<table class="mt"><tr><th></th><th>L3</th><th>L4</th><th>L5</th><th>S1</th></tr>
<tr><td>Hernie</td><td>PL L2/L3, F L3/L4</td><td>PL L3/L4, F L4/L5</td><td>PL L4/L5, F L5/S1</td><td>PL L5/S1</td></tr>
<tr><td>Dermatome</td><td>Face antérieure cuisse et genou</td><td>Face latérale puis bord interne de la jambe → malléole interne</td><td>Face externe jambe, bord interne et dos du pied</td><td>Malléole externe, bord externe et plante du pied</td></tr>
<tr><td>Myotome</td><td>Quadriceps</td><td>Quadriceps, tibial antérieur</td><td>LEH, releveurs (avec L4), moyen fessier</td><td>Triceps sural, grand fessier, fibulaires</td></tr>
<tr><td>Réflexe</td><td>Rotulien</td><td>Rotulien</td><td>Aucun</td><td>Achilléen</td></tr>
<tr><td>Sclérotome</td><td>—</td><td>LLI cheville</td><td>Grand trochanter, serrage coup de pied</td><td>Ischion</td></tr>
<tr><td>Test de force</td><td>Se relever d'une chaise en unipodal</td><td>Marche sur talons / dorsiflexion</td><td>Relever l'hallux, moyen fessier en DLAT</td><td>Marche sur pointes</td></tr></table><p>(${R(56)}, ${R(58)}-${R(61)})</p>`, ["lomb-R56", "lomb-R58", "lomb-R59", "lomb-R60", "lomb-R61", "lomb-qe"]);
  X("Tests de la dure-mère en lombaire (Lasègue, Slump test).",
`<p><b>Lasègue</b> (${R(38)}-${R(42)}) : DD, flexion de hanche passive genou tendu, côté sain d'abord ; positif s'il reproduit les symptômes entre <b>20 et 70°</b>. Douleur lombaire = irritation de la dure-mère ; radiculalgie = Lasègue vrai. Racines <b>L5/S1</b>. Plus c'est tôt, plus l'irritation est importante. <b>Sensibilité 92 %, spécificité 28 %</b> (radiculalgie, pas forcément HD ; un négatif est informatif). Sensibilisation : <b>Bragard</b> (−10° + FD), <b>Néri</b> (+ flexion de nuque), piriforme (−10° + add + RI). Faux positifs : prise à la cheville, IJ (demander s'il reconnaît sa douleur ; tendinose IJ → test isométrique). <b>Lasègue controlatéral + = HD massive</b>.</p>
<p><b>Slump</b> (${R(43)}, ${R(44)}) : assis, délordose max → flexion cervicale → flexion de hanche + extension de genou → FD → RI → toux ; sensibilité +++ ; positif si symptômes neurologiques reproduits (distinguer d'une raideur des IJ).</p>
<p>Brudzinski et Kernig : retirés du cours (${R(45)}, ${R(46)}).</p>`, rng("lomb-R", 37, 46).concat(["lomb-qe"]));
  X("Comment teste-t-on les réflexes et la force ?",
`<p><b>Réflexes</b> (${R(52)}) : patient relâché, tendon mis en tension, marteau, <b>comparatif</b>, <b>hors du champ visuel</b> ; Jendrassik si besoin (MI : accrocher les doigts et tirer ; MS : serrer les dents). <b>Rotulien : L2-L3-L4 ; achilléen : S1 ; L5 : aucun</b>.</p>
<p><b>Force</b> (${R(55)}-${R(57)}) : tests <b>en charge</b>, <b>assez longtemps</b>, <b>plusieurs fois</b>, comparatifs (déficit parfois minime). L3 : quadriceps (relever d'une chaise/squat unipodal) ; L4 : tibial antérieur (marche sur talons) ; L5 : LEH (relever l'hallux contre résistance), moyen fessier en DLAT ; S1 : marche sur la pointe des pieds.</p>`, ["lomb-R52", "lomb-R55", "lomb-R56", "lomb-R57", "lomb-qe"]);
  X("Examen neurologique lombaire (compression radiculaire : signes, tests).",
`<p><b>F + R + T + Se</b> (${R(36)}) :</p><ul><li><b>Irritation dure-mérienne</b> : Lasègue (+ Bragard, Néri), Slump ; <b>pression intra-rachidienne</b> : toux, Valsalva (plutôt spécifiques) (${R(37)}-${R(49)}).</li><li><b>Réflexes</b> : rotulien, achilléen (${R(52)}).</li><li><b>Force</b> en charge (${R(55)}).</li><li><b>Sensibilité</b> : dermatomes, comparatif, hors champ visuel, les 2 côtés en même temps, rarement précis (variations) (${R(62)}).</li></ul><p>3 signes de compression radiculaire : perte de sensibilité, perte de force, diminution des ROT (Synthèse). Perte de force marquée = urgence (${R(35)}).</p>`, ["lomb-R36", "lomb-R37", "lomb-R49", "lomb-R52", "lomb-R55", "lomb-R62", "lomb-R35", "lomb-qe"]);
  X("Quand la hernie discale devient-elle une urgence ?",
`<p><b>Quand il y a une perte de force marquée</b> (ne sait plus relever le pied ou utiliser son triceps sural). Une douleur lombaire très intense seule n'est pas une urgence (sauf trauma) ; on n'opère pas sur la seule douleur (risque de douleur neuropathique). Le syndrome de la queue de cheval est aussi une urgence (${R(35)}, ${L(81)}).</p>`, ["lomb-R35", "lomb-L81", "lomb-syn"]);
  X("Lombalgies d'origine non rachidienne ; parler de la lithiase rénale.",
`<p><b>Causes</b> : urinaire (lithiase, infection, tumeur), génitale (fibrome utérin, rétroversion utérine, salpingite, endométriose), digestive (colite, appendicite…) (${R(65)}).</p>
<p><b>Lithiase rénale</b> (${R(67)}) : contexte de <b>déshydratation</b> (personne âgée, chaleur) ; <b>colique néphrétique</b> (uretère obstrué) ; <b>pas de douleur mécanique</b> ; douleur latéralisée, irradiations multiples ; <b>en crampes</b> ; non améliorée par le changement de position ; <b>besoin de bouger ++</b> ; non soulagée par AINS/antalgiques.</p>
<p><b>Syndrome abdominal aigu</b> (${R(66)}) : pyrexie, nausées/vomissements, douleur abdominale et lombaire, absence de selles, absence de péristaltisme, défense.</p>`, ["lomb-R65", "lomb-R66", "lomb-R67", "lomb-qe"]);
  X("Donner deux structures en cause dans les douleurs d'irradiation et expliquer au patient les douleurs d'irradiation.",
`<p><b>Le disque (DIV)</b> et <b>les facettes</b> (Questions exam). Facettes/colonne postérieure : irradiation fessière qui reste <b>au-dessus du genou</b> sans compression nerveuse (${L(40)}) ; arthrose touchant le trou de conjugaison : peut irradier (${L(3)}). Disque : douleur en barre ± inguinale (L2) ; si la hernie comprime une racine : douleur radiculaire dans le dermatome, souvent sous le genou (${R(2)}, ${R(12)}). Expliquer : douleur projetée ≠ lésion à l'endroit de la douleur, pas proportionnelle à la lésion (${L(22)}).</p>`, ["lomb-L3", "lomb-L40", "lomb-R2", "lomb-R12", "lomb-L22", "lomb-qe"]);
  X("Signes cliniques et causes d'une compression radiculaire lombaire ; à quel âge commence la dégénérescence ?",
`<p><b>Causes</b> : HD (foraminale, postéro-latérale), hypertrophie du ligament jaune, ostéophyte, kyste arthro-synovial, spondylolisthésis, méningiome, neurinome, tumeur osseuse (${R(33)}).</p><p><b>Signes</b> : douleur dans un dermatome, provoquée par la flexion/Valsalva (hernie) ou l'extension (sténose), ± paresthésies, ROT diminués, faiblesse du myotome (${R(2)}) ; tests positifs (Lasègue, Slump, toux).</p><p>Les fissures de l'annulus apparaissent <b>dès 20 ans</b> (${R(15)}).</p>`, ["lomb-R2", "lomb-R15", "lomb-R33"]);

  // ---------- Cas (oraux rapportés par des étudiants, Cas-kiné-ortho.pdf) ----------
  const DC = "a1503a950a";
  O.src["lomb-cas1"] = { t: "Cas-kiné-ortho (questions d'oral rapportées) p. 1", doc: DC, p: 1 };
  O.src["lomb-cas2"] = { t: "Cas-kiné-ortho (questions d'oral rapportées) p. 2", doc: DC, p: 2 };
  O.src["lomb-cas5"] = { t: "Cas-kiné-ortho (questions d'oral rapportées) p. 5", doc: DC, p: 5 };
  O.src["lomb-cas6"] = { t: "Cas-kiné-ortho (questions d'oral rapportées) p. 6", doc: DC, p: 6 };
  const QR = n => O.questions.filter(x => x.id === "lomb-q" + n)[0].r;
  add("cas",
  { id: "lomb-cas-a", zone: "lomb", titre: "Oral type 1 : colonne postérieure et chronicité", enonce: `<p>Tirage rapporté par une étudiante (Mme Desmet, partie lombalgie) : signes d'une atteinte de la colonne postérieure, puis facteurs de risque de passage à la chronicité.</p>`, questions: [{ q: "Signes cliniques d'une atteinte de la colonne postérieure ?", r: QR(5) }, { q: "Facteurs de risque de passage à la chronicité ?", r: QR(6) }], src: ["lomb-cas1", "lomb-L40", "lomb-L25"] },
  { id: "lomb-cas-b", zone: "lomb", titre: "Oral type 2 : canal lombaire étroit complet", enonce: `<p>Question rapportée plusieurs fois : CLE (définition, signes cliniques, examen médical, tableau des claudications), parfois suivie de la lithiase rénale.</p>`, questions: [{ q: "Le canal lombaire étroit : tout dire, avec le tableau claudication artérielle / neurogène.", r: QR(17) }, { q: "Parler de la lithiase rénale.", r: QR(28) }], src: ["lomb-cas1", "lomb-cas2", "lomb-L73", "lomb-L75"] },
  { id: "lomb-cas-c", zone: "lomb", titre: "Oral type 3 : examen neurologique lombaire", enonce: `<p>« Examen neurologique lombaire (réflexes, irritation dure-mère, force, sensibilité) », « tests de la dure-mère, comment tester réflexes et force », « racines L3 et L4, Lasègue et Slump ».</p>`, questions: [{ q: "Tests de la dure-mère ?", r: QR(24) }, { q: "Comment tester réflexes et force ?", r: QR(25) }, { q: "Décrire les racines lombaires.", r: QR(23) }], src: ["lomb-cas1", "lomb-cas2", "lomb-cas6", "lomb-R38", "lomb-R52"] },
  { id: "lomb-cas-d", zone: "lomb", titre: "Oral type 4 : disque", enonce: `<p>« Dégénérescence discale (biomécanique), lombalgie discale, hernies discales (types) ; signes d'une compression radiculaire dans la lombalgie discale, biomécanique de la dégénérescence, à quel âge elle commence ».</p>`, questions: [{ q: "Définir la dégénérescence discale avec la cascade.", r: QR(1) }, { q: "Signes cliniques de la lombalgie discale.", r: QR(2) }, { q: "Types de hernie discale.", r: QR(22) }, { q: "Compression radiculaire et âge de début de la dégénérescence.", r: QR(30) }], src: ["lomb-cas2", "lomb-cas6", "lomb-R19", "lomb-R29"] },
  { id: "lomb-cas-e", zone: "lomb", titre: "Oral type 5 : pathologies structurelles", enonce: `<p>« Décrire les symptômes de Baastrup, Forestier (+ épidémio) et canal lombaire étroit », « fracture-tassement », « red flags ».</p>`, questions: [{ q: "Baastrup ?", r: QR(12) }, { q: "Forestier ?", r: QR(13) }, { q: "Fracture-tassement ?", r: QR(15) }, { q: "Red flags de la lombalgie ?", r: QR(8) }], src: ["lomb-cas1", "lomb-cas5", "lomb-L49", "lomb-L52", "lomb-L57"] }
  );

  // ---------- Remarques ----------
  O.src["lomb-cas3"] = { t: "Cas-kiné-ortho (questions d'oral rapportées) p. 3", doc: DC, p: 3 };
  const M = (g, t, s, txt) => add("remarques", { g, t, s, txt });
  M("Erreurs repérées", "Réflexe achilléen = S1 (pas L1)", "lomb-R52", "Questions exam (« Comment on teste les réflexes et la force ») écrit « L3 L4 : réflexe rotulien et L1 : réflexe achilléen ». Le cours (diapo p. 52) dit : rotulien L2, L3, L4 ; achilléen S1 ; L5 pas de ROT. Retenir S1.");
  M("Erreurs repérées", "Forestier : 3 à 6 % APRÈS 40 ans", "lomb-L53", "Questions exam écrit « 3 à 6 % chez les < 40 ans ». La diapo p. 53 dit « 3 à 6 % de la population générale après 40 ans ». Retenir : après 40 ans ; 11 % après 70 ans ; 2x plus chez l'homme.");
  M("Contradictions entre supports", "Ordre des cancers primitifs métastasant à l'os", "lomb-L64", "Diapo p. 64 : sein, prostate, poumon, thyroïde, rein, système digestif. Questions exam : sein, prostate, poumon, rein, thyroïde. On suit la diapo.");
  M("Contradictions entre supports", "Lombalgie chronique : « AINS, AIS » vs « AINS, paracétamol »", "lomb-L28", "Questions exam cite « AINS, AIS » dans le traitement médicamenteux ; la diapo p. 28 dit « AINS, paracétamol ». On suit la diapo (les AIS ne sont pas cités dans le cours).");
  M("Contradictions entre supports", "Infiltrations en lombalgie chronique", "lomb-L29", "Diapo p. 29 : pas de preuve claire d'efficacité marquée. Questions exam / Synthèse : « agit surtout sur les radiculalgies ». Les deux peuvent se compléter, mais à l'examen, dire d'abord la version de la diapo.");
  M("Contradictions entre supports", "Lombalgie discale : assis > debout > marche (ou couché ?)", "lomb-R29", "Diapo p. 29 : « D+ assis > D+ debout > D+ marche ». Questions exam : « assis > debout > couché ». Le sens est le même (pire assis) ; la diapo cite la marche.");
  M("Contradictions entre supports", "Dermatomes de S1 et L3", "lomb-R61", "Diapo p. 61 (S1) : malléole externe, bord externe du pied, plante du pied. Questions exam et Synthèse ajoutent la face postérieure de la cuisse et de la jambe. Pour L3, la Synthèse dit « face interne du genou » alors que la diapo p. 58 dit « face antérieure de la cuisse et du genou ». Les dermatomes varient selon les sources (le cours rappelle les variations anatomiques) : retenir la diapo.");
  M("Erreurs repérées", "Tableau des racines (Questions exam) : ligne Réflexe décalée", "lomb-R59", "Dans le tableau 4 de Questions exam, la ligne Réflexe contient « Rotulien | (vide) | Achilléen » pour 4 colonnes : on pourrait lire L4 sans réflexe et L5 = achilléen. Correct (diapos p. 58-61) : L3 rotulien, L4 rotulien, L5 aucun, S1 achilléen.");
  M("Contradictions entre supports", "Paracétamol et myorelaxants en lombalgie aiguë", "lomb-L13", "Le KCE (diapo p. 13) dit : pas de paracétamol comme seule médication systématique, pas de myorelaxants. Une annotation p. 9 dit que des myorelaxants sont parfois prescrits, et la Synthèse dit qu'une lombalgie commune est normalement soulagée par le paracétamol. Retenir la recommandation KCE.");
  M("Contradictions entre supports", "Raideur matinale : 30 min ou 15 à 30 min ?", "lomb-L21", "Diapo p. 20 : raideur matinale > 30 min. Le tableau de la diapo p. 21 : raideur matinale de plus de 15 à 30 minutes. Retenir > 30 min (liste du cours et Questions exam).");
  M("Réponses d'étudiants incomplètes", "Slump : « si positif on est sûr, si négatif ce n'est pas une radiculalgie »", "lomb-R44", "Questions exam présente le Slump comme sensible ET assez spécifique, avec des conclusions absolues. La diapo p. 44 dit seulement « sensibilité +++ » et que le test est positif si les symptômes neurologiques sont reproduits (à distinguer d'une raideur des IJ). Éviter les formulations absolues à l'oral.");
  M("Réponses d'étudiants incomplètes", "Tests de la dure-mère : Brudzinski et Kernig retirés", "lomb-R45", "Questions exam ajoute « (+ Brudzinski et Kernig) ». Ces tests sont barrés « ON ENLÈVE » dans le cours (p. 45-46), comme le Bow-string et le Milgram (p. 47-50). Retenir Lasègue (+ Bragard, Néri), Slump, toux/Valsalva.");
  M("Réponses d'étudiants incomplètes", "Lasègue « hautement sensible mais peu spécifique » et Lasègue controlatéral", "lomb-R42", "Les réponses d'étudiants omettent que le Lasègue controlatéral positif signe une HD massive (diapo p. 42, « bonne spécificité et sensibilité »), et que le Lasègue est négatif dans une atteinte L3 et dans le canal lombaire étroit.");
  M("À vérifier avec ta prof", "Lumière du canal lombaire : 14 mm, 12 mm, 10 mm ?", "lomb-L79", "Questions exam : 14 mm normalement. Synthèse : normal > 14 mm, 10-12 mm on s'inquiète, < 10 mm compliqué. Annotation p. 79 : certains pays se basent sur une étroitesse de 12 mm. Ces seuils ne figurent pas dans le texte des diapos.");
  M("À vérifier avec ta prof", "Collagène du nucleus : type I ou II ?", "lomb-R6", "La diapo p. 6 écrit « gel riche en protéoglycanes + collagène I » avec une annotation « + collagène II » ; la diapo p. 19 parle d'une fibrose du collagène II vers I lors de la dégénérescence (le nucleus sain contient donc surtout du collagène II). Vérifier la formulation attendue.");
  M("À vérifier avec ta prof", "Points douloureux de la fibromyalgie", "lomb-L32", "La diapo p. 32 liste les points douloureux, mais la Synthèse rapporte que la prof a dit « avant on palpait les points pour diagnostiquer la fibro, pas retenir ». Le diagnostic actuel s'appuie sur les zones douloureuses (WPI, p. 33) et les symptômes clés (p. 34).");
  M("À vérifier avec ta prof", "Syndrome abdominal aigu : « PAS APPRENDRE »", "lomb-R66", "La diapo p. 66 porte l'annotation « PAS APPRENDRE », mais la Synthèse marque « Le test du rebond SAVOIR » et le sujet figure dans les questions possibles (origines non rachidiennes). À connaître au moins dans les grandes lignes.");
  M("Prudence", "Spondylolisthésis très peu détaillé", "lomb-L39", "Le cours cite seulement spondylolyse/spondylolisthésis (isthmes, colonne postérieure, p. 39) et la « découverture du disque → spondylolisthésis » comme cause de compression radiculaire (radiculalgies p. 33). La fiche se limite à ces éléments ; « ne pas mobiliser en hyperextension » vient seulement de la Synthèse.");
  M("Prudence", "Techniques pratiques demandées à l'oral absentes des supports", "lomb-cas3", "Les oraux rapportés (Cas-kiné-ortho p. 3-4) citent des techniques pratiques de Mme Desmet (flexion lombaire globale, inclinaison lombaire segmentaire, rotation globale ou segmentaire du rachis lombaire). Elles ne sont décrites dans aucun des supports fournis : à revoir avec les notes de pratique.");
  M("Prudence", "Annotations d'étudiants dans les diapos", "lomb-L82", "Les PDF du cours contiennent des annotations d'étudiants (y compris des réponses de Questions exam collées sur les diapos). Elles ont été utilisées comme complément, en suivant le texte imprimé des diapos en cas de doute. Exemple p. 82 : des annotations contradictoires (« diminue au repos » / « augmente au repos », « dérouillage + long » / « - long ») résument le caractère à la fois mécanique et inflammatoire de la spondylodiscite.");
  M("Contradictions entre supports", "Fracture-tassement : « diminue en extension = SB » ou « extension + SB » ?", "lomb-L58", "La diapo p. 58 écrit « Diminue en extension = SB », la Synthèse « Diminue en extension + SB ». Le sens retenu : la douleur diminue en extension.");

})();
