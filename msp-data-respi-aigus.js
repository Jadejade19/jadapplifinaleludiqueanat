"use strict";
// MSP Respi : pathologies respiratoires aiguës, réanimation et post-opératoire (pneumothorax, OAP/SDRA, pneumonie/COVID, embolie, post-op, réa/polytrauma).
// Sources : CR MSP 2026-27 (24/09, 01/10, 22/10, 12/11, 19/11), notes de cours MSP 2024-25, notes de cours de l'année antérieure, cours de base (scaillet, PATHO, RECAP, Duprez, crombin, lamotte), synthèses d'étudiants et rapports de stage.
(function () {
  const M = window.MSPDATA; if (!M) return;
  const LIB = "Bibliothèque MSP › ";
  const S = (k, t, f, kind) => (M.SRC[k] = { t, k: kind || "Cours respi", f: f ? LIB + f : undefined });
  const A = "03_RESPI › A_Comptes rendus MSP 2026-27 (cette annee) › ";
  const B = "03_RESPI › B_Comptes rendus MSP annees precedentes › Notes de cours MSP 2024-25 › ";
  const L = "03_RESPI › B_Comptes rendus MSP annees precedentes › Notes de cours MSP de Lise (annee anterieure) › ";
  const C = "03_RESPI › C_Cours de base et fiches de cours › ";
  const D = "03_RESPI › D_Syntheses et fiches d'etudiants › ";
  const E = "03_RESPI › E_Rapports de stage (exemples) › ";
  S("ra_cr2409", "MSP respi 24/09/2026 : pneumothorax, atélectasie, cas 58 ans (chute à vélo, 4 côtes fracturées, drain)", A + "2026-09-24 - Respi - Pneumothorax + notes.docx", "CR 2026-27");
  S("ra_cr0110", "MSP respi 01/10/2026 : suite du cas pneumothorax (traitement, bocal, médicaments), OAP, embolie pulmonaire", A + "2026-10-01 - Respi - Cours 2 pneumothorax.docx", "CR 2026-27");
  S("ra_cr2210", "MSP respi 22/10/2026 : OAP / ARDS sur poussée hypertensive (Mme D., 82 ans)", A + "2026-10-22 - Respi - Cas OAP - ARDS (82 ans).odt", "CR 2026-27");
  S("ra_cr1211", "MSP respi 12/11/2026 : auscultation, atélectasie, décubitus ventral", A + "2026-11-12 - Respi - Auscultation.pdf", "CR 2026-27");
  S("ra_vm1911", "MSP respi 19/11/2026 : ventilation mécanique (cours), P/F et SDRA (Berlin), pressions", A + "2026-11-19 - Respi - Ventilation mecanique (cours).pdf", "CR 2026-27");
  S("ra_vp1911", "MSP respi 19/11/2026 : ventilation positive et cas (radio, volet costal, signes de détresse)", A + "2026-11-19 - Respi - Ventilation positive + cas.docx", "CR 2026-27");
  S("ra_v2026", "Cours 2 ventilation 2026 (physiologie) : SDRA, critères, compliance", A + "2026 - Respi - Cours 2 ventilation (physiologie).pdf", "CR 2026-27");
  S("ra_cr260924", "MSP respi 26/09/2024 (groupe A) : VNI, OAP (cas 74 ans, épanchement)", B + "24.09.26_GroupeA_VNI .pdf", "CR 2024-25");
  S("ra_cr211124", "MSP respi 21/11/2024 (groupe C) : pratique simulée (valvulopathie post-op, décubitus ventral)", B + "24.11.21_Groupe C_Pratique Simulée respi.pdf", "CR 2024-25");
  S("ra_cr281124", "MSP respi 28/11/2024 (groupe B) : VNI et ventilation invasive, OAPH, gazos CPAP/BiPAP", B + "24.11.28_Groupe B_Ventilation non invasive et invasive.pdf", "CR 2024-25");
  S("ra_cr051224", "MSP respi 05/12/2024 (groupe B) : radio et cas cliniques (HTAP, pneumonie)", B + "24.12.05_Groupe B_ Radio et cas clinique.pdf", "CR 2024-25");
  S("ra_cr121224", "MSP respi 12/12/2024 (groupe A) : polytrauma 24 ans, choc septique 188 kg, interfaces O2", B + "24.12.12_GROUPE A_cas clinique.pdf", "CR 2024-25");
  S("ra_cr191224", "MSP respi 19/12/2024 (groupe B) : AVC en réanimation (65 ans)", B + "24.12.19-Groupe B_AVC en réanimation.pdf", "CR 2024-25");
  S("ra_cr130225", "MSP respi 13/02/2025 (groupe D) : pneumonie 43 ans, pancréatite intubée, OAPH", B + "25.02.13_groupe D - cas cliniques.pdf", "CR 2024-25");
  S("ra_cr200225", "MSP respi 20/02/2025 (groupe D) : cas cliniques MACROVIE (OAP, salle de réveil, fractures de côtes, suite pancréatite)", B + "25.02.20 - Groupe D - Cas cliniques MACROVIE.pdf", "CR 2024-25");
  S("ra_cr130325", "MSP respi 13/03/2025 (groupe B) : syndrome restrictif, rappels (Homans, Wells)", B + "25.03.13_Groupe B_Syndrome Restrictif _ Mucoviscidose _ Rappels.pdf", "CR 2024-25");
  S("ra_cr200325", "MSP respi 20/03/2025 (groupe C) : soins intensifs, fausse route (24 ans)", B + "25.03.20_Groupe C bronchiolite et soins intensifs.pdf", "CR 2024-25");
  S("ra_cr270325", "MSP respi 27/03/2025 (groupe C) : cas post-hystérectomie hypercapnique", B + "25.03.27_Groupe C_ Cas cliniques.pdf", "CR 2024-25");
  S("ra_cr030425", "MSP respi 03/04/2025 (groupe B) : pratique simulée, polytrauma 25 ans avec hémopneumothorax", B + "25.04.03_Groupe B_ Pratique simulée.pdf", "CR 2024-25");
  S("ra_cr170425", "MSP respi 17/04/2025 (groupe A) : cas réa et urgence + théorie", B + "25.04.17_Groupe A_Cas clinique réa et urgence + théorie.pdf", "CR 2024-25");
  S("ra_cr240425", "MSP respi 24/04/2025 (groupe A) : cas réa (décubitus ventral, extubation)", B + "25.04.24_Groupe A_Cas clinique réa.pdf", "CR 2024-25");
  S("ra_cr150525", "MSP respi 15/05/2025 (groupe D) : 86 ans en acidose respiratoire, trottinette (fractures de côtes)", B + "25.15.05_GROUPE D_Cas clinique .pdf", "CR 2024-25");
  S("ra_geria", "Notes MSP respi-géria 2024-25 (86 ans en USI)", "03_RESPI › B_Comptes rendus MSP annees precedentes › Mes notes 2024-25 › MSP RESPI-GERIA.docx", "Notes de cours");
  S("ra_msprespi", "Notes MSP respi 2024-25 (cas pneumonie 43 ans, cas divers)", "03_RESPI › B_Comptes rendus MSP annees precedentes › Mes notes 2024-25 › MSP RESPI.docx", "Notes de cours");
  S("ra_lise1502", "Notes de cours (année antérieure) 15/02 : bradycardie post-opératoire", L + "1502 bradycardie post op.docx", "Notes de cours");
  S("ra_lise3011", "Notes de cours (année antérieure) 30/11 : BPCO + chirurgie abdominale + intubé", L + "3011 BPCO + chirurgie abdo + intubé.docx", "Notes de cours");
  S("ra_lise2504", "Notes de cours (année antérieure) 25/04 : désaturation au bloc", L + "2504 désaturation au bloc.docx", "Notes de cours");
  S("ra_lise1804", "Notes de cours (année antérieure) 18/04 : détresse respiratoire", L + "1804 détresse respi.docx", "Notes de cours");
  S("ra_lise2103", "Notes de cours (année antérieure) 21/03 : dyspnée BPCO, pneumonie, choc anaphylactique, extubation", L + "2103 dyspnée BPCO.docx", "Notes de cours");
  S("ra_lisevi", "Notes de cours (année antérieure) 04/04 : la VI et la VNI (lobectomie, décubitus ventral)", L + "0404 la VI et la VNI.docx", "Notes de cours");
  S("ra_lisepc", "Notes de cours (année antérieure) : premiers cours", L + "PREMIERS COURS .docx", "Notes de cours");
  S("ra_repsi", "Prise de notes MSP respi (neuro-réa 58 ans trachéotomisé)", "03_RESPI › B_Comptes rendus MSP annees precedentes › Prises de notes diverses › Prise de note MSP repsi.docx", "Notes de cours");
  S("ra_scaillet", "Cours de base respi (scaillet) : drains, SDRA, sepsis, RCP, aspiration, mobilisation précoce", C + "scaillet jado.docx", "Cours respi");
  S("ra_lamotte", "Cours cardio (lamotte) : kiné après chirurgie cardiaque", C + "cardio lamotte.pdf", "Cours respi");
  S("ra_patho", "PATHO RESPI : pneumothorax, plèvre, infections, embolie", C + "PATHO RESPI.docx", "Cours respi");
  S("ra_recap", "RECAP CAS : cas cliniques résumés (OAP, décubitus ventral, valvulopathie, extubation)", C + "RECAP CAS.docx", "Cours respi");
  S("ra_bilans", "Examens, bilans, conception et mise au point du traitement", C + "Examens-Bilans - Conception mise au point TTT.docx", "Cours respi");
  S("ra_fiche", "FICHE RESPI", C + "FICHE RESPI.docx", "Cours respi");
  S("ra_duprez", "RESPI DUPREZ : radio, cicatrices, syndrome restrictif", C + "RESPI DUPREZ.docx", "Cours respi");
  S("ra_crombin", "Physio respi (crombin) : pressions pleurales, pneumothorax, rapport V/Q", C + "Physio respi crombin EVA.pdf", "Cours respi");
  S("ra_vnicas", "VNI : cas et gazos", C + "VNI_CAS_GAZO.docx", "Cours respi");
  S("ra_postop", "Spécificité post-op (synthèse)", D + "Spécificité post-op.pdf", "Synthèse d'étudiant");
  S("ra_bk2", "Résumé kiné respi BK2", D + "Résumé kiné respi BK2_MSP.pdf", "Synthèse d'étudiant");
  S("ra_bk3", "Résumé réa BK3", D + "Résumé réa_BK3_MSP.pdf", "Synthèse d'étudiant");
  S("ra_corona", "Coronavirus (synthèse MSP)", D + "Coronavirus_MSP.pdf", "Synthèse d'étudiant");
  S("ra_covidlong", "Covid long (fiche fullphysio)", D + "Covid long.pdf", "Source externe");
  S("ra_respi4", "RESPI4 : cas post-COVID trachéotomisé (bilans, MOVIES, MACROVIE)", D + "RESPI4.pdf", "Synthèse d'étudiant");
  S("ra_casrapport", "CAS RAPPORT (pneumonie 43 ans, salle de réveil)", E + "CAS RAPPORT .docx", "Rapport de stage");
  S("ra_alice", "Rapport de stage en réanimation (exemple)", E + "Stage Réa Alice.pdf", "Rapport de stage");
  S("ra_zammuto", "Rapport corrigé : pneumopathie compliquée d'ARDS (45 ans, lobectomie, trachéotomie)", E + "Rapport corrigé Fiona Zammuto pneumopathie.pdf", "Rapport de stage");
  S("ra_rapep", "Rapport : embolie pulmonaire massive (17 ans, ECMO)", E + "rapport embolie pulmonaire.docx", "Rapport de stage");
  S("ra_rapira", "Rapport : insuffisance respiratoire hypoxémiante (78 ans, oncologie)", E + "rapport insuffisance respi.pdf", "Rapport de stage");

  const T = (rows, head) => `<table class="mt">${head ? `<tr>${head.map(h => `<th>${h}</th>`).join("")}</tr>` : ""}${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</table>`;
  const W = t => `<p class="small warn">⚠️ ${t}</p>`;
  const H = t => `<p class="small">ℹ️ Complément hors cours : ${t}</p>`;
  const q = (id, part, txt, a, d, src, expl) => ({ id, part, q: txt, a, d, src, expl });
  const P = "(plusieurs réponses)";

  /* ===================== FICHE 1 : PNEUMOTHORAX, HÉMOPNEUMOTHORAX, FRACTURES DE CÔTES ===================== */
  const pnx = {
    id: "ra_pnx", cell: "respi", titre: "Pneumothorax, hémopneumothorax et fractures de côtes (drain thoracique)", court: "Pneumothorax / drain",
    statut: "Contenu tiré des CR 24/09/2026 et 01/10/2026 (cas 58 ans), du CR 19/11/2026, des notes 2024-25 (polytrauma 25 ans, trottinette, fractures de côtes) et des cours de base (scaillet, PATHO, crombin, Duprez). Les techniques de désencombrement détaillées sont dans la fiche dédiée au désencombrement, hors de ce pack.",
    resume: [
      "<b>Pneumothorax</b> = entrée d'air entre la plèvre viscérale et la plèvre pariétale : la pression pleurale, normalement négative (-5 à -8 cmH2O), tend vers la pression atmosphérique et le poumon se rétracte.",
      "Types : <b>ouvert</b> (plaie thoracique, effet soufflet), <b>fermé</b> (ex. rupture d'une bulle d'emphysème, sans communication permanente avec l'extérieur), <b>spontané</b> (primaire : jeune, grand, longiligne, fumeur), <b>secondaire</b> (BPCO, muco, cancer), <b>traumatique</b>, <b>iatrogène</b> (pose de voie centrale) et <b>sous tension / suffocant</b> = urgence vitale.",
      "Diagnostic par <b>radio du thorax</b> : zone noire sans trame, poumon rétracté, shift médiastinal du <b>côté opposé</b> (l'atélectasie, elle, attire le médiastin du même côté). À l'auscultation : presque rien du côté atteint.",
      "Le drain (ou l'aiguille) passe toujours <b>au-dessus du bord supérieur de la côte inférieure</b> pour éviter le paquet vasculo-nerveux.",
      "Bocal / Pleurevac : tant que ça <b>bulle</b>, il reste de l'air ; l'arrêt du bullage signifie que le poumon est recollé (confirmation par radio). Le témoin d'aspiration en haut indique que l'aspiration fonctionne. Si les plèvres ne se recollent pas : <b>talcage chirurgical</b>.",
      "Traitement kiné : <b>spirométrie incitative</b> (inspiration, expansion pulmonaire pour recoller les plèvres), <b>pas de bulling</b> (expiration, risque infectieux de l'eau stagnante), verticalisation, marche, gestion de la douleur, prévention des complications (pneumonie, encombrement, TVP).",
      "Objectifs du cas 58 ans : verticalisation, éducation à la douleur, remise à l'effort progressive, maintien des volumes, diminution de la dyspnée, prévention des complications.",
      "Avec un drain : vigilance sur la position du drain, la position et la pression des mains, la douleur ; éviter de coucher le patient sur le drain (drain en infra-latéral). Drain en aspiration : exercices au fauteuil, pas de marche.",
      "Fractures de côtes : douleur intense = hypoventilation, risque d'atélectasie et d'encombrement (surtout fumeur). Le kiné <b>communique la douleur aux médecins</b> (adaptation des antalgiques, péridurale thoracique possible) et propose relaxation, coussin contre la cicatrice ou le thorax pour tousser.",
      "<b>Volet costal</b> : segment de paroi désolidarisé qui part en mouvement paradoxal, signe de détresse, risque de perforation pulmonaire et de pneumothorax.",
      "Polytrauma intubé avec hémopneumothorax drainé : vérifier Pplat ≤ 30 cmH2O ; baisser la PEEP n'aggrave pas le pneumothorax puisqu'il est drainé.",
      "Piège : fracture de la rate ou d'un autre organe plein associée : attendre la stabilisation avant d'augmenter fortement la ventilation (risque d'hémorragie interne, chute brutale de TA).",
      "Choix du décubitus latéral avec un pneumothorax drainé à droite : DL gauche pour mieux <b>aérer</b> le poumon droit (supra-latéral), ou DL droit si le drain le permet pour mieux le <b>ventiler</b>."
    ],
    pro: [
      { id: "def", titre: "1. Définition, plèvres et pressions", src: ["ra_cr2409", "ra_crombin", "ra_patho"], html:
        `<p><b>Définition (CR 24/09/2026) :</b> le pneumothorax est une entrée d'air entre les plèvres. La plèvre <b>viscérale</b> recouvre le poumon et est plus interne que la plèvre <b>pariétale</b>, qui tapisse la face interne des côtes. Le liquide pleural entre les deux feuillets sert de lubrifiant pour réduire les frottements pendant les mouvements respiratoires et crée une tension superficielle qui maintient le poumon accolé à la paroi.</p>
        <p><b>Physiologie :</b> la pression intrapleurale doit être <b>négative</b>. C'est un élément moteur de la ventilation au même titre que le diaphragme.</p>
        ${T([["Poumon normal (moyenne)", "-5 à -8 cmH2O"], ["Apex", "-10 cmH2O"], ["Bases", "-2,5 cmH2O, avec de grandes courses d'expansion"], ["Pneumothorax", "La pression tend vers la pression atmosphérique (perte de la négativité)"]], ["Zone", "Pression pleurale (CR 24/09/2026)"])}
        <p><b>Dans le cours de physiologie (crombin)</b>, les pressions sont exprimées en mmHg absolus : à l'inspiration la pression intrapleurale vaut environ -4 mmHg, soit 756 mmHg pour une pression atmosphérique de 760 mmHg. Exercice de cours : si la pression à la surface du corps vaut 7 mmHg, la pression intrapleurale d'un pneumothorax vaut 760 + 7 = <b>767 mmHg</b>, donc elle n'est plus du tout négative.</p>
        <p><b>Mécanisme :</b> l'air qui entre dans la cavité pleurale annule la dépression ; le poumon n'est plus accolé à la paroi costale et se rétracte sur lui-même (« décollement de la plèvre avec repli du poumon », CR 01/10/2026).</p>
        <p><b>Les types de pneumothorax :</b></p>
        ${T([
          ["Ouvert", "Plaie de la paroi thoracique qui crée une communication directe entre la plèvre et l'extérieur (effet « soufflet »). Contexte traumatique."],
          ["Fermé", "L'air entre dans la plèvre (ex. rupture de bulle d'emphysème) sans communication permanente avec l'extérieur."],
          ["Spontané", "Après un épisode de toux (CR 24/09). Primaire : sujet jeune, grand, longiligne, sans pathologie associée ; plus fréquent chez les fumeurs, les muco et les « raveurs » (variations de pression atmosphérique) ; gros risque de récidive (PATHO)."],
          ["Secondaire", "Sur poumon malade : BPCO emphysémateux, mucoviscidose, cancer, endométriose (PATHO)."],
          ["Traumatique", "Fractures de côtes complexes, enfoncement thoracique, volet costal, plaie (voir chapitre 2)."],
          ["Iatrogène", "Le plus souvent lors de la pose d'une voie centrale sous-clavière ou jugulaire."],
          ["Sous tension (hypertensif, suffocant, « à soupape »)", "<b>Urgence vitale absolue</b> : l'air entre à chaque inspiration sans pouvoir ressortir (clapet), la pression monte, comprime et refoule le médiastin et le cœur (obstacle au retour veineux, le cœur ne sait plus se remplir ni se contracter normalement), écrase les capillaires : risque de mort."]
        ], ["Type", "Ce qu'il faut savoir"])}
        ${W("Les supports mélangent un peu les définitions : le CR 24/09 écrit d'abord « pneumothorax fermé : l'air rentre et ne peut pas ressortir » (c'est en réalité la définition du pneumothorax sous tension) puis donne la bonne définition du pneumothorax fermé. Le cours de physiologie dit que le pneumothorax ouvert est « le moins grave car à l'expiration l'air sort par la brèche » : c'est vrai par rapport au pneumothorax à soupape, mais un pneumothorax ouvert traumatique reste une urgence. Voir REMARQUES.")}
        <p><b>Autres pathologies pleurales (PATHO) :</b> pleurésie (inflammation avec liquide mobile dans la plèvre), chylothorax (liquide lymphatique lactescent, souvent néoplasique), pleurodynie (douleur pleurale respiro-dépendante), épanchement pleural (liquide ou air entre les feuillets). Les <b>transsudats</b> sont souvent bilatéraux (décompensation cardiaque, insuffisance rénale, cirrhose) ; les <b>exsudats</b> souvent unilatéraux (pleuropneumonie, pleurésie tuberculeuse, empyème, cancer bronchique, embolie pulmonaire, traumatisme avec hémothorax, lupus, polyarthrite rhumatoïde). Une fibrose pleurale secondaire à un pneumothorax ou une pleurésie épaissit la plèvre et donne une atélectasie ronde avec déficit restrictif.</p>` },

      { id: "trauma", titre: "2. Traumatisme thoracique : fractures de côtes, volet costal, hémothorax", src: ["ra_patho", "ra_vp1911", "ra_cr2409", "ra_cr030425", "ra_lise2504", "ra_lise3011"], html:
        `<p><b>Pneumothorax traumatique (PATHO) :</b> pas lors d'une fracture simple, plutôt lors d'une fracture complexe : enfoncement thoracique engrené (deux foyers de fracture mais côtes restant solidarisées) ou volet costal (côtes désolidarisées : à l'inspiration, le thorax ne se gonfle pas).</p>
        <p><b>Volet costal :</b> le CR 19/11/2026 le classe parmi les <b>3 signes de détresse respiratoire</b> (avec la contraction des scalènes = signe de tirage, et la désynchronisation thoraco-abdominale = respiration paradoxale). Le CR le décrit comme une côte fracturée en deux morceaux dont le morceau « se balade » : risque de perforation du poumon et de pneumothorax. Le CR 24/09 note qu'un pneumothorax « peut parfois présenter un volet costal ».</p>
        ${H("on parle classiquement de volet costal quand plusieurs côtes consécutives (au moins 2 ou 3) sont fracturées chacune à deux endroits : le segment de paroi libre est aspiré à l'inspiration et repoussé à l'expiration (respiration paradoxale).")}
        <p><b>Hémothorax et hémopneumothorax :</b> présence de sang (± air) dans la cavité pleurale, typiquement après un traumatisme (exsudat traumatique). À la radio, un hémothorax est <b>blanc</b> (liquide) alors qu'un pneumothorax est <b>noir</b> (air sans trame) ; une radio d'hémothorax droit vue en cours ressemblait à un pneumothorax, c'est la <b>déviation</b> (du médiastin, de la trachée) qui permet de trancher (notes 25/04). Le drainage pleural concerne autant l'air (pneumothorax) que les liquides (épanchement, hémothorax).</p>
        <p><b>Cas types du cours :</b></p>
        <ul>
          <li>58 ans, chute avant à vélo, <b>4 côtes fracturées (K6 à K10)</b>, drain thoracique, bronchiteux chronique (CR 24/09 et 01/10/2026).</li>
          <li>25 ans, polytrauma : fracture fémorale et fractures costales gauches avec <b>hémopneumothorax</b>, intubé et ventilé (CR 03/04/2025).</li>
          <li>Chute en trottinette électrique sous alcool : fractures multiples de côtes à droite, fumeur, fracture de la rate, pneumothorax drainé (CR 15/05/2025).</li>
          <li>Fractures de côtes chez un fumeur en réanimation avec douleurs intenses (CR 20/02/2025).</li>
          <li>Massage cardiaque : pneumothorax gauche et fractures de côtes gauches K4 à K7 avec atélectasie, drainés, après une réanimation per-opératoire (cas bradycardie post-op, fiche post-op).</li>
        </ul>
        <p><b>Pneumothorax iatrogène :</b> la voie centrale (sous-clavière, jugulaire) peut provoquer un pneumothorax : c'est une question MSP du <b>constat d'attitude</b> (CR 19/11/2026). Cas de cours : pneumothorax gauche à la pose d'une voie centrale, on positionne le patient en décubitus latéral pour une meilleure aération (notes 30/11).</p>
        <p><b>Pourquoi les fractures de côtes posent problème en respi :</b> la douleur fait hypoventiler le patient, il ne tousse plus efficacement ; avec une perfusion de morphine, la commande ventilatoire est en plus déprimée. Résultat : atélectasie, encombrement (surtout chez le fumeur ou le bronchiteux chronique) puis pneumonie, avec risque d'intubation (CR 01/10/2026).</p>` },

      { id: "signes", titre: "3. Signes cliniques, radio et auscultation", src: ["ra_patho", "ra_vp1911", "ra_duprez", "ra_lisepc", "ra_cr2409", "ra_cr1211"], html:
        `<p><b>Symptomatologie (PATHO) :</b></p>
        <ul><li>Douleur thoracique <b>unilatérale</b>, forte et précise, <b>respiro-dépendante</b>.</li><li>Dyspnée associée à une <b>toux sèche</b> (attention : le patient du cas 58 ans n'avait pas de dyspnée).</li><li>Thorax qui « sonne creux » à la percussion (rempli d'air).</li><li><b>Emphysème sous-cutané</b> : crépitation « neigeuse » sous les doigts.</li><li>Dans la forme sous tension : détresse respiratoire, signes de choc (obstacle au retour veineux).</li></ul>
        <p><b>Diagnostic :</b> radio du thorax (CR 24/09/2026). Lecture ABCDE.</p>
        ${T([["Pneumothorax", "Zone noire sans trame vasculaire, poumon rétracté (bord visible), coupole parfois abaissée", "Shift médiastinal et trachée du <b>côté opposé</b> (côté sain)"], ["Atélectasie", "Zone blanche, perte de volume, coupole homolatérale surélevée, côtes « tassées »", "Shift médiastinal et trachée <b>du même côté</b> (attirés par la dépression)"], ["Épanchement / hémothorax", "Zone blanche déclive, sinus costo-diaphragmatique comblé, ligne courbe", "Si abondant, refoule vers le côté opposé"]], ["Image", "Aspect", "Déviation"])}
        <p><b>Duprez :</b> 3 signes d'atélectasie à la radio : coupole surélevée, trachée déviée du côté de l'atélectasie, côtes tassées. Dans le pneumothorax, la trachée part vers le côté sain.</p>
        <p><b>Noir = air ; blanc = atélectasie ou épanchement pleural</b> (notes premiers cours). On regarde les sinus costo-diaphragmatiques pour rechercher un épanchement et si la pointe (le sinus) est bien dessinée. À l'échographie, le signe de la <b>sinusoïde</b> est typique d'un épanchement pleural ; un épanchement laissé couché donne des détresses respiratoires.</p>
        <p><b>Atélectasie ou épanchement ?</b> À la radio, on peut confondre une atélectasie avec un épanchement pleural (ex. chez l'insuffisant cardiaque) : regarder le sinus costo-diaphragmatique (CR 24/09/2026).</p>
        <p><b>Auscultation :</b> du côté du pneumothorax, la pression qui règne est la pression atmosphérique : <b>on n'entend presque rien</b> (diminution ou abolition du murmure vésiculaire). Un patient qui « hypoventile » d'un côté peut avoir une atélectasie, un pneumothorax ou une obstruction (notes premiers cours). Règles : stéthoscope sur la peau, jamais sur un vêtement ; symétrique, comparer G et D ; en antérieur ne pas descendre sous l'appendice xiphoïde ; en postérieur on peut aller plus bas.</p>
        <p><b>Bilan de la toux :</b> efficace ou non, sèche ou grasse, crachats (aspect, quantité ; plus de 30 mL par 24 h = encombrement).</p>` },

      { id: "drain", titre: "4. Drain thoracique, bocal (Pleurevac), talcage", src: ["ra_scaillet", "ra_bilans", "ra_cr0110", "ra_cr2409", "ra_cr150525", "ra_alice"], html:
        `<p><b>Rôle :</b> les drains pleuraux (thoraciques) évacuent l'air ou les liquides de l'espace pleural (pneumothorax, épanchement pleural, hémothorax). On aspire pour <b>recréer le vide pleural</b> et permettre au parenchyme de se resolidariser avec les plèvres.</p>
        <p><b>Pose :</b> le drain, comme une aiguille d'exploration, passe toujours <b>au-dessus du bord supérieur de la côte inférieure</b> pour éviter le paquet vasculo-nerveux, qui chemine sous le bord inférieur de chaque côte.</p>
        <p><b>Le système d'aspiration (Pleurevac) :</b> plusieurs récipients récoltent l'air ou le liquide (sang, sérosités) ; une source d'aspiration crée la dépression ; une colonne d'eau montre le passage d'air.</p>
        <ul>
          <li><b>Bullage :</b> l'air du pneumothorax passe dans la colonne d'eau et fait des bulles. Des bulles = il reste de l'air dans le pneumothorax (CR 01/10/2026). Plus il y a de colonnes de bulles, plus il y a d'air. Quand le bullage s'arrête, le poumon est accolé à la paroi ; on peut alors retirer le drain.</li>
          <li><b>Trop de bulles :</b> se demander si la machine fonctionne bien ou s'il y a une fuite.</li>
          <li><b>Témoin d'aspiration :</b> placé au niveau de la source d'aspiration ; s'il remonte en position haute, la succion fonctionne. La machine est gérée par l'infirmière : au moindre doute, on la prévient (on se couvre en cas de dysfonctionnement).</li>
          <li><b>Indicateur de drainage :</b> comparer le volume récolté sur une même durée (heures, jours).</li>
          <li><b>Confirmation :</b> l'amélioration se confirme par une <b>radio du thorax</b>.</li>
        </ul>
        <p><b>Conséquence pour le kiné :</b> si le drain est en aspiration, le patient est relié au système : on ne le fait pas marcher, on se limite aux exercices au fauteuil (scaillet).</p>
        <p><b>Échec du recollement :</b> si on n'arrive pas à recoller les plèvres, on réalise un <b>talcage chirurgical</b> (CR 01/10/2026).</p>
        <p><b>Drains après chirurgie thoracique (scaillet) :</b> deux drains et une plaie chirurgicale font penser à une <b>lobectomie</b> : en ouvrant le thorax, le chirurgien crée un pneumothorax qu'il faut vider ; on draine le sang et l'air de l'espace libéré. Une <b>pneumonectomie</b> n'a pas de drain : une grosse cicatrice latérale sans drain signifie qu'on a retiré le poumon entier.</p>
        ${W("Pour la lobectomie, le support donne deux versions opposées (« drain du bas pour les liquides, drain du haut pour les gaz » puis « drain liquide au-dessus, drain aérien plus bas »). Physiquement, l'air monte et le liquide descend : drain apical pour l'air, drain basal pour le liquide (complément hors cours). Voir REMARQUES.")}
        <p><b>Kiné respiratoire avec un drain (CR 15/05/2025) :</b> rester vigilant à la position du drain, à la position et à la pression des mains, à la douleur du patient, et <b>éviter le drain en infra-latéral</b> (ne pas coucher le patient sur son drain). Avec une atélectasie ou un drain pleural, pas d'exercice expiratoire contre résistance type bouteille (rapport de stage en réanimation).</p>
        <p><b>Douleur :</b> une <b>péridurale thoracique</b> est possible si la douleur empêche de ventiler et de tousser chez un patient encombré (CR 01/10/2026).</p>` },

      { id: "anam", titre: "5. Anamnèse et bilans (cas 58 ans du CR 24/09/2026)", src: ["ra_cr2409", "ra_cr0110"], html:
        `<p><b>Anamnèse (questions posées en cours) :</b> âge (58 ans), BMI, circonstances (chute avant à vélo), lésions (fracture de 4 côtes K6 à K10, douleur postérieure), drain thoracique, antécédents (bronchiteux chronique, tumeur), examens complémentaires, famille, habitation (maison avec étage ?), antécédents de kiné, objectif du patient. Histoire : hospitalisation directe après la chute, décollement de la plèvre avec repli du poumon, pas de dyspnée.</p>
        <p><b>Constat d'attitude :</b> drain thoracique ; <b>perfusion de morphine</b> (renseigne sur la douleur ; le patient risque d'hypoventiler à cause du médicament : rôle du kiné dans la <b>communication</b> avec l'équipe) ; aide technique ; aide ventilatoire (O2 ?) ; position dans le lit.</p>
        <p><b>Paramètres vitaux :</b> FC, TA, T°, FR, SpO2.</p>
        <ul><li><b>SpO2 ou SaO2 ?</b> La SaO2 (gazométrie) prend en compte toutes les formes d'hémoglobine ; la SpO2 (saturomètre) en est le reflet, moins précis (2 à 3 % d'écart en plus ou en moins, CR 19/11/2026).</li>
        <li><b>TA moyenne :</b> renseigne sur l'état de perfusion des organes.</li>
        <li>Question de cours associée : ce qui peut provoquer un <b>choc anaphylactique</b> : piqûre d'abeille, allergie à la pénicilline (œdème laryngé).</li></ul>
        <p><b>Bilan respiratoire :</b> FR, SpO2, FiO2, toux, crachats, radio, signes de tirage, auscultation (ne pas descendre sous l'appendice xiphoïde en antérieur).</p>
        <p><b>Bilan de la douleur :</b> intensité sur 10, localisation, ce qui soulage, ce qui aggrave.</p>
        <p><b>Bilan cutané trophique :</b> marbrures, cyanose, état de la cicatrice, plaie.</p>
        <p><b>Bilan moteur :</b> quadriceps, triceps sural, triceps brachial (transferts). Bilans articulaire et sensitif seulement s'ils sont justifiés, puis bilan fonctionnel (transferts, marche).</p>
        ${T([["1", "Constat d'attitude : drain, perfusions, O2, position, aides"], ["2", "Paramètres vitaux : FC, TA (TAM), T°, FR, SpO2 (avec la FiO2)"], ["3", "Bilan respiratoire : pattern, tirage, auscultation, toux, crachats, radio"], ["4", "Douleur : EN, localisation, facteurs"], ["5", "Cutané trophique : cicatrice, plaie, marbrures, cyanose, emphysème sous-cutané"], ["6", "Moteur : quadriceps, triceps sural, triceps brachial"], ["7", "Fonctionnel : transferts, verticalisation, marche (selon drain et accord médical)"]], ["Ordre", "Bilan"])}` },

      { id: "obj", titre: "6. Problèmes et objectifs", src: ["ra_cr0110", "ra_cr200225", "ra_cr2409"], html:
        `<p><b>Problèmes typiques :</b> douleur (fractures, drain) qui limite la ventilation et la toux ; hypoventilation (douleur, morphine) ; risque d'encombrement (fumeur, bronchiteux chronique) ; poumon rétracté à réexpandre ; alitement (amyotrophie, TVP, escarres) ; déconditionnement.</p>
        <p><b>Objectifs du cas 58 ans (CR 01/10/2026) :</b></p>
        <ol><li>Verticalisation.</li><li>Éducation à la douleur.</li><li>Remise à l'effort progressive.</li><li>Maintenir les volumes.</li><li>Diminuer la sensation de dyspnée.</li><li>Prévenir les complications : la complication redoutée du pneumothorax est la <b>pneumonie</b>, avec risque d'intubation.</li></ol>
        <p><b>Objectifs du cas fractures de côtes en réanimation (CR 20/02/2025) :</b></p>
        ${T([["Diminuer la douleur", "Communication aux médecins (adaptation de la médication), relaxation"], ["Diminuer l'encombrement", "Aspiration, changements de position (un patient alité et intubé ramène plus de sécrétions pendant la toilette)"], ["Récupérer de la masse musculaire / lutter contre l'amyotrophie", "Mobilisations actives"], ["Verticaliser", "Bord du lit, fauteuil, debout"], ["Sevrage respiratoire", "En synergie avec l'équipe médicale"], ["Entretenir les amplitudes", "Mobilisations actives et passives"], ["Prévenir les complications de l'alitement", "Changements de position, matelas anti-escarres"]], ["Objectif", "Moyens"])}
        <p><b>Court terme :</b> douleur contrôlée, volumes maintenus, pas d'encombrement, verticalisation. <b>Moyen terme :</b> marche, remise à l'effort, retrait du drain (poumon recollé). <b>Long terme :</b> retour à domicile (étage ?), reprise des activités, arrêt du tabac si fumeur.</p>` },

      { id: "ttt", titre: "7. Traitement kiné", src: ["ra_cr0110", "ra_cr2409", "ra_crombin", "ra_lisepc", "ra_lise3011", "ra_cr150525", "ra_casrapport", "ra_bilans"], html:
        `<p><b>Principe :</b> on veut que la plèvre viscérale se recolle à la plèvre pariétale, donc regonfler le poumon : on travaille <b>en inspiration</b> pour faire de l'expansion pulmonaire.</p>
        ${T([["Spirométrie incitative", "Oui", "Travail inspiratoire : entretient les volumes, évite l'hypoventilation qui fait s'encombrer (surtout fumeur), aide à réexpandre le poumon."], ["« Bulling » (souffler dans une bouteille d'eau)", "Non", "Travail expiratoire, et risque infectieux dû à l'eau stagnante."], ["Marche", "Oui (si le drain n'est pas en aspiration)", "Verticalisation et remise à l'effort ; toute hyperventilation est bénéfique."], ["Exercices au fauteuil", "Oui si drain en aspiration", "Le patient est relié à la source d'aspiration."], ["Exercice expiratoire contre résistance", "Non avec drain ou atélectasie", "Rapport de stage en réanimation."]], ["Technique", "Indiquée ?", "Pourquoi"])}
        <p><b>Positionnement :</b> pneumothorax drainé à droite (notes premiers cours, cas 3) : <b>décubitus latéral gauche</b> pour avoir un poumon droit plus <b>aéré</b> (en supra-latéral, il se laisse mieux distendre), ou <b>décubitus latéral droit si le drain le permet</b> pour un poumon droit plus <b>ventilé</b> (en infra-latéral, il est mieux ventilé et perfusé en ventilation spontanée). Dans tous les cas, éviter d'écraser le drain.</p>
        <p><b>Douleur et toux :</b> donner un coussin ou un essuie à serrer contre le thorax ou la cicatrice pour tousser ; communiquer la douleur aux médecins ; péridurale thoracique possible. Relaxation.</p>
        <p><b>Désencombrement :</b> s'il y a des sécrétions, désencombrer en adaptant les mains au drain et à la douleur (les techniques détaillées sont dans la fiche désencombrement). Après un mucolytique (Lysomucil), le kiné passe ensuite pour désencombrer, sinon on risque de « noyer » un patient qui tousse mal.</p>
        <p><b>Atélectasie associée (CR 24/09/2026) :</b> 1) CPAP ; 2) verticalisation ; 3) faire bouger le patient (toute hyperventilation est bénéfique). La VNI à 2 niveaux de pression a pour grande indication le patient <b>hypercapnique</b> (elle sert à ventiler ; si on augmente l'aide inspiratoire, le Vt augmente). Indications de la CPAP : atélectasie, OAP. Le CoughAssist est cité pour lever une atélectasie.</p>
        <p><b>Oxygène :</b> le cours de physiologie demande l'intérêt d'une FiO2 élevée chez un patient drainé.</p>
        ${H("l'oxygène à FiO2 élevée diminue l'azote dans le sang (dénitrogénation), ce qui augmente le gradient et accélère la résorption de l'air pleural (surtout de l'azote) vers le sang. L'explication du support (« l'azote rentre dans le poumon pour le regonfler ») est inexacte : voir REMARQUES.")}
        <p><b>Médicaments vus dans le cas (CR 01/10/2026) :</b></p>
        ${T([["Lasix", "Diurétique (patiente infiltrée d'eau)"], ["Lysomucil (lisomucyle)", "Mucolytique, fluidifiant bronchique : attention aux patients qui toussent mal ; le kiné passe après la prise pour désencombrer"], ["Bronchodilatateur", "Ouvre les bronches"], ["Pulmicort", "Corticoïde inhalé (BPCO GOLD 3 et 4)"], ["Augmentin", "Antibiotique à large spectre"], ["Morphine", "Antalgique : déprime la ventilation (hypoventilation)"]], ["Médicament", "Rôle / impact kiné"])}
        <p><b>Polytrauma avec fracture d'organe plein (trottinette, CR 15/05/2025) :</b> en cas de pneumothorax, on cherche de plus hauts volumes (exercices inspiratoires, spirométrie OK). Mais si on fait trop ventiler le patient, la course du diaphragme peut aggraver la fracture de la rate : hémorragie interne, chute soudaine de la tension. On attend donc la <b>stabilisation</b>.</p>` },

      { id: "rea", titre: "8. Patient ventilé avec hémopneumothorax drainé (simulation 03/04/2025)", src: ["ra_cr030425", "ra_vm1911"], html:
        `<p><b>Situation :</b> 25 ans, polytrauma, fracture fémorale, fractures costales gauches, hémopneumothorax, intubé ventilé, sans antécédent.</p>
        <p><b>Ordre d'action (cas 1) :</b></p>
        <ol><li>Paramètres vitaux, surtout la SpO2, et adapter.</li><li>Paramètres respiratoires : <b>retenir les réglages</b> (si on augmente la FiO2, on doit pouvoir la remettre au même pourcentage ensuite).</li><li><b>Auscultation</b> (le plus important) : symétrique, comparer G et D, jamais sur un vêtement, pas sous l'appendice xiphoïde en antérieur ; vérifier que ça ventile et rechercher des bruits anormaux.</li><li><b>Aspiration</b> si encombrement et SpO2 qui ne remonte pas malgré une FiO2 à 100 %.</li></ol>
        <p><b>Aspiration endotrachéale :</b> gants, idéalement stériles ; pré-oxygéner à 100 % pendant 1 à 2 minutes (on retire l'O2 pendant l'aspiration) ; choisir la bonne taille de sonde (code couleur blanche, noire, verte, orange ; surtout important par le nez) ; aspirer <b>uniquement en remontant</b> (éviter les lésions et éviter de tirer sur la sonde naso-gastrique, qui pourrait passer dans la trachée).</p>
        <p><b>Cas 2 :</b> FiO2 80 %, PEEP 13 cmH2O, SpO2 100 %, Vt 580 mL, FR 22, taille environ 170 cm, <b>Pplat 35 cmH2O</b>. Risque de volotraumatisme lié à une PEEP trop haute et un Vt trop haut. On baisse la PEEP à 9 et le Vt à 490 mL (calculé par Lorentz) : Pplat 29 cmH2O.</p>
        ${T([["Poids idéal (Lorentz, homme)", "T - 100 - (T - 150)/4 = 170 - 100 - 5 = 65 kg"], ["Vt protecteur 6 à 8 mL/kg", "390 à 520 mL ; 490 mL ≈ 7,5 mL/kg"], ["Vt initial 580 mL", "≈ 8,9 mL/kg : trop haut"], ["Pplat cible", "≤ 30 cmH2O (CR 19/11/2026)"], ["Driving pressure", "Avant 35 - 13 = 22 ; après 29 - 9 = 20 cmH2O : encore au-dessus du maximum de 15 du CR 19/11/2026"]], ["Calcul", "Résultat"])}
        <p><b>Question :</b> diminuer la PEEP a-t-il un impact sur le pneumothorax ? <b>Non, car le patient est drainé.</b></p>
        <p><b>Arrêt cardiaque :</b> une personne dirige (même sans masser, elle coordonne) ; massage les deux mains sur le sternum (« apex du sternum » dans le CR), relais toutes les 2 minutes, rythme régulier (« Stayin' Alive »), enfoncement 5 à 6 cm ; la TA permet de juger si on appuie assez fort. FiO2 à 100 % dès le début de l'arrêt. Reprise d'un rythme à 79 bpm avec SpO2 40 % : remonter la FiO2 et aspirer.</p>
        <p><b>Faut-il choquer ?</b> Le CR répond qu'on ne choque que si le patient a encore une activité électrique.</p>
        ${H("on défibrille un rythme choquable (fibrillation ventriculaire, tachycardie ventriculaire sans pouls) ; une asystolie n'est pas choquable. Voir REMARQUES.")}` },

      { id: "pieges", titre: "9. Pièges du jury, red flags et critères d'arrêt", src: ["ra_cr2409", "ra_cr0110", "ra_cr150525", "ra_patho", "ra_cr030425", "ra_vp1911", "ra_scaillet"], html:
        `<ul>
          <li><b>Pneumothorax sous tension :</b> détresse, hypotension, tachycardie, trachée déviée côté sain : urgence vitale, appel médical immédiat (exsufflation / drainage).</li>
          <li><b>Bulling chez un pneumothorax :</b> faux. On travaille en inspiration (spirométrie incitative).</li>
          <li><b>Coucher sur le drain :</b> à éviter ; vérifier le drain (position, coudure, bullage, témoin) avant et après chaque mobilisation et prévenir l'infirmière au moindre doute.</li>
          <li><b>Faire marcher un patient dont le drain est en aspiration :</b> non, exercices au fauteuil.</li>
          <li><b>Morphine :</b> penser à l'hypoventilation ; communiquer avec l'équipe.</li>
          <li><b>Fracture d'organe plein (rate, foie) :</b> attendre la stabilisation hémodynamique avant d'augmenter la ventilation ; chute brutale de TA = hémorragie interne.</li>
          <li><b>Auscultation sous l'appendice xiphoïde ou sur un vêtement :</b> erreur.</li>
          <li><b>Pplat &gt; 30 cmH2O chez un patient ventilé :</b> volotraumatisme ; corriger Vt et PEEP.</li>
          <li><b>Volet costal, tirage des scalènes, respiration paradoxale :</b> 3 signes de détresse (CR 19/11/2026).</li>
          <li><b>Emphysème sous-cutané qui augmente, douleur thoracique brutale, désaturation :</b> récidive ou aggravation du pneumothorax, arrêter et prévenir.</li>
          <li><b>Signes de TVP :</b> perte du ballant du mollet, douleur, rougeur, chaleur, signe de Homans (patient alité, polytraumatisé).</li>
          <li><b>Interpréter un arrêt du bullage :</b> poumon recollé, ou drain bouché / coudé : on vérifie et on confirme par la radio.</li>
        </ul>
        <p><b>Hors de ce pack :</b> la BPCO, l'asthme et la mucoviscidose (pneumothorax secondaires), les techniques de désencombrement détaillées et les réglages généraux du ventilateur sont traités dans leurs fiches propres.</p>` }
    ],
    qcm: [
      q("pd1", "def", "Le pneumothorax se définit comme :", ["Une entrée d'air entre la plèvre viscérale et la plèvre pariétale"], ["Une entrée de liquide dans les alvéoles", "Une obstruction bronchique avec perte de volume", "Une inflammation de la plèvre avec liquide mobile"], "ra_cr2409"),
      q("pd2", "def", "Quelle plèvre tapisse la face interne des côtes ?", ["La plèvre pariétale"], ["La plèvre viscérale", "Le péricarde", "Le fascia endothoracique seul"], "ra_cr2409"),
      q("pd3", "def", "Rôle du liquide pleural " + P + " :", ["Lubrifier pour réduire les frottements lors des mouvements respiratoires", "Créer une tension superficielle qui maintient le poumon accolé à la paroi"], ["Assurer les échanges gazeux", "Produire le surfactant"], "ra_crombin"),
      q("pd4", "def", "Pression pleurale moyenne d'un poumon normal selon le CR 24/09/2026 :", ["-5 à -8 cmH2O"], ["+5 à +8 cmH2O", "0 cmH2O", "-20 à -30 cmH2O"], "ra_cr2409"),
      q("pd5", "def", "Où la pression pleurale est-elle la plus négative ?", ["À l'apex (-10 cmH2O)"], ["Aux bases (-2,5 cmH2O)", "Au hile", "Elle est identique partout"], "ra_cr2409", "Aux bases elle vaut -2,5 cmH2O, avec de grandes courses d'expansion."),
      q("pd6", "def", "Que devient la pression pleurale lors d'un pneumothorax ?", ["Elle tend vers la pression atmosphérique"], ["Elle devient plus négative", "Elle reste inchangée", "Elle chute à -30 cmH2O"], "ra_cr2409"),
      q("pd7", "def", "Exercice de physiologie : la pression à la surface du corps vaut 7 mmHg. Pression intrapleurale du pneumothorax ?", ["767 mmHg"], ["753 mmHg", "756 mmHg", "760 mmHg"], "ra_crombin", "Pression barométrique 760 + 7 = 767 mmHg : la pression n'est plus négative (756 mmHg correspond à -4 mmHg, la valeur normale à l'inspiration)."),
      q("pd8", "def", "Pneumothorax ouvert :", ["Plaie de la paroi thoracique qui crée une communication directe avec l'extérieur (effet soufflet)"], ["Rupture d'une bulle sans communication avec l'extérieur", "Air qui entre sans pouvoir ressortir et refoule le médiastin", "Air dans le médiastin"], "ra_cr2409"),
      q("pd9", "def", "Pneumothorax fermé (définition correcte du CR 24/09/2026) :", ["L'air entre dans la plèvre (ex. rupture de bulle d'emphysème) sans communication permanente avec l'extérieur"], ["Plaie de paroi qui communique avec l'extérieur", "Liquide lymphatique dans la plèvre", "Sang dans la plèvre"], "ra_cr2409"),
      q("pd10", "def", "Pourquoi le pneumothorax sous tension (suffocant) est-il une urgence vitale " + P + " ?", ["L'air entre sans pouvoir ressortir et la pression monte", "Il comprime et refoule le médiastin et le cœur", "Il fait obstacle au retour veineux"], ["Il provoque une hypercapnie isolée sans retentissement", "Il est toujours bilatéral"], "ra_cr2409"),
      q("pd11", "def", "Pneumothorax spontané primaire : profil typique " + P + " :", ["Sujet jeune, grand, longiligne", "Plus fréquent chez les fumeurs", "Gros risque de récidive"], ["Patient âgé obèse", "Toujours lié à un traumatisme"], "ra_patho"),
      q("pd12", "def", "Pneumothorax secondaire : sur quels terrains " + P + " ?", ["BPCO emphysémateux", "Mucoviscidose", "Cancer", "Endométriose"], ["Sujet sain longiligne"], "ra_patho"),
      q("pd13", "def", "Le CR 24/09/2026 décrit le pneumothorax spontané comme survenant :", ["Après un épisode de toux"], ["Après une chute à vélo", "Après la pose d'une voie centrale", "Après une plaie thoracique"], "ra_cr2409"),
      q("pd14", "def", "Selon le cours de physiologie, quel pneumothorax est le plus dangereux ?", ["Le pneumothorax à soupape"], ["Le pneumothorax ouvert", "Le petit pneumothorax apical", "Le pneumothorax résorbé"], "ra_crombin", "À soupape : un clapet empêche l'air de ressortir, ça gonfle de plus en plus : compression du médiastin, danger de mort."),
      q("pd15", "def", "Transsudat pleural : caractéristiques et causes " + P + " :", ["Souvent bilatéral", "Décompensation cardiaque, insuffisance rénale, cirrhose"], ["Toujours unilatéral et infectieux", "Typique de l'empyème bactérien"], "ra_patho"),
      q("pd16", "def", "Chylothorax :", ["Liquide lymphatique lactescent dans la plèvre (souvent néoplasique)"], ["Sang dans la plèvre", "Air dans la plèvre", "Pus dans la plèvre"], "ra_patho"),
      q("pd17", "def", "Pleurodynie :", ["Douleur pleurale respiro-dépendante"], ["Liquide pleural infecté", "Air dans le médiastin", "Fibrose du parenchyme"], "ra_patho"),
      q("pd18", "def", "Exsudat pleural : quelles causes figurent dans le cours " + P + " ?", ["Pleuropneumonie", "Embolie pulmonaire", "Traumatisme (hémothorax)", "Cancer bronchique"], ["Cirrhose isolée"], "ra_patho"),

      q("pt1", "trauma", "Selon PATHO, un pneumothorax traumatique survient plutôt :", ["Lors d'une fracture complexe (enfoncement engrené, volet costal)"], ["Lors de toute fracture simple d'une côte", "Uniquement après une chirurgie", "Uniquement chez l'enfant"], "ra_patho"),
      q("pt2", "trauma", "Les 3 signes de détresse respiratoire cités au CR 19/11/2026 " + P + " :", ["Contraction des scalènes (tirage)", "Désynchronisation thoraco-abdominale (respiration paradoxale)", "Volet costal"], ["Bradypnée à 10 cpm", "Toux sèche isolée"], "ra_vp1911"),
      q("pt3", "trauma", "Volet costal : quel est le risque cité au CR 19/11/2026 ?", ["Perforation du poumon et pneumothorax"], ["Embolie gazeuse systématique", "Rupture du diaphragme", "OAP cardiogénique"], "ra_vp1911"),
      q("pt4", "trauma", "Volet costal : que se passe-t-il à l'inspiration (PATHO) ?", ["Les côtes sont désolidarisées et le thorax ne se gonfle pas (mouvement paradoxal)"], ["Le thorax se gonfle plus que la normale", "Rien, c'est une lésion silencieuse", "Le diaphragme s'abaisse davantage"], "ra_patho"),
      q("pt5", "trauma", "À la radio, l'hémothorax apparaît :", ["Blanc (liquide)"], ["Noir sans trame", "Normal", "Hyperclair bilatéral"], "ra_lise2504"),
      q("pt6", "trauma", "Une radio d'hémothorax ressemblait à un pneumothorax. Qu'est-ce qui permet de trancher selon le cours ?", ["La déviation (médiastin, trachée)"], ["La fréquence cardiaque", "La température", "La couleur des crachats"], "ra_lise2504"),
      q("pt7", "trauma", "Quelle intervention médicale provoque le plus souvent un pneumothorax iatrogène ?", ["La pose d'une voie centrale (sous-clavière, jugulaire)"], ["La pose d'une sonde urinaire", "La pose d'un cathéter radial", "L'aérosolthérapie"], "ra_vp1911"),
      q("pt8", "trauma", "Pourquoi les fractures de côtes font-elles hypoventiler " + P + " ?", ["La douleur limite l'amplitude respiratoire et la toux", "La morphine déprime la commande ventilatoire"], ["Les fractures augmentent la compliance", "Les côtes fracturées bloquent la trachée"], "ra_cr2409"),
      q("pt9", "trauma", "Cas du CR 24/09/2026 : combien de côtes fracturées et lesquelles ?", ["4 côtes, de K6 à K10"], ["2 côtes, K1 et K2", "6 côtes, de K3 à K8", "1 côte, K12"], "ra_cr2409"),
      q("pt10", "trauma", "Cas polytrauma 25 ans (03/04/2025) : quelles lésions " + P + " ?", ["Fracture fémorale", "Fractures costales gauches", "Hémopneumothorax"], ["Fracture de la rate", "Lésion médullaire"], "ra_cr030425"),
      q("pt11", "trauma", "Chez un fumeur avec fractures de côtes douloureuses, la complication redoutée en cascade est :", ["Hypoventilation, encombrement, puis pneumonie avec risque d'intubation"], ["Hyperventilation et alcalose", "OAP cardiogénique", "Pneumothorax controlatéral systématique"], "ra_cr0110"),
      q("pt12", "trauma", "Le constat d'attitude doit relever la voie centrale car :", ["Elle peut provoquer un pneumothorax"], ["Elle sert à mesurer la SpO2", "Elle contre-indique toute kiné", "Elle remplace le drain"], "ra_vp1911"),
      q("pt13", "trauma", "Enfoncement thoracique engrené (PATHO) :", ["Deux foyers de fracture mais côtes qui restent solidarisées"], ["Côtes désolidarisées avec mouvement paradoxal", "Fracture isolée d'une côte flottante", "Luxation sterno-claviculaire"], "ra_patho"),

      q("ps1", "signes", "Symptômes typiques du pneumothorax " + P + " :", ["Douleur thoracique unilatérale, forte, respiro-dépendante", "Dyspnée avec toux sèche", "Emphysème sous-cutané (crépitation neigeuse)"], ["Expectorations saumonées", "Fièvre à 40 °C avec frissons"], "ra_patho"),
      q("ps2", "signes", "À la percussion, un hémithorax avec pneumothorax :", ["Sonne creux"], ["Est mat", "Est normal", "Fait un bruit de frottement"], "ra_patho"),
      q("ps3", "signes", "Comment diagnostique-t-on un pneumothorax (CR 24/09/2026) ?", ["Radio du thorax"], ["D-dimères", "Spirométrie", "ECG"], "ra_cr2409"),
      q("ps4", "signes", "Radio : pneumothorax, côté du shift médiastinal ?", ["Côté opposé"], ["Même côté", "Pas de shift possible", "Toujours vers la droite"], "ra_vp1911"),
      q("ps5", "signes", "Radio : atélectasie, côté du shift médiastinal ?", ["Même côté (homolatéral)"], ["Côté opposé", "Toujours vers la gauche", "Pas de shift"], "ra_vp1911", "L'atélectasie attire le médiastin par la dépression de la zone collabée."),
      q("ps6", "signes", "Les 3 signes d'atélectasie à la radio selon Duprez " + P + " :", ["Coupole surélevée", "Trachée déviée du côté de l'atélectasie", "Côtes tassées"], ["Zone noire sans trame", "Coupole aplatie"], "ra_duprez"),
      q("ps7", "signes", "À la radio : noir = ?, blanc = ? (notes premiers cours)", ["Noir = air ; blanc = atélectasie ou épanchement pleural"], ["Noir = liquide ; blanc = air", "Noir = os ; blanc = air", "Noir = atélectasie ; blanc = pneumothorax"], "ra_lisepc"),
      q("ps8", "signes", "Avec quoi peut-on confondre une atélectasie à la radio, et que regarder ?", ["Un épanchement pleural : regarder le sinus costo-diaphragmatique"], ["Un pneumothorax : regarder la trame vasculaire", "Un OAP : regarder la clavicule", "Une fracture : regarder la scapula"], "ra_cr2409"),
      q("ps9", "signes", "Signe échographique typique d'un épanchement pleural vu en cours :", ["La sinusoïde"], ["Les lignes A seules", "Le glissement pleural normal", "La ligne de Kerley"], "ra_lisepc"),
      q("ps10", "signes", "Auscultation du côté d'un pneumothorax :", ["On n'entend presque rien (pression atmosphérique dans la plèvre)"], ["Crépitants fins diffus", "Sibilances expiratoires", "Bruit trachéal renforcé"], "ra_lisepc"),
      q("ps11", "signes", "Un patient hypoventile à gauche sans encombrement. Hypothèses du cours " + P + " :", ["Atélectasie", "Pneumothorax", "Obstruction"], ["Hyperventilation psychogène", "Bronchospasme diffus bilatéral"], "ra_lisepc"),
      q("ps12", "signes", "Règles d'auscultation " + P + " :", ["Symétrique, comparer G et D", "Jamais sur un vêtement", "En antérieur, pas sous l'appendice xiphoïde"], ["Toujours sur la blouse pour l'hygiène", "Uniquement en antérieur"], "ra_cr030425"),
      q("ps13", "signes", "Quantité de crachats qui définit un encombrement (CR 01/10/2026) :", ["Plus de 30 mL par 24 h"], ["Plus de 5 mL par 24 h", "Plus de 300 mL par heure", "Toute expectoration"], "ra_cr0110"),
      q("ps14", "signes", "En auscultation postérieure, par rapport à l'antérieur :", ["On peut descendre plus bas"], ["On doit rester plus haut", "On n'ausculte jamais", "On reste au-dessus de la clavicule"], "ra_cr2210"),
      q("ps15", "signes", "Trachée dans un pneumothorax (Duprez) :", ["Déviée vers le côté sain"], ["Déviée vers le côté du pneumothorax", "Toujours centrée", "Absente à la radio"], "ra_duprez"),

      q("pdr1", "drain", "Par où passe un drain thoracique ?", ["Au-dessus du bord supérieur de la côte inférieure"], ["Sous le bord inférieur de la côte supérieure", "À travers la côte", "Dans l'espace sous-claviculaire en dedans du paquet vasculaire"], "ra_cr2409", "Le paquet vasculo-nerveux chemine sous le bord inférieur de chaque côte."),
      q("pdr2", "drain", "Dans le bocal, des bulles signifient :", ["Qu'il reste de l'air dans le pneumothorax"], ["Que le poumon est recollé", "Que le drain est retiré", "Que le patient fait un OAP"], "ra_cr0110"),
      q("pdr3", "drain", "Le bullage s'arrête : interprétation et suite " + P + " :", ["Le poumon est probablement accolé à la paroi", "On confirme par une radio du thorax", "Vérifier aussi que le drain n'est ni bouché ni coudé"], ["On augmente l'aspiration au maximum", "On fait souffler le patient dans une bouteille"], "ra_scaillet"),
      q("pdr4", "drain", "Plus il y a de colonnes de bulles :", ["Plus il y a d'air"], ["Moins il y a d'air", "Plus il y a de liquide", "Plus la pression pleurale est négative"], "ra_scaillet"),
      q("pdr5", "drain", "Trop de bulles : que se demander ?", ["Si la machine fonctionne bien ou s'il y a une fuite"], ["Si le patient a de la fièvre", "Si la SpO2 est à 100 %", "Rien, c'est normal"], "ra_scaillet"),
      q("pdr6", "drain", "Témoin d'aspiration en position haute :", ["La succion fonctionne"], ["La machine est en panne", "Le drain est clampé", "Le pneumothorax est résorbé"], "ra_scaillet"),
      q("pdr7", "drain", "Qui gère la machine d'aspiration, et que fait le kiné en cas de doute ?", ["L'infirmière ; le kiné la prévient au moindre doute"], ["Le kiné règle lui-même l'aspiration", "Le patient", "Personne, elle est automatique"], "ra_scaillet"),
      q("pdr8", "drain", "Si on n'arrive pas à recoller les plèvres :", ["Talcage chirurgical"], ["Bulling intensif", "Pneumonectomie systématique", "Arrêt du drain"], "ra_cr0110"),
      q("pdr9", "drain", "Drain en aspiration : que peut-on faire ?", ["Des exercices au fauteuil, pas de marche"], ["Marcher dans le couloir avec le bocal", "Aucune kiné", "Monter les escaliers"], "ra_scaillet"),
      q("pdr10", "drain", "Deux drains avec une plaie chirurgicale thoracique font penser à :", ["Une lobectomie"], ["Une pneumonectomie", "Une cholécystectomie", "Une sternotomie pour pontage sans drain"], "ra_scaillet"),
      q("pdr11", "drain", "Grosse cicatrice thoracique latérale sans drain :", ["Pneumonectomie (poumon entier retiré)"], ["Lobectomie", "Pneumothorax spontané", "Simple biopsie pleurale"], "ra_scaillet"),
      q("pdr12", "drain", "Pourquoi draine-t-on après une lobectomie ?", ["En ouvrant le thorax, le chirurgien crée un pneumothorax qu'il faut vider (air, sang)"], ["Pour administrer les antibiotiques", "Pour mesurer la PEEP", "Pour aspirer les sécrétions bronchiques"], "ra_scaillet"),
      q("pdr13", "drain", "Kiné respiratoire avec drain : précautions " + P + " :", ["Vigilance sur la position du drain", "Position et pression des mains adaptées à la douleur", "Éviter le drain en infra-latéral"], ["Coucher le patient sur son drain pour le stabiliser", "Clamper le drain avant la séance"], "ra_cr150525"),
      q("pdr14", "drain", "Comment suivre l'efficacité du drainage d'un épanchement ?", ["Comparer le volume récolté sur une même durée"], ["Compter la FR", "Mesurer la SpO2 seulement", "Peser le patient"], "ra_scaillet"),
      q("pdr15", "drain", "Que permet une péridurale thoracique selon le CR 01/10/2026 ?", ["Soulager la douleur pour permettre de ventiler et tousser"], ["Recoller les plèvres", "Remplacer le drain", "Augmenter la PEEP"], "ra_cr0110"),
      q("pdr16", "drain", "Drainage pleural : quelles indications " + P + " ?", ["Pneumothorax", "Épanchement pleural", "Hémothorax"], ["Atélectasie par bouchon muqueux", "Bronchospasme"], "ra_scaillet"),

      q("pa1", "anam", "Cas 58 ans : circonstance de l'accident ?", ["Chute avant à vélo"], ["Chute en trottinette", "Accident de voiture", "Chute dans les escaliers"], "ra_cr2409"),
      q("pa2", "anam", "Antécédent respiratoire du cas 58 ans :", ["Bronchiteux chronique"], ["Asthme", "Mucoviscidose", "Aucun"], "ra_cr2409"),
      q("pa3", "anam", "Que nous apprend la perfusion de morphine au constat " + P + " ?", ["Le patient a mal", "Il risque d'hypoventiler", "Le kiné a un rôle de communication avec l'équipe"], ["Qu'il est infecté", "Qu'il ne faut faire aucune kiné"], "ra_cr2409"),
      q("pa4", "anam", "Différence SpO2 / SaO2 :", ["La SaO2 (gazo) prend en compte toutes les formes d'hémoglobine ; la SpO2 en est le reflet moins précis"], ["La SpO2 est plus précise que la SaO2", "La SaO2 se mesure au doigt", "Ce sont exactement la même mesure"], "ra_cr2409"),
      q("pa5", "anam", "Écart habituel SpO2 / SaO2 selon le CR 19/11/2026 :", ["2 à 3 %, en plus ou en moins"], ["10 à 15 %", "Toujours 0 %", "La SpO2 est toujours 5 % plus basse"], "ra_vp1911"),
      q("pa6", "anam", "Que renseigne la TA moyenne ?", ["L'état de perfusion des organes"], ["La compliance pulmonaire", "La PaCO2", "La force du diaphragme"], "ra_cr2409"),
      q("pa7", "anam", "Causes de choc anaphylactique citées au CR 24/09/2026 " + P + " :", ["Piqûre d'abeille", "Allergie à la pénicilline (œdème laryngé)"], ["Pneumothorax", "Fracture de côte"], "ra_cr2409"),
      q("pa8", "anam", "Bilan cutané trophique du patient drainé " + P + " :", ["Marbrures", "Cyanose", "État de la cicatrice et de la plaie"], ["Test de Lasègue", "Réflexes ostéotendineux"], "ra_cr2409"),
      q("pa9", "anam", "Muscles à tester en priorité dans ce cas " + P + " :", ["Quadriceps", "Triceps sural", "Triceps brachial"], ["Muscles intrinsèques du pied", "Muscles oculomoteurs"], "ra_cr2409", "Quadriceps et triceps sural pour verrouiller et se lever, triceps brachial pour les transferts."),
      q("pa10", "anam", "Cas 58 ans : présence de dyspnée selon le CR 01/10/2026 ?", ["Non, pas de dyspnée"], ["Dyspnée de repos majeure", "Orthopnée", "Dyspnée paroxystique nocturne"], "ra_cr0110"),
      q("pa11", "anam", "Bilan de la douleur demandé " + P + " :", ["Intensité sur 10", "Localisation", "Facteurs qui soulagent et aggravent"], ["Score de Glasgow", "Test de Homans"], "ra_cr2409"),
      q("pa12", "anam", "Question d'habitation pertinente pour le retour (cas 58 ans) :", ["Maison avec étage ?"], ["Couleur des murs", "Nombre de fenêtres", "Type de chauffage uniquement"], "ra_cr2409"),
      q("pa13", "anam", "Où était la douleur du patient de 58 ans (CR 01/10/2026) ?", ["En postérieur"], ["Au genou", "À l'épaule controlatérale", "À l'abdomen"], "ra_cr0110"),

      q("po1", "obj", "Objectifs du cas 58 ans selon le CR 01/10/2026 " + P + " :", ["Verticalisation", "Éducation à la douleur", "Maintenir les volumes", "Prévenir les complications"], ["Renforcer les expirateurs au bulling"], "ra_cr0110"),
      q("po2", "obj", "Complication redoutée du pneumothorax (CR 01/10/2026) :", ["Pneumonie avec risque d'intubation"], ["Fracture de fatigue", "Hyperthyroïdie", "Escarre talonnière isolée"], "ra_cr0110"),
      q("po3", "obj", "Fractures de côtes en réa avec douleurs intenses : comment diminuer la douleur " + P + " ?", ["Communiquer aux médecins pour adapter la médication", "Relaxation"], ["Augmenter la PEEP", "Clamper le drain"], "ra_cr200225"),
      q("po4", "obj", "Pourquoi un patient alité et intubé ramène plus de sécrétions pendant la toilette ?", ["À cause des changements de position"], ["À cause de l'eau de la toilette", "À cause de l'arrêt de la sédation", "C'est un mythe"], "ra_cr200225"),
      q("po5", "obj", "Prévenir les complications de l'alitement : moyens cités " + P + " :", ["Changements de position", "Matelas anti-escarres"], ["Bulling", "Restriction hydrique"], "ra_cr200225"),
      q("po6", "obj", "Sevrage respiratoire chez le patient intubé avec fractures de côtes :", ["En synergie avec l'équipe médicale"], ["Décidé seul par le kiné", "Jamais avant 3 mois", "Sans tenir compte des gazos"], "ra_cr200225"),
      q("po7", "obj", "Remise à l'effort progressive : quel moyen simple le CR 01/10/2026 cite-t-il ?", ["La marche"], ["Le bulling", "La course à pied", "L'apnée"], "ra_cr0110"),
      q("po8", "obj", "Objectif « maintenir les volumes » : moyen principal :", ["Spirométrie incitative"], ["Bulling", "Expiration forcée contre résistance", "Repos strict au lit"], "ra_cr0110"),

      q("pr1", "ttt", "Pourquoi ne fait-on PAS de bulling chez ce patient " + P + " ?", ["C'est un travail expiratoire alors qu'on veut réexpandre le poumon", "Risque infectieux dû à l'eau stagnante"], ["Parce que c'est trop fatigant pour un patient de 58 ans", "Parce que ça augmente la TA"], "ra_cr0110"),
      q("pr2", "ttt", "Pourquoi la spirométrie incitative est-elle indiquée " + P + " ?", ["Travail inspiratoire qui entretient les volumes", "Évite l'hypoventilation qui favorise l'encombrement (fumeur)", "Aide la plèvre viscérale à se recoller à la pariétale"], ["Elle vide l'air pleural par l'expiration"], "ra_cr0110"),
      q("pr3", "ttt", "Pneumothorax drainé à droite : position pour mieux AÉRER le poumon droit :", ["Décubitus latéral gauche"], ["Décubitus latéral droit", "Décubitus ventral strict", "Trendelenburg"], "ra_lisepc"),
      q("pr4", "ttt", "Pneumothorax drainé à droite : quand peut-on mettre le patient en DL droit ?", ["Si le drain le permet, pour mieux ventiler le poumon droit"], ["Jamais", "Toujours, même sur le drain", "Seulement en cas de fièvre"], "ra_lisepc"),
      q("pr5", "ttt", "Traitement kiné de l'atélectasie, dans l'ordre (CR 24/09/2026) :", ["CPAP, puis verticalisation, puis faire bouger le patient"], ["Bulling, puis repos, puis CPAP", "VNI à 2 niveaux en premier chez tous", "Aspiration nasale puis décubitus dorsal"], "ra_cr2409"),
      q("pr6", "ttt", "Grande indication de la VNI à 2 niveaux de pression :", ["Le patient hypercapnique"], ["L'atélectasie sans hypercapnie", "Le pneumothorax non drainé", "La TVP"], "ra_cr2409"),
      q("pr7", "ttt", "Indications de la CPAP citées au CR 24/09/2026 " + P + " :", ["Atélectasie", "OAP"], ["Pneumothorax non drainé", "Hypercapnie majeure avec acidose"], "ra_cr2409"),
      q("pr8", "ttt", "Après un mucolytique (Lysomucil), que conseille le cours ?", ["Que le kiné passe ensuite pour désencombrer"], ["Attendre 48 h avant toute kiné", "Faire boire 3 litres d'eau d'un coup", "Arrêter la kiné"], "ra_cr0110", "Risque de « noyer » un patient qui tousse mal avec ses sécrétions fluidifiées."),
      q("pr9", "ttt", "Pulmicort est :", ["Un corticoïde bronchique inhalé"], ["Un diurétique", "Un antibiotique", "Un mucolytique"], "ra_cr0110"),
      q("pr10", "ttt", "Augmentin est :", ["Un antibiotique à large spectre"], ["Un bronchodilatateur", "Un anticoagulant", "Un corticoïde"], "ra_cr0110"),
      q("pr11", "ttt", "Lasix est :", ["Un diurétique"], ["Un mucolytique", "Un vasopresseur", "Un antalgique"], "ra_cr0110"),
      q("pr12", "ttt", "Pour aider le patient à tousser malgré la douleur thoracique :", ["Lui faire serrer un coussin ou un essuie contre le thorax"], ["Lui interdire de tousser", "Faire une AFE rapide sur les côtes fracturées", "Le coucher sur le côté fracturé"], "ra_casrapport"),
      q("pr13", "ttt", "Trottinette, pneumothorax drainé, fracture de la rate, douleur, hypoventilation : pourquoi attendre la stabilisation avant de le faire beaucoup ventiler ?", ["Le diaphragme peut aggraver la fracture de la rate : hémorragie interne et chute soudaine de TA"], ["Parce que la spirométrie est contre-indiquée en cas de pneumothorax", "Parce que la PaCO2 est trop basse", "Parce que le drain empêche toute inspiration"], "ra_cr150525"),
      q("pr14", "ttt", "Patient drainé : intérêt d'une FiO2 élevée (complément hors cours, explication correcte) :", ["La dénitrogénation du sang accélère la résorption de l'air pleural"], ["L'azote entre dans le poumon pour le regonfler", "L'O2 bouche la brèche pleurale", "Aucun intérêt"], "ra_crombin", "Le support donne une explication par « l'azote qui rentre » : elle est inexacte (voir REMARQUES)."),
      q("pr15", "ttt", "La VNI sert à ___ ; la CPAP sert à ___ (CR 01/10/2026) :", ["Ventiler ; recruter"], ["Recruter ; ventiler", "Aspirer ; drainer", "Oxygéner ; humidifier"], "ra_cr0110"),
      q("pr16", "ttt", "Atélectasie ou drain pleural : quel exercice éviter (rapport de stage en réa) ?", ["L'exercice expiratoire contre résistance (bouteille)"], ["La spirométrie incitative", "La verticalisation", "La marche"], "ra_alice"),
      q("pr17", "ttt", "Le CR 24/09/2026 cite quel appareil pour lever une atélectasie ?", ["Le CoughAssist"], ["Le Pleurevac", "Le Venturi", "Le saturomètre"], "ra_cr2409"),
      q("pr18", "ttt", "« Toute hyperventilation est bénéfique » dans l'atélectasie : moyen simple :", ["Faire bouger le patient (mobilisation, marche)"], ["Laisser le patient à plat", "Diminuer l'O2", "Augmenter la sédation"], "ra_cr2409"),

      q("pv1", "rea", "Simulation 03/04/2025 : première chose à faire face au patient ventilé ?", ["Regarder les paramètres vitaux (surtout SpO2) et adapter"], ["Aspirer d'emblée", "Changer le mode ventilatoire", "Retirer le drain"], "ra_cr030425"),
      q("pv2", "rea", "Pourquoi retenir les réglages initiaux du ventilateur ?", ["Pour remettre les mêmes valeurs après les avoir modifiés (ex. FiO2)"], ["Pour les noter dans le dossier du patient uniquement", "Ce n'est pas utile", "Pour calculer le BMI"], "ra_cr030425"),
      q("pv3", "rea", "Quand aspirer ce patient ?", ["Encombrement et SpO2 qui ne remonte pas malgré une FiO2 à 100 %"], ["Systématiquement toutes les 10 minutes", "Jamais chez un polytraumatisé", "Uniquement si la FR est basse"], "ra_cr030425"),
      q("pv4", "rea", "Aspiration endotrachéale : règles " + P + " :", ["Pré-oxygéner à 100 % pendant 1 à 2 minutes", "Aspirer uniquement en remontant", "Gants, idéalement stériles"], ["Aspirer en descendant pour aller plus vite", "Aspirer 2 minutes d'affilée"], "ra_cr030425"),
      q("pv5", "rea", "Pourquoi aspirer uniquement en remontant " + P + " ?", ["Éviter les lésions", "Éviter de tirer sur la sonde naso-gastrique (qui pourrait passer dans la trachée)"], ["Pour augmenter la PEEP", "Pour mesurer la compliance"], "ra_cr030425"),
      q("pv6", "rea", "Cas 2 : FiO2 80 %, PEEP 13, Vt 580 mL, Pplat 35 cmH2O. Problème principal ?", ["Risque de volotraumatisme : Pplat au-dessus de 30"], ["Hypoventilation alvéolaire", "Pplat trop basse", "PEEP insuffisante"], "ra_cr030425"),
      q("pv7", "rea", "Poids idéal (Lorentz) d'un homme de 170 cm :", ["65 kg"], ["70 kg", "60 kg", "75 kg"], "ra_cr030425", "170 - 100 - (170 - 150)/4 = 70 - 5 = 65 kg."),
      q("pv8", "rea", "Vt protecteur pour ce patient de 65 kg de poids idéal (6 à 8 mL/kg) :", ["390 à 520 mL"], ["580 à 700 mL", "260 à 390 mL", "650 à 800 mL"], "ra_cr030425", "490 mL choisi en cours ≈ 7,5 mL/kg."),
      q("pv9", "rea", "Après PEEP 9 et Vt 490 mL, Pplat 29. Driving pressure ?", ["20 cmH2O"], ["29 cmH2O", "9 cmH2O", "15 cmH2O"], "ra_cr030425", "Pplat - PEEP = 29 - 9 = 20 : sous la limite de Pplat 30, mais au-dessus de la DP max de 15 du CR 19/11/2026."),
      q("pv10", "rea", "Baisser la PEEP a-t-il un impact sur le pneumothorax de ce patient ?", ["Non, car il est drainé"], ["Oui, le pneumothorax augmente forcément", "Oui, il disparaît", "Impossible à dire"], "ra_cr030425"),
      q("pv11", "rea", "Arrêt cardiaque en équipe : organisation " + P + " :", ["Une personne dirige et coordonne", "Relais du massage toutes les 2 minutes", "Enfoncement de 5 à 6 cm, rythme régulier"], ["Tout le monde masse en même temps", "Massage à 40 par minute"], "ra_cr030425"),
      q("pv12", "rea", "Que fallait-il faire avec la FiO2 dès le début de l'arrêt ?", ["La passer à 100 %"], ["La baisser à 21 %", "Ne pas y toucher", "La couper"], "ra_cr030425"),
      q("pv13", "rea", "Reprise d'un rythme à 79 bpm avec SpO2 40 % : que faire " + P + " ?", ["Remonter la FiO2", "Aspirer"], ["Baisser la FiO2", "Extuber"], "ra_cr030425"),
      q("pv14", "rea", "Comment juger si le massage est assez fort, selon le CR ?", ["Regarder la TA"], ["Regarder la température", "Regarder le bocal", "Regarder la PEEP"], "ra_cr030425"),
      q("pv15", "rea", "Pplat maximale tolérée (CR 19/11/2026) :", ["30 cmH2O"], ["15 cmH2O", "45 cmH2O", "60 cmH2O"], "ra_vm1911"),
      q("pv16", "rea", "Sondes d'aspiration : codes couleur cités " + P + " :", ["Blanche", "Noire", "Verte", "Orange"], ["Rose fluo"], "ra_cr030425"),

      q("pp1", "pieges", "Red flags pendant une séance chez un patient drainé " + P + " :", ["Douleur thoracique brutale avec désaturation", "Emphysème sous-cutané qui augmente", "Chute brutale de la TA"], ["SpO2 stable à 96 %", "Bullage absent avec radio montrant un poumon recollé"], "ra_patho"),
      q("pp2", "pieges", "Signes de TVP à rechercher chez le traumatisé alité " + P + " :", ["Perte du ballant du mollet", "Douleur, rougeur, chaleur", "Signe de Homans"], ["Signe de Lasègue", "Signe de Babinski"], "ra_cr0110"),
      q("pp3", "pieges", "Piège : on fait marcher un patient dont le drain est en aspiration. Correct ?", ["Non, il est relié à la source d'aspiration : exercices au fauteuil"], ["Oui, sans précaution", "Oui, en clampant le drain soi-même", "Oui, en débranchant le drain"], "ra_scaillet"),
      q("pp4", "pieges", "Le bocal ne bulle plus mais le patient désature et a mal. Que penser ?", ["Le drain peut être bouché ou coudé : vérifier et prévenir"], ["Tout va bien, le poumon est forcément recollé", "Le patient est guéri", "Il faut faire du bulling"], "ra_scaillet"),
      q("pp5", "pieges", "Selon le CR 19/11/2026, l'oubli de quelle question de constat est fréquent en MSP ?", ["La voie centrale et son risque de pneumothorax"], ["La couleur du pyjama", "La marque du lit", "Le nombre de visites"], "ra_vp1911"),
      q("pp6", "pieges", "Pneumothorax : la complication fatale à reconnaître immédiatement :", ["Le pneumothorax sous tension"], ["Le pneumothorax apical minime", "La pleurodynie", "La toux sèche"], "ra_cr2409")
    ],
    patients: [
      { id: "ra_pp1", nom: "Homme 58 ans · chute à vélo, 4 côtes fracturées (K6-K10), pneumothorax drainé (CR 24/09 et 01/10/2026)", origine: "cours", src: "ra_cr2409", desc: "Bronchiteux chronique, tumeur en antécédent, douleur postérieure, perfusion de morphine, drain thoracique (le côté n'est pas précisé dans le CR : dessiné à droite arbitrairement), pas de dyspnée.", attrs: { drain: "D", douleurs: [{ zone: "thorax", type: "mecanique", eva: 6 }], toux: true } },
      { id: "ra_pp2", nom: "Homme 25 ans · polytrauma, hémopneumothorax gauche drainé, intubé (simulation 03/04/2025)", origine: "cours", src: "ra_cr030425", desc: "Fracture fémorale, fractures costales gauches, hémopneumothorax, intubé ventilé (PEEP 13, Vt 580, Pplat 35), sans antécédent. Côté du drain déduit des fractures gauches.", attrs: { intube: true, drain: "G", douleurs: [{ zone: "thorax", type: "mecanique", eva: 7 }, { zone: "cuisseG", type: "mecanique", eva: 7 }] } },
      { id: "ra_pp3", nom: "Homme · chute en trottinette sous alcool, côtes droites fracturées, pneumothorax drainé, fracture de rate (CR 15/05/2025)", origine: "cours", src: "ra_cr150525", desc: "Fumeur, fractures multiples de côtes à droite, pneumothorax drainé, paramètres stables, grosse douleur, hypoventile, PaCO2 limite.", attrs: { drain: "D", douleurs: [{ zone: "thorax", type: "mecanique", eva: 8 }, { zone: "abdomen", type: "mecanique", eva: 6 }], fatigue: true } },
      { id: "ra_pp4", nom: "Patient fumeur · fractures de côtes en réanimation, douleurs intenses, intubé (CR 20/02/2025)", origine: "cours", src: "ra_cr200225", desc: "Fractures de côtes, fumeur, en réanimation, alité et intubé, encombré, douleurs intenses.", attrs: { intube: true, douleurs: [{ zone: "thorax", type: "mecanique", eva: 8 }], toux: true } },
      { id: "ra_pp5", nom: "Patient · pneumothorax drainé à droite (cas 3, notes premiers cours)", origine: "cours", src: "ra_lisepc", desc: "Pneumothorax drainé à droite, auscultation en adéquation (hypoventilation droite). Question : quelle position ?", attrs: { drain: "D", o2: "lunettes" } },
      { id: "ra_pp6", nom: "Femme 77 ans · obésité morbide, pneumothorax et épanchement, USI non intubée (cas 2, notes premiers cours)", origine: "cours", src: "ra_lisepc", desc: "54 kg/m² (1m50, 130 à 140 kg), oxygéno-dépendante à domicile, alitée, petits poumons à la radio, épanchement à l'échographie, diabète, HTA, corticoïdes.", attrs: { o2: "lunettes", dyspnee: true, fatigue: true, aide: "fauteuil" } }
    ],
    cas: [
      { id: "ra_cp1", origine: "cours", src: ["ra_cr2409", "ra_cr0110"], patient: "ra_pp1", titre: "58 ans, chute à vélo, 4 côtes fracturées, drain thoracique", fiche: "Homme de 58 ans, chute avant à vélo, fracture de 4 côtes (K6 à K10), pneumothorax drainé. Bronchiteux chronique. Réalise l'anamnèse, les bilans, les objectifs et le traitement.",
        etapes: [
          { type: "anamnese", titre: "Anamnèse", consigne: "Choisis les questions à poser, dans l'ordre.", items: [
            { q: "Circonstances de l'accident ?", r: "Chute avant sur son vélo, hospitalisation directe.", p: 1 },
            { q: "Lésions et examens complémentaires ?", r: "Fracture de 4 côtes K6 à K10, décollement de la plèvre avec repli du poumon (pneumothorax), drain thoracique. Radio.", p: 1 },
            { q: "Antécédents ?", r: "Bronchiteux chronique ; tumeur.", p: 1 },
            { q: "Douleur : où, combien ?", r: "Douleur en postérieur, sous perfusion de morphine.", p: 1 },
            { q: "Dyspnée ?", r: "Pas de dyspnée.", p: 1 },
            { q: "BMI ?", r: "Non communiqué dans le CR (à demander).", p: 2 },
            { q: "Habitation (maison avec étage ?), famille ?", r: "À demander pour préparer le retour.", p: 2 },
            { q: "Antécédents de kiné ? Objectif du patient ?", r: "À demander.", p: 2 },
            { q: "Couleur préférée du patient ?", r: "Inutile.", p: 3 }
          ] },
          { type: "bilans", titre: "Bilans", consigne: "Choisis les bilans à réaliser, dans l'ordre.", ordre: ["Constat d'attitude", "Paramètres vitaux", "Bilan respiratoire", "Bilan de la douleur", "Bilan cutané trophique", "Bilan moteur", "Bilan fonctionnel"], items: [
            { b: "Constat d'attitude", r: "Drain thoracique, perfusion de morphine (douleur, risque d'hypoventilation), aide technique, aide ventilatoire, position dans le lit.", ok: true },
            { b: "Paramètres vitaux", r: "FC, TA (TAM = perfusion des organes), T°, FR, SpO2 (différence avec la SaO2 de la gazo).", ok: true },
            { b: "Bilan respiratoire", r: "FR, SpO2, FiO2, toux, crachats, radio, tirage, auscultation symétrique au-dessus de l'appendice xiphoïde.", ok: true },
            { b: "Bilan de la douleur", r: "Intensité sur 10, localisation, facteurs qui soulagent et aggravent.", ok: true },
            { b: "Bilan cutané trophique", r: "Marbrures, cyanose, état de la cicatrice, plaie.", ok: true },
            { b: "Bilan moteur", r: "Quadriceps, triceps sural, triceps brachial.", ok: true },
            { b: "Bilan fonctionnel", r: "Transferts, verticalisation, marche selon le drain.", ok: true },
            { b: "Bilan articulaire complet des 4 membres", r: "Non pertinent en MSP respi sans antécédent articulaire.", ok: false },
            { b: "Test de Lasègue", r: "Aucun intérêt ici.", ok: false }
          ] },
          { type: "choix", titre: "Objectifs", consigne: "Coche les objectifs justes.", src: "ra_cr0110", items: [
            { t: "Verticalisation", ok: true }, { t: "Éducation à la douleur", ok: true }, { t: "Remise à l'effort progressive", ok: true }, { t: "Maintenir les volumes", ok: true }, { t: "Diminuer la sensation de dyspnée", ok: true }, { t: "Prévenir les complications (pneumonie, risque d'intubation)", ok: true },
            { t: "Renforcer l'expiration par le bulling", ok: false, why: "Travail expiratoire, risque infectieux de l'eau stagnante." }
          ] },
          { type: "choix", titre: "Traitement", consigne: "Coche les techniques adaptées.", src: "ra_cr0110", items: [
            { t: "Spirométrie incitative (inspiration, expansion pour recoller les plèvres)", ok: true },
            { t: "Marche (verticalisation et remise à l'effort)", ok: true },
            { t: "Surveiller le bullage du bocal (bulles = air encore présent)", ok: true },
            { t: "Communiquer la douleur (péridurale thoracique possible) et éduquer à la douleur", ok: true },
            { t: "Désencombrer après la prise du mucolytique si sécrétions", ok: true },
            { t: "Bulling", ok: false, why: "Expiration et risque infectieux : pas indiqué dans le pneumothorax." },
            { t: "Coucher le patient sur son drain", ok: false, why: "Éviter le drain en infra-latéral." }
          ] },
          { type: "lecture", titre: "Correction des profs", html: "<p>On cherche à regonfler le poumon pour que la plèvre viscérale se recolle à la pariétale : travail inspiratoire (spirométrie incitative) et pas de bulling. La marche permet la verticalisation et la remise à l'effort. Le bocal renseigne : s'il bulle, il reste de l'air. Si les plèvres ne se recollent pas : talcage chirurgical. La péridurale thoracique aide à ventiler et tousser. Médicaments du cas : Lasix (diurétique), Lysomucil (mucolytique : le kiné passe après), bronchodilatateur, Pulmicort, Augmentin. La complication à prévenir est la pneumonie, avec risque d'intubation.</p>" }
        ] },
      { id: "ra_cp2", origine: "cours", src: ["ra_cr030425"], patient: "ra_pp2", titre: "Polytrauma 25 ans, hémopneumothorax drainé, intubé (simulation)", fiche: "Patient de 25 ans, polytrauma avec fracture fémorale et fractures costales gauches, hémopneumothorax, intubé et ventilé, sans antécédent. Tu entres dans la chambre.",
        etapes: [
          { type: "bilans", titre: "Que regardes-tu, dans l'ordre ?", consigne: "Choisis et ordonne.", ordre: ["Paramètres vitaux (surtout SpO2)", "Paramètres du ventilateur (à retenir)", "Auscultation", "Aspiration si indiquée"], items: [
            { b: "Paramètres vitaux (surtout SpO2)", r: "Adapter si besoin.", ok: true },
            { b: "Paramètres du ventilateur (à retenir)", r: "FiO2 80 %, PEEP 13, Vt 580 mL, FR 22, SpO2 100 %, Pplat 35 cmH2O.", ok: true },
            { b: "Auscultation", r: "Symétrique, pas sur un vêtement, pas sous l'appendice xiphoïde : encombrement.", ok: true },
            { b: "Aspiration si indiquée", r: "Encombrement et SpO2 qui ne remonte pas malgré FiO2 100 % : pré-oxygéner, gants, aspirer en remontant.", ok: true },
            { b: "Test de marche de 6 minutes", r: "Patient intubé et sédaté : impossible.", ok: false }
          ] },
          { type: "choix", titre: "Réglages", consigne: "Pplat 35 cmH2O : que fais-tu ?", src: "ra_cr030425", items: [
            { t: "Baisser la PEEP (à 9 cmH2O dans le cas)", ok: true },
            { t: "Baisser le Vt au poids idéal (490 mL par Lorentz pour 170 cm)", ok: true },
            { t: "Vérifier que la Pplat repasse sous 30 (29 cmH2O)", ok: true },
            { t: "Augmenter le Vt pour améliorer la SpO2", ok: false, why: "Augmente encore la Pplat : volotraumatisme." },
            { t: "Garder la PEEP haute de peur d'aggraver le pneumothorax", ok: false, why: "Le pneumothorax est drainé : baisser la PEEP n'a pas d'impact sur lui." }
          ] },
          { type: "choix", titre: "Arrêt cardiaque", consigne: "Le patient fait un arrêt cardiaque. Coche les bonnes actions.", src: "ra_cr030425", items: [
            { t: "Une personne dirige et coordonne", ok: true },
            { t: "Massage, relais toutes les 2 minutes, 5 à 6 cm, rythme régulier", ok: true },
            { t: "FiO2 à 100 % dès le début", ok: true },
            { t: "Au retour d'un rythme (79 bpm, SpO2 40 %) : remonter la FiO2 et aspirer", ok: true },
            { t: "Choquer systématiquement quel que soit le rythme", ok: false, why: "Le CR : on ne choque que s'il reste une activité électrique (rythme choquable, complément hors cours)." }
          ] },
          { type: "lecture", titre: "Correction des profs", html: "<p>L'auscultation est le plus important. Avant d'aspirer, on pré-oxygène 1 à 2 minutes à 100 % ; on aspire uniquement en remontant pour ne pas léser et ne pas tirer la sonde naso-gastrique dans la trachée. Avec une Pplat à 35, il y a un risque de volotraumatisme : PEEP 9 et Vt 490 mL donnent une Pplat de 29. La FiO2 aurait dû passer à 100 % dès le début de l'arrêt. Diminuer la PEEP n'a pas d'impact sur le pneumothorax puisqu'il est drainé.</p>" }
        ] },
      { id: "ra_cp3", origine: "cours", src: ["ra_cr150525"], patient: "ra_pp3", titre: "Chute en trottinette : côtes fracturées, pneumothorax drainé, fracture de rate", fiche: "Chute en trottinette électrique sous alcool, fractures multiples de côtes à droite, fumeur, fracture de la rate, pneumothorax drainé. Paramètres stables, grosse douleur, il hypoventile, PaCO2 limite.",
        etapes: [
          { type: "choix", titre: "Raisonnement", consigne: "Coche ce qui est juste.", src: "ra_cr150525", items: [
            { t: "Dans le pneumothorax, on cherche de plus hauts volumes (exercices inspiratoires, spirométrie)", ok: true },
            { t: "Faire beaucoup ventiler ce patient peut aggraver la fracture de la rate via la course du diaphragme", ok: true },
            { t: "Risque : hémorragie interne avec chute soudaine de la TA", ok: true },
            { t: "On attend la stabilisation avant d'intensifier", ok: true },
            { t: "On le fait souffler fort dans une bouteille pour vider le pneumothorax", ok: false, why: "Expiration, risque infectieux, et pas l'objectif." },
            { t: "La douleur n'a pas d'importance si les paramètres sont stables", ok: false, why: "La douleur le fait hypoventiler : on la communique aux médecins." }
          ] },
          { type: "choix", titre: "Technique avec le drain", consigne: "Coche les précautions.", src: "ra_cr150525", items: [
            { t: "Vigilance sur la position du drain", ok: true }, { t: "Position et pression des mains adaptées à la douleur", ok: true }, { t: "Éviter le drain en infra-latéral", ok: true },
            { t: "Appuyer fort sur les côtes fracturées pour désencombrer", ok: false, why: "Douleur et risque de déplacement." }
          ] },
          { type: "lecture", titre: "Correction des profs", html: "<p>Exercices vers l'inspiration et spirométrie : oui. Mais faire plus ventiler fait travailler le diaphragme, ce qui peut aggraver la fracture de la rate (hémorragie interne, baisse soudaine de la tension) : on attend que ce soit stabilisé.</p>" + W("Le CR place les fractures de côtes à droite et la fracture à la rate, qui se trouve à gauche (complément hors cours). Le raisonnement reste valable pour tout organe plein (rate, foie). Voir REMARQUES.") }
        ] },
      { id: "ra_cp4", origine: "cours", src: ["ra_cr200225"], patient: "ra_pp4", titre: "Fractures de côtes chez un fumeur en réanimation, douleurs intenses", fiche: "Patient avec fractures de côtes, fumeur, en réanimation, avec des douleurs intenses. Fixe les objectifs et le traitement.",
        etapes: [
          { type: "choix", titre: "Objectifs et moyens", consigne: "Coche les associations justes.", src: "ra_cr200225", items: [
            { t: "Diminuer la douleur : communiquer aux médecins (adaptation de la médication), relaxation", ok: true },
            { t: "Diminuer l'encombrement : aspiration, changements de position", ok: true },
            { t: "Récupérer de la masse musculaire : mobilisations actives", ok: true },
            { t: "Verticaliser le patient", ok: true },
            { t: "Sevrage respiratoire en synergie avec l'équipe médicale", ok: true },
            { t: "Entretenir les amplitudes : mobilisations actives et passives", ok: true },
            { t: "Prévenir les complications d'alitement : changements de position, matelas anti-escarres", ok: true },
            { t: "Le kiné adapte lui-même la morphine", ok: false, why: "Il communique la douleur aux médecins, qui adaptent." }
          ] },
          { type: "lecture", titre: "Correction des profs", html: "<p>Le kiné a un rôle à jouer dans la douleur : il la communique aux médecins, qui peuvent adapter la médication. Un patient alité et intubé ramène plus de sécrétions pendant la toilette (changements de position) : en profiter pour aspirer.</p>" }
        ] },
      { id: "ra_cp5", origine: "cours", src: ["ra_lisepc", "ra_lise3011"], patient: "ra_pp5", titre: "Pneumothorax drainé à droite : quelle position ?", fiche: "Patient avec un pneumothorax drainé à droite, auscultation en adéquation avec le pneumothorax. Quelle position choisis-tu ?",
        etapes: [
          { type: "choix", titre: "Position", consigne: "Coche les réponses justifiables.", src: "ra_lisepc", items: [
            { t: "Décubitus latéral gauche, pour avoir un poumon droit plus aéré (supra-latéral)", ok: true },
            { t: "Décubitus latéral droit si le drain le permet, pour un poumon droit plus ventilé (infra-latéral)", ok: true },
            { t: "Décubitus latéral droit en écrasant le drain", ok: false, why: "On évite le drain en infra-latéral s'il est comprimé." },
            { t: "Trendelenburg prolongé", ok: false, why: "Refoule le diaphragme et favorise les atélectasies basales." }
          ] },
          { type: "lecture", titre: "Correction", html: "<p>DL gauche pour un poumon droit plus aéré, ou DL droit si le drain le permet pour un poumon plus ventilé. Même raisonnement pour un pneumothorax gauche apparu à la pose d'une voie centrale : on met le patient en décubitus latéral pour une meilleure aération du côté atteint (notes 30/11).</p>" }
        ] },
      { id: "ra_cp6", origine: "cours", src: ["ra_lisepc"], patient: "ra_pp6", titre: "77 ans, obésité morbide, pneumothorax et épanchement à l'USI", fiche: "Femme de 77 ans hospitalisée en pneumologie, dégradation respiratoire jusqu'à l'USI sans intubation. 54 kg/m² (1m50 pour 130 à 140 kg), oxygéno-dépendante à domicile.",
        etapes: [
          { type: "anamnese", titre: "Anamnèse", consigne: "Choisis les questions à poser.", items: [
            { q: "BMI et constitution ?", r: "54 kg/m², 1m50 pour 130 à 140 kg (le BMI seul ne suffit pas, regarder la constitution).", p: 1 },
            { q: "Tabac ?", r: "Non.", p: 1 },
            { q: "Motif d'admission ?", r: "Détresse respiratoire, oxygéno-dépendante à domicile.", p: 1 },
            { q: "Histoire ?", r: "Restée alitée, dégradation respiratoire : couchée avec cette masse abdominale, la course diaphragmatique est mauvaise.", p: 1 },
            { q: "Hospitalisations ?", r: "Déjà hospitalisée en 2020.", p: 2 },
            { q: "Examens ?", r: "Radio : pneumothorax, tous petits poumons, sinus à vérifier. Écho : parenchyme qui baigne dans l'eau (sinusoïde = épanchement). Gazo : pH 7,41, PaCO2 75, PaO2 53.", p: 1 },
            { q: "Antécédents et médication ?", r: "Diabète, obésité morbide, HTA ; corticoïdes à domicile, antibiothérapie à l'hôpital.", p: 1 },
            { q: "Encombrement ?", r: "Toux sèche, pas d'encombrement à l'auscultation.", p: 1 },
            { q: "Marche ?", r: "Tient sur ses jambes pour rejoindre la chaise percée.", p: 1 },
            { q: "Ancienne profession ?", r: "Employée de poste (utile si exposition à des poussières).", p: 2 }
          ] },
          { type: "lecture", titre: "Points clés", html: "<p>La mécanique respiratoire est plus efficace quand le patient est verticalisé. Un épanchement laissé couché donne des détresses respiratoires. Une gazométrie est une photo à un instant précis : on ne tire pas de conclusion d'une ancienne gazo. Ici pH normal avec PaCO2 75 : hypercapnie chronique compensée (bicarbonates attendus élevés, non donnés).</p>" }
        ] }
    ]
  };

  /* ===================== FICHE 2 : OAP ET SDRA / ARDS ===================== */
  const oap = {
    id: "ra_oap", cell: "respi", titre: "OAP (œdème pulmonaire hémodynamique) et SDRA / ARDS en soins intensifs", court: "OAP / SDRA",
    statut: "Contenu tiré des CR 22/10/2026 (Mme D., 82 ans), 01/10/2026, 12/11/2026 et 19/11/2026 (Berlin, ventilation protectrice), du cours 2 ventilation 2026, des notes 2024-25 (OAP, gazos CPAP/BiPAP, décubitus ventral) et des cours de base (RECAP, FICHE RESPI, scaillet). Les réglages généraux du ventilateur et de la VNI sont dans leurs fiches propres.",
    resume: [
      "<b>OAPH (OAP hémodynamique, cardiogénique)</b> : décompensation du ventricule gauche, la pression monte dans l'oreillette gauche puis les veines et capillaires pulmonaires ; au-delà d'environ 30 mmHg dans la petite circulation (normale : PAM 15, 25/8 mmHg), le plasma diffuse dans les alvéoles.",
      "Deux moteurs : <b>poussée hypertensive</b> (vasoconstriction périphérique, résistances en aval du VG, cas 74 ans et Mme D.) ou <b>VG qui pompe mal</b> (VES diminué, cas « Mr X »). Le remplissage excessif (1,5 L de sérum après coronarographie) peut aussi le déclencher.",
      "Signes : <b>orthopnée</b> (mieux assis ou debout), « encombrement » audible sans expectoration (l'eau est alvéolaire, pas bronchique), parfois expectoration mousseuse rose / saumonée, désaturation, <b>TA souvent élevée</b>, tachycardie, turgescence jugulaire ; confirmation par l'échographie.",
      "Conduite kiné en urgence : asseoir / semi-assis, SpO2 et TA, <b>prévenir le médecin</b>, <b>CPAP</b> (pression positive qui chasse l'eau vers les capillaires, recrute, diminue le retour veineux et soulage le cœur), calmer ; le médecin prescrit des <b>diurétiques</b> (Lasix).",
      "CPAP = recruter (un seul niveau de pression) ; VNI / BiPAP = ventiler (deux niveaux) : BiPAP seulement s'il y a une <b>acidose hypercapnique</b>.",
      "<b>SDRA</b> = altération aiguë de la membrane alvéolo-capillaire (contexte inflammatoire, infectieux, lésionnel), œdème lésionnel <b>non cardiogénique</b>, opacités bilatérales, hypoxémie. Rapport <b>P/F = PaO2/FiO2</b> (FiO2 en fraction), normal 400 à 500.",
      "Classification de Berlin (CR 19/11/2026, avec PEP ≥ 5) : <b>200 à 300 léger, 100 à 200 modéré, &lt; 100 sévère</b>. Un P/F bas seul ne suffit pas : contexte aigu, imagerie bilatérale, besoins en O2, hypoxémie non expliquée seulement par le cœur.",
      "Ventilation protectrice du SDRA : <b>Vt 4 à 6 mL/kg de poids idéal</b>, FR augmentée (20 à 25) pour garder la ventilation minute (~7 L/min) et le pH, <b>Pplat ≤ 30</b>, <b>driving pressure ≤ 15</b>, compliance basse (16 à 24 mL/cmH2O dans les exemples).",
      "La PEEP recrute et améliore la PaO2, mais diminue le retour veineux, la précharge et la TA : on la monte en surveillant TA et SpO2. Dans l'HTAP (cœur droit en souffrance), <b>ne pas majorer la PEEP</b>.",
      "<b>Décubitus ventral</b> (prone) si hypoxémie réfractaire (ex. FiO2 100 % et SpO2 85 %) : au moins 16 h sur 24 ; l'air va vers les zones postérieures, les mieux perfusées. Protocole à 5 personnes, le kiné protège l'épaule (luxation, plexus brachial), position du nageur, tête tournée toutes les 2 à 3 h, escarres, œdème de la face.",
      "OAP intubé qui ne remonte pas malgré FiO2 100 % : penser à l'<b>épanchement pleural</b> (fréquent dans la décompensation cardiaque), visible à l'échographie, mieux en postérieur.",
      "Bilans de Mme D. : SpO2 88 % sous 2 L/min, FC 115, FR 24, TA 136/82, dyspnée 4/10 (orthopnée), hypoventilation gauche, encombrement droit, quadriceps et triceps sural 4/5 ; pas de bilan articulaire en respi."
    ],
    pro: [
      { id: "physio", titre: "1. Physiopathologie de l'OAP hémodynamique", src: ["ra_cr2210", "ra_cr260924", "ra_cr0110", "ra_cr281124", "ra_lisepc"], html:
        `<p><b>Définition :</b> l'OAPH (œdème aigu pulmonaire hémodynamique, cardiogénique) est dû à une <b>décompensation du ventricule gauche</b> : hypertension dans les capillaires pulmonaires, qui laissent passer de l'eau dans le milieu alvéolaire. « OAP = décompensation cardiaque gauche ; rétention d'eau (OMI) = décompensation cardiaque droite » (notes premiers cours).</p>
        <p><b>Les pressions de référence (CR 22/10/2026) :</b></p>
        ${T([["Circulation systémique (grande circulation)", "PAM ≈ 100 mmHg"], ["Circulation pulmonaire (petite circulation)", "PAM ≈ 15 mmHg (systole 25, diastole 8 mmHg)"], ["Seuil d'OAP", "Vers 30 mmHg dans la petite circulation : la pression s'exerce sur les parois des capillaires, le plasma diffuse vers les alvéoles"]], ["Circulation", "Valeur"])}
        <p><b>Mécanisme 1 : poussée (choc) hypertensive.</b> L'hypertension s'objective à la TA périphérique (brachiale). La vasoconstriction des artères périphériques augmente les résistances en aval du ventricule gauche ; le sang s'accumule à chaque contraction et remonte en amont : VG, puis OG, puis veines pulmonaires, puis l'eau sort dans le poumon (cas 74 ans du CR 26/09/2024 : extubée, pic hypertensif, très agitée).</p>
        <p><b>Mécanisme 2 : VG qui pompe mal.</b> Sans pic de tension, il n'y a pas de résistance en bout de chaîne, mais le VG ne pompe pas correctement (VES diminué) : même cascade VG, OG, VP, alvéoles (cas « Mr X »).</p>
        <p><b>Mécanisme 3 : surcharge de volume.</b> Patient qui reçoit 1,5 L de sérum physiologique après une coronarographie pour corriger une hypotension : OAP sur remplissage (CR 20/02/2025).</p>
        <p><b>HTAP (hypertension artérielle pulmonaire) :</b> augmentation des résistances au niveau des poumons et du cœur droit : le sang s'accumule dans le VD puis l'OD, ce qui donne des <b>OMI</b>. Chez Mme D., deux OAP d'origine différente se superposent (gauche sur poussée hypertensive, et composante d'HTAP) : on pourrait essayer l'inhalation de <b>NO</b> (monoxyde d'azote), qui peut diminuer l'HTAP.</p>
        <p><b>Cas de Mme D. :</b> entrée pour une <b>ETO</b> (échographie transœsophagienne : l'œsophage est au contact du cœur, bonne fenêtre d'examen) ; antihypertenseurs arrêtés 3 jours avant ; fraction d'éjection déjà défaillante ; l'ETO a entraîné une hypertension généralisée, puis l'OAP.</p>
        <p><b>Origine de l'eau :</b> les capillaires pulmonaires (comme l'aorte, l'artère pulmonaire se ramifie en capillaires qui peuvent se vasoconstricter). L'<b>artère bronchique</b> vascularise, elle, le tissu pulmonaire (parenchyme).</p>
        <p><b>Les capillaires recouvrent environ 75 % de la surface de l'alvéole</b> (CR 01/10/2026) : c'est pourquoi la pression positive dans l'alvéole les comprime.</p>
        <p><b>Ce que le jury attend :</b> savoir expliquer la physiopathologie de l'OAP (et de l'EP et de la TVP) ; ne pas la connaître est éliminatoire (CR 19/11/2026).</p>` },

      { id: "signes", titre: "2. Signes cliniques et examens de l'OAP", src: ["ra_cr281124", "ra_cr130225", "ra_fiche", "ra_alice", "ra_cr200225", "ra_cr260924", "ra_recap"], html:
        `<ul>
          <li><b>Orthopnée :</b> dyspnée en décubitus dorsal, le patient se sent mieux quand on le verticalise (Mme D. dit qu'elle dort mieux assise au fauteuil). Typique.</li>
          <li><b>« Encombrement » sans expectoration :</b> le patient semble encombré (crépitants, bruits humides) mais n'expectore pas, car l'encombrement est <b>alvéolaire</b> et non bronchique. Une toux efficace qui ne ramène rien chez un patient « encombré » doit faire penser à l'OAP (CR 20/02/2025).</li>
          <li><b>Expectorations</b> mousseuses roses (FICHE RESPI) ou saumonées (rapport de stage en réa, environ 25 % des cas) si le patient tousse.</li>
          <li><b>Désaturation</b>, tachycardie, polypnée, anxiété (« très paniqué, très angoissé »).</li>
          <li><b>TA souvent élevée</b> (hypertension) : 150/85, 160/110 dans les cas de cours.</li>
          <li>Turgescence jugulaire, OMI si composante droite.</li>
        </ul>
        <p><b>Examens :</b> radio du thorax, <b>échographie</b> (confirme l'OAP, voit l'épanchement), échographie cardiaque et ETO, gazométrie.</p>
        <p><b>Épanchement pleural :</b> un OAP intubé à FiO2 100 % qui ne remonte pas au-dessus de 80 % de SpO2 doit faire penser à un épanchement pleural (très fréquent dans les décompensations cardiaques : trop d'eau qui s'accumule dans la plèvre). On le voit avec une sonde d'échographie latéralement, mieux en <b>postérieur</b> car le poumon descend plus bas en arrière.</p>
        <p><b>Œdèmes :</b> un patient œdématié aux MI, mains, bras a beaucoup trop d'eau : risque d'œdème pulmonaire et d'épanchement pleural (RECAP).</p>
        <p><b>Faut-il remplir ou dépléter ? (RECAP)</b> Test de remplissage : flexion de hanche de 30 à 45° des deux MI (augmente le retour veineux). Si la TA augmente de plus de 10 %, le patient « répond au remplissage » ; si elle ne bouge pas de manière significative, il n'est pas en manque de volume. Un patient trop rempli (œdèmes) est déplété par diurétique (Lasix).</p>
        ${W("Le RECAP formule le test à l'envers (« si le patient est rempli, la TA augmente »). Le principe correct (complément hors cours) : une hausse de TA de plus de 10 % au lever passif des jambes signifie que le patient a encore besoin de volume. Voir REMARQUES.")}` },

      { id: "sdra", titre: "3. SDRA / ARDS : définition, critères de Berlin, P/F", src: ["ra_vm1911", "ra_v2026", "ra_scaillet", "ra_cr281124", "ra_fiche", "ra_alice"], html:
        `<p><b>Définition (cours 2 ventilation 2026, scaillet) :</b> le SDRA est une altération de la membrane alvéolo-capillaire dans un contexte inflammatoire, lésionnel ou infectieux, qui donne un œdème alvéolaire <b>lésionnel non cardiogénique</b>. Il n'a pas de signe clinique spécifique. Les opacités sont bilatérales et ne sont pas dues à un épanchement.</p>
        <p><b>Rapport P/F (CR 19/11/2026) :</b> P/F = PaO2 / FiO2, PaO2 en mmHg et FiO2 en fraction (ex. 0,5). Normal ≈ 400 à 500. On peut utiliser SpO2/FiO2 comme approximation sans gaz du sang.</p>
        ${T([["200 à 300", "SDRA léger"], ["100 à 200", "SDRA modéré"], ["&lt; 100", "SDRA sévère"]], ["P/F (avec PEP ≥ 5 cmH2O)", "Sévérité (Berlin, CR 19/11/2026)"])}
        <p><b>Attention :</b> un P/F bas ne suffit pas à lui seul. Il faut l'accumulation des critères : contexte aigu, imagerie (opacités bilatérales à la radio, au scanner ou à l'échographie), besoins en oxygène, hypoxémie non expliquée uniquement par une cause cardiaque. Le cours 2 ventilation 2026 précise que 2 à 3 critères suffisent.</p>
        <p><b>Imagerie (cours 2 ventilation 2026) :</b> échographie : disparition des lignes A et apparition des lignes B ; scanner : verre dépoli ; radio : condensation.</p>
        ${T([["CR 19/11/2026 (référence)", "P/F &lt; 300 ou S/F &lt; 350 ; léger 200 à 300, modéré 100 à 200, sévère &lt; 100 ; PEP ≥ 5"], ["Cours 2 ventilation 2026", "PEEP &gt; 5, « &gt; 30 L/min », P/F &lt; 300 ou S/F &lt; 315 ; léger « 300 à 220 »"], ["scaillet", "« PEEP &gt; 10, VM &gt; 10 L/min », P/F &lt; 300 (normale ≈ 500)"], ["FICHE RESPI", "« PIF = PaO2/FiO2 ou SaO2/SpO2 » &lt; 300"]], ["Support", "Ce qui est écrit"])}
        ${W("Les supports divergent (seuils de S/F, borne du léger, PEEP). Garde la version du CR 19/11/2026. Le texte officiel de Berlin 2012 (complément hors cours) : début dans la semaine, opacités bilatérales, œdème non expliqué entièrement par le cœur ou une surcharge, P/F ≤ 300 avec PEP ou CPAP ≥ 5 cmH2O. « SaO2/SpO2 » de la FICHE RESPI est une erreur : c'est SpO2/FiO2. Voir REMARQUES.")}
        <p><b>Exemples de calcul :</b> PaO2 60 mmHg sous FiO2 100 % : 60 / 1 = 60, SDRA sévère (cas BPCO GCS 3 du CR 19/11/2026). PaO2 80 sous FiO2 0,4 : 200, limite léger / modéré. PaO2 90 sous 0,21 : 428, normal.</p>
        <p><b>Covid :</b> hypoxémie importante parfois sans sensation d'inconfort (scaillet).</p>
        <p><b>Traitement médical du SDRA (scaillet) :</b> intubation, PEEP, décubitus ventral, traitement de la cause. Recrutement, puis ECMO en dernier recours (cas choc septique 188 kg).</p>
        <p><b>Rapport de stage en réanimation :</b> ARDS = P/F &lt; 300.</p>` },

      { id: "vent", titre: "4. CPAP, BiPAP et PEEP : choisir et régler", src: ["ra_cr0110", "ra_cr281124", "ra_cr260924", "ra_recap", "ra_v2026", "ra_cr2409", "ra_alice"], html:
        `<p><b>CPAP</b> = un seul niveau de pression positive continue : ne ventile pas (il faudrait 2 niveaux pour générer un delta P), elle <b>recrute</b>. <b>BiPAP / VNI</b> = deux niveaux (EPAP/PEEP et IPAP) : elle <b>ventile</b> (CR 01/10/2026).</p>
        <p><b>Indications de la CPAP (CR 28/11/2024) :</b> 1) œdème pulmonaire hémodynamique (la CPAP s'oppose au gradient de pression qui fait passer l'eau du capillaire vers l'alvéole) ; 2) syndrome d'apnées du sommeil (ouvre les VA) ; 3) SDRA <b>sans</b> acidose hypercapnique. Le CR 24/09/2026 cite atélectasie et OAP.</p>
        <p><b>Indication principale de la BiPAP :</b> acidose hypercapnique (typiquement le BPCO).</p>
        <p><b>Les gazométries du cours (CR 28/11/2024) :</b></p>
        ${T([["N°1", "7,28", "78", "58", "33", "Acidose hypercapnique : BiPAP"], ["N°2", "7,40", "55", "56", "29", "Hypoxémie sans acidose : CPAP"], ["N°3", "7,42", "92", "88", "35", "Présenté comme « BPCO qui va bien » : rien"]], ["Gazo", "pH", "PaCO2", "PaO2", "HCO3-", "Décision du cours"])}
        ${W("La gazo N°3 est incohérente : avec PaCO2 92 et HCO3 35, l'équation de Henderson-Hasselbalch donne un pH proche de 7,20, pas 7,42 (il faudrait des bicarbonates vers 57). Le cours parle aussi de « SDRA » pour toute hypoxémie : une gazo seule ne permet pas de dire SDRA. Voir REMARQUES.")}
        <p><b>Pourquoi la PEEP aide dans l'OAP (CR 26/09/2024) :</b> évacuer (la pression alvéolaire chasse l'eau vers le capillaire), recruter (oxygène le patient), diminuer la précharge, diminuer la postcharge du VG, diminuer le retour veineux.</p>
        <p><b>Explication du CR 01/10/2026 :</b> la CPAP diminue le retour veineux et soulage le cœur droit, donc le gauche (il reçoit moins de sang) ; elle gonfle l'alvéole et écrase les capillaires (75 % de sa surface) : débit diminué, cœur gauche soulagé.</p>
        <p><b>Le revers de la PEEP :</b> la pression positive diminue le retour veineux, donc la précharge, donc la TA (cours 2 ventilation 2026). Si la PEEP passe de 5 à 8, la SpO2 augmente : surveiller les paramètres hémodynamiques. Une PEEP trop haute surdistend l'alvéole et effondre la compliance (PEP optimale, image du ballon de baudruche). Cas mortel du CR 22/10/2026 : BPCO hypotendu (76/32) ventilé avec PEP 10 à 12 : chute du retour veineux, de la précharge et de la TA, patient décédé.</p>
        <p><b>HTAP (RECAP, cas CR 05/12/2024) :</b> FiO2 80 %, PEEP 5, gazo 7,26 / PaCO2 78 / PaO2 54, TA 72/34, GCS 8 : les capillaires sont en constriction ; majorer la PEEP gonfle l'alvéole, comprime encore plus le capillaire et abîme le cœur droit : <b>ne pas majorer la PEEP</b>, majorer la FiO2 ; pour améliorer le rapport V/Q, le mettre sur le ventre.</p>
        <p><b>Réglages cités :</b> CPAP / PEEP 5 à 12 cmH2O en VNI (rapport de stage : CPAP 5 à 12) ; IPAP max 25 cmH2O (au-delà, insufflation gastrique, vomissements, broncho-inhalation) ; aide inspiratoire max 15. En VNI, commencer par des pressions faibles puis augmenter (fuites, tolérance). Le réglage de la PEEP dans l'OAP se fait selon la clinique et la TA (RECAP).</p>
        <p><b>Masque :</b> masque nasal, dire au patient de fermer la bouche et de respirer par le nez (Mme D.) ; avec l'Optiflow aussi, la bouche fermée garde l'effet PEEP.</p>` },

      { id: "protect", titre: "5. Ventilation protectrice du SDRA (patient intubé)", src: ["ra_vm1911", "ra_v2026", "ra_cr281124", "ra_cr240425", "ra_cr121224", "ra_vp1911"], html:
        `<p><b>Principe :</b> le poumon du SDRA est très peu compliant, inflammé, très sensible au volume insufflé : on réduit le volume pour éviter le <b>volotraumatisme</b>, qui ne se voit pas cliniquement mais aggrave le SDRA (et peut même l'induire).</p>
        ${T([["Vt", "6 à 8 mL/kg de poids idéal (Lorentz)", "<b>4 à 6 mL/kg</b>"], ["FR", "12 à 18 cpm", "<b>20 à 25 cpm</b> (petits volumes, haute fréquence)"], ["Ventilation minute", "≈ 7 L/min (100 mL/kg/min) à pH normal", "Garder ~7 L/min et pH 7,35 à 7,45 en montant la FR"], ["PEEP", "5 à 15 cmH2O, souvent 5 au départ", "PEP progressive guidée par P/F et tolérance (TA)"], ["Pplat", "≤ 30 cmH2O", "Pplat haute = problème de compliance"], ["Driving pressure (Pplat - PEEP)", "max 15 cmH2O", "idem"], ["I/E", "1/2", "1/3 si air trapping"]], ["Réglage", "Base (CR 19/11/2026)", "SDRA"])}
        <p><b>Raisonnement attendu à l'oral (CR 19/11/2026) :</b> SDRA modéré ventilé à 4 à 6 mL/kg : le Vt est réduit, donc pour garder une VE d'environ 7 L/min et un pH correct, on augmente la FR.</p>
        <p><b>Compliance :</b> C = Vt / driving pressure. Normale « 60 à 100 » (CR 19/11/2026 ; 60 à 200 au CR 20/02/2025) ; l'emphysémateux a une compliance haute (≈ 200). Exemples SDRA : 450 / 20 ≈ 22 mL/cmH2O ; 420 / 25 = 16,8 mL/cmH2O.</p>
        <p><b>Cas 24/04/2025 (curarisé en prone) :</b> FiO2 100 %, Vt 420 mL, I/E 1/2, FR 28, PEEP 14, débit 55 L/min : FiO2 maximale et PEEP haute pour un recrutement maximal chez un patient très hypoxémique, FR élevée.</p>
        ${W("Le CR 24/04/2025 (et le RECAP) écrit « FR élevée + FiO2 élevée = SDRA sévère (PIF > 300) » : c'est faux, le SDRA sévère correspond à un P/F inférieur à 100, et on ne classe pas un SDRA sur la FR et la FiO2 sans PaO2. Il annonce aussi une VM de 5,51 L/min alors que 420 mL × 28 = 11,8 L/min. Voir REMARQUES.")}
        <p><b>Recrutement :</b> dans le cas du choc septique de 188 kg (CR 12/12/2024), manœuvre de recrutement par PEEP à 30 cmH2O en courtes séances (risque de barotraumatisme) : SpO2 de 75 à 85 %, puis ECMO.</p>
        <p><b>Pourquoi limiter l'auto-PEEP :</b> elle diminue le retour veineux et la TA (CR 19/11/2026).</p>` },

      { id: "prone", titre: "6. Décubitus ventral (prone position)", src: ["ra_cr1211", "ra_cr211124", "ra_lise2103", "ra_cr240425", "ra_recap", "ra_bilans"], html:
        `<p><b>Indication :</b> patient hypoxémique malgré FiO2 100 % (ex. SpO2 85 %, RECAP ; SpO2 qui ne remonte pas après intubation, cas oncologie). « Si le patient désature : augmenter la FiO2 ou mettre en prone » (CR 12/11/2026).</p>
        <p><b>Pourquoi ça marche :</b> en ventilation à pression positive, l'air va dans les zones de moindre résistance. En ventral, ce sont les zones <b>postérieures</b> (les antérieures sont comprimées contre le matelas). Or les zones postéro-inférieures sont les mieux perfusées : on ventile les zones les mieux perfusées, le rapport V/Q s'améliore et la surface d'échange augmente.</p>
        <p><b>Durée :</b> 16 h sur 24 (CR 12/11/2026) ; « minimum 16 heures » (CR 21/11/2024, BK3 « au moins 16 h par jour »).</p>
        ${W("Une note écrit « DV max 16 h/24 » : c'est l'inverse, le protocole demande au moins 16 h. Voir REMARQUES.")}
        <p><b>Protocole (CR 21/11/2024, « comme au covid ») :</b></p>
        <ol>
          <li>5 personnes : 1 à la tête pour le tube (le médecin, qui ne le lâche jamais), 1 qui gère l'épaule (le <b>kiné</b> : risque de luxation et d'atteinte du plexus brachial, donc paralysie du MS), 2 de chaque côté ; un <b>team leader</b> donne les ordres.</li>
          <li>Préparer le matériel : sonde urinaire vers les pieds ; voie centrale (sous-clavière, risque de pneumothorax) et sonde naso-gastrique vers la tête ; CVVH et autres poussées pour ne pas gêner ; retirer les électrodes.</li>
          <li>Ajuster la hauteur du lit ; « 1, 2, 3 » : décaler le patient dans le lit (vers le côté opposé à celui où on tourne, en s'éloignant des cathéters).</li>
          <li>Placer la main du patient du côté où on tourne sous son corps (sur ses fesses), « 1, 2, 3 » en latéral ; le kiné gère le passage de l'épaule ; puis ventral.</li>
          <li>Installation : coussins spéciaux pour la tête (escarres), <b>position du crawl / du nageur</b> (tête tournée, un bras en flexion, l'autre le long du corps, ou les deux le long du corps) pour éviter les névralgies cervico-brachiales ; changer la position de la tête et des bras toutes les 2 heures (2 à 3 h selon les notes ; le kiné tourne la tête toutes les 3 h au CR 24/04/2025).</li>
          <li>Vérifier la pression du ballonnet.</li>
        </ol>
        <p><b>Retour en décubitus dorsal :</b> même organisation ; décalage d'un côté, passage en latéral, le kiné va chercher l'épaule par en dessous, puis dorsal ; main du patient sur son sexe pour éviter la luxation d'épaule.</p>
        <p><b>Effets secondaires et surveillance :</b> gonflement de la tête et œdème de la face (yeux, menton), escarres aux points d'appui et escarre buccale due au tube, patient curarisé (aucune protection active), luxation d'épaule, excès de tension du plexus brachial. On ne mobilise pas le patient en prone : le kiné ne peut pas faire plus que l'installation et la prévention.</p>` },

      { id: "anam", titre: "7. Anamnèse et bilans : le cas de Mme D. (CR 22/10/2026)", src: ["ra_cr2210"], html:
        `<p><b>Motif :</b> hospitalisée en SI depuis le 20/10 pour « détresse respiratoire (ARDS) pour OAP sur poussée hypertensive ». Née le 23/11/43, 82 ans.</p>
        ${T([["Antécédents", "Décompensation cardiaque (FE défaillante), cholécystectomie, 2 prothèses mitrales, pacemaker, asthme, PTH droite, septicémie à streptocoque avec endocardite"], ["Médication", "Antihypertenseur (arrêté 3 jours avant l'ETO), puffs respiratoires"], ["BMI", "1m60 pour 85 kg (≈ 33)"], ["Hygiène de vie", "Pas d'alcool, pas de tabac, sommeil OK"], ["Examens", "Radio, ETO et échographie cardiaque, gazométrie"], ["Histoire", "1er OAP avec passage à Jolimont le 02/10, gériatrie le 13/10, récidive d'OAP le 20/10 après l'ETO"], ["Autonomie", "Se met debout et fait quelques pas en se tenant ; chaise roulante à côté du lit"], ["Habitation", "Maison de repos"]], ["Item", "Réponse"])}
        <p><b>Constat d'attitude :</b> au lit, chaise roulante, lunettes à O2 2 L/min, sonde urinaire, cathéter artériel, voie centrale (pour administrer les médicaments ; posée en jugulaire, sous-clavière ou fémorale, système à basse pression donc plus simple).</p>
        <p><b>Paramètres vitaux :</b> SpO2 88 %, FC 115 bpm, FR 24 cpm, TA 136/82 mmHg.</p>
        <p><b>Dyspnée :</b> échelle de Sadoul (chronique) ou de Borg (aigu) ; ici considérée comme chronique (asthme, cardiaque) ; cotation de 0 à 10 : 4/10. Facteurs : se sent mieux debout ou assise, dort au fauteuil (orthopnée).</p>
        <p><b>Auscultation :</b> crépitants, encombrement, sifflements ; ne pas dépasser l'appendice xiphoïde en antérieur, en postérieur on peut aller plus bas. Ici : <b>hypoventilation à gauche, encombrement à droite</b>.</p>
        <p><b>Toux :</b> productive ou non (efficacité), expectoration (couleur, consistance), sèche ou grasse. Pattern respiratoire (muscles accessoires) : pas de signe de détresse.</p>
        <p><b>Cutané trophique :</b> peau fine, blanche ; pas d'œdème flagrant (OMI). <b>Psycho-cognitif :</b> orientée dans le temps et l'espace. <b>Musculaire :</b> quadriceps et triceps sural 4/5 (pousse sur ses MI avec léger appui, aide au transfert). <b>Pas de bilan articulaire</b> dans le contexte respi.</p>
        ${W("« ARDS pour OAP » est discutable : par définition le SDRA est un œdème lésionnel non expliqué uniquement par le cœur, alors qu'un OAP sur poussée hypertensive est cardiogénique. Retiens « détresse respiratoire sur OAP hémodynamique ». Voir REMARQUES.")}` },

      { id: "ttt", titre: "8. Objectifs et traitement kiné de l'OAP en détresse", src: ["ra_cr2210", "ra_cr130225", "ra_cr281124", "ra_recap", "ra_cr200225", "ra_fiche"], html:
        `<p><b>Conduite en urgence (CR 13/02/2025 et 28/11/2024) :</b></p>
        <ol>
          <li>Patient en DD en détresse : le mettre <b>assis / semi-assis</b> (la dyspnée diminue, limite l'orthopnée). RECAP : l'asseoir, et en semi-assis si ça ne va pas, sauf orthopnée majeure (alors le plus vertical possible).</li>
          <li>Prendre la <b>SpO2</b> (besoin d'O2 ?) et la <b>TA</b> (souvent élevée, cf. mécanisme).</li>
          <li><b>Prévenir le médecin.</b></li>
          <li><b>CPAP</b> : augmente la pression intra-alvéolaire pour limiter le gradient, refoule l'eau vers le réseau sanguin. FICHE RESPI : CPAP si le patient est déjà à 15 L/min d'O2.</li>
          <li>Calmer le patient (anxiété).</li>
          <li>Médical : <b>diurétiques</b> (Lasix, « faire uriner »), selon la TA ; antihypertenseurs.</li>
        </ol>
        ${W("Le CR 22/10/2026 écrit « vasopresseurs (calmer l'HTA) » : un vasopresseur (noradrénaline) augmente la TA ; pour calmer l'HTA on donne des vasodilatateurs / antihypertenseurs. Le RECAP écrit « pas de diurétiques car tension normale » pour un patient à 160/110. Voir REMARQUES.")}
        <p><b>Choix CPAP ou VNI (RECAP, cas 160/110) :</b> pH 7,40, PaCO2 45, PaO2 50, SaO2 85 %, FC 110, SpO2 87 % : hypoxémie avec pH et PaCO2 normaux : <b>CPAP et pas VNI</b>. En urgence, on ne s'attarde pas sur les questions de base de l'anamnèse.</p>
        <p><b>Objectifs court terme :</b> améliorer l'oxygénation (SpO2 cible 94 à 98 % hors BPCO), diminuer la dyspnée et le travail respiratoire, installer en position verticale, rassurer. <b>Moyen terme :</b> sevrage de la CPAP et de l'O2, verticalisation, transferts, marche avec O2 adapté, prévention des complications de l'alitement. <b>Long terme :</b> retour au lieu de vie (MR pour Mme D.), éducation (signes d'alerte, observance des antihypertenseurs).</p>
        <p><b>Encombrement associé :</b> l'encombrement alvéolaire de l'OAP ne se désencombre pas : le kiné ne peut presque rien faire dessus, c'est la pression positive et les diurétiques qui agissent. Un encombrement bronchique réel (ex. droite chez Mme D.) se traite après stabilisation (techniques dans la fiche désencombrement). Attention : les techniques en décubitus latéral (ELTGOL) sont contre-indiquées en décompensation cardiaque.</p>
        <p><b>Cas « BPCO qui a glissé dans le lit » (CR 20/02/2025) :</b> 6 L aux lunettes, 85 % ; réinstallé : 86 % ; hypoventilation base droite (DL gauche ou droit, les deux se justifient) ; encombrement avec toux efficace qui ne ramène rien et TA 150/85 : on pense à l'OAP, confirmé à l'échographie : CPAP.</p>` },

      { id: "pieges", titre: "9. Pièges du jury et red flags", src: ["ra_cr2210", "ra_vm1911", "ra_recap", "ra_cr260924", "ra_v2026", "ra_lise2103"], html:
        `<ul>
          <li><b>Désencombrer un OAP :</b> erreur ; l'eau est alvéolaire. Le bon réflexe est position, O2, TA, médecin, CPAP.</li>
          <li><b>Mettre une BiPAP à un OAP sans hypercapnie :</b> la CPAP suffit (un seul niveau ; trop de pression abîme des alvéoles fragiles).</li>
          <li><b>Monter la PEEP sans regarder la TA :</b> la PEEP diminue le retour veineux ; chez l'hypotendu, elle peut tuer (cas du CR 22/10/2026).</li>
          <li><b>Monter la PEEP dans une HTAP :</b> comprime les capillaires, aggrave le cœur droit.</li>
          <li><b>Dire « SDRA » sur un seul chiffre :</b> il faut l'accumulation des critères (contexte, imagerie, O2, cause non cardiaque).</li>
          <li><b>Interpréter la SpO2 sans la FiO2 :</b> toujours demander le débit ou la FiO2 après la saturation (CR 12/11/2026).</li>
          <li><b>OAP intubé qui ne remonte pas :</b> épanchement pleural à rechercher.</li>
          <li><b>Prone :</b> ne pas oublier l'épaule, le tube, les cathéters, le ballonnet, les escarres de la face.</li>
          <li><b>Red flags :</b> SpO2 qui chute malgré l'O2 maximal, TA qui s'effondre, troubles de conscience (GCS qui baisse), épuisement (respiration paradoxale, signe de Hoover), arythmie au scope : on stoppe et on appelle.</li>
          <li><b>ROX index</b> = (SpO2/FiO2)/FR &lt; 4,88 sous haut débit : signe en faveur de l'intubation, mais il faut aussi la clinique (patient très blanc intubé malgré de bons paramètres, notes 21/03).</li>
        </ul>` }
    ],
    qcm: [
      q("od1", "physio", "OAPH : quelle est la cause première ?", ["Une décompensation du ventricule gauche"], ["Une décompensation du ventricule droit isolée", "Une infection alvéolaire", "Une embolie pulmonaire"], "ra_cr260924"),
      q("od2", "physio", "PAM normale de la circulation pulmonaire (CR 22/10/2026) :", ["15 mmHg (25/8)"], ["100 mmHg", "40 mmHg", "5 mmHg"], "ra_cr2210"),
      q("od3", "physio", "PAM normale de la circulation systémique (CR 22/10/2026) :", ["100 mmHg"], ["15 mmHg", "60 mmHg", "150 mmHg"], "ra_cr2210"),
      q("od4", "physio", "À partir de quelle pression dans la petite circulation le plasma diffuse-t-il vers les alvéoles selon le cours ?", ["Environ 30 mmHg"], ["Environ 8 mmHg", "Environ 15 mmHg", "Environ 100 mmHg"], "ra_cr2210"),
      q("od5", "physio", "Poussée hypertensive et OAP : dans quel ordre la pression remonte-t-elle ?", ["VG, puis OG, puis veines pulmonaires, puis alvéoles"], ["OD, puis VD, puis artère pulmonaire, puis alvéoles", "Aorte, puis VD, puis bronches", "Alvéoles, puis VG, puis aorte"], "ra_cr260924"),
      q("od6", "physio", "Cas « Mr X », OAP sans pic de tension : mécanisme ?", ["Le VG pompe mal (VES diminué)"], ["Vasoconstriction aortique", "Embolie gazeuse", "Bronchospasme"], "ra_cr260924"),
      q("od7", "physio", "Conséquence d'une HTAP sur le cœur droit (CR 22/10/2026) :", ["Accumulation dans le VD puis l'OD, avec OMI"], ["Hypertrophie isolée du VG sans retentissement", "Baisse des résistances pulmonaires", "Aucune"], "ra_cr2210"),
      q("od8", "physio", "Quel traitement inhalé pourrait diminuer l'HTAP selon le CR 22/10/2026 ?", ["Le NO (monoxyde d'azote)"], ["Le CO2", "L'hélium", "Le protoxyde d'azote anesthésique"], "ra_cr2210"),
      q("od9", "physio", "Pourquoi Mme D. a-t-elle fait son OAP " + P + " ?", ["Antihypertenseurs arrêtés 3 jours avant l'ETO", "L'ETO a entraîné une hypertension généralisée", "FE déjà défaillante"], ["Inhalation lors de l'ETO", "Pneumonie à streptocoque"], "ra_cr2210"),
      q("od10", "physio", "Rôle de l'artère bronchique :", ["Vasculariser le tissu pulmonaire (parenchyme)"], ["Amener le sang veineux à oxygéner", "Drainer la lymphe", "Ramener le sang à l'OG"], "ra_cr2210"),
      q("od11", "physio", "Quelle part de la surface alvéolaire les capillaires recouvrent-ils (CR 01/10/2026) ?", ["75 %"], ["10 %", "25 %", "100 %"], "ra_cr0110"),
      q("od12", "physio", "OAP après coronarographie chez un patient qui a reçu 1,5 L de sérum : mécanisme ?", ["Surcharge de volume (remplissage)"], ["Allergie au produit de contraste uniquement", "Pneumothorax iatrogène", "Embolie gazeuse"], "ra_cr200225"),
      q("od13", "physio", "Œdèmes des MI = décompensation de quel cœur (notes premiers cours) ?", ["Le cœur droit"], ["Le cœur gauche", "Aucun", "Les deux toujours"], "ra_lisepc"),
      q("od14", "physio", "Ne pas connaître la physiopathologie de l'OAP, de l'EP ou de la TVP à l'examen :", ["Est éliminatoire selon le CR 19/11/2026"], ["N'a aucune importance", "Fait perdre 1 point", "Est accepté si les bilans sont bons"], "ra_vm1911"),
      q("od15", "physio", "Qu'est-ce qu'une ETO ?", ["Une échographie transœsophagienne (l'œsophage est au contact du cœur)"], ["Une épreuve d'effort", "Une endoscopie trachéale", "Un examen des tympans"], "ra_cr2210"),

      q("os1", "signes", "Signe typique de l'OAPH " + P + " :", ["Orthopnée", "Encombrement audible sans expectoration"], ["Amélioration en décubitus dorsal", "Bradypnée"], "ra_cr281124"),
      q("os2", "signes", "Pourquoi le patient en OAP semble encombré mais n'expectore pas ?", ["L'encombrement est alvéolaire et non bronchique"], ["Sa toux est toujours inefficace", "Il est déshydraté", "Il a un bouchon trachéal"], "ra_cr281124"),
      q("os3", "signes", "Expectorations possibles de l'OAP " + P + " :", ["Mousseuses roses", "Saumonées"], ["Vertes purulentes épaisses", "Noires"], "ra_fiche"),
      q("os4", "signes", "TA attendue dans l'OAPH (CR 13/02/2025) :", ["Souvent élevée (hypertension)"], ["Toujours effondrée", "Toujours normale", "Non pertinente"], "ra_cr130225"),
      q("os5", "signes", "Patient encombré, toux efficace qui ne ramène rien, TA 150/85 : à quoi penser ?", ["Un OAP"], ["Un pneumothorax", "Une crise d'asthme", "Une simple fatigue"], "ra_cr200225"),
      q("os6", "signes", "Comment confirme-t-on l'OAP dans le cas du BPCO qui a glissé ?", ["Échographie"], ["Spirométrie", "D-dimères", "Test de Homans"], "ra_cr200225"),
      q("os7", "signes", "OAP intubé à FiO2 100 % qui ne dépasse pas 80 % de SpO2 : à quoi penser ?", ["Un épanchement pleural"], ["Une hyperoxie", "Une alcalose métabolique", "Une erreur de saturomètre forcément"], "ra_cr260924"),
      q("os8", "signes", "Où voit-on le mieux un épanchement pleural à l'échographie et pourquoi ?", ["En postérieur, car le poumon descend plus bas en arrière"], ["À l'apex, car l'eau monte", "En antérieur sous la clavicule", "Au cou"], "ra_cr260924"),
      q("os9", "signes", "Test de remplissage au lit (RECAP) : geste ?", ["Flexion de hanche de 30 à 45° des MI"], ["Trendelenburg de 45° pendant 10 minutes", "Flexion de cou", "Compression abdominale"], "ra_recap"),
      q("os10", "signes", "Test de remplissage : à partir de quelle hausse de TA parle-t-on d'augmentation significative ?", ["Plus de 10 %"], ["Plus de 1 %", "Plus de 50 %", "Plus de 30 mmHg obligatoirement"], "ra_recap"),
      q("os11", "signes", "Patient œdématié des MI, mains, bras (RECAP) : risque ?", ["Œdème pulmonaire et épanchement pleural"], ["Pneumothorax", "Hypoglycémie", "Aucun"], "ra_recap"),
      q("os12", "signes", "L'épanchement pleural est fréquent dans :", ["La décompensation cardiaque"], ["L'asthme", "La TVP isolée", "L'hyperventilation"], "ra_recap"),
      q("os13", "signes", "Signe veineux d'insuffisance cardiaque cité dans les fiches :", ["Turgescence jugulaire"], ["Signe de Babinski", "Signe de Lasègue", "Signe de Hoffmann"], "ra_fiche"),

      q("oa1", "sdra", "Le SDRA est un œdème :", ["Lésionnel, non cardiogénique"], ["Purement cardiogénique", "Lymphatique", "Allergique isolé"], "ra_scaillet"),
      q("oa2", "sdra", "Rapport P/F : formule ?", ["PaO2 / FiO2 (FiO2 en fraction)"], ["PaCO2 / FiO2", "FiO2 / PaO2", "SaO2 / PaCO2"], "ra_vm1911"),
      q("oa3", "sdra", "Valeur normale du P/F :", ["400 à 500"], ["100 à 200", "50 à 100", "1 000 à 1 500"], "ra_vm1911"),
      q("oa4", "sdra", "Berlin (CR 19/11/2026) : P/F à 150 avec PEP ≥ 5 :", ["SDRA modéré"], ["SDRA léger", "SDRA sévère", "Normal"], "ra_vm1911"),
      q("oa5", "sdra", "Berlin : P/F à 80 :", ["SDRA sévère"], ["SDRA léger", "SDRA modéré", "Normal"], "ra_vm1911"),
      q("oa6", "sdra", "Berlin : P/F à 250 :", ["SDRA léger"], ["SDRA modéré", "SDRA sévère", "Normal"], "ra_vm1911"),
      q("oa7", "sdra", "Calcul : PaO2 60 mmHg sous FiO2 100 %. P/F et sévérité ?", ["60 : SDRA sévère"], ["600 : normal", "160 : modéré", "260 : léger"], "ra_vp1911", "60 / 1 = 60 < 100."),
      q("oa8", "sdra", "Calcul : PaO2 80 mmHg sous FiO2 50 %. P/F ?", ["160 (SDRA modéré si les autres critères sont réunis)"], ["40", "400", "130"], "ra_vm1911", "80 / 0,5 = 160."),
      q("oa9", "sdra", "Calcul : PaO2 90 mmHg à l'air ambiant (FiO2 21 %) :", ["≈ 430 : normal"], ["≈ 19 : sévère", "≈ 190 : modéré", "≈ 270 : léger"], "ra_vm1911", "90 / 0,21 ≈ 428."),
      q("oa10", "sdra", "Que faut-il en plus d'un P/F bas pour parler de SDRA " + P + " ?", ["Un contexte aigu", "Des opacités bilatérales à l'imagerie", "Une hypoxémie non expliquée uniquement par une cause cardiaque"], ["Une fièvre au-dessus de 40 °C", "Un pneumothorax"], "ra_vm1911"),
      q("oa11", "sdra", "Approximation sans gazo selon le CR 19/11/2026 :", ["SpO2/FiO2 (seuil < 350)"], ["SaO2/SpO2", "FR/Vt", "PaCO2/FiO2"], "ra_vm1911"),
      q("oa12", "sdra", "Imagerie du SDRA (cours 2 ventilation 2026) " + P + " :", ["Écho : disparition des lignes A, apparition des lignes B", "Scanner : verre dépoli", "Radio : condensation"], ["Radio normale obligatoire", "Écho : sinusoïde isolée"], "ra_v2026"),
      q("oa13", "sdra", "Combien de critères suffisent selon le cours 2 ventilation 2026 ?", ["2 à 3 (c'est l'accumulation qui compte)"], ["Les 4 obligatoirement", "Un seul suffit toujours", "Aucun, c'est clinique"], "ra_v2026"),
      q("oa14", "sdra", "Traitement médical du SDRA (scaillet) " + P + " :", ["Intubation et PEEP", "Décubitus ventral", "Traitement de la cause"], ["Bulling", "Restriction de l'O2"], "ra_scaillet"),
      q("oa15", "sdra", "Covid sévère : particularité clinique citée par scaillet :", ["Hypoxémie importante parfois sans sensation d'inconfort"], ["Hypercapnie majeure constante", "Bradycardie à 30", "Absence d'atteinte pulmonaire"], "ra_scaillet"),
      q("oa16", "sdra", "Seuil d'ARDS du rapport de stage en réanimation :", ["P/F < 300"], ["P/F < 500", "P/F > 300", "PaO2 < 90"], "ra_alice"),
      q("oa17", "sdra", "Le SDRA a-t-il un signe clinique spécifique ?", ["Non"], ["Oui, l'orthopnée", "Oui, l'hippocratisme", "Oui, le stridor"], "ra_v2026"),

      q("ov1", "vent", "CPAP et VNI : laquelle ventile ?", ["La VNI (2 niveaux de pression)"], ["La CPAP", "Les deux de la même façon", "Aucune"], "ra_cr0110"),
      q("ov2", "vent", "Indications de la CPAP (CR 28/11/2024) " + P + " :", ["Œdème pulmonaire hémodynamique", "Syndrome d'apnées du sommeil", "SDRA sans acidose hypercapnique"], ["Acidose hypercapnique sévère du BPCO"], "ra_cr281124"),
      q("ov3", "vent", "Indication principale de la BiPAP :", ["Acidose hypercapnique"], ["Hypoxémie isolée de l'OAP", "Apnées du sommeil simples", "Pneumothorax non drainé"], "ra_cr281124"),
      q("ov4", "vent", "Gazo pH 7,28, PaCO2 78, PaO2 58, HCO3 33 : choix du cours ?", ["BiPAP"], ["CPAP", "Rien", "Lunettes 1 L/min seules"], "ra_cr281124", "Acidose hypercapnique : il faut ventiler."),
      q("ov5", "vent", "Gazo pH 7,40, PaCO2 55, PaO2 56, HCO3 29 : choix du cours ?", ["CPAP"], ["BiPAP", "Intubation immédiate", "Rien"], "ra_cr281124", "pH normal : pas d'acidose hypercapnique, l'hypoxémie se traite par la CPAP."),
      q("ov6", "vent", "OAP : pH 7,40, PaCO2 45, PaO2 50, SpO2 87 %, TA 160/110. Interface ?", ["CPAP"], ["BiPAP", "Aucune", "Intubation d'emblée"], "ra_recap"),
      q("ov7", "vent", "Bénéfices de la PEEP dans l'OAP (CR 26/09/2024) " + P + " :", ["Chasser l'eau vers le capillaire", "Recruter et oxygéner", "Diminuer le retour veineux et la précharge"], ["Augmenter la postcharge du VG", "Augmenter la PaCO2"], "ra_cr260924"),
      q("ov8", "vent", "Effet hémodynamique de la PEEP :", ["Diminue le retour veineux, la précharge et la TA"], ["Augmente le retour veineux et la TA", "Aucun effet", "Augmente la FC jusqu'à 200"], "ra_v2026"),
      q("ov9", "vent", "On passe la PEEP de 5 à 8 cmH2O : quel paramètre s'améliore, lequel surveiller ?", ["La SpO2 s'améliore ; surveiller la TA"], ["La FR s'améliore ; surveiller la température", "La PaCO2 monte ; surveiller la glycémie", "Rien ne change"], "ra_v2026"),
      q("ov10", "vent", "HTAP, FiO2 80 %, PEEP 5, TA 72/34. Que faire (RECAP) " + P + " ?", ["Ne pas majorer la PEEP", "Majorer la FiO2", "Envisager le décubitus ventral"], ["Monter la PEEP à 15", "Baisser la FiO2"], "ra_recap"),
      q("ov11", "vent", "Pourquoi l'IPAP ne dépasse-t-elle pas 25 cmH2O en VNI ?", ["Seuil d'ouverture des voies digestives : insufflation gastrique, vomissements, broncho-inhalation"], ["Le masque se détache", "La FiO2 baisse", "Le patient s'endort"], "ra_cr281124"),
      q("ov12", "vent", "Masque nasal de CPAP : consigne au patient ?", ["Fermer la bouche et respirer par le nez"], ["Respirer par la bouche", "Parler pendant la séance", "Faire des apnées"], "ra_cr2210"),
      q("ov13", "vent", "En VNI, pourquoi commencer avec des pressions faibles ?", ["Limiter les fuites et améliorer la tolérance"], ["Pour augmenter la PaCO2", "Parce que l'appareil chauffe", "Pour éviter le pneumothorax obligatoire"], "ra_cr0110"),
      q("ov14", "vent", "CPAP utilisée dans l'OAP, plage citée dans le rapport de stage en réa :", ["5 à 12 cmH2O"], ["20 à 30 cmH2O", "0 à 2 cmH2O", "40 cmH2O"], "ra_alice"),
      q("ov15", "vent", "Gazo N°3 du CR 28/11/2024 (pH 7,42, PaCO2 92, HCO3 35) : que penser ?", ["Elle est incohérente : avec ces valeurs, le pH devrait être proche de 7,20"], ["C'est une alcalose respiratoire", "C'est une gazo normale", "C'est un SDRA sévère"], "ra_cr281124", "Henderson-Hasselbalch : 6,1 + log(35 / (0,03 × 92)) = 6,1 + log(12,7) ≈ 7,20."),
      q("ov16", "vent", "Cas mortel du CR 22/10/2026 : BPCO hypotendu (76/32) ventilé avec PEP 10 à 12. Pourquoi est-il décédé ?", ["La PEP a fait chuter le retour veineux, la précharge et la TA"], ["Le Vt était trop petit", "La FiO2 était trop basse", "La FR était trop basse"], "ra_cr2210"),

      q("op1", "protect", "Vt du SDRA :", ["4 à 6 mL/kg de poids idéal"], ["6 à 8 mL/kg de poids réel", "10 à 12 mL/kg", "2 mL/kg"], "ra_vm1911"),
      q("op2", "protect", "FR du SDRA :", ["20 à 25 cpm"], ["8 à 10 cpm", "12 à 18 cpm", "35 à 40 cpm"], "ra_vp1911"),
      q("op3", "protect", "SDRA ventilé à 4 à 6 mL/kg : pourquoi augmenter la FR ?", ["Pour garder une VE d'environ 7 L/min et un pH correct"], ["Pour diminuer la PaO2", "Pour augmenter la Pplat", "Pour réduire la FiO2 à 21 %"], "ra_vm1911"),
      q("op4", "protect", "Pplat maximale :", ["30 cmH2O"], ["15 cmH2O", "40 cmH2O", "Pas de limite"], "ra_vm1911"),
      q("op5", "protect", "Driving pressure maximale :", ["15 cmH2O"], ["30 cmH2O", "5 cmH2O", "25 cmH2O"], "ra_vm1911"),
      q("op6", "protect", "Pplat élevée signifie :", ["Un problème de compliance (poumon raide, SDRA) ou un volume trop grand"], ["Un problème de résistances (tube mordu)", "Une PEEP trop basse", "Une fuite du ballonnet"], "ra_vm1911"),
      q("op7", "protect", "Compliance : formule ?", ["Vt / driving pressure"], ["Driving pressure / Vt", "Vt × FR", "Pplat × PEEP"], "ra_cr260924"),
      q("op8", "protect", "Calcul : Vt 420 mL, driving pressure 25 cmH2O. Compliance ?", ["16,8 mL/cmH2O"], ["105 mL/cmH2O", "445 mL/cmH2O", "10 500 mL/cmH2O"], "ra_v2026", "420 / 25 = 16,8 : compliance très basse, typique du SDRA."),
      q("op9", "protect", "Calcul : Vt 450 mL, Pplat 25, PEEP 5. Compliance ?", ["22,5 mL/cmH2O"], ["18 mL/cmH2O", "90 mL/cmH2O", "75 mL/cmH2O"], "ra_vm1911", "DP = 25 - 5 = 20 ; 450 / 20 = 22,5."),
      q("op10", "protect", "Compliance haute (≈ 200 mL/cmH2O) : chez quel patient ?", ["L'emphysémateux"], ["Le SDRA", "La fibrose", "L'obèse en DD"], "ra_v2026"),
      q("op11", "protect", "Le volotraumatisme se manifeste-t-il cliniquement ?", ["Non, mais il complique le SDRA (et peut l'induire)"], ["Oui, par une douleur thoracique immédiate", "Oui, par de la fièvre", "Oui, par un stridor"], "ra_v2026"),
      q("op12", "protect", "Cas 24/04/2025 : FiO2 100 %, PEEP 14, FR 28. Que traduit ce réglage ?", ["Un patient très hypoxémique qu'on cherche à recruter au maximum"], ["Un patient prêt à être extubé", "Un patient hypercapnique sans hypoxémie", "Un réglage standard d'anesthésie"], "ra_cr240425"),
      q("op13", "protect", "« FR élevée + FiO2 élevée = SDRA sévère (PIF > 300) » : correct ?", ["Non : le SDRA sévère correspond à un P/F < 100 et se calcule avec la PaO2"], ["Oui, c'est la définition de Berlin", "Oui si la FR dépasse 25", "Oui si la PEEP est à 14"], "ra_cr240425"),
      q("op14", "protect", "Ventilation minute de base pour 70 kg de poids idéal à pH normal :", ["≈ 7 L/min (5 à 7)"], ["≈ 1 L/min", "≈ 20 L/min", "≈ 50 L/min"], "ra_vm1911"),
      q("op15", "protect", "Manœuvre de recrutement du cas choc septique 188 kg :", ["PEEP à 30 cmH2O en courtes séances"], ["PEEP à 0", "Vt à 15 mL/kg", "FiO2 à 21 %"], "ra_cr121224"),
      q("op16", "protect", "Risque principal d'une manœuvre de recrutement à haute pression :", ["Barotraumatisme (et hypotension)"], ["Hypothermie", "Hypoglycémie", "Hypercalcémie"], "ra_cr121224"),

      q("ou1", "prone", "Durée du décubitus ventral (CR 12/11/2026) :", ["16 h sur 24"], ["2 h sur 24", "24 h sur 24 pendant 1 mois", "30 minutes"], "ra_cr1211"),
      q("ou2", "prone", "Pourquoi le prone améliore l'oxygénation " + P + " ?", ["En pression positive, l'air va vers les zones de moindre résistance, postérieures", "Les zones postéro-inférieures sont les mieux perfusées"], ["Le diaphragme est plus fort en ventral", "Le cœur pèse moins sur le foie"], "ra_cr240425"),
      q("ou3", "prone", "Rôle du kiné dans le retournement (CR 21/11/2024) :", ["Gérer l'épaule (risque de luxation et d'atteinte du plexus brachial)"], ["Tenir le tube", "Gérer la sonde urinaire seule", "Régler le ventilateur"], "ra_cr211124"),
      q("ou4", "prone", "Qui tient le tube et ne le lâche jamais ?", ["Le médecin à la tête"], ["Le kiné à l'épaule", "Personne", "L'aide-soignant aux pieds"], "ra_cr211124"),
      q("ou5", "prone", "Combien de personnes dans le protocole « comme au covid » ?", ["5"], ["2", "3", "8"], "ra_cr211124"),
      q("ou6", "prone", "Préparation du matériel " + P + " :", ["Sonde urinaire vers les pieds", "Voie centrale et sonde naso-gastrique vers la tête", "Retirer les électrodes"], ["Débrancher le ventilateur pendant le retournement"], "ra_cr211124"),
      q("ou7", "prone", "Position des MS en ventral :", ["Position du crawl / du nageur"], ["Les deux bras au-dessus de la tête tendus", "Bras croisés sous le thorax", "Bras en abduction à 120° fixés"], "ra_cr240425"),
      q("ou8", "prone", "Tous les combien changer la position de la tête et des bras ?", ["Toutes les 2 heures environ (2 à 3 h selon les notes)"], ["Toutes les 10 minutes", "Une fois par semaine", "Jamais"], "ra_cr211124"),
      q("ou9", "prone", "Retour en DD : où placer la main du patient pour protéger l'épaule ?", ["Sur son sexe"], ["Au-dessus de la tête", "Derrière le dos", "Sur le front"], "ra_lise2103"),
      q("ou10", "prone", "Effets secondaires du prone " + P + " :", ["Œdème de la face et de la tête", "Escarres (dont buccale par le tube)", "Luxation d'épaule"], ["Pneumothorax systématique", "Hypoglycémie"], "ra_cr1211"),
      q("ou11", "prone", "Que vérifier après la mise en ventral ?", ["La pression du ballonnet"], ["La glycémie capillaire", "Le réflexe rotulien", "La spirométrie"], "ra_cr211124"),
      q("ou12", "prone", "Patient hypoxique à FiO2 100 % avec SpO2 85 % (RECAP) :", ["Prone position"], ["Baisser la FiO2", "Extuber", "Mettre en Trendelenburg"], "ra_recap"),
      q("ou13", "prone", "Le kiné mobilise-t-il le patient en prone ?", ["Non, on ne les mobilise pas en prone (installation et prévention)"], ["Oui, renforcement actif", "Oui, marche", "Oui, AFE rapides"], "ra_lise2103"),
      q("ou14", "prone", "Le patient en prone est souvent curarisé : conséquence ?", ["Aucune protection active : risque accru d'escarres et de luxation"], ["Il peut aider au retournement", "Il n'a plus besoin de sédation", "Le prone est contre-indiqué"], "ra_cr1211"),

      q("oan1", "anam", "Mme D. : paramètres vitaux " + P + " :", ["SpO2 88 %", "FC 115 bpm", "FR 24 cpm"], ["TA 76/32", "Température 39,6 °C"], "ra_cr2210"),
      q("oan2", "anam", "Mme D. : O2 au constat ?", ["Lunettes 2 L/min"], ["Masque réservoir 15 L/min", "Optiflow 60 L/min", "Intubée"], "ra_cr2210"),
      q("oan3", "anam", "Mme D. : auscultation ?", ["Hypoventilation à gauche, encombrement à droite"], ["Normale", "Sibilances diffuses", "Abolition bilatérale"], "ra_cr2210"),
      q("oan4", "anam", "Échelle de dyspnée chronique selon le CR 22/10/2026 :", ["Sadoul"], ["Borg", "Glasgow", "Tinetti"], "ra_cr2210", "Sadoul pour la dyspnée chronique, Borg pour l'aigu."),
      q("oan5", "anam", "Échelle de dyspnée en aigu selon le CR 22/10/2026 :", ["Borg"], ["Sadoul", "MRC-SS", "Berg"], "ra_cr2210"),
      q("oan6", "anam", "Mme D. : antécédents " + P + " :", ["2 prothèses mitrales et pacemaker", "Asthme", "Septicémie à streptocoque avec endocardite"], ["BPCO GOLD 4", "Tabagisme actif"], "ra_cr2210"),
      q("oan7", "anam", "Où peut-on poser une voie centrale (CR 22/10/2026) " + P + " ?", ["Veine jugulaire", "Veine sous-clavière", "Veine fémorale"], ["Artère radiale"], "ra_cr2210"),
      q("oan8", "anam", "Mme D. : bilan articulaire ?", ["Non, pas nécessaire dans le contexte respi"], ["Oui, des 4 membres", "Oui, de la PTH en priorité", "Oui, goniométrie complète"], "ra_cr2210"),
      q("oan9", "anam", "Mme D. : force du quadriceps et du triceps sural :", ["4/5"], ["0/5", "2/5", "5/5"], "ra_cr2210"),
      q("oan10", "anam", "Mme D. : facteur qui soulage la dyspnée ?", ["Être debout ou assise (dort au fauteuil)"], ["Être couchée à plat", "Le froid", "Parler"], "ra_cr2210"),
      q("oan11", "anam", "Mme D. : dyspnée cotée :", ["4/10"], ["9/10", "0/10", "10/10"], "ra_cr2210"),
      q("oan12", "anam", "Mme D. : lieu de vie ?", ["Maison de repos"], ["Seule à domicile avec étage", "Chez sa fille", "SDF"], "ra_cr2210"),
      q("oan13", "anam", "« Détresse respiratoire (ARDS) pour OAP » : que retenir ?", ["Le SDRA exclut un œdème purement cardiogénique : c'est une détresse sur OAP hémodynamique"], ["OAP et SDRA sont synonymes", "Tout OAP est un SDRA sévère", "Le SDRA est toujours cardiaque"], "ra_cr2210"),

      q("ot1", "ttt", "Patient en OAP en DD en détresse : premier geste kiné ?", ["Le mettre assis / semi-assis"], ["Le mettre à plat", "Le mettre en Trendelenburg", "Lui faire faire du bulling"], "ra_cr130225"),
      q("ot2", "ttt", "Conduite en urgence dans l'OAPH " + P + " :", ["Prendre SpO2 et TA", "Prévenir le médecin", "CPAP"], ["Désencombrement manuel intensif", "Retirer l'O2"], "ra_cr130225"),
      q("ot3", "ttt", "Traitement médical classique de l'OAPH :", ["Diurétiques (Lasix)"], ["Remplissage par 2 L de sérum", "Vasopresseurs pour faire monter la TA", "Mucolytiques"], "ra_cr281124"),
      q("ot4", "ttt", "« Vasopresseurs pour calmer l'HTA » (CR 22/10/2026) : correct ?", ["Non, un vasopresseur augmente la TA ; on donne des antihypertenseurs / vasodilatateurs"], ["Oui, c'est leur rôle", "Oui, la noradrénaline baisse la TA", "Peu importe"], "ra_cr2210"),
      q("ot5", "ttt", "Patient en OAP, TA 160/110 : faut-il des diurétiques ?", ["Oui, selon la prescription médicale : l'OAP avec HTA est une indication classique"], ["Non, car la tension est « normale »", "Non, jamais en OAP", "Uniquement si la TA est à 80/40"], "ra_recap", "Le RECAP dit « pas de diurétiques car tension normale » : 160/110 n'est pas une tension normale (voir REMARQUES)."),
      q("ot6", "ttt", "Peut-on désencombrer l'eau alvéolaire de l'OAP par des techniques manuelles ?", ["Non, le kiné ne peut presque rien faire dessus"], ["Oui, par AFE rapides", "Oui, par ELTGOL", "Oui, par aspiration nasale"], "ra_cr281124"),
      q("ot7", "ttt", "ELTGOL chez un patient en décompensation cardiaque :", ["Contre-indiqué (décubitus latéral)"], ["Indication de choix", "Sans risque", "Obligatoire"], "ra_lise2103"),
      q("ot8", "ttt", "Selon la FICHE RESPI, quand passer à la CPAP ?", ["Si le patient est déjà à 15 L/min d'O2"], ["Dès 1 L/min", "Jamais", "Seulement s'il est hypercapnique"], "ra_fiche"),
      q("ot9", "ttt", "Patient en OAP très paniqué : que faire en plus de la CPAP ?", ["Le calmer, le rassurer"], ["L'ignorer", "Le laisser seul", "Lui demander de courir"], "ra_cr2210"),
      q("ot10", "ttt", "BPCO aux urgences à 85 % sous 6 L, il a glissé dans le lit. Premier geste ?", ["Le réinstaller"], ["L'intuber", "Monter l'O2 à 15 L sans bouger", "Faire une spirométrie"], "ra_cr200225"),
      q("ot11", "ttt", "Hypoventilation base droite : quelle position ?", ["DL gauche ou DL droit : les deux se justifient (aération ou ventilation)"], ["Uniquement DD à plat", "Trendelenburg", "Aucune"], "ra_cr200225"),
      q("ot12", "ttt", "Objectif long terme réaliste pour Mme D. :", ["Retour en maison de repos avec transferts et quelques pas"], ["Reprise de la course à pied", "Retour au travail", "Aucun objectif"], "ra_cr2210"),
      q("ot13", "ttt", "Semi-assis ou le plus vertical possible si orthopnée majeure ?", ["Le plus vertical possible (orthopnée +++)"], ["À plat", "Tête en bas", "Décubitus ventral"], "ra_recap"),

      q("oq1", "pieges", "ROX index : formule ?", ["(SpO2/FiO2) / FR"], ["FR / (SpO2 × FiO2)", "PaO2 / FiO2", "Vt / DP"], "ra_lise2103"),
      q("oq2", "pieges", "ROX index en faveur de l'intubation :", ["< 4,88"], ["> 10", "> 4,88", "= 1"], "ra_lise2103"),
      q("oq3", "pieges", "Le ROX index suffit-il pour décider l'intubation ?", ["Non, il faut aussi la clinique"], ["Oui, toujours", "Oui si FR > 20", "Oui si SpO2 < 95 %"], "ra_lise2103"),
      q("oq4", "pieges", "Après la saturation, que ne faut-il jamais oublier de demander ?", ["La quantité d'O2 administrée (débit ou FiO2)"], ["La couleur du masque", "L'heure du repas", "Le poids des draps"], "ra_cr1211"),
      q("oq5", "pieges", "Red flags pendant une CPAP " + P + " :", ["SpO2 qui chute malgré l'O2 maximal", "TA qui s'effondre", "GCS qui baisse"], ["Patient qui dit se sentir mieux", "FR qui passe de 28 à 20"], "ra_cr2210"),
      q("oq6", "pieges", "Pourquoi trop de pression positive peut nuire ?", ["Elle peut abîmer des alvéoles fragiles et faire baisser la TA"], ["Elle donne de la fièvre", "Elle augmente la glycémie", "Elle n'a aucun risque"], "ra_geria")
    ],
    patients: [
      { id: "ra_po1", nom: "Mme D., 82 ans · OAP sur poussée hypertensive après ETO (CR 22/10/2026)", origine: "cours", src: "ra_cr2210", desc: "SI depuis le 20/10, lunettes 2 L/min, SpO2 88 %, FC 115, FR 24, TA 136/82, orthopnée, hypoventilation G et encombrement D, voie centrale, cathéter artériel, sonde urinaire, chaise roulante.", attrs: { o2: "lunettes", dyspnee: true, anxiete: true, aide: "fauteuil", cicatrices: [{ zone: "thorax", recent: false, horiz: false, long: 12, note: "sternotomie ancienne probable (2 prothèses mitrales), non décrite dans le CR" }] } },
      { id: "ra_po2", nom: "Dame 74 ans · récidive d'OAP sur pic hypertensif après extubation (CR 26/09/2024)", origine: "cours", src: "ra_cr260924", desc: "OAP, intubée puis extubée mardi, pic hypertensif hier, très agitée.", attrs: { o2: "vni", dyspnee: true, anxiete: true } },
      { id: "ra_po3", nom: "Patient en détresse · OAP, pH 7,40, PaCO2 45, PaO2 50, TA 160/110 (RECAP)", origine: "cours", src: "ra_recap", desc: "Détresse respiratoire, encombré sans expectoration, FC 110, SpO2 87 %, couché en DD.", attrs: { o2: "masque", dyspnee: true, tirage: true } },
      { id: "ra_po4", nom: "Patient en réa · OAP sur remplissage après coronarographie (CR 20/02/2025)", origine: "cours", src: "ra_cr200225", desc: "1,5 L de sérum physiologique, FC 130, FR 29, SpO2 80 % au masque réservoir 15 L/min, encombré, toux efficace sans rien ramener, TA 150/85, très angoissé.", attrs: { o2: "reservoir", dyspnee: true, anxiete: true, tirage: true } },
      { id: "ra_po5", nom: "Patient intubé curarisé en décubitus ventral · SDRA (CR 21/11/2024 et 24/04/2025)", origine: "cours", src: "ra_cr240425", desc: "FiO2 100 %, Vt 420 mL, FR 28, PEEP 14, curarisé, en prone 16 h sur 24, position du nageur.", attrs: { intube: true, oedeme: ["tete"], escarre: ["tete"] } },
      { id: "ra_po6", nom: "Patient HTAP · FiO2 80 %, PEEP 5, TA 72/34, GCS 8 (RECAP, cas 05/12/2024)", origine: "cours", src: "ra_recap", desc: "pH 7,26, PaCO2 78, PaO2 54, SaO2 80 %, FC 120, SpO2 93 %, T° 38 °C.", attrs: { intube: true, cyanose: true, oedeme: ["chevilleD", "chevilleG"] } }
    ],
    cas: [
      { id: "ra_co1", origine: "cours", src: ["ra_cr2210"], patient: "ra_po1", titre: "Mme D., 82 ans : OAP / « ARDS » sur poussée hypertensive", fiche: "Mme D., née le 23/11/43 (82 ans), hospitalisée en SI depuis le 20/10. Motif : détresse respiratoire (ARDS) pour OAP sur poussée hypertensive. Réalise l'anamnèse, les bilans et le traitement.",
        etapes: [
          { type: "anamnese", titre: "Anamnèse", consigne: "Choisis les questions à poser, dans l'ordre.", items: [
            { q: "Histoire de la pathologie ?", r: "1er OAP avec passage à Jolimont (02/10), gériatrie le 13/10, récidive le 20/10 après une ETO.", p: 1 },
            { q: "Antécédents ?", r: "Décompensation cardiaque (FE défaillante), cholécystectomie, 2 prothèses mitrales, pacemaker, asthme, PTH D, septicémie à streptocoque avec endocardite.", p: 1 },
            { q: "Médication ?", r: "Antihypertenseur arrêté 3 jours avant l'ETO, puffs respiratoires.", p: 1 },
            { q: "Examens complémentaires ?", r: "Radio, ETO et échographie cardiaque, gazométrie.", p: 1 },
            { q: "BMI ?", r: "1m60 pour 85 kg.", p: 2 },
            { q: "Hygiène de vie ?", r: "Pas d'alcool, pas de tabac, sommeil OK.", p: 2 },
            { q: "Autonomie ?", r: "Se met debout et fait quelques pas en se tenant ; chaise roulante.", p: 1 },
            { q: "Habitation ?", r: "Maison de repos.", p: 2 },
            { q: "Quel est son plat préféré ?", r: "Inutile.", p: 3 }
          ] },
          { type: "bilans", titre: "Bilans", consigne: "Choisis les bilans à réaliser, dans l'ordre.", ordre: ["Constat d'attitude", "Paramètres vitaux", "Dyspnée", "Auscultation", "Toux et pattern respiratoire", "Cutané trophique", "Psycho-cognitif", "Musculaire (quadriceps, triceps sural)"], items: [
            { b: "Constat d'attitude", r: "Au lit, chaise roulante, lunettes 2 L/min, sonde urinaire, cathéter artériel, voie centrale.", ok: true },
            { b: "Paramètres vitaux", r: "SpO2 88 %, FC 115, FR 24, TA 136/82.", ok: true },
            { b: "Dyspnée", r: "Sadoul (chronique) ou Borg (aigu) ; 4/10 ; mieux debout ou assise (orthopnée).", ok: true },
            { b: "Auscultation", r: "Hypoventilation à gauche, encombrement à droite.", ok: true },
            { b: "Toux et pattern respiratoire", r: "Efficacité, expectoration (couleur, consistance), sèche ou grasse ; pas de signe de détresse.", ok: true },
            { b: "Cutané trophique", r: "Peau fine, blanche, pas d'œdème flagrant.", ok: true },
            { b: "Psycho-cognitif", r: "Orientée dans le temps et l'espace.", ok: true },
            { b: "Musculaire (quadriceps, triceps sural)", r: "4/5, pousse sur ses MI avec léger appui.", ok: true },
            { b: "Bilan articulaire", r: "Pas besoin dans le contexte respi.", ok: false }
          ] },
          { type: "choix", titre: "Traitement", consigne: "Coche ce qui est juste.", src: "ra_cr2210", items: [
            { t: "CPAP (masque nasal, bouche fermée) pour chasser l'eau vers les capillaires", ok: true },
            { t: "Verticaliser", ok: true }, { t: "Calmer la patiente", ok: true },
            { t: "Médical : diurétique (Lasix) et traitement de l'HTA", ok: true },
            { t: "Désencombrer l'eau alvéolaire par AFE", ok: false, why: "L'eau est alvéolaire : c'est la pression positive et les diurétiques qui agissent." },
            { t: "Donner des vasopresseurs pour calmer l'HTA", ok: false, why: "Erreur du support : un vasopresseur fait monter la TA." }
          ] },
          { type: "lecture", titre: "Correction des profs", html: "<p>Physiopathologie : choc hypertensif, vasoconstriction périphérique, résistances au VG, le sang remonte jusqu'aux poumons ; au-delà de ~30 mmHg dans la petite circulation (normale 15 mmHg), le plasma diffuse dans l'alvéole. L'HTAP fait souffrir le cœur droit (OMI). Le NO inhalé pourrait diminuer l'HTAP. Traitement de choix en détresse : CPAP, verticaliser, calmer ; médical : diurétique pour « vider » la patiente.</p>" + W("Le terme ARDS est discutable pour un OAP cardiogénique ; et « vasopresseur pour calmer l'HTA » est une erreur. Voir REMARQUES.") }
        ] },
      { id: "ra_co2", origine: "cours", src: ["ra_cr260924"], patient: "ra_po2", titre: "Trois OAP du CR 26/09/2024 : pic hypertensif, VG défaillant, OAP intubé qui ne remonte pas", fiche: "Cas 1 : dame 74 ans, OAP, intubée puis extubée mardi, hier pic hypertensif, très agitée. Cas 2 : Mr X, OAP sans pic de tension. Cas 3 : OAP intubé à FiO2 100 % qui ne dépasse pas 80 % de SpO2.",
        etapes: [
          { type: "choix", titre: "Mécanismes", consigne: "Coche les explications justes.", src: "ra_cr260924", items: [
            { t: "Cas 1 : vaisseaux aortiques vasoconstrictés, la pression monte dans le VG, l'OG, les VP, l'eau sort dans le poumon", ok: true },
            { t: "Cas 2 : le VG ne pompe pas correctement (VES diminué), même cascade", ok: true },
            { t: "Cas 3 : penser à un épanchement pleural, visible à l'écho latérale, mieux en postérieur", ok: true },
            { t: "Cas 2 : c'est forcément une pneumonie", ok: false, why: "Pas de contexte infectieux ; c'est une défaillance de pompe." }
          ] },
          { type: "choix", titre: "Pourquoi la PEEP aide", consigne: "Coche les effets cités.", src: "ra_cr260924", items: [
            { t: "Évacuer l'eau vers le capillaire", ok: true }, { t: "Recruter, oxygéner", ok: true }, { t: "Diminuer la précharge et le retour veineux", ok: true }, { t: "Diminuer la postcharge", ok: true },
            { t: "Augmenter la volémie", ok: false, why: "Elle diminue le retour veineux." }
          ] },
          { type: "lecture", titre: "Correction", html: "<p>OAPH = décompensation du VG ; signe clinique : dyspnée majorée en DD, le semi-assis la diminue ; diurétiques pour diminuer l'œdème. L'épanchement est mieux vu en postérieur car le poumon descend plus bas en arrière.</p>" }
        ] },
      { id: "ra_co3", origine: "cours", src: ["ra_recap"], patient: "ra_po3", titre: "Détresse respiratoire, encombré sans expectoration, TA 160/110", fiche: "Patient en détresse respiratoire, encombré sans expectoration. pH 7,40, PaCO2 45, PaO2 50, SaO2 85 %, HCO3 OK, FC 110, TA 160/110, SpO2 87 %. Il est en DD.",
        etapes: [
          { type: "choix", titre: "Que fais-tu ?", consigne: "Coche ce qui est juste.", src: "ra_recap", items: [
            { t: "Pas de longue anamnèse : situation urgente", ok: true },
            { t: "Hypothèse : OAP (hypoxémie avec pH et PaCO2 normaux)", ok: true },
            { t: "L'asseoir, semi-assis si besoin, plus vertical si orthopnée majeure", ok: true },
            { t: "CPAP plutôt que VNI (pas d'acidose hypercapnique)", ok: true },
            { t: "Prévenir le médecin (diurétiques selon prescription)", ok: true },
            { t: "BiPAP pour faire baisser la PaCO2", ok: false, why: "La PaCO2 est normale." }
          ] },
          { type: "lecture", titre: "Correction", html: "<p>OAP probable : hypoxémie mais pH et PaCO2 normaux, donc CPAP et pas VNI.</p>" + W("Le RECAP ajoute « pas de diurétiques car tension normale » : 160/110 n'est pas normal et l'OAP hypertensif est une indication classique des diurétiques (décision médicale). Voir REMARQUES.") }
        ] },
      { id: "ra_co4", origine: "cours", src: ["ra_cr200225"], patient: "ra_po4", titre: "OAP sur remplissage après coronarographie", fiche: "Patient en réanimation au retour de coronarographie : désaturation à 80 % et hypotension, transfusé de 1,5 L de sérum physiologique. FC 130, FR 29, SpO2 80 % au masque réservoir 15 L/min. Encombré, toux efficace qui ne ramène rien, TA 150/85, très angoissé.",
        etapes: [
          { type: "choix", titre: "Analyse et traitement", consigne: "Coche ce qui est juste.", src: "ra_cr200225", items: [
            { t: "15 L/min est le maximum du masque réservoir", ok: true },
            { t: "OAP à cause du remplissage", ok: true },
            { t: "CPAP pour refouler l'eau dans le réseau sanguin", ok: true },
            { t: "Diurétiques (prescription médicale)", ok: true },
            { t: "Rassurer ce patient très angoissé", ok: true },
            { t: "Désencombrement manuel prolongé", ok: false, why: "La toux est efficace et ne ramène rien : encombrement alvéolaire." }
          ] },
          { type: "lecture", titre: "Correction", html: "<p>Il fait un OAP à cause du remplissage : CPAP et diurétiques. Scope : ne pas croire que toutes les alarmes sont des artéfacts ; comparer la courbe de FC et celle de TA (régularité, concordance) ; en cas de vraie pause, le patient perd en vigilance.</p>" }
        ] },
      { id: "ra_co5", origine: "cours", src: ["ra_cr211124", "ra_cr240425", "ra_recap"], patient: "ra_po5", titre: "Hypoxémie réfractaire : mise en décubitus ventral", fiche: "Patient intubé, sédaté, curarisé, hypoxique avec FiO2 100 % et SpO2 85 %. Réglages : Vt 420 mL, FR 28, PEEP 14, I/E 1/2. Organise la mise en prone.",
        etapes: [
          { type: "bilans", titre: "Ordre du protocole", consigne: "Remets les étapes dans l'ordre.", ordre: ["Répartir 5 personnes (médecin au tube, kiné à l'épaule, 2 de chaque côté) avec un team leader", "Préparer le matériel (sonde urinaire aux pieds, voie centrale et SNG vers la tête, électrodes)", "Ajuster le lit et décaler le patient", "Main sous le corps, passage en latéral", "Le kiné gère l'épaule, passage en ventral", "Installation en position du nageur, coussins, ballonnet"], items: [
            { b: "Répartir 5 personnes (médecin au tube, kiné à l'épaule, 2 de chaque côté) avec un team leader", r: "Le médecin ne lâche jamais le tube.", ok: true },
            { b: "Préparer le matériel (sonde urinaire aux pieds, voie centrale et SNG vers la tête, électrodes)", r: "Rien ne doit passer sous le corps.", ok: true },
            { b: "Ajuster le lit et décaler le patient", r: "« 1, 2, 3 ».", ok: true },
            { b: "Main sous le corps, passage en latéral", r: "Main du côté où l'on tourne sur les fesses.", ok: true },
            { b: "Le kiné gère l'épaule, passage en ventral", r: "Évite la luxation et l'étirement du plexus brachial.", ok: true },
            { b: "Installation en position du nageur, coussins, ballonnet", r: "Tête et bras changés toutes les 2 à 3 h ; surveiller les escarres et l'œdème de la face.", ok: true },
            { b: "Mobiliser activement le patient en prone", r: "On ne les mobilise pas en prone.", ok: false }
          ] },
          { type: "choix", titre: "Pourquoi le prone", consigne: "Coche les justifications.", src: "ra_cr240425", items: [
            { t: "En pression positive, l'air va vers les zones de moindre résistance (postérieures en ventral)", ok: true },
            { t: "Les zones postéro-inférieures sont les mieux perfusées : meilleur V/Q", ok: true },
            { t: "Au moins 16 h sur 24", ok: true },
            { t: "Pour faciliter le désencombrement manuel par AFE", ok: false, why: "Ce n'est pas le but ; on ne mobilise pas en prone." }
          ] },
          { type: "lecture", titre: "Correction", html: "<p>Attention en prone avec un patient curarisé : escarres aux points d'appui (le kiné tourne la tête toutes les 3 h au CR 24/04/2025), luxation d'épaule pendant les transferts, plexus brachial (position du nageur). Retour en DD avec la même organisation, main du patient sur son sexe.</p>" }
        ] },
      { id: "ra_co6", origine: "cours", src: ["ra_recap"], patient: "ra_po6", titre: "HTAP en ventilation : faut-il monter la PEEP ?", fiche: "Patient avec HTAP, FiO2 80 %, PEEP 5 cmH2O. pH 7,26, PaCO2 78, PaO2 54, SaO2 80 %, HCO3 32. FC 120, TA 72/34, SpO2 93 %, T° 38 °C, GCS 8/15. Que faire en urgence ?",
        etapes: [
          { type: "choix", titre: "Décision", consigne: "Coche ce qui est juste.", src: "ra_recap", items: [
            { t: "Ne pas majorer la PEEP : l'alvéole gonflée comprimerait encore le capillaire et abîmerait le cœur droit", ok: true },
            { t: "Majorer la FiO2", ok: true },
            { t: "Envisager le décubitus ventral pour améliorer le V/Q", ok: true },
            { t: "Monter la PEEP à 15 pour recruter", ok: false, why: "Hypotension et HTAP : aggrave le cœur droit et la TA." }
          ] },
          { type: "lecture", titre: "Correction", html: "<p>Ce patient est en constriction capillaire. Avec une TA à 72/34, toute pression positive supplémentaire diminue encore le retour veineux. On joue sur la FiO2 et la position.</p>" }
        ] },
      { id: "ra_co7", origine: "cours", src: ["ra_cr281124"], patient: "ra_po3", titre: "Trois gazométries : CPAP, BiPAP ou rien ?", fiche: "Gazo 1 : pH 7,28, PaCO2 78, PaO2 58, HCO3 33. Gazo 2 : pH 7,40, PaCO2 55, PaO2 56, HCO3 29. Gazo 3 : pH 7,42, PaCO2 92, PaO2 88, HCO3 35.",
        etapes: [
          { type: "choix", titre: "Associations", consigne: "Coche les décisions du cours.", src: "ra_cr281124", items: [
            { t: "Gazo 1 : acidose hypercapnique, BiPAP", ok: true },
            { t: "Gazo 2 : hypoxémie sans acidose, CPAP", ok: true },
            { t: "Gazo 3 : présentée comme un BPCO qui compense, on ne fait rien", ok: true },
            { t: "Gazo 2 : BiPAP car PaCO2 à 55", ok: false, why: "Le pH est normal : pas d'acidose hypercapnique." }
          ] },
          { type: "lecture", titre: "Correction", html: "<p>BiPAP si acidose hypercapnique ; CPAP si hypoxémie sans acidose.</p>" + W("La gazo 3 est incohérente (Henderson-Hasselbalch donne ≈ 7,20 avec PaCO2 92 et HCO3 35). Et le CR emploie « SDRA » pour ces hypoxémies : on ne peut pas parler de SDRA sans contexte, imagerie et P/F. Voir REMARQUES.") }
        ] }
    ]
  };

  /* ===================== FICHE 3 : PNEUMONIES, INHALATION, SEPSIS, COVID ===================== */
  const pneumo = {
    id: "ra_pneumo", cell: "respi", titre: "Pneumonies et infections respiratoires aiguës (communautaire, inhalation, sous ventilateur, sepsis, COVID et COVID long)", court: "Pneumonie / COVID",
    statut: "Contenu tiré des notes 2024-25 (pneumonie 43 ans, fausse route 24 ans), des notes de l'année antérieure (PFLA et choc anaphylactique, oncologie en choc septique, détresse 60 ans), des CR 2026-27 (bronchophonie, steak syndrome), de PATHO, scaillet, Examens-bilans, de la synthèse Coronavirus, de la fiche fullphysio Covid long et de rapports de stage. La BPCO et les techniques de désencombrement détaillées sont dans leurs fiches propres.",
    resume: [
      "Le poumon est normalement <b>stérile</b> : la pneumonie survient quand les défenses baissent et que des germes (bouche, fausse route, sepsis) arrivent dans l'alvéole.",
      "<b>Pneumonie typique</b> (pneumocoque) : début brutal, frisson solennel, toux sèche puis grasse, douleur pleurale, foyer localisé avec râles crépitants, matité, souffle tubaire ; amoxicilline, vaccin. <b>Atypique</b> (mycoplasme, chlamydia, légionelle) : début insidieux, infiltrat diffus, pénicilline inefficace.",
      "À l'auscultation, une pneumonie sans sécrétion donne surtout une <b>hypoventilation</b> en regard du foyer ; la <b>bronchophonie</b> (« 33 ») est entendue très fort ; l'EP en base droite garde un murmure vésiculaire normal (c'est la perfusion qui est atteinte).",
      "Critères d'hospitalisation (PATHO) : FR &gt; 30, FC &gt; 120, TAS basse (&lt; 90), choc (marbrures, coma).",
      "<b>qSOFA</b> : PAS ≤ 100 mmHg, FR &gt; 22, confusion (GCS &lt; 15) ; 2 critères = mauvais pronostic. <b>Choc septique</b> = sepsis + vasopresseurs pour PAM ≥ 65 + lactates &gt; 2 mmol/L malgré remplissage. Marbrures, pieds violacés sous noradrénaline.",
      "<b>Fausse route / inhalation</b> (steak syndrome, nuggets) : encombrement massif, sécrétions purulentes, hypoxémie et hypercapnie ; urgence : auscultation, désencombrement, aspiration, BiPAP si acidose hypercapnique ; rechercher le trouble de déglutition (neuro).",
      "<b>Choc anaphylactique</b> à un antibiotique : désaturation brutale avec bruit aigu inspiratoire (<b>stridor</b>, inversion I/E), œdème de Quincke : intubation (tube plus étroit).",
      "<b>VAP</b> (pneumonie acquise sous ventilateur) : tête de lit ≥ 30°, ballonnet à 20-30 cmH2O contrôlé au manomètre, pas de pression abdominale chez l'intubé, soins et aspirations de bouche, aspiration sous-glottique, hygiène.",
      "Traitement kiné : surveillance et auscultation régulière, techniques inspiratoires (spirométrie, EDIC poumon atteint en supra-latéral), <b>désencombrement si phase sécrétoire</b>, verticalisation, O2 et escalade (lunettes, masque, réservoir, haut débit, CPAP) ; ROX &lt; 4,88 = intubation à discuter.",
      "<b>COVID</b> : 80 % de formes légères, 20 % sévères (15 % O2 à l'hôpital, 5 % USI) ; en réa, revalidation comme un SDRA ; red flags : FR &gt; 22, SpO2 &lt; 90 %, chute de SpO2 &gt; 4 % à l'effort.",
      "<b>COVID long</b> (&gt; 4 semaines) : SpO2 &lt; 96 % au repos = référer ; 1 min Sit-to-Stand ; reprise progressive par phases guidées par la perception de l'effort (Borg RPE 6-20)."
    ],
    pro: [
      { id: "def", titre: "1. Définitions et classification des infections respiratoires", src: ["ra_patho", "ra_vp1911", "ra_cr191224", "ra_bilans"], html:
        `${T([
          ["Bronchite aiguë", "Virale dans 70 % des cas, guérit en 7 à 10 jours, pas d'antibiotique."],
          ["Trachéobronchite aiguë", "Inflammation aiguë des VA inférieures qui épargne l'alvéole. Toux sèche ; des sécrétions sales, purulentes, vertes ne sont pas forcément bactériennes (le pus est une stase de globules blancs morts). T° rarement élevée. Râles bronchiques mobilisables à la toux, pas de foyer auscultatoire (infection diffuse de l'arbre bronchique)."],
          ["Pneumonie aiguë communautaire (extra-hospitalière)", "Acquise chez l'individu lambda. Le poumon est stérile ; un affaiblissement momentané des défenses laisse arriver des pathogènes de la bouche ou d'ailleurs (fausse route, sepsis). Virale ou bactérienne ; potentiellement grave chez le BPCO, l'immunodéprimé, le plus de 80 ans, en USI."],
          ["Pneumonie typique (pneumocoque)", "Début brutal, frisson solennel, toux sèche puis grasse, douleur pleurale, confusion chez le sujet âgé. Foyer localisé, râles crépitants (micro-bulles dans le liquide alvéolaire), matité, souffle tubaire (le liquide transmet mieux le son), frottements pleuraux si la plèvre est irritée. Condensation lobaire. Traitement : amoxicilline ; vaccin (plus de 65 ans, comorbidités, asplénie)."],
          ["Pneumonie atypique", "Pénicilline sans effet ; T° qui n'augmente pas brutalement ; pas de foyer, infiltrat diffus bilatéral. Mycoplasme (sujet jeune, toux non productive presque invalidante, douleurs rétrosternales, début insidieux descendant, signes cutanés et digestifs) ; chlamydia (oiseaux, multiples petits foyers non lobaires) ; légionellose (air conditionné, douches, robinets ; pneumonie sévère multifocale)."],
          ["Pneumonie à abcès anaérobie", "Flore buccale dans le poumon (dents en mauvais état, coma, alcool, micro-inhalations) ; nécrose, abcédation, vomique : le patient expectore beaucoup."],
          ["Pneumonie d'inhalation (fausse route)", "« Steak syndrome » = pneumopathie de déglutition (CR 19/11/2026) ; fréquente après AVC (CR 19/12/2024 : surinfections par fausses déglutitions)."],
          ["Pneumonie nosocomiale / sous ventilateur (VAP)", "Complication de l'intubation : reflux gastrique et salive qui passent le long du ballonnet, surtout en DD avec sonde gastrique (chapitre 5)."]
        ], ["Entité", "Ce que dit le cours"])}
        <p><b>Diagnostic différentiel (PATHO) :</b> beaucoup de maladies associent infiltrat, fièvre, toux et dyspnée : embolie et infarctus pulmonaires, œdème pulmonaire (plus rarement fébrile).</p>
        <p><b>Facteurs de gravité :</b> âge &gt; 65 ans, dénutrition, splénectomie, immunodéficience, pathologie pulmonaire (BPCO, muco, asthme), pathologie non pulmonaire (diabète, cardiopathie, insuffisance rénale : les risques les plus importants).</p>` },

      { id: "signes", titre: "2. Signes, auscultation et examens", src: ["ra_patho", "ra_cr130225", "ra_cr1211", "ra_lise2103", "ra_cr051224", "ra_repsi"], html:
        `<p><b>Clinique :</b> début ORL, hyperthermie, altération de l'état général, frissons, toux et crachats verts, douleur thoracique, dyspnée.</p>
        <p><b>Auscultation (CR 13/02/2025) :</b> la normale est le murmure vésiculaire ; on cherche un élément pathologique (crépitants, sibilants / wheezing audibles à distance).</p>
        <ul>
          <li>Pneumonie <b>sans sécrétion</b> : plutôt une <b>hypoventilation</b> (diminution du murmure vésiculaire en regard du foyer).</li>
          <li>Embolie pulmonaire en base droite : c'est la perfusion qui est atteinte, la ventilation se fait : murmure vésiculaire normal.</li>
          <li>Méthode : comparer les deux côtés, repérer une diminution, identifier le type de bruit, désencombrer si bruit liquidien, <b>réausculter</b> pour vérifier l'efficacité.</li>
          <li><b>Bronchophonie :</b> faire dire « 33 » : on l'entend très fort en regard d'une pneumonie (CR 12/11/2026).</li>
        </ul>
        <p><b>Radio :</b> condensation (zone blanche) ; la pneumonie franche lobaire aiguë (PFLA) apparaît comme un <b>triangle blanc</b> dans un lobe (notes 21/03), des « nuages blancs » (CR 05/12/2024).</p>
        <p><b>Biologie :</b> gazométrie, NFS, <b>CRP</b> (452 mg/L dans le cas en choc septique), sérologies (mycoplasme, chlamydia, légionelle), <b>hémoculture</b> (prise de sang « améliorée » pour identifier le germe et adapter l'antibiothérapie).</p>
        <p><b>Critères d'hospitalisation (PATHO) :</b> FR &gt; 30, FC &gt; 120, TAS basse, choc (marbrures, coma).</p>
        ${W("PATHO écrit « TAS > 90 » : le critère de gravité est une TAS basse, inférieure à 90 mmHg (complément hors cours). Voir REMARQUES.")}
        <p><b>Cutané trophique :</b> souvent un érythème (peau rouge) ; les <b>marbrures</b> sont souvent un signe de choc septique.</p>` },

      { id: "sepsis", titre: "3. Sepsis et choc septique", src: ["ra_scaillet", "ra_cr130225", "ra_lise2103", "ra_recap", "ra_cr121224"], html:
        `<p><b>qSOFA (scaillet)</b> : critères simplifiés, utilisables hors réanimation, pour dépister un sepsis :</p>
        <ol><li>Pression artérielle systolique ≤ 100 mmHg.</li><li>Fréquence respiratoire &gt; 22 cpm.</li><li>Confusion (Glasgow &lt; 15).</li></ol>
        <p>2 critères identifient des patients à risque de mauvais pronostic, justifiant un monitorage accru, un traitement spécifique ou un avis de réanimation.</p>
        <p><b>Choc septique (3 critères) :</b> sepsis ; besoin de vasopresseurs (catécholamines) pour maintenir une PAM ≥ 65 mmHg ; lactates &gt; 2 mmol/L (18 mg/dL) malgré un remplissage adéquat (l'acide lactique est le marqueur de l'hypoperfusion périphérique).</p>
        <p><b>Lactates (RECAP) :</b> augmentés (&gt; 2 mmol/L) en hypoperfusion ; produits par la glycolyse anaérobie ; dégradés par le foie, les reins, le cœur.</p>
        <p><b>Marbrures (CR 13/02/2025) :</b> en choc septique avec un cathéter artériel, la TA a tendance à être normale au niveau central, mais la périphérie est mal perfusée : marbrures.</p>
        <p><b>Noradrénaline :</b> vasoconstricteur : pieds marbrés, mauves à noirs, risque de nécrose (cas oncologie, notes 28/03).</p>
        <p><b>Cas du choc septique de 188 kg (CR 12/12/2024) :</b> voir la fiche réanimation (PEEP, position, recrutement, ECMO).</p>` },

      { id: "inhal", titre: "4. Fausse route, inhalation et choc anaphylactique", src: ["ra_cr200325", "ra_lise2103", "ra_cr130225", "ra_cr2409", "ra_vp1911"], html:
        `<p><b>Cas de la fausse route (CR 20/03/2025) :</b> patient de 24 ans, nuggets avalés au KFC, Heimlich puis urgences. GCS 15, hyper-encombré, SpO2 90 % au masque réservoir 15 L/min, FC 100, TA 150/100, semi-assis.</p>
        <ol><li><b>Auscultation</b> : encombré de partout.</li><li><b>Désencombrement (AFE)</b> : sécrétions purulentes, rouges.</li><li>Réauscultation.</li><li>Vérification des paramètres (saturation constante).</li><li><b>Aspiration endotrachéale.</b></li><li>Gazométrie : pH 7,3, PaO2 70 mmHg, bicarbonates 45, PaCO2 80 mmHg : <b>acidose hypercapnique</b>, donc <b>VNI à 2 niveaux (BiPAP)</b>.</li></ol>
        <p>Le lendemain : pas de suivi médical, famille défavorisée, léger retard mental, vit en structure médicalisée ; impression de faire de plus en plus de fausses déglutitions ; ne sait pas s'il prend des médicaments ; 120 kg pour 175 cm ; pas de sport ; apnées du sommeil observées en réa ; autonome. Quelques jours plus tard : arrêt cardiaque sur hypoxémie, intubé ; fausses déglutitions sur eau gélifiée : problème neurologique <b>cérébelleux</b>.</p>
        <p><b>Retenir :</b> une fausse route répétée doit faire chercher un trouble de déglutition neurologique ; le test à l'eau gélifiée en fait partie.</p>
        <p><b>Choc anaphylactique (notes 21/03) :</b> patiente BPCO 3 avec PFLA droite ; Augmentin IV aux urgences ; 5 minutes plus tard, désaturation à 50 % avec un <b>bruit aigu inspiratoire</b> : intubation en urgence, la saturation remonte. Avec un œdème de Quincke, on intube avec un tube de diamètre plus étroit (ce qui augmente les résistances).</p>
        <p><b>Reconnaître (CR 13/02/2025) :</b> modification de la FR ; bruit aigu avec inversion I/E (inspiration plus longue que l'expiration) = <b>stridor</b> : obstruction (mucus, Quincke, choc anaphylactique). Causes citées : piqûre d'abeille, allergie à la pénicilline avec œdème laryngé (CR 24/09/2026).</p>` },

      { id: "vap", titre: "5. Prévention de la VAP et extubation", src: ["ra_bilans", "ra_fiche", "ra_scaillet", "ra_cr191224", "ra_lise2103"], html:
        `<p><b>Mécanisme (Examens-bilans) :</b> tout patient intubé en DD, ventilé, avec une sonde gastrique peut faire un reflux qui passe dans les VA malgré le ballonnet ; la réaction inflammatoire de la muqueuse trachéobronchique déclenche l'infection.</p>
        <p><b>Mesures :</b></p>
        <ul>
          <li>Inclinaison de la tête de lit <b>d'au moins 30°</b> (FICHE RESPI), asseoir le patient sauf s'il est hypotendu ; proclive max 35° chez l'AVC (CR 19/12/2024 : prévention VAP et HTIC).</li>
          <li><b>Ballonnet</b> : pression correcte vers 30 cmH2O, à garder entre 20 et 30 ; en dessous de 20, la salive et le reflux passent ; au-dessus de 30, lésion de la trachée. Mesurer au <b>manomètre</b> (attention, la lecture elle-même peut faire chuter la pression).</li>
          <li><b>Pas de pression abdominale</b> chez le patient intubé ; évaluer la pression abdominale.</li>
          <li>Aspirations buccales fréquentes, soins de bouche, sondes avec aspiration sous-glottique continue.</li>
          <li>Hygiène des mains, de l'environnement, isolement.</li>
          <li>Systèmes d'aspiration clos ou ouverts : aucune différence dans l'apparition des VAP (Cochrane, cité par scaillet).</li>
        </ul>
        <p><b>Extubation (notes 21/03) :</b> GCS (intubé : pas de réponse verbale) ; auscultation ; FiO2 basse (à 60 % on ne peut pas extuber ; ici 30 %) ; mode en <b>aide inspiratoire</b> (en ventilation contrôlée, aucune participation du patient) ; si le patient déclenche plus de cycles que la FR programmée, changer de mode ; régler l'aide : PEEP 8 et AI 5 donnent un Vt de 280 mL, trop peu, on majore l'aide ; puis PEEP 4 et AI 8 ; toux efficace ; essayer une PEEP à 0 car <b>une PEEP peut cacher un OAP</b>.</p>
        <p><b>Test de fuite :</b> dégonfler le ballonnet, boucher le tube, écouter si le patient respire autour du tube (vérifie l'absence d'œdème laryngé). Boussignac / Optiflow pour un effet PEEP après extubation.</p>
        <p><b>Technique :</b> prévoir l'O2 à côté, déconnecter, aspirer, dégonfler le ballonnet avec une seringue d'au moins 10 mL, aspirer en retirant. Le patient désature après l'aspiration (on aspire de l'air, des alvéoles se collabent). <b>Pas de réintubation dans les 48 h = extubation réussie.</b></p>
        <p><b>Trigger :</b> trop difficile, il épuise le patient ; trop sensible, il se déclenche pour rien ; trigger expiratoire 25 % du débit inspiratoire maximal.</p>` },

      { id: "anam", titre: "6. Anamnèse et bilans du patient pneumonique", src: ["ra_cr130225", "ra_casrapport", "ra_zammuto", "ra_respi4", "ra_cr200325"], html:
        `<p><b>Anamnèse (cas 43 ans) :</b> identité, profession (et arrêt de travail), BMI, histoire (comment elle est arrivée), symptômes (douleur à l'inspiration profonde), hygiène de vie (tabac en années et nombre, sommeil, hydratation), médication, antécédents (1er épisode ?, asthme, fonction rénale), examens (RX), AVJ et loisirs, entourage, animaux, objectifs, moral.</p>
        <p><b>Ordre des bilans :</b></p>
        ${T([["Constat d'attitude", "Identité vérifiée au bracelet (RESPI4), O2 et interface, perfusions, sondes, position, tirage, signe de Hoover"], ["Paramètres vitaux", "FC, FR, SpO2 (avec la FiO2), TA (zéro du capteur au niveau de l'oreillette droite), T° ; rythme (Kussmaul, Cheyne-Stokes)"], ["Gazométrie si disponible", "pH, PaCO2, PaO2, HCO3, lactates"], ["Bilan respiratoire", "Toux (sèche / grasse, quintes, efficace), expectoration (couleur, aspect, quantité), dyspnée (Sadoul, Borg, mMRC), auscultation comparative, bronchophonie, ampliation"], ["Conscience", "GCS (&lt; 8 = coma)"], ["Cutané trophique", "Érythème, marbrures (vitropression &lt; 5 s normale), œdèmes, escarres"], ["Douleur", "EN plutôt qu'EVA"], ["Musculaire", "Quadriceps, triceps, amyotrophie (temporal, quadriceps)"], ["Fonctionnel", "Transferts, lever de chaise, marche, TUG, 6MWT selon l'état"]], ["Bilan", "Contenu"])}
        <p><b>Remarque des correcteurs (rapport pneumopathie) :</b> la dyspnée se cote par Sadoul ou Borg, pas par une EVA ; formuler les objectifs en termes positifs (« fluidifier les sécrétions » plutôt que « diminuer la toux grasse ») ; le bilan articulaire et musculaire se pense en termes fonctionnels (RESPI4).</p>
        <p><b>Fausse route (CR 20/03/2025) :</b> bilan musculaire quadriceps et triceps brachial ; cutané trophique peu pertinent ici (plus intéressant chez le BPCO sous corticoïdes) ; douleur de gorge à force d'aspirations ; hypoventilation possible par surpoids, encombrement, atélectasie ou pneumothorax (le patient a un drain).</p>` },

      { id: "ttt", titre: "7. Objectifs et traitement kiné", src: ["ra_cr130225", "ra_casrapport", "ra_lise1804", "ra_lise2103", "ra_cr200325", "ra_cr121224", "ra_zammuto"], html:
        `<p><b>Pneumonie sans hypoxémie et sans sécrétion (cas 43 ans) :</b> surveillance respiratoire, auscultation régulière, techniques <b>inspiratoires</b> ; surveiller l'entrée en phase sécrétoire et désencombrer si c'est le cas. Version du rapport : EDIC avec le poumon atteint en supra-latéral, décubitus latéral, spiromètre incitatif.</p>
        <p><b>Principe de position :</b> en ventilation spontanée, le poumon <b>supra-latéral</b> est mieux <b>aéré</b> (EDIC, expansion) ; le poumon <b>infra-latéral</b> est mieux <b>ventilé</b> et c'est lui qu'on désencombre (ELTGOL). En pression positive (intubé), le supra-latéral est mieux ventilé (l'air va vers la moindre résistance).</p>
        <p><b>Escalade de l'oxygène (cas 18/04 et réa) :</b></p>
        ${T([["Lunettes", "Max 6 L/min (lésions des VAS), en urgence jusqu'à 15 L/min ; ajouter un masque chirurgical ou un DTM par-dessus pour limiter la dilution"], ["Masque simple", "Jusqu'à environ 10 L/min"], ["Venturi", "FiO2 fixe"], ["Masque réservoir (NRM)", "15 L/min maximum ; le sac se vide si le débit inspiratoire dépasse le débit d'O2"], ["Haut débit (Optiflow)", "Jusqu'à 60 à 80 L/min et FiO2 jusqu'à 100 % ; effet PEEP si bouche fermée"], ["CPAP / VNI", "Hypoxémie persistante (CPAP) ; acidose hypercapnique (BiPAP)"], ["Intubation", "Échec, ROX &lt; 4,88 et clinique"]], ["Interface", "Repères du cours"])}
        <p><b>Cas 18/04 (60 ans, SRA, oncologie) :</b> conscience, paramètres et auscultation (encombrement majoré à droite, toux efficace, expectorations collantes verdâtres) ; <b>AFE</b> (flux turbulents) ; pour évacuer, on retire le masque réservoir et la SpO2 chute : mettre les lunettes ; position (poumon à désencombrer en infra-latéral, difficile vu le BMI) ; resaturation à 90 % ; gazo pH 7,36, PaCO2 29, PaO2 64 : toujours hypoxémique et aux lunettes, donc <b>CPAP</b>. Le lendemain : CPAP FiO2 50 %, PEEP 10, SpO2 90 %, orthopnée ; la PEEP sert au recrutement.</p>
        <p><b>Objectifs du rapport pneumopathie (45 ans, après réa) :</b> court terme : améliorer les échanges, fluidifier et évacuer les sécrétions, verticaliser, transferts ; moyen et long terme : périmètre de marche, endurance, reconditionnement (HIIT cité), retour à domicile.</p>
        <p><b>Verticalisation :</b> améliore la ventilation et l'encombrement ; DTM ou masque chirurgical si le patient désature assis au bord du lit ; réausculter au fauteuil.</p>
        <p><b>Après un mucolytique :</b> le kiné passe ensuite pour désencombrer. Les techniques de désencombrement elles-mêmes (AFE, ELTGOL, DA, ACBT) sont décrites dans la fiche désencombrement.</p>` },

      { id: "covid", titre: "8. COVID-19 en phase aiguë et après la réanimation", src: ["ra_corona", "ra_scaillet", "ra_respi4", "ra_vnicas"], html:
        `<p><b>Épidémiologie (synthèse Coronavirus) :</b> 4 cas sur 5 légers ; 20 % sévères (15 % hospitalisés sous O2, 5 % en USI) ; mortalité ≈ 2,5 % ; R0 ≈ 2,79. Diagnostic par RT-PCR (« CRP en temps réel » dans le support : il s'agit de la PCR, pas de la protéine C réactive).</p>
        <p><b>Complications :</b> neuromyopathies de réanimation, complications de décubitus. Hypoxémie parfois sans sensation d'inconfort (scaillet).</p>
        <p><b>Rééducation :</b> comme un SDRA si passage en réa, comme un déconditionnement sinon.</p>
        <p><b>Red flags :</b> polypnée &gt; 22 et SpO2 &lt; 90 % : contre-indication à l'exercice actif, discuter de l'O2 ; signes pendant la séance : arrêt immédiat et médecin ; chute de SpO2 &gt; 4 % : adapter l'intensité ou l'O2 si prescrit.</p>
        <p><b>Bilans :</b> MRC, Borg, EVA de fatigue, SpO2, TUG.</p>
        <p><b>Traitement :</b> verticalisation et fauteuil précoces, amplitudes, renforcement (ergomètre au lit, électrostimulation en adjuvant), contrôle ventilatoire (augmenter le Vt, position du cocher de fiacre, Te &gt; Ti), entraînement des inspiratoires si PIM &gt; 28 (seuil du support).</p>
        <p><b>Post-COVID (reprise) :</b> 1 à 3 MET, Borg ≤ 3/10, 2 fois par jour, 1 h après le repas, 15 à 45 minutes.</p>
        <p><b>Cas post-COVID trachéotomisé (RESPI4) :</b> 4 semaines de réa, 6 semaines alité ; vérifier l'identité au bracelet ; constat avec les moyens mnémotechniques du cours (MOVIES, MACROVIE pour le ventilateur) ; exercices au lit : flexion de hanche contre élastique, ballon cacahuète, triple extension, poulie, perroquet.</p>
        <p><b>Cas COVID, femme obèse diabétique hypertendue (VNI cas gazo) :</b> acidose hypercapnique, VNI aux urgences, somnolente : la stimuler, l'asseoir au bord du lit ; la mobilisation augmente la ventilation minute.</p>` },

      { id: "long", titre: "9. COVID long (fiche fullphysio)", src: ["ra_covidlong"], html:
        `<p><b>Définition :</b> symptômes persistant au-delà de 4 semaines après l'infection (fatigue, dyspnée, troubles cognitifs, douleurs, troubles du sommeil, dysautonomie).</p>
        <p><b>Bilans :</b> SpO2 &lt; 96 % au repos : référer au médecin ; <b>1 minute Sit-to-Stand</b> (chute de SpO2 ou levers comparés aux normes) ; FC de repos 50 à 90, FR 12 à 20 ; FC max de Gellish = 192 - 0,007 × âge² ; dyspnée (mMRC, Sadoul), signes d'hyperventilation ; TM6, TS6, épreuve d'effort ; force (MRC-SS), équilibre (Berg, Tinetti, SPPB), 30 s STS, TUG, ISWT ; indépendance (MIF, Barthel) ; douleur neuropathique (DN4 ≥ 4) ; fatigue (Chalder), sommeil (ISI) ; dysautonomie (COMPASS 31) ; cognition (MoCA) ; anxiété et qualité de vie (HAD, GAD-7, SF-36).</p>
        <p><b>Reprise de l'activité en phases (guidée par la perception de l'effort, Borg RPE 6 à 20) :</b></p>
        ${T([["Phase 1", "Préparation au retour à l'exercice : repos, exercices respiratoires, étirements, souplesse, équilibre, marche douce, relaxation, éducation ; RPE 6 à 8", "Après 14 jours d'effort minimal"], ["Phase 2", "Faible intensité (marche, yoga léger, tâches ménagères et jardinage légers), +10 à 15 min par jour ; RPE 6 à 11", "Après 7 jours et si 30 min de marche sont faisables à RPE 11"], ["Phase 3", "Aérobie et musculaire modéré (ex. 2 intervalles de 5 min séparés par 1 bloc de récupération, +1 intervalle par jour) ; RPE 12 à 14", "Après 7 jours, si une séance de 30 min est faite et que le patient se sent rétabli après 1 h"], ["Phase 4", "Modéré avec coordination et compétences fonctionnelles, alternance 2 jours d'entraînement et 1 jour de repos ; RPE 12 à 14", "Après 7 jours et quand la fatigue est normale"], ["Phase 5", "Retour à un rythme d'exercices régulier ; RPE &gt; 15 selon la tolérance ; vérifier l'absence de contre-indication (ex. myocardite)", "Fin du programme"]], ["Phase", "Contenu", "Passer à la phase suivante"])}
        <p>Consignes : réentraînement plus de 3 fois par semaine selon la tolérance (RPE) et les symptômes ; ne faire de l'exercice que si le patient se sent rétabli de la veille, sans nouveau symptôme ni retour de symptômes ; échauffement et récupération ; avis médical pour tout essoufflement anormal ou retour de fièvre, léthargie, douleur thoracique ; surveiller l'humeur.</p>
        <p><b>Respiratoire :</b> respiration abdomino-diaphragmatique assis en antéflexion, coudes sur les genoux ; si les capacités expiratoires suffisent, privilégier la modulation du flux expiratoire au frein expiratoire ; expiration lente et profonde puis débit augmenté glotte ouverte pour évacuer ; si les capacités sont insuffisantes ou les techniques inefficaces, réévaluation médicale ; contractures du diaphragme : thérapie manuelle, cohérence cardiaque.</p>
        ${W("La fiche écrit « peak flow < 180 ml/min » : le débit de pointe s'exprime en L/min (complément hors cours). Voir REMARQUES.")}` },

      { id: "pieges", titre: "10. Pièges du jury et red flags", src: ["ra_cr130225", "ra_cr200325", "ra_lise2103", "ra_scaillet", "ra_corona"], html:
        `<ul>
          <li><b>Désencombrer une pneumonie sans sécrétion :</b> inutile ; on surveille et on travaille l'inspiration, on désencombre quand la phase sécrétoire arrive.</li>
          <li><b>Conclure « ARDS » sur SpO2 98 % sous FiO2 100 % :</b> le CR 20/03/2025 le fait, mais il faut une PaO2, une imagerie et un contexte ; au-dessus de 97 %, la SpO2 ne reflète plus la PaO2 (complément hors cours).</li>
          <li><b>Oublier de remettre l'O2 après une aspiration</b> (erreur vue en simulation).</li>
          <li><b>Retirer le masque réservoir pour faire cracher :</b> prévoir des lunettes pour ne pas laisser le patient sans O2.</li>
          <li><b>Pression abdominale chez un intubé :</b> favorise le reflux, donc la VAP.</li>
          <li><b>Stridor (bruit aigu inspiratoire, inversion I/E) :</b> urgence, appel immédiat.</li>
          <li><b>Red flags :</b> qSOFA ≥ 2, marbrures, PAM &lt; 65, lactates &gt; 2, confusion, FR &gt; 30, SpO2 &lt; 90 % malgré O2, ROX &lt; 4,88.</li>
          <li><b>Aspiration nasale sous anticoagulants :</b> à éviter (saignement).</li>
        </ul>` }
    ],
    qcm: [
      q("nd1", "def", "Le poumon sain est :", ["Stérile"], ["Colonisé en permanence par le pneumocoque", "Rempli de flore buccale", "Toujours infecté chez le fumeur"], "ra_patho"),
      q("nd2", "def", "Bronchite aiguë : caractéristiques " + P + " :", ["Virale dans 70 % des cas", "Guérit en 7 à 10 jours", "Pas d'antibiotique"], ["Toujours bactérienne", "Nécessite une intubation"], "ra_patho"),
      q("nd3", "def", "Trachéobronchite aiguë " + P + " :", ["Épargne l'espace alvéolaire", "Râles bronchiques mobilisables à la toux", "Pas de foyer auscultatoire"], ["Foyer de condensation lobaire", "Toujours très fébrile"], "ra_patho"),
      q("nd4", "def", "Des crachats verts purulents prouvent-ils une infection bactérienne ?", ["Non, le pus est une stase de globules blancs morts"], ["Oui, toujours", "Oui chez l'adulte", "Oui si la toux est sèche"], "ra_patho"),
      q("nd5", "def", "Pneumonie typique à pneumocoque " + P + " :", ["Début brutal", "Frisson solennel", "Douleur pleurale"], ["Début insidieux descendant", "Infiltrat diffus bilatéral sans foyer"], "ra_patho"),
      q("nd6", "def", "Signes auscultatoires d'un foyer de pneumonie typique " + P + " :", ["Râles crépitants", "Souffle tubaire", "Frottements pleuraux si la plèvre est irritée"], ["Murmure vésiculaire normal", "Silence auscultatoire bilatéral"], "ra_patho"),
      q("nd7", "def", "Traitement de la pneumonie à pneumocoque :", ["Amoxicilline (et vaccin en prévention)"], ["Aucun", "Corticoïdes seuls", "Héparine"], "ra_patho"),
      q("nd8", "def", "Pneumonie atypique : germes " + P + " :", ["Mycoplasme", "Chlamydia", "Légionelle"], ["Pneumocoque"], "ra_patho"),
      q("nd9", "def", "Pneumonie atypique : la pénicilline est :", ["Sans effet"], ["Le traitement de choix", "Contre-indiquée par allergie", "Efficace en 1 heure"], "ra_patho"),
      q("nd10", "def", "Légionellose : sources " + P + " :", ["Air conditionné", "Douches et robinets"], ["Oiseaux", "Dents cariées"], "ra_patho"),
      q("nd11", "def", "Chlamydia : transmission citée :", ["Par les oiseaux"], ["Par l'air conditionné", "Par le sang", "Par l'eau de mer"], "ra_patho"),
      q("nd12", "def", "Pneumonie à abcès anaérobie : facteurs favorisants " + P + " :", ["Dents en mauvais état", "Coma", "Alcool et micro-inhalations"], ["Course à pied", "Vaccination"], "ra_patho"),
      q("nd13", "def", "« Steak syndrome » (CR 19/11/2026) :", ["Pneumopathie de déglutition"], ["Pneumothorax spontané", "Embolie graisseuse", "Infarctus du myocarde"], "ra_vp1911"),
      q("nd14", "def", "Diagnostics différentiels de la pneumonie " + P + " :", ["Embolie et infarctus pulmonaires", "Œdème pulmonaire"], ["Entorse de cheville", "Lombalgie commune"], "ra_patho"),
      q("nd15", "def", "Facteurs de gravité d'une pneumonie " + P + " :", ["Âge > 65 ans", "Dénutrition", "Splénectomie", "Diabète, cardiopathie, insuffisance rénale"], ["Âge de 30 ans sans antécédent"], "ra_patho"),
      q("nd16", "def", "Patients chez qui une pneumonie est potentiellement grave " + P + " :", ["BPCO", "Immunodéprimés", "Plus de 80 ans"], ["Sportif de 25 ans"], "ra_patho"),

      q("ns1", "signes", "Pneumonie sans sécrétion : qu'entend-on surtout ?", ["Une hypoventilation en regard du foyer"], ["Des ronchi partout", "Un murmure normal renforcé", "Un stridor"], "ra_cr130225"),
      q("ns2", "signes", "Embolie pulmonaire en base droite : auscultation ?", ["Murmure vésiculaire normal (c'est la perfusion qui est atteinte)"], ["Crépitants massifs", "Abolition totale", "Sibilances"], "ra_cr130225"),
      q("ns3", "signes", "Méthode d'auscultation du CR 13/02/2025, dans l'ordre :", ["Comparer les 2 côtés, identifier le bruit, désencombrer si liquidien, réausculter"], ["Désencombrer d'abord, ausculter ensuite", "Ausculter un seul côté", "Réausculter avant d'avoir ausculté"], "ra_cr130225"),
      q("ns4", "signes", "Bronchophonie : faire dire « 33 ». En regard d'une pneumonie :", ["On l'entend très fort"], ["On ne l'entend plus", "On entend un sifflement", "Ça n'a aucun intérêt"], "ra_cr1211"),
      q("ns5", "signes", "PFLA à la radio (notes 21/03) :", ["Un triangle blanc dans un lobe"], ["Une zone noire sans trame", "Des coupoles aplaties", "Un cœur en goutte"], "ra_lise2103"),
      q("ns6", "signes", "Critères de gravité justifiant l'hospitalisation " + P + " :", ["FR > 30", "FC > 120", "Choc (marbrures, coma)"], ["FR à 14", "T° à 37 °C"], "ra_patho"),
      q("ns7", "signes", "Hospitalisation pour pneumonie : critère tensionnel correct ?", ["TAS basse (< 90 mmHg)"], ["TAS > 90 mmHg", "TAS > 180 mmHg", "La TA n'intervient pas"], "ra_patho", "PATHO écrit « TAS > 90 » : c'est une erreur, c'est l'hypotension qui est un critère de gravité."),
      q("ns8", "signes", "Hémoculture :", ["Prise de sang pour identifier le germe et adapter l'antibiothérapie"], ["Culture de crachats", "Mesure de la CRP", "Test allergique"], "ra_cr130225"),
      q("ns9", "signes", "Bilan cutané : signe fréquent dans la pneumonie et signe de choc septique :", ["Érythème ; marbrures"], ["Cyanose ; érythème", "Pâleur ; ictère", "Escarre ; cicatrice"], "ra_cr130225"),
      q("ns10", "signes", "Examens de la pneumonie (PATHO) " + P + " :", ["Gazométrie artérielle", "Rx thorax", "NFS, CRP", "Sérologies (mycoplasme, chlamydia, légionelle)"], ["D-dimères seuls"], "ra_patho"),
      q("ns11", "signes", "Cas oncologie en choc septique : valeur de CRP ?", ["452 mg/L"], ["5 mg/L", "45 mg/L", "0 mg/L"], "ra_lise2103"),
      q("ns12", "signes", "Sibilances/wheezing :", ["Bruits audibles parfois à distance, bronchospasme"], ["Signe de pneumothorax", "Bruit normal de la trachée", "Bruit de frottement pleural"], "ra_cr130225"),

      q("nq1", "sepsis", "qSOFA : critères " + P + " :", ["PAS ≤ 100 mmHg", "FR > 22 cpm", "Confusion (GCS < 15)"], ["T° > 38 °C", "FC > 90"], "ra_scaillet"),
      q("nq2", "sepsis", "qSOFA : combien de critères signent un mauvais pronostic ?", ["2"], ["1", "3 obligatoirement", "4"], "ra_scaillet"),
      q("nq3", "sepsis", "Choc septique : critères " + P + " :", ["Sepsis", "Vasopresseurs pour PAM ≥ 65 mmHg", "Lactates > 2 mmol/L malgré remplissage"], ["CRP > 10", "FR < 12"], "ra_scaillet"),
      q("nq4", "sepsis", "Lactates : produits par quelle voie ?", ["La glycolyse anaérobie"], ["Le cycle de l'urée", "La lipolyse", "La phosphorylation oxydative exclusive"], "ra_recap"),
      q("nq5", "sepsis", "Organes qui dégradent le lactate " + P + " :", ["Foie", "Reins", "Cœur"], ["Rate", "Peau"], "ra_recap"),
      q("nq6", "sepsis", "Choc septique avec cathéter artériel : pourquoi des marbrures malgré une TA « normale » ?", ["Le central est perfusé mais pas la périphérie"], ["Le cathéter provoque les marbrures", "Le patient a froid", "La TA est toujours fausse"], "ra_cr130225"),
      q("nq7", "sepsis", "Pieds mauves à noirs sous noradrénaline :", ["Vasoconstriction, risque de nécrose"], ["Signe de TVP", "Allergie au pansement", "Sans importance"], "ra_lise2103"),
      q("nq8", "sepsis", "Lactates normaux selon le RECAP : seuil d'hypoperfusion ?", ["> 2 mmol/L"], ["> 0,2 mmol/L", "> 20 mmol/L", "< 2 mmol/L"], "ra_recap"),
      q("nq9", "sepsis", "Calcul qSOFA : PAS 95, FR 26, GCS 15. Score ?", ["2"], ["1", "3", "0"], "ra_scaillet", "PAS ≤ 100 (1) + FR > 22 (1) ; GCS 15 = 0."),
      q("nq10", "sepsis", "Noradrénaline est :", ["Un vasopresseur (vasoconstricteur)"], ["Un antibiotique", "Un bronchodilatateur", "Un diurétique"], "ra_lise2103"),

      q("ni1", "inhal", "Fausse route aux nuggets : ordre en urgence du CR 20/03/2025 :", ["Auscultation, AFE, réauscultation, paramètres, aspiration endotrachéale, puis BiPAP selon la gazo"], ["BiPAP d'abord, auscultation jamais", "Aspiration nasale, puis repos", "Intubation immédiate sans bilan"], "ra_cr200325"),
      q("ni2", "inhal", "Gazo du patient : pH 7,3, PaCO2 80, PaO2 70, HCO3 45. Interprétation et interface ?", ["Acidose hypercapnique : BiPAP"], ["Alcalose : CPAP", "Normale : rien", "Acidose métabolique : lunettes"], "ra_cr200325"),
      q("ni3", "inhal", "Sécrétions aspirées chez ce patient :", ["Purulentes et rouges"], ["Mousseuses roses", "Claires et fluides", "Absentes"], "ra_cr200325"),
      q("ni4", "inhal", "Fausses déglutitions sur eau gélifiée : à quoi a-t-on pensé ?", ["Un problème neurologique cérébelleux"], ["Une simple maladresse", "Une allergie", "Un pneumothorax"], "ra_cr200325"),
      q("ni5", "inhal", "Le patient désature assis au bord du lit : que lui mettre ?", ["Un DTM ou un masque chirurgical"], ["Rien", "Un garrot", "Une minerve"], "ra_cr200325"),
      q("ni6", "inhal", "Choc anaphylactique à l'Augmentin : signe auditif ?", ["Bruit aigu inspiratoire (stridor)"], ["Crépitants fins", "Murmure normal", "Frottement pleural"], "ra_lise2103"),
      q("ni7", "inhal", "Stridor : caractéristiques " + P + " :", ["Bruit aigu", "Inversion I/E (inspiration plus longue)"], ["Bruit grave expiratoire", "Silence total"], "ra_cr130225"),
      q("ni8", "inhal", "Œdème de Quincke : quel tube ?", ["Un tube de diamètre plus étroit (résistances augmentées)"], ["Un tube plus large", "Pas de tube", "Une trachéotomie systématique d'emblée"], "ra_lise2103"),
      q("ni9", "inhal", "Causes de stridor citées " + P + " :", ["Obstruction / mucus", "Œdème de Quincke", "Choc anaphylactique"], ["Pneumonie atypique"], "ra_cr130225"),
      q("ni10", "inhal", "Délai d'apparition de la désaturation après l'Augmentin IV dans le cas :", ["5 minutes"], ["5 jours", "5 heures", "5 semaines"], "ra_lise2103"),
      q("ni11", "inhal", "Le patient de la fausse route a mal à la gorge. Pourquoi ?", ["Il est beaucoup aspiré"], ["Angine", "Reflux", "Il a trop parlé"], "ra_cr200325"),
      q("ni12", "inhal", "« Bicarbonate 45 mmHg » dans le CR : unité correcte ?", ["mmol/L"], ["mmHg", "%", "L/min"], "ra_cr200325"),

      q("nv1", "vap", "Inclinaison minimale de la tête de lit contre la VAP :", ["30°"], ["0°", "10°", "90°"], "ra_fiche"),
      q("nv2", "vap", "Pression du ballonnet :", ["Entre 20 et 30 cmH2O, mesurée au manomètre"], ["5 cmH2O", "60 cmH2O", "Peu importe, au doigt"], "ra_bilans"),
      q("nv3", "vap", "Ballonnet sous 20 cmH2O : risque ?", ["Passage de salive et de reflux : VAP"], ["Sténose trachéale", "Pneumothorax", "Aucun"], "ra_bilans"),
      q("nv4", "vap", "Ballonnet au-dessus de 30 cmH2O : risque ?", ["Lésion de la trachée"], ["VAP par fuite", "Hypoglycémie", "Aucun"], "ra_bilans"),
      q("nv5", "vap", "Mesures de prévention de la VAP " + P + " :", ["Pas de pression abdominale chez l'intubé", "Soins et aspirations de bouche", "Aspiration sous-glottique continue", "Hygiène des mains"], ["Décubitus dorsal strict à plat"], "ra_bilans"),
      q("nv6", "vap", "Aspiration en système clos ou ouvert : effet sur les VAP ?", ["Aucune différence"], ["Le clos double les VAP", "L'ouvert supprime les VAP", "Le clos est interdit"], "ra_scaillet"),
      q("nv7", "vap", "Peut-on extuber un patient à FiO2 60 % ?", ["Non"], ["Oui, toujours", "Oui si la PEEP est à 15", "Oui s'il dort"], "ra_lise2103"),
      q("nv8", "vap", "Pourquoi tester une PEEP à 0 avant d'extuber ?", ["Une PEEP peut cacher un OAP"], ["Pour faire baisser la PaO2", "Pour tester le ballonnet", "C'est sans intérêt"], "ra_lise2103"),
      q("nv9", "vap", "PEEP 8 et AI 5 donnent un Vt de 280 mL. Que faire ?", ["Majorer l'aide inspiratoire"], ["Baisser l'aide à 0", "Extuber immédiatement", "Passer en ventilation contrôlée pour l'extubation"], "ra_lise2103"),
      q("nv10", "vap", "Test de fuite :", ["Dégonfler le ballonnet, boucher le tube et écouter si l'air passe autour"], ["Gonfler le ballonnet à 60", "Mesurer la SpO2 seule", "Faire tousser contre résistance"], "ra_lise2103"),
      q("nv11", "vap", "Seringue pour dégonfler le ballonnet à l'extubation :", ["Au moins 10 mL"], ["1 mL", "Aucune", "50 L"], "ra_lise2103"),
      q("nv12", "vap", "Extubation réussie si :", ["Pas de réintubation dans les 48 h"], ["Pas de réintubation dans l'heure", "SpO2 à 100 %", "Le patient dort"], "ra_lise2103"),
      q("nv13", "vap", "Pourquoi le patient désature-t-il après l'aspiration ?", ["On aspire de l'air et des alvéoles se collabent (atélectasies)"], ["À cause du stress uniquement", "Parce que l'O2 est toujours coupé", "Ce n'est jamais le cas"], "ra_lise2103"),
      q("nv14", "vap", "Trigger inspiratoire trop difficile :", ["Épuise le patient"], ["Déclenche des cycles pour rien", "Est sans effet", "Augmente la FiO2"], "ra_lise2103"),
      q("nv15", "vap", "Mode ventilatoire nécessaire avant d'extuber :", ["Aide inspiratoire (le patient déclenche)"], ["Ventilation contrôlée pure", "Aucun mode", "Apnée"], "ra_lise2103"),

      q("na1", "anam", "Cas 43 ans : BMI ?", ["19,5 (50 kg, 1m60)"], ["30", "25", "16"], "ra_cr130225"),
      q("na2", "anam", "Cas 43 ans : tabac ?", ["Actif depuis 25 ans (depuis ses 16 ans)"], ["Jamais fumé", "Arrêté depuis 20 ans", "Cigarette électronique"], "ra_cr130225"),
      q("na3", "anam", "Cas 43 ans : symptôme ?", ["Douleur à l'inspiration profonde à droite"], ["Douleur au genou", "Hémoptysie massive", "Dyspnée de repos majeure"], "ra_cr130225"),
      q("na4", "anam", "Cas 43 ans : paramètres " + P + " :", ["FR 21", "SpO2 93 % au repos", "T° 37 °C"], ["SpO2 80 % sous O2", "FR 35"], "ra_cr130225"),
      q("na5", "anam", "Cas 43 ans : bilan respiratoire ?", ["Toux sèche, quintes, sibilances base droite, pas de dyspnée"], ["Toux grasse productive, crépitants bilatéraux", "Stridor", "Silence auscultatoire"], "ra_cr130225"),
      q("na6", "anam", "Cas 43 ans : O2 au constat ?", ["Pas d'oxygénothérapie"], ["Masque réservoir", "Optiflow", "CPAP"], "ra_cr130225"),
      q("na7", "anam", "Cas 43 ans : antécédents " + P + " :", ["Lombalgie chronique depuis 6 ans", "Asthme traité", "Atteinte de la fonction rénale"], ["BPCO GOLD 4", "Pneumothorax"], "ra_cr130225"),
      q("na8", "anam", "Correcteurs : pour coter la dyspnée, utiliser :", ["Sadoul ou Borg (pas l'EVA)"], ["Le Glasgow", "L'EVA uniquement", "Le Tinetti"], "ra_zammuto"),
      q("na9", "anam", "Formulation d'objectif préférée par les correcteurs :", ["« Fluidifier les sécrétions »"], ["« Diminuer la toux grasse »", "« Supprimer la toux »", "« Arrêter la kiné »"], "ra_zammuto"),
      q("na10", "anam", "Vérifier l'identité d'un patient de réa :", ["Au bracelet"], ["Au nom sur la porte seulement", "En demandant à un voisin", "Inutile"], "ra_respi4"),
      q("na11", "anam", "Vitropression normale des marbrures (recoloration) :", ["< 5 secondes"], ["> 30 secondes", "1 minute", "Jamais"], "ra_respi4"),
      q("na12", "anam", "Glasgow seuil de coma :", ["< 8"], ["< 14", "< 3", "< 12"], "ra_respi4"),

      q("nt1", "ttt", "Pneumonie sans hypoxémie ni sécrétion : traitement kiné " + P + " :", ["Surveillance et auscultation régulière", "Techniques inspiratoires", "Désencombrement si elle passe en phase sécrétoire"], ["AFE intensives d'emblée", "Aspiration nasale systématique"], "ra_cr130225"),
      q("nt2", "ttt", "EDIC : position du poumon atteint ?", ["En supra-latéral"], ["En infra-latéral", "Indifférent", "En décubitus ventral"], "ra_casrapport"),
      q("nt3", "ttt", "En ventilation spontanée, le poumon infra-latéral est mieux :", ["Ventilé"], ["Aéré", "Distendu", "Exclu"], "ra_casrapport"),
      q("nt4", "ttt", "En pression positive (intubé), quel poumon est mieux ventilé ?", ["Le supra-latéral (moindre résistance)"], ["L'infra-latéral", "Aucun", "Les deux pareil toujours"], "ra_cr1211"),
      q("nt5", "ttt", "Lunettes à O2 : débit maximal habituel ?", ["6 L/min (15 L/min en urgence)"], ["1 L/min", "30 L/min", "60 L/min"], "ra_lise1804"),
      q("nt6", "ttt", "Pour faire cracher un patient sous masque réservoir, sans le priver d'O2 :", ["Mettre des lunettes pendant le retrait du masque"], ["Couper l'O2", "Laisser le masque", "Passer à l'air ambiant"], "ra_lise1804"),
      q("nt7", "ttt", "Cas 18/04 : gazo pH 7,36, PaCO2 29, PaO2 64 après AFE et lunettes. Suite ?", ["CPAP"], ["BiPAP", "Rien, c'est normal", "Sevrage de l'O2"], "ra_lise1804"),
      q("nt8", "ttt", "Cas 18/04 le lendemain : CPAP FiO2 50 %, PEEP 10, SpO2 90 %. Rôle de la PEEP ?", ["Recruter les territoires alvéolaires"], ["Ventiler et baisser la PaCO2", "Faire tousser", "Augmenter la TA"], "ra_lise1804"),
      q("nt9", "ttt", "Masque réservoir : pourquoi le sac peut-il se vider ?", ["Le débit inspiratoire du patient dépasse le débit d'O2"], ["Le sac est percé", "La FiO2 est trop faible", "Il ne se vide jamais"], "ra_lise3011"),
      q("nt10", "ttt", "Débit maximal du masque réservoir :", ["15 L/min"], ["6 L/min", "60 L/min", "2 L/min"], "ra_cr200225"),
      q("nt11", "ttt", "Haut débit nasal : conditions pour l'effet PEEP ?", ["Bouche fermée"], ["Bouche ouverte", "Patient en apnée", "Ballonnet gonflé"], "ra_lise2103"),
      q("nt12", "ttt", "Cas oncologie : masque réservoir 15 L, SpO2 79 %, puis haut débit FiO2 100 % 60 L : SpO2 80 %. Suite du cas ?", ["Intubation puis décubitus ventral car la SpO2 ne remontait pas"], ["Retour en chambre", "Lunettes 1 L", "Marche dans le couloir"], "ra_lise2103"),
      q("nt13", "ttt", "Verticaliser un patient pneumonique sert à " + P + " :", ["Améliorer la ventilation", "Aider au désencombrement"], ["Augmenter la PaCO2", "Faire baisser la SpO2"], "ra_cr200325"),
      q("nt14", "ttt", "Patient en pneumonie qui désature au moindre effort : organisation des bilans ?", ["Bilans entrecoupés de pauses, SpO2 surveillée"], ["Tous les tests d'affilée", "Aucun bilan", "Tests d'effort maximal"], "ra_rapira"),

      q("nc1", "covid", "COVID : proportion de formes sévères ?", ["20 %"], ["1 %", "50 %", "80 %"], "ra_corona"),
      q("nc2", "covid", "COVID : patients en USI ?", ["5 %"], ["15 %", "50 %", "0,1 %"], "ra_corona"),
      q("nc3", "covid", "COVID : diagnostic de référence ?", ["RT-PCR"], ["CRP (protéine C réactive)", "Radiographie seule", "Spirométrie"], "ra_corona", "Le support écrit « CRP en temps réel » : c'est la PCR."),
      q("nc4", "covid", "Red flags d'exercice chez le patient COVID " + P + " :", ["FR > 22", "SpO2 < 90 %", "Chute de SpO2 > 4 % à l'effort (adapter)"], ["FC à 70", "SpO2 à 96 %"], "ra_corona"),
      q("nc5", "covid", "COVID passé en réa : rééducation comme :", ["Un SDRA"], ["Une entorse", "Une BPCO stable", "Un asthme d'effort"], "ra_corona"),
      q("nc6", "covid", "Reprise post-COVID : intensité de départ citée :", ["1 à 3 MET, Borg ≤ 3/10"], ["8 MET, Borg 9/10", "Effort maximal", "Aucune activité 3 mois"], "ra_corona"),
      q("nc7", "covid", "Post-COVID : quand faire l'exercice par rapport au repas ?", ["1 h après le repas"], ["Juste avant de manger", "Pendant le repas", "Indifférent"], "ra_corona"),
      q("nc8", "covid", "Bilans du patient COVID " + P + " :", ["MRC", "Borg", "SpO2", "TUG"], ["Test de Lachman"], "ra_corona"),
      q("nc9", "covid", "Contrôle ventilatoire chez le COVID " + P + " :", ["Augmenter le Vt", "Position du cocher de fiacre", "Te > Ti"], ["Hyperventilation volontaire rapide"], "ra_corona"),
      q("nc10", "covid", "Femme obèse COVID en acidose hypercapnique sous VNI, somnolente : que faire ?", ["La stimuler, l'asseoir au bord du lit (la mobilisation augmente la ventilation minute)"], ["La laisser dormir à plat", "Retirer la VNI", "Baisser la FiO2 à 21 %"], "ra_vnicas"),
      q("nc11", "covid", "Covid sévère : particularité de la dyspnée (scaillet) ?", ["Hypoxémie parfois sans sensation d'inconfort"], ["Toujours une douleur thoracique", "Toujours une bradypnée", "Jamais d'hypoxémie"], "ra_scaillet"),

      q("nl1", "long", "COVID long : définition ?", ["Symptômes au-delà de 4 semaines"], ["Au-delà de 2 jours", "Au-delà de 5 ans", "Toute toux"], "ra_covidlong"),
      q("nl2", "long", "COVID long : SpO2 de repos qui impose de référer ?", ["< 96 %"], ["< 99 %", "< 80 % seulement", "Aucune"], "ra_covidlong"),
      q("nl3", "long", "FC max de Gellish :", ["192 - 0,007 × âge²"], ["220 - âge", "208 - 0,7 × âge", "180 + âge"], "ra_covidlong"),
      q("nl4", "long", "Calcul Gellish pour 50 ans :", ["174,5 bpm"], ["170 bpm", "190 bpm", "157 bpm"], "ra_covidlong", "192 - 0,007 × 2 500 = 192 - 17,5 = 174,5."),
      q("nl5", "long", "Test fonctionnel phare de la fiche COVID long :", ["1 minute Sit-to-Stand"], ["Test de Lachman", "Test de Thomas", "Signe de Homans"], "ra_covidlong"),
      q("nl6", "long", "Échelle de perception de l'effort utilisée pour les phases :", ["Borg RPE 6 à 20"], ["Glasgow", "Sadoul 0 à 4", "DN4"], "ra_covidlong"),
      q("nl7", "long", "Phase 2 de reprise : critère pour passer à la suite ?", ["Après 7 jours et si 30 min de marche sont faisables à RPE 11"], ["Courir 10 km le premier jour", "Aucun critère", "Attendre 1 an"], "ra_covidlong"),
      q("nl8", "long", "Consigne de séance : quand faire de l'exercice ?", ["Seulement si le patient se sent rétabli de la veille, sans nouveau symptôme"], ["Tous les jours quoi qu'il arrive", "Uniquement en cas de fièvre", "Jamais avant 6 mois"], "ra_covidlong"),
      q("nl11", "long", "Phase 1 : critère pour passer en phase 2 ?", ["Après 14 jours d'effort minimal"], ["Après 1 jour", "Après 3 mois", "Dès que la SpO2 est à 90 %"], "ra_covidlong"),
      q("nl12", "long", "Phase 4 : rythme d'entraînement ?", ["2 jours d'entraînement, 1 jour de repos"], ["7 jours sur 7", "1 jour sur 7", "Repos complet"], "ra_covidlong"),
      q("nl9", "long", "Douleur neuropathique : seuil du DN4 ?", ["≥ 4"], ["≥ 10", "≥ 1", "≥ 8"], "ra_covidlong"),
      q("nl10", "long", "Dysautonomie : questionnaire cité ?", ["COMPASS 31"], ["MoCA", "Barthel", "Tinetti"], "ra_covidlong"),

      q("np1", "pieges", "SpO2 98 % sous FiO2 100 % : peut-on conclure « ARDS » ?", ["Non sans PaO2, imagerie et contexte (la SpO2 haute ne reflète plus la PaO2)"], ["Oui, toujours", "Oui si le patient est obèse", "Oui si la FC est à 80"], "ra_cr200325"),
      q("np2", "pieges", "Erreur vue en simulation après une aspiration :", ["Oublier de remettre l'O2"], ["Réausculter", "Vérifier la SpO2", "Se laver les mains"], "ra_cr030425"),
      q("np3", "pieges", "Aspiration nasale chez un patient sous anticoagulants :", ["À éviter (saignement)"], ["Indiquée en premier", "Sans risque", "Obligatoire"], "ra_cr030425"),
      q("np4", "pieges", "Red flags infectieux " + P + " :", ["qSOFA ≥ 2", "Marbrures", "Lactates > 2 mmol/L"], ["SpO2 97 % à l'air", "FR 16"], "ra_scaillet")
    ],
    patients: [
      { id: "ra_pn1", nom: "Patiente 43 ans · pneumonie communautaire droite sans hypoxémie (CR 13/02/2025)", origine: "cours", src: "ra_cr130225", desc: "Technicienne de surface en arrêt (dos), BMI 19,5, fumeuse depuis 25 ans, asthme, réaction anaphylactique aux antibiotiques ; pas d'O2, FR 21, SpO2 93 %, toux sèche en quintes, douleur à l'inspiration profonde à droite.", attrs: { toux: true, douleurs: [{ zone: "thorax", type: "inflammatoire", eva: 4 }, { zone: "lombaire", type: "mecanique", eva: 4 }] } },
      { id: "ra_pn2", nom: "Homme 24 ans · fausse route (nuggets), encombré, BiPAP (CR 20/03/2025)", origine: "cours", src: "ra_cr200325", desc: "120 kg pour 175 cm, GCS 15, SpO2 90 % au masque réservoir 15 L/min, FC 100, TA 150/100, hyper-encombré ; puis intubé après un arrêt sur hypoxémie ; trouble de déglutition d'origine cérébelleuse.", attrs: { o2: "reservoir", toux: true, dyspnee: true, deglut: true, tirage: true } },
      { id: "ra_pn3", nom: "Patiente BPCO 3 · PFLA droite, choc anaphylactique à l'Augmentin, intubée puis extubée (notes 21/03)", origine: "cours", src: "ra_lise2103", desc: "Voie centrale sous-clavière, cathéter radial, sonde naso-gastrique, bas actifs ; intubée en urgence pour désaturation à 50 % avec stridor ; extubation le lendemain (FiO2 30 %, AI).", attrs: { intube: true, cyanose: true } },
      { id: "ra_pn4", nom: "Homme né en 1966 · oncologie, pneumonie bilatérale en choc septique (notes 28/03)", origine: "cours", src: "ra_lise2103", desc: "Neutropénie sur adénocarcinome pulmonaire droit métastatique ; SpO2 79 % au masque réservoir 15 L, haut débit FiO2 100 % 60 L/min : 80 % ; T° 39,6 ; CRP 452 ; noradrénaline (pieds marbrés) ; intubé puis décubitus ventral.", attrs: { o2: "optiflow", dyspnee: true, fatigue: true, cyanose: true } },
      { id: "ra_pn5", nom: "Homme 60 ans · détresse respiratoire aiguë en oncologie, encombré à droite, CPAP (notes 18/04)", origine: "cours", src: "ra_lise1804", desc: "SAOS, HTA, éthylisme, infarctus, FA, PR, ancien fumeur ; 65 % à l'air, 80 % au masque réservoir ; toux efficace, expectorations collantes verdâtres ; BMI élevé ; CPAP FiO2 50 % PEEP 10 le lendemain.", attrs: { o2: "reservoir", toux: true, dyspnee: true } },
      { id: "ra_pn6", nom: "Homme 45 ans, couvreur · pneumopathie droite compliquée d'ARDS, lobectomie droite, ancienne trachéotomie (rapport corrigé)", origine: "cours", src: "ra_zammuto", desc: "Réa, lobectomie droite (abcès, nécrose, empyème), trachéotomie puis décanulation ; lunettes 1 L/min, SpO2 100 %, crépitants, toux grasse, amyotrophie temporale et quadricipitale, transferts à 2, ne fait pas 2 pas.", attrs: { o2: "lunettes", toux: true, fatigue: true, aide: "fauteuil", cicatrices: [{ zone: "thorax", recent: true, horiz: true, long: 15, note: "thoracotomie de lobectomie droite" }, { zone: "cou", recent: true, horiz: true, long: 2, note: "orifice de trachéotomie (pansement)" }] } },
      { id: "ra_pn7", nom: "Patient post-COVID trachéotomisé · 4 semaines de réa, 6 semaines alité (RESPI4)", origine: "cours", src: "ra_respi4", desc: "Trachéotomie, déconditionnement majeur, revalidation au lit.", attrs: { trach: true, fatigue: true, aide: "fauteuil" } },
      { id: "ra_pn8", nom: "Femme obèse COVID · acidose hypercapnique sous VNI, somnolente (VNI cas gazo)", origine: "cours", src: "ra_vnicas", desc: "Diabète, HTA, obésité ; VNI aux urgences, somnolente.", attrs: { o2: "vni", fatigue: true, dyspnee: true } },
      { id: "ra_pn9", nom: "Homme 78 ans · insuffisance respiratoire hypoxémiante, néo du plancher buccal (rapport de stage)", origine: "cours", src: "ra_rapira", desc: "BMI 30, perte de 5 à 7 kg, diabète, HTA ; lunettes à O2, semi-assis 30°, pansement à droite du cou ; désature au moindre effort ; vit seul, maison à étage ; veut retourner à la pêche.", attrs: { o2: "lunettes", dyspnee: true, fatigue: true, cicatrices: [{ zone: "cou", recent: true, horiz: false, long: 6, note: "pansement à droite du cou" }] } }
    ],
    cas: [
      { id: "ra_cn1", origine: "cours", src: ["ra_cr130225", "ra_casrapport"], patient: "ra_pn1", titre: "43 ans : pneumonie aiguë communautaire sans hypoxémie", fiche: "Patiente de 43 ans, pneumonie aiguë communautaire droite sans hypoxémie, réaction anaphylactique aux antibiotiques. Réalise l'anamnèse, les bilans et le traitement.",
        etapes: [
          { type: "anamnese", titre: "Anamnèse", consigne: "Choisis les questions à poser.", items: [
            { q: "Profession ?", r: "Technicienne de surface, en arrêt de travail pour un problème de dos.", p: 2 },
            { q: "BMI ?", r: "19,5 (50 kg, 1m60).", p: 1 },
            { q: "Histoire de la pathologie ?", r: "Réaction allergique aux antibiotiques ; venue seule à l'hôpital.", p: 1 },
            { q: "Symptômes ?", r: "Douleur à l'inspiration profonde à droite.", p: 1 },
            { q: "Hygiène de vie ?", r: "Fumeuse active depuis 25 ans (depuis ses 16 ans), dort 5 à 6 h, boit 1 à 1,5 L par jour.", p: 1 },
            { q: "Médication ?", r: "Duovent.", p: 1 },
            { q: "Antécédents ?", r: "1er épisode de pneumonie, lombalgie chronique depuis 6 ans (prise en charge sans succès), asthme traité, atteinte de la fonction rénale.", p: 1 },
            { q: "Examens ?", r: "RX : pneumonie à droite.", p: 1 },
            { q: "AVJ, loisirs, entourage, animaux ?", r: "Regarde la télé ; mari, 2 enfants, 3 petits-enfants ; 1 chien.", p: 2 },
            { q: "Objectif et moral ?", r: "Rentrer chez elle ; « elle allait bien ».", p: 2 }
          ] },
          { type: "bilans", titre: "Bilans", consigne: "Choisis les bilans à réaliser, dans l'ordre.", ordre: ["Constat d'attitude", "Paramètres vitaux", "Bilan respiratoire", "Auscultation", "État d'éveil", "Cutané trophique"], items: [
            { b: "Constat d'attitude", r: "Pas d'oxygénothérapie.", ok: true },
            { b: "Paramètres vitaux", r: "FC non donnée, FR 21, SpO2 93 % au repos, 37 °C.", ok: true },
            { b: "Bilan respiratoire", r: "Toux sèche, quintes, sibilances base droite, pas de dyspnée.", ok: true },
            { b: "Auscultation", r: "Comparer les côtés ; une pneumonie sans sécrétion donne une hypoventilation en regard du foyer.", ok: true },
            { b: "État d'éveil", r: "GCS 15/15.", ok: true },
            { b: "Cutané trophique", r: "Rechercher érythème, marbrures (choc septique).", ok: true },
            { b: "Gazométrie", r: "Non réalisée (pas d'hypoxémie).", ok: false },
            { b: "Test de Homans", r: "Pas d'argument pour une TVP ici.", ok: false }
          ] },
          { type: "choix", titre: "Traitement", consigne: "Coche ce qui est juste.", src: "ra_cr130225", items: [
            { t: "Surveillance respiratoire et auscultation régulière", ok: true },
            { t: "Techniques inspiratoires (spirométrie incitative, EDIC poumon atteint en supra-latéral)", ok: true },
            { t: "Désencombrer si elle entre en phase sécrétoire", ok: true },
            { t: "Désencombrement intensif d'emblée", ok: false, why: "Pas de sécrétion pour l'instant." },
            { t: "Masque réservoir 15 L/min", ok: false, why: "Pas d'hypoxémie." }
          ] },
          { type: "lecture", titre: "Correction des profs", html: "<p>Questions associées : choc anaphylactique (modification de la FR, stridor = bruit aigu avec inversion I/E, Quincke), choc septique (marbrures, hémoculture), embolie (murmure normal en base droite). La patiente veut rentrer : objectif réaliste à court terme.</p>" + W("Le support de rapport donne d'autres chiffres pour le même cas (1m50, fumeuse depuis 16 ans, asthme depuis 15 ans) : garde ceux du CR 13/02/2025.") }
        ] },
      { id: "ra_cn2", origine: "cours", src: ["ra_cr200325"], patient: "ra_pn2", titre: "24 ans, fausse route aux nuggets : urgence puis suite", fiche: "Patient de 24 ans admis pour une fausse déglutition. GCS 15, hyper-encombré, SpO2 90 % au masque réservoir 15 L/min, FC 100, TA 150/100, semi-assis.",
        etapes: [
          { type: "bilans", titre: "Urgence : dans l'ordre", consigne: "Ordonne tes actions.", ordre: ["Auscultation", "Désencombrement (AFE)", "Réauscultation", "Vérification des paramètres", "Aspiration endotrachéale", "Lecture de la gazo et BiPAP"], items: [
            { b: "Auscultation", r: "Encombré de partout.", ok: true },
            { b: "Désencombrement (AFE)", r: "Sécrétions purulentes, rouges.", ok: true },
            { b: "Réauscultation", r: "Contrôle de l'efficacité.", ok: true },
            { b: "Vérification des paramètres", r: "Saturation constante.", ok: true },
            { b: "Aspiration endotrachéale", r: "Encombrement persistant.", ok: true },
            { b: "Lecture de la gazo et BiPAP", r: "pH 7,3, PaO2 70, HCO3 45, PaCO2 80 : acidose hypercapnique.", ok: true },
            { b: "Test de marche de 6 minutes", r: "Situation d'urgence.", ok: false }
          ] },
          { type: "anamnese", titre: "Le lendemain : anamnèse", consigne: "Choisis les questions.", items: [
            { q: "Que s'est-il passé ?", r: "Pot de nuggets au KFC, Heimlich, appel des urgences.", p: 1 },
            { q: "Suivi médical, contexte ?", r: "Aucun suivi ; famille défavorisée, léger retard mental, vit en structure médicalisée.", p: 1 },
            { q: "Déglutition ?", r: "Impression de faire de plus en plus de fausses déglutitions.", p: 1 },
            { q: "Médicaments ?", r: "Ne sait pas dire.", p: 2 },
            { q: "Poids, taille, sport ?", r: "120 kg pour 175 cm ; pas de sport.", p: 2 },
            { q: "Sommeil ?", r: "Apnées du sommeil observées en réa.", p: 2 },
            { q: "Autonomie ?", r: "Autonome.", p: 2 }
          ] },
          { type: "choix", titre: "Bilans et prise en charge du lendemain", consigne: "Coche ce qui est juste.", src: "ra_cr200325", items: [
            { t: "Encombrement majoré bronche souche droite et hypoventilation droite : penser surpoids, encombrement, atélectasie, pneumothorax (il a un drain)", ok: true },
            { t: "Verticaliser (améliore ventilation et encombrement), DTM ou masque chirurgical s'il désature au bord du lit", ok: true },
            { t: "Bilan musculaire quadriceps et triceps brachial", ok: true },
            { t: "Réausculter au fauteuil", ok: true },
            { t: "SpO2 98 % sous FiO2 100 % suffit pour affirmer un ARDS", ok: false, why: "Il faut une PaO2 (P/F), l'imagerie et le contexte." },
            { t: "L'encombrement alvéolaire se désencombre bien par AFE", ok: false, why: "Encombrement alvéolaire = OPH, le kiné ne peut presque rien faire." }
          ] },
          { type: "lecture", titre: "Suite et correction", html: "<p>Quelques jours plus tard : arrêt cardiaque sur hypoxémie, intubé ; GCS 8/15 (tube) ; SpO2 95 % à FiO2 50 % ; toujours hyper-encombré ; AI 10, PEEP 8, Vt 350 mL. Fausses déglutitions sur eau gélifiée : problème neurologique cérébelleux. À l'examen, on peut recevoir une radio du thorax à commenter.</p>" }
        ] },
      { id: "ra_cn3", origine: "cours", src: ["ra_lise2103"], patient: "ra_pn3", titre: "PFLA droite, choc anaphylactique, puis extubation", fiche: "Patiente BPCO 3 arrivée hier aux urgences pour dyspnée. Radio : triangle blanc dans un lobe (PFLA droite). Après l'Augmentin IV, elle désature à 50 % avec un bruit aigu inspiratoire et est intubée. Le lendemain, le médecin veut l'extuber.",
        etapes: [
          { type: "choix", titre: "Comprendre l'épisode", consigne: "Coche ce qui est juste.", src: "ra_lise2103", items: [
            { t: "Choc anaphylactique à l'antibiotique (allergie)", ok: true },
            { t: "Bruit aigu inspiratoire = stridor (œdème laryngé)", ok: true },
            { t: "Avec un œdème de Quincke, tube plus étroit", ok: true },
            { t: "C'est un pneumothorax sous tension", ok: false, why: "Le contexte (5 min après l'antibiotique, stridor) oriente vers l'anaphylaxie." }
          ] },
          { type: "choix", titre: "Peut-on extuber ?", consigne: "Coche les critères vérifiés.", src: "ra_lise2103", items: [
            { t: "FiO2 à 30 % (à 60 % on n'extube pas)", ok: true },
            { t: "Mode en aide inspiratoire, aide suffisante (PEEP 4, AI 8)", ok: true },
            { t: "Toux efficace", ok: true },
            { t: "Essai de PEEP à 0 (une PEEP peut cacher un OAP)", ok: true },
            { t: "Test de fuite", ok: true },
            { t: "PEEP 8 et AI 5 avec Vt 280 mL : on extube tout de suite", ok: false, why: "Vt trop bas : majorer l'aide." }
          ] },
          { type: "lecture", titre: "Correction", html: "<p>Extubation : prévoir l'O2, déconnecter, aspirer, dégonfler le ballonnet (seringue ≥ 10 mL), aspirer en retirant. Le patient désature après l'aspiration (atélectasies). Pas de réintubation à 48 h = réussite. Chez un BPCO, une SpO2 de 98 % sous intubation passe, mais en ventilation spontanée on vise 88 à 92 %.</p>" }
        ] },
      { id: "ra_cn4", origine: "cours", src: ["ra_lise2103"], patient: "ra_pn4", titre: "Oncologie : pneumonie bilatérale, choc septique, intubation puis prone", fiche: "Homme né en 1966, en oncologie depuis le 25 mars pour neutropénie sur adénocarcinome pulmonaire droit métastatique. Hier : besoins en O2 augmentés, masque réservoir 15 L, SpO2 79 %, passage aux SI. Haut débit FiO2 100 % 60 L/min : SpO2 80 %.",
        etapes: [
          { type: "anamnese", titre: "Anamnèse", consigne: "Choisis les questions.", items: [
            { q: "Premier épisode de détresse ?", r: "Oui.", p: 1 },
            { q: "Médication ?", r: "Noradrénaline, propofol, Cordarone, sufentanil, Tazocin.", p: 1 },
            { q: "Examens ?", r: "Scanner : condensation évoquant une pneumonie bilatérale ; CRP 452 mg/L (choc septique).", p: 1 },
            { q: "État antérieur ?", r: "Pas médicalisé, 1re chimiothérapie le 18 mars, lunettes à O2 bas débit seulement.", p: 2 }
          ] },
          { type: "choix", titre: "Constat et décision", consigne: "Coche ce qui est juste.", src: "ra_lise2103", items: [
            { t: "Pieds marbrés mauves à noirs : effet vasoconstricteur de la noradrénaline, risque de nécrose", ok: true },
            { t: "ROX = (SpO2/FiO2)/FR < 4,88 : en faveur de l'intubation, avec la clinique", ok: true },
            { t: "SpO2 qui ne remonte pas après intubation : décubitus ventral", ok: true },
            { t: "Aide inspiratoire au-delà de 15 cmH2O : mauvais signe de compliance", ok: true },
            { t: "Mobiliser activement le patient en prone", ok: false, why: "On ne les mobilise pas en prone." }
          ] },
          { type: "lecture", titre: "Correction", html: "<p>Réglages relevés : T° 39,6, FiO2 95 %, PEEP 8, FR 24, Vt 500, Ti/Te 1/1,6, AI 11. Pause inspiratoire = Pplat ; pause expiratoire = PEP intrinsèque. Exemple de calcul ROX : SpO2 80 % sous FiO2 1,0 et FR 30 : (80/1)/30 = 2,7 &lt; 4,88.</p>" }
        ] },
      { id: "ra_cn5", origine: "cours", src: ["ra_lise1804"], patient: "ra_pn5", titre: "60 ans en détresse respiratoire, encombré : AFE, lunettes, puis CPAP", fiche: "Patient de 60 ans, dégradation respiratoire depuis 4 jours en oncologie, toux grasse, désaturation à 65 % à l'air ambiant.",
        etapes: [
          { type: "bilans", titre: "Prise en charge aiguë, dans l'ordre", consigne: "Ordonne.", ordre: ["Conscience", "Paramètres vitaux et auscultation", "AFE", "Position", "Gazométrie"], items: [
            { b: "Conscience", r: "Patient collaborant.", ok: true },
            { b: "Paramètres vitaux et auscultation", r: "FC 40 (probable erreur de notation), TA 150/80, SpO2 80 % au masque réservoir ; encombrement majoré à droite, toux efficace, expectorations collantes verdâtres.", ok: true },
            { b: "AFE", r: "Flux turbulents ; pour évacuer on retire le masque : mettre des lunettes (15 L/min en urgence).", ok: true },
            { b: "Position", r: "Poumon à désencombrer en infra-latéral si possible (BMI élevé) ; resaturation à 90 %.", ok: true },
            { b: "Gazométrie", r: "pH 7,36, PaCO2 29, PaO2 64 : hypoxémie, toujours aux lunettes.", ok: true },
            { b: "Spirométrie complète", r: "Pas en aigu.", ok: false }
          ] },
          { type: "choix", titre: "Décision", consigne: "Que fais-tu ensuite ?", src: "ra_lise1804", items: [
            { t: "CPAP", ok: true },
            { t: "BiPAP pour une hypercapnie", ok: false, why: "PaCO2 à 29 : pas d'hypercapnie." },
            { t: "Laisser aux lunettes à 15 L/min durablement", ok: false, why: "Lésions des VAS, FiO2 insuffisante : il faut une autre solution." }
          ] },
          { type: "lecture", titre: "Le lendemain", html: "<p>Toujours sous CPAP, orthopnée ; FiO2 50 %, SpO2 90 %, PEEP 10 (recrutement) ; toux plutôt sèche. Auscultation : bronches, sommets en rétro-claviculaire, bases jusqu'au processus xiphoïde.</p>" }
        ] },
      { id: "ra_cn6", origine: "cours", src: ["ra_zammuto"], patient: "ra_pn6", titre: "45 ans : pneumopathie compliquée d'ARDS, lobectomie, après trachéotomie", fiche: "Homme de 45 ans, couvreur, pneumopathie droite compliquée de choc et d'ARDS, lobectomie droite (abcès, nécrose, empyème), trachéotomie puis décanulation. Bilan en salle.",
        etapes: [
          { type: "bilans", titre: "Bilans", consigne: "Choisis les bilans utiles.", ordre: ["Constat d'attitude", "Paramètres vitaux", "Gazométrie", "Bilan respiratoire", "Cutané trophique", "Musculaire", "Fonctionnel"], items: [
            { b: "Constat d'attitude", r: "Lunettes 1 L/min ; pansement sur l'ancien orifice de trachéotomie (il se ferme vite).", ok: true },
            { b: "Paramètres vitaux", r: "SpO2 100 %, FC 88, FR 20, TA 105/49, T° 36,1.", ok: true },
            { b: "Gazométrie", r: "pH 7,4, PaCO2 50, HCO3 31,5, SaO2 97,7, lactates 4, Hb 8,7.", ok: true },
            { b: "Bilan respiratoire", r: "Crépitants, toux grasse ; dyspnée Sadoul 2/10 au repos, 6/10 à l'effort (les correcteurs demandent Sadoul ou Borg, pas l'EVA).", ok: true },
            { b: "Cutané trophique", r: "Amyotrophie temporale et quadricipitale.", ok: true },
            { b: "Musculaire", r: "Déficits d'amplitude et de force au MS droit.", ok: true },
            { b: "Fonctionnel", r: "Transferts à 2, ne réalise pas 2 pas.", ok: true },
            { b: "Test de Lachman", r: "Sans rapport.", ok: false }
          ] },
          { type: "choix", titre: "Objectifs", consigne: "Coche les objectifs bien formulés.", src: "ra_zammuto", items: [
            { t: "Court terme : fluidifier et évacuer les sécrétions", ok: true },
            { t: "Court terme : verticaliser, transferts", ok: true },
            { t: "Moyen / long terme : périmètre de marche, endurance, reconditionnement", ok: true },
            { t: "« Diminuer la toux grasse »", ok: false, why: "Les correcteurs préfèrent une formulation positive : fluidifier les sécrétions." }
          ] },
          { type: "lecture", titre: "Remarques des correcteurs", html: "<p>Tabac : 10 cigarettes par jour depuis 15 ans ; alcool 4 verres par jour. Médication notée : Diamox, Clexane, Humira (Crohn), Xanax, Sipralexa.</p>" + W("Le rapport note « PCO2 72 » à côté d'une PaCO2 à 50 : il s'agit probablement de la PaO2. Voir REMARQUES.") }
        ] },
      { id: "ra_cn7", origine: "cours", src: ["ra_respi4"], patient: "ra_pn7", titre: "Post-COVID trachéotomisé après 4 semaines de réa", fiche: "Patient post-COVID, trachéotomisé, 4 semaines de réanimation et 6 semaines alité. Organise ta séance.",
        etapes: [
          { type: "choix", titre: "Démarche", consigne: "Coche ce qui est juste.", src: "ra_respi4", items: [
            { t: "Vérifier l'identité au bracelet", ok: true },
            { t: "Paramètres vitaux : zéro du capteur de TA à l'oreillette droite ; type de respiration (Kussmaul, Cheyne-Stokes)", ok: true },
            { t: "Constat : tirage, signe de Hoover, marbrures (vitropression < 5 s)", ok: true },
            { t: "Exercices au lit : flexion de hanche contre élastique, ballon cacahuète, triple extension, poulie, perroquet", ok: true },
            { t: "Bilan articulaire analytique complet sans lien fonctionnel", ok: false, why: "Le prof demande de penser le bilan en termes fonctionnels." }
          ] },
          { type: "lecture", titre: "Correction", html: "<p>Patient COVID passé en réanimation : revalidation comme un SDRA (neuromyopathie de réa, déconditionnement). Le kiné vérifie aussi la canule (voir fiche réa).</p>" }
        ] },
      { id: "ra_cn8", origine: "cours", src: ["ra_rapira"], patient: "ra_pn9", titre: "78 ans : insuffisance respiratoire hypoxémiante en oncologie", fiche: "Homme de 78 ans, hospitalisé pour syndrome inflammatoire sur infection, néo du plancher buccal et insuffisance respiratoire hypoxémiante. Désature au moindre effort.",
        etapes: [
          { type: "bilans", titre: "Bilans", consigne: "Choisis les bilans pertinents.", ordre: ["Constat d'attitude", "Paramètres vitaux et SpO2", "Dyspnée", "Ampliation thoracique", "Équilibre et fonctionnel"], items: [
            { b: "Constat d'attitude", r: "Alité semi-assis 30°, barrières, lunettes à O2, pansement à droite du cou.", ok: true },
            { b: "Paramètres vitaux et SpO2", r: "Désature au moindre effort (79 % après le TUG).", ok: true },
            { b: "Dyspnée", r: "Sadoul 5.", ok: true },
            { b: "Ampliation thoracique", r: "4 cm (norme citée 7 cm).", ok: true },
            { b: "Équilibre et fonctionnel", r: "TUG 16 s, Tinetti 16/28, 5 levers de chaise en 26 s.", ok: true },
            { b: "6MWT d'emblée sans pauses", r: "Il désature au moindre effort : bilans entrecoupés de pauses.", ok: false }
          ] },
          { type: "lecture", titre: "Remarques", html: "<p>Les bilans ont été faits entrecoupés de pauses. Objectif du patient : retourner à la pêche. Les correcteurs demandent d'utiliser l'échelle numérique (EN) plutôt que l'EVA. Vit seul dans une maison à étage : son fils prépare un lit au salon.</p>" }
        ] }
    ]
  };

  /* ===================== FICHE 4 : EMBOLIE PULMONAIRE ET TVP ===================== */
  const ep = {
    id: "ra_ep", cell: "respi", titre: "Embolie pulmonaire et thrombose veineuse profonde (TVP)", court: "Embolie pulmonaire",
    statut: "Contenu tiré du CR 01/10/2026, du CR 19/11/2026 (exigence du jury), du CR 13/03/2025 (Homans, Wells), de PATHO, du RECAP, de crombin, du résumé BK2 et du rapport de stage EP massive (17 ans, ECMO). Les points du score de Wells ne sont pas donnés dans les cours : ils sont ajoutés comme complément hors cours.",
    resume: [
      "<b>Mécanisme (CR 01/10/2026)</b> : un caillot se forme dans les veines (MI le plus souvent, parfois MS), remonte par la veine cave, traverse le cœur droit et bloque une artère pulmonaire. 90 % des EP viennent d'une TVP ; une thrombose superficielle en donne rarement.",
      "Triade de formation du thrombus : <b>stase</b>, <b>hypercoagulabilité</b>, <b>atteinte de l'endothélium</b> (phlébite).",
      "Conséquence : la zone est ventilée mais plus perfusée : <b>effet espace mort</b> (V/Q augmenté, pas d'hypoxémie par lui-même) ; le sang dévié vers les vaisseaux voisins dilatés crée un <b>effet shunt</b> (hypoxémie). Forme sévère : HTAP, insuffisance cardiaque droite, choc, décès.",
      "<b>Auscultation</b> : normale (« absolument rien »), le patient continue à ventiler : c'est la perfusion qui est atteinte.",
      "Clinique : dyspnée avec hypoxémie, douleur thoracique brutale pleurale ou rétrosternale, toux (25 %), hémoptysie (10 %), angoisse, tachypnée, tachycardie / FA, signes de TVP, signes de cœur droit (turgescence jugulaire, reflux hépato-jugulaire), syncope, hypotension.",
      "Facteurs de risque : chirurgie du MI (jusqu'à 3 mois), traumatisme du MI avec immobilisation (3 mois), cancer (jusqu'à 2 ans après rémission), contraception / traitement hormonal, grossesse et post-partum, antécédents de TVP.",
      "<b>Signes de TVP</b> à chercher par le kiné : rougeur, chaleur, gonflement du mollet, douleur, <b>perte du ballant</b>, <b>signe de Homans</b> (DD, jambe tendue, flexion dorsale du pied avec pression modérée : positif si douleur au mollet).",
      "<b>Score de Wells</b> : signes de TVP, absence de diagnostic alternatif, FC &gt; 100, immobilisation ou chirurgie &lt; 4 semaines, ATCD de TVP/EP, hémoptysie, cancer évolutif ; probabilité faible &lt; 2, intermédiaire 2 à 6, forte &gt; 6.",
      "Diagnostic médical : <b>D-dimères</b> (augmentés, utiles pour exclure), angioscanner ; troponine augmentée s'il y a un infarctus. Traitement : anticoagulants (HBPM, héparine, NOAC).",
      "Prévention : la prophylaxie de la TVP dure jusqu'à la <b>déambulation complète</b> (150 m en autonomie) ; sans prophylaxie, 1 patient sur 20 fait une EP mortelle ; les exercices de cheville seuls ne suffisent pas (100 mouvements par séance contre 10 000 pas par jour).",
      "Au jury : <b>ne pas repérer une TVP / EP invalide l'examen</b> ; ne pas connaître la physiopathologie de l'OAP, de l'EP ou de la TVP est éliminatoire."
    ],
    pro: [
      { id: "physio", titre: "1. Définition et physiopathologie", src: ["ra_cr0110", "ra_patho", "ra_crombin", "ra_recap", "ra_cr130225"], html:
        `<p><b>Définition (PATHO) :</b> un thrombus (caillot de sang, mais aussi amas de bactéries, bulle de gaz, métastase) se détache et bloque l'artère pulmonaire ou une de ses branches.</p>
        <p><b>Origine :</b> 90 % des EP viennent d'une <b>TVP</b> (veine cave, fémorale, poplitée...). La thrombose veineuse superficielle ne provoque que rarement des embolies. Le CR 01/10/2026 rappelle que le caillot se forme dans les veines du MI ou du MS.</p>
        <p><b>Formation :</b> la phlébite est une inflammation de la veine qui provoque une coagulation ; si l'endothélium est atteint, la coagulation s'emballe ; stase veineuse et hypercoagulabilité complètent le tableau.</p>
        <p><b>Trajet :</b> le thrombus se fragmente, remonte dans la veine cave, passe dans le cœur droit puis l'artère pulmonaire, qui se rétrécit jusqu'à ce qu'il se coince : tout morceau plus gros qu'un capillaire pulmonaire fait une embolie.</p>
        ${T([["Effet espace mort", "Le sang ne passe plus mais la ventilation continue : on ventile sans échange. Rapport V/Q augmenté (crombin : dans l'unité touchée, PAO2 augmente et PACO2 diminue). Pas d'hypoxémie par lui-même."], ["Effet shunt", "Le sang est obligé de passer par les vaisseaux voisins qui se dilatent : les échanges ne sont plus complets : hypoxémie."], ["Forme sévère", "Le cœur droit doit pomper à travers des capillaires bouchés : HTAP, décompensation cardiaque droite, choc, risque de décès."], ["Infarctus pulmonaire", "Fièvre possible ; la plèvre n'est plus irriguée, d'où la douleur respiro-dépendante."]], ["Phénomène", "Explication"])}
        <p><b>Auscultation :</b> « Si le thrombus se loge dans la base droite, on devrait entendre une respiration normale » (CR 01/10/2026) ; « absolument rien, puisque le patient continue à ventiler » (CR 13/03/2025) ; murmure vésiculaire normal (CR 13/02/2025).</p>
        <p><b>Embolie gazeuse :</b> lors du retrait d'une voie centrale jugulaire, de l'air peut entrer dans la veine (risque cité dans Examens-bilans).</p>` },

      { id: "fdr", titre: "2. Facteurs de risque et prévention", src: ["ra_patho", "ra_bk2", "ra_cr0110", "ra_postop"], html:
        `${T([["Chirurgie du MI", "Risque jusqu'à 3 mois post-opératoires"], ["Traumatisme du MI avec immobilisation et lésions vasculaires", "3 mois post-opératoires"], ["Cancer", "Jusqu'à 2 ans après la rémission"], ["Contraception, traitement hormonal", "Augmente la coagulabilité"], ["Grossesse, post-partum", "Hypercoagulabilité, compression"], ["Antécédents de TVP ou d'EP, antécédents familiaux", "Ex. mère avec multiples EP dans le rapport de stage"], ["Alitement, réanimation, post-opératoire", "Stase"]], ["Facteur", "Précision"])}
        <p><b>Niveaux de risque (BK2) :</b> faible : chirurgie mineure, ou majeure avant 40 ans ; moyen : chirurgie majeure après 40 ans, pathologie médicale majeure, ATCD de TVP ; élevé : fracture ou chirurgie orthopédique du MI, paralysie du MI, amputation du MI.</p>
        <p><b>Prophylaxie (BK2) :</b> le traitement préventif de la TVP est appliqué jusqu'à la <b>déambulation complète</b> du patient (limite américaine arbitraire : 150 m en autonomie totale). Sans prophylaxie antithrombotique appropriée, <b>1 patient sur 20</b> développe une EP mortelle. Les exercices de cheville en prophylaxie sont une bonne idée mais insuffisants par rapport à la marche autonome (100 mouvements par séance contre 10 000 pas par jour).</p>
        <p><b>En post-opératoire (synthèse post-op) :</b> la phlébite fait partie des complications de décubitus à prévenir en priorité ; verticalisation et marche précoces.</p>
        <p><b>Anticoagulants au long cours (CR 01/10/2026) :</b> trouble du rythme comme la fibrillation auriculaire, antécédent d'embolie, stent.</p>` },

      { id: "signes", titre: "3. Signes cliniques de l'EP et de la TVP", src: ["ra_patho", "ra_cr0110", "ra_cr130325"], html:
        `<p><b>Présentation clinique de l'EP (PATHO) :</b></p>
        <ul><li>Dyspnée avec hypoxémie.</li><li>Douleur thoracique de début brutal, pleurale ou rétrosternale.</li><li>Toux (25 %), hémoptysie (10 %).</li><li>Angoisse +++.</li></ul>
        <p><b>Signes :</b> tachypnée ; signes de TVP (douleur à la palpation, œdème) ; arythmie (tachycardie, FA par dilatation de l'oreillette) ; désaturation, cyanose ; signes d'insuffisance cardiaque droite (turgescence jugulaire, reflux hépato-jugulaire) ; syncope, hypotension ; fièvre en cas d'infarctus pulmonaire.</p>
        <p><b>TVP : ce que le kiné recherche (CR 01/10/2026 et 13/03/2025) :</b></p>
        <ul><li>Rougeur, chaleur, gonflement du mollet.</li><li>Douleur.</li><li><b>Perte ou douleur du ballant du mollet.</b></li><li><b>Signe de Homans.</b></li><li>Score de Wells pour aller plus loin.</li></ul>
        <p><b>Signe de Homans (CR 13/03/2025) :</b> patient en décubitus dorsal, jambe étendue ; le clinicien fait une flexion dorsale du pied en exerçant une pression modérée. <b>Positif</b> si le patient ressent une douleur dans le mollet : la tension créée dans les veines profondes irrite les veines thrombosées.</p>
        ${H("le signe de Homans est peu sensible et peu spécifique : un Homans négatif n'exclut pas une TVP ; c'est l'association des signes, le score de Wells, les D-dimères et l'écho-doppler qui comptent.")}` },

      { id: "diag", titre: "4. Diagnostic : Wells, D-dimères, imagerie", src: ["ra_cr130325", "ra_cr0110", "ra_patho"], html:
        `<p><b>Score de Wells (CR 13/03/2025)</b> : critères : signes cliniques de TVP du MI ; absence de diagnostic alternatif ; FC &gt; 100 bpm ; immobilisation ou chirurgie dans les 4 dernières semaines ; ATCD de TVP ; hémoptysie ; cancer évolutif. Probabilité faible si &lt; 2, intermédiaire entre 2 et 6, forte si &gt; 6.</p>
        ${T([["Signes cliniques de TVP", "3"], ["Diagnostic alternatif moins probable que l'EP", "3"], ["FC &gt; 100 bpm", "1,5"], ["Immobilisation ou chirurgie &lt; 4 semaines", "1,5"], ["ATCD de TVP ou d'EP", "1,5"], ["Hémoptysie", "1"], ["Cancer évolutif", "1"]], ["Critère (Wells EP)", "Points (complément hors cours)"])}
        <p><b>Exemple :</b> opéré d'une PTH il y a 10 jours, mollet gonflé et douloureux, FC 110, pas d'autre explication : 1,5 + 3 + 1,5 + 3 = 9 : probabilité forte.</p>
        <p><b>Biologie :</b> les <b>D-dimères</b> augmentent en cas d'EP (CR 01/10/2026) ; ils ont une forte valeur prédictive négative (PATHO) : normaux, ils rendent l'EP peu probable. La <b>troponine</b> augmente en cas d'infarctus.</p>
        <p><b>Imagerie :</b> angioscanner thoracique (PATHO) ; écho-doppler veineux pour la TVP ; échographie cardiaque pour le retentissement droit (complément hors cours pour ces deux derniers).</p>
        <p><b>Gazo :</b> hypoxémie (effet shunt) et souvent hypocapnie par hyperventilation (complément hors cours).</p>` },

      { id: "ttt", titre: "5. Traitement médical et rôle du kiné", src: ["ra_patho", "ra_cr0110", "ra_bk2", "ra_rapep", "ra_cr170425"], html:
        `<p><b>Traitement médical (PATHO) :</b> anticoagulation (HBPM, héparine, NOAC) ; formes massives : thrombolyse ou ECMO en réanimation (rapport de stage : ECMO pour arrêt cardiaque réfractaire).</p>
        <p><b>Rôle du kiné :</b></p>
        <ol>
          <li><b>Dépister</b> à chaque séance chez le patient à risque (alité, opéré, traumatisé, cancéreux) : ballant, chaleur, rougeur, œdème, Homans, et tout signe d'EP (dyspnée brutale, douleur thoracique, tachycardie, désaturation, angoisse).</li>
          <li><b>Alerter</b> le médecin immédiatement si suspicion ; ne pas mobiliser le membre suspect en attendant l'avis.</li>
          <li><b>Prévenir</b> : verticalisation et marche précoces, exercices circulatoires (insuffisants seuls), bas de contention selon prescription ; la prophylaxie continue jusqu'à la déambulation complète.</li>
          <li><b>Après une EP traitée</b> : la reprise de la mobilisation se fait sur avis médical une fois l'anticoagulation efficace (complément hors cours) ; surveillance des paramètres, travail respiratoire et réentraînement progressif.</li>
          <li>Sous anticoagulants : attention aux aspirations nasales (saignement).</li>
        </ol>
        <p><b>EP massive en réanimation :</b> le patient est intubé, sédaté, souvent sous ECMO ; le kiné gère l'encombrement (aspirations), la prévention des complications de l'alitement, les mobilisations, puis le sevrage et la verticalisation (voir le cas du rapport).</p>` },

      { id: "pieges", titre: "6. Pièges du jury et red flags", src: ["ra_cr170425", "ra_vm1911", "ra_cr130325", "ra_bilans"], html:
        `<ul>
          <li><b>Ne pas repérer une TVP / EP :</b> « l'examen n'est pas validé » (CR 17/04/2025). Penser à l'EP devant toute dyspnée brutale inexpliquée chez un patient à risque, surtout si l'auscultation est normale.</li>
          <li><b>Physiopathologie :</b> ne pas savoir l'expliquer est éliminatoire (CR 19/11/2026).</li>
          <li><b>Auscultation normale + hypoxémie + douleur thoracique</b> : EP jusqu'à preuve du contraire.</li>
          <li><b>Homans négatif ≠ pas de TVP.</b></li>
          <li><b>Masser un mollet douloureux et gonflé</b> : interdit tant qu'une TVP n'est pas exclue (complément hors cours).</li>
          <li><b>Retrait de voie centrale jugulaire</b> : risque d'embolie gazeuse.</li>
          <li><b>Red flags :</b> dyspnée brutale, douleur thoracique, syncope, hypotension, tachycardie, désaturation, hémoptysie, turgescence jugulaire : on arrête et on appelle.</li>
        </ul>` }
    ],
    qcm: [
      q("ed1", "physio", "D'où viennent 90 % des embolies pulmonaires ?", ["D'une TVP"], ["D'une thrombose veineuse superficielle", "Du ventricule gauche", "D'une carotide"], "ra_patho"),
      q("ed2", "physio", "Trajet du caillot dans l'EP (CR 01/10/2026) :", ["Veines du MI ou MS, veine cave, cœur droit, artères pulmonaires"], ["Aorte, carotide, cerveau", "Veines pulmonaires, OG, aorte", "Lymphatiques, canal thoracique"], "ra_cr0110"),
      q("ed3", "physio", "Types de thrombus possibles (PATHO) " + P + " :", ["Caillot de sang", "Amas de bactéries", "Gaz", "Métastase"], ["Calcul biliaire"], "ra_patho"),
      q("ed4", "physio", "Triade de formation du thrombus " + P + " :", ["Stase veineuse", "Hypercoagulabilité", "Atteinte de l'endothélium"], ["Hyperventilation", "Hypoglycémie"], "ra_patho"),
      q("ed5", "physio", "Dans la zone embolisée : effet ?", ["Espace mort (ventilée mais non perfusée)"], ["Shunt pur (perfusée non ventilée)", "Hyperperfusion", "Atélectasie"], "ra_patho"),
      q("ed6", "physio", "L'effet espace mort donne-t-il une hypoxémie par lui-même ?", ["Non"], ["Oui, toujours sévère", "Oui, avec hypercapnie majeure", "Il donne une alcalose métabolique"], "ra_patho"),
      q("ed7", "physio", "D'où vient l'hypoxémie de l'EP ?", ["De l'effet shunt dans les vaisseaux voisins dilatés"], ["De l'espace mort seul", "D'une hypoventilation", "D'un excès d'O2"], "ra_patho"),
      q("ed8", "physio", "Rapport V/Q dans la zone embolisée (Duprez, crombin) :", ["Augmenté (> 1)"], ["Diminué (< 1)", "Égal à 0", "Inchangé"], "ra_crombin"),
      q("ed9", "physio", "Forme sévère d'EP " + P + " :", ["HTAP", "Insuffisance cardiaque droite", "Choc"], ["Hypertension du VG isolée", "Bradypnée"], "ra_patho"),
      q("ed10", "physio", "Auscultation d'une EP :", ["Normale (le patient continue à ventiler)"], ["Crépitants massifs", "Abolition totale", "Stridor"], "ra_cr130325"),
      q("ed11", "physio", "Thrombus logé en base droite : qu'entend-on ?", ["Une respiration normale"], ["Un silence", "Des ronchi", "Un frottement"], "ra_cr0110"),
      q("ed12", "physio", "Tout morceau de thrombus plus gros que quoi fait une embolie ?", ["Qu'un capillaire pulmonaire"], ["Qu'une veine cave", "Qu'une artère coronaire", "Qu'un globule rouge"], "ra_patho"),
      q("ed13", "physio", "Thrombose veineuse superficielle : risque d'EP ?", ["Rare"], ["Systématique", "Plus fréquent que la TVP", "Nul dans tous les cas"], "ra_patho"),
      q("ed14", "physio", "Retrait d'une voie centrale jugulaire : risque ?", ["Embolie gazeuse"], ["Pneumonie", "OAP", "Fracture"], "ra_bilans"),
      q("ed15", "physio", "Pourquoi une douleur respiro-dépendante dans l'infarctus pulmonaire ?", ["La plèvre n'est plus irriguée"], ["Le diaphragme est paralysé", "Les côtes sont fracturées", "Le cœur gauche se dilate"], "ra_patho"),

      q("ef1", "fdr", "Chirurgie du MI : durée du risque d'EP ?", ["Jusqu'à 3 mois"], ["24 heures", "10 ans", "1 semaine"], "ra_patho"),
      q("ef2", "fdr", "Cancer : durée du risque ?", ["Jusqu'à 2 ans après la rémission"], ["1 mois", "Aucun risque", "Uniquement pendant la chimio"], "ra_patho"),
      q("ef3", "fdr", "Facteurs de risque d'EP " + P + " :", ["Contraception, traitement hormonal", "Grossesse, post-partum", "Traumatisme du MI immobilisé"], ["Pratique régulière de la marche", "Hydratation correcte"], "ra_patho"),
      q("ef4", "fdr", "Prophylaxie de la TVP : jusqu'à quand (BK2) ?", ["Jusqu'à la déambulation complète (150 m en autonomie)"], ["24 h après l'opération", "Jusqu'au premier lever au fauteuil", "À vie systématiquement"], "ra_bk2"),
      q("ef5", "fdr", "Sans prophylaxie, proportion d'EP mortelles (BK2) :", ["1 patient sur 20"], ["1 sur 2", "1 sur 1 000 000", "Aucune"], "ra_bk2"),
      q("ef6", "fdr", "Risque élevé de TVP (BK2) " + P + " :", ["Fracture ou chirurgie orthopédique du MI", "Paralysie du MI", "Amputation du MI"], ["Chirurgie mineure chez un jeune"], "ra_bk2"),
      q("ef7", "fdr", "Risque faible de TVP (BK2) :", ["Chirurgie mineure, ou majeure avant 40 ans"], ["Fracture du fémur", "Paralysie du MI", "Chirurgie majeure après 40 ans"], "ra_bk2"),
      q("ef8", "fdr", "Pourquoi les exercices de cheville seuls ne suffisent pas ?", ["100 mouvements par séance contre 10 000 pas par jour en marche autonome"], ["Ils aggravent la TVP", "Ils sont contre-indiqués", "Ils augmentent la coagulation"], "ra_bk2"),
      q("ef9", "fdr", "Indications d'anticoagulants citées au CR 01/10/2026 " + P + " :", ["Fibrillation auriculaire", "Antécédent d'embolie", "Stent"], ["Entorse de cheville"], "ra_cr0110"),
      q("ef10", "fdr", "Risque moyen de TVP (BK2) " + P + " :", ["Chirurgie majeure après 40 ans", "Pathologie médicale majeure", "ATCD de TVP"], ["Chirurgie mineure à 25 ans"], "ra_bk2"),

      q("es1", "signes", "Clinique de l'EP " + P + " :", ["Dyspnée avec hypoxémie", "Douleur thoracique brutale", "Angoisse"], ["Bradypnée calme", "Expectorations mousseuses roses typiques"], "ra_patho"),
      q("es2", "signes", "Fréquence de la toux dans l'EP (PATHO) :", ["25 %"], ["90 %", "1 %", "100 %"], "ra_patho"),
      q("es3", "signes", "Fréquence de l'hémoptysie dans l'EP (PATHO) :", ["10 %"], ["50 %", "80 %", "0 %"], "ra_patho"),
      q("es4", "signes", "Arythmie de l'EP :", ["Tachycardie, FA par dilatation de l'oreillette"], ["Bradycardie sinusale constante", "Bloc de branche gauche obligatoire", "Aucune"], "ra_patho"),
      q("es5", "signes", "Signes de cœur droit " + P + " :", ["Turgescence jugulaire", "Reflux hépato-jugulaire"], ["Expectorations saumonées", "Stridor"], "ra_patho"),
      q("es6", "signes", "Signes de TVP recherchés par le kiné " + P + " :", ["Perte du ballant du mollet", "Douleur, rougeur, chaleur", "Signe de Homans"], ["Signe de Lasègue", "Signe de Trendelenburg"], "ra_cr0110"),
      q("es7", "signes", "Signe de Homans : réalisation ?", ["DD, jambe tendue, flexion dorsale du pied avec pression modérée"], ["Assis, flexion plantaire contre résistance", "Debout sur une jambe", "Compression du creux poplité en flexion de genou à 90°"], "ra_cr130325"),
      q("es8", "signes", "Homans positif si :", ["Douleur au mollet lors de la flexion dorsale"], ["Douleur lombaire", "Engourdissement du pied", "Craquement de cheville"], "ra_cr130325"),
      q("es9", "signes", "Pourquoi la flexion dorsale fait-elle mal en cas de TVP ?", ["La tension dans les veines profondes irrite les veines thrombosées"], ["Elle comprime le nerf sciatique", "Elle étire le tendon d'Achille lésé", "Elle bloque l'artère poplitée"], "ra_cr130325"),
      q("es10", "signes", "Un Homans négatif exclut-il une TVP ?", ["Non"], ["Oui, toujours", "Oui chez l'adulte", "Oui s'il n'y a pas de fièvre"], "ra_cr130325", "Signe peu sensible (complément hors cours)."),
      q("es11", "signes", "Fièvre dans l'EP :", ["Possible en cas d'infarctus pulmonaire"], ["Toujours à 40 °C", "Jamais", "Seulement chez l'enfant"], "ra_patho"),

      q("eg1", "diag", "Critères du score de Wells (CR 13/03/2025) " + P + " :", ["Signes cliniques de TVP", "FC > 100", "Immobilisation ou chirurgie < 4 semaines", "Cancer évolutif"], ["Âge > 30 ans"], "ra_cr130325"),
      q("eg2", "diag", "Wells : probabilité faible si :", ["< 2"], ["> 6", "Entre 2 et 6", "= 10"], "ra_cr130325"),
      q("eg3", "diag", "Wells : probabilité forte si :", ["> 6"], ["< 2", "= 2", "Entre 2 et 6"], "ra_cr130325"),
      q("eg4", "diag", "Wells (points hors cours) : PTH il y a 10 jours, mollet gonflé douloureux, FC 110, pas d'autre explication. Score ?", ["9 : probabilité forte"], ["3 : faible", "4,5 : intermédiaire", "1,5 : faible"], "ra_cr130325", "Chirurgie < 4 sem 1,5 + signes de TVP 3 + FC > 100 1,5 + pas d'alternative 3 = 9."),
      q("eg5", "diag", "Wells : hémoptysie seule chez un patient sans autre critère :", ["1 point : faible"], ["3 points : intermédiaire", "7 points : forte", "0 point"], "ra_cr130325"),
      q("eg6", "diag", "D-dimères en cas d'EP :", ["Augmentés"], ["Effondrés", "Toujours normaux", "Non dosables"], "ra_cr0110"),
      q("eg7", "diag", "Intérêt principal des D-dimères (PATHO) :", ["Forte valeur prédictive négative (normaux, l'EP est peu probable)"], ["Ils confirment à eux seuls l'EP", "Ils mesurent la PaO2", "Ils localisent le caillot"], "ra_patho"),
      q("eg8", "diag", "Examen d'imagerie de référence de l'EP :", ["Angioscanner thoracique"], ["Radiographie du genou", "Spirométrie", "IRM lombaire"], "ra_patho"),
      q("eg9", "diag", "Troponine augmentée : à quoi penser ?", ["Un infarctus (atteinte myocardique)"], ["Une pneumonie", "Une TVP isolée", "Un pneumothorax"], "ra_cr0110"),
      q("eg10", "diag", "Wells : intermédiaire si :", ["Entre 2 et 6"], ["< 2", "> 6", "= 0"], "ra_cr130325"),

      q("et1", "ttt", "Traitement médical de l'EP :", ["Anticoagulants (HBPM, héparine, NOAC)"], ["Diurétiques seuls", "Bronchodilatateurs", "Antibiotiques"], "ra_patho"),
      q("et2", "ttt", "Suspicion de TVP pendant la séance : conduite " + P + " :", ["Alerter le médecin immédiatement", "Ne pas mobiliser le membre suspect en attendant l'avis"], ["Masser le mollet pour drainer", "Faire marcher pour vérifier"], "ra_patho"),
      q("et3", "ttt", "Prévention de la TVP par le kiné " + P + " :", ["Verticalisation et marche précoces", "Exercices circulatoires (insuffisants seuls)"], ["Repos strict au lit jusqu'à la sortie", "Massage profond du mollet douloureux"], "ra_bk2"),
      q("et4", "ttt", "Sous anticoagulants, quel geste éviter ?", ["L'aspiration nasale (saignement)"], ["La spirométrie incitative", "La verticalisation", "L'auscultation"], "ra_cr030425"),
      q("et5", "ttt", "EP massive avec arrêt cardiaque réfractaire : technique de suppléance du rapport ?", ["ECMO"], ["Lunettes 2 L", "Spirométrie", "Bulling"], "ra_rapep"),
      q("et6", "ttt", "La phlébite est une complication de décubitus à prévenir :", ["En priorité (+++)"], ["Jamais", "Seulement chez l'enfant", "Seulement en hiver"], "ra_postop"),

      q("ep1", "pieges", "CR 17/04/2025 : conséquence de ne pas repérer une TVP / EP à l'examen ?", ["L'examen n'est pas validé"], ["Rien", "Un bonus", "Une simple remarque"], "ra_cr170425"),
      q("ep2", "pieges", "Dyspnée brutale, douleur thoracique, auscultation normale, opéré récent :", ["EP jusqu'à preuve du contraire"], ["Crise d'angoisse certaine", "Pneumonie à pneumocoque", "OAP typique"], "ra_cr130325"),
      q("ep3", "pieges", "Red flags d'EP " + P + " :", ["Syncope", "Hypotension", "Tachycardie et désaturation"], ["SpO2 stable à 97 %", "FR à 14"], "ra_patho"),
      q("ep4", "pieges", "Ne pas savoir expliquer la physiopathologie de l'EP au jury :", ["Éliminatoire (CR 19/11/2026)"], ["Sans importance", "Toléré", "Bonus si on connaît Wells"], "ra_vm1911"),

      q("er1", "ttt", "Rapport EP : âge de la patiente ?", ["17 ans"], ["71 ans", "45 ans", "2 ans"], "ra_rapep"),
      q("er2", "ttt", "Rapport EP : facteurs de risque " + P + " :", ["Contraceptif", "Mère avec multiples EP"], ["Tabac 40 paquets-années", "Chirurgie de hanche récente"], "ra_rapep"),
      q("er3", "ttt", "Rapport EP : symptômes des jours précédents " + P + " :", ["Malaise avec nausées", "Douleurs de la jambe droite", "Gêne thoracique"], ["Fièvre à 40 °C", "Hémoptysie massive"], "ra_rapep"),
      q("er4", "ttt", "Rapport EP : gazo du 03/11 (pH 6,98, PaCO2 45, HCO3 10,6, lactates 6,9) :", ["Acidose métabolique lactique sévère"], ["Alcalose respiratoire", "Gazo normale", "Acidose respiratoire pure compensée"], "ra_rapep", "pH très bas avec PaCO2 normale et HCO3 effondrés : acidose métabolique ; lactates 6,9 = hypoperfusion (arrêt cardiaque)."),
      q("er5", "ttt", "Rapport EP : compliance 31,5 mL/cmH2O. Interprétation ?", ["Basse (norme du rapport 60 à 200)"], ["Normale", "Haute comme un emphysémateux", "Impossible à interpréter"], "ra_rapep"),
      q("er6", "ttt", "Rapport EP : PEEP 5, driving pressure 13. Pplat ?", ["18 cmH2O"], ["8 cmH2O", "13 cmH2O", "65 cmH2O"], "ra_rapep", "Pplat = PEEP + DP = 5 + 13 = 18 ; le correcteur demandait de la noter."),
      q("er7", "ttt", "Rapport EP : Vt estimé à partir de C = 31,5 et DP = 13 ?", ["≈ 410 mL"], ["≈ 41 mL", "≈ 2 400 mL", "≈ 44 mL"], "ra_rapep", "Vt = C × DP = 31,5 × 13 ≈ 410 mL."),
      q("er8", "ttt", "Rapport EP : quelle ECMO après un arrêt cardiaque réfractaire avec canule fémorale artérielle ?", ["Veino-artérielle (le rapport écrit « artério-veineux »)"], ["Veino-veineuse", "Aucune", "Lymphatique"], "ra_rapep")
    ],
    patients: [
      { id: "ra_pe1", nom: "Patiente 17 ans · EP massive, ARCA extrahospitalier, ECMO, USI (rapport de stage)", origine: "cours", src: "ra_rapep", desc: "Contraceptif, cannabis, mère avec multiples EP ; ARCA le 03/11, ECMO du 03/11 au 07/11 (fémorale droite, TEA après thrombose), FE 15 % (choc cardiogénique) ; intubée VAC, sédatée GCS 3 ; œdèmes des MI godet +.", attrs: { intube: true, oedeme: ["molletD", "molletG", "chevilleD", "chevilleG"], cicatrices: [{ zone: "cuisseD", recent: true, horiz: false, long: 5, note: "point d'ECMO fémorale et TEA" }] } },
      { id: "ra_pe2", nom: "Patient opéré d'une PTH · suspicion de TVP puis EP (cas d'entraînement)", origine: "invente", src: "ra_cr130325", desc: "Cas construit uniquement avec les données du cours : chirurgie du MI récente, mollet droit gonflé, chaud et douloureux, perte du ballant, puis dyspnée brutale avec douleur thoracique.", attrs: { dyspnee: true, anxiete: true, oedeme: ["molletD"], douleurs: [{ zone: "molletD", type: "inflammatoire", eva: 5 }, { zone: "thorax", type: "inflammatoire", eva: 6 }], cicatrices: [{ zone: "hancheD", recent: true, horiz: false, long: 12, note: "PTH" }], aide: "deamb" } }
    ],
    cas: [
      { id: "ra_ce1", origine: "cours", src: ["ra_rapep"], patient: "ra_pe1", titre: "17 ans : embolie pulmonaire massive, ARCA, ECMO", fiche: "Madame V.A., 17 ans, entrée aux SI le 03/11 après un ARCA extrahospitalier sur embolie pulmonaire massive. Bilan le 07/11.",
        etapes: [
          { type: "anamnese", titre: "Anamnèse", consigne: "Choisis les questions à poser.", items: [
            { q: "Histoire ?", r: "Malaise avec nausées quelques jours avant, douleurs de la jambe droite, gêne thoracique ; ARCA le 03/11, RCP par le père.", p: 1 },
            { q: "Antécédents familiaux ?", r: "Mère : multiples embolies pulmonaires.", p: 1 },
            { q: "Antécédents personnels ?", r: "Luxation de la patella gauche (2023), douleurs épigastriques récidivantes.", p: 2 },
            { q: "Médication ?", r: "Avant : contraceptif. Maintenant : propofol, sufentanil, dobutamine, héparine, Duovent.", p: 1 },
            { q: "Aides ?", r: "Ventilation mécanique (intubée), ECMO du 03/11 au 07/11 (fémorale droite), sonde vésicale et gastrique.", p: 1 },
            { q: "Hygiène de vie ?", r: "Ni alcool ni tabac, cannabis ; alimentation entérale ; diurèse 800 à 1 500 mL/j.", p: 2 },
            { q: "BMI ?", r: "26,3 à l'entrée (72,5 kg, 1,66 m), 25 aujourd'hui.", p: 2 },
            { q: "Loisirs, situation ?", r: "Animaux, restauration, équitation ; secondaire ; vit avec son père.", p: 2 }
          ] },
          { type: "bilans", titre: "Bilans", consigne: "Choisis les bilans, dans l'ordre.", ordre: ["Constat d'attitude", "Conscience", "Paramètres vitaux", "Ventilateur", "Gazométrie", "Auscultation et sécrétions", "Cutané trophique et TVP", "Articulaire et thoracique"], items: [
            { b: "Constat d'attitude", r: "DD, pieds légèrement surélevés, pas d'agitation, sédatée.", ok: true },
            { b: "Conscience", r: "GCS 3/15 (coma artificiel).", ok: true, tests: ["glasgow"] },
            { b: "Paramètres vitaux", r: "FC 86, TA 115/64 (TAM 81), FR 18, SpO2 98 %, T° 37,8 °C.", ok: true },
            { b: "Ventilateur", r: "VAC, compliance 31,5, résistance 13, FiO2 30 %, VM 7,09 L/min, I/E 1/2, Ti 1,1 s, PEEP 5, DP 13 (noter la Pplat).", ok: true },
            { b: "Gazométrie", r: "03/11 : pH 6,98, PaCO2 45, HCO3 10,6, PaO2 63, lactates 6,9. 07/11 : pH 7,31, PaCO2 55, HCO3 27,7, PaO2 108, lactates 0,6.", ok: true },
            { b: "Auscultation et sécrétions", r: "Sibilances et crépitants à la carène et aux 2 bronches ; sécrétions > 30 mL/24 h rouges ; aspirations 2 fois par jour.", ok: true },
            { b: "Cutané trophique et TVP", r: "Amyotrophie des MI (crête tibiale visible), œdèmes des MI godet +, pas d'escarre ; ballant et Homans négatifs.", ok: true, tests: ["ra_homans"] },
            { b: "Articulaire et thoracique", r: "Pas de limitation passive ; périmètre thoracique 97,5 cm en expiration, 98,5 cm en inspiration (manque de compliance).", ok: true },
            { b: "Test de marche de 6 minutes", r: "Patiente sédatée.", ok: false }
          ] },
          { type: "choix", titre: "Objectifs", consigne: "Coche les objectifs adaptés.", src: "ra_rapep", items: [
            { t: "Court terme : surveiller paramètres et gazo, gérer l'encombrement (aspirations)", ok: true },
            { t: "Court terme : prévenir ankylose, troubles circulatoires et amyotrophie (mobilisations, électrostimulation)", ok: true },
            { t: "Moyen terme : sevrage (AI, CPAP, Boussignac), mobilité thoracique, verticalisation et marche", ok: true },
            { t: "Long terme : éducation, reconditionnement à l'effort", ok: true },
            { t: "Masser les mollets pour drainer les œdèmes sans avis", ok: false, why: "Contexte de thrombose : pas sans avis médical." }
          ] },
          { type: "lecture", titre: "Remarques du correcteur", html: "<p>Choc cardiogénique le 04/11 (FE 15 %, dysfonction du VG), stabilisé sous ECMO ; ECMO retirée le 07/11, TEA fémorale droite pour une thrombose. Le correcteur demande un langage plus scientifique, de réunir les bilans respiratoire et cardiaque, de noter la pression de plateau et de ne pas noter ce qui est inutile (salutations à une patiente sédatée).</p>" + W("Incohérences du rapport : ECMO « artério-veineux » (c'est une ECMO veino-artérielle), « obésité » avec un BMI de 25 à 26 (surpoids), « apyrétique » puis T° 37,8 °C. Voir REMARQUES.") }
        ] },
      { id: "ra_ce2", origine: "invente", src: ["ra_cr130325", "ra_patho", "ra_cr0110"], patient: "ra_pe2", titre: "Entraînement : suspicion de TVP puis d'EP chez un opéré", fiche: "Cas construit avec les données du cours. Patient opéré d'une PTH il y a 10 jours, encore peu déambulant. Mollet droit gonflé, chaud, douloureux, perte du ballant. Pendant la séance, dyspnée brutale, douleur thoracique, FC 110, SpO2 qui chute.",
        etapes: [
          { type: "bilans", titre: "Que recherches-tu ?", consigne: "Choisis et ordonne.", ordre: ["Signes locaux de TVP", "Signe de Homans", "Paramètres vitaux", "Auscultation"], items: [
            { b: "Signes locaux de TVP", r: "Rougeur, chaleur, gonflement, douleur, perte du ballant.", ok: true },
            { b: "Signe de Homans", r: "Douleur au mollet à la flexion dorsale passive.", ok: true, tests: ["ra_homans"] },
            { b: "Paramètres vitaux", r: "FC 110, SpO2 en chute, FR augmentée.", ok: true },
            { b: "Auscultation", r: "Normale : la ventilation continue, c'est la perfusion qui est atteinte.", ok: true },
            { b: "Massage du mollet", r: "Interdit tant que la TVP n'est pas exclue.", ok: false }
          ] },
          { type: "choix", titre: "Conduite", consigne: "Coche ce qui est juste.", src: "ra_cr130325", items: [
            { t: "Arrêter la séance et alerter immédiatement le médecin", ok: true },
            { t: "Installer le patient au repos, O2 selon protocole, surveiller les paramètres", ok: true },
            { t: "Wells élevé : chirurgie < 4 semaines, signes de TVP, FC > 100", ok: true },
            { t: "Continuer la marche pour « dérouiller » le mollet", ok: false, why: "Risque de migration du caillot." }
          ] },
          { type: "lecture", titre: "Correction", html: "<p>Ne pas repérer une TVP / EP invalide l'examen. Le médecin demandera les D-dimères et un angioscanner, et débutera l'anticoagulation.</p>" }
        ] }
    ]
  };

  /* ===================== FICHE 5 : KINÉ RESPIRATOIRE POST-OPÉRATOIRE ===================== */
  const postop = {
    id: "ra_postop", cell: "respi", titre: "Kiné respiratoire post-opératoire (chirurgie abdominale, petit bassin, thoracique, cardiaque) et désaturation en salle de réveil", court: "Post-op respi",
    statut: "Contenu tiré du CR 12/11/2026 et du CR 24/09/2026 (atélectasie), des notes 2024-25 (post-hystérectomie hypercapnique, salle de réveil, pancréatite, valvulopathie, syndrome restrictif), des notes de l'année antérieure (laparotomie, sleeve, lobectomie, bradycardie post-op), du cours cardio (lamotte), de la synthèse post-op, du résumé BK2 et de Duprez. Les techniques de désencombrement détaillées sont dans la fiche désencombrement.",
    resume: [
      "Complications respiratoires post-op fréquentes, surtout en chirurgie <b>abdominale haute</b> et <b>thoracique</b> : atélectasies, hypoventilation, encombrement, épanchement, pneumothorax, œdème pulmonaire, infection.",
      "Causes : anesthésie générale (relâchement musculaire, dépression des centres, curares), position (Trendelenburg en petit bassin, insufflation de CO2, ballonnement pendant des semaines), incision proche du diaphragme, douleur, gaine / sangle abdominale, obésité (pression pleurale positive aux bases), alitement, morphine, bloc du nerf phrénique.",
      "Cicatrice <b>au-dessus de l'ombilic</b> (laparotomie, abdominale haute) = plus de complications ; <b>sous l'ombilic</b> / coelioscopie = moins, sauf petit bassin en Trendelenburg chez l'obèse.",
      "Facteurs de risque : âge &gt; 60 ans, obésité, dénutrition, BPCO, tabac (arrêter <b>8 semaines</b> avant), chirurgie &gt; 3 h, CEC, anesthésie générale, incision près du diaphragme.",
      "Toujours : contexte (intubé ? conscient ? coopérant ?), <b>paramètres vitaux d'abord</b>, machines et sondes, médication, kiné pré-op ?",
      "Objectifs : prévenir les complications de décubitus (<b>phlébite +++</b>), éduquer la toux (mains ou coussin sur la cicatrice), gérer l'encombrement, lutter contre l'hypoventilation et les atélectasies, limiter le déconditionnement, verticaliser tôt, contrôler la douleur.",
      "<b>Verticaliser</b> (fauteuil, marche) rend la pression pleurale négative aux bases et les fait ventiler ; c'est le premier moyen chez l'obèse opéré (avec desserrer la gaine).",
      "Spirométrie incitative : 5 à 10 répétitions vers 80 % de la CPT, plusieurs fois par jour (synthèse) ; en chirurgie cardiaque, objectifs en % des valeurs pré-op (30 % à J2 jusqu'à 70-80 % à la sortie).",
      "Désaturation en salle de réveil : demander la chirurgie et si on peut bouger le patient, réveiller / stimuler, redresser, desserrer la gaine, travailler les volumes et les pauses inspiratoires <b>avant</b> de toucher au débit, puis O2 (lunettes, DTM / masque chirurgical), ausculter (encombrement des souches : toux ou aspiration), CPAP si atélectasie de Trendelenburg.",
      "Bloc interscalénique (épaule) : nerf phrénique (C4) touché, hémi-coupole surélevée, restriction et atélectasie du côté du bloc.",
      "Sternotomie : pas de décubitus latéral ni de grosses pressions unilatérales, exercices de bras <b>symétriques</b>, protéger la cicatrice à la toux, AFE lentes.",
      "Chirurgie cardiaque (lamotte) : kiné dès la veille ; J0 demi-assis, toux assistée ; J2 drains retirés, fauteuil, 1re marche ; J3 couloir ; J5 « syndrome du 5e jour » ; sortie à ~7 jours avec 70 à 80 % de la CV récupérée, escaliers 12 à 24 marches.",
      "Le syndrome d'hypoventilation de l'obèse en post-op peut aller jusqu'à l'acidose hypercapnique (pH 7,19, PaCO2 73) : BiPAP, fauteuil, actif ; surveiller la PAM (73 dans le cas)."
    ],
    pro: [
      { id: "physio", titre: "1. Pourquoi le poumon souffre après une chirurgie", src: ["ra_postop", "ra_bk2", "ra_cr1211", "ra_cr2409", "ra_cr270325", "ra_duprez", "ra_cr130325", "ra_lise3011"], html:
        `<p><b>Complications possibles (synthèse post-op, BK2) :</b> atélectasies, hypoventilation (≈ 90 % des patients selon BK2), encombrement, épanchements pleuraux, pneumothorax, œdème pulmonaire, infection. Elles sont surtout fréquentes en chirurgie abdominale et thoracique.</p>
        ${T([
          ["Anesthésie générale", "Relâchement complet de la musculature, curares, dépression des centres respiratoires (hypoventilation alvéolaire), diminution du tapis muco-ciliaire ; risque accru si opération &gt; 3 h."],
          ["Position opératoire", "Petit bassin : opération en Trendelenburg (tête en bas) pour remonter les viscères, qui pèsent sur le diaphragme et les bases : atélectasie. Insufflation de CO2 (coelioscopie) : ballonnement pendant quelques semaines."],
          ["Incision", "Plus elle est proche du diaphragme, plus le risque est grand : laparotomie &gt; laparoscopie ; cicatrices au-dessus de l'ombilic &gt; sous l'ombilic (Duprez)."],
          ["Douleur", "Hypoventilation, toux inefficace ; la morphine déprime en plus les centres respiratoires."],
          ["Gaine / sangle abdominale", "Augmente l'hypoventilation (CR 12/11/2026) : la desserrer (avec l'accord du chirurgien)."],
          ["Obésité", "La masse abdominale refoule le diaphragme ; en DD la pression pleurale devient positive aux bases : atélectasie compressive."],
          ["Alitement / décubitus", "Course diaphragmatique entravée, stase, déconditionnement."],
          ["Hypotonie abdominale", "La sangle relâchée ne soutient plus les viscères : atélectasies basales, pression intra-abdominale."],
          ["Bloc du nerf phrénique (C4)", "Chirurgie de l'épaule sous bloc interscalénique : parésie d'une hémi-coupole, qui remonte à la radio : restriction, atélectasie."],
          ["Parésie diaphragmatique après chirurgie abdominale", "Coupole surélevée (notes 30/11)."]
        ], ["Cause", "Mécanisme"])}
        <p><b>Syndrome restrictif post-opératoire (CR 13/03/2025) :</b> causes : douleur, contentions, cicatrices, anesthésie générale, cyphoscoliose, BPCO (syndrome mixte), atteinte phrénique, obésité : hypoventilation, puis atélectasie. Duprez : restriction par les viscères, l'anesthésie, les curares, la position déclive.</p>
        <p><b>L'atélectasie (CR 24/09/2026) :</b> zone blanche à la radio ; compressive aux bases chez l'obèse allongé, après chirurgie abdominale ou du petit bassin, avec une sangle abdominale. Traitement : CPAP en premier, puis verticalisation, puis faire bouger le patient.</p>
        ${W("Le CR 24/09/2026 écrit « atélectasie : blanc (espace mort) ». Une zone atélectasiée est perfusée mais non ventilée : c'est un effet shunt, pas un espace mort (le CR 12/11/2026 associe d'ailleurs l'effet shunt aux bases). Les notes 30/11 écrivent aussi « Ppl +5 mmHg » en cas d'hypotonie abdominale : la pression pleurale normale est négative. Voir REMARQUES.")}
        <p><b>Pourquoi verticaliser (CR 27/03/2025 et 12/11/2026) :</b> couchée, la patiente obèse a une mécanique diaphragmatique entravée et une pression pleurale positive aux bases ; debout ou au fauteuil, la masse abdominale descend, la pression pleurale redevient négative et les bases ventilent ; l'hyperventilation de l'effort actif recrute les zones hypoventilées.</p>` },

      { id: "fdr", titre: "2. Facteurs de risque et préparation pré-opératoire", src: ["ra_bk2", "ra_postop", "ra_lamotte"], html:
        `${T([["Âge &gt; 60 ans", "Risque augmenté"], ["Obésité", "Niveau de preuve B (BK2)"], ["Dénutrition", "Risque augmenté"], ["BPCO", "Risque multiplié par 3 à 5 (niveau A)"], ["Tabac", "Arrêter au moins 8 semaines avant (niveau A, Warner 1984) : le tabac paralyse le tapis muco-ciliaire, les sécrétions stagnent"], ["Durée &gt; 3 h", "Anesthésie prolongée"], ["CEC", "Chirurgie cardiaque"], ["Anesthésie générale", "Plutôt que locorégionale"], ["Site", "Près du diaphragme : anévrisme de l'aorte abdominale, chirurgie thoracique non cardiaque, abdominale haute (Arozullah 2001)"]], ["Facteur de risque (BK2)", "Précision"])}
        <p><b>Kiné pré-opératoire (synthèse post-op, lamotte) :</b> éducation aux techniques, ce qui diminue les complications : entraînement des muscles inspiratoires (EMI), réduire au maximum l'encombrement avant l'opération, apprendre la spirométrie incitative et noter une valeur de départ, réhabilitation à l'effort. En chirurgie cardiaque : « pré-op 1 » théorique (idéalement avec la famille : déroulement du séjour, USI, retour, réadaptation, équipe) et « pré-op 2 » pratique (respirations costales hautes, moyennes, abdominales, technique de toux, précautions : perroquet, exercices asymétriques, Valsalva ; test au spiromètre ; note kiné obligatoire).</p>
        <p><b>CPAP préventive (BK2) :</b> recrutement alvéolaire à environ 5 cmH2O, 3 fois 30 minutes par jour, efficace sur la récupération des paramètres et la prévention des complications post-op abdominales et thoraciques.</p>` },

      { id: "bilans", titre: "3. Anamnèse et bilans du patient opéré", src: ["ra_postop", "ra_cr211124", "ra_cr270325", "ra_lise1502", "ra_cr130225"], html:
        `<p><b>Contexte d'abord :</b> intubé ? ventilé ? inconscient ? alité ? coopérant ? Puis <b>paramètres vitaux</b> (monitoring), machines (CVVH = dialyse continue chez l'instable), sondes, drains, médication en pousse-seringue et per os, kiné pré-op.</p>
        <p><b>Anamnèse ciblée :</b> type de chirurgie et date, voie d'abord, durée, complications per-op, antécédents respiratoires (BPCO, SAOS), tabac (Brinkman), BMI, médication (antalgiques, anticoagulants, diurétiques), état antérieur, logement (étage ?), objectifs.</p>
        ${T([["Constat d'attitude", "Position, O2 et interface, drains (Redon, pleuraux), sondes, cicatrice (siège, pansement, signes inflammatoires), gaine, perfusions"], ["Paramètres vitaux", "FC, TA et PAM, SpO2 avec FiO2, FR, T°"], ["Gazométrie", "Hypoxémie, hypercapnie, acidose ?"], ["Conscience", "GCS (sédation résiduelle ?)"], ["Bilan respiratoire", "Ventilation à bas volume, superficielle ? Auscultation (hypoventilation basale, encombrement), toux (efficacité, douleur), crachats, dyspnée (Borg en aigu). Pas d'ampliation thoracique juste après une opération (CR 21/11/2024)"], ["Spirométrie incitative", "Valeur de référence pré-op ou normes selon âge, taille, sexe"], ["Douleur", "EN, lien avec la respiration et la toux"], ["Cutané trophique", "Pansement, signes inflammatoires, œdèmes des MI, escarres, signes de TVP"], ["Musculaire / articulaire", "Souvent non pertinents à J2 chez un patient en forme avant ; pertinents après un long séjour (amyotrophie)"], ["Fonctionnel", "Avec l'accord du médecin : lever, fauteuil, marche, 6MWT plus tard"], ["Psychologique", "Anxiété (chirurgie du cœur)"]], ["Bilan", "Contenu"])}
        <p><b>PAM :</b> une PAM basse (73 dans le cas post-hystérectomie) fait souffrir les reins ; le seuil minimal de perfusion cité ailleurs est 60 mmHg.</p>` },

      { id: "obj", titre: "4. Objectifs post-opératoires", src: ["ra_postop", "ra_cr211124", "ra_cr130225", "ra_cr200225"], html:
        `<p><b>Objectifs de la synthèse post-op :</b></p>
        <ol>
          <li><b>Prévenir les complications de décubitus</b> : phlébite +++, troubles cutanés (escarres), stase urinaire, ankylose, retentissement psychologique.</li>
          <li><b>Éduquer la toux</b> : maintenir la plaie avec les mains ou une contention élastique (sans créer d'hypoventilation par la contention).</li>
          <li><b>Gérer l'encombrement</b> : aérosolthérapie pour fluidifier (attention à la sur-fluidification qui augmente le volume à évacuer), humidification ORL, techniques validées, aspiration si toux inefficace et encombrement important.</li>
          <li><b>Lutter contre l'hypoventilation</b> pour éviter atélectasie et hypercapnie : spirométrie incitative, 5 à 10 répétitions à 80 % de la CPT, plusieurs fois par jour.</li>
          <li><b>Limiter le déconditionnement musculaire.</b></li>
          <li><b>Verticalisation précoce</b>, déambulation rapide.</li>
          <li><b>Gérer la douleur +++</b> : patient analgésié au maximum ; moins de douleur = plus d'expansion thoracique, meilleure ventilation et drainage ; la morphine déprime les centres respiratoires.</li>
        </ol>
        <p><b>Valvulopathie à J2 (CR 21/11/2024) :</b> lutter contre l'encombrement ; lutter contre l'hypoventilation et les atélectasies (spirométrie) ; améliorer la tolérance à l'effort (marche) ; lutter contre l'amyotrophie et le déconditionnement ; éduquer la toux (main sur la cicatrice pendant les hyperpressions).</p>
        <p><b>Patiente pancréatite intubée (CR 13/02 et 20/02/2025) :</b></p>
        ${T([["Préserver les amplitudes", "Mobilisations"], ["Gérer l'encombrement", "Aspiration, positions (pas de techniques manuelles chez cette intubée)"], ["Prévenir les complications", "Changements de position, matelas"], ["Douleur", "Communication à l'équipe, sophrologie, hypnose"], ["Amyotrophie", "Actif dès que possible"], ["Sevrage", "Verticaliser pour aider au sevrage"]], ["Objectif", "Moyen"])}
        <p><b>Court terme :</b> SpO2 et gazo correctes, volumes récupérés, pas d'encombrement, douleur contrôlée, fauteuil. <b>Moyen terme :</b> marche autonome, escaliers, sevrage de l'O2. <b>Long terme :</b> retour à domicile, réadaptation (cardiaque : 4 semaines pour les coronariens, 4 à 6 pour les valvulaires).</p>` },

      { id: "ttt", titre: "5. Traitement : techniques post-opératoires", src: ["ra_postop", "ra_cr211124", "ra_cr270325", "ra_lise3011", "ra_lisevi", "ra_lamotte", "ra_casrapport", "ra_cr200225", "ra_cr130325"], html:
        `${T([
          ["Verticalisation précoce", "Fauteuil (avec l'accord du médecin), puis marche. Vérifier la SpO2 au fauteuil et augmenter l'O2 si besoin. CI au fauteuil : TA très basse, neurochirurgie, drain cérébral."],
          ["Spirométrie incitative", "Inspiration lente et profonde, pause télé-inspiratoire ; 5 à 10 répétitions à 80 % de la CPT, plusieurs fois par jour ; objectif selon les normes (âge, taille, sexe) ou la valeur pré-op."],
          ["Exercices inspiratoires, EDIC", "Poumon hypoventilé en supra-latéral ; pause télé-inspiratoire ; travail des volumes avant d'augmenter le débit d'O2."],
          ["Toux assistée", "Main du kiné ou du patient, coussin ou essuie sur la cicatrice ; pression sur l'abdomen ; position de toux."],
          ["Désencombrement", "AFE lentes plutôt que rapides (douleur), ELTGOL, DA, ACBT, adaptés ; travail infra-douloureux ; aérosol avant la séance."],
          ["CPAP", "Atélectasie (Trendelenburg, obésité) ; prévention 5 cmH2O, 3 × 30 min/j."],
          ["BiPAP", "Si acidose hypercapnique (syndrome d'hypoventilation de l'obèse)."],
          ["Desserrer la gaine", "Améliore la compliance (demander au chirurgien)."],
          ["Mobilisations actives", "MI et MS (symétriques si sternotomie), exercices au lit, au bord du lit, debout ; lutte contre la phlébite et l'amyotrophie."],
          ["Gestion de la douleur", "Installation, communication à l'équipe, prise raisonnée des antalgiques avant la séance."]
        ], ["Moyen", "Modalités"])}
        <p><b>Aérosols (lamotte) :</b> débit 8 L/min, 5 à 10 minutes maximum, patient et nébuliseur verticaux, respiration buccale, avant la kiné de préférence, pas dans l'heure qui précède le coucher, nettoyage.</p>
        <p><b>Lobectomie inférieure droite (notes VI-VNI) :</b> extubée en salle de réveil, drain pleural, syndrome restrictif avec douleur (vérifier l'ampliation), SpO2 90 %, DD. J0 : fauteuil, exercices inspiratoires, augmenter les volumes, position de toux avec pression sur l'abdomen, pause télé-inspiratoire, adapter débit et interface. J1 : marche. J4 : AFE, ELTGOL ciblé, DL gauche pour aérer le poumon droit. En cabinet ensuite : adhérences, EDIC, renforcement, tests sous-maximaux (lever de chaise, step).</p>
        <p><b>Syndrome restrictif (trame CR 13/03/2025) :</b> marcher pour ventiler ; EDIC en supra-latéral, ELTGOL en infra-latéral.</p>` },

      { id: "reveil", titre: "6. Désaturation en salle de réveil : algorithme du cours", src: ["ra_lise3011", "ra_cr200225", "ra_lise2504", "ra_vnicas", "ra_recap"], html:
        `<p><b>Laparotomie exploratrice en salle de réveil (notes 30/11) :</b> masque réservoir 15 L/min, SpO2 85 % (si le débit inspiratoire dépasse le débit d'O2, le sac se vide) ; intubé pendant l'opération, RAS ; revenu depuis 20 minutes ; pas d'antécédent ni d'infection ; endormi en DD ; pas d'encombrement, bases un peu moins ventilées.</p>
        ${T([["1", "Réveiller le patient", "Sédation résiduelle : hypoventilation"], ["2", "Semi-assis si autorisé (guidé par la douleur)", "SpO2 88 %"], ["3", "Desserrer la gaine (demander au chirurgien)", "SpO2 90 %"], ["4", "Inspirations profondes avec pause télé-inspiratoire", "SpO2 100 %"], ["5", "Passer aux lunettes 6 L/min", "SpO2 92 %"], ["6", "Ajouter un DTM (ou un masque chirurgical)", "SpO2 98 %"]], ["Étape", "Action", "Résultat dans le cas"])}
        <p>Si hypoventilation du poumon droit : séances en pression positive ou EDIC ; DL gauche (aération du poumon droit, EDIC) ou DL droit (ventilation). Douleur intense : prévenir le médecin.</p>
        <p><b>Chirurgie obstétrique / petit bassin (CR 20/02/2025) :</b> désaturation au masque 6 L/min. Demander la chirurgie et si on peut la bouger ; la redresser en semi-assis, augmenter le débit, contrôler la SpO2, desserrer la gaine ; hypoventilation par la sédation : la réveiller, la stimuler, travailler les volumes, les pauses inspiratoires et les techniques inspiratoires <b>avant même de toucher au débit</b> ; elle a été intubée : ausculter (encombrement des bronches souches : la faire tousser, mais c'est douloureux, donc aspiration) ; si rien ne marche, restriction par la position en Trendelenburg : atélectasies : <b>CPAP</b>.</p>
        <p><b>Épaule sous bloc (CR 20/02/2025, VNI cas gazo) :</b> masque réservoir 15 L/min, SpO2 80 % (version VNI : FR très élevée, SpO2 84 %, TA 163/66, pH et PaCO2 normaux, somnolent). Nerf phrénique piqué pendant l'opération : insuffisance d'une hémi-coupole, qui remonte sur la radio ; moins de bruit du côté du bloc ; restriction, atélectasie. Conduite : augmenter l'O2 ou changer d'interface, redresser, radio, CPAP.</p>
        <p><b>Sleeve (notes 25/04) :</b> 43 ans, 154 kg pour 155 cm, 3 césariennes, canal carpien, bande de corps, antidouleurs, lunettes 4 L/min ; radio : atélectasies (les masses compriment, pression pleurale positive) ; paramètres stables : fauteuil puis marche.</p>` },

      { id: "thorax", titre: "7. Chirurgie thoracique et cardiaque", src: ["ra_lamotte", "ra_scaillet", "ra_cr211124", "ra_lisevi"], html:
        `<p><b>Chirurgie thoracique :</b> lobectomie (deux drains, le chirurgien crée un pneumothorax qu'il faut vider), pneumonectomie (pas de drain). Voir la fiche pneumothorax pour le bocal. Syndrome restrictif douloureux, atélectasie, encombrement : volumes, toux protégée, verticalisation, marche dès J1.</p>
        <p><b>Chirurgie cardiaque (lamotte) :</b> la kiné débute dès l'événement aigu, ou la veille pour une intervention programmée. Le but : lutter contre l'encombrement, les atélectasies et l'hypoventilation (KR et aérosols), contribuer au contrôle de la douleur, mobiliser (très peu de passif, surtout de l'actif) et faire déambuler.</p>
        ${T([["Sternotomie", "Éviter la KR en décubitus latéral et les pressions unilatérales importantes ; exercices de bras toujours symétriques"], ["Mini-thoracotomie (plastie mitrale, CIA, pontage unique)", "Toutes les techniques en tenant compte des cicatrices ; bras asymétriques possibles, éviter d'abord les grosses tractions du côté de la cicatrice"], ["Endoscopique", "Toutes les techniques"], ["Mini-invasif, cœur battant", "Vigilance : poumon gauche (ou droit) déflaté pendant une partie de l'intervention ; la taille de la cicatrice n'indique pas l'importance de la kiné"]], ["Abord", "Conséquences kiné"])}
        <p><b>Jour par jour :</b></p>
        ${T([["Veille", "Pré-op 1 (théorie) et pré-op 2 (pratique, spiromètre)"], ["J0", "Sevrage (T-tube, gazo, extubation) ; KR en demi-assis, toux assistée, AFE, expectoration ; mobilisations passivo-actives"], ["J1", "Retour en salle ; KR demi-assis, toux, mobilisations actives, contrôle de la douleur ; bas de contention"], ["J2", "Retrait des drains, sonde, masque ; spiromètre ≈ 30 % du pré-op ; exercices au lit (bras symétriques si sternotomie), fauteuil, 1re marche en chambre"], ["J3", "Spiromètre 40 à 50 % ; 1re marche dans le couloir puis environ toutes les 2 h"], ["J4", "Intensification"], ["J5", "Syndrome du 5e jour ; spiromètre 50 à 60 % ; marches libres courtes et fréquentes (5 à 6 par jour)"], ["J6", "Pontés : vélo si pas de trouble du rythme depuis 24 à 48 h, Hb &gt; 10, pas d'infarctus per-op, FC de repos &lt; 100 ; valvulaires : en principe non"], ["Sortie", "Marche hors du service, escaliers 12 à 24 marches, spiromètre 70 à 80 %, conseils (charges, conduite), réadaptation (4 semaines coronariens, 4 à 6 valvulaires), chirurgien à 6 semaines"]], ["Jour", "Kinésithérapie"])}
        <p><b>Repères :</b> déambulation autonome à 3 ou 4 jours, séjour moyen environ 7 jours ; récupérer 70 à 80 % de la CV avant la sortie. <b>FA post-op</b> : banale (1 patient sur 3), parfois asymptomatique : prendre le pouls. <b>Sterno-médiastinite</b> : 80 % de décès sans traitement contre 5 % avec traitement par lambeaux.</p>` },

      { id: "pieges", titre: "8. Pièges du jury et red flags", src: ["ra_postop", "ra_cr200225", "ra_cr270325", "ra_lamotte", "ra_cr150525", "ra_cr211124"], html:
        `<ul>
          <li><b>Monter l'O2 en premier</b> chez l'opéré qui désature : non ; d'abord le réveiller, le redresser, desserrer la gaine, faire des volumes et des pauses inspiratoires.</li>
          <li><b>Faire bouger sans savoir quelle chirurgie</b> : toujours demander l'opération et l'autorisation de mobiliser.</li>
          <li><b>Décubitus latéral ou exercices asymétriques avec une sternotomie</b> : à éviter.</li>
          <li><b>AFE rapides sur une cicatrice fraîche</b> : douloureuses, préférer des AFE lentes et protéger la cicatrice.</li>
          <li><b>Contention trop serrée</b> : crée de l'hypoventilation.</li>
          <li><b>Sur-fluidifier</b> un patient qui tousse mal : augmente le volume à évacuer.</li>
          <li><b>Oublier la phlébite</b> : complication de décubitus prioritaire ; chercher les signes de TVP.</li>
          <li><b>Faire l'ampliation thoracique à J2</b> : pas pertinent juste après l'opération.</li>
          <li><b>Red flags :</b> hémorragie (Hb qui baisse, TA qui chute, drain qui saigne), PAM basse, désaturation qui ne répond pas, dyspnée brutale (EP), arythmie (FA post-op 1/3), fièvre et cicatrice inflammatoire (infection, sterno-médiastinite), acidose hypercapnique.</li>
        </ul>` }
    ],
    qcm: [
      q("sp1", "physio", "Complications respiratoires post-op possibles " + P + " :", ["Atélectasies", "Épanchements pleuraux", "Encombrement", "Infection"], ["Fracture vertébrale"], "ra_postop"),
      q("sp2", "physio", "Chirurgies avec le plus de complications respiratoires :", ["Abdominale et thoracique"], ["Chirurgie de la main", "Chirurgie de la cataracte", "Arthroscopie du genou"], "ra_postop"),
      q("sp3", "physio", "Hypoventilation post-op : fréquence citée par BK2 :", ["≈ 90 %"], ["≈ 1 %", "≈ 10 %", "0 %"], "ra_bk2"),
      q("sp4", "physio", "Pourquoi l'anesthésie générale fait hypoventiler " + P + " ?", ["Relâchement complet de la musculature", "Dépression des centres respiratoires", "Diminution du tapis muco-ciliaire"], ["Elle augmente la compliance", "Elle stimule le diaphragme"], "ra_postop"),
      q("sp5", "physio", "Chirurgie du petit bassin : position opératoire et conséquence ?", ["Trendelenburg (tête en bas) : les viscères pèsent sur les bases, atélectasie"], ["Proclive : hyperventilation", "Décubitus ventral : pneumothorax", "Assis : aucune conséquence"], "ra_cr1211"),
      q("sp6", "physio", "Pourquoi les patients restent ballonnés des semaines après une coelioscopie du petit bassin ?", ["On injecte du CO2 pour avoir plus d'espace"], ["On injecte de l'O2 pur", "On retire le diaphragme", "On laisse les drains"], "ra_cr270325"),
      q("sp7", "physio", "Cicatrice au-dessus de l'ombilic (Duprez) :", ["Plus de complications (laparotomie, proche du diaphragme)"], ["Moins de complications", "Aucune différence", "Pas de complication possible"], "ra_duprez"),
      q("sp8", "physio", "Laparotomie ou laparoscopie : laquelle donne plus de complications respiratoires ?", ["La laparotomie"], ["La laparoscopie", "Identique", "Aucune n'en donne"], "ra_bk2"),
      q("sp9", "physio", "Effet de la sangle / gaine abdominale post-op (CR 12/11/2026) :", ["Augmente l'hypoventilation"], ["Augmente la compliance", "Supprime la douleur", "Prévient la TVP"], "ra_cr1211"),
      q("sp10", "physio", "Obèse en DD : pression pleurale aux bases ?", ["Elle devient positive"], ["Elle devient très négative", "Elle reste à -10 cmH2O", "Elle est nulle partout"], "ra_cr1211"),
      q("sp11", "physio", "Chirurgie de l'épaule sous bloc, SpO2 80 % sous 15 L : mécanisme ?", ["Nerf phrénique touché : hémi-coupole parétique, restriction, atélectasie"], ["Pneumonie à pneumocoque", "OAP hypertensif", "Embolie gazeuse"], "ra_cr200225"),
      q("sp12", "physio", "Racine principale du nerf phrénique :", ["C4"], ["C7", "T1", "L1"], "ra_cr200225"),
      q("sp13", "physio", "Paralysie phrénique : radio ?", ["Hémi-coupole surélevée du côté atteint"], ["Coupoles aplaties", "Cœur en goutte", "Hyperclarté bilatérale"], "ra_cr200225"),
      q("sp14", "physio", "Causes de syndrome restrictif post-op (CR 13/03/2025) " + P + " :", ["Douleur", "Contentions et cicatrices", "Anesthésie générale", "Obésité"], ["Hyperhydratation orale"], "ra_cr130325"),
      q("sp15", "physio", "Une zone atélectasiée crée plutôt :", ["Un effet shunt (perfusée, non ventilée)"], ["Un espace mort pur", "Une hyperventilation locale", "Une hyperinflation"], "ra_cr1211", "Le CR 24/09 écrit « espace mort » : c'est inexact (voir REMARQUES)."),
      q("sp16", "physio", "Pourquoi verticaliser l'obèse opérée hypoventilante ?", ["La pression pleurale redevient négative aux bases, qui ventilent mieux"], ["Pour augmenter la PaCO2", "Pour reposer le diaphragme", "Pour faire baisser la SpO2"], "ra_cr270325"),
      q("sp17", "physio", "Morphine post-op : effet respiratoire ?", ["Dépression des centres respiratoires"], ["Bronchodilatation majeure", "Hyperventilation", "Aucun"], "ra_postop"),
      q("sp18", "physio", "Diminuer la douleur permet :", ["Plus d'expansion thoracique, meilleure ventilation et drainage"], ["Une hypoventilation", "Plus d'atélectasies", "Une toux moins efficace"], "ra_postop"),

      q("sf1", "fdr", "Combien de temps avant l'opération arrêter le tabac ?", ["8 semaines"], ["1 jour", "1 semaine", "1 an obligatoirement"], "ra_postop"),
      q("sf2", "fdr", "Pourquoi le tabac augmente les complications ?", ["Parésie du tapis muco-ciliaire : stagnation des sécrétions"], ["Il augmente la compliance", "Il fluidifie le mucus", "Il dilate les bronches"], "ra_postop"),
      q("sf3", "fdr", "BPCO : multiplication du risque post-op (BK2) :", ["× 3 à 5"], ["× 1,1", "× 50", "Aucun"], "ra_bk2"),
      q("sf4", "fdr", "Facteurs de risque (BK2) " + P + " :", ["Âge > 60 ans", "Obésité", "Durée > 3 h", "Incision proche du diaphragme"], ["Âge < 30 ans sans antécédent"], "ra_bk2"),
      q("sf5", "fdr", "Sites à haut risque selon Arozullah 2001 " + P + " :", ["Anévrisme de l'aorte abdominale", "Chirurgie thoracique non cardiaque", "Abdominale haute"], ["Chirurgie du pied"], "ra_bk2"),
      q("sf6", "fdr", "Kiné pré-op (synthèse) : contenu " + P + " :", ["Entraînement des muscles inspiratoires", "Réduire l'encombrement", "Apprendre la spirométrie incitative", "Réhabilitation à l'effort"], ["Repos strict"], "ra_postop"),
      q("sf7", "fdr", "CPAP préventive post-op (BK2) :", ["≈ 5 cmH2O, 3 × 30 min par jour"], ["20 cmH2O en continu", "1 cmH2O 5 min", "Interdite"], "ra_bk2"),
      q("sf8", "fdr", "Chirurgie cardiaque : quand débuter la kiné pour une intervention programmée ?", ["La veille (pré-op)"], ["À J7", "Après la sortie", "Jamais"], "ra_lamotte"),
      q("sf9", "fdr", "Pourquoi faire des séances de spirométrie en pré-op (CR 21/11/2024) " + P + " ?", ["Apprendre à manipuler le dispositif", "Avoir une valeur de départ"], ["Pour retarder l'opération", "Pour faire baisser la TA"], "ra_cr211124"),

      q("sb1", "bilans", "Première chose à regarder chez un opéré hospitalisé :", ["Les paramètres vitaux (monitoring)"], ["La force du quadriceps", "La goniométrie", "Le test de Lachman"], "ra_postop"),
      q("sb2", "bilans", "CVVH :", ["Dialyse continue chez le patient instable sur le plan hémodynamique"], ["Ventilation non invasive", "Cathéter artériel", "Drain pleural"], "ra_postop"),
      q("sb3", "bilans", "Ampliation thoracique juste après une opération (CR 21/11/2024) :", ["On ne la fait pas"], ["Indispensable en premier", "À faire toutes les heures", "Seulement en DV"], "ra_cr211124"),
      q("sb4", "bilans", "Spirométrie incitative : quelle référence fixer comme objectif sans valeur pré-op ?", ["Les normes selon âge, taille et sexe"], ["Celle du voisin de chambre", "Toujours 500 mL", "Aucune"], "ra_cr211124"),
      q("sb5", "bilans", "Valvulopathie J2 : bilans articulaire et musculaire ?", ["Peu pertinents (2 jours, patient en forme avant)"], ["Indispensables en premier", "Obligatoires à chaque séance", "Prioritaires sur l'auscultation"], "ra_cr211124"),
      q("sb6", "bilans", "Bilan psychologique pertinent en chirurgie cardiaque :", ["Anxiété (on touche au cœur)"], ["Score de MMSE systématique", "Aucun", "Test de Beck obligatoire"], "ra_cr211124"),
      q("sb7", "bilans", "PAM de 73 mmHg dans le cas post-hystérectomie : organe qui souffre en premier selon le cours ?", ["Les reins"], ["Les os", "La peau", "Les muscles oculaires"], "ra_cr270325"),
      q("sb8", "bilans", "Lever le patient opéré : condition préalable ?", ["L'accord du médecin"], ["L'accord de la famille seulement", "Aucune", "L'avis du voisin"], "ra_cr211124"),
      q("sb9", "bilans", "Échelle de dyspnée en aigu post-op :", ["Borg"], ["Sadoul", "Tinetti", "Berg"], "ra_cr211124"),

      q("so1", "obj", "Complication de décubitus prioritaire (+++) en post-op :", ["La phlébite"], ["La cataracte", "L'hallux valgus", "La lombalgie"], "ra_postop"),
      q("so2", "obj", "Éducation à la toux post-op :", ["Maintenir la plaie avec les mains ou une contention, sans créer d'hypoventilation"], ["Interdire la toux", "Tousser allongé à plat", "Comprimer fort le thorax en permanence"], "ra_postop"),
      q("so3", "obj", "Risque de l'aérosolthérapie mal dosée :", ["Sur-fluidification : plus de volume à évacuer"], ["Bronchospasme systématique", "Pneumothorax", "Aucun"], "ra_postop"),
      q("so4", "obj", "Spirométrie incitative (synthèse) : dosage ?", ["5 à 10 répétitions à 80 % de la CPT, plusieurs fois par jour"], ["1 répétition par semaine", "100 répétitions d'affilée à 10 %", "Seulement la veille de la sortie"], "ra_postop"),
      q("so5", "obj", "Patiente pancréatite intubée : gestion de l'encombrement ?", ["Aspiration et positions, pas de techniques manuelles"], ["AFE rapides vigoureuses", "Drainage autogène", "Bulling"], "ra_cr200225"),
      q("so6", "obj", "Réadaptation cardiaque après chirurgie : durée pour les coronariens ?", ["4 semaines post-op"], ["4 jours", "1 an", "Aucune"], "ra_lamotte"),
      q("so7", "obj", "Valvulopathie J2 : objectifs " + P + " :", ["Lutter contre l'encombrement", "Lutter contre l'hypoventilation et les atélectasies", "Améliorer la tolérance à l'effort"], ["Renforcer les fléchisseurs du poignet en priorité"], "ra_cr211124"),
      q("so8", "obj", "Douleur de la patiente intubée : moyens " + P + " :", ["Communication à l'équipe", "Sophrologie, hypnose"], ["Augmenter la PEEP", "Clamper le drain"], "ra_cr200225"),

      q("st1", "ttt", "Contre-indications à la mise au fauteuil (CR 15/05/2025) " + P + " :", ["TA très basse", "Neurochirurgie", "Drain cérébral"], ["Patient obèse", "Cicatrice abdominale"], "ra_cr150525"),
      q("st2", "ttt", "Au fauteuil, que vérifier en priorité ?", ["La SpO2 (désature-t-il ?)"], ["La glycémie", "Les réflexes", "La goniométrie"], "ra_cr270325"),
      q("st3", "ttt", "Pourquoi faire de l'actif chez l'obèse hypoventilante ?", ["L'hyperventilation de l'effort recrute les zones hypoventilées"], ["Pour faire monter la PaCO2", "Pour la fatiguer", "Pour baisser la SpO2"], "ra_cr270325"),
      q("st4", "ttt", "Sternotomie : précautions " + P + " :", ["Pas de KR en décubitus latéral", "Pas de pressions unilatérales importantes", "Exercices de bras symétriques"], ["Tractions asymétriques fortes", "AFE rapides sur le sternum"], "ra_lamotte"),
      q("st5", "ttt", "Valvulopathie J2 encombrée : quelles AFE ?", ["Lentes (les rapides sont douloureuses)"], ["Rapides et fortes", "Aucune technique", "Uniquement le bulling"], "ra_cr211124"),
      q("st6", "ttt", "Pendant une hyperpression ou la toux, que fait le patient avec sa cicatrice ?", ["Il pose la main (ou un coussin) dessus"], ["Il la laisse libre", "Il la masse", "Il retire le pansement"], "ra_cr211124"),
      q("st7", "ttt", "Aérosol (lamotte) : débit et durée ?", ["8 L/min, 5 à 10 minutes maximum"], ["1 L/min, 1 heure", "15 L/min, 30 minutes", "Aucune règle"], "ra_lamotte"),
      q("st8", "ttt", "Aérosol : quand éviter de le faire ?", ["Dans l'heure qui précède le coucher"], ["Avant la kiné", "Le matin", "Assis"], "ra_lamotte"),
      q("st9", "ttt", "Lobectomie inférieure droite : à J4, position pour aérer le poumon droit ?", ["DL gauche"], ["DL droit", "Trendelenburg", "Décubitus ventral"], "ra_lisevi"),
      q("st10", "ttt", "Lobectomie : quand la marche ?", ["J1"], ["J10", "Après 1 mois", "Jamais avec un drain"], "ra_lisevi"),
      q("st11", "ttt", "Gaine abdominale serrée chez un opéré qui désature :", ["La desserrer (avec l'accord du chirurgien)"], ["La serrer davantage", "L'ignorer", "La couper sans demander"], "ra_cr200225"),
      q("st12", "ttt", "Syndrome restrictif : trame du CR 13/03/2025 " + P + " :", ["Marcher pour ventiler", "EDIC en supra-latéral", "ELTGOL en infra-latéral"], ["Repos au lit", "Bulling"], "ra_cr130325"),
      q("st13", "ttt", "Atélectasie de Trendelenburg qui résiste aux techniques inspiratoires :", ["CPAP"], ["BiPAP systématique", "Bulling", "Diurétiques"], "ra_cr200225"),
      q("st14", "ttt", "Cas post-hystérectomie : gazo sous VNI pH 7,19, PaCO2 73, PaO2 64, HCO3 31. Traitement ?", ["BiPAP"], ["CPAP seule", "Lunettes 1 L", "Aucun"], "ra_cr270325", "Acidose hypercapnique : il faut ventiler."),
      q("st15", "ttt", "Cas post-hystérectomie, gazo de 13 h après BiPAP : pH 7,31, PaCO2 53, HCO3 27 :", ["Amélioration nette, encore une légère acidose"], ["Aggravation", "Alcalose métabolique", "Gazo normale de sportif"], "ra_cr270325"),
      q("st16", "ttt", "Calcul : obèse post-hystérectomie, PaCO2 73 et HCO3 31. pH attendu (Henderson-Hasselbalch) ?", ["≈ 7,25"], ["≈ 7,55", "≈ 7,40", "≈ 6,80"], "ra_cr270325", "6,1 + log(31 / (0,03 × 73)) = 6,1 + log(14,2) ≈ 7,25 ; le CR donne 7,19 : ordre de grandeur cohérent."),

      q("sr1", "reveil", "Laparotomie, salle de réveil, 85 % au masque réservoir. Première action du cours ?", ["Réveiller le patient"], ["Augmenter l'O2 au maximum", "L'intuber", "Le mettre en Trendelenburg"], "ra_lise3011"),
      q("sr2", "reveil", "Ordre du cours pour le patient laparotomisé :", ["Réveiller, semi-assis, desserrer la gaine, inspirations avec pause, lunettes, DTM"], ["DTM, lunettes, réveiller, gaine", "Intubation, puis réveil", "Trendelenburg, puis O2"], "ra_lise3011"),
      q("sr3", "reveil", "Après les inspirations avec pause télé-inspiratoire, SpO2 du patient :", ["100 %"], ["70 %", "85 %", "Inchangée"], "ra_lise3011"),
      q("sr4", "reveil", "Si pas de DTM, que mettre par-dessus les lunettes ?", ["Un masque chirurgical"], ["Rien", "Un sac plastique", "Un masque réservoir sans O2"], "ra_lise3011"),
      q("sr5", "reveil", "Masque réservoir : pourquoi la SpO2 peut-elle rester basse ?", ["Le sac se vide si le débit inspiratoire dépasse le débit d'O2"], ["Il délivre de l'air ambiant pur", "Il augmente la PaCO2", "Il est toujours défectueux"], "ra_lise3011"),
      q("sr6", "reveil", "Salle de réveil obstétrique : quoi travailler AVANT de toucher au débit ?", ["Les volumes, les pauses et techniques inspiratoires"], ["Le renforcement des MI", "La marche", "La spirométrie forcée"], "ra_cr200225"),
      q("sr7", "reveil", "Salle de réveil obstétrique, encombrement des souches, toux douloureuse :", ["Aspiration"], ["AFE rapides", "Ignorer", "Bulling"], "ra_cr200225"),
      q("sr8", "reveil", "Questions à poser avant de toucher à l'opérée qui désature " + P + " :", ["Quelle chirurgie a-t-elle subie ?", "Peut-on la bouger ?"], ["Quelle est sa couleur préférée ?", "A-t-elle un chien ?"], "ra_cr200225"),
      q("sr9", "reveil", "Épaule sous bloc : à l'auscultation ?", ["Moins de bruit du côté du bloc"], ["Crépitants bilatéraux", "Stridor", "Normal"], "ra_cr200225"),
      q("sr10", "reveil", "Sleeve 154 kg : radio d'atélectasies, paramètres stables. Conduite ?", ["Fauteuil puis marche"], ["Repos au lit 1 semaine", "Intubation", "Trendelenburg"], "ra_lise2504"),
      q("sr11", "reveil", "Pourquoi l'obèse fait-elle des atélectasies (notes 25/04) ?", ["Les masses compriment, la pression pleurale devient positive"], ["Elle hyperventile", "Elle a trop de surfactant", "Elle a un pneumothorax"], "ra_lise2504"),
      q("sr12", "reveil", "Douleur intense en salle de réveil :", ["Prévenir le médecin"], ["Ne rien dire", "Masser la cicatrice", "Faire tousser fort"], "ra_lise3011"),

      q("sc1", "thorax", "Sortie de chirurgie cardiaque : CV à récupérer ?", ["70 à 80 %"], ["10 %", "100 % obligatoire", "30 %"], "ra_lamotte"),
      q("sc2", "thorax", "Chirurgie cardiaque : déambulation autonome classiquement après :", ["3 ou 4 jours"], ["3 semaines", "1 jour", "2 mois"], "ra_lamotte"),
      q("sc3", "thorax", "Séjour moyen en Europe après chirurgie cardiaque :", ["≈ 7 jours"], ["≈ 1 jour", "≈ 30 jours", "≈ 3 mois"], "ra_lamotte"),
      q("sc4", "thorax", "J2 : objectif au spiromètre incitatif (lamotte) :", ["≈ 30 % des valeurs pré-op"], ["100 %", "5 %", "70 à 80 %"], "ra_lamotte"),
      q("sc5", "thorax", "J3 : objectif au spiromètre :", ["40 à 50 %"], ["30 %", "90 %", "10 %"], "ra_lamotte"),
      q("sc6", "thorax", "J5 : objectif au spiromètre :", ["50 à 60 %"], ["30 %", "100 %", "20 %"], "ra_lamotte"),
      q("sc7", "thorax", "Fin du séjour : objectif au spiromètre :", ["70 à 80 %"], ["40 %", "100 %", "50 %"], "ra_lamotte"),
      q("sc8", "thorax", "J2 en chirurgie cardiaque " + P + " :", ["Retrait des drains", "Mise au fauteuil", "1re marche dans la chambre"], ["Escaliers 24 marches", "Vélo"], "ra_lamotte"),
      q("sc9", "thorax", "Vélo à J6 pour un ponté : conditions " + P + " :", ["Pas de trouble du rythme depuis 24 à 48 h", "Hb > 10", "Pas d'infarctus per-op", "FC de repos < 100"], ["FC de repos > 120"], "ra_lamotte"),
      q("sc10", "thorax", "Valvulaires à J6 : vélo ?", ["En principe non (troubles du rythme, sutures intracardiaques)"], ["Oui, intensif", "Oui, en compétition", "Obligatoire"], "ra_lamotte"),
      q("sc11", "thorax", "FA post-op après chirurgie cardiaque : fréquence ?", ["≈ 1 patient sur 3"], ["1 sur 1 000", "Tous", "Jamais"], "ra_lamotte"),
      q("sc12", "thorax", "Sterno-médiastinite non traitée : mortalité ?", ["80 %"], ["5 %", "0 %", "20 %"], "ra_lamotte"),
      q("sc13", "thorax", "Escaliers avant la sortie (lamotte) :", ["12 à 24 marches"], ["200 marches", "Aucune", "2 marches"], "ra_lamotte"),
      q("sc14", "thorax", "Mini-thoracotomie : exercices de bras ?", ["Asymétriques possibles, en évitant d'abord les grosses tractions côté cicatrice"], ["Strictement interdits", "Uniquement symétriques", "Charges lourdes dès J0"], "ra_lamotte"),
      q("sc15", "thorax", "La taille de la cicatrice est-elle un bon indicateur de la kiné nécessaire ?", ["Non (poumon déflaté en mini-invasif)"], ["Oui, toujours", "Oui pour les sternotomies seulement", "Oui chez l'enfant"], "ra_lamotte"),
      q("sc16", "thorax", "Le « syndrome du 5e jour » apparaît à :", ["J5"], ["J1", "J15", "J30"], "ra_lamotte"),
      q("sc17", "thorax", "Rendez-vous chez le chirurgien après chirurgie cardiaque :", ["À 6 semaines"], ["À 6 jours", "À 6 mois", "Aucun"], "ra_lamotte"),

      q("sq1", "pieges", "Opéré qui désature : erreur classique ?", ["Monter l'O2 avant de réveiller, redresser et travailler les volumes"], ["Le réveiller", "Le redresser", "Desserrer la gaine"], "ra_cr200225"),
      q("sq2", "pieges", "Contention élastique de la cicatrice : piège ?", ["Elle peut créer une hypoventilation"], ["Elle n'a aucun effet", "Elle augmente la CV", "Elle supprime le risque de TVP"], "ra_postop"),
      q("sq3", "pieges", "Red flags post-op " + P + " :", ["Hb qui baisse et TA qui chute", "Arythmie", "Cicatrice inflammatoire et fièvre"], ["SpO2 stable à 96 %", "Patient qui marche 50 m"], "ra_lamotte"),
      q("sq4", "pieges", "Décubitus latéral chez un patient sternotomisé :", ["Déconseillé"], ["Recommandé", "Obligatoire", "Sans importance"], "ra_cr211124")
    ],
    patients: [
      { id: "ra_ps1", nom: "Femme née en 1959 · post-hystérectomie laparoscopique, hypoventilation de l'obèse hypercapnique (CR 27/03 et 17/04/2025)", origine: "cours", src: "ra_cr270325", desc: "Obésité (165 kg, 1m60 au CR 17/04), diabète, PTH bilatérales, adénocarcinome de l'endomètre ; semi-assise, masque O2 ; FC 120-130, FR 22 ; gazo pH 7,19, PaCO2 73 ; BiPAP ; érysipèle bilatéral avec pansements ; déambulateur.", attrs: { o2: "vni", fatigue: true, dyspnee: true, aide: "deamb", oedeme: ["molletD", "molletG"], douleurs: [{ zone: "molletD", type: "inflammatoire", eva: 4 }, { zone: "molletG", type: "inflammatoire", eva: 4 }], cicatrices: [{ zone: "abdomen", recent: true, horiz: true, long: 2, note: "trocarts de laparoscopie" }] } },
      { id: "ra_ps2", nom: "Patient · laparotomie exploratrice, désaturation en salle de réveil (notes 30/11)", origine: "cours", src: "ra_lise3011", desc: "Masque réservoir 15 L/min, SpO2 85 %, intubé pendant l'opération, endormi en DD, bases un peu moins ventilées, gaine abdominale.", attrs: { o2: "reservoir", fatigue: true, cicatrices: [{ zone: "abdomen", recent: true, horiz: false, long: 20, note: "laparotomie médiane" }], douleurs: [{ zone: "abdomen", type: "mecanique", eva: 6 }] } },
      { id: "ra_ps3", nom: "Patiente · salle de réveil après chirurgie obstétrique, désaturation (CR 20/02/2025)", origine: "cours", src: "ra_cr200225", desc: "Masque 6 L/min, sédation résiduelle, gaine, encombrement des bronches souches, toux douloureuse ; chirurgie en Trendelenburg.", attrs: { o2: "masque", fatigue: true, cicatrices: [{ zone: "abdomen", recent: true, horiz: true, long: 12, note: "incision basse" }], douleurs: [{ zone: "abdomen", type: "mecanique", eva: 6 }] } },
      { id: "ra_ps4", nom: "Patient · salle de réveil après chirurgie de l'épaule, bloc phrénique (CR 20/02/2025)", origine: "cours", src: "ra_cr200225", desc: "Masque réservoir 15 L/min, SpO2 80 %, hémi-coupole surélevée du côté opéré (côté non précisé, dessiné à droite), somnolent.", attrs: { o2: "reservoir", dyspnee: true, cicatrices: [{ zone: "epauleD", recent: true, horiz: false, long: 6, note: "côté arbitraire" }], douleurs: [{ zone: "epauleD", type: "mecanique", eva: 5 }] } },
      { id: "ra_ps5", nom: "Homme 60 ans, BPCO 2 · J2 d'une chirurgie valvulaire mitrale, encombré (CR 21/11/2024)", origine: "cours", src: "ra_cr211124", desc: "Cicatrice sternale, lunettes 2 L/min, aérosols bronchodilatateurs, antalgique en perfusion, ancien fumeur ; vit avec son épouse, chambre à l'étage, promène son chien.", attrs: { o2: "lunettes", toux: true, anxiete: true, cicatrices: [{ zone: "thorax", recent: true, horiz: false, long: 18, note: "sternotomie" }], douleurs: [{ zone: "thorax", type: "mecanique", eva: 5 }] } },
      { id: "ra_ps6", nom: "Patient · lobectomie inférieure droite, drain pleural (notes VI-VNI)", origine: "cours", src: "ra_lisevi", desc: "Extubé en salle de réveil, drain pleural, syndrome restrictif douloureux, SpO2 90 %, DD.", attrs: { drain: "D", o2: "lunettes", cicatrices: [{ zone: "thorax", recent: true, horiz: true, long: 15, note: "thoracotomie droite" }], douleurs: [{ zone: "thorax", type: "mecanique", eva: 6 }] } },
      { id: "ra_ps7", nom: "Homme 80 ans · bradycardie per-opératoire, asystolie, massage, pneumothorax gauche drainé (notes 15/02)", origine: "cours", src: "ra_lise1502", desc: "1m72, 98,5 kg ; asystolie avant un pontage, massage, FA ; pneumothorax gauche et fractures de côtes K4 à K7 gauches avec atélectasie, drainés ; curarisé, intubé, VS-PEEP-AI ; GCS 3.", attrs: { intube: true, drain: "G", douleurs: [{ zone: "thorax", type: "mecanique", eva: 0 }] } },
      { id: "ra_ps8", nom: "Patiente 46 ans · pancréatite sur éthylisme, laparotomie, intubée consciente (CR 13/02 et 20/02/2025)", origine: "cours", src: "ra_cr130225", desc: "BMI 16,3, 4 drains, pansement ombilical (suture lâchée), amyotrophie, œdèmes généralisés godet +, escarre du siège, douleur d'épaule 7/10 ; AI, FiO2 30 %, GCS 11/15.", attrs: { intube: true, fatigue: true, oedeme: ["mainD", "mainG", "molletD", "molletG"], escarre: ["sacrum"], cicatrices: [{ zone: "abdomen", recent: true, horiz: false, long: 20, note: "laparotomie, suture ombilicale lâchée" }], douleurs: [{ zone: "epauleD", type: "mecanique", eva: 7 }, { zone: "sacrum", type: "inflammatoire", eva: 7 }] } },
      { id: "ra_ps9", nom: "Femme 43 ans · sleeve gastrectomie, 154 kg, atélectasies (notes 25/04)", origine: "cours", src: "ra_lise2504", desc: "154 kg pour 155 cm, 3 césariennes, bande de corps, lunettes 4 L/min, paramètres stables.", attrs: { o2: "lunettes", cicatrices: [{ zone: "abdomen", recent: true, horiz: true, long: 2, note: "trocarts" }] } }
    ],
    cas: [
      { id: "ra_cs1", origine: "cours", src: ["ra_cr270325", "ra_cr170425"], patient: "ra_ps1", titre: "Post-hystérectomie : détresse respiratoire hypercapnique de l'obèse", fiche: "Femme née le 19 mai 1959, détresse respiratoire subaiguë, insuffisance respiratoire hypercapnique après une hystérectomie laparoscopique (31/01/25). Obèse. Réalise l'anamnèse, les bilans et le traitement.",
        etapes: [
          { type: "anamnese", titre: "Anamnèse", consigne: "Choisis les questions à poser.", items: [
            { q: "Antécédents ?", r: "Obésité, PTH bilatérales, diabète stable, laminectomie, lombosciatalgie, canal carpien, adénocarcinome de l'endomètre, hystérectomie laparoscopique le 31/01/25, érysipèle bilatéral depuis 3-4 semaines, oligurie sous Lasix.", p: 1 },
            { q: "Médication ?", r: "Asaflow, traitement du diabète, Zyloric ; Lasix (risque d'hypotension si surdosé).", p: 1 },
            { q: "Examens ?", r: "Radio du thorax (lecture ABCDEF).", p: 1 },
            { q: "Histoire ?", r: "Dégradation respiratoire depuis l'opération : anesthésie générale (relâchement musculaire), Trendelenburg et CO2 (ballonnement des semaines), sur une obésité.", p: 1 },
            { q: "Hygiène de vie ?", r: "Hydratation correcte, mauvais sommeil et hypersomnolence diurne, pas de tabac.", p: 1 },
            { q: "Entourage et logement ?", r: "Vit avec son mari, maison sans étage, aide-ménagère et infirmière.", p: 2 },
            { q: "Déplacements ?", r: "Se déplace très peu avec un déambulateur ; ne se lève plus du lit sans aide.", p: 1 }
          ] },
          { type: "bilans", titre: "Bilans", consigne: "Choisis les bilans, dans l'ordre.", ordre: ["Conscience", "Constat d'attitude", "Paramètres vitaux", "Auscultation", "Gazométrie", "Douleur", "Cutané trophique", "Musculaire"], items: [
            { b: "Conscience", r: "GCS 15/15.", ok: true, tests: ["glasgow"] },
            { b: "Constat d'attitude", r: "Semi-assise, masque à O2.", ok: true },
            { b: "Paramètres vitaux", r: "TA normale, PAM 73 (le CR la juge basse), SpO2 96 % sous 2 L, FC 120-130, T° normale, FR 22.", ok: true },
            { b: "Auscultation", r: "On s'attend à une hypoventilation (uni ou bilatérale), rechercher aussi un encombrement.", ok: true },
            { b: "Gazométrie", r: "Minuit sous VNI : pH 7,19, PaCO2 73, PaO2 64, HCO3 31. 13 h sans masque après BiPAP : 7,31 / 53 / 69 / 27, SaO2 91 %.", ok: true },
            { b: "Douleur", r: "Jambes (érysipèle) 4/10.", ok: true },
            { b: "Cutané trophique", r: "Pansements sur toute la hauteur des deux jambes.", ok: true },
            { b: "Musculaire", r: "Testing 4/10 (noté ainsi dans le CR).", ok: true },
            { b: "Spirométrie forcée complète", r: "Pas en phase aiguë hypercapnique.", ok: false }
          ] },
          { type: "choix", titre: "Traitement", consigne: "Coche ce qui est juste.", src: "ra_cr270325", items: [
            { t: "BiPAP sur l'acidose hypercapnique", ok: true },
            { t: "Mise au fauteuil (accord du médecin), vérifier la SpO2 au fauteuil, augmenter l'O2 si besoin", ok: true },
            { t: "Faire de l'actif pour qu'elle hyperventile et recrute les zones hypoventilées", ok: true },
            { t: "Verticaliser pour rendre la pression pleurale négative aux bases", ok: true },
            { t: "La laisser à plat pour économiser son énergie", ok: false, why: "Couchée, sa mécanique diaphragmatique est entravée et sa pression pleurale est positive." }
          ] },
          { type: "lecture", titre: "Suite (CR 17/04/2025) et correction", html: "<p>Syndrome d'hypoventilation de l'obèse, atélectasies compressives. On retire la VNI, on ausculte, on la met au fauteuil avant de toucher aux réglages ; les infirmières passent aux lunettes, la gazo s'améliore (2 L), puis dégradation nocturne et intubation. En VC : surveiller PEP, auto-PEEP, Pplat &lt; 30. Puis réveil, verticalisation, 2 extubations ratées, extubation réussie au fauteuil, puis marche seule. Questions d'examen : en DD le diaphragme est entravé et la pression pleurale positive (comme dans l'obésité ; dans le pneumothorax elle égale la pression atmosphérique, 760 mmHg) ; EP : auscultation normale ; médicaments : Lasix, Lysomucil, noradrénaline, budésonide, Augmentin, Biclar.</p>" + W("Le CR 17/04 dit 68 ans alors qu'elle est née en 1959 ; masque 5 L/min contre 2 L au CR 27/03 ; « PAM 73 basse (normes 90-100) » alors que la PAM minimale citée ailleurs est 60. Voir REMARQUES.") }
        ] },
      { id: "ra_cs2", origine: "cours", src: ["ra_lise3011"], patient: "ra_ps2", titre: "Laparotomie : désaturation en salle de réveil", fiche: "Patient en salle de réveil après une laparotomie exploratrice, revenu depuis 20 minutes. Masque réservoir 15 L/min, SpO2 85 %. Intubé pendant l'opération, sans souci. Pas d'antécédent. Endormi en DD. Pas d'encombrement, bases un peu moins ventilées.",
        etapes: [
          { type: "bilans", titre: "Que fais-tu, dans l'ordre ?", consigne: "Ordonne tes actions.", ordre: ["Réveiller le patient", "Semi-assis si autorisé", "Desserrer la gaine (accord du chirurgien)", "Inspirations profondes avec pause télé-inspiratoire", "Lunettes 6 L/min", "DTM ou masque chirurgical"], items: [
            { b: "Réveiller le patient", r: "La sédation résiduelle fait hypoventiler.", ok: true },
            { b: "Semi-assis si autorisé", r: "Guidé par la douleur : 88 %.", ok: true },
            { b: "Desserrer la gaine (accord du chirurgien)", r: "90 %.", ok: true },
            { b: "Inspirations profondes avec pause télé-inspiratoire", r: "100 %.", ok: true },
            { b: "Lunettes 6 L/min", r: "92 %.", ok: true },
            { b: "DTM ou masque chirurgical", r: "98 %.", ok: true },
            { b: "Intubation", r: "Pas indiquée : la cause est la sédation et la mécanique.", ok: false }
          ] },
          { type: "lecture", titre: "Correction", html: "<p>Si hypoventilation droite : séances en pression positive ou EDIC ; DL gauche (aération du poumon droit, EDIC) ou DL droit (ventilation). Douleur intense : prévenir le médecin. Après une chirurgie abdominale, parésie diaphragmatique possible (coupole surélevée) ; la voie centrale peut provoquer un pneumothorax.</p>" }
        ] },
      { id: "ra_cs3", origine: "cours", src: ["ra_cr200225"], patient: "ra_ps3", titre: "Salle de réveil : chirurgie obstétrique, désaturation", fiche: "Patiente en salle de réveil après une chirurgie obstétrique. Elle désature au masque à 6 L/min.",
        etapes: [
          { type: "choix", titre: "Conduite", consigne: "Coche ce qui est juste, dans l'esprit du cours.", src: "ra_cr200225", items: [
            { t: "Demander la chirurgie subie et si on peut la bouger", ok: true },
            { t: "La redresser en semi-assis, contrôler la SpO2, desserrer la gaine", ok: true },
            { t: "La réveiller, la stimuler, travailler volumes et pauses inspiratoires avant de toucher au débit", ok: true },
            { t: "Ausculter (elle a été intubée) : encombrement des souches, toux douloureuse, donc aspiration", ok: true },
            { t: "Si rien ne marche : atélectasies de Trendelenburg, CPAP", ok: true },
            { t: "Monter l'O2 au maximum sans rien d'autre", ok: false, why: "On corrige d'abord la cause mécanique et la sédation." }
          ] },
          { type: "lecture", titre: "Correction", html: "<p>Désaturation post-op = d'abord hypoventilation (sédation, position, gaine, douleur). On traite la cause avant d'augmenter l'oxygène.</p>" }
        ] },
      { id: "ra_cs4", origine: "cours", src: ["ra_cr200225", "ra_vnicas"], patient: "ra_ps4", titre: "Salle de réveil : épaule, SpO2 80 % sous 15 L", fiche: "Patient en salle de réveil après une opération de l'épaule. 15 L/min au masque réservoir, SpO2 80 %.",
        etapes: [
          { type: "choix", titre: "Raisonnement", consigne: "Coche ce qui est juste.", src: "ra_cr200225", items: [
            { t: "Nerf phrénique touché pendant l'opération (bloc) : insuffisance d'une hémi-coupole", ok: true },
            { t: "Hémi-coupole surélevée à la radio, moins de bruit du côté du bloc", ok: true },
            { t: "Restriction, donc atélectasie", ok: true },
            { t: "Redresser, adapter l'interface, CPAP", ok: true },
            { t: "BiPAP car hypercapnie majeure", ok: false, why: "Dans la version VNI du cas, pH et PaCO2 sont normaux." }
          ] },
          { type: "lecture", titre: "Correction", html: "<p>Le nerf phrénique (C4) innerve le diaphragme ; un bloc interscalénique peut le paralyser transitoirement. La CPAP recrute les zones atélectasiées.</p>" }
        ] },
      { id: "ra_cs5", origine: "cours", src: ["ra_cr211124", "ra_recap"], patient: "ra_ps5", titre: "Valvulopathie mitrale à J2, encombré", fiche: "Patient opéré d'une valvulopathie mitrale (cicatrice sternale), J2 post-op, encombré ; le médecin demande de le désencombrer. BPCO stade 2. 15 minutes pour anamnèse, bilans, objectifs et traitement.",
        etapes: [
          { type: "anamnese", titre: "Anamnèse", consigne: "Choisis les questions.", items: [
            { q: "Tabac ?", r: "Ancien fumeur, 1 paquet par jour pendant 30 ans, arrêt depuis 10 ans.", p: 1 },
            { q: "Antécédents ?", r: "Rien à part la BPCO stade 2.", p: 1 },
            { q: "Médication ?", r: "O2 2 L/min aux lunettes, aérosols bronchodilatateurs, antalgique en perfusion.", p: 1 },
            { q: "Déjà eu de la kiné ?", r: "Oui, après des exacerbations de bronchite.", p: 2 },
            { q: "Entourage et logement ?", r: "Vit avec son épouse ; maison avec escalier, dort à l'étage.", p: 1 },
            { q: "Autonomie ?", r: "Faisait le tour du pâté de maisons avec son chien sans aide.", p: 1 },
            { q: "Loisirs et objectif ?", r: "Jardinage, bricolage ; veut rentrer vite voir son chien.", p: 2 }
          ] },
          { type: "bilans", titre: "Bilans", consigne: "Choisis les bilans.", ordre: ["Constat d'attitude", "Paramètres vitaux", "Conscience", "Bilan respiratoire", "Spirométrie incitative", "Douleur", "Cutané trophique", "Fonctionnel (accord du médecin)", "Psychologique"], items: [
            { b: "Constat d'attitude", r: "Matériel sur et autour du patient.", ok: true },
            { b: "Paramètres vitaux", r: "RAS, FR un peu élevée (dyspnéique).", ok: true },
            { b: "Conscience", r: "Glasgow, normalement sans problème.", ok: true },
            { b: "Bilan respiratoire", r: "Auscultation (bruits adventices), toux (productive, quantité > 30 mL ?, aspect), dyspnée (Borg), ventilation à bas volume.", ok: true },
            { b: "Spirométrie incitative", r: "Normes selon âge, taille, sexe ; idéalement valeur pré-op.", ok: true },
            { b: "Douleur", r: "À J2, il respire à bas volume par douleur : s'appuyer sur les antalgiques.", ok: true },
            { b: "Cutané trophique", r: "Pansement, signes inflammatoires, œdèmes des MI.", ok: true },
            { b: "Fonctionnel (accord du médecin)", r: "Lever, 6MWT plus tard.", ok: true },
            { b: "Psychologique", r: "Anxiété (on touche au cœur).", ok: true },
            { b: "Ampliation thoracique", r: "On ne la fait pas après une opération.", ok: false },
            { b: "Bilan articulaire et musculaire", r: "Pas pertinents à J2 chez un patient en forme avant.", ok: false }
          ] },
          { type: "choix", titre: "Traitement", consigne: "Coche ce qui est juste.", src: "ra_cr211124", items: [
            { t: "ELTGOL, DA, DP, ACBT adaptés ; AFE lentes plutôt que rapides", ok: true },
            { t: "Protéger la cicatrice pendant la toux (main sur la cicatrice)", ok: true },
            { t: "Spiromètre incitatif contre l'hypoventilation et les atélectasies", ok: true },
            { t: "Travail des 2 MS en même temps", ok: true },
            { t: "Entraînement à l'effort (marche), lutte contre l'amyotrophie et le déconditionnement", ok: true },
            { t: "Décubitus latéral prolongé pour drainer", ok: false, why: "Déconseillé avec une cicatrice sternale." }
          ] },
          { type: "lecture", titre: "Correction", html: "<p>On travaille en infra-douloureux ; le DA ne sera pas forcément possible au début.</p>" + W("Le RECAP donne un arrêt du tabac il y a 30 ans au lieu de 10 : garde la version du CR 21/11/2024.") }
        ] },
      { id: "ra_cs6", origine: "cours", src: ["ra_lisevi"], patient: "ra_ps6", titre: "Lobectomie inférieure droite : de J0 au cabinet", fiche: "Patient extubé en salle de réveil après une lobectomie inférieure droite, drain pleural, syndrome restrictif douloureux, SpO2 90 %, en DD.",
        etapes: [
          { type: "bilans", titre: "Progression", consigne: "Remets la progression dans l'ordre.", ordre: ["J0 : fauteuil, exercices inspiratoires, pause télé-inspiratoire, position de toux", "J1 : marche", "J4 : AFE, ELTGOL ciblé, DL gauche", "Cabinet : adhérences, EDIC, renforcement, tests sous-maximaux"], items: [
            { b: "J0 : fauteuil, exercices inspiratoires, pause télé-inspiratoire, position de toux", r: "Augmenter les volumes, pression sur l'abdomen pour tousser, adapter débit et interface.", ok: true },
            { b: "J1 : marche", r: "Verticalisation et ventilation.", ok: true },
            { b: "J4 : AFE, ELTGOL ciblé, DL gauche", r: "DL gauche pour aérer le poumon droit.", ok: true },
            { b: "Cabinet : adhérences, EDIC, renforcement, tests sous-maximaux", r: "Lever de chaise, step.", ok: true },
            { b: "Bulling dès J0", r: "Expiratoire, pas l'objectif avec un drain.", ok: false }
          ] },
          { type: "lecture", titre: "Correction", html: "<p>Vérifier l'ampliation quand la douleur le permet ; respecter le drain (pas en infra-latéral).</p>" }
        ] },
      { id: "ra_cs7", origine: "cours", src: ["ra_lise1502"], patient: "ra_ps7", titre: "80 ans : bradycardie per-op, massage, pneumothorax gauche drainé", fiche: "Homme de 80 ans, 1m72, 98,5 kg. Brady-arythmie à 20 bpm au bloc avant un pontage, asystolie, massage, FA après 10 minutes, SI. Radio : pneumothorax gauche et fractures de côtes K4 à K7 gauches avec atélectasie, drainés.",
        etapes: [
          { type: "anamnese", titre: "Anamnèse", consigne: "Choisis les questions.", items: [
            { q: "Antécédents ?", r: "DT2, FA, HTA, HVG, cholestérol, bronchites chroniques, artériopathie, PTH bilatérales, SAOS (CPAP la nuit).", p: 1 },
            { q: "Médication ?", r: "Bêtabloquant, antihypertenseur, antiarythmique, antidiabétique, vasodilatateur, antibiotique, sédatifs.", p: 1 },
            { q: "BMI ?", r: "33,3.", p: 2 },
            { q: "Tabac ?", r: "Fumeur.", p: 1 },
            { q: "Entourage, logement ?", r: "Épouse, fils, petits-enfants ; chambres à l'étage.", p: 2 }
          ] },
          { type: "bilans", titre: "Bilans", consigne: "Choisis les bilans.", ordre: ["Constat d'attitude", "Conscience", "Paramètres vitaux", "Gazométrie", "Ventilateur", "Auscultation"], items: [
            { b: "Constat d'attitude", r: "Curarisé, DD à 30°, attaché aux 4 membres, VS-PEEP-AI, ECG, TA artérielle, SpO2, T°, drain pleural gauche.", ok: true },
            { b: "Conscience", r: "GCS 3 (curarisé).", ok: true, tests: ["glasgow"] },
            { b: "Paramètres vitaux", r: "FC 60-70, TA 129/68, PAM notée 93, SpO2 96 % sous FiO2 60 %, FR 16.", ok: true },
            { b: "Gazométrie", r: "Gazo 1 : pH 7,27, PaCO2 57, PaO2 173, HCO3 26,2, Hb 12,6, lactates 3,1 (acidose respiratoire, PaO2 trop haute). Gazo 2 : 7,42 / 52 / 59 / 31,5, Hb 10,9, lactates 0,7 (compensation ; Hb qui baisse : saignement ?).", ok: true },
            { b: "Ventilateur", r: "VM 15 L/min (norme 5 à 7), AI minimale 7-8 pour compenser le tube, max 15 ; C = Vt / DP.", ok: true },
            { b: "Auscultation", r: "Sibilances partout (spastique), pas d'encombrement ; commencer par les souches.", ok: true },
            { b: "Bilan musculaire", r: "Seulement quand il ne sera plus curarisé (quadriceps).", ok: false }
          ] },
          { type: "choix", titre: "Extubable ?", consigne: "Coche les critères du cours.", src: "ra_lise1502", items: [
            { t: "Bonne gazo et paramètres vitaux stables", ok: true },
            { t: "Toux efficace", ok: true },
            { t: "FiO2 proche de 21 %", ok: true },
            { t: "Vigilance suffisante", ok: true },
            { t: "PaO2 à 173 sous FiO2 60 % : on peut baisser la FiO2", ok: true },
            { t: "Extuber un patient curarisé", ok: false, why: "Aucune participation possible." }
          ] },
          { type: "lecture", titre: "Objectifs et correction", html: "<p>Sinon : prévenir amyotrophie, raideurs, escarres ; lever à court terme, extuber à moyen terme, marche à long terme. Essai sur T-tube (tous les médecins ne sont pas d'accord). Les fractures de côtes et le pneumothorax gauche viennent du massage cardiaque.</p>" + W("La PAM calculée avec 129/68 vaut (129 + 2 × 68) / 3 ≈ 88, pas 93 ; « GCS 10/15 s'il était endormi » est confus. Voir REMARQUES.") }
        ] },
      { id: "ra_cs8", origine: "cours", src: ["ra_cr130225", "ra_cr200225", "ra_casrapport"], patient: "ra_ps8", titre: "46 ans : pancréatite sur éthylisme, laparotomie, intubée en réa", fiche: "Patiente de 46 ans, admise le 2/9 en médecine interne pour une crise de pancréatite sur éthylisme, en réanimation depuis le 12/9 ; bilan le 9/10. GCS 11/15 (pas de réponse verbale), intubée mais consciente.",
        etapes: [
          { type: "anamnese", titre: "Anamnèse", consigne: "Choisis les questions.", items: [
            { q: "BMI ?", r: "16,3 kg/m² (1m66).", p: 1 },
            { q: "Antécédents ?", r: "Pancréatite chronique calcifiante, DT2, asthme, prothèse biliaire, cholécystectomie.", p: 1 },
            { q: "Médication ?", r: "Duovent, Pantomed, Valium, bromazépam, Oxynorm, Novorapid, héparine.", p: 1 },
            { q: "Examens / chirurgie ?", r: "Laparotomie exploratrice, 4 drains, endoprothèse, RX thorax, scanner abdominal.", p: 1 },
            { q: "Hygiène de vie ?", r: "Fumeuse 1 paquet par jour, alcool régulier.", p: 1 },
            { q: "Entourage ?", r: "Vit avec son fils et ses parents dans une maison.", p: 2 },
            { q: "Fréquence des aspirations ?", r: "Dès que nécessaire (désaturation, auscultation) ; sécrétions qui reviennent dans le tube, petites oscillations sur les courbes. Ne pas aspirer pour rien (risque de blesser).", p: 1 }
          ] },
          { type: "bilans", titre: "Bilans", consigne: "Choisis les bilans.", ordre: ["Respiratoire et ventilateur", "Auscultation", "Cutané trophique", "Musculaire", "Douleur"], items: [
            { b: "Respiratoire et ventilateur", r: "AI, FiO2 30 %, VM 4,7 L/min, Vt 570 mL, PEEP 4,6, FC 57, TA 147/67, FR 12, SpO2 99 % ; C = 570/15 = 38 ou 570/20 = 28 ; « trop ventilée » selon les profs.", ok: true },
            { b: "Auscultation", r: "Crépitements aux bronches souches et de chaque côté de l'appendice xiphoïde ; tirage.", ok: true },
            { b: "Cutané trophique", r: "Amyotrophie (temporal, zygomatique, crête tibiale), œdèmes généralisés godet +, escarre du siège, pansement ombilical (suture lâchée), signe d'échographie du quadriceps à 3.", ok: true },
            { b: "Musculaire", r: "Vaste interne amyotrophié, interosseux non évaluables (œdème), TU distal 0 à 1, écrase-coussin et genoux pliés tenus 10 s ; polyneuropathie multifactorielle.", ok: true },
            { b: "Douleur", r: "Épaule 7/10 (suspicion de luxation), escarre 7/10 ; utiliser l'EN et pas l'EVA.", ok: true },
            { b: "Ampliation thoracique en charge", r: "Non réalisable.", ok: false }
          ] },
          { type: "choix", titre: "Objectifs et moyens", consigne: "Coche ce qui est juste.", src: "ra_cr200225", items: [
            { t: "Mobilisations pour les amplitudes", ok: true },
            { t: "Aspiration et positions pour l'encombrement, sans techniques manuelles", ok: true },
            { t: "Prévenir les complications (positions, matelas)", ok: true },
            { t: "Douleur : communication, sophrologie, hypnose", ok: true },
            { t: "Verticaliser pour aider au sevrage", ok: true },
            { t: "AFE vigoureuses sur la laparotomie", ok: false, why: "Cicatrice fraîche, suture lâchée, intubée : pas de techniques manuelles." }
          ] },
          { type: "lecture", titre: "Correction", html: "<p>Plus l'aide inspiratoire augmente, plus la compliance est altérée, d'où la limite de 15 cmH2O. Volotraumatisme : 6 à 8 mL/kg de poids idéal (4 à 6 si ARDS). MACROVIE : chez l'obèse opéré de l'abdomen en DD, on améliore la compliance en verticalisant et en desserrant la gaine.</p>" + W("VM 4,7 L/min est incohérent avec Vt 570 × FR 12 = 6,8 L/min ; FC 57 dans un support, 77 dans l'autre. Voir REMARQUES.") }
        ] },
      { id: "ra_cs9", origine: "cours", src: ["ra_lise2504"], patient: "ra_ps9", titre: "Sleeve : 43 ans, 154 kg, atélectasies", fiche: "Femme de 43 ans, 154 kg pour 155 cm, opérée d'une sleeve gastrectomie. 3 césariennes, canal carpien. Bande de corps, antidouleurs, lunettes 4 L/min. Radio : atélectasies. Paramètres stables.",
        etapes: [
          { type: "choix", titre: "Conduite", consigne: "Coche ce qui est juste.", src: "ra_lise2504", items: [
            { t: "Atélectasies par compression des masses (pression pleurale positive)", ok: true },
            { t: "Paramètres stables : fauteuil, puis marche", ok: true },
            { t: "Exercices inspiratoires, spirométrie", ok: true },
            { t: "Garder au lit à plat jusqu'à la sortie", ok: false, why: "Aggrave les atélectasies." }
          ] },
          { type: "lecture", titre: "Correction", html: "<p>Chez l'obèse opérée de l'abdomen, la verticalisation est le traitement de base des atélectasies. Lecture de la radio ABCDEF : un index cardio-thoracique au-dessus de 0,5 (0,55 dans une autre note) évoque une cardiomégalie.</p>" }
        ] }
    ]
  };


  /* ===================== FICHE 6 : RÉANIMATION, POLYTRAUMA, NEURO-RÉA (CÔTÉ RESPI) ===================== */
  const rea = {
    id: "ra_rea", cell: "respi", titre: "Réanimation : monitoring, oxygénothérapie, aspiration, positionnement, extubation, mobilisation précoce, RCP, polytrauma et neuro-réa (côté respiratoire)", court: "Réa / polytrauma",
    statut: "Contenu tiré des notes MSP 2024-25 (12/12/24 polytrauma et choc septique, 19/12/24 AVC en réa, 03/04/25 pratique simulée, 17/04/25 cas de réa, 15/05/25 86 ans en acidose respiratoire), des notes MSP respi-géria, de la prise de notes neuro-réa (58 ans trachéotomisé), du cours de base (scaillet : aspiration, RCP, extubation, mobilisation précoce) et du résumé réa BK3. Les réglages généraux du ventilateur et les techniques de désencombrement détaillées sont traités dans les fiches ventilation et techniques ; ici, seulement ce que le kiné surveille et décide en réa. Le versant neurologique de l'AVC en réa (spasticité, Bobath, héminégligence) est dans la fiche neuro.",
    resume: [
      "En entrant dans une chambre de réa : <b>Glasgow</b> d'abord, puis ventilé ou non, interface et débit d'O2, monitoring, voies, sondes, drains, médication.",
      "Glasgow : 3 à 15 ; un patient intubé n'a pas de réponse verbale, son maximum est donc 11/15 ; à <b>3/15</b>, la seule technique de kiné respi possible est l'<b>aspiration endotrachéale</b>.",
      "Le paramètre de TA qui intéresse le kiné en réa est la <b>PAM</b> (perfusion du cerveau et du rein) : <b>PAM &lt; 60 mmHg = on ne verticalise pas</b>.",
      "La <b>voie centrale</b> est <b>veineuse</b> (jugulaire, sous-clavière, fémorale) : pression plus basse, arrive directement dans l'oreillette droite ; mal posée en sous-clavière : <b>pneumothorax</b>.",
      "SaO2 = gazométrie (sang artériel) ; SpO2 = son reflet au doigt ; une bonne SpO2 n'a de sens qu'avec la FiO2 qui la donne.",
      "Interfaces d'O2 (CR 12/12/24) : lunettes max 6 L/min (≈ 40 %) ; masque max 10 L/min (21 % + 5 % par L) ; Venturi (FiO2 écrite sur la valve) ; masque à réservoir (100 % en théorie, faux) ; HFNC jusqu'à 80 L/min (60 le mieux supporté), chauffé et humidifié, petite PEEP.",
      "Lunettes + <b>masque chirurgical</b> par-dessus : garde l'O2 autour du visage (effet DTM), utile après une extubation ou une aspiration.",
      "Aspiration : pré-oxygéner (FiO2 100 % 1 à 2 min), gants (stériles), bonne taille de sonde, <b>aspirer en remontant</b>, dépression minimale 200 mmHg ; <b>pas d'aspiration nasale sous anticoagulants</b> ; remettre l'O2 après.",
      "Prévention des VAP : tête du lit 30 à 45° (proclive max 35° en neuro-réa), ballonnet 20 à 30 cmH2O, soins de bouche, aspirations sous-glottiques, pas de pression abdominale.",
      "En ventilation <b>spontanée</b> le poumon <b>du dessous</b> ventile mieux ; en ventilation <b>en pression positive</b>, c'est le poumon <b>du dessus</b> (moins de résistance).",
      "Pression positive (PEEP) : diminue le retour veineux, donc la précharge et la TA : surveiller la TA à chaque hausse de PEEP ; Pplat &lt; 30 cmH2O.",
      "Mobilisation précoce : la synthèse protéique musculaire baisse dès 6 h d'inactivité, la surface des fibres diminue de 2 à 4 % par jour en USI ; 66 % des patients ventilés plus de 7 jours ne marchent pas 50 m sans aide un mois après ; principes <b>RIMEL</b>.",
      "Contre-indications au fauteuil (CR 15/05/25) : tension très basse, neurochirurgie, drain cérébral.",
      "RCP : 100 à 120 compressions/min, 5 à 6 cm, 30 compressions pour 2 insufflations, relais toutes les 2 min, un chef qui coordonne, FiO2 100 % dès le début ; insufflation &gt; 25 cmH2O : l'air va dans l'estomac ; canule de Guédel (concavité vers le haut, on tourne).",
      "Polytrauma : fractures de côtes, contusion, hémopneumothorax, plaies de la face (pas de VNI) : HFNC, positionnement antalgique, verticaliser sans appui du membre fracturé, chercher l'encombrement (broncho-inhalation)."
    ],
    pro: [
      { id: "monit", titre: "1. Entrer dans une chambre de réa : constat d'attitude et monitoring", src: ["ra_cr191224", "ra_repsi", "ra_cr150525", "ra_cr170425", "ra_bk3", "ra_scaillet"], html:
        `<p><b>Ordre (CR 19/12/24, neuro-réa) :</b> Glasgow (première chose en entrant), ventilé / intubé / trachéotomisé ou non, installation, sondes, voies, médication, puis paramètres vitaux. « En réa, on privilégie le côté respi avant le côté neuro. »</p>
        ${T([
          ["Glasgow", "3 à 15 (yeux 1-4, verbal 1-5, moteur 1-6). Intubé : pas de réponse verbale possible, max 11/15 (prise de notes neuro-réa). 3/15 = score minimal. Stimulation douloureuse (CR 15/05/25) : pincer le trapèze, écraser l'ongle avec un bic, pincer et tourner le téton."],
          ["Monitoring", "FR (par les électrodes de l'ECG, donc peu précise), FC, T°, TA (brassard ou cathéter artériel radial, fémoral, rarement huméral), SpO2 (doigt ou oreille). Meilleurs doigts pour la SpO2 : majeur et index de la main droite (sinon orteils, oreilles, nez) (CR 15/05/25)."],
          ["Cathéter artériel (BK3)", "Souvent radial ; poche de NaCl 0,9 % sous pression (le sang ne reflue pas) ; robinet de prélèvement pour la gazométrie ; la tête de pression doit être au niveau du cœur : si on monte le lit, la PA lue change."],
          ["Voie centrale", "Veineuse (jugulaire interne, sous-clavière, fémorale) : la pression est plus basse côté veineux (le produit s'écoule) et c'est la voie la plus rapide vers le cœur (oreillette droite). Risque de la sous-clavière : pneumothorax (sommet du poumon). La jugulaire interne partage une gaine avec la carotide et le nerf vague (CR 15/05/25)."],
          ["Sondes", "Naso-gastrique (nourrir ou vider l'estomac), urinaire, rectale, de température ; trachéotomie reliée au ventilateur ; électrodes ECG."],
          ["Autres machines (BK3)", "CVVH (hémofiltration veino-veineuse continue, 24 h sur 24, gros cathéter à l'aine ou en sous-clavière : une défaillance = hémorragie catastrophique, beaucoup d'alarmes à la mobilisation) ; contre-pulsion aortique (ballon qui améliore la circulation coronaire) ; PiCCO (débit cardiaque par variation de température) ; ECMO (poumon artificiel à membrane, souvent dans l'ARDS) ; PIC (pression intracrânienne, hémorragie) ; PCA (pompe antalgique : le patient a très mal)."]
        ], ["Élément", "Ce qu'il faut savoir"])}
        <p><b>Paramètres vitaux (prise de notes neuro-réa, CR 19/12/24) :</b> TA 120/80, <b>PAM minimale 60 mmHg</b> (sinon risque de malaise : on ne verticalise pas) ; FC 60-80 (attention à la bradycardie, souvent contre-indication à la prise en charge) ; SpO2 96-98 % (88-92 % chez le BPCO) ; T° 37 °C (infection si trop élevée).</p>
        <p><b>SaO2 et SpO2 :</b> SaO2 = sang artériel (gazométrie) ; SpO2 = son reflet. Une SpO2 correcte se lit avec la FiO2 qui l'obtient. Une bonne SpO2 avec une SaO2 basse : intoxication (CR 17/04/25).</p>
        <p><b>Pouls paradoxal (BK3) :</b> variation de la PA à l'inspiration par hausse de la pression thoracique et baisse du retour veineux ; deux causes possibles : air trapping ou hémorragie ; la courbe de SpO2 au doigt le montre plus tôt.</p>
        ${W("Le CR 15/05/25 cote la patiente de 86 ans « CGS = 3 score minimal » alors qu'elle grogne et retire à la douleur : grognements = au moins V2, retrait = M4, soit au moins 7/15. Voir REMARQUES.")}` },
      { id: "o2", titre: "2. Oxygénothérapie en réa : interfaces, FiO2, dilution", src: ["ra_cr121224", "ra_bk3", "ra_scaillet", "ra_cr030425", "ra_geria"], html:
        `${T([
          ["Lunettes", "Max 6 L/min", "40 % max. Pas plus : dessèche et lèse le nez, risque de bronchospasme. Dans l'aigu, on monte directement à 10 ou 15 L, sans aller chercher un masque (CR 12/12/24). BK3 : bas débit 0,25 à 6 L/min, FiO2 + 3 % par L."],
          ["Masque simple", "Max 10 L/min", "21 % + 5 % par L/min (« formule de Vincent »), max un peu au-dessus de 40 %. BK3 : urgences, 5 à 10 L/min."],
          ["Venturi", "2 à 12 L/min (BK3)", "FiO2 indiquée sur la valve, précise et reproductible : 24, 28, 31, 35, 40, 50 %."],
          ["Masque à réservoir (NRM)", "15 L/min", "100 % en théorie, faux à cause du débit inspiratoire de pointe et des fuites. Le sac ne doit jamais être vide ; si la ventilation minute dépasse le débit d'O2, il se collabe ; en semi-assis il est souvent coincé (BK3)."],
          ["HFNC (Optiflow)", "Jusqu'à 80 L/min, 60 le mieux supporté", "Mélange O2 + air chauffé et humidifié (préserve la sphère ORL) ; légère PEEP qui dépend de l'ouverture de la bouche ; 10 min de préparation, donc pas pour l'urgence absolue ; on peut manger avec. Améliore la PaO2 mais peu efficace sur les atélectasies."]
        ], ["Interface", "Débit", "FiO2 et remarques"])}
        <p><b>Dilution :</b> à 6 L/min d'O2, le patient inspire aussi l'air ambiant (exemple du cours : 114 L/min d'air), ce qui ramène la FiO2 vers 40 %. Une FiO2 seule ne suffit pas : on la corrèle à la SpO2 et à la clinique. BK3 (formule de Duprez) : FiO2 = 0,21 + débit / (4 × VM) : quand la ventilation minute augmente (effort, mobilisation), la FiO2 réelle baisse : augmenter le débit pour la garder.</p>
        <p><b>Limiter la dilution :</b> lunettes + <b>masque chirurgical</b> par-dessus (garde l'O2 autour du visage, effet « washing » du CO2) ; Venturi ; attendre environ 100 secondes que la SpO2 se stabilise (BK3 : désaturation en 100 s, resaturation en 30 s). Après une extubation hypoxémique : lunettes et, si besoin, DTM par-dessus les lunettes ou l'HFNC (scaillet).</p>
        <p><b>Bas et haut débit (notes respi-géria) :</b> 0 à 15 L/min = bas débit ; 15 à 80 L/min = haut débit.</p>
        ${W("Le CR 12/12/24 écrit « 6 L/min d'O2 + 114 L/min d'air ≈ 40 % ». Le calcul exact (6 L d'O2 pur + 114 L à 21 %) donne environ 25 % ; le 40 % correspond à la règle de la table (max des lunettes). Voir REMARQUES.")}` },
      { id: "aspi", titre: "3. Aspiration endotrachéale et voies aériennes", src: ["ra_cr030425", "ra_scaillet", "ra_bk3", "ra_cr191224"], html:
        `<p><b>Définition (scaillet) :</b> introduction d'une sonde dans la trachée par une canule de trachéotomie, une sonde d'intubation ou les voies aériennes supérieures (nasale ou buccale), chez le patient qui ne sait plus ou ne peut plus cracher. Objectifs : prévenir l'infection et l'encombrement, maintenir la liberté des voies aériennes, drainer les sécrétions. Indication : hypersécrétion bronchique.</p>
        <p><b>Déroulement (CR 03/04/25, pratique simulée) :</b></p>
        <ol><li>Gants, idéalement des gants stériles par-dessus.</li><li><b>Pré-oxygéner à 100 % pendant 1 à 2 min</b> : on retire l'O2 pendant l'aspiration.</li><li>Choisir la taille de sonde (blanche, noire, verte, orange) : peu critique par le tube d'intubation, important par le nez.</li><li><b>Aspirer uniquement en remontant</b> : évite les lésions et de déplacer la sonde naso-gastrique (si elle passe dans la trachée, tout va dans les poumons).</li><li>Remettre l'O2 après (erreur du cas 3 : SpO2 plus basse après l'aspiration parce que les lunettes n'ont pas été remises).</li></ol>
        <p><b>Patient non intubé :</b> idéalement par une canule (Mayo ou Guédel), sinon par le nez ; <b>pas d'aspiration nasale sous anticoagulants</b>. Poser la canule : concavité vers le haut, on appuie vers le bas et on tourne.</p>
        <p><b>Matériel (scaillet, BK3) :</b> dépression minimale <b>200 mmHg</b> (débit = ΔP / résistances) ; vérifier en bouchant l'appareil (une dépression qui n'atteint pas son maximum = fuite) ; rincer après usage (les sécrétions réduisent le rayon du tuyau) ; piège à sécrétions pour l'analyse. Circuit <b>fermé</b> chez l'intubé : on ne débranche pas, pas de dérecrutement (atélectasie) ; pas de différence de VAP entre clos et ouvert. Une aspiration traumatique crée des granulomes au carrefour trachéal.</p>
        <p><b>Encombrement des souches (CR 19/12/24) :</b> si une bronche souche gauche est mal ventilée, penser à l'<b>intubation sélective</b> (la sonde descend dans la bronche droite, plus verticale) : risque d'atélectasie gauche. Bouchon : on aspire ; mobiliser le tube : on dégonfle d'abord le ballonnet. Si difficile d'aspirer à gauche : drainage postural pour mieux ventiler à gauche, puis aspiration. L'aspiration agit surtout au niveau des bronches souches.</p>
        <p><b>Avant de dégonfler le ballonnet (scaillet) :</b> aspirer au-dessus, il y a beaucoup de sécrétions (risque infectieux).</p>` },
      { id: "position", titre: "4. Positionnement en réa et prévention des VAP", src: ["ra_cr191224", "ra_repsi", "ra_bk3", "ra_cr121224", "ra_scaillet"], html:
        `<p><b>Spontané ou pression positive (prise de notes neuro-réa, CR 19/12/24) :</b></p>
        ${T([
          ["Ventilation spontanée", "En DL, le poumon <b>du dessous</b> est mieux ventilé (sa pression pleurale se rapproche de 0, plus grande course alvéolaire) ; le poumon du dessus est mieux aéré.", "Poumon atteint au-dessus pour l'aérer (EDIC), au-dessous pour le ventiler."],
          ["Ventilation en pression positive", "L'air va vers le poumon qui offre le moins de résistance : le poumon <b>du dessus</b>.", "AVC du 19/12/24 : mauvaise ventilation à gauche : <b>DL droit</b> (inverse de la ventilation spontanée)."]
        ], ["Situation", "Qui ventile le mieux ?", "Conséquence"])}
        <p><b>Proclive :</b> max <b>35°</b> en neuro-réa (VAP et hypertension intracrânienne, CR 19/12/24) ; 30 à 45° pour prévenir les VAP sauf hypotension (BK3). Travail respiratoire le plus efficace à 45° de proclive, sauf chez l'obèse ; le plus élevé en DD strict et à 90° (scaillet).</p>
        <p><b>Prévention des VAP (BK3) :</b> le patient intubé, en DD, avec une sonde gastrique peut faire un reflux qui passe dans les voies aériennes malgré le ballonnet : inflammation, infection, mortalité augmentée. Donc : pas de pression abdominale (attention en kiné respi), tête du lit à 30-45°, pression du ballonnet <b>20 à 30 cmH2O</b> (moins : pas étanche ; plus : sténose trachéale), soins de bouche, évaluer la pression abdominale, hygiène des mains, aspirations sous-glottiques.</p>
        <p><b>Décubitus ventral (BK3) :</b> traitement de l'ARDS avec les manœuvres de recrutement, <b>au moins 16 h par jour</b> : les zones dorsales seraient mieux ventilées sans changement de la perfusion dorsale (meilleur V/Q). Le détail est dans la fiche OAP / SDRA.</p>
        <p><b>Choc septique 188 kg (CR 12/12/24) :</b> redresser un patient hypotendu fait chuter la TA : on ne le redresse pas ; écho : poumon gauche plus atteint ; DL gauche : SpO2 de 70 à 75 %.</p>
        ${W("Le CR 12/12/24 justifie le DL gauche par « garder le meilleur poumon », alors que le patient est ventilé : en pression positive, le poumon du dessus (ici le droit, le meilleur) reçoit plus de volume, mais la perfusion va vers le bas (le gauche, le plus atteint). Le raisonnement du CR n'est pas explicite ; à faire préciser. Voir REMARQUES.")}
        ${W("Notes de neuro-réa : « pour lever une atélectasie aux bases, on augmente la PIP ». Les autres supports recrutent par la PEEP (et la CPAP en ventilation spontanée). Voir REMARQUES.")}` },
      { id: "vent", titre: "5. Patient ventilé : ce que le kiné surveille", src: ["ra_cr191224", "ra_cr170425", "ra_cr030425", "ra_bk3", "ra_cr121224"], html:
        `<p>Les modes et réglages de base sont dans la fiche ventilation ; voici ce qui revient dans les cas de réa.</p>
        ${T([
          ["Vt", "6 à 8 mL/kg de poids corporel idéal (Lorentz) ; 6 dans la ventilation protectrice de l'ARDS. Pourquoi 8 et pas 6 ? Si la gazo montre une PaCO2 qui monte (hypoventilation)."],
          ["Pplat", "&lt; 30 cmH2O (barotraumatisme) ; en volume contrôlé on surveille les pressions, en pression contrôlée les volumes."],
          ["PEEP", "À partir de 5 cmH2O (5 à 15) : recrute les alvéoles, augmente la surface d'échange. Plus elle monte, plus le retour veineux baisse : <b>surveiller la TA</b>."],
          ["FR", "15 cpm dans le cas AVC (norme 12 à 18) ; on augmente si la PaCO2 est trop haute."],
          ["I/E", "1/2 ; 1/3 si air trapping (vider les poumons) ; attention, un Te trop long fait monter la pression de crête."],
          ["FiO2", "Selon la SpO2, la PaO2, la SaO2."]
        ], ["Paramètre", "Repère du cours"])}
        <p><b>Pression positive et hémodynamique (CR 17/04/25, cas 3 et 4) :</b> chez une patiente hypotendue sous pression positive, risque de « choc ventilatoire » : la pression thoracique diminue le retour veineux, donc la précharge, donc la TA.</p>
        <p><b>Exemple de réglage (CR 03/04/25, polytrauma de 25 ans, 170 cm) :</b> FiO2 80 %, PEEP 13, Vt 580, FR 22, Pplat 35 : volotraumatisme. En baissant la PEEP à 9 et le Vt à 490 mL (Lorentz), Pplat 29.</p>
        <p><b>Recrutement en urgence (CR 12/12/24) :</b> montée brève de la PEEP à 30 cmH2O, par sessions de 30 s, en surveillant le barotraumatisme.</p>
        <p><b>Gazométrie en réa (CR 17/04/25, 6e cas) :</b> pH bas, PaCO2 20, HCO3- 10 : acidose métabolique compensée par hyperventilation ; la compensation pulmonaire est immédiate, la rénale plus lente. Sur le plan respiratoire : rien, on le laisse compenser.</p>
        ${W("Le CR 17/04/25 note un pH de 6,27 avec PaCO2 20 et HCO3- 10. Par Henderson-Hasselbalch, ces valeurs donnent un pH d'environ 7,32 : le 6,27 est probablement une faute de frappe (7,27). Voir REMARQUES.")}
        ${W("BK3 écrit « en ventilation contrôlée, pas de PEEP extrinsèque » et « PEP 10 max », alors que les CR règlent une PEEP de 5 à 15 en volume contrôlé (cas AVC, cas 188 kg à 10 puis 15). Voir REMARQUES.")}` },
      { id: "extub", titre: "6. Sevrage et extubation", src: ["ra_scaillet", "ra_cr170425", "ra_cr121224"], html:
        `<p><b>Sevrage (scaillet) :</b> environ 80 % des patients ne nécessitent pas de sevrage ; environ 20 % ont un sevrage difficile (&gt; 7 jours : ils désaturent dès qu'on les met en ventilation spontanée). Plus le sevrage dure, plus la mortalité augmente. Les protocoles de sevrage augmentent les chances de succès.</p>
        <p><b>Auto-extubation :</b> 55 % des patients qui s'auto-extubent ne sont pas réintubés (bon pronostic), mais risque de pneumonie d'inhalation par le contenu au-dessus du ballonnet.</p>
        <p><b>Avant l'extubation :</b> expliquer calmement, rassurer, demander son avis, prendre son temps ; ausculter méticuleusement (pour comparer après) ; vider l'estomac (vomissements) ; <b>test de fuite</b> du ballonnet (œdème laryngé ?) ; test de déglutition ; aspiration correcte (toujours vérifier l'efficacité du système).</p>
        <p><b>Test de fuite :</b> on compare Vti et Vte, ballonnet dégonflé. Pas de fuite = l'air ne sort pas autour du tube = œdème des cordes vocales : très mauvais. Seuils : &lt; 110 mL en absolu ou &lt; 10 % en relatif (test positif = fuite basse).</p>
        <p><b>Extuber :</b> aspiration ; vider le ballonnet avec une seringue de 20 mL (10 mL ne suffit pas) ; retirer la sonde doucement (débit × temps = volume : les sécrétions sont aspirées) ; FFP2. Un ballonnet mal dégonflé irrite les cordes vocales : œdème, tirage.</p>
        <p><b>Après :</b> hypoxémie : lunettes ± DTM par-dessus, ou HFNC ; la VNI préventive chez les patients à risque réduit l'insuffisance respiratoire post-extubation, mais ne réduit ni la réintubation ni la mortalité chez des patients non sélectionnés (études citées par scaillet).</p>
        <p><b>Cas (CR 17/04/25) :</b> patiente obèse intubée, deux extubations ratées, puis une extubation réussie <b>installée au fauteuil</b> ; peu après, elle marche seule dans le service.</p>
        <p><b>Intubation (scaillet) :</b> monitoring (chute de TA), sédation (± curares), pré-oxygénation au BAVU 100 % (± Guédel), tube ≈ 8,0 mm chez l'adulte (7 mm pose problème : la résistance varie avec le rayon puissance 4), repère 22 cm à la commissure des lèvres, Sellick à la demande du médecin (controversé), ballonnet à 30 cmH2O max, ausculter droite et gauche (intubation sélective à droite).</p>` },
      { id: "mobi", titre: "7. Mobilisation précoce, faiblesse acquise et verticalisation", src: ["ra_scaillet", "ra_bk3", "ra_cr191224", "ra_cr150525", "ra_cr170425"], html:
        `<p><b>Pourquoi tôt (scaillet) :</b> faiblesse musculaire dès 24 h d'immobilité ; la synthèse protéique baisse dès <b>6 h</b> d'inactivité ; la surface des fibres diminue de <b>2 à 4 % par jour</b> en USI ; le quadriceps est le plus touché (mais tous le sont) ; la kiné précoce pendant la première semaine de choc septique est sans danger et préserve la section des fibres.</p>
        <p><b>Conséquences (BK3) :</b> jusqu'à 40 % des patients ne retrouvent pas leur état antérieur ; stabilisation à un an sauf traumatisme neurologique sévère ; <b>un mois après la sortie, 66 % des patients ventilés plus de 7 jours ne marchent pas plus de 50 m sans aide</b> ; cause : les polyneuromyopathies ; la kiné diminue la durée de ventilation mécanique (RCT).</p>
        <p><b>PNP des USI (CR 19/12/24) :</b> due aux drogues (sédatifs…), à l'alitement et à l'état inflammatoire ; atteinte du SNP de distal à proximal ; prédominance de fibres de type 2 ; insulinorésistance en contexte septique. Mobiliser du distal vers le proximal ; positions vicieuses en flexion, abduction, rotation externe ; équin (attelles de nuit). Escarres : talon, occiput, coccyx.</p>
        <p><b>Principes RIMEL (scaillet) :</b> Répétition, Intensité adaptée, Motivation (expliquer la balance protéique avec des mots simples), Encouragement / empathie, Ludique. Le patient doit faire le maximum, il ne faut pas trop l'aider (BK3). Électrostimulation : complément utile, &gt; 50 Hz fibres rapides, &lt; 50 Hz fibres lentes (BK3).</p>
        <p><b>Bilans au lit :</b> tenir le perroquet (temps), force de préhension (corrélée au reste du corps), décoller le talon genou tendu, triple flexion, leg press sur balance, relever le tronc, pont fessier. Au fauteuil : lever de chaise (le lit sert d'appui). La table de verticalisation ne crée ni contraction ni hausse de VO2, mais resocialise, stimule le digestif et réduit l'équin. La FC monte en passant debout même passivement (précharge réduite).</p>
        <p><b>Verticaliser :</b> ne pas verticaliser si <b>PAM &lt; 60 mmHg</b> ; test d'hypotension orthostatique chez l'AVC flasque (le sang descend dans les MI sans tonus) ; contre-indications au fauteuil : tension très basse, neurochirurgie, <b>drain cérébral</b> (CR 15/05/25) ; on peut marcher même intubé (CR 17/04/25). La verticalisation est l'une des meilleures stratégies pour la ventilation.</p>` },
      { id: "rcp", titre: "8. Urgence : arrêt cardiaque et RCP en réa", src: ["ra_cr030425", "ra_scaillet"], html:
        `${T([
          ["Organisation", "Une personne dirige, même sans masser ; une à la tête qui ventile ; les autres se relaient au massage (toutes les 2 min)."],
          ["Compressions", "Paumes à l'aplomb, centre du thorax (« apex du sternum » dans le CR) ; 100 à 120/min (rythme de Stayin' Alive) ; enfoncer de 5 à 6 cm et laisser remonter ; le moins de temps mort possible ; la TA renseigne sur l'efficacité."],
          ["Ventilation", "30 compressions pour 2 insufflations (BAVU) ; FiO2 100 % dès le début de l'arrêt ; au-delà de 25 cmH2O l'air va dans l'estomac (gonflement puis vomissement) ; canule de Guédel pour tenir la langue."],
          ["Choc", "On ne choque que s'il reste une activité électrique (CR 03/04/25)."],
          ["Durée", "Le médecin décide de l'arrêt : jusqu'à 40-60 min selon le patient."],
          ["Après", "Récupération à 79 bpm avec SpO2 40 % : remonter la FiO2, aspirer."],
          ["Lit", "Matelas à air : tirer la languette / le « pull » pour le dégonfler en 10 s et avoir un support dur (scaillet)."],
          ["Reconnaître l'arrêt", "Glasgow, puis mouvements thoraciques / souffle et pouls en même temps (scaillet)."]
        ], ["Point", "Ce que dit le cours"])}
        <p>Une sonde d'intubation trop profonde ne ventile que le poumon droit : la remonter. En RCP avec FR 12 : une insufflation toutes les 5 s (scaillet).</p>
        ${W("Le cours de base mélange plusieurs consignes : « musique : 100 pulsations/min », « 15 compressions puis 1 insufflation », « les 6 à 8 premières minutes sans ventilation », puis « 30 compressions pour 2 insufflations » (« aujourd'hui »). Le CR 03/04/25 parle de « fibrillation auriculaire » pour un patient qu'on masse : une FA n'est pas un arrêt ; il s'agit sans doute d'une fibrillation ventriculaire. Voir REMARQUES.")}
        ${H("les recommandations actuelles de réanimation de base chez l'adulte sont 30:2, 100 à 120/min, 5 à 6 cm, défibrillation des rythmes choquables (FV, TV sans pouls).")}` },
      { id: "trauma", titre: "9. Polytrauma et neuro-réa : le versant respiratoire", src: ["ra_cr121224", "ra_cr170425", "ra_cr191224", "ra_repsi", "ra_cr030425", "ra_cr150525"], html:
        `<p><b>Polytrauma (CR 12/12/24, 24 ans) :</b> fractures costales multiples, bulles d'air intercostales, emphysème sous-cutané (lésion du parenchyme), contusion, condensation basale, plaie profonde de l'œil, fracture du col fémoral et de la scapula. À l'extubation : épanchement pleural et atélectasies à droite, ventilation absente à la base droite, encombrement bilatéral. Pas de CPAP (plaies faciales importantes) : <b>HFNC 60 L/min, FiO2 ≈ 40 %</b> (meilleure PaO2, peu d'effet sur les atélectasies). DL droit : optimise la ventilation spontanée de la base droite sans appui douloureux sur les côtes gauches ni sur le fémur. Moteur : verticaliser sans appui sur la jambe gauche, fauteuil, mobilisation active. Anamnèse : taille et poids (pour le Vt), tabac (hypersécrétion après le sevrage), alcool.</p>
        <p><b>Polytrauma (CR 17/04/25, 7e cas) :</b> accident de la route, amputation du MS droit, contusions, commotion cérébrale, fractures K3 à K6, intubé en aide inspiratoire, encombré par une broncho-inhalation lors de l'accident.</p>
        <p><b>Fractures de côtes et organe plein (CR 15/05/25) :</b> fracture de la rate + pneumothorax drainé : les exercices à hauts volumes sont indiqués pour le pneumothorax, mais un diaphragme qui travaille fort peut aggraver la fracture de rate (hémorragie interne, chute brutale de la TA) : attendre la stabilisation. Drain : attention à sa position, à la position et la pression des mains, à la douleur ; éviter le drain en infra-latéral.</p>
        <p><b>AVC en réa (CR 19/12/24, versant respi) :</b> AVC hémorragique avec inondation ventriculaire drainée, insuffisance respiratoire aiguë, intubé, pneumonie d'inhalation et troubles de la déglutition, rhabdomyolyse. Glasgow 3 : aspiration endotrachéale seule. Proclive max 35°, PAM ≥ 60 avant de verticaliser, hauteur du lit importante si drain intracrânien, artéfacts si on mobilise le bras du cathéter. Plus tard, en revalidation : surveiller les surinfections par fausses routes à la reprise alimentaire.</p>
        <p><b>HTIC (CR 19/12/24) :</b> le sang qui s'écoule dans la boîte crânienne fait monter la pression, jusqu'à l'engagement dans le foramen magnum (centres cardio-respiratoires) ; volet crânien ; pupilles aréactives = mauvais signe.</p>
        <p><b>Neuro-réa trachéotomisé (prise de notes) :</b> 58 ans, masse cérébrale, au bloc détresse respiratoire et œdème de Quincke, trachéotomie, arrêt cardiaque sur arrêt respiratoire, ventilé aux SI.</p>` },
      { id: "pieges", titre: "10. Pièges et questions d'examen", src: ["ra_cr170425", "ra_cr191224", "ra_cr030425", "ra_cr150525", "ra_repsi"], html:
        `<ul>
        <li>Examen (CR 17/04/25) : 15 min de préparation, discussion ; anamnèse seulement si le patient est conscient ; <b>ne pas repérer une TVP / EP</b> est une erreur grave ; proposer ce qu'on fait sans attendre les questions. Cas d'urgence : pas d'anamnèse, on commence par la gazo et les paramètres vitaux.</li>
        <li>Retenir les réglages avant de les modifier (si on monte la FiO2, savoir la remettre).</li>
        <li>Auscultation : jamais sur un vêtement, symétrique, en antérieur pas plus bas que l'appendice xiphoïde ; carène à 2-3 travers de doigts sous la fourchette sternale.</li>
        <li>FiO2 100 % et SpO2 100 % : ne pas se rassurer, regarder la FiO2 qui donne cette SpO2.</li>
        <li>Remettre l'O2 après une aspiration ; pré-oxygéner avant.</li>
        <li>Pas de redressement chez l'hypotendu ; surveiller la TA à chaque hausse de PEEP.</li>
        <li>Pas de VNI sur une face polytraumatisée : HFNC.</li>
        <li>BiPAP seulement si trop de CO2 ; sinon CPAP (CR 15/05/25).</li>
        <li>Intubé : Glasgow max 11 (pas de verbal).</li>
        </ul>` }
    ],
    qcm: [
      q("zm1", "monit", "Première chose à faire en entrant dans une chambre de réa (CR 19/12/24) :", ["Évaluer le Glasgow"], ["Ausculter", "Prendre la tension", "Régler la FiO2"], "ra_cr191224"),
      q("zm2", "monit", "Glasgow maximal d'un patient intubé :", ["11/15"], ["15/15", "13/15", "8/15"], "ra_repsi", "Pas de réponse verbale possible (V1) : 4 + 1 + 6."),
      q("zm3", "monit", "À Glasgow 3/15, la seule technique de kiné respi possible :", ["Aspiration endotrachéale"], ["ELTGOL", "Spirométrie incitative", "AFE active"], "ra_cr191224"),
      q("zm4", "monit", "Le paramètre tensionnel qui intéresse le plus le kiné en réa :", ["La PAM"], ["La PAS seule", "La PAD seule", "La pression pulsée"], "ra_cr191224"),
      q("zm5", "monit", "PAM en dessous de laquelle on ne verticalise pas :", ["60 mmHg"], ["80 mmHg", "40 mmHg", "100 mmHg"], "ra_cr191224"),
      q("zm6", "monit", "La PAM reflète surtout la perfusion " + P + " :", ["De l'encéphale", "Du rein"], ["Des alvéoles", "De la peau"], "ra_cr191224"),
      q("zm7", "monit", "La voie centrale est :", ["Veineuse"], ["Artérielle", "Lymphatique", "Intra-osseuse"], "ra_cr170425"),
      q("zm8", "monit", "Pourquoi la voie centrale est veineuse " + P + " ?", ["Pression plus basse : le produit s'écoule", "Arrive directement dans l'oreillette droite"], ["Pour mesurer la PaO2", "Pour éviter le pneumothorax"], "ra_cr170425"),
      q("zm9", "monit", "Risque d'une voie centrale sous-clavière mal posée :", ["Pneumothorax"], ["AVC", "Embolie gazeuse cérébrale systématique", "Paralysie faciale"], "ra_cr191224"),
      q("zm10", "monit", "Sites de voie centrale cités " + P + " :", ["Jugulaire", "Sous-clavière", "Fémorale"], ["Radiale"], "ra_cr191224"),
      q("zm11", "monit", "Site le plus fréquent du cathéter artériel :", ["Artère radiale"], ["Veine jugulaire", "Artère carotide", "Veine fémorale"], "ra_repsi"),
      q("zm12", "monit", "La FR affichée au monitoring est peu précise parce qu'elle vient :", ["Des électrodes de l'ECG"], ["Du saturomètre", "Du brassard", "De la sonde rectale"], "ra_cr191224"),
      q("zm13", "monit", "SaO2 et SpO2 :", ["SaO2 = sang artériel (gazométrie), SpO2 = son reflet au doigt"], ["Ce sont deux noms de la même mesure au doigt", "SpO2 = gazométrie veineuse", "SaO2 = saturation au lobe de l'oreille"], "ra_cr191224"),
      q("zm14", "monit", "SpO2 correcte mais SaO2 basse : situation citée (CR 17/04/25) :", ["Intoxication"], ["Anémie ferriprive", "Hypothermie", "Pneumothorax"], "ra_cr170425"),
      q("zm15", "monit", "Doigts qui reflètent le mieux la SpO2 (CR 15/05/25) :", ["Majeur et index de la main droite"], ["Pouce et auriculaire gauches", "Orteils uniquement", "Annulaire gauche"], "ra_cr150525"),
      q("zm16", "monit", "Cathéter artériel : où doit être la tête de pression ?", ["Au niveau du cœur"], ["Au niveau de la tête", "Au sol", "Au niveau du poignet, quelle que soit la position"], "ra_bk3"),
      q("zm17", "monit", "Rôle de la poche de NaCl 0,9 % sous pression du cathéter artériel :", ["Empêcher le sang de refluer"], ["Hydrater le patient", "Mesurer la SpO2", "Diluer les médicaments"], "ra_bk3"),
      q("zm18", "monit", "Pouls paradoxal : causes possibles (BK3) " + P + " :", ["Air trapping", "Hémorragie"], ["Hyperthermie", "Hyperoxie"], "ra_bk3"),
      q("zm19", "monit", "CVVH : danger à la mobilisation :", ["Gros cathéter : une défaillance donne une hémorragie catastrophique"], ["Aucun, c'est une simple perfusion", "Risque de pneumothorax", "Arrêt de la ventilation"], "ra_bk3"),
      q("zm20", "monit", "ECMO :", ["Poumon artificiel à membrane qui oxygène le sang, souvent dans l'ARDS"], ["Pompe antalgique", "Mesure de la PIC", "Ballon de contre-pulsion"], "ra_bk3"),
      q("zm21", "monit", "La PCA indique surtout :", ["Un patient qui a très mal"], ["Un patient en arrêt", "Une dialyse", "Une hypertension intracrânienne"], "ra_bk3"),
      q("zm22", "monit", "Stimulations douloureuses citées pour le Glasgow " + P + " :", ["Pincer le trapèze", "Écraser l'ongle avec un bic"], ["Piquer la plante du pied avec une aiguille", "Gifler le patient"], "ra_cr150525"),
      q("zm23", "monit", "FC à surveiller avant une prise en charge (notes neuro-réa) :", ["Bradycardie : souvent une contre-indication"], ["FC 70 : contre-indication", "FC 60-80 : on arrête", "Aucune importance"], "ra_repsi"),
      q("zm24", "monit", "Sonde naso-gastrique : rôle :", ["Nourrir ou vider l'estomac"], ["Ventiler", "Mesurer la PAM", "Aspirer la trachée"], "ra_repsi"),

      q("zo1", "o2", "Débit maximal aux lunettes (CR 12/12/24) :", ["6 L/min"], ["15 L/min", "2 L/min", "10 L/min"], "ra_cr121224"),
      q("zo2", "o2", "Pourquoi pas plus aux lunettes " + P + " ?", ["Lésion du nez", "Risque de bronchospasme"], ["Risque de pneumothorax", "Hypercapnie systématique"], "ra_cr121224"),
      q("zo3", "o2", "FiO2 au masque simple (formule de la table) :", ["21 % + 5 % par L/min"], ["21 % + 10 % par L/min", "Toujours 100 %", "3 % par L/min sans base"], "ra_cr121224"),
      q("zo4", "o2", "Débit maximal du masque simple (CR 12/12/24) :", ["10 L/min"], ["6 L/min", "60 L/min", "2 L/min"], "ra_cr121224"),
      q("zo5", "o2", "Venturi : où lit-on la FiO2 ?", ["Sur la valve"], ["Sur le débitmètre seulement", "Sur le saturomètre", "On ne la connaît pas"], "ra_cr121224"),
      q("zo6", "o2", "Pourquoi le masque à réservoir ne donne pas vraiment 100 % " + P + " ?", ["Débit inspiratoire de pointe", "Fuites"], ["L'O2 est mélangé à du CO2 dans la bouteille", "Le réservoir chauffe l'O2"], "ra_cr121224"),
      q("zo7", "o2", "HFNC : débit le mieux supporté :", ["60 L/min"], ["15 L/min", "100 L/min", "6 L/min"], "ra_cr121224"),
      q("zo8", "o2", "Avantages de l'HFNC " + P + " :", ["Air chauffé et humidifié", "Préserve la sphère ORL", "Légère PEEP"], ["Prêt en 10 secondes en urgence"], "ra_cr121224", "Il faut environ 10 min de préparation."),
      q("zo9", "o2", "L'effet PEEP de l'HFNC dépend :", ["De l'ouverture de la bouche"], ["De la couleur des lunettes", "De la FC", "Du poids"], "ra_cr121224"),
      q("zo10", "o2", "Lunettes à 6 L/min + masque chirurgical par-dessus :", ["Garde l'O2 autour du visage (moins de dilution)"], ["Fait baisser la FiO2", "Interdit", "Fait de la VNI"], "ra_cr121224"),
      q("zo11", "o2", "Temps d'attente pour stabiliser la SpO2 après un changement d'O2 (CR 12/12/24) :", ["Environ 100 secondes"], ["10 minutes", "2 secondes", "1 heure"], "ra_cr121224"),
      q("zo12", "o2", "Une FiO2 seule ne suffit pas : on la corrèle " + P + " :", ["À la SpO2", "À la clinique"], ["À la couleur du masque"], "ra_cr121224"),
      q("zo13", "o2", "Formule de Duprez (BK3) : quand la ventilation minute augmente à l'effort, la FiO2 réelle :", ["Diminue"], ["Augmente", "Ne change pas", "Double"], "ra_bk3", "FiO2 = 0,21 + débit / (4 × VM)."),
      q("zo14", "o2", "Lunettes (BK3) : FiO2 par litre :", ["+ 3 % par L/min"], ["+ 10 % par L/min", "+ 1 % par L/min", "+ 20 % par L/min"], "ra_bk3"),
      q("zo15", "o2", "Masque à réservoir : à vérifier " + P + " :", ["Le sac ne doit jamais être vide", "L'étanchéité du masque"], ["Le sac doit être plié", "Le débit doit être de 2 L/min"], "ra_bk3"),
      q("zo16", "o2", "Venturi : FiO2 disponibles (BK3) " + P + " :", ["24 %", "28 %", "40 %"], ["90 %"], "ra_bk3"),
      q("zo17", "o2", "Haut débit (notes respi-géria) :", ["15 à 80 L/min"], ["0 à 15 L/min", "1 à 6 L/min", "Plus de 150 L/min"], "ra_geria"),
      q("zo18", "o2", "Dans l'aigu, si le patient désature fort aux lunettes (CR 12/12/24) :", ["On monte directement à 10 ou 15 L sans aller chercher un masque"], ["On attend la gazo", "On baisse le débit", "On intube soi-même"], "ra_cr121224"),
      q("zo19", "o2", "Après une extubation hypoxémique (scaillet) :", ["Lunettes et, si besoin, DTM par-dessus ou HFNC"], ["Rien, attendre", "Réintuber d'office", "Masque à réservoir à 2 L/min"], "ra_scaillet"),
      q("zo20", "o2", "Patient en VS, Glasgow 8, désature à 89 % (CR 03/04/25) :", ["Lunettes, ± masque chirurgical par-dessus"], ["Intubation d'office par le kiné", "Masque à réservoir 15 L d'emblée obligatoire", "Aucun O2"], "ra_cr030425"),

      q("za1", "aspi", "Avant une aspiration endotrachéale :", ["Pré-oxygéner à 100 % pendant 1 à 2 min"], ["Couper l'O2", "Baisser la PEEP à 0", "Faire tousser 10 min"], "ra_cr030425"),
      q("za2", "aspi", "Pourquoi pré-oxygéner ?", ["On retire l'O2 au patient pendant l'aspiration"], ["Pour fluidifier les sécrétions", "Pour baisser la TA", "Pour le réveiller"], "ra_cr030425"),
      q("za3", "aspi", "Sens d'aspiration :", ["Uniquement en remontant"], ["En descendant", "Dans les deux sens", "En tournant en descendant"], "ra_cr030425"),
      q("za4", "aspi", "Pourquoi aspirer en remontant " + P + " ?", ["Éviter les lésions", "Ne pas déplacer la sonde naso-gastrique"], ["Aspirer plus de sang", "Gagner du temps"], "ra_cr030425"),
      q("za5", "aspi", "Contre-indication à l'aspiration nasale :", ["Anticoagulants"], ["Fièvre", "Intubation", "Âge &gt; 60 ans"], "ra_cr030425"),
      q("za6", "aspi", "Patient non intubé à aspirer : idéalement par :", ["Une canule (Mayo ou Guédel)"], ["Une sonde urinaire", "La voie centrale", "La trachéotomie qu'on crée"], "ra_cr030425"),
      q("za7", "aspi", "Poser une canule de Guédel :", ["Concavité vers le haut, on appuie vers le bas et on tourne"], ["Concavité vers le bas sans tourner", "Par le nez", "On la pousse jusqu'à la carène"], "ra_cr030425"),
      q("za8", "aspi", "Après l'aspiration, la SpO2 est plus basse qu'avant (cas 3, 03/04/25) :", ["Ils avaient oublié de remettre les lunettes"], ["Pneumothorax certain", "Embolie", "Normal, on laisse"], "ra_cr030425"),
      q("za9", "aspi", "Dépression minimale d'aspiration (scaillet, BK3) :", ["200 mmHg"], ["20 mmHg", "760 mmHg", "50 cmH2O"], "ra_bk3"),
      q("za10", "aspi", "Vérifier l'appareil d'aspiration :", ["Boucher l'appareil et vérifier que la dépression monte à son maximum"], ["Aspirer de l'eau du robinet", "Regarder la couleur du tuyau", "Ce n'est pas utile"], "ra_scaillet"),
      q("za11", "aspi", "Circuit fermé chez l'intubé : intérêt :", ["Pas de débranchement : pas de dérecrutement"], ["Moins de VAP prouvé", "Pas besoin de stérilité", "Remplace la PEEP"], "ra_scaillet"),
      q("za12", "aspi", "Clos ou ouvert : différence de VAP ?", ["Aucune"], ["Clos : 2 fois moins", "Ouvert : 2 fois moins", "Clos : VAP systématique"], "ra_bk3"),
      q("za13", "aspi", "Aspiration traumatique : complication (BK3) :", ["Granulomes au carrefour des voies aériennes"], ["Pneumonie lobaire droite", "Embolie", "Pneumothorax systématique"], "ra_bk3"),
      q("za14", "aspi", "Objectifs de l'aspiration (scaillet) " + P + " :", ["Prévenir infection et encombrement", "Maintenir la liberté des voies aériennes", "Drainer les sécrétions"], ["Augmenter la PaCO2"], "ra_scaillet"),
      q("za15", "aspi", "Bronche souche gauche mal ventilée chez l'intubé : penser à :", ["Une intubation sélective droite"], ["Un AVC", "Une embolie", "Un problème de saturomètre"], "ra_cr191224"),
      q("za16", "aspi", "Pourquoi la sonde va-t-elle à droite ?", ["La bronche droite est plus verticale"], ["La bronche gauche est plus large", "Le cœur pousse la sonde", "Par hasard"], "ra_scaillet"),
      q("za17", "aspi", "Avant de mobiliser le tube :", ["Dégonfler le ballonnet"], ["Augmenter la PEEP à 20", "Couper le ventilateur", "Gonfler le ballonnet à 60"], "ra_cr191224"),
      q("za18", "aspi", "Avant de dégonfler le ballonnet :", ["Aspirer au-dessus (sécrétions)"], ["Rien", "Couper l'O2", "Faire tousser"], "ra_scaillet"),
      q("za19", "aspi", "Aspiration difficile à gauche (CR 19/12/24) :", ["Drainage postural pour mieux ventiler à gauche, puis aspirer"], ["Abandonner", "ELTGOL chez Glasgow 3", "Augmenter le Vt à 12 mL/kg"], "ra_cr191224"),
      q("za20", "aspi", "L'aspiration agit surtout :", ["Au niveau des bronches souches"], ["Dans les alvéoles", "Dans la plèvre", "Dans les bronchioles distales"], "ra_cr191224"),

      q("zp1", "position", "En ventilation spontanée, en DL, le poumon le mieux ventilé est :", ["Le poumon du dessous"], ["Le poumon du dessus", "Aucun", "Toujours le droit"], "ra_repsi"),
      q("zp2", "position", "En ventilation en pression positive, le poumon le mieux ventilé est :", ["Le poumon du dessus"], ["Le poumon du dessous", "Le gauche toujours", "Aucun"], "ra_repsi"),
      q("zp3", "position", "Pourquoi le poumon du dessus en pression positive ?", ["L'air va vers le poumon qui offre le moins de résistance"], ["Par gravité", "Grâce à la toux", "La perfusion l'attire"], "ra_repsi"),
      q("zp4", "position", "AVC intubé, ventilation moins bonne à gauche (CR 19/12/24) :", ["DL droit"], ["DL gauche", "DD strict", "Trendelenburg"], "ra_cr191224"),
      q("zp5", "position", "Proclive maximal en neuro-réa (CR 19/12/24) :", ["35°"], ["60°", "90°", "10°"], "ra_cr191224"),
      q("zp6", "position", "Pourquoi ce proclive " + P + " ?", ["Éviter les VAP", "Éviter l'hypertension intracrânienne"], ["Faire monter la TA", "Faciliter l'intubation sélective"], "ra_cr191224"),
      q("zp7", "position", "Prévention des VAP : inclinaison de la tête du lit (BK3) :", ["30 à 45° sauf hypotension"], ["0°", "90° toujours", "Trendelenburg"], "ra_bk3"),
      q("zp8", "position", "Pression du ballonnet (BK3) :", ["20 à 30 cmH2O"], ["5 cmH2O", "60 cmH2O", "100 mmHg"], "ra_bk3"),
      q("zp9", "position", "Ballonnet trop gonflé : risque :", ["Sténose trachéale"], ["Fuite", "Pneumonie lobaire", "Hypotension"], "ra_bk3"),
      q("zp10", "position", "Mesures de prévention des VAP (BK3) " + P + " :", ["Soins de bouche", "Pas de pression abdominale", "Aspirations sous-glottiques"], ["Décubitus dorsal strict à plat"], "ra_bk3"),
      q("zp11", "position", "Mécanisme de la VAP (BK3) :", ["Reflux gastrique qui passe dans les voies aériennes malgré le ballonnet"], ["Air trop froid", "Excès de PEEP", "Pneumothorax"], "ra_bk3"),
      q("zp12", "position", "Décubitus ventral dans l'ARDS (BK3) : durée :", ["Au moins 16 h par jour"], ["30 min par jour", "2 h par semaine", "Seulement la nuit, 4 h"], "ra_bk3"),
      q("zp13", "position", "Travail respiratoire le plus efficace (scaillet) :", ["À 45° de proclive, sauf chez l'obèse"], ["En DD strict", "À 90°", "En Trendelenburg"], "ra_scaillet"),
      q("zp14", "position", "Choc septique, TA 95/64, SpO2 68 % (CR 12/12/24) : on le redresse ?", ["Non : sa tension risque de baisser"], ["Oui à 90°", "Oui, toujours", "On le met debout"], "ra_cr121224"),
      q("zp15", "position", "Zone la mieux ventilée chez le sujet sain debout (notes neuro-réa) :", ["Les bases"], ["Les apex", "La lingula seule", "Aucune différence"], "ra_repsi"),

      q("zv1", "vent", "Vt dans le cas AVC (CR 19/12/24) :", ["6 à 8 mL/kg de PCI"], ["10 à 12 mL/kg de poids réel", "2 mL/kg", "500 mL pour tous"], "ra_cr191224"),
      q("zv2", "vent", "Pression plateau maximale :", ["30 cmH2O"], ["50 cmH2O", "15 cmH2O", "60 cmH2O"], "ra_cr191224"),
      q("zv3", "vent", "Effet de la PEEP sur la TA :", ["Baisse (retour veineux et précharge diminués)"], ["Hausse", "Aucun", "Hausse seulement chez l'obèse"], "ra_cr191224"),
      q("zv4", "vent", "Rapport I/E en cas d'air trapping :", ["1/3"], ["2/1", "1/1", "1/0,5"], "ra_cr191224"),
      q("zv5", "vent", "Volume contrôlé : on surveille :", ["Les pressions"], ["Les volumes seulement", "La T°", "Rien"], "ra_cr170425"),
      q("zv6", "vent", "Patiente hypotendue sous pression positive (CR 17/04/25) : risque :", ["Choc ventilatoire, chute de TA"], ["Hypertension", "Hyperoxie", "Pneumonie immédiate"], "ra_cr170425"),
      q("zv7", "vent", "Polytrauma 25 ans, 170 cm : PEEP 13, Vt 580, Pplat 35 (CR 03/04/25). Correction " + P + " :", ["Baisser la PEEP (9)", "Baisser le Vt (490 mL)"], ["Monter la PEEP à 20", "Monter le Vt à 700"], "ra_cr030425"),
      q("zv8", "vent", "Après correction, Pplat :", ["29 cmH2O"], ["35 cmH2O", "45 cmH2O", "10 cmH2O"], "ra_cr030425"),
      q("zv9", "vent", "Baisser la PEEP aggrave-t-il ce pneumothorax (CR 03/04/25) ?", ["Non : le patient est drainé"], ["Oui, toujours", "Oui si FR &gt; 12", "On ne sait pas le dire"], "ra_cr030425"),
      q("zv10", "vent", "Manœuvre de recrutement (CR 12/12/24) :", ["PEEP brièvement à 30 cmH2O par sessions de 30 s"], ["PEEP à 30 pendant 3 jours", "Vt à 15 mL/kg", "FiO2 à 21 %"], "ra_cr121224"),
      q("zv11", "vent", "Risque principal de la manœuvre de recrutement :", ["Barotraumatisme"], ["Hypothermie", "Hypercapnie systématique", "AVC"], "ra_cr121224"),
      q("zv12", "vent", "pH bas, PaCO2 20, HCO3- 10 (CR 17/04/25) :", ["Acidose métabolique compensée par hyperventilation"], ["Acidose respiratoire", "Alcalose métabolique", "Normal"], "ra_cr170425"),
      q("zv13", "vent", "Que fait-on respiratoirement chez ce patient ?", ["Rien : on le laisse compenser"], ["On le sédate pour baisser la FR", "BiPAP pour baisser la PaCO2 encore", "On monte la FiO2 à 100 %"], "ra_cr170425"),
      q("zv14", "vent", "Compensation la plus rapide :", ["Pulmonaire (instantanée)"], ["Rénale", "Hépatique", "Elles sont aussi rapides"], "ra_cr170425"),
      q("zv15", "vent", "Pourquoi un Vt de 8 plutôt que 6 dans le cas AVC ?", ["Si la gazo montre une PaCO2 qui monte (hypoventilation)"], ["Pour baisser la Pplat", "Pour éviter l'HTIC", "Par habitude"], "ra_cr191224"),

      q("ze1", "extub", "Proportion de patients sans sevrage nécessaire (scaillet) :", ["Environ 80 %"], ["10 %", "50 %", "100 %"], "ra_scaillet"),
      q("ze2", "extub", "Sevrage difficile :", ["Au-delà de 7 jours"], ["Au-delà de 24 h", "Au-delà de 30 jours", "Au-delà de 2 h"], "ra_scaillet"),
      q("ze3", "extub", "Plus le sevrage dure :", ["Plus la mortalité augmente"], ["Moins la mortalité est élevée", "Aucun lien", "Plus le patient récupère vite"], "ra_scaillet"),
      q("ze4", "extub", "Avant l'extubation " + P + " :", ["Ausculter méticuleusement", "Vider l'estomac", "Test de fuite", "Test de déglutition"], ["Gonfler le ballonnet à fond"], "ra_scaillet"),
      q("ze5", "extub", "Test de fuite sans aucune fuite :", ["Œdème laryngé (des cordes vocales) : très mauvais"], ["Parfait, on extube", "Pneumothorax", "Ballonnet percé"], "ra_scaillet"),
      q("ze6", "extub", "Seuils du test de fuite :", ["&lt; 110 mL en absolu ou &lt; 10 % en relatif"], ["&gt; 500 mL", "&lt; 1 mL", "50 %"], "ra_scaillet"),
      q("ze7", "extub", "Seringue pour dégonfler le ballonnet chez l'adulte :", ["20 mL"], ["5 mL", "10 mL suffit", "50 mL"], "ra_scaillet"),
      q("ze8", "extub", "Retirer la sonde :", ["Doucement (débit × temps = volume aspiré)"], ["D'un coup sec", "En la tournant à 360°", "En gonflant le ballonnet"], "ra_scaillet"),
      q("ze9", "extub", "Ballonnet mal dégonflé à l'extubation :", ["Irritation et œdème des cordes vocales, tirage"], ["Aucune conséquence", "Pneumothorax", "Hypertension"], "ra_scaillet"),
      q("ze10", "extub", "Auto-extubation : patients non réintubés :", ["55 %"], ["5 %", "95 %", "0 %"], "ra_scaillet"),
      q("ze11", "extub", "Patiente obèse, deux extubations ratées (CR 17/04/25) : la réussite a lieu :", ["Installée au fauteuil"], ["À plat en DD", "En Trendelenburg", "En DV"], "ra_cr170425"),
      q("ze12", "extub", "Repère d'intubation à la commissure des lèvres chez l'adulte (scaillet) :", ["22 cm"], ["10 cm", "35 cm", "5 cm"], "ra_scaillet"),
      q("ze13", "extub", "Pourquoi un tube de 7 mm pose problème ?", ["La résistance dépend du rayon à la puissance 4"], ["Il est trop lourd", "Il gonfle le ballonnet", "Il ventile trop"], "ra_scaillet"),
      q("ze14", "extub", "VNI préventive après extubation chez les patients à risque (scaillet) :", ["Réduit le risque d'insuffisance respiratoire"], ["Augmente la mortalité", "Est contre-indiquée", "Remplace le test de fuite"], "ra_scaillet"),

      q("zb1", "mobi", "La synthèse protéique musculaire baisse après :", ["6 h d'inactivité"], ["1 mois", "7 jours", "48 h"], "ra_scaillet"),
      q("zb2", "mobi", "Diminution de la surface des fibres en USI :", ["2 à 4 % par jour"], ["10 % par semaine", "0,1 % par jour", "20 % par jour"], "ra_scaillet"),
      q("zb3", "mobi", "Muscle le plus touché par la faiblesse acquise :", ["Le quadriceps"], ["Le deltoïde", "Le diaphragme seul", "Les fléchisseurs des doigts"], "ra_scaillet"),
      q("zb4", "mobi", "Un mois après la sortie, patients ventilés &gt; 7 jours incapables de marcher 50 m sans aide :", ["66 %"], ["6 %", "16 %", "96 %"], "ra_bk3"),
      q("zb5", "mobi", "Patients qui ne retrouvent pas leur état antérieur (BK3) :", ["Jusqu'à 40 %"], ["Moins de 1 %", "100 %", "10 %"], "ra_bk3"),
      q("zb6", "mobi", "Cause des déficits après la réa (BK3) :", ["Polyneuromyopathies"], ["Arthrose", "AVC systématique", "Dénutrition seule"], "ra_bk3"),
      q("zb7", "mobi", "RIMEL " + P + " :", ["Répétition", "Intensité", "Motivation", "Encouragement", "Ludique"], ["Repos"], "ra_scaillet"),
      q("zb8", "mobi", "Kiné précoce dans la première semaine de choc septique :", ["Sans danger, préserve la section des fibres"], ["Contre-indiquée", "Augmente la mortalité", "Inutile"], "ra_scaillet"),
      q("zb9", "mobi", "PNP des USI : progression (CR 19/12/24) :", ["Du distal vers le proximal"], ["Du proximal vers le distal", "Seulement la face", "Seulement le tronc"], "ra_cr191224"),
      q("zb10", "mobi", "PNP des USI : facteurs (CR 19/12/24) " + P + " :", ["Drogues (sédatifs…)", "Alitement", "État inflammatoire"], ["Excès de marche"], "ra_cr191224"),
      q("zb11", "mobi", "Escarres en réa : zones citées " + P + " :", ["Talon", "Occiput", "Coccyx"], ["Paume de la main"], "ra_cr191224"),
      q("zb12", "mobi", "Table de verticalisation (scaillet) " + P + " :", ["Réduit l'équin", "Resocialise", "Stimule le système digestif"], ["Crée une forte contraction musculaire"], "ra_scaillet"),
      q("zb13", "mobi", "Contre-indications au fauteuil (CR 15/05/25) " + P + " :", ["Tension très basse", "Neurochirurgie", "Drain cérébral"], ["Patient conscient"], "ra_cr150525"),
      q("zb14", "mobi", "AVC flasque qu'on verticalise : test à faire :", ["Hypotension orthostatique"], ["Spirométrie", "Test de fuite", "Homans"], "ra_cr191224"),
      q("zb15", "mobi", "Peut-on marcher sous ventilation invasive (CR 17/04/25) ?", ["Oui"], ["Non, jamais", "Seulement avec Glasgow 3", "Seulement sous ECMO"], "ra_cr170425"),
      q("zb16", "mobi", "Électrostimulation (BK3) : fibres rapides :", ["&gt; 50 Hz"], ["&lt; 5 Hz", "Exactement 10 Hz", "Elle ne recrute que les lentes"], "ra_bk3"),
      q("zb17", "mobi", "Bilan au lit corrélé à la force globale (scaillet) :", ["Force de préhension"], ["Glasgow", "SpO2", "Test de fuite"], "ra_scaillet"),

      q("zc1", "rcp", "Fréquence des compressions :", ["100 à 120/min"], ["60/min", "200/min", "30/min"], "ra_scaillet"),
      q("zc2", "rcp", "Profondeur :", ["5 à 6 cm"], ["1 à 2 cm", "10 cm", "Le plus fort possible sans limite"], "ra_cr030425"),
      q("zc3", "rcp", "Rapport compressions / insufflations actuel (scaillet) :", ["30:2"], ["15:1", "5:1", "10:10"], "ra_scaillet"),
      q("zc4", "rcp", "Relais au massage :", ["Toutes les 2 min"], ["Toutes les 20 min", "Jamais", "Toutes les 10 s"], "ra_cr030425"),
      q("zc5", "rcp", "Insufflation au-delà de 25 cmH2O :", ["L'air va dans l'estomac (puis vomissement)"], ["Meilleure oxygénation", "Pneumothorax systématique", "Aucun effet"], "ra_scaillet"),
      q("zc6", "rcp", "FiO2 dès le début de l'arrêt (CR 03/04/25) :", ["100 %"], ["21 %", "40 %", "On la baisse"], "ra_cr030425"),
      q("zc7", "rcp", "Quand choquer (CR 03/04/25) ?", ["Seulement s'il reste une activité électrique"], ["Toujours", "Jamais", "Seulement si la SpO2 est à 100 %"], "ra_cr030425"),
      q("zc8", "rcp", "Rôle de la personne qui dirige :", ["Coordonner, même sans masser"], ["Elle doit masser seule", "Elle ventile seule", "Elle part chercher le médecin"], "ra_cr030425"),
      q("zc9", "rcp", "Indice d'efficacité du massage en réa :", ["La TA"], ["La T°", "La glycémie", "Le Glasgow"], "ra_cr030425"),
      q("zc10", "rcp", "Qui décide d'arrêter la RCP ?", ["Le médecin (jusqu'à 40-60 min)"], ["Le kiné après 5 min", "Le patient", "La famille"], "ra_cr030425"),
      q("zc11", "rcp", "Matelas à air en cas de massage (scaillet) :", ["Tirer la languette pour le dégonfler en 10 s"], ["Le gonfler davantage", "Masser sur le matelas sans rien faire", "Mettre le patient en DL"], "ra_scaillet"),
      q("zc12", "rcp", "Après la reprise à 79 bpm, SpO2 40 % (CR 03/04/25) " + P + " :", ["Remonter la FiO2", "Aspirer"], ["Baisser la FiO2", "Extuber"], "ra_cr030425"),
      q("zc13", "rcp", "Intérêt de la canule en RCP :", ["Tenir la langue, faciliter la ventilation"], ["Mesurer la PAM", "Remplacer le massage", "Choquer"], "ra_scaillet"),

      q("zt1", "trauma", "Polytrauma 24 ans avec plaies faciales importantes (CR 12/12/24) : CPAP ?", ["Non : on préfère l'HFNC"], ["Oui, masque facial serré", "Oui, BiPAP d'office", "Masque à réservoir sans O2"], "ra_cr121224"),
      q("zt2", "trauma", "Réglage HFNC proposé :", ["60 L/min, FiO2 ≈ 40 %"], ["6 L/min, FiO2 21 %", "120 L/min, FiO2 100 %", "15 L/min sans air"], "ra_cr121224"),
      q("zt3", "trauma", "Limite de l'HFNC dans ce cas :", ["Peu efficace sur les atélectasies"], ["Baisse la PaO2", "Interdit après extubation", "Fait un pneumothorax"], "ra_cr121224"),
      q("zt4", "trauma", "Position proposée (base droite non ventilée, côtes gauches et fémur gauche fracturés) :", ["DL droit"], ["DL gauche", "DV", "Trendelenburg"], "ra_cr121224"),
      q("zt5", "trauma", "Pourquoi demander taille et poids ?", ["Calculer le volume courant"], ["Pour le Glasgow", "Pour la SpO2", "Pour l'assurance"], "ra_cr121224"),
      q("zt6", "trauma", "Emphysème sous-cutané au scanner :", ["Lésion du parenchyme pulmonaire"], ["Infection cutanée", "Allergie", "Normal après un accident"], "ra_cr121224"),
      q("zt7", "trauma", "Polytrauma du 17/04/25 : cause de l'encombrement :", ["Broncho-inhalation lors de l'accident"], ["BPCO", "Mucoviscidose", "OAP"], "ra_cr170425"),
      q("zt8", "trauma", "Fracture de la rate + pneumothorax drainé : exercices à hauts volumes immédiatement ?", ["Non : attendre la stabilisation (risque hémorragique)"], ["Oui, maximum dès J0", "Oui avec ballon", "Peu importe"], "ra_cr150525"),
      q("zt9", "trauma", "Signe d'hémorragie interne à craindre :", ["Baisse soudaine de la TA"], ["Hausse de la SpO2", "Bradypnée", "Hyperthermie"], "ra_cr150525"),
      q("zt10", "trauma", "Drain et kiné respi " + P + " :", ["Attention à la position du drain et des mains", "Éviter le drain en infra-latéral"], ["Appuyer fort sur le drain", "Clamper le drain soi-même"], "ra_cr150525"),
      q("zt11", "trauma", "HTIC : risque final :", ["Engagement dans le foramen magnum (centres cardio-respiratoires)"], ["Pneumothorax", "Embolie", "Insuffisance rénale isolée"], "ra_cr191224"),
      q("zt12", "trauma", "Mauvais signe neurologique cité :", ["Pupilles aréactives"], ["Pupilles réactives", "Glasgow 15", "FC 70"], "ra_cr191224"),
      q("zt13", "trauma", "Drain intracrânien : attention à :", ["La hauteur du lit"], ["La couleur des draps", "La FiO2", "Le type de lunettes"], "ra_cr191224"),
      q("zt14", "trauma", "AVC en réa : complications respiratoires citées " + P + " :", ["Pneumonie d'inhalation", "Troubles de la déglutition"], ["Pneumothorax spontané", "Asthme"], "ra_cr191224"),
      q("zt15", "trauma", "Rhabdomyolyse :", ["Nécrose musculaire par ischémie, risque d'insuffisance rénale"], ["Infection pulmonaire", "Fracture de côtes", "Allergie"], "ra_cr191224"),

      q("zq1", "pieges", "Erreur grave à l'examen (CR 17/04/25) :", ["Ne pas repérer une TVP / EP"], ["Oublier le prénom du prof", "Ausculter de bas en haut", "Demander la taille"], "ra_cr170425"),
      q("zq2", "pieges", "Anamnèse à l'examen :", ["Seulement si le patient est conscient"], ["Toujours, même Glasgow 3", "Jamais", "Seulement par la famille"], "ra_cr170425"),
      q("zq3", "pieges", "Cas d'urgence : on commence par :", ["Gazo et paramètres vitaux"], ["L'anamnèse complète", "Le bilan musculaire", "Le Bobath"], "ra_cr170425"),
      q("zq4", "pieges", "Auscultation antérieure : limite basse :", ["L'appendice xiphoïde"], ["L'ombilic", "La crête iliaque", "K12"], "ra_cr030425"),
      q("zq5", "pieges", "Avant de toucher aux réglages :", ["Retenir sur quoi ils sont fixés"], ["Tout mettre à 0", "Couper les alarmes", "Rien"], "ra_cr030425"),
      q("zq6", "pieges", "BiPAP (CR 15/05/25) :", ["Seulement si trop de CO2"], ["Dans tout OAP", "Jamais en réa", "Pour baisser la SpO2"], "ra_cr150525"),
      q("zq7", "pieges", "Patient intubé avec Glasgow 11 :", ["Possible : intubé mais bien conscient"], ["Impossible", "C'est un coma profond", "Il faut extuber pour le savoir"], "ra_cr191224"),
      q("zq8", "pieges", "86 ans en acidose (pH 7,1, PaCO2 130) : objectif de VM en BiPAP (CR 15/05/25) :", ["10 à 12 L/min"], ["2 L/min", "30 L/min", "5 L/min"], "ra_cr150525"),
      q("zq9", "pieges", "Réglage initial de la BiPAP dans ce cas " + P + " :", ["FiO2 30 %", "EPAP 5 cmH2O", "Aide inspiratoire basse puis majorée selon le Vt"], ["EPAP 25 d'emblée"], "ra_cr150525"),
      q("zq10", "pieges", "Polypnée à FR 43 chez cette patiente :", ["Petits volumes, très rapide"], ["Grands volumes", "Normal à 86 ans", "Signe d'hyperoxie"], "ra_cr150525")
    ],
    patients: [
      { id: "ra_pr1", nom: "Homme de 24 ans · polytrauma, extubé (CR 12/12/2024)", origine: "cours", src: "ra_cr121224", desc: "Renversé par une voiture ; fractures costales gauches, contusion, épanchement et atélectasies à droite, fracture du col fémoral gauche (sans appui), scapula gauche, plaie profonde de l'œil droit ; HFNC 60 L/min.", attrs: { o2: "optiflow", toux: true, dyspnee: true, douleurs: [{ zone: "thorax", type: "mecanique", eva: 6 }, { zone: "hancheG", type: "mecanique", eva: 6 }, { zone: "epauleG", type: "mecanique", eva: 5 }], cicatrices: [{ zone: "tete", recent: true, horiz: true, long: 1, note: "plaie de l'œil droit" }] } },
      { id: "ra_pr2", nom: "Homme d'une cinquantaine d'années · choc septique pulmonaire, 188 kg (CR 12/12/2024)", origine: "cours", src: "ra_cr121224", desc: "Intubé, sédaté, VC, DD ; diabétique ; FC 52, TA 95/64, SpO2 68 % sous FiO2 100 %.", attrs: { intube: true, cyanose: true } },
      { id: "ra_pr3", nom: "Femme de 86 ans · acidose respiratoire en USI (CR 15/05/2025)", origine: "cours", src: "ra_cr150525", desc: "1m60, 100 kg ; fixateur externe de cheville droite ; presque à plat, lunettes 2 L/min puis BiPAP ; pâle, pied violacé ; œdèmes des MI ; sonde vésicale, voie centrale.", attrs: { o2: "vni", dyspnee: true, oedeme: ["molletD", "molletG", "chevilleD", "chevilleG"], cicatrices: [{ zone: "chevilleD", recent: true, horiz: false, long: 1, note: "fracture ouverte, fixateur externe" }] } },
      { id: "ra_pr4", nom: "Homme de 65 ans · AVC hémorragique intubé en USI (CR 19/12/2024)", origine: "cours", src: "ra_cr191224", desc: "Hémiplégie droite flasque, dysarthrie puis perte de conscience ; intubé, Glasgow 3 ; pneumonie d'inhalation, troubles de la déglutition ; 180 cm.", attrs: { intube: true, hemi: "D", flasque: true, deglut: true, toux: true, escarre: ["talonD", "talonG", "sacrum"] } },
      { id: "ra_pr5", nom: "Homme de 58 ans · neuro-réa trachéotomisé (prise de notes)", origine: "cours", src: "ra_repsi", desc: "Masse cérébrale, œdème de Quincke au bloc, trachéotomie, arrêt cardio-respiratoire ; ventilé aux SI ; 1m80, athlétique ; Glasgow 3 ; cathéter artériel.", attrs: { trach: true, intube: true } },
      { id: "ra_pr6", nom: "Patient en ventilation spontanée · Glasgow 8, encombré (CR 03/04/2025)", origine: "cours", src: "ra_cr030425", desc: "Sans O2 au départ, désature à 89 % ; lunettes + masque chirurgical ; encombrement +++.", attrs: { o2: "lunettes", toux: true } },
      { id: "ra_pr7", nom: "Polytraumatisé de la route · amputation du MS droit (CR 17/04/2025)", origine: "cours", src: "ra_cr170425", desc: "Contusions, commotion cérébrale, fractures K3 à K6, intubé en aide inspiratoire, encombré par broncho-inhalation.", attrs: { intube: true, toux: true, douleurs: [{ zone: "thorax", type: "mecanique", eva: 6 }], cicatrices: [{ zone: "epauleD", recent: true, horiz: true, long: 2, note: "moignon d'amputation du MS droit" }] } },
      { id: "ra_pr8", nom: "Patiente hypotendue ventilée en pression positive (CR 17/04/2025)", origine: "cours", src: "ra_cr170425", desc: "Énoncé court du 3e cas : hypotendue, sous ventilation en pression positive.", attrs: { intube: true, fatigue: true } }
    ],
    cas: [
      { id: "ra_cr1", origine: "cours", src: ["ra_cr121224"], patient: "ra_pr1", titre: "Polytrauma 24 ans : extubé, atélectasies droites", fiche: "Homme de 24 ans. Accident de voiture il y a 5 jours (nuit de samedi) : retrouvé en dehors de son véhicule, une autre voiture lui a roulé dessus. Alcoolémie 2,4 g/L. Intubé sur place par le SMUR (Glasgow 7). Scanner : multiples fractures costales gauches, deux bulles aériennes intercostales gauches, emphysème sous-cutané, condensation basale droite, contusion pulmonaire ; processus inflammatoire pancréatique, atteinte périnéale gauche ; fracture sous-capitale du fémur gauche, fracture de la scapula gauche en 4 morceaux ; plaie profonde de l'œil droit, lésions cutanées sur tout le corps.",
        etapes: [
          { type: "anamnese", titre: "Anamnèse", consigne: "Choisis les questions à poser.", items: [
            { q: "Antécédents, tabac, alcool ?", r: "Consommation excessive d'alcool le week-end. Fumeur ? Si oui : hypersécrétion de mucus après le sevrage.", p: 1 },
            { q: "Taille et poids ?", r: "1m75, 70 kg (permet de calculer le volume courant).", p: 1 },
            { q: "Glasgow et hémodynamique ?", r: "7/15 à l'admission, intubé et sédaté ; stable sur le plan hémodynamique.", p: 1 },
            { q: "Interventions prévues ?", r: "Ostéosynthèse (3 vis) du col fémoral ; scapula à déterminer ; pas d'intervention pour les côtes.", p: 2 },
            { q: "Oxygène et gazo ?", r: "Lunettes 4 L/min, SpO2 91-92 %, gazo planifiée.", p: 1 },
            { q: "Ses loisirs préférés ?", r: "Non renseigné, pas prioritaire.", p: 3 }
          ] },
          { type: "bilans", titre: "Bilans", consigne: "Choisis les bilans, dans l'ordre.", ordre: ["Conscience", "Paramètres vitaux", "Radio thorax", "Auscultation", "Douleur", "Fonctionnel"], items: [
            { b: "Conscience", r: "Extubé et conscient.", ok: true, tests: ["glasgow"] },
            { b: "Paramètres vitaux", r: "SpO2 91-92 % sous 4 L/min.", ok: true },
            { b: "Radio thorax", r: "Épanchement pleural droit, atélectasies à droite.", ok: true },
            { b: "Auscultation", r: "Ventilation absente à la base droite, encombrement bilatéral.", ok: true },
            { b: "Douleur", r: "Côtes gauches, fémur gauche : à respecter au positionnement.", ok: true },
            { b: "Fonctionnel", r: "Incapable de prendre appui sur le MI gauche.", ok: true },
            { b: "Spirométrie forcée complète", r: "Pas prioritaire chez un polytraumatisé juste extubé.", ok: false }
          ] },
          { type: "choix", titre: "Traitement", consigne: "Coche ce qui est juste.", src: "ra_cr121224", items: [
            { t: "HFNC (Optiflow) 60 L/min, FiO2 ≈ 40 %", ok: true },
            { t: "CPAP au masque facial", ok: false, why: "Plaies faciales importantes : on limite la pression positive au masque." },
            { t: "DL droit pour optimiser la ventilation spontanée de la base droite, sans appui douloureux sur les côtes et le fémur gauches", ok: true },
            { t: "Verticaliser, fauteuil, sans appui sur la jambe gauche", ok: true },
            { t: "Mobilisation active des membres", ok: true },
            { t: "Marche avec appui complet sur le MI gauche", ok: false, why: "Fracture du col fémoral, ostéosynthèse prévue." },
            { t: "Discuter une intubation si les échanges ne s'améliorent pas, pour contourner la sphère ORL", ok: true }
          ] },
          { type: "lecture", titre: "Correction", html: "<p>L'HFNC améliore la PaO2 mais agit peu sur les atélectasies. En cas de matériel limité : lunettes à 6 L/min et masque chirurgical par-dessus (attendre environ 100 s). Une FiO2 seule ne suffit pas : on la corrèle à la SpO2 et à la clinique.</p>" }
        ] },
      { id: "ra_cr2", origine: "cours", src: ["ra_cr121224"], patient: "ra_pr2", titre: "Choc septique, 188 kg : SpO2 68 % sous FiO2 100 %", fiche: "Patient d'une cinquantaine d'années, en choc septique d'origine pulmonaire, très hypoxémique, 188 kg, hygiène déplorable, diabétique. Intubé, sédaté, en volume contrôlé, en décubitus dorsal. Pas d'acidose hypercapnique. Ventilateur : FiO2 100 %, Vt 420, FR 25, Ti/Te 1/2, PEEP 10. FC 52, TA 95/64, SpO2 68 %.",
        etapes: [
          { type: "bilans", titre: "Démarche en urgence", consigne: "Remets les actions dans l'ordre.", ordre: ["Se demander ce qui se passe : auscultation", "PEEP à 15 en surveillant la TA", "Écho pulmonaire", "DL gauche", "Manœuvre de recrutement (PEEP 30 par sessions de 30 s)"], items: [
            { b: "Se demander ce qui se passe : auscultation", r: "Rien à signaler.", ok: true },
            { b: "Le redresser", r: "Non : sa tension risque de baisser.", ok: false },
            { b: "PEEP à 15 en surveillant la TA", r: "FC 40, SpO2 70 % : pas suffisant.", ok: true },
            { b: "Écho pulmonaire", r: "Condensation, poumon gauche plus atteint.", ok: true },
            { b: "DL gauche", r: "SpO2 75 %.", ok: true },
            { b: "Manœuvre de recrutement (PEEP 30 par sessions de 30 s)", r: "SpO2 85 % ; attention au barotraumatisme.", ok: true }
          ] },
          { type: "lecture", titre: "Suite et correction", html: "<p>Le patient est ensuite passé en <b>ECMO</b>. On n'oublie pas la clinique. Vt 420 : on surveille la pression plateau. La PEEP fait baisser la TA (et ici la FC passe de 52 à 40) : surveiller à chaque palier.</p>" + W("Le CR justifie le DL gauche par « garder le meilleur poumon » ; chez un patient ventilé, le poumon du dessus reçoit plus de volume et la perfusion va vers le bas : à faire préciser par les profs (voir REMARQUES).") }
        ] },
      { id: "ra_cr3", origine: "cours", src: ["ra_cr150525", "ra_geria"], patient: "ra_pr3", titre: "86 ans en USI : acidose respiratoire après sédation", fiche: "Patiente de 86 ans admise en USI pour acidose respiratoire. Opérée il y a 1 semaine d'une fracture ouverte de la malléole externe droite (fixateur externe). Comateuse, grogne à la stimulation douloureuse avec réactions de retrait. Non intubée.",
        etapes: [
          { type: "anamnese", titre: "Anamnèse (dossier, entourage)", consigne: "Choisis les questions, dans l'ordre.", items: [
            { q: "Taille, poids ?", r: "1m60, 100 kg.", p: 1 },
            { q: "Type de ventilation ?", r: "Non intubée.", p: 1 },
            { q: "Histoire ?", r: "Carbonarcose au décours d'une sédation pour réduction de fracture ; fracture ouverte de cheville sous rachi-anesthésie ; Augmentin prophylactique ; chute en sortant du restaurant ; 1re chute, pas d'aide technique ; pas de complication opératoire.", p: 1 },
            { q: "Examens complémentaires ?", r: "Radio thorax ; scanner de cheville (hypoperfusion du site) ; gazo pH 7,1, PaCO2 130.", p: 1 },
            { q: "Antécédents ?", r: "Asthme ; syndrome restrictif sur obésité morbide ; HTA diastolique avec HVG ; œdème des MI avec insuffisance veineuse ; dilatation de la racine aortique (43 mm) ; œsophagite avec béance du cardia ; arthrose lombaire ; périarthrite de hanche droite ; tabagisme ancien (tableau de BPCO non suivi).", p: 1 },
            { q: "Médication ?", r: "Pentomède, Asaflow, Covercil, Lasix (attention hypotension), Duovent.", p: 2 },
            { q: "Habitation, marche ?", r: "Vit seule ; se déplace chez elle ; on vient la chercher en voiture.", p: 2 }
          ] },
          { type: "bilans", titre: "Bilans", consigne: "Choisis les bilans, dans l'ordre.", ordre: ["Paramètres vitaux", "Oxygène", "Constat d'attitude", "Conscience", "Auscultation", "Cutané trophique", "Musculaire"], items: [
            { b: "Paramètres vitaux", r: "SpO2 85 %, FC 110, FR 43, TA 120/65, T° 37,2.", ok: true },
            { b: "Oxygène", r: "Lunettes 2 L/min.", ok: true },
            { b: "Constat d'attitude", r: "Presque à plat ; pas de drain, pas de cathéter artériel ; voie centrale jugulaire ; pâle, pied violacé ; pas de tirage mais inconfort ; sonde vésicale ; pas de bas de contention ; non sédatée.", ok: true },
            { b: "Conscience", r: "Comateuse, grogne et retire à la douleur.", ok: true, tests: ["glasgow"] },
            { b: "Auscultation", r: "Non encombrée ; polypnée à petits volumes.", ok: true },
            { b: "Cutané trophique", r: "Hypoperfusion du site de fracture, œdèmes des MI, pas d'escarre.", ok: true },
            { b: "Musculaire", r: "Amyotrophie non objectivable (œdèmes, obésité) ; pas besoin d'aller plus loin.", ok: true },
            { b: "Test de marche de 6 minutes", r: "Impossible chez une patiente comateuse.", ok: false }
          ] },
          { type: "choix", titre: "Traitement", consigne: "Coche ce qui est juste.", src: "ra_cr150525", items: [
            { t: "Installer en semi-assis, le plus assise possible (SpO2 85 à 87 %)", ok: true },
            { t: "Masque (88 %) puis BiPAP pour la faire ventiler", ok: true },
            { t: "Masque de bonne taille, sangler une fois les fuites adéquates", ok: true },
            { t: "FiO2 30 %, EPAP 5, aide inspiratoire basse puis majorée selon le Vt, viser une VM de 10 à 12 L/min", ok: true },
            { t: "L'éveiller, la stimuler, la faire bouger pour augmenter la VM", ok: true },
            { t: "Fauteuil dès que possible", ok: true },
            { t: "Monter l'O2 à 15 L/min aux lunettes et attendre", ok: false, why: "Le problème est le CO2 : il faut ventiler (BiPAP)." }
          ] },
          { type: "lecture", titre: "Correction", html: "<p>Cause : hypoventilation en DD avec l'anesthésie, relâchement de la sangle abdominale, viscères qui appuient : pression pleurale positive aux bases. BiPAP seulement si trop de CO2, sinon CPAP. Machine à simple tubulure : les fuites sont utiles ; double tubulure : plus étanche = plus efficace, sans serrer à 100 %. Majorer les pressions augmente les fuites.</p>" + W("Le CR cote « CGS 3 » alors que la patiente grogne et retire : au moins 7/15 (voir REMARQUES).") }
        ] },
      { id: "ra_cr4", origine: "cours", src: ["ra_cr191224"], patient: "ra_pr4", titre: "AVC hémorragique en USI : le versant respiratoire", fiche: "Homme de 65 ans, au repas de famille : plégie de l'hémicorps droit, dysarthrie, puis perte de conscience. AVC hémorragique thalamo-capsulaire avec inondation ventriculaire drainée chirurgicalement. Insuffisance respiratoire aiguë en USI, intubé et ventilé. Pneumonie d'inhalation, troubles de la déglutition. À jeun strict, grabataire, légère rhabdomyolyse. 15 jours en USI. 180 cm.",
        etapes: [
          { type: "bilans", titre: "Constat et bilans", consigne: "Choisis, dans l'ordre.", ordre: ["Conscience", "Constat d'attitude", "Paramètres vitaux", "Auscultation", "Ventilateur", "Cutané trophique"], items: [
            { b: "Conscience", r: "Glasgow 3/15.", ok: true, tests: ["glasgow"] },
            { b: "Constat d'attitude", r: "Intubé, sédaté, ventilé ; proclive max 35° ; voie centrale ; monitoring.", ok: true },
            { b: "Paramètres vitaux", r: "FC normale ; SpO2 98 % (regarder la FiO2) ; PAM à vérifier avant toute verticalisation.", ok: true },
            { b: "Auscultation", r: "Bonne ventilation à droite, pas à gauche ; souches pour l'encombrement.", ok: true },
            { b: "Ventilateur", r: "VAC : Vt 6-8 mL/kg PCI, FR 15, PEEP ≥ 5, I/E 1/2, FiO2 selon SpO2, Pplat &lt; 30.", ok: true },
            { b: "Cutané trophique", r: "Escarres (talon, occiput, coccyx), rougeur, chaleur, fragilité de la peau.", ok: true },
            { b: "Testing musculaire analytique", r: "Impossible à Glasgow 3.", ok: false }
          ] },
          { type: "choix", titre: "Traitement respiratoire", consigne: "Coche ce qui est juste.", src: "ra_cr191224", items: [
            { t: "Penser à une intubation sélective droite (atélectasie gauche)", ok: true },
            { t: "Bouchon : aspirer", ok: true },
            { t: "DL droit (inverse de la ventilation spontanée)", ok: true },
            { t: "Aspiration endotrachéale, seule technique possible à Glasgow 3", ok: true },
            { t: "Si l'aspiration gauche est difficile : drainage postural puis aspiration", ok: true },
            { t: "ELTGOL actif", ok: false, why: "Patient à Glasgow 3, non coopérant." },
            { t: "Proclive à 60° pour mieux ventiler", ok: false, why: "Max 35° (VAP et HTIC)." }
          ] },
          { type: "lecture", titre: "Suite", html: "<p>Il va mieux, toujours intubé, comprend les ordres simples (Glasgow 8/15 dans le CR). Puis extubé : test d'hypotension orthostatique avant de le verticaliser (AVC flasque). En revalidation : surveiller les surinfections bronchiques par fausses routes à la reprise alimentaire. Le versant neurologique (spasticité, Tardieu, Bobath) est dans la fiche neuro.</p>" }
        ] },
      { id: "ra_cr5", origine: "cours", src: ["ra_repsi"], patient: "ra_pr5", titre: "Neuro-réa : 58 ans trachéotomisé après un arrêt", fiche: "Hospitalisé en contexte neuro : masse cérébrale à retirer. Au bloc, à l'anesthésie : détresse respiratoire et œdème de Quincke, trachéotomie, arrêt cardiaque sur arrêt respiratoire. Aux SI, ventilation mécanique, 58 ans, trachéotomie. On arrive le lendemain.",
        etapes: [
          { type: "anamnese", titre: "Anamnèse (dossier)", consigne: "Choisis les questions.", items: [
            { q: "Antécédents ?", r: "Rien ; ancien fumeur.", p: 1 },
            { q: "Morphologie ?", r: "1m80, athlétique.", p: 1 },
            { q: "Examens complémentaires ?", r: "Radio thorax, fibroscopie.", p: 1 },
            { q: "Médication avant ?", r: "Paracétamol.", p: 2 },
            { q: "État antérieur, entourage ?", r: "Autonome, télétravail (informaticien), sportif (vélo) ; marié, enfants hors domicile.", p: 2 }
          ] },
          { type: "bilans", titre: "Bilans", consigne: "Choisis les bilans.", ordre: ["Constat d'attitude", "Conscience", "Paramètres vitaux", "Auscultation", "Gazométrie"], items: [
            { b: "Constat d'attitude", r: "Alité en DD ; voie centrale ; cathéter artériel ; sondes naso-gastrique, urinaire, rectale, de température ; trachéo reliée au ventilateur ; électrodes ECG.", ok: true },
            { b: "Conscience", r: "Glasgow 3/15 (max 11 s'il est intubé / trachéotomisé).", ok: true, tests: ["glasgow"] },
            { b: "Paramètres vitaux", r: "TA, PAM ≥ 60 avant de verticaliser ; attention à la bradycardie.", ok: true },
            { b: "Auscultation", r: "Comparer G/D, symétrique, pas plus bas que le xiphoïde en antérieur.", ok: true },
            { b: "Gazométrie", r: "pH 7,35, PaO2 54, PaCO2 63, SaO2 88 %, HCO3- 47 : hypoxémique, acidose respiratoire compensée (ou BPCO).", ok: true }
          ] },
          { type: "lecture", titre: "Correction", html: "<p>Si on n'entend pas à gauche et bien à droite : encombrement ; DL sur poumon gauche (ELTGOL) ou sur poumon droit (EDIC) selon la technique. En pression positive, c'est le poumon du dessus qui ventile le mieux. Atélectasie : blanc à la radio avec déviation du médiastin du côté atteint. Si pH 7,25 : acidose hypercapnique : ventiler.</p>" + W("Avec PaCO2 63 et HCO3- 47, Henderson-Hasselbalch donne un pH d'environ 7,50, pas 7,35 : gazo incohérente (voir REMARQUES).") }
        ] },
      { id: "ra_cr6", origine: "cours", src: ["ra_cr030425"], patient: "ra_pr6", titre: "Glasgow 8, encombré, en ventilation spontanée", fiche: "Patient en ventilation spontanée sans O2, Glasgow 8 (les médecins hésitent à l'intuber), encombrement +++. Il désature à 89 %.",
        etapes: [
          { type: "bilans", titre: "Que fais-tu, dans l'ordre ?", consigne: "Ordonne tes actions.", ordre: ["Lunettes à O2 (± masque chirurgical)", "Aspiration par canule", "Remettre les lunettes", "Massage + ventilation au masque (BAVU) si arrêt"], items: [
            { b: "Lunettes à O2 (± masque chirurgical)", r: "SpO2 95 % au maximum des lunettes.", ok: true },
            { b: "Aspiration par canule", r: "Mayo / Guédel ; sinon par le nez (pas sous anticoagulants).", ok: true },
            { b: "Remettre les lunettes", r: "Oubli dans la séance : SpO2 plus basse après l'aspiration.", ok: true },
            { b: "Massage + ventilation au masque (BAVU) si arrêt", r: "Une personne à la tête qui ventile, les autres se relaient au massage.", ok: true },
            { b: "Aspirer par le nez sans vérifier les anticoagulants", r: "Risque hémorragique.", ok: false }
          ] },
          { type: "lecture", titre: "Correction", html: "<p>Petite désaturation : les lunettes suffisent, un masque chirurgical par-dessus fait un effet DTM. Sans canule, l'aspiration buccale est impossible. Canule : concavité vers le haut, appuyer vers le bas et tourner. La durée du massage peut être très longue (40-60 min), c'est le médecin qui décide de l'arrêt.</p>" + W("Le CR écrit que le patient « passe en fibrillation auriculaire » puis qu'on le masse : il s'agit probablement d'une fibrillation ventriculaire (voir REMARQUES).") }
        ] },
      { id: "ra_cr7", origine: "cours", src: ["ra_cr170425"], patient: "ra_pr7", titre: "Polytrauma de la route : amputé, fractures K3 à K6, encombré", fiche: "Polytraumatisme après un accident de la route : amputation du membre supérieur droit, contusions, commotion cérébrale, pas de fracture des MI, fractures costales K3-K4-K5-K6. Intubé, ventilé en aide inspiratoire, encombré par une broncho-inhalation lors de l'accident.",
        etapes: [
          { type: "choix", titre: "Raisonnement", consigne: "Coche ce qui est juste.", src: "ra_cr170425", items: [
            { t: "Patient en aide inspiratoire : il déclenche lui-même, regarder le trigger et le Vt obtenu", ok: true },
            { t: "Encombrement d'origine inhalée : chercher la localisation à l'auscultation, aspiration endotrachéale", ok: true },
            { t: "Fractures costales : pressions manuelles à éviter sur K3-K6", ok: true },
            { t: "Commotion cérébrale : surveiller la conscience (Glasgow)", ok: true },
            { t: "Pas de fracture des MI : verticalisation à discuter selon la stabilité", ok: true },
            { t: "Clapping vigoureux sur les côtes fracturées", ok: false, why: "Douleur, risque de déplacement." }
          ] },
          { type: "lecture", titre: "Remarque", html: "<p>Le CR ne donne que l'énoncé de ce 7e cas, sans la correction. Les items ci-dessus appliquent les principes du cours (fractures de côtes, aspiration, Glasgow) ; à confirmer avec tes profs.</p>" }
        ] },
      { id: "ra_cr8", origine: "cours", src: ["ra_cr170425"], patient: "ra_pr8", titre: "Cas courts de réa (17/04/2025) : pression positive et gazo", fiche: "Cas 3 : patiente hypotendue, ventilée sous pression positive. Cas 6 : patient en réa, gazométrie pH bas (6,27 dans le CR), PaCO2 20, PaO2 60, SaO2 98 %, HCO3- 10.",
        etapes: [
          { type: "choix", titre: "Patiente hypotendue sous pression positive", consigne: "Coche ce qui est juste.", src: "ra_cr170425", items: [
            { t: "Risque de choc ventilatoire et de chute de TA", ok: true },
            { t: "Mécanisme : moins de retour veineux, donc moins de précharge", ok: true },
            { t: "Monter la PEEP sans surveiller la TA", ok: false, why: "La PEEP aggrave l'hypotension." }
          ] },
          { type: "choix", titre: "Gazo du 6e cas", consigne: "Coche ce qui est juste.", src: "ra_cr170425", items: [
            { t: "Acidose métabolique", ok: true },
            { t: "PaCO2 20 : compensation par hyperventilation", ok: true },
            { t: "Respiratoirement : rien, on le laisse compenser", ok: true },
            { t: "BiPAP pour corriger la PaCO2", ok: false, why: "La PaCO2 basse est la compensation, pas le problème." }
          ] },
          { type: "lecture", titre: "Correction", html: "<p>La compensation pulmonaire est instantanée, la rénale prend plus de temps : le patient hyperventile à haute fréquence et haut volume. Cas d'urgence (5e cas) : pas d'anamnèse, on commence par la gazo et les paramètres vitaux.</p>" + W("pH 6,27 avec PaCO2 20 et HCO3- 10 : Henderson-Hasselbalch donne ≈ 7,32 (voir REMARQUES).") }
        ] }
    ]
  };


  /* ===================== TESTS ===================== */
  Object.assign(M.TESTS, {
    ra_homans: { nom: "Signe de Homans", cat: "Cardio-vasculaire", but: "Rechercher une thrombose veineuse profonde du mollet (à faire systématiquement : ne pas repérer une TVP / EP est une erreur grave à l'examen).",
      deroul: "Patient en DD, jambe tendue ; le kiné fait une flexion dorsale du pied avec une pression modérée.",
      faux: ["Patient debout, on pince le tendon d'Achille en comptant 30 secondes.", "Patient assis, on mesure le périmètre du genou au mètre ruban.", "Patient en DV, on fléchit le genou à 90° et on tourne le pied en rotation externe."],
      cot: "Positif ou négatif.", positif: "Douleur au mollet à la flexion dorsale.", diag: "Suspicion de TVP : à associer aux autres signes (rougeur, chaleur, gonflement, perte du ballant) et au score de Wells ; prévenir le médecin. Complément hors cours : peu sensible et peu spécifique, un Homans négatif n'exclut pas une TVP.",
      incl: "Signe clinique.", src: ["ra_cr130325", "ra_patho"] },
    ra_wells: { nom: "Score de Wells (TVP / EP)", cat: "Cardio-vasculaire", but: "Estimer la probabilité clinique d'une TVP ou d'une embolie pulmonaire.",
      deroul: "Additionner les critères présents : signes cliniques de TVP, absence de diagnostic alternatif, FC &gt; 100, immobilisation ou chirurgie dans les 4 dernières semaines, ATCD de TVP / EP, hémoptysie, cancer évolutif.",
      faux: ["Somme de 3 réponses : yeux, verbal, moteur.", "Compter le nombre de levers de chaise en 1 minute.", "Mesurer la SpO2 au repos puis après 6 minutes de marche."],
      cot: "Probabilité faible &lt; 2, intermédiaire 2 à 6, forte &gt; 6 (CR 13/03/2025). Complément hors cours : les points de chaque critère (3 ; 3 ; 1,5 ; 1,5 ; 1,5 ; 1 ; 1) ne sont pas donnés dans les cours.",
      positif: "Probabilité intermédiaire ou forte.", diag: "Oriente vers les D-dimères et l'angioscanner (décision médicale).", incl: "Score de probabilité clinique.", src: ["ra_cr130325"] },
    ra_qsofa: { nom: "qSOFA", cat: "Réanimation", but: "Dépister un sepsis de mauvais pronostic hors réanimation.",
      deroul: "Chercher 3 critères : PAS ≤ 100 mmHg, FR &gt; 22 cpm, confusion (GCS &lt; 15).",
      faux: ["Ouverture des yeux, réponse verbale, réponse motrice.", "T° &gt; 38 °C, FC &gt; 90, leucocytose.", "Douleur au mollet à la flexion dorsale du pied."],
      cot: "0 à 3.", positif: "2 critères ou plus.", diag: "Suspicion de sepsis grave : prévenir le médecin.", incl: "Score clinique.", src: ["ra_scaillet"] },
    ra_1minsts: { nom: "1 minute Sit-to-Stand", cat: "Effort", but: "Évaluer la tolérance à l'effort et la désaturation (COVID long).",
      deroul: "Assis sur une chaise sans accoudoirs, se lever et se rasseoir le plus de fois possible en 1 minute, SpO2 et FC surveillées.",
      faux: ["Marcher le plus loin possible en 6 minutes dans un couloir de 30 m.", "Tenir en équilibre sur une jambe les yeux fermés.", "Souffler le plus fort possible dans un débitmètre de pointe."],
      cot: "Nombre de levers, SpO2 et FC avant / après.", positif: "Chute de SpO2 ou nombre de levers bas par rapport aux normes.", diag: "Désaturation à l'effort ; guide la reprise par phases. SpO2 &lt; 96 % au repos : référer au médecin.", incl: "Test fonctionnel sous-maximal.", src: ["ra_covidlong"] }
  });

  /* ===================== REMARQUES ===================== */
  const RC = "Contradictions entre supports", RE = "Erreurs repérées", RV = "À vérifier avec tes profs";
  M.REMARQUES.push(
    { g: RE, t: "Pneumothorax « fermé » défini comme un pneumothorax sous tension", s: "ra_cr2409", txt: "Le CR 24/09/2026 écrit d'abord « pneumothorax fermé : l'air rentre et ne peut pas ressortir », ce qui est la définition du pneumothorax à soupape (sous tension), puis donne la bonne définition. Retiens : fermé = pas de communication avec l'extérieur ; sous tension = l'air entre sans ressortir." },
    { g: RV, t: "Pneumothorax ouvert « le moins grave »", s: "ra_crombin", txt: "Le cours de physiologie dit que le pneumothorax ouvert est le moins grave car l'air ressort par la brèche à l'expiration. C'est vrai par rapport au pneumothorax à soupape, mais un pneumothorax ouvert traumatique reste une urgence." },
    { g: RE, t: "O2 et pneumothorax : « l'azote rentre dans le poumon »", s: "ra_crombin", txt: "Le support explique l'intérêt de l'O2 par « l'azote qui rentre dans le poumon pour le regonfler ». L'O2 à haut débit diminue l'azote sanguin (dénitrogénation), ce qui accélère la résorption de l'air pleural vers le sang (complément hors cours)." },
    { g: RC, t: "Lobectomie : quel drain pour l'air, quel drain pour le liquide ?", s: "ra_scaillet", txt: "Le support donne deux versions opposées (« drain du bas pour les liquides, du haut pour les gaz » puis l'inverse). L'air monte et le liquide descend : drain apical pour l'air, basal pour le liquide (complément hors cours)." },
    { g: RV, t: "Fractures de côtes droites et fracture de la rate", s: "ra_cr150525", txt: "Le cas de la trottinette (CR 15/05/2025) place les fractures de côtes à droite avec une fracture de la rate, organe situé à gauche (complément hors cours). Le raisonnement (ne pas faire travailler fort le diaphragme tant que l'organe plein n'est pas stabilisé) reste valable pour le foie." },
    { g: RE, t: "Test de remplissage formulé à l'envers", s: "ra_recap", txt: "Le RECAP écrit « si le patient est rempli, la TA augmente ». C'est l'inverse : une hausse de TA (de plus de 10 % au lever passif des jambes) signifie que le patient a encore besoin de volume (complément hors cours)." },
    { g: RC, t: "Critères de Berlin : seuils divergents", s: "ra_vm1911", txt: "Les supports donnent des seuils différents pour le S/F, la borne du SDRA léger et la PEEP. Garde la version du CR 19/11/2026. Texte de Berlin 2012 (complément hors cours) : début dans la semaine, opacités bilatérales, œdème non entièrement expliqué par le cœur, P/F ≤ 300 avec PEP ou CPAP ≥ 5 cmH2O." },
    { g: RE, t: "FICHE RESPI : « SaO2/SpO2 »", s: "ra_fiche", txt: "La fiche écrit « SaO2/SpO2 » pour le rapport d'oxygénation non invasif : il s'agit du rapport SpO2/FiO2 (S/F)." },
    { g: RE, t: "Gazo N°3 du CR 28/11/2024 incohérente", s: "ra_cr281124", txt: "pH 7,42 avec PaCO2 92 et HCO3- 35 : Henderson-Hasselbalch donne un pH proche de 7,20 ; pour un pH de 7,42 il faudrait des bicarbonates vers 57. Le CR parle aussi de « SDRA » pour ces hypoxémies : une gazo seule ne permet pas de dire SDRA." },
    { g: RE, t: "« FR élevée + FiO2 élevée = SDRA sévère (PIF > 300) »", s: "ra_cr240425", txt: "Le CR 24/04/2025 (et le RECAP) l'écrivent. Faux : le SDRA sévère correspond à un P/F inférieur ou égal à 100, et on ne classe pas un SDRA sur la FR et la FiO2 sans PaO2." },
    { g: RE, t: "VM de 5,51 L/min avec Vt 420 et FR 28", s: "ra_cr240425", txt: "420 mL × 28 = 11,8 L/min, pas 5,51 L/min." },
    { g: RE, t: "« DV max 16 h/24 »", s: "ra_lise2103", txt: "Une note écrit « max 16 h ». C'est l'inverse : le décubitus ventral se fait au moins 16 h par jour (BK3)." },
    { g: RV, t: "« ARDS » pour un OAP sur poussée hypertensive", s: "ra_cr2210", txt: "Le CR 22/10/2026 parle d'OAP / ARDS pour Mme D. Par définition, le SDRA est un œdème lésionnel non expliqué uniquement par le cœur ; un OAP hypertensif est cardiogénique. Retiens « détresse respiratoire sur OAP hémodynamique »." },
    { g: RE, t: "« Vasopresseurs pour calmer l'HTA »", s: "ra_cr2210", txt: "Un vasopresseur (noradrénaline) augmente la TA. Pour calmer une HTA, on donne des vasodilatateurs ou antihypertenseurs (décision médicale)." },
    { g: RE, t: "« Pas de diurétiques car tension normale » à 160/110", s: "ra_recap", txt: "160/110 n'est pas une tension normale, et l'OAP hypertensif est une indication classique des diurétiques (complément hors cours, décision médicale)." },
    { g: RE, t: "PATHO : « TAS > 90 » comme signe de gravité", s: "ra_patho", txt: "Le critère de gravité d'une pneumonie est une TAS basse, inférieure à 90 mmHg (complément hors cours)." },
    { g: RE, t: "Peak flow « < 180 ml/min »", s: "ra_covidlong", txt: "Le débit de pointe s'exprime en L/min, pas en mL/min." },
    { g: RC, t: "Cas de pneumonie de la femme de 43 ans : chiffres différents", s: "ra_cr130225", txt: "Le support de rapport donne 1m50, fumeuse depuis 16 ans, asthme depuis 15 ans ; garde les chiffres du CR 13/02/2025." },
    { g: RE, t: "Rapport : « PCO2 72 » à côté d'une PaCO2 à 50", s: "ra_zammuto", txt: "La valeur de 72 est probablement la PaO2." },
    { g: RE, t: "Rapport EP : ECMO « artério-veineux », obésité, fièvre", s: "ra_rapep", txt: "L'ECMO d'une EP massive est veino-artérielle ; un BMI de 25 à 26 est un surpoids, pas une obésité ; le patient est dit apyrétique puis à 37,8 °C." },
    { g: RE, t: "Atélectasie « espace mort »", s: "ra_cr2409", txt: "Le CR 24/09/2026 écrit « atélectasie : blanc (espace mort) ». Une zone atélectasiée est perfusée mais non ventilée : c'est un effet shunt (le CR 12/11/2026 associe d'ailleurs l'effet shunt aux bases)." },
    { g: RE, t: "« Ppl +5 mmHg » en cas d'hypotonie abdominale", s: "ra_lise3011", txt: "La pression pleurale est normalement négative ; elle peut devenir positive aux bases chez l'obèse ou en hypotonie abdominale, mais la valeur de +5 mmHg n'est appuyée par aucun autre support." },
    { g: RC, t: "Post-hystérectomie : âge, débit d'O2, PAM", s: "ra_cr170425", txt: "Le CR 17/04/2025 dit 68 ans alors que la patiente est née en 1959 ; masque 5 L/min contre 2 L au CR 27/03/2025 ; « PAM 73 basse (normes 90-100) » alors que la PAM minimale citée ailleurs (neuro-réa) est 60 mmHg." },
    { g: RC, t: "Arrêt du tabac il y a 10 ou 30 ans", s: "ra_recap", txt: "Le RECAP donne un arrêt du tabac il y a 30 ans ; le CR 21/11/2024 dit 10 ans. Garde le CR." },
    { g: RE, t: "Bradycardie post-op : PAM et Glasgow", s: "ra_lise1502", txt: "La PAM calculée avec 129/68 vaut (129 + 2 × 68) / 3 ≈ 88 mmHg, pas 93 ; « GCS 10/15 s'il était endormi » est confus." },
    { g: RE, t: "Pancréatite : VM 4,7 L/min avec Vt 570 et FR 12", s: "ra_cr200225", txt: "570 mL × 12 = 6,8 L/min ; la FC vaut 57 dans un support et 77 dans l'autre." },
    { g: RE, t: "Glasgow « 3 » chez une patiente qui grogne et retire", s: "ra_cr150525", txt: "Le CR 15/05/2025 (et les notes respi-géria) cotent « CGS = 3 score minimal » une patiente qui grogne (V2) et retire à la douleur (M4) : au moins 7/15. 3/15 = aucune réponse." },
    { g: RE, t: "Dilution de l'O2 : 6 L d'O2 + 114 L d'air ≈ 40 % ?", s: "ra_cr121224", txt: "Le calcul exact (6 L d'O2 pur + 114 L d'air à 21 %) donne (6 + 23,9) / 120 ≈ 25 %. Le chiffre de 40 % correspond au maximum des lunettes donné dans la table." },
    { g: RV, t: "Choc septique 188 kg : DL gauche « pour garder le meilleur poumon »", s: "ra_cr121224", txt: "Le poumon gauche est le plus atteint et on le met en DL gauche (SpO2 de 70 à 75 %). Chez un patient ventilé, le poumon du dessus (ici le meilleur) reçoit plus de volume, mais la perfusion va vers le bas (le plus atteint). Le raisonnement n'est pas explicité dans le CR : à faire préciser." },
    { g: RC, t: "Lever une atélectasie : PIP ou PEEP ?", s: "ra_repsi", txt: "La prise de notes de neuro-réa dit d'augmenter la PIP ; les autres supports recrutent par la PEEP (et la CPAP en ventilation spontanée)." },
    { g: RE, t: "Gazo du 58 ans trachéotomisé incohérente", s: "ra_repsi", txt: "pH 7,35 avec PaCO2 63 et HCO3- 47 : Henderson-Hasselbalch donne ≈ 7,50. Il manque probablement une donnée ou un chiffre est faux." },
    { g: RE, t: "pH 6,27 avec PaCO2 20 et HCO3- 10", s: "ra_cr170425", txt: "Ces valeurs donnent un pH d'environ 7,32 : le 6,27 est probablement une faute de frappe (7,27). L'interprétation (acidose métabolique compensée) reste juste." },
    { g: RE, t: "BPCO en réa : gazo, « PEEP 5 / EPAP 25 »", s: "ra_cr170425", txt: "Le 1er cas du 17/04/2025 donne pH 7,26, PaCO2 72, HCO3- 38 et BE -4 : avec un HCO3- de 38, le BE devrait être positif, et le pH calculé est ≈ 7,35. Le réglage « PEEP 5, EPAP 25 » confond EPAP (= PEEP) et IPAP. Il écrit aussi « 600 mL/min » pour un Vt de 600 mL (VM = 600 × 18 ≈ 10,8 L/min)." },
    { g: RV, t: "Euler-Liljestrand et carbonarcose : explications confuses", s: "ra_cr170425", txt: "Le CR 17/04/2025 écrit que « lorsqu'il y a trop d'oxygène, les alvéoles moins bien ventilées sont perfusées au détriment de celles qui sont bien ventilées ». L'idée est juste (levée de la vasoconstriction hypoxique), mais la formulation mélange les causes ; s'y ajoute l'effet Haldane. Revois-le avec le cours de crombin." },
    { g: RC, t: "PEEP en ventilation contrôlée", s: "ra_bk3", txt: "BK3 écrit « en ventilation contrôlée, pas de PEEP extrinsèque » et « PEP 10 max » ; les CR règlent une PEEP de 5 à 15 en volume contrôlé (cas AVC, choc septique 188 kg à 10 puis 15, polytrauma à 13 puis 9)." },
    { g: RC, t: "RCP : rythmes et rapports différents", s: "ra_scaillet", txt: "Le cours de base mélange « musique : 100 pulsations/min », « 15 compressions puis 1 insufflation », « les 6 à 8 premières minutes sans ventilation », « dépression de 4 à 5 cm », puis « 30 compressions pour 2 insufflations » et 100 à 120/min, 5 à 6 cm. Retiens 30:2, 100 à 120/min, 5 à 6 cm." },
    { g: RE, t: "« Fibrillation auriculaire » et massage cardiaque", s: "ra_cr030425", txt: "Le CR 03/04/2025 écrit que le patient « passe en fibrillation auriculaire » et qu'on commence le massage. Une FA n'est pas un arrêt cardiaque : il s'agit sans doute d'une fibrillation ventriculaire (complément hors cours)." },
    { g: RC, t: "Proclive en réa : 35° max ou 30 à 45° ?", s: "ra_cr191224", txt: "Le CR 19/12/2024 donne un proclive de 35° maximum (neuro-réa : VAP et HTIC) ; BK3 recommande 30 à 45° pour prévenir les VAP. Les deux se rejoignent autour de 30-35° chez le patient neurologique." },
    { g: RC, t: "Index cardio-thoracique : 0,5 ou 0,55 ?", s: "ra_lise2504", txt: "Une note place la cardiomégalie au-delà de 0,5, une autre au-delà de 0,55." }
  );

  /* ===================== ENREGISTREMENT ===================== */
  const fiches = [pnx, oap, pneumo, ep, postop, rea];
  for (const p of fiches) M.PATHOS[p.id] = p;
  const respi = M.CELLS.find(c => c.id === "respi");
  if (respi) {
    for (const p of fiches) if (!respi.pathos.includes(p.id)) respi.pathos.push(p.id);
    if (Array.isArray(respi.bientot)) respi.bientot = respi.bientot.filter(x => !/pneumothorax|OAP|ARDS|SDRA|pneumonie|COVID|embolie|post-chirurgie|post-op|réanimation|polytrauma/i.test(x));
  }
})();
