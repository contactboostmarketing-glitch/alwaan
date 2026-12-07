// Pages d'atterrissage SEO (hors catégories) : adresse FR et EN, libellés des liens entrants et pages qui y renvoient.
// Registre léger (sans le contenu) : utilisable aussi dans les composants client (pied de page).
// Le contenu de chaque page est dans src/lib/landingContent.ts, le rendu dans src/views/LandingView.tsx.
// Requêtes visées : extraction Semrush du 29/11/2026 (docs/semrush-synthese-seo.md, opportunités 1 et 2)
// et classement du 23/11/2026 (docs/seo-calendrier.md, rang 4 : textile publicitaire).
import { productsIn } from './catalog';
import type { Lang } from '@/i18n';

export type Landing = {
  id: 'bonnet' | 'flocage' | 'pub';
  path: string; // adresse française
  enPath: string; // adresse anglaise
  parent?: string; // catégorie mère (fil d'Ariane, maillage) ; absente : page fille de la page hub (plusieurs catégories)
  nav: Record<Lang, string>; // libellé court (pied de page)
  chip: Record<Lang, string>; // libellé des liens depuis les catégories et les fiches produits
  from: { categories: string[]; products: string[]; sectors?: string[] }; // pages qui renvoient vers la page d'atterrissage
};

export const LANDINGS: Landing[] = [
  {
    id: 'bonnet', path: '/bonnet-personnalise', enPath: '/en/custom-beanie', parent: 'casquettes-personnalisees',
    nav: { fr: 'Bonnet personnalisé', en: 'Custom beanies' },
    chip: { fr: 'Bonnet personnalisé : prix, coloris, délais', en: 'Custom beanie: prices, colours, lead times' },
    // Catégorie mère, fiche du bonnet et pages d'hiver (sweats, vestes et polaires).
    from: { categories: ['casquettes-personnalisees', 'sweats-personnalises', 'vestes-personnalisees'], products: ['bonnet-rosmal'] },
  },
  {
    id: 'flocage', path: '/flocage-t-shirt', enPath: '/en/t-shirt-printing', parent: 't-shirts-personnalises',
    nav: { fr: 'Flocage de t-shirt', en: 'T-shirt printing' },
    chip: { fr: 'Flocage de t-shirt : prix et délais', en: 'T-shirt printing: prices and lead times' },
    from: { categories: ['t-shirts-personnalises'], products: productsIn('t-shirts-personnalises').map((p) => p.slug) },
  },
  {
    // Plusieurs familles (t-shirts, polos, sweats, casquettes) : page fille de la page hub, sans catégorie mère.
    id: 'pub', path: '/textile-publicitaire', enPath: '/en/promotional-clothing',
    nav: { fr: 'Textile publicitaire', en: 'Promotional clothing' },
    chip: { fr: 'Textile publicitaire : prix et idées', en: 'Promotional clothing: prices and ideas' },
    from: { categories: ['t-shirts-personnalises', 'polos-personnalises', 'sweats-personnalises', 'casquettes-personnalisees'], products: [], sectors: ['evenementiel-associations'] },
  },
];

export const getLanding = (id: Landing['id']) => LANDINGS.find((l) => l.id === id)!;
/** Liens [libellé, adresse FR] vers les pages d'atterrissage reliées à une catégorie, à un produit ou à un métier. */
export const landingLinks = (lang: Lang, at: { category?: string; product?: string; sector?: string }): [string, string][] =>
  LANDINGS.filter((l) => (at.category && l.from.categories.includes(at.category)) || (at.product && l.from.products.includes(at.product)) || (at.sector && l.from.sectors?.includes(at.sector)))
    .map((l) => [l.chip[lang], l.path]);
