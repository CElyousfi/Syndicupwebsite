import { PAINTED, type Scene } from "@/content/scenes";

/**
 * La scène qui s'anime dans un menu quand on survole un lien : la même
 * peinture que sur l'accueil, en boucle. Un lien sans entrée garde la scène
 * du lien précédent.
 */
export const MENU_MEDIA: Record<string, Scene> = {
  // Fonctionnalités
  "/comptabilite-annexes": PAINTED.proofLoop,
  "/appels-de-fonds-recouvrement": PAINTED.prixLoop,
  "/assemblees-generales": PAINTED.ag,
  "/depenses-justificatifs": PAINTED.cloisonLoop,
  "/application-residents": PAINTED.residentLoop,
  "/gardien-et-loge": PAINTED.gardienLoop,
  "/location-courte-duree": PAINTED.emmenagement,
  "/multi-residences-cabinets": PAINTED.cabinetLoop,
  "/fonctionnalites": PAINTED.benevoleLoop,
  // Pour qui
  "/pour-syndic-benevole": PAINTED.benevoleLoop,
  "/pour-cabinet-syndic": PAINTED.cabinetLoop,
  "/pour-promoteurs": PAINTED.emmenagement,
  // Ressources
  "/ressources/guide-decret-2-23-700": PAINTED.proofLoop,
  "/ressources/les-12-annexes-expliquees": PAINTED.import,
  "/ressources/calculateur-categorie-copropriete": PAINTED.cabinetLoop,
  "/ressources/modele-convocation-ag": PAINTED.ag,
  "/ressources/modele-pv-ag": PAINTED.ag,
  "/ressources/checklist-cloture-2026": PAINTED.proofLoop,
  "/ressources": PAINTED.support,
};
