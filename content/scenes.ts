import type { MockupKind } from "@/content/types";

/**
 * Les scènes illustrées du produit : les panneaux flottants + personnage
 * générés pour le fold, réutilisés partout où le même écran est montré.
 * Une seule image par écran, pour que le site raconte la même chose du haut
 * en bas.
 *
 * Une scène n'apparaît ici que si son fichier existe dans /images/hero. Tant
 * qu'elle manque, les composants retombent sur la maquette HTML du même
 * écran : ajouter l'image, puis sa ligne ici, suffit à l'activer partout.
 * Les prompts des scènes manquantes sont dans docs/prompts-ecrans-hero.md.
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
 * Une scène peinte qui s'anime (5 s, muette).
 *
 * - `once` : joue une fois à son arrivée à l'écran, s'arrête sur sa dernière
 *   image, et se rejoue au survol. Pour les visuels qu'on regarde un par un
 *   (les 4 métiers, les 3 raisons).
 * - `loop` : tourne tant qu'elle est à l'écran, sans couture. Elle a alors sa
 *   version image animée, pour les navigateurs qui refusent la lecture
 *   automatique (règle des boucles : components/loop-video.tsx).
 */
export interface SceneClip {
  mode: "once" | "loop";
  mp4: string;
  animAvif?: string;
  animWebp?: string;
}

/**
 * Les scènes peintes (déc. 2026) : même main que l'illustration du fold, mêmes
 * personnages, même immeuble. Générées puis animées à partir de l'affiche du
 * fold. Les affiches (.jpg) sont dans le dépôt ; les vidéos et les images
 * animées sont posées dans /media/v2 au moment du build (scripts/fetch-media.mjs).
 */
const MEDIA = "/media/v2";

function painted(
  name: string,
  alt: string,
  size: { width: number; height: number },
  mode: SceneClip["mode"],
): Scene {
  const src = `${MEDIA}/scene-${name}.jpg`;
  if (mode === "loop") {
    return {
      src,
      alt,
      ...size,
      clip: {
        mode,
        mp4: `${MEDIA}/scene-${name}-loop.mp4`,
        animAvif: `${MEDIA}/scene-${name}-loop-anim.avif`,
        animWebp: `${MEDIA}/scene-${name}-loop-anim.webp`,
      },
    };
  }
  return { src, alt, ...size, clip: { mode, mp4: `${MEDIA}/scene-${name}.mp4` } };
}

const WIDE = { width: 960, height: 720 };
const SQUARE = { width: 720, height: 720 };

/** Les scènes peintes réutilisables hors de l'accueil (menus, ruban, pages intérieures). */
export const PAINTED = {
  benevole: painted("role-benevole", "Un syndic bénévole referme son classeur, Dari à son épaule", WIDE, "once"),
  cabinet: painted("role-cabinet", "Une directrice de cabinet devant les maquettes de ses résidences", WIDE, "once"),
  resident: painted("role-resident", "Une copropriétaire détendue sur son balcon, téléphone en main, Dari à côté d'elle", WIDE, "once"),
  gardien: painted("role-gardien", "Le gardien photographie une fuite près de l'ascenseur", WIDE, "once"),
  proof: painted("why-proof", "Un tampon pose un sceau vert sur une page du registre", SQUARE, "once"),
  cloison: painted("why-cloison", "Une main pose un cadenas sur une pile de dossiers, à l'écart des autres", SQUARE, "once"),
  prix: painted("why-prix", "Une pièce dans une main ouverte, devant des mains levées", SQUARE, "once"),
  ag: painted("ag", "Une assemblée générale : les copropriétaires votent, main levée ou téléphone en main", WIDE, "loop"),
  emmenagement: painted("emmenagement", "Un jeune couple arrive avec ses cartons, le gardien lui tend la clé", WIDE, "loop"),
  support: painted("support", "Une conseillère au casque répond sur son téléphone", WIDE, "loop"),
  import: painted("import", "Des feuilles de tableur en vrac deviennent, avec Dari, des dossiers rangés", WIDE, "loop"),
  // Les mêmes scènes en boucle, pour le ruban et les menus.
  benevoleLoop: painted("role-benevole", "Un syndic bénévole referme son classeur, Dari à son épaule", WIDE, "loop"),
  cabinetLoop: painted("role-cabinet", "Une directrice de cabinet devant les maquettes de ses résidences", WIDE, "loop"),
  residentLoop: painted("role-resident", "Une copropriétaire détendue sur son balcon, téléphone en main, Dari à côté d'elle", WIDE, "loop"),
  gardienLoop: painted("role-gardien", "Le gardien photographie une fuite près de l'ascenseur", WIDE, "loop"),
  proofLoop: painted("why-proof", "Un tampon pose un sceau vert sur une page du registre", SQUARE, "loop"),
  cloisonLoop: painted("why-cloison", "Une main pose un cadenas sur une pile de dossiers, à l'écart des autres", SQUARE, "loop"),
  prixLoop: painted("why-prix", "Une pièce dans une main ouverte, devant des mains levées", SQUARE, "loop"),
} as const satisfies Record<string, Scene>;

export const SCENES = {
  dashboard: {
    src: "/images/hero/dashboard-v2.jpg",
    width: 2624,
    height: 1632,
    alt: "Tableau de bord du syndic : trésorerie, impayés, lots, incidents et les 12 annexes prêtes",
  },
  annexe: {
    src: "/images/hero/annexe.jpg",
    width: 2624,
    height: 1632,
    alt: "Annexe 10 générée : charges par lot, tantièmes et quote-part, total 332 815,00 MAD",
  },
  validation: {
    src: "/images/hero/validation.jpg",
    width: 2624,
    height: 1632,
    alt: "File de validation : une dépense à valider, une validée, une bloquée faute de justificatif",
  },
  vote: {
    src: "/images/hero/vote.jpg",
    width: 2624,
    height: 1632,
    alt: "Vote du point 3 en assemblée : pour, contre, abstention, quorum atteint, PV généré",
  },
  resident: {
    src: "/images/hero/resident-v2.jpg",
    width: 2624,
    height: 1632,
    alt: "Espace résident : solde à jour, annexes prêtes, justificatifs et maintenance en cours",
  },
} as const satisfies Record<string, Scene>;

export type SceneKey = keyof typeof SCENES;

/**
 * Quel écran du fold remplace quelle maquette HTML — utilisé par les pages
 * de détail et la page démo. La page d'accueil, elle, a ses propres
 * illustrations (ci-dessous) : celles du fold lui restent réservées.
 */
const SCENE_FOR_MOCKUP: Partial<Record<MockupKind, SceneKey>> = {
  dashboard: "dashboard",
  annexe: "annexe",
  "annexe-mini": "annexe",
  validation: "validation",
  vote: "vote",
  "phone-resident": "resident",
  // À activer dès que les fichiers existent :
  // "appels-rows": "appels",
  // "syndic-todo": "semaine",
  // "cabinet-portfolio": "cabinet",
  // "gardien-tiles": "gardien",
};

export function sceneFor(kind: MockupKind): Scene | undefined {
  const key = SCENE_FOR_MOCKUP[kind];
  return key ? SCENES[key] : undefined;
}

/**
 * Les illustrations de la page d'accueil, une par emplacement. Quatre
 * registres visuels, tous dans la palette du site (prompts dans
 * docs/prompts-illustrations-accueil.md) :
 *
 * - « gros plan »   : un seul panneau, un curseur, un menu qui s'ouvre ;
 * - « empilé »      : trois cartes-lignes décalées sur une couleur pleine,
 *                     avec la boucle de marque en filigrane ;
 * - « large »       : un panneau tableau de bord sur un fond doux ;
 * - « personnage »  : une illustration au trait, sans interface.
 *
 * Une entrée n'existe que si son fichier est dans /images/accueil. Tant
 * qu'elle manque, l'emplacement garde son visuel actuel.
 */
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
  "conformity-annexe": {
    src: "/images/hero/annexe.jpg",
    alt: "Annexe 10, charges par lot : tantièmes et quotes-parts au centime, total 10 000 tantièmes",
    width: 2624,
    height: 1632,
  },
  "conformity-validation": {
    src: "/images/accueil/conformity-validation.jpg",
    alt: "Clôture de l'exercice bloquée tant qu'une dépense reste sans justificatif",
    width: 2624,
    height: 1632,
  },
  "conformity-vote": {
    src: "/images/accueil/conformity-vote.jpg",
    alt: "Journal des écritures : une correction s'ajoute sans effacer la ligne d'origine",
    width: 2906,
    height: 1472,
  },
  "import": PAINTED.import,
  "pillar-ag": {
    src: "/images/accueil/pillar-ag.jpg",
    alt: "Vote du point 3 en assemblée : le curseur choisit « Voter pour », quorum atteint",
    width: 2268,
    height: 1856,
  },
  "pillar-annexes": {
    src: "/images/accueil/pillar-annexes.jpg",
    alt: "3 annexes de l'exercice, générées, prêtes à ouvrir",
    width: 2578,
    height: 1632,
  },
  "pillar-appels": {
    src: "/images/accueil/pillar-appels.jpg",
    alt: "3 appels de fonds : payé, en relance, prélèvement programmé",
    width: 2578,
    height: 1632,
  },
  "pillar-residents": {
    src: "/images/hero/resident-v2.jpg",
    alt: "Espace résidents : statut de chaque copropriétaire, solde à jour, pièces du mois, maintenance en cours",
    width: 2624,
    height: 1632,
  },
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
