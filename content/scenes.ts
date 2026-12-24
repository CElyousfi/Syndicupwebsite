/**
 * Les scènes peintes du site : une seule main, celle de l'illustration du
 * fold — mêmes personnages, même immeuble, Dari à leurs côtés. Chacune tourne
 * en boucle, sans couture. Ce fichier dit quelle scène va où ; les images et
 * les vidéos sont dans /media/v2.
 */
export interface Scene {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** La même scène en mouvement, quand elle existe : `src` en est alors la première image. */
  clip?: SceneClip;
  /** Une peinture fixe : elle ne tourne pas en vidéo, un lent travelling la fait respirer (CSS). */
  still?: boolean;
}

/**
 * Une scène peinte qui bouge (boucle muette de 10 s). Toutes tournent sans
 * couture : la dernière image est la première. Chacune a son image animée de
 * secours, pour les navigateurs qui refusent la lecture automatique (règle
 * des boucles : components/loop-video.tsx).
 */
export interface SceneClip {
  mode: "loop";
  mp4: string;
  animAvif: string;
  animWebp: string;
}

/**
 * Les scènes peintes (déc. 2026) : même main que l'illustration du fold, mêmes
 * personnages, même immeuble. Les affiches (.jpg) sont dans le dépôt ; les
 * vidéos et les images animées sont posées dans /media/v2 au moment du build
 * (scripts/fetch-media.mjs).
 */
const MEDIA = "/media/v2";
const WIDE = { width: 960, height: 720 };
const SQUARE = { width: 720, height: 720 };

function painted(name: string, alt: string, size: { width: number; height: number } = WIDE): Scene {
  return {
    src: `${MEDIA}/scene-${name}.jpg`,
    alt,
    ...size,
    clip: {
      mode: "loop",
      mp4: `${MEDIA}/scene-${name}-loop2.mp4`,
      animAvif: `${MEDIA}/scene-${name}-loop2-anim.avif`,
      animWebp: `${MEDIA}/scene-${name}-loop2-anim.webp`,
    },
  };
}

export const PAINTED = {
  // Les 4 métiers
  benevole: painted("role-benevole", "Un syndic bénévole referme son classeur, Dari à son épaule"),
  cabinet: painted("role-cabinet", "Une directrice de cabinet devant les maquettes de ses résidences"),
  resident: painted("role-resident", "Une copropriétaire détendue sur son balcon, téléphone en main, Dari à côté d'elle"),
  gardien: painted("role-gardien", "Le gardien photographie une fuite près de l'ascenseur"),
  // Les 4 briques
  annexes: painted("brick-annexes", "12 feuilles scellées sortent du registre en éventail, Dari les dirige"),
  appels: painted("brick-appels", "Dari distribue les appels de fonds : 3 copropriétaires les reçoivent sur leur téléphone"),
  ag: painted("ag", "Une assemblée générale : les copropriétaires votent, main levée ou téléphone en main"),
  residents: painted("brick-residents", "Le gardien et une copropriétaire, téléphone en main, devant l'entrée de la résidence"),
  // Conformité
  cloture: painted("conf-cloture", "Le registre refuse de se fermer : il manque un justificatif, Dari fait signe d'attendre"),
  journal: painted("conf-journal", "Une main ajoute une ligne au registre ; la gomme reste sous cloche"),
  arrondi: painted("conf-arrondi", "Dari pose la dernière pièce sur une balance parfaitement à l'équilibre"),
  // Pourquoi SyndicUp
  proof: painted("why-proof", "Un tampon pose un sceau vert sur une page du registre", SQUARE),
  cloison: painted("why-cloison", "Une main pose un cadenas sur une pile de dossiers, à l'écart des autres", SQUARE),
  prix: painted("why-prix", "Une pièce dans une main ouverte, devant des mains levées", SQUARE),
  // Le reste du produit
  depenses: painted("depenses", "Un justificatif agrafé à sa facture, scellée d'un cachet vert"),
  lcd: painted("lcd", "Une valise devant une porte, une clé qu'on accroche, Dari tient la fiche du séjour"),
  multi: painted("multi", "Une gestionnaire pose un fanion sur l'une des 5 résidences de son plan"),
  securite: painted("securite", "5 casiers verts, chacun avec son cadenas ; un seul est ouvert, sa clé devant lui"),
  emmenagement: painted("emmenagement", "Un jeune couple arrive avec ses cartons, le gardien lui tend la clé"),
  support: painted("support", "Une conseillère au casque répond sur son téléphone"),
  import: painted("import", "Des feuilles de tableur en vrac deviennent, avec Dari, des dossiers rangés"),
  // Les villes
  casablanca: painted("city-casablanca", "Casablanca au couchant : les immeubles, les palmiers, la mosquée Hassan II sur l'océan"),
  rabat: painted("city-rabat", "Rabat : la kasbah des Oudayas au-dessus du Bouregreg, les barques bleues"),
  marrakech: painted("city-marrakech", "Marrakech : la Koutoubia, les toits ocre, les palmiers et l'Atlas"),
  tanger: painted("city-tanger", "Tanger : la médina blanche qui descend vers la baie, un immeuble en chantier"),
} as const satisfies Record<string, Scene>;

/**
 * Les peintures propres à une section (tour 4, déc. 2026) : une par section,
 * jamais reprise ailleurs, et chacune raconte ce que dit le texte à côté
 * d'elle. Même main que les scènes en boucle. Ce sont des images fixes (WebP),
 * posées au build avec les vidéos ; un lent travelling les anime en CSS.
 */
const WIDE_HD = { width: 1440, height: 1080 };
const SQUARE_HD = { width: 1080, height: 1080 };
const TALL_HD = { width: 1080, height: 1440 };
const BAND_HD = { width: 2000, height: 1125 };

function art(name: string, alt: string, size: { width: number; height: number } = WIDE_HD): Scene {
  return { src: `${MEDIA}/art-${name}.webp`, alt, ...size, still: true };
}

export const ART = {
  // Le ruban de l'accueil : une peinture par chiffre
  "stat-annexes": art("stat-annexes", "12 feuilles scellées sèchent sur des fils à linge, Dari accroche la dernière", SQUARE_HD),
  "stat-budget": art("stat-budget", "Un grand bocal plein de pièces vertes et, à part sur une soucoupe, une seule pièce", SQUARE_HD),
  "stat-pv": art("stat-pv", "Dari glisse une enveloppe dans chaque boîte aux lettres ; à côté, un sablier encore presque plein", SQUARE_HD),
  "stat-justif": art("stat-justif", "4 factures alignées, chacune avec son ticket agrafé et son sceau vert", SQUARE_HD),
  "stat-langues": art("stat-langues", "Un livre ouvert dont les 2 pages s'écrivent en sens opposés, Dari assis au milieu", SQUARE_HD),
  // « Bâti pour votre portefeuille » : une peinture par situation
  "folio-benevole": art("folio-benevole", "Le soir, dans sa cuisine, un syndic bénévole regarde son téléphone, le registre fermé sous le coude ; par la fenêtre, un seul immeuble", TALL_HD),
  "folio-cabinet": art("folio-cabinet", "Une directrice de cabinet, un grand trousseau à la main, devant un mur de casiers : dans chacun, la maquette d'un immeuble", TALL_HD),
  "folio-promoteur": art("folio-promoteur", "Un immeuble neuf dont on retire le dernier échafaudage, un ruban vert noué sur la porte ; le promoteur tient un plateau de clés", TALL_HD),
  "folio-multi": art("folio-multi", "Une étagère de 5 niveaux, une maquette de résidence différente sur chacun", TALL_HD),
  "folio-lcd": art("folio-lcd", "L'entrée carrelée d'un appartement : 2 voyageurs arrivent avec leurs valises", TALL_HD),
  // Bandes pleine largeur
  trust: art("trust", "À l'heure bleue, 5 immeubles marocains, chacun sous sa propre cloche de verre", BAND_HD),
  "band-maroc": art("band-maroc", "Une rue résidentielle d'une ville marocaine en fin d'après-midi : immeubles à balcons, stores et terrasses", BAND_HD),
  // Le haut des pages
  "page-annexes": art("page-annexes", "Sur un bureau rangé, la vieille calculatrice à ruban est poussée de côté ; au centre, le registre ouvert et une pile nette de feuilles"),
  "page-appels": art("page-appels", "Dari envoie les appels de fonds le long d'un ruban vert jusqu'aux balcons de l'immeuble"),
  "page-ag": art("page-ag", "Après l'assemblée : un cercle de chaises vides et, sous cloche sur la table, une seule feuille scellée d'un cachet vert"),
  "page-residents": art("page-residents", "Un vieux téléphone à cadran, débranché et couvert de poussière ; à côté, une copropriétaire dans son fauteuil, téléphone en main"),
  "page-gardien": art("page-gardien", "Le gardien à la fenêtre de sa loge, le tableau des clés derrière lui, prend une photo avec son téléphone"),
  "page-benevole": art("page-benevole", "La nuit, le syndic bénévole s'est endormi sur le canapé ; au bureau d'à côté, Dari travaille pour lui sous la lampe"),
  "page-cabinet": art("page-cabinet", "Une directrice de cabinet referme un registre ; derrière elle, une rangée de registres déjà clos, noués et scellés"),
  "page-securite": art("page-securite", "Des casiers verts fermés chacun par son cadenas ; dans le seul casier ouvert, un second coffre avec son propre cadenas"),
  "page-fonctionnalites": art("page-fonctionnalites", "Le gardien tend une facture ; un ruban vert en part et, auprès de Dari, se divise en 3"),
  "page-tarifs": art("page-tarifs", "À la porte verte de l'immeuble pend une grande étiquette de prix avec une seule pièce ; Dari la présente"),
  "page-ressources": art("page-ressources", "Un coin lecture : un recueil de textes de loi hérissé d'onglets, que Dari parcourt avec de petites lunettes"),
  "page-contact": art("page-contact", "2 mains tiennent chacune un téléphone ; entre elles, quelques bulles de conversation"),
  "demo-residence": art("demo-residence", "Sous une lampe de bureau, la maquette d'architecte de la résidence ; une main en désigne un balcon"),
  "about-hero": art("about-hero", "3 collègues penchés sur un recueil de loi couvert d'onglets, crayon en main"),
  "about-origine": art("about-origine", "Tard le soir, un syndic bénévole épuisé, la tête dans les mains, devant 3 gros classeurs et des papiers en vrac"),
  // Les articles
  "art-decret": art("art-decret", "Un recueil de loi ouvert, vu de dessus : une règle sous une ligne, un surligneur vert qui la souligne"),
  "art-annexes": art("art-annexes", "12 feuilles épinglées en grille sur un mur de liège ; 3 lecteurs en étudient chacun une"),
  "art-cloture": art("art-cloture", "Une longue liste déroulée sur une table ; le syndic bénévole coche la case suivante"),
  "art-convocation": art("art-convocation", "Des lettres modèles en éventail sur un bureau ; 2 mains en plient une et la glissent dans une enveloppe"),
  "art-pv": art("art-pv", "Après l'assemblée, sur une chaise, une feuille portant 3 signatures et un cachet vert"),
  // Les étapes des pages de détail : comptabilité & annexes
  "ca-saisie": art("ca-saisie", "Une main écrit une seule ligne dans le registre ; un ticket et un feuillet de calendrier y sont attachés par un trombone"),
  "ca-repartition": art("ca-repartition", "Un pain rond coupé en parts inégales, chacune sur sa petite assiette ; Dari ramasse la dernière miette"),
  "ca-cloture": art("ca-cloture", "Le registre fermé, noué d'un ruban vert ; Dari appuie un cachet dans la cire, sur le nœud"),
  // Appels de fonds & recouvrement
  "af-appel": art("af-appel", "Dari verse un bocal de pièces dans un plateau de tri ; elles arrivent dans des coupelles rangées comme la façade d'un immeuble"),
  "af-encaissement": art("af-encaissement", "Au comptoir de la loge, 3 mains tendent un téléphone, un ordre de virement et quelques pièces"),
  "af-recouvrement": art("af-recouvrement", "Devant une porte fermée, 3 enveloppes posées sur 3 marches, chacune avec sa pastille de couleur"),
  // Assemblées générales
  "ag-avant": art("ag-avant", "Dari glisse une convocation dans une boîte aux lettres ; de chaque boîte déjà servie part un fil vert"),
  "ag-pendant": art("ag-pendant", "À l'entrée de la salle, chaque voisin dépose une bille verte dans un grand cylindre de verre ; un anneau de laiton marque le niveau à atteindre"),
  "ag-apres": art("ag-apres", "Par la fenêtre de la salle, des feuilles pliées s'envolent comme des oiseaux vers les balcons ; le PV scellé reste sur la table"),
  // Dépenses & justificatifs
  "dj-saisie": art("dj-saisie", "Dans la chaufferie, le gardien photographie la facture que lui tend le plombier"),
  "dj-validation": art("dj-validation", "Une facture avec son ticket : un premier sceau vert est posé, une seconde main apporte le deuxième"),
  "dj-consultation": art("dj-consultation", "Une copropriétaire sur son canapé ; un fil vert relie son téléphone au classeur, d'où Dari sort une seule facture"),
  // Application résidents
  "ar-compte": art("ar-compte", "Un copropriétaire âgé dans son fauteuil, téléphone en main ; au-dessus flottent ses pièces et ses quittances"),
  "ar-residence": art("ar-residence", "Dans le hall, 2 copropriétaires devant la vitrine d'affichage : le registre ouvert et des feuilles scellées"),
  "ar-incident": art("ar-incident", "Sur le palier, une copropriétaire photographie un plafonnier en panne ; Dari descend déjà l'escalier"),
  // Gardien & loge
  "gl-incidents": art("gl-incidents", "Au parking, le gardien photographie un raccord qui goutte ; le formulaire papier reste par terre"),
  "gl-rondes": art("gl-rondes", "Le soir, dans le local des compteurs, le gardien photographie un cadran"),
  "gl-caisse": art("gl-caisse", "Au comptoir de la loge, une petite caisse ouverte, un produit d'entretien et son ticket, que le gardien photographie"),
  // Location courte durée
  "lc-declaration": art("lc-declaration", "À l'entrée d'un appartement, la propriétaire accroche une étiquette verte à un tableau de 7 crochets"),
  "lc-repartition": art("lc-repartition", "2 robinets, 2 carafes : l'une presque vide au-dessus d'une seule pièce, l'autre presque pleine à côté d'une valise"),
  "lc-conformite": art("lc-conformite", "Le conseil syndical autour d'une table : le règlement ouvert et le tableau des séjours avec ses étiquettes vertes"),
  // Multi-résidences
  "mr-pilotage": art("mr-pilotage", "Une étagère de maquettes d'immeubles à fanions verts ; la directrice déplace celle au fanion rouge tout en haut"),
  "mr-equipe": art("mr-equipe", "3 gestionnaires, 3 bureaux séparés par des vitres, chacun avec ses propres maquettes d'immeubles"),
  "mr-cloture": art("mr-cloture", "Des registres identiques avancent sur une longue table ; Dari les scelle un à un à la presse"),
  // Syndic bénévole
  "sb-soir": art("sb-soir", "Le soir, à la table de la cuisine, le syndic bénévole pousse sa boîte à chaussures pleine de papiers vers Dari"),
  "sb-annee": art("sb-annee", "Devant l'immeuble, le syndic bénévole, son sac de courses au bras, photographie la facture du livreur"),
  "sb-janvier": art("sb-janvier", "En hiver, le syndic bénévole se tient détendu devant ses voisins, une pile de feuilles scellées à côté de lui"),
  // Cabinet de syndic
  "cs-lundi": art("cs-lundi", "Lundi matin : la directrice arrive, café en main ; sur son bureau, les maquettes d'immeubles l'attendent déjà en file"),
  "cs-appels": art("cs-appels", "À l'accueil du cabinet, le téléphone se tait ; l'assistant arrose une plante"),
  "cs-cloture": art("cs-cloture", "La directrice et l'expert-comptable se serrent la main au-dessus d'un seul dossier noué d'un ruban vert"),
  // Promoteurs
  "pp-avant": art("pp-avant", "Un immeuble neuf encore sous échafaudage ; sur la table de chantier, le plan déroulé et le registre déjà ouvert"),
  "pp-remise": art("pp-remise", "Devant la porte neuve, le promoteur remet une clé à un jeune couple, avec son étiquette verte"),
  "pp-passation": art("pp-passation", "Devant l'immeuble neuf, le promoteur passe le registre au syndic comme un témoin de relais, sous les applaudissements"),
} as const satisfies Record<string, Scene>;

/**
 * La scène du fold de chaque page de détail : une peinture que l'accueil ne
 * montre pas. (Les 4 boucles qui restent ici — dépenses, location, multi,
 * emménagement — ne servent nulle part ailleurs dans les pages.)
 */
export const PAGE_SCENE: Record<string, Scene> = {
  "comptabilite-annexes": ART["page-annexes"],
  "appels-de-fonds-recouvrement": ART["page-appels"],
  "assemblees-generales": ART["page-ag"],
  "depenses-justificatifs": PAINTED.depenses,
  "application-residents": ART["page-residents"],
  "gardien-et-loge": ART["page-gardien"],
  "location-courte-duree": PAINTED.lcd,
  "multi-residences-cabinets": PAINTED.multi,
  "pour-syndic-benevole": ART["page-benevole"],
  "pour-cabinet-syndic": ART["page-cabinet"],
  "pour-promoteurs": PAINTED.emmenagement,
};

/** Retrouver une scène par son affiche : c'est ce qui anime une image donnée par son chemin. */
const BY_SRC = new Map<string, Scene>(Object.values(PAINTED).map((p) => [p.src, p]));
export function sceneBySrc(src: string): Scene | undefined {
  return BY_SRC.get(src);
}

/** Les illustrations nommées par leur emplacement (accueil, grilles de métiers). */
export type IllustrationKey =
  | "pillar-annexes"
  | "pillar-appels"
  | "pillar-ag"
  | "pillar-residents"
  | "conformity-validation"
  | "conformity-vote"
  | "conformity-annexe"
  | "role-benevole"
  | "role-cabinet"
  | "role-resident"
  | "role-gardien"
  | "why-proof"
  | "why-morocco"
  | "why-support"
  | "support"
  | "import";

export const ILLUSTRATIONS: Partial<Record<IllustrationKey, Scene>> = {
  "conformity-annexe": PAINTED.arrondi,
  "conformity-validation": PAINTED.cloture,
  "conformity-vote": PAINTED.journal,
  "import": PAINTED.import,
  "pillar-ag": PAINTED.ag,
  "pillar-annexes": PAINTED.annexes,
  "pillar-appels": PAINTED.appels,
  "pillar-residents": PAINTED.residents,
  "role-benevole": PAINTED.benevole,
  "role-cabinet": PAINTED.cabinet,
  "role-gardien": PAINTED.gardien,
  "role-resident": PAINTED.resident,
  "support": PAINTED.support,
  "why-morocco": PAINTED.cloison,
  "why-proof": PAINTED.proof,
  "why-support": PAINTED.prix,
};

export function illustration(key: IllustrationKey): Scene | undefined {
  return ILLUSTRATIONS[key];
}
