import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaqTabs } from "@/components/faq-tabs";
import { FeatureComposition } from "@/components/feature-composition";
import { HeroBackdrop } from "@/components/hero-backdrop";
import { HeroLiving } from "@/components/hero-living";
import { LogoHive } from "@/components/logo-hive";
import { LoopVideo } from "@/components/loop-video";
import { AskDariButton } from "@/components/ask-dari";
import { CityGrid } from "@/components/city-grid";
import { DariMotion } from "@/components/dari";
import { PortfolioCarousel } from "@/components/portfolio-carousel";
import { ProofRibbon } from "@/components/proof-ribbon";
import { ProofThread } from "@/components/proof-thread";
import { StoryWall } from "@/components/story-wall";
import { Mockup } from "@/components/mockups";
import { RoleTabs } from "@/components/role-tabs";
import { Scene } from "@/components/scene";
import { SceneLive } from "@/components/scene-live";
import { SecurityIcon, UiIcon } from "@/components/icons";
import { TrustBar } from "@/components/trust-bar";
import { illustration } from "@/content/scenes";
import { getContent, href, isLocale, LOCALES, type Locale } from "@/lib/i18n";
import { CABINET_TIERS, PLANS } from "@/lib/pricing";
import { SITE, whatsappHref } from "@/lib/site";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const c = getContent(locale);
  return {
    title: { absolute: c.home.metaTitle },
    description: c.home.metaDescription,
    alternates: { canonical: `/${locale}` },
  };
}

const ICON_TONE = {
  sage: "bg-action-tint",
  sand: "bg-sand-tint",
  tosca: "bg-tosca-tint",
  lilac: "bg-lilac-tint",
} as const;


export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const l = locale as Locale;
  const c = getContent(l);
  const h = c.home;

  return (
    <>
      {/* ── 1 · Fold : accroche, titre, chapô, un bouton — et le film en boucle ── */}
      <div className="relative overflow-hidden bg-[radial-gradient(90%_60%_at_20%_-10%,#e6efea_0%,transparent_55%),radial-gradient(90%_60%_at_85%_-5%,#e4eeef_0%,transparent_50%),linear-gradient(180deg,#eceee7_0%,#ecebe4_60%)]">
        <HeroBackdrop />
        <section className="relative">
          <HeroLiving hero={h.hero} locale={l} />
        </section>
      </div>

      {/* ── 2 · Barre de confiance, puis le ruban de preuves ─────────────── */}
      <TrustBar ticker={h.ticker} locale={l} />
      <section className="bg-white py-12">
        <ProofRibbon stats={h.stats} photos={h.statPhotos} />
      </section>

      {/* ── 2 bis · Saisi une fois, prouvé partout : la boucle de Dari, en lecture automatique ── */}
      <section id="film" className="shell section-pad">
        <div className="section-head">
          <span className="kicker">{h.video.kicker}</span>
          <h2 className="h-section">{h.video.title}</h2>
          <p>{h.video.lede}</p>
        </div>
        <div className="relative mx-auto max-w-[1180px]" data-reveal="scale">
          <div aria-hidden="true" className="aurora -inset-x-28 -inset-y-24" />
          <div className="relative overflow-hidden rounded-[24px] border border-white bg-[#ecf2ec] shadow-[0_40px_80px_-44px_rgb(32_60_45_/_0.45)]">
            <LoopVideo
              webm={SITE.proofLoop.webm}
              mp4={SITE.proofLoop.mp4}
              poster={SITE.proofLoop.poster}
              animAvif={SITE.proofLoop.animAvif}
              animWebp={SITE.proofLoop.animWebp}
              label={h.video.name}
              className="block aspect-[1920/1154] h-auto w-full"
            />
          </div>
        </div>
      </section>

      {/* ── 6 · Une plateforme : quatre blocs alternés ────────────────────── */}
      <div className="bg-white">
        <section className="shell section-pad">
          <div className="section-head">
            <span className="kicker">{h.pillarsKicker}</span>
            <h2 className="h-section">{h.pillarsTitle}</h2>
            <p>{h.pillarsLede}</p>
          </div>

          <div className="relative grid gap-20">
            <ProofThread count={h.pillars.length} />
            {h.pillars.map((p, i) => (
              <div
                key={p.title}
                className="grid items-center gap-12 [grid-template-columns:repeat(auto-fit,minmax(min(340px,100%),1fr))]"
              >
                {/* Une rangée sur deux inverse l'ordre : le rythme alterné de la référence. */}
                <div className={i % 2 === 1 ? "md:order-2" : ""} data-reveal={i % 2 === 1 ? "end" : "start"}>
                  <h3 className="h-block">{p.title}</h3>
                  <p className="mt-4 text-[18px] leading-[1.6] text-body">{p.desc}</p>
                  <ul className="list-check mt-6 gap-3.5">
                    {p.points.map((pt) => (
                      <li key={pt} className="text-[17px]">
                        {pt}
                      </li>
                    ))}
                  </ul>
                  <Link href={href(l, p.link.href)} className="link-arrow mt-7">
                    {p.link.label}
                  </Link>
                </div>
                <div
                  className={`tilt ${i % 2 === 1 ? "md:order-1" : ""}`}
                  data-tilt
                  data-reveal={i % 2 === 1 ? "start" : "end"}
                >
                  {illustration(p.illustration) ? (
                    <SceneLive
                      scene={illustration(p.illustration)!}
                      chips={p.chips}
                      sizes="(max-width: 768px) 100vw, 580px"
                    />
                  ) : (
                    <FeatureComposition kind={p.mockup} locale={l} tone={p.tone} minHeight={420} />
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* ── 7 · Conformité intégrée : trois cartes, l'illustration d'abord ── */}
      <section className="shell section-pad">
        <div className="section-head">
          <span className="kicker">{h.conformityKicker}</span>
          <h2 className="h-section">{h.conformityTitle}</h2>
          <p>{h.conformityLede}</p>
        </div>

        <div className="grid gap-5 [grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr))]">
          {h.conformity.map((block) => (
            <div key={block.tag} className="card card-lift overflow-hidden">
              {illustration(block.illustration) ? (
                <Scene
                  scene={illustration(block.illustration)!}
                  sizes="(max-width: 768px) 100vw, 400px"
                  aspect="16 / 10"
                  className="border-b border-hairline"
                />
              ) : (
                <div className="flex items-center justify-center border-b border-hairline bg-hover p-6" style={{ aspectRatio: "16 / 10" }}>
                  <Mockup kind={block.mockup} locale={l} />
                </div>
              )}
              <div className="p-7">
                <span className="kicker-sm">{block.tag}</span>
                <h3 className="mt-3 text-[21px] font-bold leading-[1.3] text-ink">{block.title}</h3>
                <p className="mt-2.5 text-[16px] leading-[1.55] text-body">{block.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── 9 · Par rôle ─────────────────────────────────────────────────── */}
      <div className="border-y border-rule bg-white">
        <section className="shell section-pad">
          <div className="section-head">
            <span className="kicker">{h.rolesKicker}</span>
            <h2 className="h-section">{h.rolesTitle}</h2>
          </div>
          <RoleTabs locale={l} roles={h.roles} />
        </section>
      </div>

      {/* ── 9 bis · En situation : une courte vidéo par métier (dès que les vidéos existent) ── */}
      {h.stories && h.stories.items.length > 0 && (
        <section className="shell section-pad">
          <div className="section-head">
            <span className="kicker">{h.stories.kicker}</span>
            <h2 className="h-section">{h.stories.title}</h2>
            <p>{h.stories.lede}</p>
          </div>
          <StoryWall stories={h.stories} locale={l} />
        </section>
      )}

      {/* ── 10 · Pourquoi SyndicUp : trois cartes à pastille ──────────────── */}
      <section className="shell section-pad">
        <div className="section-head">
          <span className="kicker">{h.whyKicker}</span>
          <h2 className="h-section">{h.whyTitle}</h2>
          <p>{h.whyLede}</p>
        </div>
        <div className="grid gap-5 [grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr))]">
          {h.why.map((card) => (
            <div key={card.title} className="card card-lift p-8">
              {illustration(card.illustration) ? (
                <Scene
                  scene={illustration(card.illustration)!}
                  sizes="(max-width: 768px) 100vw, 320px"
                  className="mx-auto max-w-[300px]"
                />
              ) : (
                <span className={`icon-tile ${ICON_TONE[card.tone]}`}>
                  <SecurityIcon name={card.icon} size={30} />
                </span>
              )}
              <h3 className="mt-6 text-[22px] font-bold leading-[1.3] text-ink">{card.title}</h3>
              <p className="mt-3 text-[17px] leading-[1.6] text-body">{card.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── 10 bis · Nos villes : là où le produit est né ─────────────────── */}
      <section className="shell section-pad !pt-4">
        <div className="section-head">
          <span className="kicker">{h.citiesKicker}</span>
          <h2 className="h-section">{h.citiesTitle}</h2>
          <p>{h.citiesLede}</p>
        </div>
        <CityGrid cities={h.cities} locale={l} />
      </section>

      {/* ── 11 · Preuve sociale : rien d'inventé — le tableau de mesure du pilote ── */}
      <section className="shell pb-20">
        <div className="card overflow-hidden">
          <div className="grid lg:grid-cols-[1fr_1.05fr]">
            <div className="p-9 lg:p-12">
              <span className="kicker">{h.honestKicker}</span>
              <h2 className="h-card mt-4">{h.honestTitle}</h2>
              <p className="mt-4 max-w-[520px] text-[17px] leading-[1.6] text-body">
                {h.honestBody}
              </p>
              <Link href={href(l, "/demo")} className="link-arrow mt-6">
                {h.honestCta}
              </Link>
            </div>

            {/* Le tableau de bord du pilote : trois mesures en cours, une date de publication. */}
            <div className="bg-action-tint p-7 lg:p-9">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="kicker-sm">{h.honestPilot.kicker}</span>
                <span className="inline-flex items-center gap-2 rounded-full bg-lime px-2.5 py-1 text-[11.5px] font-semibold text-ink">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-action opacity-50" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-action" />
                  </span>
                  {h.honestPilot.status}
                </span>
              </div>
              <div className="mt-5">
                <div className="flex items-baseline justify-between">
                  <span className="mono text-[11px] tracking-[0.06em] text-soft" dir="ltr">{h.honestPilot.start}</span>
                  <span className="mono text-[11px] tracking-[0.06em] font-bold text-action-deep" dir="ltr">{h.honestPilot.end}</span>
                </div>
                <div className="grow-bar mt-2 h-1.5 overflow-hidden rounded-full bg-white" data-watch>
                  <span className="block h-full rounded-full bg-action" style={{ width: `${h.honestPilot.progress}%` }} />
                </div>
              </div>

              <ul className="mt-7 grid gap-2.5">
                {h.honestPlaceholders.map((p, i) => (
                  <li key={p} className="flex items-center gap-4 rounded-xl border border-hairline bg-white px-4 py-3.5">
                    <span className="mono shrink-0 text-[11px] text-faint" dir="ltr">0{i + 1}</span>
                    <span className="flex-1 text-[15px] font-semibold leading-[1.35] text-ink">{p}</span>
                    <span className="shrink-0 rounded-md bg-hover px-2 py-1 text-[10.5px] font-semibold tracking-[0.04em] text-soft">
                      {h.honestPilot.pending}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-[13px] leading-[1.5] text-soft">{h.honestPilot.note}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 12 · Accompagnement : la conversation, puis le parcours J+0 → AG ── */}
      <section className="shell section-pad">
        <div className="section-head">
          <span className="kicker">{h.supportKicker}</span>
          <h2 className="h-section">{h.supportTitle}</h2>
          <p>{h.supportBody}</p>
        </div>

        <div className="auto-grid items-stretch gap-5">
          {/* La conversation, telle qu'elle se passe vraiment : l'illustration en
              haut, comme sur les cartes « pourquoi », puis l'échange. */}
          <div className="card card-lift flex flex-col p-8">
            {illustration("support") && (
              <Scene
                scene={illustration("support")!}
                sizes="420px"
                className="mx-auto w-full max-w-[420px] !rounded-none"
              />
            )}
            <div className="mt-6 grid gap-2.5">
              <div className="me-10 rounded-2xl rounded-es-md bg-hover px-4 py-3 text-[14.5px] leading-[1.45] text-ink">
                {h.supportChat.incoming}
              </div>
              <div className="ms-10 rounded-2xl rounded-ee-md bg-action-tint px-4 py-3 text-[14.5px] font-medium leading-[1.45] text-ink">
                {h.supportChat.outgoing}
              </div>
              <p className="mt-1 flex items-center gap-2 text-[12.5px] text-soft">
                <span className="inline-block h-2 w-2 rounded-full bg-ok" />
                {h.supportChat.status}
              </p>
            </div>
            <Link href={href(l, "/contact")} className="link-arrow mt-auto pt-7">
              {h.supportCta}
            </Link>
          </div>

          <div className="grid gap-3" data-reveal-children>
            {h.timeline.map((step) => (
              <div
                key={step.when}
                className={`flex items-start gap-4 rounded-xl p-6 ${
                  step.highlight ? "bg-action-tint" : "card"
                }`}
              >
                <span className="flex shrink-0 flex-col items-center gap-1.5">
                  <span
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-lg ${
                      step.highlight ? "bg-white text-action-deep" : "bg-action-tint text-action"
                    }`}
                  >
                    <UiIcon name={step.icon} size={22} />
                  </span>
                  <span
                    className={`mono text-[11px] font-bold ${
                      step.highlight ? "text-action-deep" : "text-action"
                    }`}
                    dir="ltr"
                  >
                    {step.when}
                  </span>
                </span>
                <span>
                  <span className="block text-[17px] font-bold text-ink">{step.title}</span>
                  <span className="mt-1.5 block text-[16px] leading-[1.5] text-body">
                    {step.desc}
                  </span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 13 · Carrousel de portefeuille ────────────────────────────────── */}
      <section className="shell section-pad">
        <div className="section-head">
          <span className="kicker">{h.portfolioKicker}</span>
          <h2 className="h-section">{h.portfolioTitle}</h2>
          <p>{h.portfolioLede}</p>
        </div>
        <div data-reveal="fade">
          <PortfolioCarousel
            cards={h.portfolio}
            locale={l}
            prevLabel={h.portfolioPrev}
            nextLabel={h.portfolioNext}
            slideLabel={h.portfolioSlide}
          />
        </div>
      </section>

      {/* ── 14 · Écosystème : le texte au centre, les logos en nid d'abeille ── */}
      <div className="border-y border-rule bg-white">
        <section className="shell section-pad">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.15fr_1fr]">
            <LogoHive tiles={h.ecosystem.slice(0, 3)} className="hidden lg:flex" />

            <div className="mx-auto max-w-[520px] text-center" data-reveal>
              <span className="kicker">{h.ecosystemKicker}</span>
              <h2 className="h-section mt-4">{h.ecosystemTitle}</h2>
              <p className="mt-4 text-[19px] leading-[1.55] text-body">{h.ecosystemNote}</p>
              <Link href={href(l, "/fonctionnalites")} className="feature-link mx-auto mt-7">
                <span className="feature-link-text">{h.ecosystemCta}</span>
                <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" className="feature-link-icon">
                  <path d="M3.125 10h13.75M11.25 4.375 16.875 10l-5.625 5.625" fill="none" stroke="currentColor" strokeWidth="1.67" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>

            <LogoHive tiles={h.ecosystem.slice(3, 6)} className="hidden lg:flex" mirror />

            {/* Sous le seuil, les six logos en rangée. */}
            <div className="flex flex-wrap justify-center gap-3 lg:hidden">
              {h.ecosystem.map((e) => (
                <span key={e.title} className="logo-hex" title={e.title}>
                  <Image src={e.logo} alt={e.title} width={40} height={40} unoptimized />
                </span>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* ── 14 bis · Confiance : 5 immeubles, chacun sous sa cloche, en pleine largeur ; les garanties par-dessus ── */}
      <section className="relative overflow-hidden bg-ink text-white">
        <Image
          src={h.trustImage}
          alt={h.trustImageAlt}
          fill
          sizes="100vw"
          quality={95}
          data-parallax="0.12"
          className="parallax-cover object-cover object-[60%_45%]"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgb(14_16_20_/_0.72)_0%,rgb(14_16_20_/_0.5)_40%,rgb(14_16_20_/_0.85)_100%)]" />
        <div className="shell relative py-28 lg:py-36">
          <div className="max-w-[640px]" data-reveal>
            <span className="kicker !text-lime">{h.trustKicker}</span>
            <h2 className="mt-4 text-balance text-[clamp(32px,4.4vw,52px)] font-bold leading-[1.06] tracking-[-0.025em] text-white">
              {h.trustTitle}
            </h2>
            <p className="mt-5 max-w-[540px] text-[18px] leading-[1.55] text-white/80">{h.trustBody}</p>
            <Link href={href(l, "/securite")} className="link-arrow mt-7 !text-white">
              {h.trustCta}
            </Link>
          </div>
          <ul className="mt-16 grid gap-3 sm:grid-cols-2 lg:grid-cols-4" data-reveal-children>
            {h.trust.map((t) => (
              <li
                key={t.k}
                className="rounded-[20px] border border-white/15 bg-white/[0.08] p-6 backdrop-blur-xl transition-[border-color,background-color,translate] duration-500 hover:-translate-y-1 hover:border-lime/60 hover:bg-white/[0.13]"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-lime text-ink">
                  <SecurityIcon name={t.icon} size={20} />
                </span>
                <p className="mt-5 text-[13px] font-medium text-white/60">{t.k}</p>
                <p className="mt-1 text-[19px] font-bold leading-[1.25] text-white">{t.v}</p>
                <p className="mt-3 text-[14.5px] leading-[1.5] text-white/75">{t.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── 15 · Tarifs, en aperçu : trois cartes claires, la centrale mise en avant ── */}
      <section className="shell section-pad">
        <div className="section-head">
          <span className="kicker">{h.pricingKicker}</span>
          <h2 className="h-section">{h.pricingTitle}</h2>
        </div>
        <div className="grid gap-5 [grid-template-columns:repeat(auto-fit,minmax(min(230px,100%),1fr))]">
          {h.prices.map((p) => (
            <div
              key={p.name}
              className={`card card-lift flex flex-col px-8 py-9 ${
                p.featured ? "ring-live border-vivid/40" : ""
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-[17px] font-bold text-ink">{p.name}</h3>
                {p.featured && (
                  <span className="badge bg-lime text-[10.5px] text-ink">{h.pricingFeaturedBadge}</span>
                )}
              </div>
              <p className="tnum mt-5 text-[40px] font-bold leading-none text-ink">
                <span data-count>{p.amount}</span>
                <span className="block text-[13.5px] font-semibold text-soft">{p.unit}</span>
              </p>
              <p className="mt-3 text-[15px] leading-[1.5] text-body">{p.note}</p>
              <Link
                href={href(l, "/tarifs")}
                className={`btn mt-7 ${p.featured ? "btn-lime" : "btn-light"}`}
              >
                {h.pricingCardCta}
              </Link>
            </div>
          ))}
        </div>
        <div className="mt-8 flex justify-center">
          <Link href={href(l, "/tarifs")} className="feature-link">
            <span className="feature-link-text">{h.pricingLink}</span>
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" className="feature-link-icon">
              <path d="M3.125 10h13.75M11.25 4.375 16.875 10l-5.625 5.625" fill="none" stroke="currentColor" strokeWidth="1.67" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </section>

      {/* ── 16 · Reprise de données : même grille que les piliers ─────────── */}
      <div className="border-t border-rule bg-white">
        <section className="shell section-pad">
          <div className="grid items-center gap-12 [grid-template-columns:repeat(auto-fit,minmax(min(340px,100%),1fr))]">
            <div data-reveal="start">
              <span className="kicker">{h.importKicker}</span>
              <h2 className="h-section mt-4">{h.importTitle}</h2>
              <p className="mt-4 max-w-[520px] text-[18px] leading-[1.6] text-body">{h.importBody}</p>
              <ul className="list-check mt-6 gap-3.5">
                {h.importPoints.map((pt) => (
                  <li key={pt} className="text-[17px]">
                    {pt}
                  </li>
                ))}
              </ul>
              <Link href={href(l, "/contact")} className="btn btn-lg btn-lime mt-8">
                {h.importCta}
              </Link>
            </div>
            {illustration("import") && (
              <div data-reveal="end">
                <Scene
                  scene={illustration("import")!}
                  sizes="(max-width: 768px) 100vw, 600px"
                  className="mx-auto w-full max-w-[600px] !rounded-none"
                />
              </div>
            )}
          </div>
        </section>
      </div>

      {/* ── 17 · FAQ : six thèmes, recherche, et la porte de sortie WhatsApp ── */}
      <div className="bg-white">
        <section className="shell-narrow section-pad max-w-[960px]">
          <div className="section-head">
            <h2 className="h-section">{h.faqTitle}</h2>
            <p>{h.faqLede}</p>
          </div>
          <FaqTabs
            tabs={h.faqTabs}
            locale={l}
            searchPlaceholder={h.faqSearchPlaceholder}
            noResult={h.faqNoResult}
          />
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-5 rounded-2xl bg-action-tint px-6 py-6 sm:px-8" data-reveal="scale">
            <DariMotion clip="think" size={128} className="-my-6" />
            <div className="min-w-[220px] flex-1">
              <p className="text-[19px] font-bold text-ink">{h.faqStillTitle}</p>
              <p className="mt-1.5 max-w-[520px] text-[15.5px] leading-[1.5] text-body">{h.faqStillBody}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <AskDariButton label={h.faqStillCta} className="btn btn-lime" />
              <a
                href={whatsappHref(c.common.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-light"
              >
                {h.faqStillWhatsapp}
              </a>
            </div>
          </div>
        </section>
      </div>

      <FaqJsonLd
        video={{ name: h.video.name, description: h.video.description }}
        faq={h.faqTabs.flatMap((t) => t.items)}
        description={c.home.metaDescription}
        offers={c.tarifs.plans.map((p) => ({
          name: p.name,
          price: p.key === "cabinet" ? CABINET_TIERS[0].rate : PLANS[p.key].rate,
          ht: p.key === "cabinet",
        }))}
      />
    </>
  );
}

/** Balisage FAQPage + SoftwareApplication, avec une Offer par plan (prix catalogue par lot et par mois). */
function FaqJsonLd({
  video,
  faq,
  description,
  offers,
}: {
  video: { name: string; description: string };
  faq: { q: string; a: string }[];
  description: string;
  offers: { name: string; price: number; ht: boolean }[];
}) {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE.url}/#organization`,
        name: SITE.name,
        url: SITE.url,
        logo: `${SITE.url}/images/logo.png`,
        email: SITE.emails.contact,
        address: { "@type": "PostalAddress", addressLocality: SITE.city, addressCountry: "MA" },
        sameAs: [SITE.social.facebook, SITE.social.instagram, SITE.social.linkedin],
      },
      {
        "@type": "VideoObject",
        name: video.name,
        description: video.description,
        thumbnailUrl: [`${SITE.url}${SITE.proofLoop.poster}`],
        contentUrl: `${SITE.url}${SITE.proofLoop.mp4}`,
        uploadDate: SITE.proofLoop.uploadDate,
        duration: SITE.proofLoop.duration,
        inLanguage: "fr",
        publisher: { "@id": `${SITE.url}/#organization` },
      },
      {
        "@type": "SoftwareApplication",
        name: "SyndicUp",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web, iOS, Android",
        inLanguage: ["fr-MA", "ar-MA"],
        description,
        offers: offers.map((o) => ({
          "@type": "Offer",
          name: o.name,
          price: String(o.price),
          priceCurrency: "MAD",
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: String(o.price),
            priceCurrency: "MAD",
            unitText: "lot / mois",
            valueAddedTaxIncluded: !o.ht,
          },
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
