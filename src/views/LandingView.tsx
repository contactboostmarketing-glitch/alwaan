import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { getCategory, getProduct, defaultZone, tiersOf } from '@/lib/catalog';
import { deliveryDate, fmtDay } from '@/lib/delivery';
import { round, unitAt } from '@/lib/pricing';
import { currentSeason, orderBy } from '@/lib/seasons';
import { getLanding, type Landing } from '@/lib/landings';
import { LANDING_CONTENT, type LandingCtx } from '@/lib/landingContent';
import { ROLY_VIEWS } from '@/lib/rolyViews';
import { SITE_URL } from '@/lib/site';
import { Breadcrumbs, Faq, JsonLd, LinkChips, Perks, ProductCard } from '@/components/ui';
import { Garment } from '@/components/Garment';
import { Price } from '@/components/Price';
import { PriceExamples } from '@/components/PriceExamples';
import { PriceText } from '@/components/PriceText';
import { plainPrices } from '@/lib/priceToken';
import { I } from '@/components/Icons';
import { categoryL, colorName, href, productL, tr, type Lang } from '@/i18n';
import { alternates } from '@/i18n/seo';

// Pages d'atterrissage SEO (bonnet personnalisé, flocage de t-shirt, textile publicitaire) : même mise en page que la page hub
// « Vêtements de travail personnalisés ». Dates de livraison et date limite de Noël recalculées chaque jour (revalidate).

const locOf = (lang: Lang) => (lang === 'en' ? 'en-GB' : 'fr-FR');

/** Date limite de commande pour Noël (seasons.ts, orderBy), formatée ; vide hors période. */
function seasonCtx(lang: Lang): LandingCtx {
  const season = currentSeason(), until = orderBy(season);
  if (!until || !season.deadline) return {};
  const target = new Date(new Date().getFullYear(), season.deadline[0] - 1, season.deadline[1]);
  return { until: until.toLocaleDateString(locOf(lang), { weekday: 'long', day: 'numeric', month: 'long' }), target: target.toLocaleDateString(locOf(lang), { day: 'numeric', month: 'long' }) };
}

export function landingMeta(id: Landing['id'], lang: Lang): Metadata {
  const l = getLanding(id), t = LANDING_CONTENT[id](lang, {});
  const title = plainPrices(t.title, lang), description = plainPrices(t.description, lang);
  return { title, description, alternates: alternates(lang, l.path), openGraph: { title, description } };
}

/** Prix tout compris par palier (casquettes, bonnets) : quantité, prix par pièce, exemple de total. */
function Ladder({ slug, lang }: { slug: string; lang: Lang }) {
  const p = getProduct(slug)!, z = [defaultZone(p)], ts = tiersOf(p);
  const unit = lang === 'en' ? productL(lang, p).name.split(' ').pop() : p.name.split(' ')[0].toLowerCase();
  const range = (i: number) => {
    const from = ts[i][0], to = ts[i + 1]?.[0];
    if (lang === 'en') return to ? `${from} to ${to - 1} piece${to - 1 > 1 ? 's' : ''}` : `${from} pieces or more`;
    return to ? `${from} à ${to - 1} pièce${to - 1 > 1 ? 's' : ''}` : `${from} pièces et plus`;
  };
  return (
    <div className="ladder">
      <table className="size-tbl">
        <thead><tr><th>{lang === 'en' ? 'Quantity' : 'Quantité'}</th><th>{lang === 'en' ? `Price per ${unit}` : `Prix par ${unit}`}</th><th>{lang === 'en' ? 'Example total' : 'Exemple de total'}</th></tr></thead>
        <tbody>{ts.map(([m], i) => {
          const pu = unitAt({ slug, zones: z }, m);
          return (
            <tr key={m}><td>{range(i)}</td><td><Price ht={pu} /></td>
              <td>{m === 1 ? <small>{lang === 'en' ? 'for 1 piece' : 'pour 1 pièce'}</small> : <><span className="nw"><Price ht={round(pu * m)} /></span><small>{lang === 'en' ? `for ${m} pieces` : `pour ${m} pièces`}</small></>}</td></tr>
          );
        })}</tbody>
      </table>
    </div>
  );
}

/** Une carte par coloris : vraie photo du fabricant, lien vers le configurateur avec la couleur choisie. */
function Colors({ slug, lang }: { slug: string; lang: Lang }) {
  const p = productL(lang, getProduct(slug)!);
  return (
    <div className="grid g4 landing-colors">{p.colors.map((c) => {
      const photo = ROLY_VIEWS[slug]?.[c]?.f, name = colorName(lang, c);
      return (
        <Link key={c} className="pcard" href={`${href(lang, `/produits/${slug}`)}?couleur=${c.slice(1)}`}>
          <div className="img">{photo
            ? <img src={photo} alt={lang === 'en' ? `${p.name}, ${name.toLowerCase()}, to customise with your logo` : `${p.name} coloris ${name.toLowerCase()}, à personnaliser avec votre logo`} loading="lazy" decoding="async" width={600} height={600} />
            : <Garment slug={slug} color={c} />}</div>
          <strong>{name}</strong>
          <small>{lang === 'en' ? 'Customise this colour' : 'Personnaliser ce coloris'}</small>
        </Link>
      );
    })}</div>
  );
}

export function LandingView({ id, lang }: { id: Landing['id']; lang: Lang }) {
  const l = getLanding(id), ctx = seasonCtx(lang), t = LANDING_CONTENT[id](lang, ctx);
  // Sans catégorie mère (textile publicitaire) : fil d'Ariane Vêtements › page, catalogue = page hub.
  const parent = l.parent ? categoryL(lang, getCategory(l.parent)!) : undefined;
  const to = (path: string) => href(lang, path);
  const hub = to('/vetements-de-travail-personnalises');
  const links = (xs: [string, string][]) => xs.map(([label, path]): [string, string] => [label, to(path)]);
  const perks = t.perks.map(([ic, p]): [string, ReactNode] => [ic, <PriceText key={ic} text={p.replace('{d}', fmtDay(deliveryDate(), lang))} />]);
  const url = SITE_URL + to(l.path);
  return (
    <>
      <Breadcrumbs lang={lang} items={[[tr(lang, 'Vêtements'), hub], ...(parent ? [[parent.name, to(`/vetements/${parent.slug}`)] as [string, string]] : []), [t.crumb]]} />
      <section className="wrap workwear landing">
        <span className="season-kicker"><I name={t.kicker[0]} size={16} /> {t.kicker[1]}</span>
        <h1>{t.h1}</h1>
        <p className="lead"><PriceText text={t.lead} /></p>
        <Perks items={perks} />
        {ctx.until && ctx.target && <p className="season-deadline"><I name="clock" size={16} /> {t.deadline.replace('{d}', ctx.until).replace('{t}', ctx.target)}</p>}
        <div className="ctas">{t.ctas.map(([label, path], i) => <Link key={path} className={`btn ${i ? 'line' : 'cta'}`} href={to(path)}>{label}</Link>)}</div>

        <div className="seo1">
          {t.sections.map((s) => (
            <section key={s.h2}>
              <h2 className="mt">{s.h2}</h2>
              {s.p.map((p) => <p key={p.slice(0, 48)}><PriceText text={p} /></p>)}
              {s.colors && <Colors slug={s.colors} lang={lang} />}
              {s.ladder && <Ladder slug={s.ladder} lang={lang} />}
              {s.prices && <PriceExamples rows={s.prices} lang={lang} />}
              {s.products && <div className="grid g4 landing-products">{s.products.flatMap((slug) => { const p = getProduct(slug); return p ? [<ProductCard key={slug} p={p} lang={lang} />] : []; })}</div>}
              {/* Les guides n'existent qu'en français : liens retirés de la version anglaise. */}
              {s.links && <LinkChips links={links(lang === 'en' ? s.links.filter(([, path]) => !path.startsWith('/guides/')) : s.links)} />}
            </section>
          ))}

          <h2 className="mt">{t.faqH}</h2>
          <Faq lang={lang} items={t.faq} />
          <div className="ctas"><Link className="btn cta" href={to(t.ctas[0][1])}>{t.ctas[0][0]}</Link><Link className="btn line" href={to('/devis')}>{lang === 'en' ? 'Request a quote' : 'Demander un devis'}</Link></div>
          <LinkChips title={t.moreH} links={links(t.more)} />
        </div>
      </section>
      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'Service', name: t.h1, serviceType: t.service, description: plainPrices(t.lead, lang), url, inLanguage: lang,
        provider: { '@type': 'LocalBusiness', name: 'alwaan', url: SITE_URL, address: { '@type': 'PostalAddress', streetAddress: '121 rue Léon Gambetta', postalCode: '59320', addressLocality: 'Haubourdin', addressCountry: 'FR' } },
        areaServed: t.countries.map((name) => ({ '@type': 'Country', name })),
        hasOfferCatalog: parent
          ? { '@type': 'OfferCatalog', name: parent.name, url: SITE_URL + to(`/vetements/${parent.slug}`) }
          : { '@type': 'OfferCatalog', name: tr(lang, 'Vêtements de travail personnalisés'), url: SITE_URL + hub },
      }} />
    </>
  );
}
