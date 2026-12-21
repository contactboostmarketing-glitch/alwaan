import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProduct, getSector, productsIn, zonesFor, type Product } from '@/lib/catalog';
import { PACKS, SECTOR_PACK, type Pack } from '@/lib/packs';
import { round, unitAt } from '@/lib/pricing';
import { Price } from '@/components/Price';
import { Breadcrumbs, LinkChips, Perks, ProductCard } from '@/components/ui';
import { guidesForSector } from '@/lib/guides';
import { landingLinks } from '@/lib/landings';
import { categoryBySlug, href, productL, sectorL, tr, zonesL, type Lang } from '@/i18n';
import { alternates } from '@/i18n/seo';

export function sectorMeta(lang: Lang, slug: string): Metadata {
  const s0 = getSector(slug); if (!s0) return {};
  const s = sectorL(lang, s0);
  return { title: s.h1, description: s.intro, alternates: alternates(lang, `/metiers/${s.slug}`) };
}

/** Emplacements d'un pack sur un vêtement (comme l'assistant) : cœur, ou cœur + dos quand le vêtement a un dos. */
const packZones = (p: Product, place: Pack['place']) => {
  const valid = zonesFor(p).map((z) => z.id);
  const z = (place === 'heart-back' ? ['heart', 'back'] : ['heart']).filter((x) => valid.includes(x));
  return z.length ? z : [valid[0]];
};

/** Tenue type du métier : le pack, les quantités pour une équipe d'exemple, le prix par pièce et le total, puis pack ou devis. */
function TypicalOutfit({ lang, sector }: { lang: Lang; sector: string }) {
  const cfg = SECTOR_PACK[sector], pk = cfg && PACKS.find((x) => x.id === cfg.pack);
  if (!cfg || !pk) return null;
  const en = lang === 'en', people = cfg.people;
  const rows = pk.products.flatMap((slug) => { const p = getProduct(slug); return p ? [p] : []; });
  const pool = people * rows.length; // même logo sur toutes les pièces : la remise porte sur l'ensemble
  const lines = rows.map((p) => {
    const zones = packZones(p, pk.place);
    return { p, where: zonesL(lang, p).filter((z) => zones.includes(z.id)).map((z) => z.name.toLowerCase()).join(' + '), unit: unitAt({ slug: p.slug, zones }, pool) };
  });
  const perPerson = round(lines.reduce((a, l) => a + l.unit, 0));
  return (
    <section className="outfit">
      <h2 className="mt">{en ? `Typical outfit: ${pk.en.name.toLowerCase()}` : `La tenue type : ${pk.fr.name.toLowerCase()}`}</h2>
      <p className="muted">{en
        ? `Example for a team of ${people}, same logo on every piece: ${pool} pieces in total, so the quantity discount applies to all of them. Change the models, colours and quantities as you wish.`
        : `Exemple pour une équipe de ${people} personnes, même logo sur chaque pièce : ${pool} pièces au total, la remise de quantité s'applique à l'ensemble. Modèles, couleurs et quantités se modifient librement.`}</p>
      <table className="size-tbl outfit-tbl">
        <thead><tr><th>{en ? 'Item' : 'Article'}</th><th>{en ? 'Qty' : 'Qté'}</th><th>{en ? 'Price per piece' : 'Prix par pièce'}</th></tr></thead>
        <tbody>
          {lines.map(({ p, where, unit }) => (
            <tr key={p.slug}><td><Link href={href(lang, `/produits/${p.slug}`)}>{productL(lang, p).name}</Link> <small className="muted">{en ? `logo: ${where}` : `logo : ${where}`}</small></td><td>{people}</td><td><Price ht={unit} /></td></tr>
          ))}
          <tr className="sum"><td>{en ? 'Per person' : 'Par personne'}</td><td>{rows.length}</td><td><Price ht={perPerson} /></td></tr>
          <tr className="sum"><td>{en ? `Whole team (${people} people)` : `Toute l'équipe (${people} personnes)`}</td><td>{pool}</td><td><Price ht={round(perPerson * people)} /></td></tr>
        </tbody>
      </table>
      <div className="ctas">
        <Link className="btn cta" href={`${href(lang, '/assistant')}?pack=${pk.id}`}>{en ? 'Order this pack with my logo' : 'Commander ce pack avec mon logo'}</Link>
        <Link className="btn line" href={href(lang, '/devis')}>{en ? 'Request a quote' : 'Demander un devis'}</Link>
      </div>
    </section>
  );
}

/** Pages métier : SEO local au métier et pages d'arrivée des campagnes Google Ads / Meta. */
export function SectorView({ lang, slug }: { lang: Lang; slug: string }) {
  const s0 = getSector(slug);
  if (!s0) notFound();
  const s = sectorL(lang, s0);
  const t = (x: string) => tr(lang, x);
  return (
    <>
      <Breadcrumbs lang={lang} items={[[t('Métiers')], [s.name]]} />
      <section className="wrap">
        <div className="cat-head">
          <div><h1>{s.h1}</h1><p className="mt8">{s.intro}</p></div>
          <Perks items={[['one', t('Dès 1 pièce')], ['eye', t('Maquette en direct')], ['truck', t('Expédié en 7 jours ouvrés')]]} />
        </div>
        <TypicalOutfit lang={lang} sector={s.slug} />
        {s.categories.map((ck) => {
          const c = categoryBySlug(lang, ck)!;
          return (
            <div key={ck}>
              <div className="sec-head mt"><h2>{c.name}</h2><Link className="link" href={href(lang, `/vetements/${ck}`)}>{lang === 'en' ? `All ${c.name.toLowerCase()}` : `Toute la gamme ${c.name.toLowerCase()}`}</Link></div>
              <div className="grid">{productsIn(ck).map((p) => <ProductCard key={p.slug} p={p} lang={lang} />)}</div>
            </div>
          );
        })}
        <LinkChips title={t('Voir aussi')} links={landingLinks(lang, { sector: s.slug }).map(([l, to]): [string, string] => [l, href(lang, to)])} />
        {lang === 'fr' && guidesForSector(s.slug).length > 0 && (
          <LinkChips title="Nos conseils" links={guidesForSector(s.slug).map((g) => [g.title, `/guides/${g.slug}`])} />
        )}
      </section>
    </>
  );
}
