import { PAINTED, type Scene } from "../scenes";
import type { DetailSlug, HeroChip } from "../types";

/**
 * Le visuel de chaque étape des pages de détail, dans l'ordre des blocs : une
 * scène peinte (jamais celle du fold de la page, jamais deux fois la même sur
 * une page) et, posée dessus, la notification que le produit émet à cette
 * étape. Les chiffres sont ceux de la résidence de démonstration.
 */
type Visual = { scene: Scene; chip: HeroChip };

const v = (scene: Scene, icon: HeroChip["icon"], tone: HeroChip["tone"], title: string, meta: string): Visual => ({
  scene,
  chip: { icon, tone, title, meta },
});

export const detailVisuals: Record<DetailSlug, Visual[]> = {
  "comptabilite-annexes": [
    v(PAINTED.journal, "review", "sand", "Écriture enregistrée", "Pièce jointe · horodatée"),
    v(PAINTED.arrondi, "bank", "sage", "Répartition équilibrée", "10 000 tantièmes · écart attribué"),
    v(PAINTED.cloture, "review", "lilac", "Clôture bloquée", "1 justificatif manquant"),
  ],
  "appels-de-fonds-recouvrement": [
    v(PAINTED.arrondi, "bank", "sand", "Appel réparti", "48 lots · au tantième"),
    v(PAINTED.resident, "check", "sage", "Paiement reçu", "Lot A-12 · 1 065,20 MAD"),
    v(PAINTED.proof, "sms", "tosca", "Relance envoyée", "Palier 2 · en votre nom"),
  ],
  "assemblees-generales": [
    v(PAINTED.proof, "check", "sage", "Convocation tracée", "Envoi prouvé par destinataire"),
    v(PAINTED.prix, "assembly", "lilac", "Quorum atteint", "7 320 / 10 000 tantièmes"),
    v(PAINTED.appels, "review", "sand", "PV distribué", "48 lots · sous 48 h"),
  ],
  "depenses-justificatifs": [
    v(PAINTED.gardien, "review", "sand", "Facture photographiée", "Sur place · depuis la loge"),
    v(PAINTED.cloture, "check", "lilac", "2e validation requise", "Au-delà du seuil voté"),
    v(PAINTED.resident, "sms", "tosca", "Justificatif consulté", "Lot B-04 · facture d'ascenseur"),
  ],
  "application-residents": [
    v(PAINTED.appels, "check", "sage", "Solde à jour", "Lot A-12 · quittance émise"),
    v(PAINTED.annexes, "review", "sand", "Comptes communs", "En lecture · 12 annexes"),
    v(PAINTED.gardien, "sms", "tosca", "Incident déclaré", "3 gestes · photo jointe"),
  ],
  "gardien-et-loge": [
    v(PAINTED.residents, "sms", "tosca", "Incident signalé", "Ascenseur · photo jointe"),
    v(PAINTED.journal, "check", "sage", "Ronde horodatée", "Relevé enregistré"),
    v(PAINTED.prix, "bank", "sand", "Petite caisse", "50,00 MAD · tracés"),
  ],
  "location-courte-duree": [
    v(PAINTED.resident, "check", "sage", "Séjour déclaré", "Dates · nombre d'occupants"),
    v(PAINTED.arrondi, "bank", "sand", "Clé d'usage appliquée", "Eau · déchets · gardiennage"),
    v(PAINTED.ag, "assembly", "lilac", "Clé votée en AG", "Inscrite au registre"),
  ],
  "multi-residences-cabinets": [
    v(PAINTED.cabinet, "review", "sand", "Portefeuille trié", "Les urgences en haut"),
    v(PAINTED.securite, "check", "tosca", "Périmètre cloisonné", "1 gestionnaire · ses résidences"),
    v(PAINTED.cloture, "review", "lilac", "Clôture contrôlée", "Même procédure par mandat"),
  ],
  "pour-syndic-benevole": [
    v(PAINTED.import, "check", "sage", "Reprise terminée", "Lots et tantièmes importés"),
    v(PAINTED.annexes, "review", "sand", "12 annexes sur 12", "Issues de vos écritures"),
    v(PAINTED.ag, "assembly", "lilac", "PV généré", "À la clôture de la séance"),
  ],
  "pour-cabinet-syndic": [
    v(PAINTED.multi, "review", "sand", "Vue portefeuille", "Classée par urgence"),
    v(PAINTED.resident, "sms", "tosca", "Réponse déjà visible", "Solde · quittances · justificatifs"),
    v(PAINTED.cloture, "check", "lilac", "Contrôles avant clôture", "Bloquants, pas indicatifs"),
  ],
  "pour-promoteurs": [
    v(PAINTED.multi, "review", "sand", "Copropriété créée", "Lots · tantièmes · clés de répartition"),
    v(PAINTED.residents, "check", "sage", "Accès remis", "1 QR code par acquéreur"),
    v(PAINTED.ag, "assembly", "lilac", "Syndic élu", "Transfert sans rupture"),
  ],
};
