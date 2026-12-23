import { ART, type Scene } from "../scenes";
import type { DetailSlug, HeroChip } from "../types";

/**
 * Le visuel de chaque étape des pages de détail, dans l'ordre des blocs : une
 * peinture faite pour cette étape — elle raconte ce que dit le texte à côté,
 * et ne sert nulle part ailleurs sur le site — et, posée dessus, la
 * notification que le produit émet à cette étape. Les chiffres sont ceux de
 * la résidence de démonstration.
 */
type Visual = { scene: Scene; chip: HeroChip };

const v = (scene: Scene, icon: HeroChip["icon"], tone: HeroChip["tone"], title: string, meta: string): Visual => ({
  scene,
  chip: { icon, tone, title, meta },
});

export const detailVisuals: Record<DetailSlug, Visual[]> = {
  "comptabilite-annexes": [
    v(ART["ca-saisie"], "review", "sand", "Écriture enregistrée", "Pièce jointe · horodatée"),
    v(ART["ca-repartition"], "bank", "sage", "Répartition équilibrée", "10 000 tantièmes · écart attribué"),
    v(ART["ca-cloture"], "review", "lilac", "Clôture bloquée", "1 justificatif manquant"),
  ],
  "appels-de-fonds-recouvrement": [
    v(ART["af-appel"], "bank", "sand", "Appel réparti", "48 lots · au tantième"),
    v(ART["af-encaissement"], "check", "sage", "Paiement reçu", "Lot A-12 · 1 065,20 MAD"),
    v(ART["af-recouvrement"], "sms", "tosca", "Relance envoyée", "Palier 2 · en votre nom"),
  ],
  "assemblees-generales": [
    v(ART["ag-avant"], "check", "sage", "Convocation tracée", "Envoi prouvé par destinataire"),
    v(ART["ag-pendant"], "assembly", "lilac", "Quorum atteint", "7 320 / 10 000 tantièmes"),
    v(ART["ag-apres"], "review", "sand", "PV distribué", "48 lots · sous 48 h"),
  ],
  "depenses-justificatifs": [
    v(ART["dj-saisie"], "review", "sand", "Facture photographiée", "Sur place · depuis la loge"),
    v(ART["dj-validation"], "check", "lilac", "2e validation requise", "Au-delà du seuil voté"),
    v(ART["dj-consultation"], "sms", "tosca", "Justificatif consulté", "Lot B-04 · facture d'ascenseur"),
  ],
  "application-residents": [
    v(ART["ar-compte"], "check", "sage", "Solde à jour", "Lot A-12 · quittance émise"),
    v(ART["ar-residence"], "review", "sand", "Comptes communs", "En lecture · 12 annexes"),
    v(ART["ar-incident"], "sms", "tosca", "Incident déclaré", "3 gestes · photo jointe"),
  ],
  "gardien-et-loge": [
    v(ART["gl-incidents"], "sms", "tosca", "Incident signalé", "Ascenseur · photo jointe"),
    v(ART["gl-rondes"], "check", "sage", "Ronde horodatée", "Relevé enregistré"),
    v(ART["gl-caisse"], "bank", "sand", "Petite caisse", "50,00 MAD · tracés"),
  ],
  "location-courte-duree": [
    v(ART["lc-declaration"], "check", "sage", "Séjour déclaré", "Dates · nombre d'occupants"),
    v(ART["lc-repartition"], "bank", "sand", "Clé d'usage appliquée", "Eau · déchets · gardiennage"),
    v(ART["lc-conformite"], "assembly", "lilac", "Clé votée en AG", "Inscrite au registre"),
  ],
  "multi-residences-cabinets": [
    v(ART["mr-pilotage"], "review", "sand", "Portefeuille trié", "Les urgences en haut"),
    v(ART["mr-equipe"], "check", "tosca", "Périmètre cloisonné", "1 gestionnaire · ses résidences"),
    v(ART["mr-cloture"], "review", "lilac", "Clôture contrôlée", "Même procédure par mandat"),
  ],
  "pour-syndic-benevole": [
    v(ART["sb-soir"], "check", "sage", "Reprise terminée", "Lots et tantièmes importés"),
    v(ART["sb-annee"], "review", "sand", "12 annexes sur 12", "Issues de vos écritures"),
    v(ART["sb-janvier"], "assembly", "lilac", "PV généré", "À la clôture de la séance"),
  ],
  "pour-cabinet-syndic": [
    v(ART["cs-lundi"], "review", "sand", "Vue portefeuille", "Classée par urgence"),
    v(ART["cs-appels"], "sms", "tosca", "Réponse déjà visible", "Solde · quittances · justificatifs"),
    v(ART["cs-cloture"], "check", "lilac", "Contrôles avant clôture", "Bloquants, pas indicatifs"),
  ],
  "pour-promoteurs": [
    v(ART["pp-avant"], "review", "sand", "Copropriété créée", "Lots · tantièmes · clés de répartition"),
    v(ART["pp-remise"], "check", "sage", "Accès remis", "1 QR code par acquéreur"),
    v(ART["pp-passation"], "assembly", "lilac", "Syndic élu", "Transfert sans rupture"),
  ],
};
