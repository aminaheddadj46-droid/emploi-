var DAYS=['Dimanche','Lundi','Mardi','Mercredi','Jeudi'];
var TS=[
  {id:'s1',lb:'8h00 – 9h30'},
  {id:'s2',lb:'9h30 – 11h00'},
  {id:'s3',lb:'11h00 – 12h30'},
  {id:'pause',lb:'12h30 – 14h00',p:true},
  {id:'s4',lb:'14h00 – 15h30'},
  {id:'s5',lb:'15h30 – 17h00'}
];
var ACT=['s1','s2','s3','s4','s5'];
var ST={sem:0};

var DB = {
  // ──────────── SEMESTRE 1 ────────────
  /* L1  */
  'L1-S1': {
    lb: 'Licence 1', mats: [
      { n: 'Analyse 1', a: 'AN1', C: 1, TD: 1, TP: 0 },
      { n: 'Algèbre 1', a: 'ALG1', C: 1, TD: 1, TP: 0 },
      { n: 'Algorithmique & Structure de Données 1', a: 'ASD1', C: 1, TD: 1, TP: 1 },
      { n: 'Structure Machine 1', a: 'SM1', C: 1, TD: 1, TP: 0 },
      { n: 'Electricité Générale', a: 'EG', C: 1, TD: 1, TP: 0 },
      { n: 'Logiciel Libre', a: 'LL', C: 1, TD: 0, TP: 0 },
      { n: 'Anglais', a: 'ANG', C: 1, TD: 0, TP: 0 }
    ]
  },

  /* L2  */
  'L2-S1': {
    lb: 'Licence 2', mats: [
      { n: 'Algorithmique & Structure de Données 3', a: 'ASD3', C: 1, TD: 1, TP: 1 },
      { n: 'Architecture Ordinateur', a: 'AO', C: 1, TD: 1, TP: 1 },
      { n: 'Méthodes Numériques', a: 'MN', C: 1, TD: 1, TP: 1 },
      { n: 'Système Information', a: 'SI', C: 1, TD: 1, TP: 1 },
      { n: 'Théorie des Graphes', a: 'THG', C: 1, TD: 1, TP: 0 },
      { n: 'Logique Mathématique', a: 'LM', C: 1, TD: 1, TP: 0 },
      { n: 'Anglais', a: 'ANG', C: 1, TD: 0, TP: 0 }
    ]
  },

  /* L3 */
  'L3-S1': {
    lb: 'Licence 3', mats: [
      { n: 'Interaction Homme Machine', a: 'IHM', C: 1, TD: 1, TP: 1 },
      { n: 'Compilation', a: 'COMP', C: 1, TD: 1, TP: 1 },
      { n: 'Programmation Linéaire', a: 'PL', C: 1, TD: 1, TP: 0 },
      { n: 'Génie Logiciel', a: 'GL', C: 1, TD: 1, TP: 1 },
      { n: 'Système Exploitation 2', a: 'SE2', C: 1, TD: 1, TP: 1 },
      { n: 'Probabilité Statistique', a: 'PS', C: 1, TD: 1, TP: 0 },
      { n: 'Economie Numérique', a: 'EN', C: 1, TD: 0, TP: 0 }
    ]
  },

  /* Ing1  */
  'I1-S1': {
    lb: 'Ingénieur 1', mats: [
      { n: 'Algèbre 1', a: 'ALG1', C: 1, TD: 1, TP: 0 },
      { n: 'Analyse 1', a: 'AN1', C: 1, TD: 1, TP: 0 },
      { n: 'Algorithmique & Structure de Données 1', a: 'ASD1', C: 1, TD: 1, TP: 1 },
      { n: 'Structure Machine', a: 'SM', C: 1, TD: 1, TP: 0 },
      { n: 'Introduction Système Exploitation', a: 'ISE', C: 1, TD: 0, TP: 1 },
      { n: 'TEEB', a: 'TEEB', C: 1, TD: 0, TP: 1 },
      { n: 'Electronique Fondamentale', a: 'EF', C: 1, TD: 0, TP: 0 }
    ]
  },

  /* Ing2*/
  'I2-S1': {
    lb: 'Ingénieur 2', mats: [
      { n: 'Algorithmique & Structure de Données 3', a: 'ASD3', C: 1, TD: 1, TP: 1 },
      { n: 'Probabilité Statistique 2', a: 'PS2', C: 1, TD: 1, TP: 0 },
      { n: 'Algèbre 3', a: 'ALG3', C: 1, TD: 1, TP: 0 },
      { n: 'ISI', a: 'ISI', C: 1, TD: 1, TP: 0 },
      { n: 'Analyse 3', a: 'AN3', C: 1, TD: 1, TP: 0 },
      { n: 'POO 1', a: 'POO1', C: 1, TD: 0, TP: 1 },
      { n: 'Entrepreneuriat', a: 'ENT', C: 1, TD: 0, TP: 0 }
    ]
  },

  /* Ing3  */
  'I3-S1': {
    lb: 'Ingénieur 3', mats: [
      { n: 'Programmation Linéaire Dynamique', a: 'PLD', C: 1, TD: 1, TP: 1 },
      { n: 'Compilation', a: 'COMP', C: 1, TD: 1, TP: 1 },
      { n: 'Analyse Numérique 1', a: 'AN1', C: 1, TD: 1, TP: 1 },
      { n: 'Architecture & Administration BDD', a: 'AABDD', C: 1, TD: 0, TP: 1 },
      { n: 'Génie Logiciel', a: 'GL', C: 1, TD: 1, TP: 1 },
      { n: 'Développement Mobile', a: 'DM', C: 1, TD: 0, TP: 1 },
      { n: 'Fondements de l IA', a: 'FIA', C: 1, TD: 0, TP: 1 }
    ]
  },

  /* Ing4  */
  'I4-S1': {
    lb: 'Ingénieur 4 (IA)', mats: [
      { n: 'Machine Learning', a: 'ML', C: 1, TD: 0, TP: 1 },
      { n: 'Représentation des Connaissances', a: 'RC', C: 1, TD: 1, TP: 1 },
      { n: 'Recherche Opérationnelle', a: 'RO', C: 1, TD: 1, TP: 1 },
      { n: 'Calcul Haute Performance', a: 'CHP', C: 1, TD: 1, TP: 1 },
      { n: 'Modélisation et Simulation', a: 'MS', C: 1, TD: 1, TP: 1 },
      { n: 'Technique Rédaction', a: 'TR', C: 0, TD: 0, TP: 1 },
      { n: 'Business Intelligence', a: 'BI', C: 0, TD: 0, TP: 1 }
    ]
  },

  /* MICR-S1 */
  'MICR-S1': {
    lb: 'Master 1 MICR', mats: [
      { n: 'Réseaux Informatique', a: 'RI', C: 1, TD: 1, TP: 0 },
      { n: 'Techniques d Optimisation', a: 'TO', C: 1, TD: 1, TP: 1 },
      { n: 'Programmation par Contrainte', a: 'PPC', C: 1, TD: 1, TP: 1 },
      { n: 'Génie Logiciel Avancé', a: 'GLA', C: 1, TD: 1, TP: 0 },
      { n: 'BDD Avancée', a: 'BDDA', C: 1, TD: 1, TP: 1 },
      { n: 'Complexité & Fondements IA', a: 'CF', C: 1, TD: 1, TP: 0 },
      { n: 'Data Mining', a: 'DM', C: 1, TD: 0, TP: 1 },
      { n: 'Corruption & Déontologie', a: 'CD', C: 1, TD: 0, TP: 0 },
      { n: 'Anglais', a: 'ANG', C: 1, TD: 0, TP: 0 }
    ]
  },

  /* RISR-S1  */
  'RISR-S1': {
    lb: 'Master 1 RISR', mats: [
      { n: 'Système Distribué', a: 'SD', C: 1, TD: 1, TP: 1 },
      { n: 'BDD Avancée', a: 'BDDA', C: 1, TD: 1, TP: 1 },
      { n: 'Réseaux Informatique', a: 'RI', C: 1, TD: 1, TP: 1 },
      { n: 'Analyse Conception Vérif. Algos', a: 'ACVA', C: 1, TD: 1, TP: 1 },
      { n: 'Méthodes & Techniques Optim.', a: 'MTO', C: 1, TD: 1, TP: 0 },
      { n: 'Data Mining', a: 'DM', C: 1, TD: 1, TP: 1 },
      { n: 'Corruption & Déontologie', a: 'CD', C: 1, TD: 0, TP: 0 }
    ]
  },

  /* IAAP-S1  */
  'IAAP-S1': {
    lb: 'Master 1 IA-AP', mats: [
      { n: 'Techniques de Base en Imagerie', a: 'TBI', C: 1, TD: 0, TP: 1 },
      { n: 'Bases de l IA', a: 'BIA', C: 1, TD: 1, TP: 1 },
      { n: 'Calcul Intensif', a: 'CI', C: 1, TD: 0, TP: 1 },
      { n: 'Stat. Exploratoire & Aide Décision', a: 'SEAD', C: 1, TD: 1, TP: 0 },
      { n: 'Optimisation', a: 'OPT', C: 1, TD: 0, TP: 1 },
      { n: 'Probabilités', a: 'PROB', C: 1, TD: 1, TP: 0 },
      { n: 'Traitement Signal & Comm. Num.', a: 'TSC', C: 1, TD: 1, TP: 0 },
      { n: 'Géométrie Discrète & Algorithmique', a: 'GDA', C: 1, TD: 0, TP: 0 },
      { n: 'Anglais Scientifique', a: 'ANG', C: 1, TD: 0, TP: 0 }
    ]
  },

  /* MICR2-S1  */
  'MICR2-S1': {
    lb: 'Master 2 MICR', mats: [
      { n: 'Traitement Automatique Langue', a: 'TAL', C: 1, TD: 1, TP: 1 },
      { n: 'Science Congnitive', a: 'SC', C: 1, TD: 1, TP: 0 },
      { n: 'Ressource Lexicale', a: 'RL', C: 1, TD: 1, TP: 0 },
      { n: 'Apprentissage Numérique', a: 'AN', C: 1, TD: 1, TP: 1 },
      { n: 'Ingénierie Connaissances Textuelles', a: 'ICT', C: 1, TD: 1, TP: 1 },
      { n: 'Méthodologie Recherche', a: 'MR', C: 1, TD: 0, TP: 0 },
      { n: 'Web Sémantique & IA', a: 'WS&IA', C: 1, TD: 1, TP: 1 },
      { n: 'Interaction Homme Machine', a: 'IHM', C: 1, TD: 1, TP: 0 },
    ]
  },

  /* RISR2-S1  */
  'RISR2-S1': {
    lb: 'Master 2 RISR', mats: [
      { n: 'Devel Appli Mobiles Sécurisés et Crypto', a: 'DAMSC', C: 1, TD: 1, TP: 1 },
      { n: 'Entrepot Données', a: 'ED', C: 1, TD: 1, TP: 0 },
      { n: 'Adminiatration Sécurité Syst Informa Répartis', a: 'ASSIR', C: 1, TD: 1, TP: 1 },
      { n: 'Modélisation Simulation Réseaux', a: 'MSR', C: 1, TD: 1, TP: 1 },
      { n: 'Spécification Formelle', a: 'SF', C: 1, TD: 1, TP: 0 },
      { n: 'Méthodologie Recherche', a: 'MR', C: 1, TD: 0, TP: 0 },
      { n: 'Algorithmes Distribués', a: 'ALGO-D', C: 1, TD: 1, TP: 1 }
    ]
  },

 /* IA2  */
  'IAAP2-S1': {
    lb: 'Master 2 IA-AP', mats: [
      { n: 'Défi Intégration IA dans les Sys Embarqués ', a: 'DI-IA', C: 1, TD: 0, TP: 0 },
      { n: 'Machine Learning Avancée', a: 'MLA', C: 1, TD: 0, TP: 1 },
      { n: 'Système Biométrique Intelligents', a: 'SBI', C: 1, TD: 1, TP: 0 },
      { n: 'Génie Logiciel et IA', a: 'GL&IA', C: 1, TD: 0, TP: 1 },
      { n: 'Imagerie Médicale et Satellitaire', a: 'IMS', C: 1, TD: 1, TP: 1 },
      { n: 'Intelligent Artificiel et Décision', a: 'IAD', C: 1, TD: 1, TP: 0 },
      { n: 'Gestion et Analyse Méga Données', a: 'GAMD', C: 1, TD: 0, TP: 1 },
      { n: 'Informatique Graphique ', a: 'IG', C: 1, TD: 0, TP: 1 },
    ]
  },

  // ──────────── SEMESTRE 2 ────────────
  /* L1-S2  */
  'L1-S2': {
    lb: 'Licence 1', mats: [
      { n: 'Analyse 2', a: 'AN2', C: 1, TD: 1, TP: 0 },
      { n: 'Algèbre 2', a: 'ALG2', C: 1, TD: 1, TP: 0 },
      { n: 'Algorithmique & Struct. Données 2', a: 'ASD2', C: 1, TD: 1, TP: 1 },
      { n: 'Structure Machine 2', a: 'SM2', C: 1, TD: 1, TP: 0 },
      { n: 'Electronique Fondamentale', a: 'EF', C: 1, TD: 1, TP: 0 },
      { n: 'Introduction à l IA', a: 'IA', C: 1, TD: 0, TP: 1 },
      { n: 'Logique Mathématique', a: 'LM', C: 1, TD: 0, TP: 0 }
    ]
  },

  /* L2-S2 */
  'L2-S2': {
    lb: 'Licence 2', mats: [
      { n: 'Réseaux', a: 'RES', C: 1, TD: 1, TP: 1 },
      { n: 'Bases de Données', a: 'BDD', C: 1, TD: 1, TP: 1 },
      { n: 'Système Exploitation 1', a: 'SE1', C: 1, TD: 1, TP: 1 },
      { n: 'Théorie des Langages', a: 'THL', C: 1, TD: 1, TP: 1 },
      { n: 'Programmation Orientée Objet', a: 'POO', C: 1, TD: 0, TP: 1 },
      { n: 'Développement Applications Web', a: 'DAW', C: 1, TD: 0, TP: 1 },
      { n: 'Anglais', a: 'ANG', C: 1, TD: 0, TP: 0 }
    ]
  },

  /* L3-S2 */
  'L3-S2': {
    lb: 'Licence 3', mats: [
      { n: 'Intelligence Artificielle', a: 'IA', C: 1, TD: 0, TP: 1 },
      { n: 'Données Semi-Structurées', a: 'DSS', C: 1, TD: 0, TP: 1 },
      { n: 'Sécurité Informatique', a: 'SEC', C: 1, TD: 1, TP: 0 },
      { n: 'Applications Mobiles', a: 'AM', C: 1, TD: 0, TP: 1 },
      { n: 'Créer & Développer Startup', a: 'STRT', C: 1, TD: 0, TP: 0 },
      { n: 'Rédaction Scientifique', a: 'RS', C: 1, TD: 0, TP: 0 }
    ]
  },

  /* I1-S2 */
  'I1-S2': {
    lb: 'Ingénieur 1', mats: [
      { n: 'Algèbre 2', a: 'ALG2', C: 1, TD: 1, TP: 0 },
      { n: 'Analyse 2', a: 'AN2', C: 1, TD: 1, TP: 0 },
      { n: 'Algorithmique & Struct. Données 2', a: 'ASD2', C: 1, TD: 1, TP: 1 },
      { n: 'Architecture Ordinateur', a: 'AO', C: 1, TD: 1, TP: 1 },
      { n: 'Probabilités Statistique 1', a: 'PS1', C: 1, TD: 1, TP: 0 },
      { n: 'Logique Mathématique', a: 'LM', C: 1, TD: 0, TP: 0 },
      { n: 'Anglais', a: 'ANG', C: 1, TD: 0, TP: 0 }
    ]
  },

  /* I2-S2  */
  'I2-S2': {
    lb: 'Ingénieur 2', mats: [
      { n: 'Introduction Système Exploitation 2', a: 'ISE2', C: 1, TD: 1, TP: 1 },
      { n: 'Introduction Réseaux Informatiques', a: 'IRI', C: 1, TD: 1, TP: 1 },
      { n: 'Programmation Orientée Objet 2', a: 'POO2', C: 1, TD: 0, TP: 1 },
      { n: 'Introduction BDD', a: 'IBDD', C: 1, TD: 1, TP: 1 },
      { n: 'Théorie des Langages', a: 'THL', C: 1, TD: 1, TP: 0 },
      { n: 'Théorie des Graphes', a: 'THG', C: 1, TD: 1, TP: 0 },
      { n: 'Anglais', a: 'ANG', C: 1, TD: 0, TP: 0 },
      { n: 'Déontologie Informatique', a: 'DEON', C: 1, TD: 0, TP: 0 },
      { n: 'Technique Expression Orale', a: 'TEO', C: 1, TD: 0, TP: 0 }
    ]
  },

  /*I3-S2*/
  'I3-S2': {
    lb: 'Ingénieur 3', mats: [
      { n: 'Analyse Numérique 2', a: 'AN2', C: 1, TD: 1, TP: 1 },
      { n: 'Réseaux Avancés', a: 'RA', C: 1, TD: 1, TP: 1 },
      { n: 'SESC', a: 'SESC', C: 1, TD: 1, TP: 1 },
      { n: 'Gestion de Projet', a: 'GP', C: 1, TD: 1, TP: 1 },
      { n: 'Programmation Web', a: 'PW', C: 1, TD: 0, TP: 1 },
      { n: 'Ethique & IA', a: 'EIA', C: 1, TD: 0, TP: 0 },
      { n: 'SE Synchronisation & Comm.', a: 'SES', C: 1, TD: 0, TP: 0 },
      { n: 'Introduction Sécurité Inf.', a: 'ISI', C: 1, TD: 1, TP: 1 }
    ]
  },

  /* I4-S2  */
  'I4-S2': {
    lb: 'Ingénieur 4 (IA)', mats: [
      { n: 'Traitement Auto. Langage Naturel', a: 'TALN', C: 1, TD: 0, TP: 1 },
      { n: 'Analyse & Traitement Image', a: 'ATI', C: 1, TD: 1, TP: 1 },
      { n: 'Deep Learning', a: 'DL', C: 1, TD: 0, TP: 1 },
      { n: 'Traitement Données Massives', a: 'TDM', C: 1, TD: 0, TP: 1 },
      { n: 'Sécurité des Données', a: 'SD', C: 1, TD: 1, TP: 1 },
      { n: 'Tech. Calc. Distribué', a: 'TCD', C: 1, TD: 0, TP: 0 },
      { n: 'PPD', a: 'PPD', C: 0, TD: 0, TP: 1 }
    ]
  },

  /* MICR-S2  */
  'MICR-S2': {
    lb: 'Master 1 MICR', mats: [
      { n: 'Résolution Problèmes en IA', a: 'RPIA', C: 1, TD: 1, TP: 0 },
      { n: 'Recherche Extraction Information', a: 'REI', C: 1, TD: 1, TP: 1 },
      { n: 'Technique Expression Communication', a: 'TEC', C: 1, TD: 0, TP: 0 },
      { n: 'Visualisation Données', a: 'VD', C: 1, TD: 1, TP: 1 },
      { n: 'Ingénierie Connaissances', a: 'IC', C: 1, TD: 1, TP: 0 },
      { n: 'Méthode Multi Critères', a: 'MMC', C: 1, TD: 1, TP: 0 },
      { n: 'Fouille Données Textuelles', a: 'FDT', C: 1, TD: 1, TP: 1 },
      { n: 'Anglais 2', a: 'ANG2', C: 1, TD: 0, TP: 0 },
      { n: 'Lambda Calcul', a: 'LC', C: 1, TD: 1, TP: 0 }
    ]
  },

  /* RISR-S2 */
  'RISR-S2': {
    lb: 'Master 1 RISR', mats: [
      { n: 'Déploiement Services Interopérabilité', a: 'DSI', C: 1, TD: 0, TP: 1 },
      { n: 'Administration Sécurité Réseaux', a: 'ASR', C: 1, TD: 1, TP: 1 },
      { n: 'Programmation Réseaux', a: 'PR', C: 1, TD: 1, TP: 1 },
      { n: 'Programmation & Sécurité Web', a: 'PSW', C: 1, TD: 0, TP: 1 },
      { n: 'DSI', a: 'DSI2', C: 0, TD: 0, TP: 1 },
      { n: 'RMRSF', a: 'RMRSF', C: 1, TD: 1, TP: 1 },
      { n: 'Ingénierie Systèmes Répartis', a: 'ISR', C: 1, TD: 1, TP: 1 },
      { n: 'Anglais', a: 'ANG', C: 1, TD: 0, TP: 0 },
    ]
  },

  /* IAAP-S2 */
  'IAAP-S2': {
    lb: 'Master 1 IA-AP', mats: [
      { n: 'Traitement Auto. Langage Naturel', a: 'TALN', C: 1, TD: 1, TP: 1 },
      { n: 'Extraction Info. Doc. Textes Audio Vidéo', a: 'EIDTAV', C: 1, TD: 0, TP: 1 },
      { n: 'Computer Vision', a: 'CV', C: 1, TD: 0, TP: 1 },
      { n: 'Graph Data Management & Mining', a: 'GDMM', C: 1, TD: 1, TP: 1 },
      { n: 'Traitement Auto. Parole', a: 'TAP', C: 1, TD: 0, TP: 1 },
      { n: 'Reconnaissance des Formes', a: 'RF', C: 1, TD: 0, TP: 1 },
      { n: 'Machine Learning', a: 'ML', C: 1, TD: 0, TP: 1 },
      { n: 'Entrepreneuriat & Startups', a: 'ENT', C: 1, TD: 0, TP: 0 }
    ]
  }
};

var K1=['L1-S1','L2-S1','L3-S1','I1-S1','I2-S1','I3-S1','I4-S1','MICR-S1','RISR-S1','IAAP-S1','MICR2-S1','RISR2-S1','IAAP2-S1'];
var K2=['L1-S2','L2-S2','L3-S2','I1-S2','I2-S2','I3-S2','I4-S2','MICR-S2','RISR-S2','IAAP-S2'];

// ══ UTILS ══
function goTo(id){
  document.querySelectorAll('.page').forEach(function(p){p.classList.remove('active');});
  document.getElementById(id).classList.add('active');
  window.scrollTo(0,0);
}
function gv(id){var el=document.getElementById(id);return el?el.value.trim():'';}
function gi(id){return Math.max(1,parseInt(gv(id))||1);}
function getRooms(type){
  return gv('nm-'+type).split(',').map(function(s){return s.trim();}).filter(Boolean);
}
function dOpts(){
  var h='<option value="">-- Jour --</option>';
  DAYS.forEach(function(d){h+='<option value="'+d+'">'+d+'</option>';});
  return h;
}

// ══ PAGE 1 ══
function pickSem(n){
  ST.sem=n;
  document.getElementById('sc-s1').classList.toggle('sel',n===1);
  document.getElementById('sc-s2').classList.toggle('sel',n===2);
  document.getElementById('sem-next').style.display='block';
  buildGrpTable(n);
}
function buildGrpTable(sem){
  var keys=sem===1?K1:K2;
  var tb=document.getElementById('grp-tbody');
  tb.innerHTML='';
  keys.forEach(function(k){
    var lvl=DB[k];if(!lvl)return;
    var tr=document.createElement('tr');
    tr.innerHTML='<td>'+lvl.lb+'</td>'
      +'<td><input class="gnb" type="number" min="1" max="20" value="5" id="grp-'+k+'"></td>';
    tb.appendChild(tr);
  });
}

// ══ PAGE 2 ══
function autoNames(type){
  var nb=gi('nb-'+type);
  var pre=type==='c'?'B':(type==='td'?'S':'Stp');
  var arr=[];for(var i=1;i<=nb;i++)arr.push(pre+i);
  document.getElementById('nm-'+type).value=arr.join(', ');
}

// ══ PAGE 3 ══
function goToForm(){
  var sem=ST.sem;
  var keys=sem===1?K1:K2;
  document.getElementById('form-title').textContent='Étape 3 – Saisie (Semestre '+sem+')';
  var con=document.getElementById('all-levels');
  con.innerHTML='';

  keys.forEach(function(key){
    var lvl=DB[key];if(!lvl)return;
    var ng=gi('grp-'+key);
    var sec=document.createElement('div');sec.className='lsec';
    var hdr=document.createElement('div');hdr.className='lhdr';
    hdr.innerHTML='<span class="lhdr-t">'+lvl.lb+'</span>'
      +'<span style="font-size:.73rem;opacity:.85">'+ng+' groupes '
      +'<span id="lch-'+key+'" style="cursor:pointer;margin-left:6px" onclick="togL(\''+key+'\')">▲</span></span>';
    var body=document.createElement('div');body.className='lbody';body.id='lb-'+key;

    lvl.mats.forEach(function(m,mi){
      var mc=document.createElement('div');mc.className='mcard';
      var types=[m.C?'Cours':'',m.TD?'TD':'',m.TP?'TP':''].filter(Boolean).join(' · ');
      var mb='';

      if(m.C){
        mb+='<div class="sb sb-c"><div class="sbt sbt-c">📘 Cours</div>'
          +'<div class="r2">'
          +'<div class="fld"><label class="lbl">Professeur</label>'
          +'<input class="inp inp-sm" id="f-'+key+'-'+mi+'-C-p" placeholder="Nom"></div>'
          +'<div class="fld"><label class="lbl">Jour</label>'
          +'<select class="inp inp-sm" id="f-'+key+'-'+mi+'-C-d">'+dOpts()+'</select></div>'
          +'</div></div>';
      }
      if(m.TD){
        var rows='';
        for(var g=1;g<=ng;g++){
          rows+='<tr><td><span class="gbdg gbtd">G'+g+'</span></td>'
            +'<td><input class="inp inp-sm" id="f-'+key+'-'+mi+'-TD-p-'+g+'" placeholder="Prof"></td>'
            +'<td><select class="inp inp-sm" id="f-'+key+'-'+mi+'-TD-d-'+g+'">'+dOpts()+'</select></td></tr>';
        }
        mb+='<div class="sb sb-td"><div class="sbt sbt-td">📗 TD</div>'
          +'<table class="stbl"><thead><tr><th>Gr</th><th>Professeur</th><th>Jour</th></tr></thead>'
          +'<tbody>'+rows+'</tbody></table></div>';
      }
      if(m.TP){
        var rows2='';
        for(var g2=1;g2<=ng;g2++){
          rows2+='<tr><td><span class="gbdg gbtp">G'+g2+'</span></td>'
            +'<td><input class="inp inp-sm" id="f-'+key+'-'+mi+'-TP-p-'+g2+'" placeholder="Prof"></td>'
            +'<td><select class="inp inp-sm" id="f-'+key+'-'+mi+'-TP-d-'+g2+'">'+dOpts()+'</select></td></tr>';
        }
        mb+='<div class="sb sb-tp"><div class="sbt sbt-tp">📙 TP</div>'
          +'<table class="stbl"><thead><tr><th>Gr</th><th>Professeur</th><th>Jour</th></tr></thead>'
          +'<tbody>'+rows2+'</tbody></table></div>';
      }

      mc.innerHTML='<div class="mhdr" onclick="togM(\''+key+'\','+mi+')">'
        +'<div style="display:flex;align-items:center;gap:8px">'
        +'<span class="mabr">'+m.a+'</span>'
        +'<div><div class="mname">'+m.n+'</div><div class="mtypes">'+types+'</div></div></div>'
        +'<span class="chev op" id="mc-'+key+'-'+mi+'">▲</span></div>'
        +'<div class="mbody" id="mb-'+key+'-'+mi+'">'+mb+'</div>';
      body.appendChild(mc);
    });
    sec.appendChild(hdr);sec.appendChild(body);con.appendChild(sec);
    setupEnter(sec);
  });
  goTo('pg-form');
}

function togL(k){
  var b=document.getElementById('lb-'+k);var c=document.getElementById('lch-'+k);
  if(!b||!c)return;var op=b.style.display!=='none';
  b.style.display=op?'none':'block';c.textContent=op?'▼':'▲';
}
function togM(k,mi){
  var b=document.getElementById('mb-'+k+'-'+mi);var c=document.getElementById('mc-'+k+'-'+mi);
  if(!b||!c)return;var op=b.style.display!=='none';
  b.style.display=op?'none':'block';c.textContent=op?'▼':'▲';c.classList.toggle('op',!op);
}
function setupEnter(con){
  var els=Array.from(con.querySelectorAll('input.inp-sm,select.inp-sm'));
  els.forEach(function(el,i){
    el.addEventListener('keydown',function(e){
      if(e.key==='Enter'){e.preventDefault();var nx=els[i+1];if(nx)nx.focus();}
    });
  });
}

// ══ GENERATE ══
function generate(){
  var sem=ST.sem;var keys=sem===1?K1:K2;
  var cRooms=getRooms('c');var tdRooms=getRooms('td');var tpRooms=getRooms('tp');

  // Tracker global des salles (partagé entre TOUS les niveaux)
  var roomBusy={};
  function isRoomFree(room,day,slot){
    return !roomBusy[room]||!roomBusy[room][day]||!roomBusy[room][day][slot];
  }
  function bookRoom(room,day,slot){
    if(!room)return;
    if(!roomBusy[room])roomBusy[room]={};
    if(!roomBusy[room][day])roomBusy[room][day]={};
    roomBusy[room][day][slot]=true;
  }
  function getFreeRoom(list,day,slot){
    for(var i=0;i<list.length;i++){if(isRoomFree(list[i],day,slot))return list[i];}
    return '';
  }

  var con=document.getElementById('all-edts');con.innerHTML='';
  document.getElementById('res-sem').textContent='Semestre '+sem;
  document.getElementById('res-meta').textContent=keys.length+' niveaux | 2025–2026';

  keys.forEach(function(key){
    var lvl=DB[key];if(!lvl)return;
    var ng=gi('grp-'+key);
    var entries=schedLevel(key,lvl,ng,cRooms,tdRooms,tpRooms,getFreeRoom,bookRoom);
    var blk=document.createElement('div');blk.className='eblk';blk.setAttribute('data-key',key);
    blk.innerHTML=renderEDT(key,lvl.lb,sem,ng,entries);
    con.appendChild(blk);
  });
  goTo('pg-result');
}

// ══ SCHEDULING ══
function schedLevel(key,lvl,ng,cRooms,tdRooms,tpRooms,getFreeRoom,bookRoom){
  var profBusy={},grpBusy={};

  function isProfFree(prof,day,slot){
    return !prof||!profBusy[prof]||!profBusy[prof][day]||!profBusy[prof][day][slot];
  }
  function bookProf(prof,day,slot){
    if(!prof)return;
    if(!profBusy[prof])profBusy[prof]={};
    if(!profBusy[prof][day])profBusy[prof][day]={};
    profBusy[prof][day][slot]=true;
  }
  function isGrpFree(g,day,slot){
    return !grpBusy[g]||!grpBusy[g][day]||!grpBusy[g][day][slot];
  }
  function bookGrp(g,day,slot){
    if(!grpBusy[g])grpBusy[g]={};
    if(!grpBusy[g][day])grpBusy[g][day]={};
    grpBusy[g][day][slot]=true;
  }
  function allGrpFree(day,slot){
    for(var g=1;g<=ng;g++)if(!isGrpFree(g,day,slot))return false;
    return true;
  }
  function bookAllGrp(day,slot){for(var g=1;g<=ng;g++)bookGrp(g,day,slot);}

  function findSlot(day,prof,grp,rooms,blocked){
    for(var i=0;i<ACT.length;i++){
      var s=ACT[i];
      if(blocked&&blocked.indexOf(s)>=0)continue;
      if(!isProfFree(prof,day,s))continue;
      if(grp===0){if(!allGrpFree(day,s))continue;}
      else{if(!isGrpFree(grp,day,s))continue;}
      if(rooms.length>0){
        var r=getFreeRoom(rooms,day,s);
        if(!r)continue;
        return {slot:s,room:r};
      }
      return {slot:s,room:''};
    }
    return null;
  }

  var entries=[];
  lvl.mats.forEach(function(m,mi){
    var cSlot=null,cDay=null;

    // COURS – bloque tous les groupes
    if(m.C){
      var prof=gv('f-'+key+'-'+mi+'-C-p');
      var day=gv('f-'+key+'-'+mi+'-C-d');
      if(day){
        var r=findSlot(day,prof,0,cRooms,null);
        if(r){
          bookProf(prof,day,r.slot);bookRoom(r.room,day,r.slot);bookAllGrp(day,r.slot);
          cSlot=r.slot;cDay=day;
          entries.push({type:'C',n:m.n,prof:prof,room:r.room,day:day,slot:r.slot,grp:''});
        }
      }
    }

    // TD – chaque groupe séparément, créneau Cours exclu
    if(m.TD){
      for(var g=1;g<=ng;g++){
        var p=gv('f-'+key+'-'+mi+'-TD-p-'+g);
        var d=gv('f-'+key+'-'+mi+'-TD-d-'+g);
        if(!d)continue;
        var bl=(cDay===d&&cSlot)?[cSlot]:[];
        var r2=findSlot(d,p,g,tdRooms,bl);
        if(r2){bookProf(p,d,r2.slot);bookRoom(r2.room,d,r2.slot);bookGrp(g,d,r2.slot);
          entries.push({type:'TD',n:m.n,prof:p,room:r2.room,day:d,slot:r2.slot,grp:'G'+g});}
      }
    }

    // TP – chaque groupe séparément, créneau Cours exclu
    if(m.TP){
      for(var g3=1;g3<=ng;g3++){
        var p3=gv('f-'+key+'-'+mi+'-TP-p-'+g3);
        var d3=gv('f-'+key+'-'+mi+'-TP-d-'+g3);
        if(!d3)continue;
        var bl3=(cDay===d3&&cSlot)?[cSlot]:[];
        var r3=findSlot(d3,p3,g3,tpRooms,bl3);
        if(r3){bookProf(p3,d3,r3.slot);bookRoom(r3.room,d3,r3.slot);bookGrp(g3,d3,r3.slot);
          entries.push({type:'TP',n:m.n,prof:p3,room:r3.room,day:d3,slot:r3.slot,grp:'G'+g3});}
      }
    }
  });
  return entries;
}

// ══ RENDER ══
function renderEDT(key,label,sem,ng,entries){
  var grid={};
  DAYS.forEach(function(d){grid[d]={};ACT.forEach(function(s){grid[d][s]=[];});});
  entries.forEach(function(e){if(grid[e.day]&&grid[e.day][e.slot])grid[e.day][e.slot].push(e);});

  function mergeCell(list){
    var out=[],map={};
    list.forEach(function(e){
      if(e.type==='C'){out.push({t:'C',n:e.n,prof:e.prof,room:e.room,grps:[]});return;}
      var k=e.type+'|'+e.n;
      if(!map[k]){map[k]={t:e.type,n:e.n,profs:[],rooms:[],grps:[]};out.push(map[k]);}
      if(e.prof&&map[k].profs.indexOf(e.prof)<0)map[k].profs.push(e.prof);
      if(e.room&&map[k].rooms.indexOf(e.room)<0)map[k].rooms.push(e.room);
      if(e.grp)map[k].grps.push(e.grp);
    });
    return out;
  }

  var h='<div class="ebhdr no-print">'
    +'<div><h3>'+label+'</h3><p>Semestre '+sem+' | 2025-2026 | '+ng+' groupes</p></div>'
    +'<button class="btn-po" onclick="pOne(\''+key+'\')">🖨️ Imprimer</button></div>';

  h+='<div class="emeta">'
    +'<img class="emlogo" src="logo.jpg" alt="" onerror="this.style.display=\'none\'">'
    +'<div class="emtxt">'
    +'<div class="eu">Université de Saïda Dr. Moulay Tahar – Faculté MIT – Dépt. Informatique</div>'
    +'<div class="et">EDT – '+label+'</div>'
    +'<div class="es">Semestre '+sem+' | Année 2025–2026 | '+ng+' Groupes</div>'
    +'</div></div>';

  h+='<div class="twrap"><table class="edt"><thead><tr><th>Horaire</th>';
  DAYS.forEach(function(d){h+='<th>'+d+'</th>';});
  h+='</tr></thead><tbody>';

  TS.forEach(function(ts){
    if(ts.p){
      h+='<tr class="brow"><td class="tc" style="font-style:italic;color:#9ca3af">'+ts.lb+'</td>'
        +'<td colspan="'+DAYS.length+'">— Pause déjeuner —</td></tr>';
      return;
    }
    h+='<tr><td class="tc">'+ts.lb+'</td>';
    DAYS.forEach(function(d){
      h+='<td><div class="ci">';
      var items=mergeCell(grid[d][ts.id]||[]);
      items.forEach(function(e){
        var gt=e.grps&&e.grps.length?'['+e.grps.join(',')+']':'';
        var pt=e.profs?e.profs.join('/'):(e.prof||'');
        var rt=e.rooms?e.rooms.join('/'):(e.room||'');
        h+='<div class="slot slot-'+e.t+'">'
          +'<div class="st">'+e.t+(gt?' '+gt:'')+'</div>'
          +'<div class="sn">'+e.n+'</div>'
          +(pt?'<div class="sp">👤 '+pt+'</div>':'')
          +(rt?'<div class="sr">🏫 '+rt+'</div>':'')
          +'</div>';
      });
      h+='</div></td>';
    });
    h+='</tr>';
  });
  h+='</tbody></table></div>';
  h+='<div class="leg no-print">'
    +'<div class="li"><div class="ld" style="background:#1e40af"></div>Cours</div>'
    +'<div class="li"><div class="ld" style="background:#166534"></div>TD</div>'
    +'<div class="li"><div class="ld" style="background:#92400e"></div>TP</div>'
    +'</div>';
  return h;
}

function pOne(key){
  var all=document.querySelectorAll('.eblk');
  all.forEach(function(b){b.style.display='none';});
  all.forEach(function(b){if(b.getAttribute('data-key')===key)b.style.display='block';});
  window.print();
  all.forEach(function(b){b.style.display='';});
}