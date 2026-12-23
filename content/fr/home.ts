import { ART, PAINTED } from "../scenes";
import type { SiteContent } from "../types";

export const home: SiteContent["home"] = {
  metaTitle: "SyndicUp — le logiciel de syndic qui peut prouver",
  metaDescription:
    "Les 12 annexes du Décret 2.23.700 générées automatiquement, chaque dépense avec sa facture, chaque assemblée avec son PV opposable. 30 jours avec vos propres données : si vous ne continuez pas, vous ne payez rien.",

  freeNote: "30 jours avec vos propres données, reprise faite par nous. Si vous ne continuez pas, vous ne payez rien.",

  heroEmailPlaceholder: "Votre e-mail professionnel",
  heroEmailLabel: "Votre e-mail",
  heroRegion: "Présentation du produit",

  ticker: {
    label: "Dans l'application",
    ariaLabel: "Ce que fait l'application SyndicUp",
    items: [
      { label: "Annexes du Décret 2.23.700", value: "les 12 générées automatiquement", href: "/comptabilite-annexes" },
      { label: "Appels de fonds", value: "répartis, envoyés et relancés automatiquement", href: "/appels-de-fonds-recouvrement" },
      { label: "Assemblées générales", value: "quorum en direct, votes en tantièmes, PV sous 48 h", href: "/assemblees-generales" },
      { label: "Dépenses", value: "aucune validée sans sa facture", href: "/depenses-justificatifs" },
      { label: "Copropriétaires", value: "solde, quittances et documents sur iOS, Android et web", href: "/application-residents" },
      { label: "Gardien", value: "incidents en photo, rondes et petite caisse, même sans réseau", href: "/gardien-et-loge" },
      { label: "Location courte durée", value: "charges ajustées aux logements loués", href: "/location-courte-duree" },
      { label: "Cabinets", value: "toutes vos résidences sur un seul tableau de bord", href: "/multi-residences-cabinets" },
      { label: "Langues", value: "français et arabe, de droite à gauche", href: "/application-residents" },
      { label: "Essai", value: "30 jours sur vos vraies données, sans engagement", href: "/demo" },
    ],
  },
  // Le ruban : une peinture par chiffre, dans l'ordre de `stats` — chacune précède le chiffre qu'elle raconte.
  statPhotos: [
    { image: ART["stat-annexes"].src, alt: ART["stat-annexes"].alt },
    { image: ART["stat-budget"].src, alt: ART["stat-budget"].alt },
    { image: ART["stat-pv"].src, alt: ART["stat-pv"].alt },
    { image: ART["stat-justif"].src, alt: ART["stat-justif"].alt },
    { image: ART["stat-langues"].src, alt: ART["stat-langues"].alt },
  ],
  stats: [
    { kicker: "CONFORMITÉ", value: "12/12", caption: "Annexes du décret générées" },
    { kicker: "TARIF", value: "1,5", unit: "%", caption: "Du budget d'une résidence de 48 lots" },
    { kicker: "GOUVERNANCE", value: "48", unit: "h", caption: "Pour distribuer le PV" },
    { kicker: "TRAÇABILITÉ", value: "100", unit: "%", caption: "Des dépenses justifiées" },
    { kicker: "LANGUES", value: "2", unit: "langues", caption: "Français et arabe, RTL réel" },
  ],

  video: {
    kicker: "UNE RÉCLAMATION, SUIVIE PAR DARI",
    title: "Saisi une fois, prouvé partout.",
    lede: "Un copropriétaire demande pourquoi il paie 89,88 MAD. Dari remonte jusqu'à la facture de l'ascenseur, saisie une seule fois, et la retrouve partout où elle compte : double validation, répartition aux tantièmes, Annexe 10, avis de chaque lot, PV d'AG.",
    name: "SyndicUp — saisi une fois, prouvé partout",
    description:
      "Une réclamation de copropriétaire suivie par Dari, l'assistant SyndicUp : la facture d'ascenseur saisie une seule fois, sa double validation, la répartition aux tantièmes, l'Annexe 10 du Décret 2.23.700, l'avis de chaque lot et le PV d'assemblée générale.",
  },

  pillarsKicker: "UNE PLATEFORME, TOUTE LA COPROPRIÉTÉ",
  pillarsTitle: "Conformité, traçabilité, transparence.",
  pillarsLede:
    "4 briques qui produisent la preuve dont votre assemblée a besoin. Chacune alimente les autres.",
  pillars: [
    {
      mockup: "annexe-mini",
      illustration: "pillar-annexes",
      chips: [
        { icon: "review", tone: "sand", title: "12 annexes sur 12", meta: "Exercice 2026 · PDF horodatés" },
        { icon: "check", tone: "sage", title: "Écart d'arrondi attribué", meta: "48 lots · 10 000 tantièmes" },
      ],
      tone: "mist",
      title: "Comptabilité conforme, annexes générées",
      desc: "Les 12 annexes du décret sortent de vos écritures, pas d'une ressaisie la veille de l'AG.",
      points: [
        "Répartition aux tantièmes, écart d'arrondi attribué",
        "Contrôles bloquants avant clôture d'exercice",
        "PDF horodatés, FR et AR",
      ],
      link: { href: "/comptabilite-annexes", label: "La comptabilité" },
    },
    {
      mockup: "appels-rows",
      illustration: "pillar-appels",
      chips: [
        { icon: "check", tone: "sage", title: "Paiement reçu", meta: "Lot A-12 · 1 065,20 MAD" },
        { icon: "sms", tone: "tosca", title: "Relance envoyée", meta: "Palier 1 · en votre nom" },
      ],
      tone: "sand",
      title: "Appels de fonds encaissés, impayés relancés",
      desc: "Le recouvrement démarre seul, par paliers, en votre nom — sans que vous ayez à téléphoner à un voisin.",
      points: [
        "Paiement en ligne, virement lettré, espèces tracées",
        "Quittances numérotées, émises automatiquement",
        "Échéancier négocié et dossier de mise en demeure",
      ],
      link: { href: "/appels-de-fonds-recouvrement", label: "Appels de fonds" },
    },
    {
      mockup: "vote",
      illustration: "pillar-ag",
      chips: [
        { icon: "assembly", tone: "lilac", title: "Quorum atteint", meta: "7 320 / 10 000 tantièmes" },
        { icon: "review", tone: "sand", title: "PV généré", meta: "À la clôture de la séance" },
      ],
      tone: "lilac",
      title: "Assemblées tenues, PV opposable",
      desc: "Convocation prouvable, quorum calculé, votes en tantièmes, procès-verbal généré à la clôture de la séance.",
      points: [
        "Délai de convocation contrôlé, envoi tracé par destinataire",
        "Pouvoirs plafonnés, feuille de présence numérique",
        "PV distribué à tous sous 48 heures",
      ],
      link: { href: "/assemblees-generales", label: "Assemblées générales" },
    },
    {
      mockup: "phone-resident",
      illustration: "pillar-residents",
      chips: [
        { icon: "check", tone: "sage", title: "Quittance émise", meta: "Lot B-04 · à jour" },
        { icon: "sms", tone: "tosca", title: "Incident déclaré", meta: "Ascenseur · photo jointe" },
      ],
      tone: "tosca",
      title: "Copropriétaires informés, gardien équipé",
      desc: "Chacun voit ce qui le concerne depuis son téléphone. Le gardien saisit les incidents et les factures sur place.",
      points: [
        "Solde, quittances, justificatifs des charges communes",
        "Incident déclaré en photo, escalade automatique",
        "Accès par invitation, Face ID ou empreinte sur mobile",
      ],
      link: { href: "/application-residents", label: "Application résidents" },
    },
  ],

  hero: {
    eyebrow: "Conçu pour la sérénité",
    h1Before: "Vos copropriétaires ont",
    h1Accent: "la réponse",
    h1After: "avant même de s'énerver.",
    lede: "SyndicUp donne une mémoire à votre résidence : chaque paiement, chaque dépense, chaque décision d'AG est tracée, et Dari répond aux copropriétaires à toute heure.",
    cta: "Réserver une démo",
    film: {
      // v5 (23 déc. 2026) : la résidence vue en coupe — le produit raconté en une image.
      // Boucle sans couture (la dernière image est la première).
      mp4: "/media/v2/fold-residence-v5.mp4",
      poster: "/media/v2/fold-residence-v5-poster.jpg",
      animAvif: "/media/v2/fold-residence-v5-anim.avif",
      animWebp: "/media/v2/fold-residence-v5-anim.webp",
      label:
        "Une résidence vue en coupe, comme une maison de poupée : une copropriétaire paie depuis son canapé, l'assemblée vote à main levée, la gestionnaire tient le registre, le gardien photographie une fuite près de l'ascenseur, un jeune couple emménage, un voisin lit sa réponse sur son téléphone. Un même ruban vert traverse toutes les pièces et dépose chaque geste — une enveloppe, un reçu, une clé, un vote — dans le registre que Dari, l'assistant SyndicUp, tamponne.",
    },
    // Les mêmes chiffres que les maquettes et la boucle « Saisi une fois » (résidence de démonstration).
    chips: [
      { icon: "check", tone: "sage", title: "Paiement reçu", meta: "Lot A-12 · 1 065,20 MAD" },
      { icon: "sms", tone: "tosca", title: "Dari a répondu", meta: "B-04 · pourquoi 89,88 MAD ?" },
      { icon: "review", tone: "sand", title: "Annexe 10 générée", meta: "48 lots · 10 000 tantièmes" },
      { icon: "assembly", tone: "lilac", title: "Vote clos, PV généré", meta: "Quorum 7 320 / 10 000" },
    ],
  },

  heroSlides: [
    {
      eyebrow: "Logiciel de syndic marocain · FR & AR",
      h1Before: "Le logiciel de syndic pour la copropriété",
      h1Accent: "qui peut prouver",
      lede: "Les 12 annexes du Décret 2.23.700 générées automatiquement, chaque dépense avec sa facture, chaque assemblée avec son PV opposable.",
      question: "Où en est ma copropriété, ce matin ?",
      image: PAINTED.benevole.src,
      imageAlt: "Tableau de bord du syndic : trésorerie, impayés, lots, incidents et les 12 annexes prêtes",
      cards: [
        {
          kicker: "RÉS. AL AMAL · SEMAINE 37",
          title: "À faire cette semaine",
          tone: "sage",
          rows: [
            { label: "Convoquer l'AG ordinaire", meta: "Délai légal : 6 jours", badge: "Urgent", badgeTone: "danger" },
            { label: "Valider 2 dépenses", meta: "Ascenseur, plomberie", badge: "À valider", badgeTone: "warn" },
            { label: "3 relances d'impayés", meta: "Parties hier, automatiquement", badge: "Auto", badgeTone: "neutral" },
            { label: "Annexes 2026", meta: "12 / 12 générées", badge: "Prêt", badgeTone: "ok" },
          ],
          footer: { label: "Trésorerie au 8 sept.", value: "184 320 MAD" },
        },
        {
          kicker: "48 LOTS · ÉCHÉANCE 30 SEPT.",
          title: "Appels de fonds · T3 2026",
          tone: "sand",
          rows: [
            { label: "Lot A-12 · M. Bennani", meta: "Payé le 4 sept.", value: "1 065,20 MAD", badge: "Payé", badgeTone: "ok" },
            { label: "Lot B-04 · Mme Alaoui", meta: "Relance 2 envoyée", value: "1 165,05 MAD", badge: "Relance", badgeTone: "warn" },
            { label: "Lot C-07 · SCI Yasmine", meta: "Prélèvement programmé", value: "980,00 MAD", badge: "Prévu", badgeTone: "neutral" },
          ],
          footer: { label: "Encaissé", value: "41 / 48 lots · 86 %" },
        },
      ],
    },
    {
      eyebrow: "Annexes du Décret 2.23.700",
      h1Before: "Les 12 annexes de l'exercice,",
      h1Accent: "générées sans ressaisie",
      lede: "Elles se génèrent depuis vos écritures, réparties aux tantièmes au centime, avec le détail du calcul par lot et le justificatif derrière chaque ligne.",
      question: "Puis-je sortir les 12 annexes sans les ressaisir ?",
      image: PAINTED.annexes.src,
      imageAlt: "Annexe 10 générée : charges par lot, tantièmes et quote-part, total 332 815,00 MAD",
      cards: [
        {
          kicker: "DÉCRET 2.23.700 · 12 DOCUMENTS",
          title: "Annexes de l'exercice 2026",
          tone: "tosca",
          rows: [
            { label: "Annexe 3 · Budget prévisionnel", meta: "Adopté en AG du 12 mars", badge: "Généré", badgeTone: "ok" },
            { label: "Annexe 7 · État des impayés", meta: "Arrêté au 31 août", badge: "Généré", badgeTone: "ok" },
            { label: "Annexe 10 · Charges par lot", meta: "48 lots · 10 000 tantièmes", badge: "Généré", badgeTone: "ok" },
            { label: "Annexe 12 · Trésorerie", meta: "Rapprochée avec la banque", badge: "Généré", badgeTone: "ok" },
          ],
          footer: { label: "Avancement", value: "12 / 12 prêtes" },
        },
        {
          kicker: "CLÉ : TANTIÈMES GÉNÉRAUX",
          title: "Répartition · Annexe 10",
          tone: "sage",
          rows: [
            { label: "Lot A-12", meta: "128 / 10 000", value: "4 260,80 MAD" },
            { label: "Lot A-13", meta: "96 / 10 000", value: "3 195,60 MAD" },
            { label: "Lot B-04", meta: "140 / 10 000", value: "4 660,25 MAD" },
            { label: "Lot B-05", meta: "112 / 10 000", value: "3 728,20 MAD" },
          ],
          footer: { label: "Total réparti", value: "332 815,00 MAD" },
        },
      ],
    },
    {
      eyebrow: "Dépenses et justificatifs",
      h1Before: "Aucune dépense",
      h1Accent: "sans sa facture",
      lede: "La dépense sans justificatif reste bloquée dans la file de validation jusqu'à ce que la pièce soit jointe. Le blocage est le produit, pas un bug.",
      question: "Une dépense peut-elle passer sans sa facture ?",
      image: PAINTED.cloture.src,
      imageAlt: "File de validation : une dépense à valider, une validée, une bloquée faute de justificatif",
      cards: [
        {
          kicker: "3 DÉPENSES · 2 À TRAITER",
          title: "File de validation",
          tone: "sand",
          rows: [
            { label: "Ascenseur · Schindler Maroc", meta: "Facture n° 2026-0412 jointe", value: "18 400,00 MAD", badge: "À valider", badgeTone: "warn" },
            { label: "Plomberie · Ets Rahmani", meta: "Devis signé + facture", value: "3 250,00 MAD", badge: "Validée", badgeTone: "ok" },
            { label: "Fournitures · sans facture", meta: "Pièce manquante", value: "640,00 MAD", badge: "Bloquée", badgeTone: "danger" },
          ],
          footer: { label: "Justifiées", value: "2 / 3 · 21 650,00 MAD" },
        },
        {
          kicker: "FACTURE 2026-0412 · PDF",
          title: "Pièce jointe",
          tone: "lilac",
          rows: [
            { label: "Fournisseur", value: "Schindler Maroc" },
            { label: "Date de facture", value: "3 sept. 2026" },
            { label: "Montant TTC", value: "18 400,00 MAD" },
            { label: "Écriture liée", value: "n° 1 284 · Ascenseur" },
          ],
          footer: { label: "Contrôle", value: "Montant = facture" },
        },
      ],
    },
    {
      eyebrow: "Assemblées générales",
      h1Before: "Une assemblée qui tient",
      h1Accent: "devant toute contestation",
      lede: "Quorum calculé en tantièmes, majorité affichée avant le vote, procès-verbal généré à la clôture de la séance et distribué à tous sous 48 heures.",
      question: "Mon PV tiendra-t-il devant une contestation ?",
      image: PAINTED.ag.src,
      imageAlt: "Vote du point 3 en assemblée : pour, contre, abstention, quorum atteint, PV généré",
      cards: [
        {
          kicker: "CONVOCATION · J-6",
          title: "AG ordinaire · 14 sept. 2026",
          tone: "lilac",
          rows: [
            { label: "Convocations envoyées", meta: "48 / 48 · e-mail + courrier", badge: "Tracé", badgeTone: "ok" },
            { label: "Pouvoirs reçus", meta: "9 · plafond respecté", badge: "OK", badgeTone: "ok" },
            { label: "Feuille de présence", meta: "Signature numérique", badge: "Prête", badgeTone: "neutral" },
          ],
          footer: { label: "Quorum requis", value: "5 001 / 10 000 tantièmes" },
        },
        {
          kicker: "MAJORITÉ ART. 20 · ABSOLUE",
          title: "Point 3 · Ravalement de façade",
          tone: "sage",
          rows: [
            { label: "Pour", meta: "31 lots", value: "6 420 tantièmes", badge: "Majorité", badgeTone: "ok" },
            { label: "Contre", meta: "8 lots", value: "1 180 tantièmes" },
            { label: "Abstention", meta: "4 lots", value: "540 tantièmes" },
          ],
          footer: { label: "Résultat", value: "Adopté · PV sous 48 h" },
        },
      ],
    },
    {
      eyebrow: "Application résidents",
      h1Before: "Le copropriétaire voit",
      h1Accent: "tout ce qui le concerne",
      lede: "Son solde, ses quittances, ses incidents et les justificatifs des charges communes, depuis son téléphone. En français ou en arabe.",
      question: "Que voit le copropriétaire depuis son téléphone ?",
      image: PAINTED.resident.src,
      imageAlt: "Espace résident : solde à jour, annexes prêtes, justificatifs et maintenance en cours",
      cards: [
        {
          kicker: "M. BENNANI · CONNECTÉ PAR FACE ID",
          title: "Espace résident · Lot A-12",
          tone: "tosca",
          rows: [
            { label: "Solde du compte", meta: "À jour au 8 sept.", value: "0,00 MAD", badge: "À jour", badgeTone: "ok" },
            { label: "Quittance T3 2026", meta: "Téléchargée le 4 sept.", badge: "PDF", badgeTone: "neutral" },
            { label: "Fuite parking −1", meta: "Déclarée en photo · il y a 2 j", badge: "En cours", badgeTone: "warn" },
          ],
          footer: { label: "Quote-part 2026", value: "4 260,80 MAD" },
        },
        {
          kicker: "PARTIES COMMUNES · 2026",
          title: "Justificatifs des charges",
          tone: "sand",
          rows: [
            { label: "Ascenseur", meta: "Contrat annuel", value: "42 000,00 MAD" },
            { label: "Nettoyage", meta: "12 factures", value: "36 000,00 MAD" },
            { label: "Eau · parties communes", meta: "Relevés mensuels", value: "9 840,00 MAD" },
          ],
          footer: { label: "Ouvert aux résidents", value: "Chaque facture consultable" },
        },
      ],
    },
  ],

  conformityKicker: "CONFORMITÉ INTÉGRÉE",
  conformityTitle: "La preuve n'est pas une option qu'on active.",
  conformityLede:
    "3 mécanismes tournent en permanence sous le produit. Ce sont eux qui font qu'en janvier, il n'y a rien à reconstituer.",
  conformity: [
    {
      tag: "CONTRÔLES BLOQUANTS",
      title: "L'exercice refuse de se clôturer s'il n'est pas juste",
      desc: "Dépense sans pièce, solde qui ne boucle pas : la clôture s'arrête et vous dit où, avant que les annexes ne sortent.",
      mockup: "validation",
      illustration: "conformity-validation",
    },
    {
      tag: "JOURNAL INALTÉRABLE",
      title: "Une correction s'ajoute, elle n'efface pas",
      desc: "Aucune ligne n'est modifiée ni supprimée : corriger, c'est écrire une ligne nouvelle, horodatée, liée à la précédente.",
      mockup: "vote",
      illustration: "conformity-vote",
    },
    {
      tag: "ARITHMÉTIQUE AU CENTIME",
      title: "L'écart d'arrondi est attribué, pas perdu",
      desc: "La répartition aux tantièmes laisse toujours quelques centimes : ils sont calculés, attribués selon une règle stable, et visibles dans l'annexe.",
      mockup: "annexe",
      illustration: "conformity-annexe",
    },
  ],

  whyKicker: "POURQUOI SYNDICUP",
  whyTitle: "Pourquoi SyndicUp ?",
  whyLede:
    "3 raisons qui ne dépendent pas de notre discours commercial, et que vous pouvez vérifier par vous-même, en 20 minutes de démonstration.",
  why: [
    {
      icon: "shield",
      illustration: "why-proof",
      tone: "sage",
      title: "Conforme par construction",
      desc: "Les 12 annexes du Décret 2.23.700 sortent de vos écritures. Pas un module en option, pas une exportation à retravailler : le produit ne sait pas fonctionner autrement.",
    },
    {
      icon: "lock",
      illustration: "why-morocco",
      tone: "tosca",
      title: "Cloisonné et traçable",
      desc: "Le cloisonnement entre copropriétés est appliqué dans l'application et dans la base. Chaque action financière est horodatée avec son auteur, et l'historique ne s'efface pas.",
    },
    {
      icon: "layers",
      illustration: "why-support",
      tone: "sand",
      title: "Un prix public, voté une fois",
      desc: "30 jours avec vos propres données, reprise faite par nous. Puis un tarif par lot et par mois, TTC, affiché publiquement — 1 à 3 % du budget d'une résidence, facturé à la copropriété et voté en AG.",
    },
  ],

  citiesKicker: "NOS VILLES",
  citiesTitle: "Nés là où la copropriété déborde.",
  citiesLede:
    "Casablanca, Rabat, Marrakech, Tanger : les mêmes problèmes de syndic, chacun avec son accent. Nous les avons vus de près avant d'écrire une ligne de code.",
  cities: [
    {
      city: "Casablanca",
      theme: "Les grandes résidences",
      problem: "100 lots et plus, des impayés qui passent d'un exercice à l'autre, et une AG où personne ne croit les chiffres.",
      answer: "Relances graduées en votre nom, chaque dirham relié à sa pièce.",
      href: "/appels-de-fonds-recouvrement",
      linkLabel: "Recouvrement",
      image: PAINTED.casablanca.src,
      alt: PAINTED.casablanca.alt,
    },
    {
      city: "Rabat",
      theme: "Les comptes à mettre au décret",
      problem: "Des résidences tenues sur un cahier ou un tableur, qui doivent rendre leurs comptes conformes au Décret 2.23.700.",
      answer: "Nous reprenons votre fichier ; les 12 annexes sortent à chaque clôture.",
      href: "/comptabilite-annexes",
      linkLabel: "Comptabilité et annexes",
      image: PAINTED.rabat.src,
      alt: PAINTED.rabat.alt,
    },
    {
      city: "Marrakech",
      theme: "La location courte durée",
      problem: "Des occupants qui changent chaque semaine, et des charges d'eau et de déchets que personne ne recalcule.",
      answer: "Séjours déclarés, quote-part recalculée, registre des occupants à jour.",
      href: "/location-courte-duree",
      linkLabel: "Location courte durée",
      image: PAINTED.marrakech.src,
      alt: PAINTED.marrakech.alt,
    },
    {
      city: "Tanger",
      theme: "Les résidences neuves",
      problem: "Une ville qui construit vite, et des acquéreurs qui appellent encore le promoteur pour la copropriété.",
      answer: "Copropriété installée avant la remise des clés, acquéreurs invités avec leurs clés.",
      href: "/pour-promoteurs",
      linkLabel: "Pour les promoteurs",
      image: PAINTED.tanger.src,
      alt: PAINTED.tanger.alt,
    },
  ],

  placeKicker: "CASABLANCA · RABAT · MARRAKECH · TANGER",
  placeTitle: "Pensé au Maroc, pour les copropriétés d'ici.",
  placeBody:
    "Le Décret 2.23.700, les AG en 2 langues, les charges en dirhams, les fournisseurs du quartier : SyndicUp n'est pas un logiciel étranger adapté. Il est né dans un immeuble de 48 lots à Casablanca, et il est construit avec ceux qui gèrent.",
  placeImage: ART["band-maroc"].src,
  placeImageAlt: ART["band-maroc"].alt,
  placeCta: "Notre histoire",

  trustKicker: "CONFIANCE",
  trustTitle: "Les comptes d'une copropriété ne sortent jamais de sa copropriété.",
  trustBody:
    "Une plateforme de gestion tient les chiffres de centaines de familles. Elle se construit comme une banque : isolée, chiffrée, et vérifiable.",
  trustCta: "Comment nous protégeons vos données",
  trustImage: ART.trust.src,
  trustImageAlt: ART.trust.alt,
  trust: [
    { icon: "server", k: "Hébergement", v: "Francfort, Union européenne", desc: "Application et base de données dans le même centre ; sauvegardes restaurées pour de vrai, pas seulement prises." },
    { icon: "lock", k: "Chiffrement", v: "En transit et au repos", desc: "TLS partout ; chaque facture servie par un lien signé, à durée limitée." },
    { icon: "split", k: "Cloisonnement", v: "Application + base (RLS)", desc: "Une requête ne franchit pas la frontière d'une résidence, même en cas de bug." },
    { icon: "shield", k: "CNDP", v: "Traitement déclaré", desc: "Vos données personnelles, déclarées et traitées pour la seule gestion de la copropriété." },
  ],

  portfolioKicker: "BÂTI POUR VOTRE SITUATION",
  portfolioTitle: "Bâti pour votre portefeuille.",
  portfolioLede:
    "Un immeuble tenu le soir, un cabinet de 50 mandats, une résidence neuve à livrer : ce n'est pas le même métier, ce n'est pas le même écran.",
  portfolio: [
    {
      href: "/pour-syndic-benevole",
      image: ART["folio-benevole"].src,
      imageAlt: ART["folio-benevole"].alt,
      title: "Syndic bénévole",
    },
    {
      href: "/pour-cabinet-syndic",
      image: ART["folio-cabinet"].src,
      imageAlt: ART["folio-cabinet"].alt,
      title: "Cabinet de syndic",
    },
    {
      href: "/pour-promoteurs",
      image: ART["folio-promoteur"].src,
      imageAlt: ART["folio-promoteur"].alt,
      title: "Promoteurs",
    },
    {
      href: "/multi-residences-cabinets",
      image: ART["folio-multi"].src,
      imageAlt: ART["folio-multi"].alt,
      title: "Multi-résidences",
    },
    {
      href: "/location-courte-duree",
      image: ART["folio-lcd"].src,
      imageAlt: ART["folio-lcd"].alt,
      title: "Location courte durée",
    },
  ],
  portfolioPrev: "Carte précédente",
  portfolioNext: "Carte suivante",
  portfolioSlide: "Carte",

  rolesKicker: "PAR RÔLE",
  rolesTitle: "Le même immeuble, 4 métiers.",
  roles: [
    {
      tab: "Syndic bénévole",
      line: "Vous gérez votre immeuble le soir, après votre vrai travail. Le produit doit faire le travail comptable à votre place.",
      points: [
        "30 jours avec vos données, puis à partir de 99 MAD par mois pour tout l'immeuble.",
        "Les annexes sortent de vos écritures, vous ne les rédigez pas.",
        "Les relances d'impayés partent seules, en votre nom.",
      ],
      cta: { href: "/pour-syndic-benevole", label: "Landing syndic bénévole" },
      mockup: "syndic-todo",
      illustration: "role-benevole",
    },
    {
      tab: "Cabinet",
      line: "10, 50, 100 résidences sous mandat. Vous avez besoin d'un tableau de bord de portefeuille et d'une clôture qui ne prend pas 3 semaines.",
      points: [
        "Un écran pour tout le portefeuille, alertes par résidence.",
        "Rôles et permissions par gestionnaire, journal d'audit complet.",
        "Clôture d'exercice standardisée, mandat par mandat.",
      ],
      cta: { href: "/pour-cabinet-syndic", label: "Landing cabinet de syndic" },
      mockup: "cabinet-portfolio",
      illustration: "role-cabinet",
    },
    {
      tab: "Copropriétaire",
      line: "Vous payez des charges. Vous voulez savoir combien, pourquoi, et depuis quand — sans appeler le syndic.",
      points: [
        "Votre solde, vos quittances, votre historique.",
        "Les comptes de la résidence, en lecture.",
        "Un incident déclaré avec photo, suivi jusqu'à la clôture.",
      ],
      cta: { href: "/application-residents", label: "L'application résidents" },
      mockup: "phone-resident",
      illustration: "role-resident",
    },
    {
      tab: "Gardien",
      line: "Vous êtes sur place. Votre outil doit tenir dans une main, marcher au sous-sol, et parler arabe.",
      points: [
        "Incident déclaré en photo, sans saisie.",
        "Rondes et relevés horodatés.",
        "Petite caisse de la loge, justificatifs photographiés.",
      ],
      cta: { href: "/gardien-et-loge", label: "Gardien & loge" },
      mockup: "gardien-tiles",
      illustration: "role-gardien",
    },
  ],

  /* « En situation » : 4 films de 15 s, un par métier. Mises en scène, jamais des
     témoignages (cf. « Nous n'affichons aucun chiffre que nous ne pouvons pas
     prouver »). Sous-titres calés sur la voix, à la demi-seconde. */
  stories: {
    kicker: "EN SITUATION",
    title: "8 scènes d'immeubles ordinaires.",
    lede: "Une charge qu'on ne comprend pas, un paiement depuis le palier, des clés à remettre, une fuite. 15 secondes chacune, là où ça se passe : en français, en darija, en anglais ou en espagnol.",
    all: "Toutes",
    prev: "Films précédents",
    next: "Films suivants",
    subtitled: "sous-titré en français",
    note: "Mises en scène : personnages et images générés par IA. Ce ne sont pas des témoignages de clients.",
    soundOn: "Activer le son",
    soundOff: "Couper le son",
    play: "Lire le film",
    pause: "Mettre en pause",
    close: "Fermer",
    seek: "Position dans le film",
    items: [
      {
        id: "copro",
        lang: "Français",
        mp4: "/media/v2/film-copro-v1.mp4",
        poster: "/media/v2/film-copro-v1.jpg",
        duration: 15,
        role: "Copropriétaire",
        place: "Hall de l'immeuble",
        title: "« Pourquoi ce montant ? »",
        captionStyle: "box",
        captions: [
          { from: 0.1, to: 1.9, text: "Encore l'ascenseur…" },
          { from: 2.1, to: 4.0, text: "Et pourquoi ce montant, d'abord ?" },
          { from: 5.6, to: 7.0, text: "Attends, je regarde." },
          { from: 9.1, to: 10.0, text: "Ah, voilà." },
          { from: 10.0, to: 11.8, text: "Ma quote-part, la facture… tout est là." },
          { from: 12.1, to: 14.9, text: "Bon. Même pas besoin d'appeler le syndic." },
        ],
        proof: { label: "LOT B-04 · APPEL ASCENSEUR", value: "214 / 10 000 tantièmes → 89,88 MAD" },
        href: "/application-residents",
        linkLabel: "L'application résidents",
      },
      {
        id: "paiement",
        lang: "Darija",
        mp4: "/media/v2/film-paiement-v2.mp4",
        poster: "/media/v2/film-paiement-v1.jpg",
        duration: 15,
        role: "Copropriétaire",
        place: "Palier de l'immeuble",
        title: "Payé depuis le palier.",
        captionStyle: "bold",
        // Sous-titres français d'un film parlé en darija ; calés sur la voix.
        captions: [
          { from: 0.3, to: 2.0, text: "J'ai payé le syndic de ce mois." },
          { from: 3.9, to: 5.5, text: "Depuis le téléphone, debout ici." },
          { from: 7.3, to: 8.8, text: "Et la quittance vient d'arriver." },
          { from: 10.7, to: 12.9, text: "Plus personne ne me dira que je n'ai pas payé." },
        ],
        proof: { label: "LOT A-12 · PAIEMENT EN LIGNE", value: "1 065,20 MAD → quittance émise" },
        href: "/appels-de-fonds-recouvrement",
        linkLabel: "Appels de fonds",
      },
      {
        id: "hote",
        lang: "English",
        mp4: "/media/v2/film-hote-v2.mp4",
        poster: "/media/v2/film-hote-v1.jpg",
        duration: 15,
        role: "Propriétaire, location courte durée",
        place: "Marrakech, avant l'arrivée",
        title: "Le séjour déclaré avant les valises.",
        captionStyle: "mono",
        // Sous-titres français d'un film parlé en english ; calés sur la voix.
        captions: [
          { from: 0.3, to: 1.8, text: "Les voyageurs arrivent à 16 h." },
          { from: 3.9, to: 6.5, text: "Le séjour est déjà déclaré : l'immeuble sait qui arrive." },
          { from: 7.2, to: 9.5, text: "L'eau et les déchets sont répartis sur leurs jours de présence." },
          { from: 11.3, to: 13.1, text: "Plus personne n'en débat en assemblée." },
        ],
        proof: { label: "CLÉ D'USAGE · VOTÉE EN AG", value: "Eau, déchets, gardiennage : appliqués aux séjours" },
        href: "/location-courte-duree",
        linkLabel: "Location courte durée",
      },
      {
        id: "benevole",
        lang: "Français",
        mp4: "/media/v2/film-benevole-v1.mp4",
        poster: "/media/v2/film-benevole-v1.jpg",
        duration: 15,
        role: "Syndic bénévole",
        place: "Cuisine, 21 h",
        title: "12 annexes, et le dîner à l'heure.",
        captionStyle: "lime",
        captions: [
          { from: 0.1, to: 2.4, text: "12 annexes à rendre avant l'assemblée." },
          { from: 3.3, to: 5.7, text: "D'habitude, c'est le tableur jusqu'à minuit." },
          { from: 7.0, to: 9.4, text: "Ah ! Là… elles sont déjà générées." },
          { from: 9.5, to: 10.7, text: "Les 12." },
          { from: 12.2, to: 14.9, text: "Bon. Je range le classeur, et je vais dîner." },
        ],
        proof: { label: "DÉCRET 2.23.700 · EXERCICE 2026", value: "12 / 12 annexes générées" },
        href: "/comptabilite-annexes",
        linkLabel: "Comptabilité & annexes",
      },
      {
        id: "cabinet",
        lang: "Darija",
        mp4: "/media/v2/film-cabinet-v2.mp4",
        poster: "/media/v2/film-cabinet-v2.jpg",
        duration: 15,
        role: "Gestionnaire de cabinet",
        place: "Bureau du cabinet",
        title: "40 immeubles, un seul écran.",
        captionStyle: "box",
        // Sous-titres français d'un film parlé en darija ; calés sur la voix de la v2
        // (retournée le 23 déc. 2026 : texte vocalisé, « ʿimāra » prononcé comme il faut).
        captions: [
          { from: 0.2, to: 2.1, text: "J'ai 40 immeubles." },
          { from: 3.7, to: 6.1, text: "Chacun avec ses propres comptes." },
          { from: 7.2, to: 10.1, text: "Celui qui n'a pas payé reçoit le rappel tout seul." },
          { from: 11.4, to: 14.2, text: "Et moi, je vois tout sur un seul écran." },
        ],
        proof: { label: "PORTEFEUILLE DU CABINET", value: "Comptes cloisonnés · relances automatiques" },
        href: "/pour-cabinet-syndic",
        linkLabel: "Pour les cabinets",
      },
      {
        id: "promoteur",
        lang: "Español",
        mp4: "/media/v2/film-promoteur-v1.mp4",
        poster: "/media/v2/film-promoteur-v1.jpg",
        duration: 15,
        role: "Promoteur",
        place: "Tanger, jour de livraison",
        title: "Les clés, et la copropriété avec.",
        captionStyle: "lime",
        // Sous-titres français d'un film parlé en español ; calés sur la voix.
        captions: [
          { from: 0.3, to: 1.7, text: "Aujourd'hui, on remet les clés." },
          { from: 3.7, to: 6.2, text: "Chaque acquéreur a déjà son accès sur son téléphone." },
          { from: 7.1, to: 9.3, text: "Ses charges, ses documents, tout." },
          { from: 11.3, to: 13.7, text: "La copropriété est en place avant qu'ils emménagent." },
        ],
        proof: { label: "REMISE DES CLÉS", value: "1 accès par acquéreur · lots et tantièmes chargés" },
        href: "/pour-promoteurs",
        linkLabel: "Pour les promoteurs",
      },
      {
        id: "ag",
        lang: "Français",
        mp4: "/media/v2/film-ag-v1.mp4",
        poster: "/media/v2/film-ag-v1.jpg",
        duration: 15,
        role: "Assemblée générale",
        place: "Salle commune",
        title: "Un vote sans compter les mains.",
        captionStyle: "bold",
        captions: [
          { from: 0.1, to: 2.1, text: "Là, on vote le ravalement de la façade." },
          { from: 3.6, to: 5.2, text: "Chacun sur son téléphone." },
          { from: 7.0, to: 9.6, text: "Le quorum se calcule tout seul, en tantièmes." },
          { from: 10.7, to: 13.2, text: "Et le procès-verbal sort à la fin de la séance." },
          { from: 13.3, to: 14.9, text: "Pas dans 3 semaines." },
        ],
        proof: { label: "POINT 3 · RAVALEMENT DE FAÇADE", value: "Quorum 7 320 / 10 000 · adopté" },
        href: "/assemblees-generales",
        linkLabel: "Assemblées générales",
      },
      {
        id: "gardien",
        lang: "Français",
        mp4: "/media/v2/film-gardien-v1.mp4",
        poster: "/media/v2/film-gardien-v1.jpg",
        duration: 15,
        role: "Gardien",
        place: "Sous-sol",
        title: "Une fuite, une photo, c'est parti.",
        captionStyle: "mono",
        captions: [
          { from: 0.2, to: 2.0, text: "Il y a une fuite au sous-sol," },
          { from: 2.2, to: 3.9, text: "à côté de l'ascenseur." },
          { from: 4.1, to: 5.4, text: "Je prends la photo…" },
          { from: 7.2, to: 9.4, text: "Voilà, c'est envoyé." },
          { from: 11.2, to: 13.3, text: "Le syndic l'a déjà sur son téléphone." },
          { from: 13.7, to: 14.95, text: "Et moi, je vois quand c'est réglé." },
        ],
        proof: { label: "INCIDENT · SOUS-SOL, ASCENSEUR", value: "Déclaré en photo · suivi jusqu'à sa clôture" },
        href: "/gardien-et-loge",
        linkLabel: "Gardien & loge",
      },
    ],
  },

  honestKicker: "PREUVE SOCIALE",
  honestTitle: "Nous n'affichons aucun chiffre que nous ne pouvons pas prouver.",
  honestBody:
    "Le pilote se termine en janvier 2027. Jusque-là, cette section reste vide : pas de « +10 000 immeubles », pas de logos que nous n'avons pas le droit d'afficher, pas de témoignage anonyme. Vous jugerez sur le produit, en démonstration.",
  honestCta: "Réserver une démo",
  honestPlaceholders: [
    "Résidences en production",
    "Jours de clôture d'exercice, en moyenne",
    "Taux de recouvrement constaté",
  ],
  honestPilot: {
    kicker: "PILOTE · TABLEAU DE MESURE",
    status: "En cours de mesure",
    start: "OCT. 2026",
    end: "JANV. 2027 · PUBLICATION",
    progress: 12,
    pending: "À PUBLIER",
    note: "Les 3 chiffres seront publiés ici, avec leur méthode de calcul, à la fin du pilote.",
  },

  ecosystemKicker: "ÉCOSYSTÈME",
  ecosystemTitle: "Se branche sur ce que vous utilisez déjà.",
  ecosystemNote:
    "Aucun changement de banque, aucun matériel à acheter, aucune formation de 3 jours.",
  ecosystem: [
    {
      logo: "/images/logos/whatsapp.svg",
      title: "WhatsApp",
      desc: "Convocations et relances sur le canal que tout le monde ouvre.",
    },
    {
      logo: "/images/logos/gmail.svg",
      title: "Gmail & e-mail",
      desc: "Convocations tracées, accusés de réception, pièces jointes.",
    },
    {
      logo: "/images/logos/microsoftexcel.svg",
      title: "Microsoft Excel",
      desc: "Import de votre historique, exports normalisés pour votre expert-comptable.",
    },
    {
      logo: "/images/logos/adobeacrobatreader.svg",
      title: "PDF",
      desc: "Annexes, quittances et PV générés en PDF horodatés.",
    },
    {
      logo: "/images/logos/appstore.svg",
      title: "App Store",
      desc: "Application résidents native sur iPhone et iPad.",
    },
    {
      logo: "/images/logos/googleplay.svg",
      title: "Google Play",
      desc: "Application résidents et gardien sur Android.",
    },
  ],
  ecosystemCta: "Voir les intégrations",

  pricingKicker: "TARIFS",
  pricingTitle: "9,90 MAD par appartement et par mois. 30 jours avec vos données avant.",
  pricingLink: "Page tarifs complète",
  pricingFeaturedBadge: "LE PLUS CHOISI",
  pricingCardCta: "Voir le détail",
  prices: [
    {
      name: "Essentiel",
      amount: "5,90",
      unit: "MAD / lot / mois · 5,00 au tarif fondateur",
      note: "Charges de moins de 250 MAD par lot et par mois. À partir de 99 MAD par mois. Import autonome inclus.",
    },
    {
      name: "Standard",
      amount: "9,90",
      unit: "MAD / lot / mois · 8,40 au tarif fondateur",
      note: "Charges de 250 à 600 MAD par lot et par mois. 48 lots → 475,20 MAD par mois, 403,20 au tarif fondateur.",
      featured: true,
    },
    {
      name: "Prestige",
      amount: "14,90",
      unit: "MAD / lot / mois · 12,60 au tarif fondateur",
      note: "Charges de plus de 600 MAD par lot et par mois. Paie du personnel et location courte durée incluses.",
    },
    {
      name: "Cabinet",
      amount: "3,90",
      unit: "MAD HT / lot / mois · puis 3,20 et 2,60",
      note: "Syndic professionnel. Dégressif par taille de portefeuille, contrat annuel, devis en 24 h.",
    },
  ],

  importKicker: "REPRISE DE DONNÉES",
  importTitle: "Envoyez votre Excel. On s'occupe du reste.",
  importBody:
    "Lots, tantièmes, propriétaires, soldes d'ouverture, historique des appels. Nous faisons la reprise pendant vos 30 jours, vous la validez ligne à ligne. Ensuite, 2 chemins : l'import autonome, inclus, ou la mise en service accompagnée par nous, offerte en facturation annuelle.",
  importPoints: [
    "Lots, tantièmes, propriétaires et soldes d'ouverture repris",
    "Vous validez ligne à ligne avant la mise en service",
    "Reprise faite par nous pendant les 30 jours ; import autonome inclus ensuite, accompagnée offerte en annuel",
  ],
  importCta: "Envoyer mon fichier",

  supportChat: {
    incoming: "Salam, je vous envoie le fichier Excel de la résidence 📎",
    outgoing: "Bien reçu ! Vous recevez la reprise à valider sous 48 h.",
    status: "Répond en général en moins d'une heure",
  },
  supportKicker: "ACCOMPAGNEMENT",
  supportTitle: "Un interlocuteur qui connaît votre résidence.",
  supportBody:
    "Pas un centre d'appels, pas un robot de chat. La même personne suit votre reprise, votre première clôture et votre première AG. En français ou en arabe, sur WhatsApp.",
  supportCta: "Nous écrire",
  timeline: [
    {
      when: "J+0",
      icon: "upload",
      title: "Vous envoyez votre fichier",
      desc: "Même incomplet, même avec un onglet par année. Sur WhatsApp ou par mail.",
    },
    {
      when: "J+2",
      icon: "review",
      title: "Nous vous rendons la reprise à valider",
      desc: "Lots, tantièmes, soldes d'ouverture. Vous vérifiez, vous corrigez, vous validez.",
    },
    {
      when: "J+3",
      icon: "building",
      title: "La copropriété est administrée",
      desc: "Copropriétaires invités par QR code, gardien équipé, premier appel de fonds prêt.",
    },
    {
      when: "AG",
      icon: "assembly",
      title: "Nous sommes là pour la première clôture",
      desc: "Avec la mise en service accompagnée : relecture des annexes avant diffusion, et disponibilité le jour de l'assemblée.",
      highlight: true,
    },
  ],

  faqTitle: "Questions fréquentes",
  faqLede:
    "Tout ce qu'un syndic, un cabinet ou un copropriétaire nous demande avant de commencer — rangé par sujet, avec le lien vers la page qui va plus loin.",
  faqSearchPlaceholder: "Rechercher une question : annexes, quorum, impayés, gardien…",
  faqNoResult: "Aucune question ne correspond. Posez-la nous directement, la réponse arrive sur WhatsApp.",
  faqStillTitle: "Votre question n'y est pas ?",
  faqStillBody:
    "Demandez à Dari, notre assistant : il répond tout de suite, en français ou en arabe. Pour un cas précis, l'équipe prend le relais sur WhatsApp.",
  faqStillCta: "Demander à Dari",
  faqStillWhatsapp: "Écrire à l'équipe",
  faqTabs: [
    {
      label: "Conformité & annexes",
      intro: "Le Décret 2.23.700, les 12 annexes, la clôture d'exercice.",
      items: [
        {
          q: "SyndicUp produit-il vraiment les 12 annexes du Décret 2.23.700 ?",
          a: "Oui. Elles sont générées depuis les écritures saisies pendant l'année — dépenses avec justificatifs, appels de fonds, encaissements, provisions. Rien n'est ressaisi en fin d'exercice, ce qui est précisément la raison pour laquelle un tableur ne suffit plus.",
          link: { href: "/comptabilite-annexes", label: "Comptabilité & annexes" },
        },
        {
          q: "À quoi sert chaque annexe, et qui la lit ?",
          a: "Budget prévisionnel, état des dépenses, état des impayés, répartition par lot, trésorerie… chaque état répond à une question précise d'un copropriétaire ou d'un contrôleur. Nous les avons expliquées une par une, avec un exemple chiffré.",
          link: { href: "/ressources/les-12-annexes-expliquees", label: "Les 12 annexes expliquées" },
        },
        {
          q: "Que se passe-t-il si une dépense n'a pas de facture ?",
          a: "Elle reste bloquée dans la file de validation. Elle n'entre pas en comptabilité, elle n'apparaît dans aucune annexe, et la clôture d'exercice refuse de se faire tant que la pièce manque. Le blocage est nominatif : vous savez quelle dépense, quel montant, qui l'a saisie.",
          link: { href: "/depenses-justificatifs", label: "Dépenses & justificatifs" },
        },
        {
          q: "Comment sont gérés les centimes d'arrondi dans la répartition ?",
          a: "La répartition aux tantièmes laisse presque toujours un écart de quelques centimes. Il est calculé, attribué selon une règle stable — au plus grand lot ou au dernier — et visible dans l'annexe. Le total boucle au centime, sur 48 lots comme sur 400.",
        },
        {
          q: "Puis-je corriger une écriture après coup ?",
          a: "Oui, mais jamais en l'effaçant. Une correction s'ajoute comme une ligne nouvelle, horodatée, liée à l'écriture d'origine. L'historique reste lisible, ce qui est exactement ce qu'un contrôleur ou un copropriétaire en contestation demande.",
        },
        {
          q: "Gérez-vous plusieurs clés de répartition ?",
          a: "Oui : charges générales, ascenseur, chauffage, cage d'escalier, parkings, lots commerciaux — chaque poste a sa clé, et un lot peut avoir plusieurs titulaires (indivision, usufruit, MRE).",
          link: { href: "/comptabilite-annexes", label: "Comptabilité & annexes" },
        },
        {
          q: "Que dois-je faire avant ma clôture d'exercice ?",
          a: "14 gestes, dans l'ordre : rapprochement bancaire, lettrage des appels, justificatifs manquants, provisions, convocation dans les délais… Nous en avons fait une checklist, et le produit la reprend comme contrôles bloquants.",
          link: { href: "/ressources/checklist-cloture-2026", label: "Checklist de clôture 2026" },
        },
      ],
    },
    {
      label: "Assemblées & votes",
      intro: "Convocation, quorum, pouvoirs, procès-verbal.",
      items: [
        {
          q: "Le PV d'assemblée générale est-il opposable ?",
          a: "Le PV est généré à la clôture de la séance, horodaté, avec la feuille de présence, les pouvoirs, et le détail des votes par tantièmes. Il est distribué à tous les copropriétaires dans les 48 heures et le délai de contestation court à partir de cette distribution, tracée.",
          link: { href: "/assemblees-generales", label: "Assemblées générales" },
        },
        {
          q: "Comment prouver que la convocation est partie dans les délais ?",
          a: "Chaque convocation est tracée par destinataire : date d'envoi, canal (e-mail, WhatsApp, courrier), accusé de réception quand il existe. Le délai légal est contrôlé avant l'envoi ; le produit refuse une convocation hors délai.",
          link: { href: "/ressources/modele-convocation-ag", label: "Modèle de convocation" },
        },
        {
          q: "Le quorum est-il calculé en tantièmes ou en têtes ?",
          a: "En tantièmes, et en direct : la feuille de présence se remplit à l'entrée, le quorum se recalcule à chaque arrivée, et la majorité requise pour chaque point s'affiche avant le vote — simple, absolue ou renforcée, selon ce que votre règlement prévoit.",
        },
        {
          q: "Comment sont gérés les pouvoirs ?",
          a: "Formulaire de pouvoir pré-rempli, plafond de mandats vérifié à la réception. Un mandataire ne peut pas dépasser le plafond fixé par votre copropriété, et le pouvoir apparaît nommément sur la feuille de présence et dans le PV.",
        },
        {
          q: "Qui fixe les taux, plafonds et délais ?",
          a: "Vous. Ce sont des paramètres de votre copropriété, votés en AG et confirmés par votre conseil juridique. Le produit les applique, il ne les décide pas et ne les invente pas.",
        },
        {
          q: "Un copropriétaire conteste le vote : que peut-il consulter ?",
          a: "Le PV, la feuille de présence, les pouvoirs et le détail du vote point par point, en tantièmes. Tout est horodaté et inaltérable. C'est une chaîne de preuve, pas un compte rendu.",
          link: { href: "/ressources/modele-pv-ag", label: "Modèle de procès-verbal" },
        },
      ],
    },
    {
      label: "Appels de fonds & impayés",
      intro: "Encaissement, quittances, relances, recouvrement.",
      items: [
        {
          q: "Comment un copropriétaire paie-t-il son appel de fonds ?",
          a: "Par virement avec une référence unique par appel, lettré automatiquement au relevé, ou en espèces tracées à la loge. La quittance numérotée sort seule dès que le paiement est rapproché.",
          link: { href: "/appels-de-fonds-recouvrement", label: "Appels de fonds & recouvrement" },
        },
        {
          q: "Comment fonctionnent les relances d'impayés ?",
          a: "Par paliers, automatiquement, en votre nom : rappel amical, relance formelle, dernier avis, puis dossier de mise en demeure constitué avec toutes les pièces, prêt pour l'avocat. Vous gardez la main sur l'escalade à chaque étape.",
        },
        {
          q: "Peut-on négocier un échéancier avec un copropriétaire en retard ?",
          a: "Oui. L'échéancier est saisi dans le produit, les échéances sont suivies, et la relance s'arrête tant qu'il est respecté. S'il ne l'est plus, l'escalade reprend là où elle s'était arrêtée.",
        },
        {
          q: "Comment sont traités les lots loués en courte durée ?",
          a: "Un appartement loué à la nuit consomme plus — ascenseur, eau, gardiennage. Le module documente les séjours déclarés, signale les écarts avec les constats du gardien, et répartit une quote-part qui le reflète. Il documente et répartit ; la décision d'autoriser ou d'interdire reste à l'AG.",
          link: { href: "/location-courte-duree", label: "Location courte durée" },
        },
      ],
    },
    {
      label: "Résidents & gardien",
      intro: "L'application des copropriétaires, la loge, les incidents.",
      items: [
        {
          q: "Les copropriétaires doivent-ils installer une application ?",
          a: "Non. L'application existe sur iOS et Android pour ceux qui la veulent, mais tout est accessible depuis un navigateur mobile, avec le même compte : e-mail et mot de passe, Face ID ou empreinte sur l'application.",
          link: { href: "/application-residents", label: "Application résidents" },
        },
        {
          q: "Que voit un copropriétaire depuis son téléphone ?",
          a: "Son solde, ses quittances, ses appels de fonds, ses incidents, et les justificatifs des charges communes — chaque facture consultable. Il ne voit jamais le solde ni les données des autres lots.",
        },
        {
          q: "Comment un incident est-il déclaré et suivi ?",
          a: "Photo, localisation dans l'immeuble, description facultative. L'incident est routé au gardien ou au prestataire, avec un niveau d'escalade qui monte tout seul si personne ne répond : gardien, syndic, conseil syndical.",
          link: { href: "/gardien-et-loge", label: "Gardien & loge" },
        },
        {
          q: "Que fait le gardien dans l'application ?",
          a: "4 gestes sur un écran de loge : déclarer un incident, saisir une dépense de petite caisse en photographiant la facture, relever un compteur, faire sa ronde. La facture est attachée avant que le montant n'existe en comptabilité.",
        },
        {
          q: "L'interface existe-t-elle en arabe ?",
          a: "Oui, en français et en arabe, avec une mise en page de droite à gauche réelle — pas une traduction posée sur une interface pensée pour le français. Les documents produits suivent la langue choisie.",
        },
      ],
    },
    {
      label: "Prix & mise en route",
      intro: "Essai, tarifs, reprise de données, démonstration.",
      items: [
        {
          q: "Y a-t-il un essai gratuit ?",
          a: "30 jours avec vos propres données. Nous faisons la reprise. Si vous ne continuez pas, vous ne payez rien. Ensuite, le tarif est public : 5,90, 9,90 ou 14,90 MAD par lot et par mois selon vos charges par lot, TTC — 5,00, 8,40 et 12,60 MAD avec la remise fondateur de 15 %.",
          link: { href: "/tarifs", label: "Tarifs" },
        },
        {
          q: "Puis-je reprendre mon fichier Excel existant ?",
          a: "Oui. Vous nous envoyez le fichier tel qu'il est — même incomplet, même avec un onglet par année. Nous faisons la reprise pendant vos 30 jours, vous la validez ligne à ligne. Ensuite, l'import autonome est inclus dans toutes les offres ; la mise en service accompagnée, faite par nous, est offerte en facturation annuelle — en mensuel, 990 MAD jusqu'à 60 lots, 1 990 MAD au-delà.",
        },
        {
          q: "Combien de temps prend la mise en service ?",
          a: "3 jours pour une copropriété simple : vous envoyez le fichier, nous vous rendons la reprise à valider sous 48 heures, et la résidence est administrée le lendemain. Pour un portefeuille de cabinet, nous procédons par vagues, à 490 MAD HT par résidence, offerte à partir de la 10e.",
        },
        {
          q: "Comment se passe la démonstration ?",
          a: "20 minutes, en visio ou au téléphone, sur une résidence de démonstration complète : comptabilité, annexes, AG passée avec son PV, incidents. Vous posez vos questions sur votre propre cas, et le récapitulatif arrive sur WhatsApp.",
          link: { href: "/demo", label: "Réserver une démo" },
        },
        {
          q: "Y a-t-il un engagement ?",
          a: "Aucun au-delà de la période facturée : l'année pour une copropriété, le contrat annuel pour un cabinet. L'export complet de vos données fait partie du produit et n'est jamais facturé.",
        },
        {
          q: "Je suis un cabinet avec plusieurs résidences : est-ce le même produit ?",
          a: "Oui, avec une vue portefeuille : toutes vos résidences sur un seul écran, un statut par résidence (clôture en retard, AG à convoquer, à jour), des permissions par gestionnaire, et des modèles de plan comptable et de clés réutilisables.",
          link: { href: "/multi-residences-cabinets", label: "Multi-résidences & cabinets" },
        },
        {
          q: "Je suis promoteur : que se passe-t-il à la livraison ?",
          a: "Vous livrez une copropriété déjà administrée : lots, tantièmes et propriétaires chargés, premier appel de fonds prêt, résidents invités. Vous vous épargnez 3 ans de réclamations.",
          link: { href: "/pour-promoteurs", label: "Pour promoteurs" },
        },
      ],
    },
    {
      label: "Données & sécurité",
      intro: "Hébergement, cloisonnement, permissions, réversibilité.",
      items: [
        {
          q: "Où sont hébergées les données ?",
          a: "Sur une infrastructure européenne, chiffrée en transit et au repos, avec un cloisonnement appliqué au niveau de la base de données : une requête ne peut pas franchir la frontière d'une copropriété, même en cas d'erreur applicative. Traitement déclaré à la CNDP.",
          link: { href: "/securite", label: "Sécurité" },
        },
        {
          q: "Qui peut voir quoi ?",
          a: "Les permissions sont attribuées par résidence et par rôle : syndic, conseil syndical, gardien, copropriétaire, locataire, lecture seule. Un locataire ne voit jamais les comptes ni les soldes des lots, et un gestionnaire n'accède pas au portefeuille d'un collègue.",
        },
        {
          q: "Chaque action est-elle tracée ?",
          a: "Oui. Horodatage et auteur sur chaque action financière ou probante : votes, notifications, paiements, changements de propriétaire. Ces lignes n'ont ni modification ni suppression.",
        },
        {
          q: "Puis-je récupérer mes données si je pars ?",
          a: "À tout moment, intégralement, sans négociation. L'export complet fait partie du produit et n'est jamais facturé — y compris les justificatifs attachés aux dépenses.",
        },
      ],
    },
  ],

};
