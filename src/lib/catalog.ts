import { ROLY_INFO } from './rolyInfo';
import { htTok } from './priceToken';
// Catalogue, zones de marquage et grille de prix.
// Source unique : utilisée par les pages, le configurateur ET le calcul serveur du paiement.

export type Shape = 'tee' | 'polo' | 'polols' | 'shirt' | 'hv' | 'hvjacket' | 'apron' | 'cap' | 'sweat' | 'hoodie' | 'zipjacket' | 'jacket' | 'vest';

export type Category = {
  slug: string;
  name: string;
  singular: string;
  shape: Shape;
  title: string; // balise <title>
  intro: string;
  faq: [string, string][];
  details?: string[]; // texte de la page catégorie (SEO)
};

export type Sector = {
  slug: string;
  name: string;
  sub: string;
  h1: string;
  intro: string;
  categories: string[];
};

export type Product = {
  slug: string;
  category: string;
  name: string;
  type: string;
  sizes: string; // "S–5XL" ou "TU"
  cost: number; // prix d'achat HT fournisseur (Roly), provisoire tant que les tarifs ne sont pas reçus
  price: number; // prix de vente HT du vêtement nu = sellPrice(cost), hors marquage
  shape: Shape;
  colors: string[];
  composition: string;
  bestseller?: boolean;
  photos?: Record<string, string>; // vraies photos par coloris (#hex → URL), prioritaires sur le dessin (Google Shopping, pages)
};

export const COLOR_NAMES: Record<string, string> = {
  '#ffffff': 'Blanc', '#f2d33b': 'Jaune', '#e8892b': 'Orange', '#c8302f': 'Rouge', '#8b1e2d': 'Bordeaux',
  '#d43f8d': 'Fuchsia', '#3a5bd0': 'Royal', '#1d2a5c': 'Marine', '#2fb3d6': 'Turquoise', '#2f8a4d': 'Vert',
  '#9aa0a6': 'Gris chiné', '#151a2d': 'Noir', '#b8a98d': 'Sable', '#d7f22c': 'Jaune fluo', '#ff7a1a': 'Orange fluo',
  '#55613f': 'Kaki', '#3d4046': 'Anthracite', '#d6c6a8': 'Beige',
};
const ALL = ['#ffffff', '#f2d33b', '#e8892b', '#c8302f', '#8b1e2d', '#d43f8d', '#3a5bd0', '#1d2a5c', '#2fb3d6', '#2f8a4d', '#9aa0a6', '#151a2d'];


export const CATEGORIES: Category[] = [
  { slug: 'polos-personnalises', name: 'Polos', singular: 'polo', shape: 'polo', title: 'Polos personnalisés imprimés à votre logo',
    intro: 'Polos imprimés à votre logo pour la restauration, l\'accueil et les équipes terrain. Coton piqué, manches courtes ou longues, du S au 5XL.',
    faq: [['Quel grammage choisir pour un polo de travail ?', '190 à 230 g/m² pour un usage quotidien en salle ou en boutique, la fourchette de nos polos. Au-delà, le polo est plus épais et tient mieux les lavages fréquents.'],
      ['Qu\'est-ce que l\'impression DTF ?', 'Le DTF (Direct To Film) imprime votre logo sur un film puis le transfère à chaud sur le textile. Il reproduit toutes les couleurs, les dégradés et les petits détails, sur coton comme sur polyester, dès 1 pièce, et résiste aux lavages.']] },
  { slug: 't-shirts-personnalises', name: 'T-shirts', singular: 't-shirt', shape: 'tee', title: 'T-shirts personnalisés dès 1 pièce',
    intro: 'T-shirts personnalisés pour événements, associations, clubs et équipes. Coton ou coton-polyester, de 150 à 170 g/m², jusqu\'à 11 coloris, dès 1 pièce.',
    faq: [['Quel t-shirt pour un événement d\'un jour ?', 'Un 150 g/m² comme l\'Atomic 150 suffit et reste le plus économique en grande quantité.'],
      ['Peut-on imprimer une photo sur un t-shirt ?', 'Oui, l\'impression DTF reproduit les photos et les dégradés sur textile clair ou foncé.']] },
  { slug: 'chemises-personnalisees', name: 'Chemises', singular: 'chemise', shape: 'shirt', title: 'Chemises personnalisées à votre logo',
    intro: 'Chemises à votre logo pour l\'hôtellerie, la réception et les métiers de l\'accueil. Coupes homme et femme, repassage facile.',
    faq: [['Où placer le logo sur une chemise ?', 'Le plus courant est la poitrine côté cœur, avec un logo de 6 à 9 cm de large.']] },
  { slug: 'tabliers-personnalises', name: 'Tabliers', singular: 'tablier', shape: 'apron', title: 'Tabliers personnalisés pour restaurants',
    intro: 'Tabliers bavette, mi-longs et denim à votre logo pour restaurants, bars, boulangeries et cafés.',
    faq: [['Quelle taille de logo sur un tablier ?', 'Entre 8 et 12 cm de large sur la bavette pour rester lisible de loin.']] },
  { slug: 'casquettes-personnalisees', name: 'Casquettes et bonnets', singular: 'casquette', shape: 'cap', title: 'Casquettes et bonnets personnalisés à votre logo',
    intro: 'Casquettes 6 pans et trucker, visière de sport et bonnet à revers, à votre logo imprimé en DTF. Taille unique, idéals en cuisine, sur les salons, les chantiers et en extérieur.',
    faq: [['Les casquettes sont-elles réglables ?', 'Oui, tous nos modèles ont une fermeture réglable : une seule taille convient à toute l\'équipe.'],
      ['Où se place le logo sur un bonnet ?', 'Sur le revers, à l\'avant, jusqu\'à 7 × 4 cm. Le bonnet Rosmal est en taille unique, double couche, en polyester recyclé.']] },
  { slug: 'sweats-personnalises', name: 'Sweats', singular: 'sweat', shape: 'hoodie', title: 'Sweats et sweats à capuche personnalisés',
    intro: 'Sweats col rond, sweats à capuche et sweats zippés à votre logo, imprimés en DTF. Chauds et confortables pour l\'hiver, en équipe, en club ou en cadeau.',
    faq: [['Peut-on imprimer sur la capuche ou la poche ?', 'Nous imprimons au cœur, à l\'anti-cœur, au dos, sur les épaules et au grand devant (sauf sur les sweats zippés, à cause du zip). La capuche et la poche ne sont pas imprimées.']] },
  { slug: 'vestes-personnalisees', name: 'Vestes et polaires', singular: 'veste', shape: 'jacket', title: 'Vestes, polaires et softshells personnalisées',
    intro: 'Softshells, polaires, doudounes et gilets sans manches à votre logo, en coupe homme et femme, pour vos équipes en extérieur : chantier, livraison, événements, clubs.',
    faq: [['Le logo tient-il sur une softshell ou une polaire ?', 'Oui, l\'impression DTF adhère sur les polaires et les softshells. Lavez à l\'envers, à 30 °C, sans sèche-linge, pour la faire durer.']] },
  { slug: 'haute-visibilite-personnalisee', name: 'Haute visibilité', singular: 'vêtement haute visibilité', shape: 'hv', title: 'Vêtements haute visibilité personnalisés EN ISO 20471',
    intro: 'Gilets, vestes et parkas haute visibilité conformes EN ISO 20471, marqués à votre logo pour le BTP, la logistique et la voirie.',
    faq: [['Le marquage annule-t-il la norme EN ISO 20471 ?', 'Non, tant que le logo ne recouvre pas les bandes rétroréfléchissantes ni la surface fluorescente minimale exigée. Nous plaçons le marquage en conséquence.']] },
];

export const SECTORS: Sector[] = [
  { slug: 'restauration', name: 'Restauration', sub: 'Polos, tabliers, casquettes', h1: 'Tenues de restaurant personnalisées',
    intro: 'Polos, tabliers et casquettes à votre logo pour la salle, le comptoir et la cuisine.', categories: ['polos-personnalises', 'tabliers-personnalises', 'casquettes-personnalisees'] },
  { slug: 'hotellerie', name: 'Hôtellerie', sub: 'Chemises, polos, tabliers', h1: 'Tenues d\'hôtellerie à votre logo',
    intro: 'Chemises et polos à votre logo pour la réception, le service et l\'entretien.', categories: ['chemises-personnalisees', 'polos-personnalises', 'tabliers-personnalises'] },
  { slug: 'btp-logistique', name: 'BTP & logistique', sub: 'Haute visibilité, t-shirts', h1: 'Vêtements de chantier personnalisés',
    intro: 'Haute visibilité normée, t-shirts et casquettes à votre logo pour vos équipes terrain.', categories: ['haute-visibilite-personnalisee', 't-shirts-personnalises', 'casquettes-personnalisees'] },
  { slug: 'evenementiel-associations', name: 'Événementiel & associations', sub: 'T-shirts, casquettes', h1: 'T-shirts et casquettes pour vos événements',
    intro: 'T-shirts, casquettes et polos personnalisés pour salons, clubs, associations et fêtes.', categories: ['t-shirts-personnalises', 'casquettes-personnalisees', 'polos-personnalises'] },
];

/** Prix de vente HT du vêtement nu : prix d'achat × 2. */
export const COEF = 2;
export const sellPrice = (cost: number) => Math.round(cost * COEF * 100) / 100;

const p = (slug: string, category: string, name: string, type: string, sizes: string, cost: number, shape: Shape, colors: string[], composition: string, bestseller = false): Product =>
  ({ slug, category, name, type, sizes, cost, price: CAP_TOP[slug] ? Math.round((CAP_TOP[slug] - CAP_MARK) * 100) / 100 : PRICE_OVERRIDE[slug] ?? sellPrice(cost), shape, colors, composition, bestseller });

/** Prix de vente HT du vêtement fixés par le gérant (au lieu de prix d'achat × 2). */
const PRICE_OVERRIDE: Record<string, number> = { 'parka-hv-epsilon': 50 };

/**
 * Casquettes : prix « tout compris » (casquette + logo face) dégressif selon les pièces au même logo.
 * Mercury 6,00 € HT à l'unité → 3,50 € HT dès 100 pièces ; les autres modèles en proportion de leur prix d'achat.
 * Le marquage face est facturé CAP_MARK, la casquette nue (textile vierge) = prix tout compris − CAP_MARK.
 */
export const CAP_MARK = 1.5;
const capTop = (cost: number) => Math.round((6 * cost) / 4.2 * 100) / 100;
// Bonnet Rosmal : 1,29 € d'achat + ≈ 2 € de marquage (non inclus) → 7,90 € puis 4,61 € à 100 pièces (choix du gérant).
export const CAP_TOP: Record<string, number> = { 'casquette-mercury': 6, 'casquette-wizer': capTop(5.1), 'casquette-barny': capTop(3.9), 'bonnet-rosmal': 7.9 };
/** [pièces minimum, prix tout compris / prix à l'unité] */
export const CAP_LADDER: [number, number][] = [[1, 1], [10, 5.2 / 6], [30, 4.5 / 6], [50, 4 / 6], [100, 3.5 / 6]];
export const capPrice = (slug: string, q: number) => {
  const top = CAP_TOP[slug]; if (!top) return undefined;
  let r = CAP_LADDER[0][1]; for (const [m, x] of CAP_LADDER) if (q >= m) r = x;
  return Math.round(top * r * 100) / 100;
};

/** Référence du modèle chez Roly (photos, stock, tarifs). */
export const ROLY_MODEL: Record<string, string> = {"polo-pegaso": "6609", "polo-montreal": "6629", "polo-estrella": "6635", "t-shirt-dogo": "6502", "t-shirt-atomic-150": "6424", "t-shirt-fox": "6660", "chemise-moscu-homme": "5506", "chemise-moscu-femme": "5505", "tablier-benoit": "9125", "tablier-mini": "9124", "tablier-batali": "9126", "casquette-mercury": "GO7020", "casquette-wizer": "CP7048", "casquette-barny": "GO1283", "parka-hv-epsilon": "HV9304", "gilet-hv-beta": "9323", "veste-hv-persei": "9313", "sweat-clasica": "1070", "sweat-capuche-urban": "1067", "sweat-zippe-montblanc": "6421", "polaire-himalaya": "1095", "softshell-nebraska": "6436", "t-shirt-kutta": "9327", "gilet-hv-polux": "9311", "t-shirt-hv-delta": "9310", "polo-hv-polaris": "9302", "softshell-antartida": "6432", "softshell-antartida-femme": "6433", "softshell-nebraska-femme": "6437", "softshell-rudolph": "6435", "polaire-luciane": "1195", "gilet-nevada": "1199", "gilet-quebec": "6438", "gilet-oslo-femme": "5093", "doudoune-finland": "5094", "doudoune-finland-femme": "5095", "doudoune-norway": "5090", "doudoune-norway-femme": "5091", "veste-makalu": "5079", "veste-oslo": "5092", "bonnet-rosmal": "GR1631"};

export const PRODUCTS: Product[] = [
  p('polo-pegaso', 'polos-personnalises', 'Polo Pegaso', 'Polo piqué premium', 'S–5XL', 4.8, 'polo', ALL.filter((c) => c !== '#d43f8d' && c !== '#9aa0a6'), '60 % coton, 40 % polyester · 190 g/m² (220 g/m² en blanc)', true),
  p('polo-montreal', 'polos-personnalises', 'Polo Montreal', 'Polo bords contrastés', 'S–XXL', 6.25, 'polo', ['#151a2d', '#1d2a5c', '#ffffff', '#c8302f'], '100 % coton piqué · 220 g/m²'),
  p('polo-estrella', 'polos-personnalises', 'Polo Estrella', 'Manches longues', 'S–4XL', 6.51, 'polols', ['#3a5bd0', '#151a2d', '#c8302f', '#ffffff', '#2f8a4d'], '100 % coton · 210 g/m²'),
  p('t-shirt-dogo', 't-shirts-personnalises', 'T-shirt Dogo', 'Coton premium col rond', 'S–5XL', 2.39, 'tee', ALL.filter((c) => c !== '#d43f8d'), '100 % coton · 165 g/m²', true),
  p('t-shirt-atomic-150', 't-shirts-personnalises', 'T-shirt Atomic 150', 'Le plus économique', 'S–5XL', 1.5, 'tee', ['#ffffff', '#f2d33b', '#c8302f', '#3a5bd0', '#2f8a4d', '#151a2d'], '100 % coton · 150 g/m²'),
  p('t-shirt-fox', 't-shirts-personnalises', 'T-shirt Fox', 'T-shirt chiné', 'S–3XL', 2.7, 'tee', ['#1d2a5c', '#c8302f', '#2f8a4d'], '65 % polyester, 35 % coton · 150 g/m²'),
  p('t-shirt-kutta', 't-shirts-personnalises', 'T-shirt Kutta', 'T-shirt de travail 170 g', 'XS–5XL', 2.08, 'tee', ['#ffffff', '#151a2d', '#1d2a5c', '#3a5bd0', '#c8302f', '#2f8a4d', '#9aa0a6', '#3d4046'], '60 % coton, 40 % polyester · 170 g/m²'),
  p('chemise-moscu-homme', 'chemises-personnalisees', 'Chemise Moscu homme', 'Manches longues', 'S–3XL', 10.45, 'shirt', ['#ffffff', '#151a2d'], '97 % coton, 3 % élasthanne', true),
  p('chemise-moscu-femme', 'chemises-personnalisees', 'Chemise Moscu femme', 'Coupe cintrée', 'S–3XL', 10.45, 'shirt', ['#ffffff', '#151a2d'], '97 % coton, 3 % élasthanne'),
  p('tablier-benoit', 'tabliers-personnalises', 'Tablier Benoit', 'Bavette réglable', 'TU', 3.68, 'apron', ['#151a2d', '#8b1e2d', '#1d2a5c', '#b8a98d', '#ffffff'], '65 % polyester, 35 % coton · 210 g/m²', true),
  p('tablier-mini', 'tabliers-personnalises', 'Tablier Mini', 'Mi-long de service', 'TU', 1.84, 'apron', ['#151a2d'], '65 % polyester, 35 % coton'),
  p('tablier-batali', 'tabliers-personnalises', 'Tablier Batali', 'Denim, poche centrale', 'TU', 8.35, 'apron', ['#1d2a5c', '#151a2d'], '100 % coton denim · 250 g/m²'),
  p('casquette-mercury', 'casquettes-personnalisees', 'Casquette Mercury', '6 pans technique', 'TU', 1.12, 'cap', ['#151a2d', '#ffffff', '#3a5bd0', '#d7f22c'], '90 % polyester, 10 % élasthanne', true),
  p('casquette-wizer', 'casquettes-personnalisees', 'Visière Wizer', 'Visière sport, bandeau éponge', 'TU', 5.1, 'cap', ['#ffffff', '#151a2d', '#3a5bd0', '#e8892b', '#c8302f'], '100 % polyester'),
  p('casquette-barny', 'casquettes-personnalisees', 'Casquette Barny', 'Trucker filet', 'TU', 3.9, 'cap', ['#151a2d', '#c8302f', '#f2d33b', '#3a5bd0', '#2f8a4d'], 'Polyester, filet arrière'),
  p('bonnet-rosmal', 'casquettes-personnalisees', 'Bonnet Rosmal', 'Bonnet à revers, double couche', 'TU', 1.29, 'cap', ['#151a2d', '#1d2a5c', '#9aa0a6', '#d6c6a8'], 'Polyester recyclé (RPET), 230 g/m², double couche'),
  p('gilet-hv-beta', 'haute-visibilite-personnalisee', 'Gilet HV Beta', 'Multipoches, EN ISO 20471 classe 2', 'S–3XL', 11.5, 'hv', ['#d7f22c', '#ff7a1a'], '100 % polyester', true),
  p('gilet-hv-polux', 'haute-visibilite-personnalisee', 'Gilet HV Polux', 'Gilet haute visibilité, porte-badge', 'M/L–XL/2XL', 3.1, 'hv', ['#d7f22c', '#ff7a1a'], '100 % polyester · 135 g/m²'),
  p('t-shirt-hv-delta', 'haute-visibilite-personnalisee', 'T-shirt HV Delta', 'T-shirt haute visibilité respirant', 'S–4XL', 4.88, 'tee', ['#d7f22c', '#ff7a1a'], '100 % polyester · 130 g/m²'),
  p('polo-hv-polaris', 'haute-visibilite-personnalisee', 'Polo HV Polaris', 'Polo haute visibilité bandes réfléchissantes', 'S–4XL', 5.2, 'polo', ['#d7f22c', '#ff7a1a'], '100 % polyester piqué · 170 g/m²'),
  p('veste-hv-persei', 'haute-visibilite-personnalisee', 'Veste HV Persei', 'Réversible, doublée, classe 3', 'S–4XL', 14.65, 'hvjacket', ['#d7f22c'], '100 % polyester'),
  p('parka-hv-epsilon', 'haute-visibilite-personnalisee', 'Parka HV Epsilon', 'Imperméable, capuche, EN ISO 20471 classe 2', 'S–4XL', 25.15, 'hvjacket', ['#d7f22c', '#ff7a1a'], 'Polyester enduit PU'),
  // Gamme hiver (Roly 2026, prix d'achat à l'unité, ou au blister quand Roly ne vend pas à l'unité ; couleur, S–2XL). Coloris à confirmer avec le stock Roly.
  p('sweat-clasica', 'sweats-personnalises', 'Sweat Clasica', 'Sweat col rond', 'S–3XL', 6.25, 'sweat', ['#151a2d', '#1d2a5c', '#9aa0a6', '#ffffff', '#c8302f', '#3a5bd0'], 'Molleton coton et polyester', true),
  p('sweat-capuche-urban', 'sweats-personnalises', 'Sweat à capuche Urban', 'Capuche, poche kangourou', 'S–4XL', 7.88, 'hoodie', ['#151a2d', '#1d2a5c', '#9aa0a6', '#ffffff', '#c8302f', '#3a5bd0'], 'Molleton coton et polyester'),
  p('sweat-zippe-montblanc', 'sweats-personnalises', 'Sweat zippé Montblanc', 'Zip intégral, capuche', 'S–3XL', 10.45, 'zipjacket', ['#151a2d', '#1d2a5c', '#9aa0a6', '#c8302f'], 'Molleton coton et polyester'),
  p('polaire-himalaya', 'vestes-personnalisees', 'Polaire Himalaya', 'Polaire zippée', 'S–3XL', 4.57, 'jacket', ['#151a2d', '#1d2a5c', '#c8302f'], 'Polaire polyester'),
  p('softshell-nebraska', 'vestes-personnalisees', 'Softshell Nebraska', 'Coupe-vent déperlant', 'S–4XL', 13.44, 'jacket', ['#151a2d', '#1d2a5c', '#c8302f'], 'Softshell polyester et élasthanne', true),
  p('veste-oslo', 'vestes-personnalisees', 'Gilet Oslo', 'Gilet sans manches matelassé', 'S–4XL', 10.45, 'vest', ['#151a2d', '#1d2a5c', '#c8302f'], 'Polyester, doublée'),
  // Gamme hiver élargie (Roly 2026, prix d'achat unitaires) : 3 choix au moins par type, versions femme.
  p('softshell-antartida', 'vestes-personnalisees', 'Softshell Antartida', 'Softshell 2 couches, zip contrasté', 'S–3XL', 12.55, 'jacket', ['#151a2d', '#1d2a5c', '#3a5bd0', '#2f8a4d', '#c8302f', '#ffffff'], 'Softshell 2 couches, doublé micropolaire'),
  p('softshell-antartida-femme', 'vestes-personnalisees', 'Softshell Antartida Femme', 'Softshell 2 couches, coupe femme', 'S–3XL', 12.55, 'jacket', ['#151a2d', '#1d2a5c', '#3a5bd0', '#c8302f', '#ffffff'], 'Softshell 2 couches, doublé micropolaire'),
  p('softshell-nebraska-femme', 'vestes-personnalisees', 'Softshell Nebraska Femme', 'Coupe-vent déperlant, coupe femme', 'S–3XL', 13.44, 'jacket', ['#151a2d', '#1d2a5c', '#3a5bd0', '#2f8a4d', '#c8302f', '#b8a98d'], 'Softshell 2 couches, doublé micropolaire'),
  p('softshell-rudolph', 'vestes-personnalisees', 'Softshell Rudolph', 'Softshell 3 couches, la plus chaude', 'S–3XL', 14.6, 'jacket', ['#151a2d', '#1d2a5c', '#3a5bd0', '#c8302f', '#3d4046', '#55613f'], 'Softshell 3 couches, doublé micropolaire'),
  p('polaire-luciane', 'vestes-personnalisees', 'Polaire Luciane', 'Micropolaire zippée 300 g', 'XS–3XL', 10.45, 'jacket', ['#151a2d', '#1d2a5c', '#8b1e2d'], 'Micropolaire 100 % polyester, 300 g/m²'),
  p('gilet-nevada', 'vestes-personnalisees', 'Gilet Nevada', 'Gilet softshell sans manches', 'S–3XL', 9.35, 'vest', ['#151a2d', '#1d2a5c', '#c8302f'], 'Softshell 2 couches, doublé micropolaire'),
  p('gilet-quebec', 'vestes-personnalisees', 'Gilet Quebec', 'Gilet softshell sans manches', 'XS–3XL', 9.92, 'vest', ['#151a2d', '#1d2a5c', '#c8302f', '#3d4046', '#b8a98d'], 'Softshell 2 couches, doublé micropolaire'),
  p('gilet-oslo-femme', 'vestes-personnalisees', 'Gilet Oslo Femme', 'Gilet sans manches matelassé, coupe femme', 'S–2XL', 10.45, 'vest', ['#151a2d', '#1d2a5c', '#c8302f', '#8b1e2d', '#55613f', '#3d4046', '#3a5bd0'], 'Polyester matelassé, doublé'),
  p('doudoune-finland', 'vestes-personnalisees', 'Doudoune Finland', 'Veste matelassée imperméable', 'S–3XL', 13.55, 'jacket', ['#151a2d', '#1d2a5c', '#c8302f', '#55613f', '#3d4046', '#3a5bd0'], 'Polyester matelassé, imperméable'),
  p('doudoune-finland-femme', 'vestes-personnalisees', 'Doudoune Finland Femme', 'Veste matelassée, coupe femme', 'S–2XL', 13.55, 'jacket', ['#151a2d', '#1d2a5c', '#c8302f', '#8b1e2d', '#55613f', '#3d4046', '#3a5bd0'], 'Polyester matelassé, imperméable'),
  p('doudoune-norway', 'vestes-personnalisees', 'Doudoune Norway', 'Veste matelassée à capuche', 'S–3XL', 14.18, 'jacket', ['#151a2d', '#1d2a5c', '#3a5bd0'], 'Polyester matelassé, imperméable'),
  p('doudoune-norway-femme', 'vestes-personnalisees', 'Doudoune Norway Femme', 'Veste matelassée à capuche, coupe femme', 'S–2XL', 14.18, 'jacket', ['#151a2d', '#1d2a5c', '#d43f8d'], 'Polyester matelassé, imperméable'),
  p('veste-makalu', 'vestes-personnalisees', 'Veste Makalu', 'Veste légère, capuche amovible', 'S–3XL', 12.55, 'jacket', ['#151a2d', '#1d2a5c', '#55613f'], 'Polyester déperlant, rembourré'),
];
// Composition exacte du fabricant (Roly) quand elle est connue, avec la typographie remise d'aplomb
// (espace après les points, deux-points à la française, accents manquants, point final retiré).
const tidy = (c: string) => c.trim().replace(/\.(?=[A-ZÉa-zé])/g, '. ').replace(/\s*:\s*/g, ' : ').replace(/\bExterieur\b/g, 'Extérieur').replace(/\bInterieur\b/g, 'Intérieur').replace(/\s{2,}/g, ' ').replace(/\.$/, '');
for (const p of PRODUCTS) if (ROLY_INFO[p.slug]?.composition) p.composition = tidy(ROLY_INFO[p.slug].composition);


/** Zones de marquage DTF. size = gabarit maximal (le logo y est inscrit) ; fixed = prix fixe, sans remise de quantité. */
export type Zone = { id: string; name: string; view: 'front' | 'back'; x: number; y: number; w: number; size: string; price: number; fixed?: boolean };
/**
 * Dimensions réelles d'impression : le logo est agrandi au maximum dans le cadre de l'emplacement en gardant ses proportions.
 * ratio = largeur / hauteur du logo (inconnu : cadre maximal). Texte seul : largeur maximale.
 */
export function printDims(z: Zone, ratio?: number): string {
  const [W, H] = z.size.match(/[\d.,]+/g)!.map((n) => Number(n.replace(',', '.')));
  if (!ratio || !isFinite(ratio)) return `${W} × ${H} cm max.`;
  const [w, h] = ratio >= W / H ? [W, W / ratio] : [H * ratio, H];
  const f = (n: number) => (Math.round(n * 10) / 10).toLocaleString('fr-FR');
  return `${f(w)} × ${f(h)} cm`;
}
export const ZONES: Zone[] = [
  { id: 'heart', name: 'Cœur', view: 'front', x: 62, y: 36, w: 16, size: '10 × 10 cm', price: 4 },
  { id: 'antiheart', name: 'Anti-cœur', view: 'front', x: 38, y: 36, w: 16, size: '10 × 10 cm', price: 4 },
  { id: 'chest', name: 'Grand devant', view: 'front', x: 50, y: 50, w: 42, size: '27 × 27 cm', price: 8, fixed: true },
  { id: 'shoulder-right', name: 'Épaule droite', view: 'front', x: 19, y: 32, w: 9, size: '5 × 5 cm', price: 2.5 },
  { id: 'shoulder-left', name: 'Épaule gauche', view: 'front', x: 81, y: 32, w: 9, size: '5 × 5 cm', price: 2.5 },
  { id: 'back', name: 'Dos', view: 'back', x: 50, y: 44, w: 46, size: '27 × 27 cm', price: 6 },
  { id: 'neck', name: 'Nuque', view: 'back', x: 50, y: 22, w: 14, size: '8 × 4 cm', price: 2.5 },
  // Tabliers uniquement : logo sur la poche, 10 × 10 cm comme le cœur.
  { id: 'pocket', name: 'Poche', view: 'front', x: 50, y: 74, w: 22, size: '10 × 10 cm', price: 4 },
];
/** Au-delà de ce prix de vente HT du textile, le marquage cœur et le marquage dos passent à un prix unique. */
export const PREMIUM_PRICE = 25, PREMIUM_MARK = 5, PREMIUM_ZONES = ['heart', 'back'];
/** Zones qui se recouvrent : en choisir une retire les autres. */
export const CLASH: Record<string, string[]> = { chest: ['heart', 'antiheart', 'pocket'], heart: ['chest'], antiheart: ['chest'], pocket: ['chest'] };

/** Remise sur le marquage uniquement : [pièces minimum, remise]. Le vêtement n'a pas de remise. */
export const TIERS: [number, number][] = [[1, 0], [5, 0.15], [10, 0.2], [30, 0.4]];
export const MAX_DISCOUNT = TIERS[TIERS.length - 1][1];
export const FREE_SHIPPING_HT = 120;
export const SHIPPING_HT = 9.9;
/** Livraison en point relais (Mondial Relay, choix du point après le paiement), offerte au même seuil. */
export const RELAY_HT = 4.9;
export const VAT = 0.2;
/** Codes fixes réutilisables : aucun (un code public circule et se réutilise à l'infini). */
export const PROMO_CODES: Record<string, number> = {};
/** Codes -10 % à usage unique, nominatifs (vérifiés côté serveur) : RETOUR-XXXXXX (panier abandonné), AVIS-XXXXXX (merci pour l'avis), BIENV-XXXXXX (inscription aux offres). */
export const RELANCE_RATE = 0.1;
export const RELANCE_CODE = /^(RETOUR|AVIS|BIENV)-[A-Z0-9]{6}$/;
export const promoRate = (code?: string | null) => { const c = (code || '').trim().toUpperCase(); return PROMO_CODES[c] ?? (RELANCE_CODE.test(c) ? RELANCE_RATE : 0); };
/** Logo retravaillé par notre graphiste (fond, netteté, vectorisation) : forfait HT, une fois par logo. */
/** Retouche du logo par notre graphiste : offerte (le produit Shopify reste, à 0 €, pour signaler le dossier à l'atelier). */
export const REWORK_FEE = 0;
/** Remise des revendeurs validés (Kbis vérifié) : sur tout, hors livraison. */
export const RESELLER_RATE = 0.1;
/** Prénom imprimé sur chaque pièce (sous le logo) : prix HT par pièce, proposé au-delà de NAMES_MIN pièces. */
export const NAME_FEE = 2, NAMES_MIN = 20;
/** Échantillon avant série : 1 pièce imprimée envoyée pour validation, offerte dès SAMPLE_MIN pièces. */
export const SAMPLE_MIN = 150, SAMPLE_EXTRA_DAYS = 5;
/** Boutique club / entreprise : commission reversée au club sur les ventes HT de sa boutique (en bons d'achat). */
export const SHOP_COMMISSION = 0.1;
/** Particuliers : supplément « création design » par pièce (designs prêts à personnaliser), HT. */
export const DESIGN_FEE = 5;
/** Production express : forfait HT selon le nombre total de pièces de la commande. */
export const EXPRESS_FEES: [number, number][] = [[10, 15], [20, 20], [30, 30], [Infinity, 60]];
export const expressFee = (pieces: number) => EXPRESS_FEES.find(([max]) => pieces <= max)![1];

// Textes détaillés des pages catégories (page mère du cocon sémantique).
const DETAILS: Record<string, string[]> = {
 "sweats-personnalises": [
  "Un sweat à votre logo garde votre équipe au chaud et visible tout l'hiver : à l'atelier, au club, en livraison ou en cadeau de fin d'année.",
  "Col rond pour une tenue nette, capuche pour le confort, zippé pour l'ouvrir ou le fermer. Le logo se place au cœur, un grand visuel au dos."
 ],
 "vestes-personnalisees": [
  "Les équipes en extérieur ont besoin d'une couche chaude et marquée : une polaire pour les journées fraîches, une softshell contre le vent et la bruine, une veste à capuche pour le froid.",
  "Le logo se place au cœur et au dos, là où il se voit de loin."
 ],
 "polos-personnalises": [
  "Le polo est la tenue professionnelle la plus polyvalente : plus habillé qu'un t-shirt, plus pratique qu'une chemise. Il convient à la restauration, à l'accueil, au commerce, aux artisans et aux équipes terrain.",
  "Pour un usage quotidien, visez un piqué de 190 à 230 g/m² : il garde sa forme et résiste aux lavages fréquents. Les mélanges coton et polyester sèchent plus vite et boulochent moins que le 100 % coton.",
  "Le logo se place le plus souvent au cœur, complété d'un grand marquage au dos pour être visible de loin. Nos polos existent en une seule coupe, dans une large gamme de tailles (jusqu'au 5XL pour le Polo Pegaso)."
 ],
 "t-shirts-personnalises": [
  "Le t-shirt personnalisé est la solution la plus économique pour habiller une équipe, un club ou les participants d'un événement. Il se décline en 100 % coton (Atomic 150, Dogo), en coton-polyester plus résistant aux lavages fréquents (Kutta) ou en polyester chiné (Fox).",
  "Le grammage fait la différence : 150 g/m² pour un événement ponctuel, 165 g/m² et plus pour un t-shirt porté toute l'année. Les modèles sans couture latérale tombent mieux et restent plus confortables.",
  "L'impression DTF permet d'imprimer un logo en couleurs, une photo ou un visuel d'événement, dès 1 pièce et sans frais de préparation."
 ],
 "chemises-personnalisees": [
  "La chemise personnalisée apporte une image soignée aux métiers de l'accueil, de l'hôtellerie, de la réception et du conseil. Un logo discret au cœur suffit à identifier votre équipe.",
  "Privilégiez un tissu avec un peu d'élasthanne et un traitement facile à repasser : la chemise reste confortable sur une journée entière et garde un aspect net après lavage.",
  "Les coupes homme et femme existent dans le même coloris, pour une tenue cohérente."
 ],
 "tabliers-personnalises": [
  "Le tablier est souvent la pièce la plus visible d'une tenue de restaurant, de boulangerie, de bar ou de café. Il protège la tenue et porte votre logo en grand, à hauteur des yeux du client.",
  "Le tablier bavette convient à la cuisine et au comptoir, le tablier mi-long au service en salle, le tablier en denim aux établissements au style plus tendance.",
  "Tous nos tabliers sont en taille unique avec des liens réglables : une seule référence pour toute l'équipe."
 ],
 "casquettes-personnalisees": [
  "La casquette personnalisée est un support de visibilité simple et économique : en cuisine, en vente à emporter, sur un salon, un chantier ou un événement en extérieur.",
  "Toutes nos casquettes sont réglables : une seule taille convient à toute l'équipe, ce qui simplifie la commande.",
  "Le logo se place sur l'avant, la zone la plus visible. Les modèles techniques légers conviennent au sport et à l'été, les modèles en coton à un usage quotidien.",
  "Pour l'hiver, le bonnet Rosmal (double couche, polyester recyclé) reçoit votre logo sur le revers : idéal pour les équipes en extérieur, les chantiers et les cadeaux de fin d'année."
 ],
 "haute-visibilite-personnalisee": [
  "Les vêtements haute visibilité protègent les personnes exposées à la circulation ou aux engins : BTP, voirie, logistique, entrepôts, sécurité. Ils doivent être conformes à la norme EN ISO 20471.",
  "La norme définit trois classes selon la surface de matière fluorescente et de bandes rétroréfléchissantes. Un gilet de classe 2 couvre la plupart des usages ; la classe 3 s'impose pour les interventions les plus exposées.",
  "Votre logo peut être ajouté sans perdre la conformité, à condition de ne pas recouvrir les bandes et de respecter la surface fluorescente minimale : nous plaçons le marquage en conséquence."
 ]
};
for (const c of CATEGORIES) c.details = DETAILS[c.slug];

export const getProduct = (slug: string) => PRODUCTS.find((x) => x.slug === slug);
/** Polices du texte imprimé (rendu identique sur la maquette validée). */
export const TEXT_FONTS: [string, string][] = [['oswald', 'Oswald, Impact, sans-serif'], ['inter', 'Inter, Arial, sans-serif'], ['serif', 'Georgia, "Times New Roman", serif'], ['mono', '"Courier New", monospace']];
export const TEXT_COLORS = ['#ffffff', '#14213f', '#000000', '#c8302f', '#d4a017', '#2b63d9'];
export const fontCss = (id?: string) => (TEXT_FONTS.find(([k]) => k === id) ?? TEXT_FONTS[0])[1];
export const getCategory = (slug: string) => CATEGORIES.find((x) => x.slug === slug);
/** « Polos personnalisés », « Casquettes personnalisées », « Haute visibilité personnalisée » : accord tiré du slug. */
// « Casquettes et bonnets » : masculin pluriel dès qu'un nom masculin est dans la liste.
export const customName = (c: { slug: string; name: string }) => `${c.name} ${c.slug.endsWith('-personnalisees') && !/bonnets/i.test(c.name) ? 'personnalisées' : c.slug.endsWith('-personnalisee') ? 'personnalisée' : 'personnalisés'}`;
export const getSector = (slug: string) => SECTORS.find((x) => x.slug === slug);
export const productsIn = (cat: string) => PRODUCTS.filter((x) => x.category === cat);
export const defaultColor = (prod: Product) => (prod.colors.includes('#1d2a5c') ? '#1d2a5c' : prod.colors[0]);

/** Zones proposées pour un vêtement, au prix de ce vêtement. */
export function zonesFor(prod: Product): Zone[] {
  const priced = (z: Zone): Zone => prod.price > PREMIUM_PRICE && PREMIUM_ZONES.includes(z.id) ? { ...z, price: PREMIUM_MARK } : z;
  const shoulders = ['shoulder-right', 'shoulder-left'];
  let list: Zone[];
  const notApron = ZONES.filter((z) => z.id !== 'pocket');
  // Casquette : face 6 × 6 cm ; bonnet : revers avant, 7 × 4 cm (le revers fait environ 5,5 cm de haut).
  if (prod.shape === 'cap') list = [{ ...ZONES[0], ...(prod.slug.startsWith('bonnet') ? { name: 'Revers', y: 72, size: '7 × 4 cm' } : { name: 'Face', y: 45, size: '6 × 6 cm' }), x: 50, w: 30, ...(CAP_TOP[prod.slug] ? { price: CAP_MARK } : {}) }];
  // Tablier : poche ou grand devant, l'un ou l'autre (la poche en premier : c'est le prix « dès »).
  else if (prod.shape === 'apron') list = ['pocket', 'chest'].map((id) => ZONES.find((z) => z.id === id)!);
  else if (prod.shape === 'hv') list = notApron.filter((z) => !shoulders.includes(z.id)); // gilet sans manches
  // Gilet sans manches zippé : ni épaules, ni grand devant (zip), ni nuque.
  else if (prod.shape === 'vest') list = notApron.filter((z) => !shoulders.includes(z.id) && z.id !== 'chest' && z.id !== 'neck');
  else if (prod.shape === 'shirt' || prod.shape === 'zipjacket' || prod.shape === 'jacket') list = notApron.filter((z) => z.id !== 'chest' && (prod.shape === 'shirt' || z.id !== 'neck')); // boutonnage ou zip : pas de grand devant ; capuche/col : pas de nuque
  else if (prod.shape === 'hoodie') list = notApron.filter((z) => z.id !== 'neck'); // capuche : pas de nuque
  else list = notApron;
  return list.map(priced);
}
/** Emplacement proposé par défaut (cœur, face de casquette, poche de tablier). */
export const defaultZone = (prod: Product) => zonesFor(prod)[0].id;

export function sizesFor(prod: Product): string[] {
  if (prod.sizes === 'TU') return ['Taille unique'];
  const [from, to] = prod.sizes.split('–').map((s) => s.trim().replace(/^2XL$/, 'XXL'));
  // Tailles doubles (gilets HV : « M/L–XL/2XL ») : les deux tailles telles quelles.
  if (from.includes('/')) return [from, to];
  const all = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL', '4XL', '5XL'];
  return all.slice(Math.max(0, all.indexOf(from)), all.indexOf(to) + 1);
}
export function tierFor(q: number): [number, number] {
  let t = TIERS[0];
  for (const x of TIERS) if (q >= x[0]) t = x;
  return t;
}
export const nextTier = (q: number) => TIERS.find((x) => x[0] > q);
/** Paliers d'un produit : [pièces, remise]. Casquettes : remise sur le prix tout compris ; sinon remise sur le marquage. */
export const tiersOf = (prod: Product): [number, number][] => CAP_TOP[prod.slug] ? CAP_LADDER.map(([m, r]) => [m, Math.round((1 - r) * 100) / 100]) : TIERS;
export const tierOf = (prod: Product, q: number) => { const ts = tiersOf(prod); let t = ts[0]; for (const x of ts) if (q >= x[0]) t = x; return t; };
export const nextTierOf = (prod: Product, q: number) => tiersOf(prod).find((x) => x[0] > q);
/** Prix le plus bas affiché (« dès ») : vêtement + marquage cœur au meilleur palier. */
export const fromPrice = (prod: Product) => { const c = capPrice(prod.slug, Infinity); if (c !== undefined) return c; const z = zonesFor(prod)[0]; return prod.price + z.price * (z.fixed ? 1 : 1 - MAX_DISCOUNT); };
/** Quantité du prix « dès » (meilleur palier). */
export const fromQty = (prod: Product) => tiersOf(prod)[tiersOf(prod).length - 1][0];
/** Prix le plus haut : vêtement + toutes les zones compatibles, sans remise. */
export const topPrice = (prod: Product) => prod.price + zonesFor(prod).filter((z) => z.id !== 'chest').reduce((a, z) => a + z.price, 0);

/** Upsell « Complétez la tenue » selon la catégorie du premier article. */
export const COMPLETE_THE_LOOK: Record<string, string[]> = {
  'polos-personnalises': ['tablier-benoit', 'casquette-mercury'],
  't-shirts-personnalises': ['casquette-mercury', 'polo-pegaso'],
  'chemises-personnalisees': ['tablier-benoit', 'polo-pegaso'],
  'tabliers-personnalises': ['polo-pegaso', 'casquette-mercury'],
  'casquettes-personnalisees': ['t-shirt-dogo', 'polo-pegaso'],
  'haute-visibilite-personnalisee': ['t-shirt-dogo', 'casquette-mercury'],
  'vestes-personnalisees': ['bonnet-rosmal', 'sweat-capuche-urban'],
  'sweats-personnalises': ['bonnet-rosmal', 'casquette-mercury'],
};

/** Grille de remise du marquage en toutes lettres : source unique (FAQ, guides, pages, chat). */
export const tiersLabel = (lang: 'fr' | 'en' = 'fr') => TIERS.filter(([, d]) => d > 0)
  .map(([m, d]) => (lang === 'en' ? `-${Math.round(d * 100)}% from ${m} pieces` : `-${Math.round(d * 100)} % dès ${m} pièces`)).join(', ');
/** Exemple chiffré de la remise (polo Pegaso, logo au cœur) : prix à l'unité, prix au meilleur palier, part du marquage.
 *  Montants en jetons (priceToken.ts) : HT ou TTC selon le mode d'affichage. */
export const discountExample = (lang: 'fr' | 'en' = 'fr') => {
  const p = PRODUCTS.find((x) => x.slug === 'polo-pegaso')!, z = zonesFor(p)[0], [m, d] = TIERS[TIERS.length - 1];
  const one = p.price + z.price, best = p.price + z.price * (1 - d);
  return lang === 'en'
    ? `Example: a Pegaso polo with a left-chest logo costs ${htTok(one)} for 1 piece (${htTok(p.price)} polo + ${htTok(z.price)} printing) and ${htTok(best)} per piece from ${m} pieces (printing at ${htTok(z.price * (1 - d))}).`
    : `Exemple : un polo Pegaso avec logo au cœur coûte ${htTok(one)} pour 1 pièce (${htTok(p.price)} de polo + ${htTok(z.price)} de marquage) et ${htTok(best)} la pièce dès ${m} pièces (marquage à ${htTok(z.price * (1 - d))}).`;
};

export const GENERAL_FAQ: [string, string][] = [
  ['Y a-t-il un minimum de commande ?', `Non, vous pouvez commander dès 1 pièce. Le prix du marquage baisse automatiquement : ${tiersLabel()}. La remise porte sur le marquage seulement, pas sur le vêtement, et le grand devant garde un prix fixe. Toutes les pièces au même logo se cumulent, quels que soient le modèle, la taille et la couleur. ${discountExample()} Casquettes et bonnets : prix tout compris (article + logo), dégressif par palier.`],
  ['Quand vais-je recevoir ma commande ?', `Délais indicatifs en jours ouvrés (hors week-ends et jours fériés) : 7 jours de production après le paiement et la validation de la maquette (une commande passée après 14 h démarre le jour ouvré suivant), puis 1 à 3 jours de transport. En option, quand tous les articles du panier sont en stock à l'atelier, la production express passe à 4 jours (${EXPRESS_FEES.map(([max, f]) => (max === Infinity ? `${f} € au-delà` : `${f} € jusqu'à ${max} pièces`)).join(', ')}). Une couleur ou une taille sur commande chez notre fournisseur ajoute 1 jour ouvré (5 jours pour le textile vierge). La date de réception estimée s'affiche sur la page produit et dans le panier.`],
  ['Combien coûte la livraison ?', `Livraison offerte dès ${FREE_SHIPPING_HT} € HT d'articles (${Math.round(FREE_SHIPPING_HT * (1 + VAT))} € TTC). En dessous : ${htTok(SHIPPING_HT)} à domicile ou à l'adresse de l'entreprise (Colissimo), ou ${htTok(RELAY_HT)} en point relais Mondial Relay, en France et en Belgique. Vous choisissez le mode de livraison sur la page de paiement ; pour le point relais, le point est choisi juste après le paiement.`],
  ['Quel fichier de logo envoyer ?', 'Un PNG à fond transparent ou un SVG, le plus grand possible (au moins 800 pixels de large). Le site vous prévient si votre logo est en petite définition. Pas de logo ? Vous pouvez imprimer un simple texte.'],
  ['Puis-je retourner un vêtement personnalisé ?', 'Les articles marqués à votre logo sont fabriqués sur mesure et ne bénéficient pas du droit de rétractation (article L221-28 3° du Code de la consommation). Un défaut d\'impression ou une erreur de notre part est refait à nos frais.'],
];
