/* =========================================================
   LE SEUL FICHIER À MODIFIER
   ---------------------------------------------------------
   Photos / vidéos  → dossier images/
   Petites vignettes carrées (facultatif) → dossier images/mini/
   PDF (CV, dossier…) → dossier fichiers/
   Respecte bien les guillemets "..." et les virgules.
   ========================================================= */

const INFOS = {
  nom: "Rafael Cunha da Silva",

  // Fond de couleur derrière chaque œuvre :
  //   true  = le fond prend la couleur de l'œuvre
  //   false = fond neutre (papier clair) partout
  fondCouleur: false,

  bio: [
    "Rafael Cunha da Silva peint et sculpte des corps qui ne sortent jamais tout à fait indemnes des lieux qu'ils traversent. Un espace, une fonction ou un rôle suffisent à les plier, à les user ou à les métamorphoser.",
     "Son travail part d'espaces familiers, réglés, souvent partagés, où l'on entre pour servir, attendre ou se distraire. Il les regarde assez longtemps pour qu'ils se mettent à glisser. Les proportions se dérèglent, les limites cèdent, des éléments surgissent là où ils n'ont pas leur place. Il ne déforme pas pour embellir, mais pour montrer qu'un lieu ordinaire n'est jamais une seule chose.",
     "Dans ces lieux en bascule vivent des créatures sans catégorie, entre l'humain, l'animal et l'objet, des figures hybrides, parfois incomplètes, souvent dérisoires. Nourries de culture populaire, de jeu vidéo et de folklore, elles tiennent à la fois du carnaval et de la tragédie. Elles portent la trace des gestes répétés et du travail qu'on ne voit pas, et rappellent qu'aucun corps n'habite un lieu sans être transformé par lui.",
  ],
  // Version anglaise de la bio (affichée quand on choisit EN)
  bio_en: [
    "Rafael Cunha da Silva paints and sculpts bodies that never leave the places they pass through entirely unscathed. A space, a function or a role is enough to bend them, wear them down or transform them.",
     "His work begins with familiar spaces, regulated and often shared, places we enter to serve, to wait or to be entertained. He looks at them long enough for them to start slipping. Proportions come undone, boundaries give way, things appear where they do not belong. He does not distort to embellish, but to show that an ordinary place is never just one thing.",
     "These shifting places are inhabited by creatures that escape categories, somewhere between human, animal and object, hybrid figures, sometimes incomplete, often derisory. Drawing on popular culture, video games and folklore, they belong as much to carnival as to tragedy. They bear the marks of repeated gestures and unseen labour, and remind us that no body inhabits a place without being transformed by it.",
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
    texte: [
      "C'est une créature post-humaine, suspendue entre la vie et la dépouille. Sa posture immobile, presque méditative, suggère un état d'introspection, un retrait du monde. Son corps trapu, fait de laine et de matériaux rigides, évoque une figure burlesque, presque de dessin animé, quelque part entre la peluche et le monstre. Ni humain, ni animal, ni tout à fait objet, il échappe à toute classification.",
      "L'œuvre explore le monstre comme une forme humaine spéculative, qui partage des traits physiques avec les créatures de la science-fiction, de la fantasy et des récits médiévaux. L'Ultrapu apparaît comme un être façonné par et pour l'Anthropocène."
    ],
    texte_en: [
       "It is a post-human creature, caught between life and remains. Its still, almost meditative posture suggests a state of introspection, a withdrawal from the world. Its stocky body, made of wool and rigid materials, evokes a burlesque, cartoonish figure, somewhere between a plush toy and a monster. Neither human, nor animal, nor truly an object, it lives outside of taxonomy.",
       "It explores the monster as a speculative human form, sharing physical traits with creatures from science fiction, fantasy, and medieval tales. The Ultrapu emerges as a being shaped by and for the Anthropocene."
    ],
  },   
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
