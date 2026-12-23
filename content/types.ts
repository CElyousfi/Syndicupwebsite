import type { IllustrationKey, Scene } from "@/content/scenes";

/**
 * Forme du contenu du site. `fr.ts` et `ar.ts` implémentent tous les deux
 * `SiteContent` : le compilateur refuse une traduction incomplète, ce qui est
 * la seule garantie fiable que les deux langues restent au même niveau.
 *
 * Les slugs d'URL ne sont PAS traduits — ce sont des identifiants de route,
 * partagés par /fr et /ar. Seul le texte change.
 */

export const DETAIL_SLUGS = [
  "comptabilite-annexes",
  "appels-de-fonds-recouvrement",
  "assemblees-generales",
  "depenses-justificatifs",
  "application-residents",
  "gardien-et-loge",
  "location-courte-duree",
  "multi-residences-cabinets",
  "pour-syndic-benevole",
  "pour-cabinet-syndic",
  "pour-promoteurs",
] as const;

/** Une ville couverte : sa photo, son problème de syndic, la réponse du produit. */
export type CityCard = {
  city: string;
  theme: string;
  problem: string;
  answer: string;
  href: string;
  linkLabel: string;
  /** L'affiche d'une ville peinte : elle tourne en boucle dans la carte. */
  image: string;
  alt: string;
};

export type DetailSlug = (typeof DETAIL_SLUGS)[number];

export const ARTICLE_SLUGS = [
  "guide-decret-2-23-700",
  "les-12-annexes-expliquees",
  "checklist-cloture-2026",
  "modele-convocation-ag",
  "modele-pv-ag",
] as const;

export type ArticleSlug = (typeof ARTICLE_SLUGS)[number];

/**
 * Identifiants d'icônes produit. Ce sont des clés, pas du texte : les deux
 * langues portent les mêmes valeurs.
 */
export type IconName =
  | "annexes"
  | "appels"
  | "ag"
  | "depenses"
  | "residents"
  | "gardien"
  | "lcd"
  | "multi"
  | "overview"
  | "benevole"
  | "cabinet"
  | "promoteur"
  | "shield"
  | "lock"
  | "layers"
  | "split";

/** Visuel d'un bloc : une photo du dossier public, ou une maquette produit. */
export type MockupKind =
  | "dashboard"
  | "annexe"
  | "validation"
  | "phone-resident"
  | "vote"
  | "syndic-todo"
  | "cabinet-portfolio"
  | "gardien-tiles"
  | "appels-rows"
  | "annexe-mini";

export interface Link {
  href: string;
  label: string;
}

export interface RelatedCard {
  href: string;
  title: string;
  desc: string;
}

export interface Stat {
  kicker: string;
  /** Le grand chiffre. */
  value: string;
  /** Unité ou suffixe posé en petit à côté du chiffre : « MAD », « /an ». */
  unit?: string;
  /** Deux lignes au plus : c'est le libellé sous le grand chiffre. */
  caption: string;
}

/** Affirmation de la barre de confiance ; `accent` est la partie mise en couleur. */
/**
 * Une entrée du téléscripteur sous le fold : le module, ce qu'il fait — et
 * la page du site qui le montre.
 */
export interface TickerItem {
  label: string;
  value: string;
  href: string;
}

export interface FaqItem {
  q: string;
  a: string;
  /** Lien vers la page qui traite le sujet en détail. */
  link?: Link;
}

export interface PillarCard {
  mockup: MockupKind;
  /** Illustration propre à l'accueil ; la maquette reste le repli. */
  illustration: IllustrationKey;
  /** Ce que le produit fait pendant la scène : 1 ou 2 notifications posées sur l'illustration. */
  chips?: HeroChip[];
  /** Fond du panneau qui porte la maquette. */
  tone: "mist" | "sand" | "lilac" | "tosca";
  title: string;
  desc: string;
  points: string[];
  link: Link;
}

/** Ligne d'une carte flottante du fold. */
export interface HeroCardRow {
  label: string;
  /** Seconde ligne, plus discrète : contexte, date, détail du calcul. */
  meta?: string;
  /** Valeur alignée en bout de ligne : montant, tantièmes, nom. */
  value?: string;
  badge?: string;
  badgeTone?: "ok" | "warn" | "danger" | "neutral";
}

/**
 * Carte flottante du fold : une vue secondaire du produit, complète — en-tête
 * avec contexte, lignes détaillées, pied de carte avec le chiffre qui compte.
 */
export interface HeroCard {
  /** Contexte en petites capitales : résidence, échéance, nombre d'éléments. */
  kicker: string;
  title: string;
  tone: "sage" | "sand" | "tosca" | "lilac";
  rows: HeroCardRow[];
  footer: { label: string; value: string };
}

/**
 * Diapositive du fold : un fold complet — accroche, titre, chapô, l'écran du
 * produit et ses deux cartes flottantes. Le carrousel fait glisser le tout.
 */
export interface HeroSlide {
  eyebrow: string;
  h1Before: string;
  h1Accent: string;
  lede: string;
  /** La question du syndic, tapée lettre à lettre dans l'encart d'appel à l'action. */
  question: string;
  /** L'écran illustré (panneaux flottants + personnage), 2624 × 1632, dans /images/hero. */
  image: string;
  imageAlt: string;
  /** Les deux cartes flottantes (début, fin) qui glissent avec la diapositive. */
  cards: [HeroCard, HeroCard];
}

/**
 * Le fold vivant : un seul message, et le film peint qui le démontre en
 * boucle (components/hero-living.tsx).
 */
export interface HeroFold {
  /** Accroche au-dessus du titre, en petites capitales. */
  eyebrow: string;
  /** Le titre en 3 morceaux : le segment du milieu prend la couleur de la marque. */
  h1Before: string;
  h1Accent: string;
  h1After?: string;
  lede: string;
  /** Libellé de l'unique bouton (vers la démo). */
  cta: string;
  /** Le film en boucle sous le message (fond blanc, posé en multiply). */
  film: {
    webm?: string;
    mp4: string;
    poster: string;
    /** La même boucle en image animée, quand la vidéo ne peut pas démarrer seule. */
    animAvif: string;
    animWebp: string;
    label: string;
  };
  /** Notifications du produit qui passent autour du film (ordinateur seulement, décoratives). */
  chips?: HeroChip[];
}

/** Une notification du fold : pictogramme, événement, détail chiffré de la résidence de démonstration. */
export interface HeroChip {
  icon: "check" | "review" | "sms" | "assembly" | "bank";
  tone: "sage" | "sand" | "tosca" | "lilac";
  title: string;
  meta: string;
}

/**
 * « En situation » : une courte vidéo verticale (9:16) par métier. Ce sont des
 * mises en scène tournées pour SyndicUp, jamais des témoignages de clients :
 * la section le dit (`note`).
 */
export interface Story {
  id: string;
  mp4: string;
  webm?: string;
  poster: string;
  /** Durée du film, en secondes (affichée avant le chargement). */
  duration: number;
  /** Le métier montré : « Copropriétaire », « Syndic bénévole »… */
  role: string;
  /** La langue parlée dans le film, telle qu'elle s'écrit : « Français », « الدارجة », « English », « Español ». */
  lang: string;
  /** Le lieu, en pastille sur la carte : « Hall de l'immeuble »… */
  place: string;
  /** Le sujet du film, en titre sous la carte : une situation, jamais un avis. */
  title: string;
  /** Les sous-titres, calés sur la voix (secondes). */
  captions: { from: number; to: number; text: string }[];
  /** L'habillage des sous-titres : un par film, comme s'ils venaient de 4 mains différentes. */
  captionStyle: "box" | "lime" | "bold" | "mono";
  /** Ce que le produit affiche à ce moment-là : libellé + valeur. */
  proof: { label: string; value: string };
  href: string;
  linkLabel: string;
}

export interface StoriesBlock {
  kicker: string;
  title: string;
  lede: string;
  /** Mention sous la section : mise en scène, images générées par IA. */
  note: string;
  soundOn: string;
  soundOff: string;
  play: string;
  pause: string;
  close: string;
  seek: string;
  /** Filtre par langue : « Toutes ». */
  all: string;
  /** Mention des films qui ne sont pas en français : « sous-titré en français ». */
  subtitled: string;
  items: Story[];
}

/** Trio « conformité intégrée » : trois blocs alternés sous fond sombre. */
export interface ConformityBlock {
  tag: string;
  title: string;
  /** Une phrase : le mécanisme, pas la démonstration. */
  desc: string;
  mockup: MockupKind;
  illustration: IllustrationKey;
}

/** Carte « pourquoi nous » : pastille d'icône 64px, titre, texte. */
export interface WhyCard {
  icon: "shield" | "lock" | "layers" | "split";
  tone: "sage" | "sand" | "tosca" | "lilac";
  title: string;
  desc: string;
  /** Petite illustration au trait, au-dessus du titre, quand elle existe. */
  illustration: IllustrationKey;
}

/** Carte du carrousel de portefeuille : photo pleine, texte en surimpression. */
export interface PortfolioCard {
  href: string;
  image: string;
  imageAlt: string;
  title: string;
}

/** Onglet de la FAQ : un jeu de questions par thème. */
export interface FaqTab {
  label: string;
  /** Une ligne sous l'onglet actif : ce que ce thème couvre. */
  intro: string;
  items: FaqItem[];
}

export interface RoleTab {
  tab: string;
  line: string;
  points: string[];
  cta: Link;
  mockup: MockupKind;
  illustration: IllustrationKey;
}

/** Une intégration : le logo réel de l'outil, sous /images/logos. */
export interface EcosystemTile {
  logo: string;
  title: string;
  desc: string;
}

export interface PriceTeaser {
  name: string;
  amount: string;
  unit: string;
  note: string;
  featured?: boolean;
}

export interface TimelineStep {
  when: string;
  icon: "upload" | "review" | "building" | "assembly";
  title: string;
  desc: string;
  highlight?: boolean;
}

export interface DetailBlock {
  step: string;
  heading: string;
  body: string;
  bullets: string[];
  mockup: MockupKind;
}

/** Pictogrammes disponibles pour les briques des pages intérieures. */
export type PageIcon =
  | "check"
  | "card"
  | "bank"
  | "whatsapp"
  | "sms"
  | "excel"
  | "mobile"
  | "upload"
  | "review"
  | "building"
  | "assembly"
  | "gift"
  | "unlock";

export interface DetailPage {
  crumb: string;
  kicker: string;
  title: string;
  lede: string;
  metaDescription: string;
  /** Faits courts sous le chapô du fold. */
  outputs: { k: string; v: string }[];
  heroMockup: MockupKind;
  /** Ce que la fonctionnalité règle : trois douleurs, trois réponses. */
  painsTitle: string;
  pains: { icon: PageIcon; pain: string; fix: string }[];
  /** Les rangées alternées : le fonctionnement, en détail. */
  blocksTitle: string;
  blocksLede: string;
  blocks: DetailBlock[];
  /** Le parcours, en étapes. */
  stepsTitle: string;
  steps: { icon: PageIcon; title: string; desc: string }[];
  /** Chiffres clés de la fonctionnalité. */
  stats: { value: string; unit?: string; caption: string }[];
  /** Avant / après. */
  compareTitle: string;
  compare: { topic: string; before: string; after: string }[];
  /** Pour qui. */
  audiencesTitle: string;
  audiences: { illustration: IllustrationKey; title: string; desc: string; link?: Link }[];
  /** Questions propres à la fonctionnalité. */
  faqTitle: string;
  faq: FaqItem[];
  limitTitle: string;
  limitBody: string;
  related: RelatedCard[];
}

export interface ArticleSection {
  heading: string;
  paras: string[];
  bullets: string[];
}

export interface ArticlePage {
  kicker: string;
  title: string;
  lede: string;
  metaDescription: string;
  meta: string;
  image: string;
  imageAlt: string;
  sections: ArticleSection[];
  noteTitle: string;
  noteBody: string;
  ctaTitle: string;
  ctaBody: string;
}

/** Bandeau final : titre, sous-titre, formulaire court. */
export interface FinalCta {
  kicker: string;
  title: string;
  lede: string;
  emailLabel: string;
  emailPlaceholder: string;
  primary: string;
  note: string;
  image: string;
  bullets: string[];
}

/** Le messager du site (bas à droite) : accueil, assistant IA, aide. */
export interface MessengerCopy {
  name: string;
  intro: string;
  nudgeTitle: string;
  nudgeBody: string;
  thinking: string;
  writing: string;
  answered: string;
  launcher: string;
  close: string;
  greeting: string;
  subtitle: string;
  status: string;
  askTitle: string;
  askDesc: string;
  demoTitle: string;
  demoDesc: string;
  whatsappTitle: string;
  whatsappDesc: string;
  searchPlaceholder: string;
  popularTitle: string;
  tabs: { home: string; messages: string; help: string };
  chatTitle: string;
  chatStatus: string;
  welcome: string;
  suggestions: string[];
  inputPlaceholder: string;
  send: string;
  disclaimer: string;
  human: string;
  clear: string;
  back: string;
  helpTitle: string;
  helpEmpty: string;
  helpAsk: string;
  errors: { rate: string; busy: string; down: string; network: string };
}

export interface SiteContent {
  messenger: MessengerCopy;
  locale: "fr";

  common: {
    brandSuffix: string;
    demoCta: string;
    /** CTA secondaire du site : écrire sur WhatsApp. Le seul autre canal. */
    whatsappCta: string;
    demoShort: string;
    bookDemo: string;
    openArrow: string;
    seeHow: string;
    menuLabel: string;
    skipToContent: string;
    whatsapp: string;
    whatsappMessage: string;
    phone: string;
    phoneDisplay: string;
    mockupCaption: string;
  };

  nav: {
    features: string;
    who: string;
    resources: string;
    pricing: string;
    security: string;
    groups: {
      product: string;
      who: string;
      resources: string;
      company: string;
    };
    featureLinks: { href: string; title: string; desc: string; badge?: string; icon: IconName }[];
    whoLinks: { href: string; title: string; desc: string; icon: IconName }[];
    resourceLinks: { href: string; title: string; desc: string; badge?: string }[];
    companyLinks: Link[];
  };

  home: {
    metaTitle: string;
    metaDescription: string;
    freeNote: string;
    /** Encart d'appel à l'action du fold : champ e-mail + bouton. */
    heroEmailPlaceholder: string;
    heroEmailLabel: string;
    /** Nom de la région carrousel pour les technologies d'assistance. */
    heroRegion: string;
    /** Téléscripteur sous le fold : ce que fait l'application, module par module. */
    ticker: { label: string; ariaLabel: string; items: TickerItem[] };
    /** Ruban défilant : ces chiffres alternent avec les photos. */
    stats: Stat[];
    /** Images du ruban : l'affiche d'une scène peinte y tourne en boucle (components/cover.tsx). */
    statPhotos: { image: string; alt: string }[];
    /** Film de lancement (65 s), sous la barre de confiance. */
    video: {
      kicker: string;
      title: string;
      lede: string;
      /** Titre du VideoObject (JSON-LD) et libellé accessible du lecteur. */
      name: string;
      description: string;
    };
    pillarsKicker: string;
    pillarsTitle: string;
    pillarsLede: string;
    pillars: PillarCard[];
    /** Carrousel du fold : un fold complet par diapositive, en boucle. */
    /** Le fold vivant, en ligne. */
    hero: HeroFold;
    /** « En situation » : le mur de vidéos par métier. Sans vidéo, la section ne s'affiche pas. */
    stories?: StoriesBlock;
    /** Les anciennes diapositives du fold (carrousel retiré le 15 oct. 2026). Conservées pour leurs cartes. */
    heroSlides: HeroSlide[];

    /** Ruban défilant d'écrans et de photos. */

    /** Trio « conformité intégrée », sur fond sombre. */
    conformityKicker: string;
    conformityTitle: string;
    conformityLede: string;
    conformity: ConformityBlock[];

    /** « Pourquoi SyndicUp ? » — trois cartes à pastille. */
    whyKicker: string;
    whyTitle: string;
    whyLede: string;
    why: WhyCard[];

    /** Carrousel « bâti pour votre portefeuille ». */
    portfolioKicker: string;
    portfolioTitle: string;
    portfolioLede: string;
    portfolio: PortfolioCard[];
    portfolioPrev: string;
    portfolioNext: string;
    portfolioSlide: string;

    /** FAQ rangée par onglets. */
    faqLede: string;
    faqTabs: FaqTab[];
    faqSearchPlaceholder: string;
    faqNoResult: string;
    faqStillTitle: string;
    faqStillBody: string;
    faqStillCta: string;
    faqStillWhatsapp: string;

    rolesKicker: string;
    rolesTitle: string;
    roles: RoleTab[];
    trustKicker: string;
    trustTitle: string;
    trustBody: string;
    trustCta: string;
    trustImage: string;
    trustImageAlt: string;
    trust: { icon: "lock" | "split" | "layers" | "shield" | "server"; k: string; v: string; desc: string }[];
    citiesKicker: string;
    citiesTitle: string;
    citiesLede: string;
    cities: CityCard[];
    placeKicker: string;
    placeTitle: string;
    placeBody: string;
    placeImage: string;
    placeImageAlt: string;
    placeCta: string;
    honestKicker: string;
    honestTitle: string;
    honestBody: string;
    honestCta: string;
    honestPlaceholders: string[];
    honestPilot: {
      kicker: string;
      status: string;
      start: string;
      end: string;
      progress: number;
      pending: string;
      note: string;
    };
    ecosystemKicker: string;
    ecosystemTitle: string;
    ecosystemNote: string;
    ecosystemCta: string;
    ecosystem: EcosystemTile[];
    pricingKicker: string;
    pricingTitle: string;
    pricingLink: string;
    pricingFeaturedBadge: string;
    pricingCardCta: string;
    prices: PriceTeaser[];
    importKicker: string;
    importTitle: string;
    importBody: string;
    importPoints: string[];
    importCta: string;
    /** Mini-conversation WhatsApp posée dans le bloc accompagnement. */
    supportChat: { incoming: string; outgoing: string; status: string };
    supportKicker: string;
    supportTitle: string;
    supportBody: string;
    supportCta: string;
    timeline: TimelineStep[];
    faqTitle: string;
  };

  features: {
    metaTitle: string;
    metaDescription: string;
    crumb: string;
    title: string;
    lede: string;
    image: string;
    imageAlt: string;
    cards: { href: string; title: string; desc: string; badge?: string; icon: IconName }[];
    /** Le fil rouge : une donnée saisie une fois, réutilisée partout. */
    flowKicker: string;
    flowTitle: string;
    flowLede: string;
    flow: { icon: PageIcon; title: string; desc: string }[];
    foundationKicker: string;
    foundationTitle: string;
    foundations: { icon: PageIcon; title: string; desc: string }[];
    modulesKicker: string;
    modulesTitle: string;
    modulesLede: string;
  };

  details: Record<DetailSlug, DetailPage>;
  /** Le visuel de chaque étape des pages de détail : scène peinte + notification du produit. */
  detailVisuals: Record<DetailSlug, { scene: Scene; chip: HeroChip }[]>;
  articles: Record<ArticleSlug, ArticlePage>;

  detailCommon: {
    outputsTitle: string;
    furtherTitle: string;
    /** Libellés partagés par toutes les pages de fonctionnalité. */
    limitKicker: string;
    beforeLabel: string;
    afterLabel: string;
    openLabel: string;
    stepsKicker: string;
    statsKicker: string;
    painsKicker: string;
    audiencesKicker: string;
    faqKicker: string;
  };

  articleCommon: {
    crumbHome: string;
    crumbResources: string;
  };

  tarifs: {
    metaTitle: string;
    metaDescription: string;
    crumb: string;
    title: string;
    heroImage: string;
    heroImageAlt: string;
    lede: string;
    /** Faits sous le chapô : essai, TTC, remise fondateur… */
    facts: { k: string; v: string }[];
    /** Libellés communs aux cartes : « Prix catalogue », « Remise fondateur −15 % », « Mise en service ». */
    catalogueLabel: string;
    netLabel: string;
    setupLabel: string;
    /** Les quatre offres, dans l'ordre Essentiel, Standard, Prestige, Cabinet. */
    plans: {
      key: "essentiel" | "standard" | "prestige" | "cabinet";
      name: string;
      /** La condition de l'offre : « charges de 250 à 600 MAD par lot et par mois ». */
      scope: string;
      /** La pastille sous le nom : la taille en lots, et le signe qui fait reconnaître le plan. */
      profile: string;
      /** Prix catalogue, en grand : « 9,90 » ; l'unité et le plancher viennent de lib/pricing. */
      amount: string;
      /** Prix après remise fondateur, posé à côté du catalogue : « 8,40 ». Absent pour un cabinet. */
      netAmount?: string;
      /** Ce qui remplace la remise fondateur quand il n'y en a pas : « pilote de 90 jours ». */
      netNote?: string;
      unit: string;
      /** Le plancher : « à partir de 390 MAD / mois ». */
      floorLabel: string;
      billing: string;
      annexes: string;
      example?: string;
      /** Une phrase en plus sous l'exemple : l'ordre de grandeur qu'on porte en AG. */
      callout?: string;
      /** La mise en service de cette offre : import autonome inclus, accompagnée offerte en annuel. */
      setup: string;
      /** Option Accompagné : forfait annuel par résidence. */
      option?: { title: string; amount: string; netAmount?: string; unit: string; desc: string; limited: string };
      features: string[];
      cta: Link;
      featured?: boolean;
      badge?: string;
    }[];
    ttcNote: string;
    whichPlan: string;
    /** Mise en service : deux chemins (autonome, accompagnée) et leurs prix selon la facturation. */
    setupKicker: string;
    setupTitle: string;
    setupLede: string;
    setupPaths: { icon: PageIcon; title: string; price: string; desc: string }[];
    setupPrices: { plan: string; price: string; note: string }[];
    /** Option Accompagné : forfait annuel par résidence, selon la taille. */
    optionKicker: string;
    optionTitle: string;
    optionLede: string;
    optionIncludes: string[];
    optionPrices: { plan: string; amount: string; netAmount?: string; unit: string }[];
    optionLimited: string;
    /** Les règles de facturation, telles qu'elles sont énoncées sur la page. */
    billingKicker: string;
    billingTitle: string;
    billingRules: { icon: PageIcon; title: string; desc: string }[];
    cabinetKicker: string;
    cabinetTitle: string;
    cabinetLede: string;
    cabinetTiers: { range: string; rate: string }[];
    cabinetMath: { title: string; lines: string[]; result: string };
    trialKicker: string;
    trialTitle: string;
    trialLede: string;
    trialSteps: { icon: PageIcon; title: string; desc: string }[];
    founderKicker: string;
    founderTitle: string;
    founderBody: string;
    founderPoints: string[];
    founderCta: Link;
    referralTitle: string;
    referralBody: string;
    addonsKicker: string;
    addonsTitle: string;
    addons: { icon: PageIcon; title: string; price: string; desc: string }[];
    neverBilledKicker: string;
    neverBilledTitle: string;
    neverBilled: { icon: PageIcon; title: string; desc: string }[];
    compareKicker: string;
    compareTitle: string;
    compareRows: { feature: string; cells: (boolean | string)[] }[];
    resolutionKicker: string;
    resolutionTitle: string;
    resolutionBody: string;
    resolutionText: string;
    faqKicker: string;
    faqTitle: string;
    faq: FaqItem[];
  };

  demo: {
    metaTitle: string;
    metaDescription: string;
    crumb: string;
    title: string;
    lede: string;
    inspectTitle: string;
    inspect: string[];
    /** Le déroulé de la démo, en étapes. */
    stepsKicker: string;
    stepsTitle: string;
    steps: { icon: PageIcon; title: string; desc: string }[];
    formTitle: string;
    formLede: string;
    fields: {
      role: string;
      name: string;
      email: string;
      phone: string;
      lots: string;
      lotsCabinet: string;
      residences: string;
      organisation: string;
      organisationCabinet: string;
      city: string;
      slot: string;
      message: string;
    };
    placeholders: { name: string; email: string; phone: string; lots: string; organisation: string; city: string; message: string };
    /** Sous-titre de chaque rôle, dans l'ordre de ROLES (lib/lead.ts). */
    roleHints: { benevole: string; cabinet: string; coproprietaire: string; promoteur: string };
    optional: string;
    detailsToggle: string;
    emailSuggest: string;
    languageLabel: string;
    languageFr: string;
    languageAr: string;
    submit: string;
    sending: string;
    formNote: string;
    success: { kicker: string; title: string; body: string; whatsapp: string; again: string };
    failure: { title: string; body: string; whatsapp: string; retry: string };
  };

  securite: {
    metaTitle: string;
    metaDescription: string;
    crumb: string;
    title: string;
    heroImage: string;
    heroImageAlt: string;
    lede: string;
    facts: { k: string; v: string }[];
    diagram: {
      tenants: { name: string; lots: number; city: string }[];
      appLayer: { kicker: string; label: string };
      dbLayer: { kicker: string; label: string };
      isolatedTag: string;
      lotsUnit: string;
    };
    principlesKicker: string;
    principlesTitle: string;
    principles: { icon: PageIcon; title: string; desc: string }[];
    blocksTitle: string;
    blocksLede: string;
    blocks: { step: string; heading: string; body: string; points: string[]; tinted?: boolean }[];
    rolesKicker: string;
    rolesTitle: string;
    rolesLede: string;
    roles: { role: string; sees: string; never: string }[];
    faqKicker: string;
    faqTitle: string;
    faq: FaqItem[];
  };

  ressources: {
    metaTitle: string;
    metaDescription: string;
    crumb: string;
    title: string;
    heroImage: string;
    heroImageAlt: string;
    lede: string;
    pillarKicker: string;
    pillarTitle: string;
    pillarBody: string;
    pillarCta: string;
    pillarImage: string;
    pillarImageAlt: string;
    cards: {
      href?: string;
      kicker: string;
      title: string;
      desc: string;
      image?: string;
      imageAlt?: string;
      tone?: "tosca" | "plain" | "dashed";
      tint?: "mist" | "sand" | "tosca";
    }[];
  };

  calc: {
    metaTitle: string;
    metaDescription: string;
    crumb: string;
    title: string;
    lede: string;
    lotsLabel: string;
    budgetLabel: string;
    budgetHint: string;
    commercialLabel: string;
    cabinetLabel: string;
    /** Le choix de la facturation mensuelle (+15 %, mise en service accompagnée payante). */
    setupLabel: string;
    setupHint: string;
    yes: string;
    no: string;
    regimeKicker: string;
    dutiesKicker: string;
    planKicker: string;
    perLotLabel: string;
    priceLabel: string;
    /** « Coût année 1 » : mise en service (si choisie) + douze mois. */
    yearOneLabel: string;
    yearOneHint: string;
    /** « À partir de l'année 2 » : douze mois d'abonnement. */
    yearTwoLabel: string;
    shareLabel: string;
    floorNote: string;
    perYear: string;
    perMonth: string;
    /** Sous le grand pourcentage : « du budget de la copropriété ». */
    ofBudget: string;
    /** Sous le prix : le catalogue et la remise fondateur ; `{catalogue}` est remplacé. */
    founderNote: string;
    /** En facturation mensuelle : le surcoût et le prix de la mise en service accompagnée. */
    setupIncludedNote: string;
    /** Pour un cabinet : HT, contrat annuel, minimum, mise en service par résidence. */
    cabinetNote: string;
    disclaimer: string;
    regimes: {
      petit: { name: string; summary: string; annexes: string; duties: string[] };
      moyen: { name: string; summary: string; annexes: string; duties: string[] };
      grand: { name: string; summary: string; annexes: string; duties: string[] };
    };
    commercialDuty: string;
    cta: Link;
  };

  apropos: {
    metaTitle: string;
    metaDescription: string;
    crumb: string;
    title: string;
    heroImage: string;
    heroImageAlt: string;
    image: string;
    imageAlt: string;
    lede: string;
    paras: string[];
    principlesKicker: string;
    principlesTitle: string;
    principles: { icon: PageIcon; title: string; desc: string }[];
    commitmentsTitle: string;
    commitments: string[];
    companyTitle: string;
    companyLines: string[];
  };

  contact: {
    metaTitle: string;
    metaDescription: string;
    crumb: string;
    title: string;
    heroImage: string;
    heroImageAlt: string;
    lede: string;
    whatsappTitle: string;
    whatsappBody: string;
    cards: { icon: PageIcon; title: string; body: string; email: string }[];
    hoursKicker: string;
    hoursTitle: string;
    hours: { k: string; v: string }[];
  };

  notFound: {
    crumb: string;
    title: string;
    lede: string;
    askDari: string;
    askDariQuestion: string;
    cards: { href: string; title: string; desc: string }[];
  };

  cta: FinalCta;

  footer: {
    tagline: string;
    /** Préfixe des libellés accessibles des liens réseaux sociaux (« Suivre SyndicUp sur »). */
    followOn: string;
    product: string;
    resources: string;
    company: string;
    productLinks: Link[];
    resourceLinks: Link[];
    companyLinks: Link[];
    legal: string;
    rights: string;
  };
}
