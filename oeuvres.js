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
    "Rafael Cunha da Silva observe les lieux ordinaires jusqu'à ce qu'ils se mettent à produire leur propre imaginaire. Venu du dessin et de la bande dessinée, il travaille la peinture, la sculpture, la photographie et l'installation en se demandant comment un espace transforme les corps qui le traversent.",
     "Lieux de travail, salles de spectacle, couloirs d'entretien ou rings de catch, il s'intéresse aux espaces communs où se superposent des mondes incompatibles, le labeur et le loisir, la règle et le rêve. Il y fait se rencontrer folklore, jeu vidéo et culture populaire, et transforme les gestes ordinaires en mythologies.",
     "Ces lieux ne sont pas étranges en eux-mêmes, ils le deviennent par la déformation, au moment où le familier bascule et entraîne le corps avec lui. De là naissent ses créatures hybrides, héros épuisés, champions dérisoires, chimères et corps en morceaux. Grotesques, marginales, parfois rebelles, elles rendent visibles les métamorphoses silencieuses que les lieux imposent à ceux qui les habitent, les rôles qu'on endosse, les gestes qu'on répète, le travail qu'on ne voit pas.",
  ],
  // Version anglaise de la bio (affichée quand on choisit EN)
  bio_en: [
    "Rafael Cunha da Silva observes ordinary places until they begin to produce their own imaginary. With a background in drawing and comics, he works across painting, sculpture, photography and installation, asking how a space transforms the bodies that pass through it.",
     "Workplaces, theatres, service corridors or wrestling rings, he is drawn to shared spaces where incompatible worlds overlap, labour and leisure, rules and dreams. Folklore, video games and popular culture meet there, turning ordinary gestures into mythologies.",
     "These places are not strange in themselves. They become so through distortion, at the moment when the familiar tips over and takes the body with it. From this shift his hybrid creatures emerge, exhausted heroes, derisory champions, chimeras and fragmented bodies. Grotesque, marginal, at times rebellious, they make visible the silent metamorphoses that places impose on those who inhabit them, the roles we take on, the gestures we repeat, the work that goes unseen.",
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
