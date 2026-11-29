// Pages d'atterrissage SEO (hors catégories) : adresse FR et EN, libellés des liens entrants et pages qui y renvoient.
// Registre léger (sans le contenu) : utilisable aussi dans les composants client (pied de page).
// Le contenu de chaque page est dans src/lib/landingContent.ts, le rendu dans src/views/LandingView.tsx.
// Requêtes visées : extraction Semrush du 29/11/2026 (docs/semrush-synthese-seo.md, opportunités 1 et 2).
import { productsIn } from './catalog';
import type { Lang } from '@/i18n';

export type Landing = {
  id: 'bonnet' | 'flocage';
  path: string; // adresse française
  enPath: string; // adresse anglaise
  parent: string; // catégorie mère (fil d'Ariane, maillage)
  nav: Record<Lang, string>; // libellé court (pied de page)
  chip: Record<Lang, string>; // libellé des liens depuis les catégories et les fiches produits
  from: { categories: string[]; products: string[] }; // pages qui renvoient vers la page d'atterrissage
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
];

export const getLanding = (id: Landing['id']) => LANDINGS.find((l) => l.id === id)!;
/** Liens [libellé, adresse FR] vers les pages d'atterrissage reliées à une catégorie ou à un produit. */
export const landingLinks = (lang: Lang, at: { category?: string; product?: string }): [string, string][] =>
  LANDINGS.filter((l) => (at.category && l.from.categories.includes(at.category)) || (at.product && l.from.products.includes(at.product)))
    .map((l) => [l.chip[lang], l.path]);
