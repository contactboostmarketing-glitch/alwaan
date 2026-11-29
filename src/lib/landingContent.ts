// Contenu des pages d'atterrissage SEO (registre : src/lib/landings.ts, rendu : src/views/LandingView.tsx).
// Aucun prix, délai ni condition saisi à la main : tout vient de catalog.ts, pricing.ts, delivery.ts et stockTypes.ts.
// Requêtes visées (Semrush, 29/11/2026, volume mensuel France) :
// - bonnet : bonnet personnalisé 1 900, bonnet personnalisable 320, bonnet personnalisé logo 260, bonnet personnalisé entreprise 170, bonnet logo entreprise 90.
// - flocage : flocage tee shirt 4 400, tee shirt flocage 1 600, flocage sur t-shirt 1 300, flocage tee-shirt 1 000, flocage tshirt 880,
//   floquer t shirt 590, marquage textile 590, flocage textile 480, flocage dtf 90. Le gérant a validé « flocage » pour notre service (réalisé en DTF).
import {
  EXPRESS_FEES, FREE_SHIPPING_HT, NAME_FEE, NAMES_MIN, RELAY_HT, SAMPLE_EXTRA_DAYS, SAMPLE_MIN, SHIPPING_HT, TIERS, ZONES,
  defaultZone, getProduct, printDims, tiersOf, zonesFor,
} from './catalog';
import { EXPRESS_DAYS, PRODUCTION_DAYS } from './delivery';
import { ON_ORDER_PRINT_DAYS } from './stockTypes';
import { eur, unitAt } from './pricing';
import type { PriceRow } from './categorySeo';
import type { Landing } from './landings';
import { colorName, productL, type Lang } from '@/i18n';

export type LandingSection = {
  h2: string;
  p: string[];
  prices?: PriceRow[]; // tableau d'exemples de prix (1, 10, 30 pièces)
  ladder?: string; // produit à prix tout compris par palier (casquettes, bonnets) : tableau des paliers
  colors?: string; // produit : une carte par coloris, vers le configurateur
  products?: string[]; // cartes produits (vers le configurateur)
  links?: [string, string][]; // [libellé, adresse française]
};
export type LandingText = {
  title: string; description: string; crumb: string; kicker: [string, string]; h1: string; lead: string;
  perks: [string, string][]; // [icône, texte] ; {d} = date de réception estimée
  ctas: [string, string][]; // [texte, adresse française] ; le premier est le bouton principal
  deadline: string; // {d} date limite de commande, {t} date de livraison (Noël)
  sections: LandingSection[];
  faqH: string; faq: [string, string][];
  moreH: string; more: [string, string][];
  service: string; countries: string[];
};
/** Dates de saison déjà formatées dans la langue (absentes hors période de Noël). */
export type LandingCtx = { until?: string; target?: string };

/** Montant rond sans décimales (« 15 € », « €15 »), sinon format monétaire complet. */
const e = (n: number, lang: Lang) => (Number.isInteger(n) ? (lang === 'en' ? `€${n}` : `${n} €`) : eur(n, lang));
/** Liste « a, b et c » (sans se tromper sur les virgules décimales des prix). */
const list = (xs: string[], lang: Lang) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')}${lang === 'en' ? ' and ' : ' et '}${xs[xs.length - 1]}`);
const ht = (n: number, lang: Lang) => (lang === 'en' ? `${eur(n, 'en')} excl. VAT` : `${eur(n)} HT`);
/** Idem, montant rond sans décimales (tarifs des emplacements, prénom imprimé). */
const htR = (n: number, lang: Lang) => (lang === 'en' ? `${e(n, lang)} excl. VAT` : `${e(n, lang)} HT`);
const u = (slug: string, zones: string[], q: number) => unitAt({ slug, zones }, q);
const pName = (slug: string, lang: Lang) => productL(lang, getProduct(slug)!).name;
const pct = (d: number) => Math.round(d * 100);
const markTiers = TIERS.filter(([, d]) => d > 0);
const tiersTxt = (lang: Lang) => markTiers.map(([m, d], i) => (lang === 'en' ? `-${pct(d)}% from ${m}${i ? '' : ' pieces'}` : `-${pct(d)} % dès ${m}${i ? '' : ' pièces'}`))
  .join(', ').replace(/, (?=[^,]*$)/, lang === 'en' ? ' and ' : ' et ');
const expressTxt = (lang: Lang) => EXPRESS_FEES.map(([max, fee], i) => (lang === 'en'
  ? (max === Infinity ? `${e(fee, lang)} above` : `${e(fee, lang)}${i ? '' : ' excl. VAT'} up to ${max}${i ? '' : ' pieces'}`)
  : (max === Infinity ? `${e(fee, lang)} au-delà` : `${e(fee, lang)}${i ? '' : ' HT'} jusqu'à ${max}${i ? '' : ' pièces'}`))).join(', ');
const shipTxt = (lang: Lang) => (lang === 'en'
  ? `Free delivery from ${e(FREE_SHIPPING_HT, lang)} excl. VAT of items, otherwise ${ht(SHIPPING_HT, lang)} to your address or ${e(RELAY_HT, lang)} to a pickup point, in France and Belgium.`
  : `Livraison offerte dès ${FREE_SHIPPING_HT} € HT d'articles, sinon ${ht(SHIPPING_HT, lang)} à domicile ou ${ht(RELAY_HT, lang)} en point relais, en France et en Belgique.`);
const colorsTxt = (slug: string, lang: Lang) => getProduct(slug)!.colors.map((c) => colorName(lang, c).toLowerCase()).join(', ').replace(/, (?=[^,]*$)/, lang === 'en' ? ' or ' : ' ou ');
/** Grammage lu dans la composition (« 165 g/m² »). */
const weight = (slug: string) => getProduct(slug)!.composition.match(/\d+\s?g\/m²/)?.[0].replace(/(\d)g/, '$1 g') ?? '';
/** Matière sans le grammage ni la maille (« 100 % coton », « 60% coton, 40% polyester »). */
const fiber = (slug: string, lang: Lang) => {
  const f = getProduct(slug)!.composition.split(/,\s*|\.\s/).filter((x) => x && !/g\/m²|maille|couleur/i.test(x)).join(', ');
  return lang === 'en' ? f.replace(/coton/g, 'cotton') : f;
};
const sizes = (slug: string) => getProduct(slug)!.sizes.split('–');
const nColors = (slug: string) => getProduct(slug)!.colors.length;
const ATELIER = { fr: 'son atelier d\'Haubourdin, près de Lille', en: 'its workshop in Haubourdin, near Lille' };

// ---------------------------------------------------------------- Bonnet personnalisé
const BONNET = 'bonnet-rosmal';

function bonnet(lang: Lang, ctx: LandingCtx): LandingText {
  const name = pName(BONNET, lang), zone = zonesFor(getProduct(BONNET)!)[0], z = [defaultZone(getProduct(BONNET)!)];
  const ladder = tiersOf(getProduct(BONNET)!).map(([m]) => [m, u(BONNET, z, m)] as const);
  const p1 = ht(ladder[0][1], lang), p100 = ht(ladder[ladder.length - 1][1], lang), p30 = ht(u(BONNET, z, 30), lang);
  const last = ladder[ladder.length - 1][0], nc = nColors(BONNET);
  // « 7,90 € HT à l'unité, 6,85 € HT dès 10 pièces, … et 4,61 € HT dès 100 »
  const ladderTxt = list(ladder.map(([m, p], i) => (lang === 'en' ? `${ht(p, lang)} ${i ? `from ${m}${i === 1 ? ' pieces' : ''}` : 'per piece'}` : `${ht(p, lang)} ${i ? `dès ${m}${i === 1 ? ' pièces' : ''}` : 'à l\'unité'}`)), lang);
  const square = printDims(zone, 1), prodPath = `/produits/${BONNET}`;
  const comp = ((c: string) => c[0].toLowerCase() + c.slice(1))(productL(lang, getProduct(BONNET)!).composition);
  const xmas = ctx.until && ctx.target;
  if (lang === 'en') return {
    title: 'Custom beanie with your logo, from 1 piece',
    description: `Cuffed beanie with your company logo, from 1 piece: ${p1} logo included, ${eur(ladder[ladder.length - 1][1], 'en')} from ${last} pieces. ${nc} colours, one size, printed near Lille.`,
    crumb: 'Custom beanie', kicker: ['snow', 'Winter · teams, clubs, gifts'],
    h1: 'Custom beanie with your logo',
    lead: `alwaan prints your logo on the ${name}, a cuffed beanie, in ${ATELIER.en}. A custom beanie costs ${p1} per piece, logo included, down to ${p100} from ${last} pieces, with no setup fee. One size, double layer, recycled polyester, in ${colorsTxt(BONNET, 'en')}. The logo is printed with DTF on the front of the cuff, up to ${zone.size}. Produced in ${PRODUCTION_DAYS} business days.`,
    perks: [['one', 'From 1 piece'], ['tag', `${p100} from ${last} pieces`], ['eye', 'Live mock-up'], ['truck', 'Order today, receive it around {d}']],
    ctas: [['Customise my beanie', prodPath], ['Create my outfit in 1 minute', '/assistant'], ['Request a quote', '/devis']],
    deadline: 'For Christmas: order by {d} to receive it by {t}.',
    sections: [
      { h2: `The ${name}: ${nc} colours, one size`, p: [
        `The ${name} is a cuffed beanie in ${colorsTxt(BONNET, 'en')}. Composition: ${comp}. One size fits the whole team: no size chart to fill in.`,
        'Pick a colour to open the designer: add your logo and the mock-up appears live.',
      ], colors: BONNET },
      { h2: 'How much does a custom beanie cost?', p: [
        `The price includes the beanie and your logo printed on the cuff. There is no setup fee, and the price drops by tier, from ${p1} for one piece to ${p100} from ${last} pieces.`,
        'The tier counts every piece with the same logo in your cart: you can mix colours, and your caps or garments with the same logo count too.',
        shipTxt('en'),
      ], ladder: BONNET },
      { h2: 'A custom beanie for your business, club or gifts', p: [
        'Outdoor teams: building sites, delivery, road works, markets, warehouses. The beanie keeps them warm and shows your logo at eye level.',
        'Christmas markets and winter events: a beanie with the name of the stand or association makes the team easy to spot.',
        'Clubs and associations: coaches, volunteers, supporters. The club can also open its online shop so everyone orders their own.',
        'End-of-year gifts: a beanie with your logo for your staff or clients, on its own or with a sweatshirt or fleece with the same logo.',
      ], links: [['Custom site workwear', '/metiers/btp-logistique'], ['Clubs and associations', '/clubs-associations'], ['Event outfits', '/metiers/evenementiel-associations'], ['Custom sweatshirts', '/vetements/sweats-personnalises'], ['Custom jackets and fleeces', '/vetements/vestes-personnalisees']] },
      { h2: 'How do I customise a beanie?', p: [
        'Choose the colour of the beanie. Add your logo: a PNG with a transparent background or an SVG, as large as possible (at least 800 pixels wide). The background is removed automatically if needed.',
        `The logo sits on the front of the cuff, in a ${zone.size} frame. It keeps its proportions: a square logo is at most ${square}, a wide logo uses the full width.`,
        'No logo? A short text is enough: the name of your company, club or event. The approved mock-up is your print proof.',
      ] },
      { h2: 'Printed with DTF, not embroidered', p: [
        'We do not embroider. Your logo is printed with DTF: it is printed on a film, then heat-transferred onto the cuff of the beanie.',
        'DTF keeps every colour of your logo, its gradients and fine details. There is no embroidery programme and no setup fee: that is why you can order from 1 piece, with the same tiered prices.',
      ] },
      { h2: 'Lead times: when will I get my beanies?', p: [
        `Allow ${PRODUCTION_DAYS} business days of production after your order, plus delivery. An order placed after 2 pm starts the next business day. The estimated date is shown on the beanie page and in the cart.`,
        `Express production (${EXPRESS_DAYS} business days) is offered when your whole cart is in stock at the workshop: ${expressTxt('en')}. If an item has to be ordered from the supplier, allow ${ON_ORDER_PRINT_DAYS} more business day.`,
        ...(xmas ? [`For Christmas: order by ${ctx.until} to receive it by ${ctx.target}.`] : []),
        `From ${SAMPLE_MIN} pieces, one printed piece can be sent to you for approval before the run, free of charge (${SAMPLE_EXTRA_DAYS} extra business days).`,
      ] },
    ],
    faqH: 'Frequently asked questions',
    faq: [
      ['How much does a custom beanie with a logo cost?', `${ladderTxt}, logo included. No setup fee.`],
      ['Can I order a single custom beanie?', `Yes, from 1 piece, at ${p1} with your logo. The price then drops by tier with the quantity.`],
      ['What logo size fits on a beanie?', `Up to ${zone.size}, on the front of the cuff. The logo keeps its proportions: a square logo is at most ${square}.`],
      ['Do you embroider beanies?', 'No, we do not offer embroidery. The logo is printed with DTF: every colour, from 1 piece, with no setup fee.'],
      ['Can I mix colours and keep the tiered price?', `Yes. The price depends on the number of pieces with the same logo in the cart: 20 black and 10 navy beanies count as 30 pieces, i.e. ${p30} per beanie.`],
      ['How long does it take to receive custom beanies?', `${PRODUCTION_DAYS} business days of production, plus delivery. Express (${EXPRESS_DAYS} business days) is offered when the whole cart is in stock at the workshop.${xmas ? ` For Christmas: order by ${ctx.until} to receive it by ${ctx.target}.` : ''}`],
      ['Can I pay by bank transfer and get a quote?', 'Yes. Business customers signed in to their account can pay by bank transfer: production starts when the funds arrive. A PDF quote downloads in one click from the cart. For more than 50 pieces or several models, the quote form gets you an answer within 24 business hours.'],
    ],
    moreH: 'See also',
    more: [['All caps and beanies', '/vetements/casquettes-personnalisees'], ['Custom workwear', '/vetements-de-travail-personnalises'], ['Our workshop', '/notre-atelier'], ['Request a quote', '/devis']],
    service: 'Custom beanie printing', countries: ['France', 'Belgium'],
  };
  return {
    title: 'Bonnet personnalisé avec votre logo, dès 1 pièce',
    description: `Bonnet à revers à votre logo d'entreprise, dès 1 pièce : ${p1} logo compris, ${p100} dès ${last} pièces. ${nc} coloris, taille unique, imprimé près de Lille.`,
    crumb: 'Bonnet personnalisé', kicker: ['snow', 'Hiver · équipes, clubs, cadeaux'],
    h1: 'Bonnet personnalisé à votre logo',
    lead: `alwaan imprime votre logo sur le ${name}, un bonnet à revers, dans ${ATELIER.fr}. Un bonnet personnalisé coûte ${p1} à l'unité, logo compris, et descend à ${p100} dès ${last} pièces, sans frais de mise en route. Taille unique, double couche, polyester recyclé, en ${colorsTxt(BONNET, 'fr')}. Le logo est imprimé en DTF sur le revers, à l'avant, jusqu'à ${zone.size}. Production en ${PRODUCTION_DAYS} jours ouvrés.`,
    perks: [['one', 'Dès 1 pièce'], ['tag', `${p100} dès ${last} pièces`], ['eye', 'Maquette en direct'], ['truck', 'Commandé aujourd\'hui, reçu vers le {d}']],
    ctas: [['Personnaliser mon bonnet', prodPath], ['Créer ma tenue en 1 minute', '/assistant'], ['Demander un devis', '/devis']],
    deadline: 'Pour Noël : commandez avant le {d} pour être livré au plus tard le {t}.',
    sections: [
      { h2: `Le ${name} : ${nc} coloris, taille unique`, p: [
        `Le ${name} est un modèle à revers, en ${colorsTxt(BONNET, 'fr')}. Composition : ${comp}. Il est en taille unique : une seule référence pour toute l'équipe, sans tableau de tailles à remplir.`,
        'Choisissez un coloris pour ouvrir la personnalisation : vous ajoutez votre logo et la maquette s\'affiche en direct.',
      ], colors: BONNET },
      { h2: 'Combien coûte un bonnet personnalisé ?', p: [
        `Le prix comprend le bonnet et votre logo imprimé sur le revers. Il n'y a pas de frais de mise en route. Le prix baisse par palier : de ${p1} pour une pièce à ${p100} dès ${last} pièces.`,
        'Le palier se calcule sur toutes les pièces qui portent le même logo dans votre panier : vous pouvez mélanger les coloris, et vos casquettes ou vos vêtements au même logo comptent aussi.',
        shipTxt('fr'),
      ], ladder: BONNET },
      { h2: 'Un bonnet personnalisé pour votre entreprise, votre club ou vos cadeaux', p: [
        'Équipes en extérieur : chantiers, livraison, voirie, marchés, entrepôts. Le bonnet tient chaud et montre votre logo à hauteur des yeux.',
        'Marchés de Noël et événements d\'hiver : un bonnet au nom du stand ou de l\'association rend l\'équipe facile à repérer.',
        'Clubs et associations : éducateurs, bénévoles, supporters. Le club peut aussi ouvrir sa boutique en ligne pour que chacun commande le sien.',
        'Cadeaux de fin d\'année : un bonnet à votre logo pour vos salariés ou vos clients, seul ou avec un sweat ou une polaire au même logo.',
      ], links: [['Vêtements de chantier personnalisés', '/metiers/btp-logistique'], ['Clubs et associations', '/clubs-associations'], ['Tenues pour vos événements', '/metiers/evenementiel-associations'], ['Sweats personnalisés', '/vetements/sweats-personnalises'], ['Vestes et polaires personnalisées', '/vetements/vestes-personnalisees']] },
      { h2: 'Comment personnaliser un bonnet ?', p: [
        'Choisissez le coloris du bonnet. Ajoutez votre logo : un PNG à fond transparent ou un SVG, le plus grand possible (au moins 800 pixels de large). Le fond est retiré automatiquement si besoin.',
        `Le logo se place sur le revers, à l'avant, dans un cadre de ${zone.size}. Il garde ses proportions : un logo carré mesure au plus ${square}, un logo en longueur profite de toute la largeur.`,
        'Pas de logo ? Un texte court suffit : le nom de l\'entreprise, du club ou de l\'événement. La maquette que vous validez sert de bon à tirer.',
      ], links: [['Préparer son logo pour l\'impression', '/guides/preparer-logo-impression']] },
      { h2: 'Imprimé en DTF, pas brodé', p: [
        'Nous ne brodons pas. Votre logo est imprimé en DTF : il est imprimé sur un film, puis transféré à chaud sur le revers du bonnet.',
        'Le DTF garde toutes les couleurs du logo, ses dégradés et ses petits détails. Il n\'y a ni programme de broderie ni frais de mise en route : c\'est ce qui permet de commander dès 1 pièce, avec les mêmes prix par palier.',
      ], links: [['DTF ou broderie : le comparatif', '/guides/dtf-ou-broderie'], ['Impression DTF : comment ça marche', '/guides/impression-dtf-avantages']] },
      { h2: 'Délais : quand recevoir vos bonnets ?', p: [
        `Comptez ${PRODUCTION_DAYS} jours ouvrés de production après la commande, puis la livraison. Une commande passée après 14 h démarre le jour ouvré suivant. La date estimée s'affiche sur la fiche du bonnet et dans le panier.`,
        `L'express (production en ${EXPRESS_DAYS} jours ouvrés) est proposé quand tout le panier est en stock à l'atelier : ${expressTxt('fr')}. Si un article doit être commandé chez le fournisseur, comptez ${ON_ORDER_PRINT_DAYS} jour ouvré de plus.`,
        ...(xmas ? [`Pour Noël : commandez avant le ${ctx.until} pour être livré au plus tard le ${ctx.target}.`] : []),
        `Dès ${SAMPLE_MIN} pièces, une pièce imprimée peut vous être envoyée pour validation avant la série, offerte (${SAMPLE_EXTRA_DAYS} jours ouvrés de plus).`,
      ] },
    ],
    faqH: 'Questions fréquentes',
    faq: [
      ['Combien coûte un bonnet personnalisé avec un logo ?', `${ladderTxt}, logo compris. Il n'y a pas de frais de mise en route.`],
      ['Peut-on commander un seul bonnet personnalisé ?', `Oui, dès 1 pièce, à ${p1} avec votre logo. Le prix baisse ensuite par palier avec la quantité.`],
      ['Quelle taille de logo sur un bonnet ?', `Jusqu'à ${zone.size}, sur le revers, à l'avant. Le logo garde ses proportions : un logo carré mesure au plus ${square}.`],
      ['Brodez-vous les bonnets ?', 'Non, nous ne faisons pas de broderie. Le logo est imprimé en DTF : toutes les couleurs, dès 1 pièce, sans frais de mise en route.'],
      ['Peut-on mélanger les coloris et garder le prix dégressif ?', `Oui. Le prix dépend du nombre de pièces au même logo dans le panier : 20 bonnets noirs et 10 marine comptent pour 30 pièces, soit ${p30} le bonnet.`],
      ['Quel délai pour recevoir des bonnets personnalisés ?', `${PRODUCTION_DAYS} jours ouvrés de production, puis la livraison. L'express (${EXPRESS_DAYS} jours ouvrés) est proposé quand tout le panier est en stock à l'atelier.${xmas ? ` Pour Noël : commandez avant le ${ctx.until} pour être livré au plus tard le ${ctx.target}.` : ''}`],
      ['Peut-on payer par virement et obtenir un devis ?', 'Oui. Les pros connectés à leur compte client peuvent payer par virement : la production démarre à réception des fonds. Le devis PDF se télécharge en un clic depuis le panier. Pour plus de 50 pièces ou plusieurs modèles, le formulaire de devis vous apporte une réponse sous 24 h ouvrées.'],
    ],
    moreH: 'À voir aussi',
    more: [['Toutes les casquettes et bonnets', '/vetements/casquettes-personnalisees'], ['Vêtements de travail personnalisés', '/vetements-de-travail-personnalises'], ['Notre atelier', '/notre-atelier'], ['Livraison et délais', '/livraison'], ['Demander un devis', '/devis']],
    service: 'Personnalisation de bonnets', countries: ['France', 'Belgique'],
  };
}

// ---------------------------------------------------------------- Flocage de t-shirt
const ATOMIC = 't-shirt-atomic-150', DOGO = 't-shirt-dogo', KUTTA = 't-shirt-kutta', FOX = 't-shirt-fox';
const TEES = [ATOMIC, DOGO, KUTTA, FOX];
const zoneOf = (id: string) => zonesFor(getProduct(DOGO)!).find((z) => z.id === id) ?? ZONES.find((z) => z.id === id)!;

function flocage(lang: Lang, ctx: LandingCtx): LandingText {
  const n = (s: string) => pName(s, lang), xmas = ctx.until && ctx.target;
  const [heart, chest, back, shoulder, neck] = ['heart', 'chest', 'back', 'shoulder-right', 'neck'].map(zoneOf);
  const p = (s: string, zs: string[], q: number) => ht(u(s, zs, q), lang);
  const rows = (en: boolean): PriceRow[] => [ATOMIC, DOGO, KUTTA].flatMap((s) => [
    { slug: s, zones: ['heart'], label: `${n(s)}, ${en ? `left-chest logo (${heart.size})` : `logo au cœur (${heart.size})`}` },
    { slug: s, zones: ['chest'], label: `${n(s)}, ${en ? `large front (${chest.size})` : `grand devant (${chest.size})`}` },
  ]);
  const [lo, hi] = [sizes(ATOMIC), sizes(DOGO)];
  if (lang === 'en') return {
    title: 'Custom t-shirt printing from 1 piece',
    description: `T-shirt printing with your logo, in full colour, from 1 piece with no setup fee. Left-chest print from ${p(ATOMIC, ['heart'], 1)}. Printed with DTF near Lille.`,
    crumb: 'T-shirt printing', kicker: ['shirt', 'Businesses, associations, clubs, individuals'],
    h1: 'T-shirt printing with your logo, from 1 piece',
    lead: `alwaan prints your t-shirts in ${ATELIER.en}: logo, text or full-colour artwork, from 1 piece and with no setup fee. Our t-shirt printing (“flocage” in French) is done with DTF: printed on a film, then heat-transferred. The ${n(ATOMIC)} with a left-chest logo costs ${p(ATOMIC, ['heart'], 1)} per piece and ${p(ATOMIC, ['heart'], 30)} from 30 pieces. Produced in ${PRODUCTION_DAYS} business days, delivered to France and Belgium.`,
    perks: [['one', 'From 1 piece'], ['palette', 'Every colour, gradients included'], ['tag', `-${pct(markTiers[markTiers.length - 1][1])}% printing from ${markTiers[markTiers.length - 1][0]} pieces`], ['truck', 'Order today, receive it around {d}']],
    ctas: [['Print my t-shirts', '/vetements/t-shirts-personnalises'], ['Create my outfit in 1 minute', '/assistant'], ['Team link', '/lien-equipe']],
    deadline: 'For Christmas: order by {d} to receive it by {t}.',
    sections: [
      { h2: 'Our t-shirt printing, done with DTF', p: [
        'Your logo is printed on a film with pigment inks and a layer of white, then covered with an adhesive powder. The film is heat-pressed onto the t-shirt: the ink bonds with the fibres.',
        'The result is a sharp, soft print that keeps every colour, gradient and fine detail, on cotton or polyester, on light or dark t-shirts. Nothing needs to be prepared before printing: no setup fee, and you can order a single t-shirt.',
      ] },
      { h2: 'Which t-shirt should I choose?', p: [
        `${n(ATOMIC)}: our most affordable t-shirt. ${fiber(ATOMIC, lang)}, ${weight(ATOMIC)}, ${lo[0]} to ${lo[1]}, ${nColors(ATOMIC)} colours. Ideal for a one-day event, a race or volunteers.`,
        `${n(DOGO)}: premium cotton (${fiber(DOGO, lang)}, ${weight(DOGO)}), ${hi[0]} to ${hi[1]}, ${nColors(DOGO)} colours. For a t-shirt worn all year round.`,
        `${n(KUTTA)}: work t-shirt (${fiber(KUTTA, lang)}, ${weight(KUTTA)}), ${sizes(KUTTA)[0]} to ${sizes(KUTTA)[1]}, ${nColors(KUTTA)} colours. The cotton-polyester blend dries faster than 100% cotton.`,
        `${n(FOX)}: heather t-shirt (${fiber(FOX, lang)}, ${weight(FOX)}), ${sizes(FOX)[0]} to ${sizes(FOX)[1]}.`,
        'On a building site, the hi-vis T-shirt HV Delta takes the same print.',
      ], products: TEES, links: [['All custom t-shirts', '/vetements/t-shirts-personnalises'], ['Hi-vis clothing', '/vetements/haute-visibilite-personnalisee']] },
      { h2: 'Where can the print go on a t-shirt?', p: [
        'The most common choice is a logo on the left chest, with a large print on the back to be seen from a distance.',
        `Left or right chest: up to ${heart.size}, ${htR(heart.price, lang)}. Large front: up to ${chest.size}, ${htR(chest.price, lang)} at a fixed price. Back: up to ${back.size}, ${htR(back.price, lang)}. Right or left shoulder: ${shoulder.size}, ${htR(shoulder.price, lang)}. Neck: ${neck.size}, ${htR(neck.price, lang)}. Prices before the quantity discount.`,
        'The large front replaces the chest positions: you choose one or the other. The logo is enlarged as much as possible within the chosen frame, keeping its proportions, and the mock-up shows the real printed size.',
      ] },
      { h2: 'How much does t-shirt printing cost?', p: [
        `The price includes the t-shirt and the print, with no setup fee. Printing gets cheaper automatically: ${tiersTxt('en')}, counting every piece with the same logo, even across different garments. The large front keeps its fixed price, and the t-shirt keeps its price.`,
      ], prices: rows(true) },
      { h2: 'Textile printing: polo shirts, sweatshirts, caps and more', p: [
        'The same print goes on all our garments: polo shirts, shirts, sweatshirts, jackets and fleeces, aprons, caps, beanies and hi-vis clothing.',
        'Keep the same logo across the whole outfit: every piece counts towards the printing discount.',
        shipTxt('en'),
      ], links: [['Custom polo shirts', '/vetements/polos-personnalises'], ['Custom sweatshirts', '/vetements/sweats-personnalises'], ['Custom caps and beanies', '/vetements/casquettes-personnalisees'], ['Custom beanie', '/bonnet-personnalise'], ['Custom workwear', '/vetements-de-travail-personnalises']] },
      { h2: 'Lead times and team orders', p: [
        `Production takes ${PRODUCTION_DAYS} business days after your order, plus delivery. An order placed after 2 pm starts the next business day. The estimated date is shown on the t-shirt page and in the cart.`,
        `Express production (${EXPRESS_DAYS} business days) is offered when your whole cart is in stock at the workshop: ${expressTxt('en')}. If an item has to be ordered from the supplier, allow ${ON_ORDER_PRINT_DAYS} more business day.`,
        ...(xmas ? [`For Christmas: order by ${ctx.until} to receive it by ${ctx.target}.`] : []),
        `For a team, the team link replaces the size chart: everyone enters their name and size, and your cart fills itself. Above ${NAMES_MIN} pieces, each person's first name can be printed under the logo (${htR(NAME_FEE, lang)} per piece).`,
        `From ${SAMPLE_MIN} pieces, one printed piece is sent to you for approval before the run, free of charge (${SAMPLE_EXTRA_DAYS} extra business days).`,
      ], links: [['Team link', '/lien-equipe'], ['Clubs and associations', '/clubs-associations']] },
    ],
    faqH: 'Frequently asked questions',
    faq: [
      ['How much does it cost to print a t-shirt?', `The ${n(ATOMIC)} with a left-chest logo costs ${p(ATOMIC, ['heart'], 1)} per piece, ${p(ATOMIC, ['heart'], 10)} from 10 and ${p(ATOMIC, ['heart'], 30)} from 30. The ${n(DOGO)}: ${p(DOGO, ['heart'], 1)}, ${p(DOGO, ['heart'], 10)} and ${p(DOGO, ['heart'], 30)}. With a large front (up to ${chest.size}, fixed price): ${p(ATOMIC, ['chest'], 1)} on the ${n(ATOMIC)}, ${p(DOGO, ['chest'], 1)} on the ${n(DOGO)}.`],
      ['Can I get a single t-shirt printed?', 'Yes, from 1 piece, with no setup fee and no minimum order.'],
      ['Can you print a photo or a gradient?', 'Yes, DTF printing reproduces photos and gradients, on light or dark t-shirts.'],
      ['Does the print survive washing?', 'Yes, with the right care: wash the t-shirt inside out at 40 °C maximum, no tumble dryer, and never iron directly on the print.'],
      ['Which file should I send?', 'A PNG with a transparent background or an SVG, as large as possible (at least 800 pixels wide). The site warns you if your logo is low resolution. No logo? You can print a simple text.'],
      ['How long does it take to receive printed t-shirts?', `${PRODUCTION_DAYS} business days of production, plus delivery. Express (${EXPRESS_DAYS} business days) is offered when the whole cart is in stock at the workshop.${xmas ? ` For Christmas: order by ${ctx.until} to receive it by ${ctx.target}.` : ''}`],
      ['Do you also offer embroidery or screen printing?', 'No. All our prints are made with DTF, from 1 piece. We do not offer embroidery or screen printing.'],
    ],
    moreH: 'See also',
    more: [['All custom t-shirts', '/vetements/t-shirts-personnalises'], ['Custom workwear', '/vetements-de-travail-personnalises'], ['Our workshop', '/notre-atelier'], ['Request a quote', '/devis']],
    service: 'Custom t-shirt printing', countries: ['France', 'Belgium'],
  };
  return {
    title: 'Flocage de t-shirt personnalisé dès 1 pièce',
    description: `Flocage de t-shirt à votre logo, en couleurs, dès 1 pièce et sans frais de mise en route. Floqué au cœur dès ${p(ATOMIC, ['heart'], 1)}. Réalisé en DTF près de Lille.`,
    crumb: 'Flocage de t-shirt', kicker: ['shirt', 'Entreprises, associations, clubs, particuliers'],
    h1: 'Flocage de t-shirt à votre logo, dès 1 pièce',
    lead: `alwaan réalise le flocage de vos t-shirts dans ${ATELIER.fr} : logo, texte ou visuel en couleurs, dès 1 pièce et sans frais de mise en route. Notre flocage est réalisé en DTF (impression sur film puis transfert à chaud). Un ${n(ATOMIC)} floqué au cœur coûte ${p(ATOMIC, ['heart'], 1)} à l'unité et ${p(ATOMIC, ['heart'], 30)} dès 30 pièces. Production en ${PRODUCTION_DAYS} jours ouvrés, livraison en France et en Belgique.`,
    perks: [['one', 'Dès 1 pièce'], ['palette', 'Toutes les couleurs, dégradés compris'], ['tag', `Marquage -${pct(markTiers[markTiers.length - 1][1])} % dès ${markTiers[markTiers.length - 1][0]} pièces`], ['truck', 'Commandé aujourd\'hui, reçu vers le {d}']],
    ctas: [['Floquer mes t-shirts', '/vetements/t-shirts-personnalises'], ['Créer ma tenue en 1 minute', '/assistant'], ['Lien d\'équipe', '/lien-equipe']],
    deadline: 'Pour Noël : commandez avant le {d} pour être livré au plus tard le {t}.',
    sections: [
      { h2: 'Notre flocage, réalisé en DTF', p: [
        'Votre logo est imprimé sur un film avec des encres pigmentées et une couche de blanc, puis recouvert d\'une poudre adhésive. Le film est ensuite pressé à chaud sur le t-shirt : l\'encre se fixe dans les fibres.',
        'Le résultat : un flocage net et souple, qui garde toutes les couleurs, les dégradés et les petits détails, sur coton comme sur polyester, sur un t-shirt clair comme foncé. Il n\'y a rien à préparer avant l\'impression : pas de frais de mise en route, et vous pouvez commander un seul t-shirt.',
      ], links: [['Impression DTF : comment ça marche', '/guides/impression-dtf-avantages']] },
      { h2: 'Quel t-shirt choisir pour votre flocage ?', p: [
        `${n(ATOMIC)} : notre t-shirt le plus économique. ${fiber(ATOMIC, lang)}, ${weight(ATOMIC)}, du ${lo[0]} au ${lo[1]}, ${nColors(ATOMIC)} coloris. Idéal pour un événement d'un jour, une course ou des bénévoles.`,
        `${n(DOGO)} : coton premium (${fiber(DOGO, lang)}, ${weight(DOGO)}), du ${hi[0]} au ${hi[1]}, ${nColors(DOGO)} coloris. Pour un t-shirt porté toute l'année.`,
        `${n(KUTTA)} : t-shirt de travail (${fiber(KUTTA, lang)}, ${weight(KUTTA)}), du ${sizes(KUTTA)[0]} au ${sizes(KUTTA)[1]}, ${nColors(KUTTA)} coloris. Le mélange coton et polyester sèche plus vite qu'un 100 % coton.`,
        `${n(FOX)} : t-shirt chiné (${fiber(FOX, lang)}, ${weight(FOX)}), du ${sizes(FOX)[0]} au ${sizes(FOX)[1]}.`,
        'Sur un chantier, le T-shirt HV Delta haute visibilité reçoit le même flocage.',
      ], products: TEES, links: [['Tous nos t-shirts personnalisés', '/vetements/t-shirts-personnalises'], ['Vêtements haute visibilité', '/vetements/haute-visibilite-personnalisee']] },
      { h2: 'Où placer le flocage sur un t-shirt ?', p: [
        'Le plus courant : un logo au cœur, complété d\'un grand visuel au dos pour être vu de loin.',
        `Cœur ou anti-cœur : jusqu'à ${heart.size}, ${htR(heart.price, lang)}. Grand devant : jusqu'à ${chest.size}, ${htR(chest.price, lang)} à prix fixe. Dos : jusqu'à ${back.size}, ${htR(back.price, lang)}. Épaule droite ou gauche : ${shoulder.size}, ${htR(shoulder.price, lang)}. Nuque : ${neck.size}, ${htR(neck.price, lang)}. Prix avant la remise de quantité.`,
        'Le grand devant remplace le cœur et l\'anti-cœur : on choisit l\'un ou les autres. Le logo est agrandi au maximum dans le cadre choisi, en gardant ses proportions, et la maquette montre la taille réelle imprimée.',
      ], links: [['Préparer son logo pour l\'impression', '/guides/preparer-logo-impression']] },
      { h2: 'Combien coûte le flocage d\'un t-shirt ?', p: [
        `Le prix comprend le t-shirt et le flocage, sans frais de mise en route. Le marquage baisse automatiquement : ${tiersTxt('fr')}, en cumulant toutes les pièces au même logo, même sur des vêtements différents. Le grand devant garde son prix fixe, et le t-shirt garde son prix.`,
      ], prices: rows(false), links: [['Prix d\'un vêtement personnalisé : ce qui le fait varier', '/guides/prix-vetement-personnalise-quantite']] },
      { h2: 'Flocage textile : polos, sweats, casquettes et plus', p: [
        'Le même flocage se pose sur tous nos vêtements : polos, chemises, sweats, vestes et polaires, tabliers, casquettes, bonnets et vêtements haute visibilité. C\'est tout notre marquage textile, réalisé dans le même atelier.',
        'Gardez le même logo sur toute la tenue : toutes les pièces comptent pour la remise sur le marquage.',
        shipTxt('fr'),
      ], links: [['Polos personnalisés', '/vetements/polos-personnalises'], ['Sweats personnalisés', '/vetements/sweats-personnalises'], ['Casquettes et bonnets personnalisés', '/vetements/casquettes-personnalisees'], ['Bonnet personnalisé', '/bonnet-personnalise'], ['Vêtements de travail personnalisés', '/vetements-de-travail-personnalises']] },
      { h2: 'Délais et commandes d\'équipe', p: [
        `Production en ${PRODUCTION_DAYS} jours ouvrés après la commande, puis la livraison. Une commande passée après 14 h démarre le jour ouvré suivant. La date estimée s'affiche sur la fiche du t-shirt et dans le panier.`,
        `L'express (production en ${EXPRESS_DAYS} jours ouvrés) est proposé quand tout le panier est en stock à l'atelier : ${expressTxt('fr')}. Si un article doit être commandé chez le fournisseur, comptez ${ON_ORDER_PRINT_DAYS} jour ouvré de plus.`,
        ...(xmas ? [`Pour Noël : commandez avant le ${ctx.until} pour être livré au plus tard le ${ctx.target}.`] : []),
        `Pour une équipe, le lien d'équipe remplace le tableau des tailles : chacun indique son nom et sa taille, et votre panier se remplit seul. Au-delà de ${NAMES_MIN} pièces, le prénom de chacun peut être imprimé sous le logo (${htR(NAME_FEE, lang)} par pièce).`,
        `Dès ${SAMPLE_MIN} pièces, une pièce imprimée vous est envoyée pour validation avant la série, offerte (${SAMPLE_EXTRA_DAYS} jours ouvrés de plus).`,
      ], links: [['Lien d\'équipe', '/lien-equipe'], ['Clubs et associations', '/clubs-associations'], ['Commander les bonnes tailles', '/guides/taille-vetement-equipe']] },
    ],
    faqH: 'Questions fréquentes',
    faq: [
      ['Combien coûte le flocage d\'un t-shirt ?', `Un ${n(ATOMIC)} floqué au cœur coûte ${p(ATOMIC, ['heart'], 1)} à l'unité, ${p(ATOMIC, ['heart'], 10)} dès 10 pièces et ${p(ATOMIC, ['heart'], 30)} dès 30. Un ${n(DOGO)} : ${p(DOGO, ['heart'], 1)}, ${p(DOGO, ['heart'], 10)} et ${p(DOGO, ['heart'], 30)}. Avec un grand devant (jusqu'à ${chest.size}, à prix fixe) : ${p(ATOMIC, ['chest'], 1)} sur le ${n(ATOMIC)}, ${p(DOGO, ['chest'], 1)} sur le ${n(DOGO)}.`],
      ['Peut-on faire floquer un seul t-shirt ?', 'Oui, dès 1 pièce, sans frais de mise en route ni minimum de commande.'],
      ['Peut-on floquer une photo ou un logo en dégradé ?', 'Oui, notre flocage DTF reproduit les photos et les dégradés, sur un t-shirt clair comme foncé.'],
      ['Le flocage tient-il au lavage ?', 'Oui, avec le bon entretien : lavez le t-shirt sur l\'envers à 40 °C maximum, sans sèche-linge, et ne repassez jamais directement sur le flocage.'],
      ['Quel fichier envoyer pour un flocage ?', 'Un PNG à fond transparent ou un SVG, le plus grand possible (au moins 800 pixels de large). Le site vous prévient si votre logo est en petite définition. Pas de logo ? Vous pouvez floquer un simple texte.'],
      ['Quel délai pour recevoir des t-shirts floqués ?', `${PRODUCTION_DAYS} jours ouvrés de production, puis la livraison. L'express (${EXPRESS_DAYS} jours ouvrés) est proposé quand tout le panier est en stock à l'atelier.${xmas ? ` Pour Noël : commandez avant le ${ctx.until} pour être livré au plus tard le ${ctx.target}.` : ''}`],
      ['Faites-vous aussi la broderie ou la sérigraphie ?', 'Non. Tous nos marquages sont réalisés en flocage DTF, dès 1 pièce. Nous ne faisons ni broderie ni sérigraphie.'],
    ],
    moreH: 'À voir aussi',
    more: [['Tous nos t-shirts personnalisés', '/vetements/t-shirts-personnalises'], ['Vêtements de travail personnalisés', '/vetements-de-travail-personnalises'], ['Notre atelier', '/notre-atelier'], ['Livraison et délais', '/livraison'], ['Demander un devis', '/devis']],
    service: 'Flocage de t-shirts et marquage textile', countries: ['France', 'Belgique'],
  };
}

export const LANDING_CONTENT: Record<Landing['id'], (lang: Lang, ctx: LandingCtx) => LandingText> = { bonnet, flocage };
