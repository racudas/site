/* =========================================================
   LE SEUL FICHIER À MODIFIER
   ---------------------------------------------------------
   Photos / vidéos  → dossier images/
   Petites vignettes carrées (facultatif) → dossier images/mini/
   PDF (CV, dossier…) → dossier fichiers/
   Respecte bien les guillemets "..." et les virgules.
   ========================================================= */

const INFOS = {
  nom: "Rafael Cunha Da Silva",

  // Fond de couleur derrière chaque œuvre :
  //   true  = le fond prend la couleur de l'œuvre
  //   false = fond neutre (papier clair) partout
  fondCouleur: false,

  bio: [
    "Rafael Cunha Da Silva est artiste plasticien, formé à l'ECAL. Il travaille la peinture, la sculpture et l'installation.",
    "Ses créatures, faites de laine, de poils, de sable ou de béton, habitent les lieux qu'on ne regarde pas : entrepôts, couloirs, locaux de ménage, bureaux après la fermeture. Sous leurs corps énormes dépasse souvent un petit visage humain. Elles parlent de travail, de fatigue, de corps transformés et de ce qui se passe quand plus personne ne regarde."
  ],
  // Version anglaise de la bio (affichée quand on choisit EN)
  bio_en: [
    "Rafael Cunha Da Silva is a visual artist trained at ECAL. He works across painting, sculpture and installation.",
    "His creatures, made of wool, hair, sand or concrete, inhabit the places nobody looks at: warehouses, corridors, janitor's closets, offices after closing time. A small human face often peers out from their huge bodies. They speak of work, fatigue, transformed bodies, and what happens when no one is watching."
  ],
  email: "contact@rafaelcunhadasilva.com",           // ← à remplacer
  instagram: "https://instagram.com/rafael.cdsv",                             // ex. "https://instagram.com/racudas"
  cv: "",                                    // ex. "fichiers/cv.pdf"
  dossier: "",                               // ex. "fichiers/portfolio.pdf"

  // Page de l'exposition (celle du QR code)
  expo: {
    titre: "Titre de l'exposition",         // ← à remplacer
    dates: "Dates à préciser",
    lieu: "Lieu à préciser",
    texte: "Merci d'être passé·e. Voici les œuvres présentées dans l'exposition.",
    // en anglais (laisser "" = on garde le français)
    titre_en: "",
    dates_en: "",
    texte_en: "Thank you for coming. Here are the works shown in the exhibition."
  }
};

/* ---------------------------------------------------------
   LES ŒUVRES — dans l'ordre de la barre d'inventaire.

   id      : nom court sans espace ni accent (sert à l'adresse)
   couleur : la couleur du fond quand l'œuvre est affichée.
             Laisse "" et le site choisit tout seul la couleur dominante de l'œuvre.
             Mets un code (ex. "#6b2a57") pour imposer ta propre couleur.
   image   : la photo de l'œuvre, bien cadrée (ou une vidéo .mp4)
   mini    : vignette carrée pour la barre (sinon la photo est utilisée)
   expo    : true si l'œuvre est dans l'exposition du QR code
   texte   : la description, affichée quand on clique sur l'image
   technique_en, texte_en : les mêmes infos en anglais (si vides, le français s'affiche)
   Laisse "" pour une info que tu ne veux pas afficher.
   --------------------------------------------------------- */
const OEUVRES = [
  {
    id: "joao-pestana",
    titre: "João Pestana",
    annee: "",                 // ← à compléter
    technique: "",             // ex. "Huile sur toile"
    technique_en: "",          // ex. "Oil on canvas"
    dimensions: "",            // ex. "120 × 80 cm"
    couleur: "#6b2a57",
    image: "images/joao-pestana.jpg",
    mini: "images/mini/joao-pestana.jpg",
    expo: true,
    texte: "",
    texte_en: ""
  },
  {
    id: "ultrapu",
    titre: "L'Ultrapu",
    annee: "",
    technique: "Laine, techniques mixtes",
    technique_en: "Wool, mixed media",
    dimensions: "",
    couleur: "#8d90cf",
    image: "images/ultrapu.jpg",
    mini: "images/mini/ultrapu.jpg",
    expo: true,
    texte: "De la série Les Amalgamés, un bestiaire fictif. L'Ultrapu est un ouvrier post-humain, modifié pour supporter des tâches extrêmes puis usé par elles. Petit, voûté, couvert de laine, il garde un visage humain.",
    texte_en: "From the series Les Amalgamés, a fictional bestiary. L'Ultrapu is a post-human worker, altered to endure extreme tasks and then worn out by them. Short, hunched, covered in wool, he still has a human face."
  },
  {
    id: "wild-gravelocks",
    titre: "Wild Gravelocks",
    annee: "",
    technique: "",
    dimensions: "",
    couleur: "#d9a93c",
    image: "images/wild-gravelocks.jpg",
    mini: "images/mini/wild-gravelocks.jpg",
    expo: true,
    texte: "",
    texte_en: ""
  },
  {
    id: "castle-of-illusion",
    titre: "Castle of Illusion",
    annee: "",
    technique: "",
    dimensions: "",
    couleur: "#9fc6df",
    image: "images/castle-of-illusion.jpg",
    mini: "images/mini/castle-of-illusion.jpg",
    expo: false,
    texte: "",
    texte_en: ""
  }
];
