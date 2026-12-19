import { htTok } from '@/lib/priceToken';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CATEGORIES, FREE_SHIPPING_HT, PRODUCTS, RELAY_HT, SECTORS, SHIPPING_HT, customName, defaultZone, tiersLabel, zonesFor } from '@/lib/catalog';
import { CITIES, distanceKm, getCity } from '@/lib/cities';
import { GUIDES } from '@/lib/guides';
import { eur } from '@/lib/pricing';
import { PriceExamples } from '@/components/PriceExamples';
import { deliveryDate, fmtDay } from '@/lib/delivery';
import { Breadcrumbs, Faq, JsonLd, LinkChips, ProductCard } from '@/components/ui';
import { I } from '@/components/Icons';
import { SITE_URL } from '@/lib/site';

export const dynamicParams = false;
export const revalidate = 86400;
export const generateStaticParams = () => CITIES.map((c) => ({ ville: c.slug }));
export async function generateMetadata({ params }: { params: Promise<{ ville: string }> }): Promise<Metadata> {
  const c = getCity((await params).ville);
  if (!c) return {};
  return { title: `Vêtements personnalisés à ${c.name} : polos, t-shirts, tabliers à votre logo`, description: `Vêtements de travail et t-shirts personnalisés à votre logo pour ${c.name} (${c.area}) : dès 1 pièce, maquette en direct, imprimés dans notre atelier du Nord et livrés en quelques jours.`, alternates: { canonical: `/vetements-personnalises/${c.slug}` } };
}

export default async function Page({ params }: { params: Promise<{ ville: string }> }) {
  const c = getCity((await params).ville);
  if (!c) notFound();
  const products = c.focus.flatMap((cat) => { const l = PRODUCTS.filter((p) => p.category === cat); const x = l.find((p) => p.bestseller) ?? l[0]; return x ? [x] : []; });
  const others = CITIES.filter((x) => x.slug !== c.slug && x.country === c.country).slice(0, 6);
  const when = fmtDay(deliveryDate());
  // Contenu propre à chaque ville : distance réelle à l'atelier, exemples de prix des modèles du secteur, conseils liés.
  const km = distanceKm(c);
  const rows = products.slice(0, 3).map((p) => ({ slug: p.slug, zones: [defaultZone(p)], label: `${p.name}, logo ${zonesFor(p)[0].name.toLowerCase()}` }));
  // Guides du métier principal de la ville d'abord (restaurant, chantier, club…), puis ceux de ses vêtements phares.
  const guides = [...new Set([...c.sectors.flatMap((x) => GUIDES.filter((g) => g.sectors?.includes(x))), ...GUIDES.filter((g) => g.categories.includes(c.focus[0]))])].slice(0, 3);
  const sectorQ: [string, string][] = [
    ...(c.sectors.includes('btp-logistique') ? [[`Vos gilets haute visibilité conviennent-ils aux chantiers et entrepôts de ${c.name} ?`, 'Nos vêtements haute visibilité sont conformes à la norme EN ISO 20471 (classe indiquée sur la fiche produit et l\'étiquette). Le logo ne recouvre ni les bandes rétroréfléchissantes ni la surface fluorescente minimale : la conformité est conservée. Le détail est dans notre guide sur la norme.'] as [string, string]] : []),
    ...(c.sectors.includes('restauration') ? [[`Quel tablier choisir pour un restaurant ou un café de ${c.name} ?`, 'Tablier à bavette avec poche pour la salle et la cuisine, tablier court (mi-long) pour le service en salle ou au comptoir. Le logo se place sur la poche ou en grand sur le devant. Notre guide compare les modèles.'] as [string, string]] : []),
    ...(c.sectors.includes('evenementiel-associations') ? [[`Comment équiper un club ou une association de ${c.name} sans avancer tout l'argent ?`, 'Avec la boutique du club : chaque adhérent commande et paie sa tenue en ligne, livrée chez lui, et le club reçoit une commission en bons d\'achat. Pour une commande groupée, le lien d\'équipe récupère les tailles de chacun.'] as [string, string]] : []),
    ...(c.country === 'BE' ? [['Les prix et la livraison sont-ils les mêmes en Belgique ?', `Oui : mêmes prix, et livraison offerte dès ${htTok(FREE_SHIPPING_HT)} d'articles. En dessous, ${htTok(SHIPPING_HT)} à domicile ou en entreprise, ou ${htTok(RELAY_HT)} en point relais.`] as [string, string]] : []),
  ];
  const faq: [string, string][] = [
    [`Livrez-vous à ${c.name} ?`, `Oui. Nous livrons partout ${c.country === 'BE' ? 'en Belgique' : 'en France'}, ${c.name} compris. Délai indicatif : production en 7 jours ouvrés après validation de la maquette, puis 1 à 3 jours de transport${c.near ? ', souvent moins vers ' + c.name + ', toute proche de notre atelier' : ''}. En express, quand tous les articles du panier sont en stock à l'atelier : 4 jours ouvrés de production.`],
    ['Y a-t-il un minimum de commande ?', `Non, dès 1 pièce. Le prix du marquage baisse avec la quantité : ${tiersLabel()}, en cumulant toutes les pièces au même logo. La remise porte sur le marquage, pas sur le vêtement.`],
    ...sectorQ,
    ['Où sont imprimés les vêtements ?', 'Dans notre atelier à Haubourdin, près de Lille. Chaque commande est photographiée avant l\'envoi.'],
    ['Comment récupérer les tailles de toute l\'équipe ?', 'Avec le lien d\'équipe : vous le partagez, chacun entre son nom, son prénom et sa taille, et votre panier se remplit seul.'],
  ];
  return (
    <>
      <Breadcrumbs items={[[`Vêtements personnalisés à ${c.name}`]]} />
      <section className="wrap">
        <span className="season-kicker"><I name="truck" size={16} /> {c.area}</span>
        <h1>Vêtements personnalisés à {c.name}</h1>
        <p className="lead">{c.angle}</p>
        <ul className="perks"><li><I name="eye" className="ico" /> Maquette en direct</li><li><I name="one" className="ico" /> Dès 1 pièce</li><li><I name="truck" className="ico" /> Commandé aujourd&apos;hui, reçu vers le {when}</li><li><I name="home" className="ico" /> Imprimé dans le Nord</li></ul>
        <div className="ctas mt"><Link className="btn cta" href="/assistant">Créer ma tenue en 1 minute</Link><Link className="btn line" href="/lien-equipe"><I name="users" size={18} /> Lien d&apos;équipe</Link></div>
        <h2 className="mt">Les plus demandés à {c.name}</h2>
        <div className="grid g4">{products.map((p) => <ProductCard key={p.slug} p={p} />)}</div>
        <h2 className="mt">Imprimé à {km} km de {c.name}</h2>
        <p>Notre atelier d&apos;Haubourdin est à environ {km} km de {c.name} à vol d&apos;oiseau. Vos vêtements y sont imprimés en DTF, contrôlés en photo puis expédiés {c.country === 'BE' ? 'en Belgique' : ''} en Colissimo ou en point relais Mondial Relay. Une commande passée aujourd&apos;hui est reçue vers le {when} (délai indicatif, 7 jours ouvrés de production puis le transport).</p>
        <h2 className="mt">Exemples de prix pour une équipe à {c.name}</h2>
        <p className="muted">Prix par pièce avec votre logo, selon le nombre de pièces au même logo, sans frais de préparation.</p>
        <PriceExamples rows={rows} />
        {guides.length > 0 && <LinkChips title="Nos conseils" links={guides.map((g) => [g.title, `/guides/${g.slug}`] as [string, string])} />}
        <LinkChips title="Par métier" links={SECTORS.filter((s) => c.sectors.includes(s.slug)).map((s) => [`Tenues ${s.name.toLowerCase()}`, `/metiers/${s.slug}`] as [string, string])} />
        <LinkChips title="Tous nos vêtements" links={[['Vêtements de travail personnalisés', '/vetements-de-travail-personnalises'], ...CATEGORIES.map((x) => [customName(x), `/vetements/${x.slug}`] as [string, string])]} />
        <h2 className="mt">Questions fréquentes</h2>
        <Faq items={faq} />
        <LinkChips title="Autres villes" links={others.map((x) => [x.name, `/vetements-personnalises/${x.slug}`] as [string, string])} />
      </section>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Service', name: `Vêtements personnalisés à ${c.name}`, provider: { '@type': 'LocalBusiness', name: 'alwaan', url: SITE_URL, address: { '@type': 'PostalAddress', addressLocality: 'Haubourdin', postalCode: '59320', addressCountry: 'FR' } }, areaServed: { '@type': 'City', name: c.name }, url: `${SITE_URL}/vetements-personnalises/${c.slug}` }} />
    </>
  );
}
