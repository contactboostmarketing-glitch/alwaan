import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { CATEGORIES, GENERAL_FAQ, PRODUCTS, RELAY_HT, SECTORS, SHIPPING_HT, VAT, defaultColor, defaultZone, fromPrice, fromQty, getCategory, getProduct, customName } from '@/lib/catalog';
import { BLANK_DAYS, PRODUCTION_DAYS } from '@/lib/delivery';
import { onOrderDays } from '@/lib/stockTypes';
import { productImageUrls } from '@/lib/productImages';
import { ProductLd, ProductLdStatic } from '@/components/ProductLd';
import { unitAt } from '@/lib/pricing';
import { Configurator } from '@/components/Configurator';
import { Garment } from '@/components/Garment';
import { Price } from '@/components/Price';
import { ReviewList } from '@/components/ReviewList';
import { publishedReviews, stats } from '@/lib/reviews';
import { Breadcrumbs, Faq, Icon, LinkChips, MoreInfo, ProductCard } from '@/components/ui';
import { SITE_URL } from '@/lib/site';
import { categoryL, colorName, generalFaq, href, productL, sectorL, tr, zonesL, type Lang } from '@/i18n';
import { alternates } from '@/i18n/seo';
import { landingLinks } from '@/lib/landings';

export function productMeta(lang: Lang, slug: string): Metadata {
  const p0 = getProduct(slug); if (!p0) return {};
  const p = productL(lang, p0);
  const sizes = p.sizes === 'TU' ? tr(lang, 'taille unique') : p.sizes;
  return {
    title: lang === 'en' ? `Custom ${p.name} with your logo` : `${p.name} personnalisable à votre logo`,
    description: lang === 'en'
      ? `${p.name}: ${p.type.toLowerCase()}, ${p.colors.length} colours, ${sizes}. Your logo printed from 1 piece, live mock-up, shipped in 7 business days.`
      : `${p.name} : ${p.type.toLowerCase()}, ${p.colors.length} coloris, ${sizes}. Marquage de votre logo dès 1 pièce, maquette en direct, expédition en 7 jours ouvrés.`,
    alternates: alternates(lang, `/produits/${p.slug}`),
  };
}

export async function ProductView({ lang, slug }: { lang: Lang; slug: string }) {
  const p0 = getProduct(slug);
  if (!p0) notFound();
  const p = productL(lang, p0);
  const c = categoryL(lang, getCategory(p.category)!);
  const t = (s: string, v?: Record<string, string | number>) => tr(lang, s, v);
  const related = [...PRODUCTS.filter((x) => x.category === p.category && x.slug !== p.slug), ...PRODUCTS.filter((x) => x.bestseller && x.category !== p.category)].slice(0, 4);
  const [mat, weight] = p.composition.split('·').map((x) => x.trim());
  // Avis publiés : ceux du produit, sinon ceux de la boutique (affichés comme tels).
  const reviews = await publishedReviews();
  const rs = stats(reviews, p.slug);
  // Balisage Product (fiches marchandes Google) : photo lisible par Google, offre au prix affiché pour 1 pièce (TTC, comme
  // le flux Merchant), livraison France / Belgique, retours. Variante textile vierge (?vierge=1) : son prix, son délai, ses retours.
  const url = `${SITE_URL}${href(lang, `/produits/${p.slug}`)}`;
  const ttc = (ht: number) => (ht * (1 + VAT)).toFixed(2);
  const days = (min: number, max: number) => ({ '@type': 'QuantitativeValue', minValue: min, maxValue: max, unitCode: 'DAY' });
  const shipping = (blank: boolean) => [SHIPPING_HT, RELAY_HT].map((rate) => ({
    '@type': 'OfferShippingDetails',
    shippingRate: { '@type': 'MonetaryAmount', value: ttc(rate), currency: 'EUR' },
    shippingDestination: ['FR', 'BE'].map((addressCountry) => ({ '@type': 'DefinedRegion', addressCountry })),
    deliveryTime: {
      '@type': 'ShippingDeliveryTime',
      handlingTime: days(blank ? BLANK_DAYS : PRODUCTION_DAYS, (blank ? BLANK_DAYS : PRODUCTION_DAYS) + onOrderDays(blank)),
      transitTime: days(1, 3),
      businessDays: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map((d) => `https://schema.org/${d}`) },
    },
  }));
  // Personnalisé : fabriqué sur mesure, pas de rétractation (un défaut est refait). Vierge : 14 jours, retour par colis aux frais du client (CGV art. 9).
  const returns = (blank: boolean) => (blank
    ? { '@type': 'MerchantReturnPolicy', applicableCountry: ['FR', 'BE'], returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow', merchantReturnDays: 14, returnMethod: 'https://schema.org/ReturnByMail', returnFees: 'https://schema.org/ReturnFeesCustomerResponsibility' }
    : { '@type': 'MerchantReturnPolicy', applicableCountry: ['FR', 'BE'], returnPolicyCategory: 'https://schema.org/MerchantReturnNotPermitted' });
  const offer = (blank: boolean) => ({
    '@type': 'Offer', priceCurrency: 'EUR', price: ttc(blank ? p0.price : unitAt({ slug: p.slug, zones: [defaultZone(p0)] }, 1)),
    availability: 'https://schema.org/InStock', itemCondition: 'https://schema.org/NewCondition', url: blank ? `${url}?vierge=1` : url,
    shippingDetails: shipping(blank), hasMerchantReturnPolicy: returns(blank),
  });
  const ld = {
    '@context': 'https://schema.org', '@type': 'Product', name: p.name, description: `${p.type}. ${p.composition}.`, inLanguage: lang, url,
    image: productImageUrls(p.slug, defaultColor(p0), 3),
    brand: { '@type': 'Brand', name: 'alwaan' }, category: c.name, color: p.colors.map((x) => colorName(lang, x)).join(', '), material: p.composition,
    ...(rs.count ? {
      aggregateRating: { '@type': 'AggregateRating', ratingValue: rs.avg, reviewCount: rs.count, bestRating: 5, worstRating: 1 },
      review: rs.list.slice(0, 5).map((r) => ({ '@type': 'Review', author: { '@type': 'Person', name: r.name }, datePublished: r.createdAt.slice(0, 10), reviewBody: r.text, reviewRating: { '@type': 'Rating', ratingValue: r.rating, bestRating: 5 } })),
    } : {}),
    offers: offer(false),
  };
  const ldBlank = { ...ld, description: `${p.type}. ${p.composition}. ${lang === 'en' ? 'Blank, unprinted.' : 'Textile vierge, sans marquage.'}`, offers: offer(true) };
  return (
    <>
      <Breadcrumbs lang={lang} items={[[c.name, href(lang, `/vetements/${c.slug}`)], [p.name]]} />
      <section className="wrap">
        {/* Rendu serveur de l'en-tête de la fiche (H1, prix, visuel) à la place du configurateur le temps qu'il charge : pas de saut de mise en page. */}
        <Suspense fallback={
          <div className="pdp pdp-skel">
            <div className="gallery"><div className="stage"><Garment slug={p.slug} color={defaultColor(p0)} /></div></div>
            <div className="buy">
              <div>
                <h1 className="pdp-title">{p.name}</h1>
                <p className="muted">{p.type} · {p.composition}</p>
                <p className="from">{t('dès')} <b><Price ht={fromPrice(p0)} /></b> {t('la pièce dès {n} pièces', { n: fromQty(p0) })}, {t('marquage {z} compris', { z: zonesL(lang, p0)[0].name.toLowerCase() })} <span className="muted">· <Price ht={unitAt({ slug: p0.slug, zones: [defaultZone(p0)] }, 1)} /> {t('pour 1 pièce')}</span></p>
              </div>
              <div className="skel-block" aria-hidden="true" />
            </div>
          </div>
        }><Configurator slug={p.slug} /></Suspense>
        <div className="asst-cta"><span><b>{t('Pas le temps ?')}</b> {t('L\'assistant fait tout.')}</span><Link className="btn line small" href={href(lang, '/assistant')}>{t('Essayer')}</Link></div>
        <div className="seo1">
          <div className="spec-ic">
            <span><Icon name="shirt" /><b>{mat}</b></span>
            {weight && <span><Icon name="tag" /><b>{weight}</b></span>}
            <span><Icon name="one" /><b>{p.sizes === 'TU' ? t('Taille unique') : p.sizes}</b></span>
            <span><Icon name="redo" /><b>40 °C</b></span>
          </div>
          <MoreInfo title={t('Caractéristiques')}>
            <dl className="spec">
              <dt>{t('Composition')}</dt><dd>{p.composition}</dd>
              <dt>{t('Tailles')}</dt><dd>{p.sizes === 'TU' ? t('Taille unique réglable') : p.sizes}</dd>
              <dt>{t('Coloris')}</dt><dd>{p.colors.map((x) => colorName(lang, x)).join(', ')}</dd>
              <dt>{t('Marquage')}</dt><dd>{t('Impression DTF haute définition : couleurs vives, dégradés, tous textiles')}</dd>
              <dt>{t('Entretien')}</dt><dd>{t('Lavage 40 °C sur l\'envers, pas de sèche-linge')}</dd>
            </dl>
          </MoreInfo>
          <h2 className="mt">{t('Questions')}</h2>
          <Faq lang={lang} items={[...c.faq, generalFaq(lang, GENERAL_FAQ)[3]]} />
          <LinkChips title={t('Voir aussi')} links={[
            ...landingLinks(lang, { product: p.slug }).map(([l, to]): [string, string] => [l, href(lang, to)]),
            [lang === 'en' ? `All ${c.name.toLowerCase()}` : `Toute la gamme ${c.name.toLowerCase()}`, href(lang, `/vetements/${c.slug}`)],
            ...SECTORS.filter((s) => s.categories.includes(c.slug)).map((s0): [string, string] => { const s = sectorL(lang, s0); return [lang === 'en' ? `${s.name} uniforms` : `Tenues ${s.name.toLowerCase()}`, href(lang, `/metiers/${s.slug}`)]; }),
            ...CATEGORIES.filter((o) => o.slug !== c.slug).slice(0, 3).map((o): [string, string] => { const x = categoryL(lang, o); return [lang === 'en' ? `Custom ${x.name.toLowerCase()}` : customName(x), href(lang, `/vetements/${o.slug}`)]; }),
          ]} />
        </div>
        <ReviewList reviews={reviews} slug={p.slug} lang={lang} />
        <div className="sec-head mt"><h2>{t('Souvent commandés ensemble')}</h2></div>
        <div className="grid">{related.map((x) => <ProductCard key={x.slug} p={x} lang={lang} />)}</div>
      </section>
      <Suspense fallback={<ProductLdStatic data={ld} />}><ProductLd printed={ld} blank={ldBlank} /></Suspense>
    </>
  );
}
