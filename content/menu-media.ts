import { PAINTED, type Scene } from "@/content/scenes";

/**
 * La scène qui s'anime dans un menu quand on survole un lien : la même
 * peinture que sur l'accueil, en boucle. Un lien sans entrée garde la scène
 * du lien précédent.
 */
export const MENU_MEDIA: Record<string, Scene> = {
  // Fonctionnalités
  "/comptabilite-annexes": PAINTED.annexes,
  "/appels-de-fonds-recouvrement": PAINTED.appels,
  "/assemblees-generales": PAINTED.ag,
  "/depenses-justificatifs": PAINTED.depenses,
  "/application-residents": PAINTED.resident,
  "/gardien-et-loge": PAINTED.gardien,
  "/location-courte-duree": PAINTED.lcd,
  "/multi-residences-cabinets": PAINTED.multi,
  "/fonctionnalites": PAINTED.benevole,
  // Pour qui
  "/pour-syndic-benevole": PAINTED.benevole,
  "/pour-cabinet-syndic": PAINTED.cabinet,
  "/pour-promoteurs": PAINTED.emmenagement,
  // Ressources
  "/ressources/guide-decret-2-23-700": PAINTED.journal,
  "/ressources/les-12-annexes-expliquees": PAINTED.annexes,
  "/ressources/calculateur-categorie-copropriete": PAINTED.arrondi,
  "/ressources/modele-convocation-ag": PAINTED.ag,
  "/ressources/modele-pv-ag": PAINTED.ag,
  "/ressources/checklist-cloture-2026": PAINTED.cloture,
  "/ressources": PAINTED.support,
};
