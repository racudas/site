/* =========================================================
   FICHIER À MODIFIER — tout le contenu du site est ici.
   Pour ajouter une œuvre : copie un bloc { ... }, colle-le,
   change le texte, et mets ta photo dans le dossier /images.
   ========================================================= */

const INFOS = {
  nom: "Rafael Cunha Da Silva",
  accroche: "Peintures, sculptures, installations. Créatures, bureaux, lumières néon et choses qui ne devraient pas être là.",
  bio: "Artiste plasticien formé à l'ECAL, Rafael Cunha Da Silva construit un monde où le fantastique s'installe dans des décors contemporains : open spaces, lieux de travail, intérieurs ordinaires. Ses monstres, colorés et inquiétants, parlent de corps transformés, de travail, de marges et de métamorphoses.",
  email: "ton-email@exemple.com",          // ← à remplacer
  instagram: "https://instagram.com/",      // ← à remplacer (ou laisser vide "")

  // Page de l'exposition (celle du QR code)
  expo: {
    titre: "Titre de l'exposition",         // ← à remplacer
    dates: "Dates à préciser",              // ex. "12 — 28 février 2027"
    lieu: "Lieu à préciser",                // ex. "Galerie X, Lausanne"
    texte: "Bienvenue ! Vous venez de scanner le QR code de l'exposition. Retrouvez ici les œuvres présentées, quelques mots sur chacune, et de quoi suivre la suite du travail."
  }
};

/* categorie : "peinture", "sculpture" ou "installation"
   image : "images/nom-du-fichier.jpg" (ou null tant que tu n'as pas la photo)
   expo : true si l'œuvre est présentée dans l'exposition du QR code */
const OEUVRES = [
  {
    titre: "L'Ultrapu",
    serie: "Les Amalgamés",
    annee: "",
    categorie: "installation",
    technique: "Installation sculpturale, laine, écran, voix",
    image: null,
    expo: true,
    description: "Issue du bestiaire fictif Les Amalgamés (travail de Master, ECAL). L'Ultrapu est un ouvrier post-humain, modifié pour supporter des tâches extrêmes puis usé par elles. Petit, voûté, couvert de laine, il fait face à un écran où une grenouille reste immobile, pendant que sa voix raconte son histoire. Une réflexion sur le travail, l'adaptation et le contrôle des corps."
  },
  {
    titre: "Titre de l'œuvre",
    serie: "Les Amalgamés",
    annee: "",
    categorie: "sculpture",
    technique: "Technique, matériaux",
    image: null,
    expo: true,
    description: "Quelques lignes sur l'œuvre."
  },
  {
    titre: "Titre de l'œuvre",
    serie: "",
    annee: "",
    categorie: "peinture",
    technique: "Huile sur toile, dimensions",
    image: null,
    expo: true,
    description: "Quelques lignes sur l'œuvre."
  },
  {
    titre: "Titre de l'œuvre",
    serie: "",
    annee: "",
    categorie: "peinture",
    technique: "Acrylique sur toile, dimensions",
    image: null,
    expo: false,
    description: "Quelques lignes sur l'œuvre."
  },
  {
    titre: "Titre de l'œuvre",
    serie: "",
    annee: "",
    categorie: "sculpture",
    technique: "Technique, matériaux",
    image: null,
    expo: false,
    description: "Quelques lignes sur l'œuvre."
  },
  {
    titre: "Titre de l'œuvre",
    serie: "",
    annee: "",
    categorie: "installation",
    technique: "Technique, matériaux",
    image: null,
    expo: false,
    description: "Quelques lignes sur l'œuvre."
  }
];
