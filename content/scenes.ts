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
 * vidéos, les images animées et les vues de villes en grand format sont posées
 * dans /media/v2 au moment du build (scripts/fetch-media.mjs).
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

/** Une ville peinte, en grand format, pour les fonds pleine largeur (image fixe). */
export const cityStill = (city: "casablanca" | "rabat" | "marrakech" | "tanger") => `${MEDIA}/city-${city}-hd.jpg`;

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

/** La scène du fold de chaque page de détail. */
export const PAGE_SCENE: Record<string, Scene> = {
  "comptabilite-annexes": PAINTED.annexes,
  "appels-de-fonds-recouvrement": PAINTED.appels,
  "assemblees-generales": PAINTED.ag,
  "depenses-justificatifs": PAINTED.depenses,
  "application-residents": PAINTED.resident,
  "gardien-et-loge": PAINTED.gardien,
  "location-courte-duree": PAINTED.lcd,
  "multi-residences-cabinets": PAINTED.multi,
  "pour-syndic-benevole": PAINTED.benevole,
  "pour-cabinet-syndic": PAINTED.cabinet,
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
