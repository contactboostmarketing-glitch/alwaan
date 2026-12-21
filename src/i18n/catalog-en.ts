// English catalogue content (same products, prices and slugs as the French site).
import { htTok } from '@/lib/priceToken';
import { EXPRESS_FEES, FREE_SHIPPING_HT, RELAY_HT, SHIPPING_HT, VAT, discountExample, tiersLabel, type Category, type Product, type Sector } from '@/lib/catalog';

export const COLOR_EN: Record<string, string> = {
  '#ffffff': 'White', '#f2d33b': 'Yellow', '#e8892b': 'Orange', '#c8302f': 'Red', '#8b1e2d': 'Burgundy',
  '#d43f8d': 'Fuchsia', '#3a5bd0': 'Royal blue', '#1d2a5c': 'Navy', '#2fb3d6': 'Turquoise', '#2f8a4d': 'Green',
  '#9aa0a6': 'Heather grey', '#151a2d': 'Black', '#b8a98d': 'Sand', '#d7f22c': 'Fluo yellow', '#ff7a1a': 'Fluo orange',
  '#55613f': 'Khaki', '#3d4046': 'Anthracite', '#d6c6a8': 'Beige',
};

export const ZONE_EN: Record<string, string> = {
  heart: 'Left chest', antiheart: 'Right chest', chest: 'Large front', 'shoulder-right': 'Right sleeve',
  'shoulder-left': 'Left sleeve', back: 'Back', neck: 'Nape', face: 'Front', cuff: 'Cuff', pocket: 'Pocket',
};

export const GENERAL_FAQ_EN: [string, string][] = [
  ['Is there a minimum order?', `No, you can order from 1 piece. The printing price drops automatically: ${tiersLabel('en')}. The discount applies to printing only, not to the garment, and the large front keeps a fixed price. All pieces carrying the same logo add up, whatever the model, size and colour. ${discountExample('en')} Caps and beanies: all-in price (item + logo), lower at each quantity step.`],
  ['When will I receive my order?', `Estimated lead times in working days (excluding weekends and public holidays): 7 days of production after payment and mock-up approval (orders placed after 2 pm start the next working day), then 1 to 3 days of transport. When every item in the cart is in stock at the workshop, express production (4 days) is available as an option: ${EXPRESS_FEES.map(([max, f]) => (max === Infinity ? `€${f} above` : `€${f} up to ${max} pieces`)).join(', ')}. A colour or size on order from our supplier adds 1 working day (5 days for blank garments). The estimated delivery date is shown on the product page and in the cart.`],
  ['How much is delivery?', `Free delivery from €${FREE_SHIPPING_HT} excl. VAT of items (€${Math.round(FREE_SHIPPING_HT * (1 + VAT))} incl. VAT). Below that: ${htTok(SHIPPING_HT)} to your home or business address (Colissimo), or ${htTok(RELAY_HT)} to a Mondial Relay pickup point, in France and Belgium. You choose the delivery method on the payment page; the pickup point is selected right after payment.`],
  ['Which logo file should I send?', 'A PNG with a transparent background or an SVG, as large as possible (at least 800 pixels wide). If your logo has a background, the site removes it for you or keeps it, your choice. No logo? You can print a simple text.'],
  ['Can I return a personalised garment?', 'Garments printed with your logo are made to order, so the right of withdrawal does not apply (French Consumer Code, art. L221-28 3°). A printing defect or a mistake on our side is reprinted at our expense.'],
];

type CatEn = Pick<Category, 'name' | 'singular' | 'title' | 'intro' | 'faq'> & { details: string[] };
export const CATEGORIES_EN: Record<string, CatEn> = {
  'polos-personnalises': { name: 'Polo shirts', singular: 'polo shirt', title: 'Custom polo shirts printed with your logo',
    intro: 'Polo shirts printed with your logo for restaurants, front desks and field teams. Piqué cotton, short or long sleeves, S to 5XL.',
    faq: [['Which fabric weight for a work polo?', '190 to 230 g/m² for daily wear in a restaurant or shop, the range of our polo shirts. Heavier polos are thicker and handle frequent washing better.'],
      ['What is DTF printing?', 'DTF (Direct To Film) prints your logo on a film, then heat-transfers it onto the fabric. It reproduces every colour, gradient and fine detail, on cotton or polyester, from 1 piece, and is wash-resistant.']],
    details: [
      'The polo shirt is the most versatile workwear: smarter than a t-shirt, more practical than a shirt. It suits restaurants, front desks, retail, tradespeople and field teams.',
      'For daily wear, choose a 190 to 230 g/m² piqué: it keeps its shape and withstands frequent washing. Cotton-polyester blends dry faster and pill less than 100% cotton.',
      'The logo usually goes on the left chest, often with a large print on the back to be seen from afar. Our polo shirts come in a single cut, in a wide size range (up to 5XL for the Pegaso).'] },
  't-shirts-personnalises': { name: 'T-shirts', singular: 't-shirt', title: 'Custom t-shirts from 1 piece',
    intro: 'Custom t-shirts for events, associations, clubs and teams. Cotton or cotton-polyester, 150 to 170 g/m², up to 11 colours, from 1 piece.',
    faq: [['Which t-shirt for a one-day event?', 'A 150 g/m² such as the Atomic 150 is enough and is the most affordable in large quantities.'],
      ['Can a photo be printed on a t-shirt?', 'Yes, DTF printing reproduces photos and gradients on light or dark fabric.']],
    details: [
      'The custom t-shirt is the most affordable way to dress a team, a club or event participants. It comes in 100% cotton (Atomic 150, Dogo), in a cotton-polyester blend that stands up better to frequent washing (Kutta) or in heather polyester (Fox).',
      'Fabric weight makes the difference: 150 g/m² for a one-off event, 165 g/m² and more for a t-shirt worn all year. Side-seamless models fit better and stay comfortable.',
      'DTF printing reproduces a colour logo, a photo or an event design, from 1 piece and with no set-up fee.'] },
  'chemises-personnalisees': { name: 'Shirts', singular: 'shirt', title: 'Custom shirts with your logo',
    intro: 'Shirts with your logo for hotels, reception desks and hospitality. Men’s and women’s cuts, easy-iron.',
    faq: [['Where should the logo go on a shirt?', 'Most often on the left chest, with a logo 6 to 9 cm wide.']],
    details: [
      'A custom shirt gives a polished image to hotels, reception and consulting. A discreet logo on the chest is enough to identify your team.',
      'Choose a fabric with a little elastane and an easy-iron finish: the shirt stays comfortable all day and looks sharp after washing.',
      'Men’s and women’s cuts come in the same colour for a consistent look.'] },
  'tabliers-personnalises': { name: 'Aprons', singular: 'apron', title: 'Custom aprons for restaurants',
    intro: 'Bib, waist and denim aprons with your logo for restaurants, bars, bakeries and cafés.',
    faq: [['What logo size on an apron?', '8 to 12 cm wide on the bib to stay readable from a distance.']],
    details: [
      'The apron is often the most visible part of a restaurant, bakery, bar or café outfit. It protects clothes and carries your logo at the customer’s eye level.',
      'Bib aprons suit the kitchen and counter, waist aprons the dining room, denim aprons trendier venues.',
      'All our aprons are one size with adjustable ties: one reference for the whole team.'] },
  'casquettes-personnalisees': { name: 'Caps & beanies', singular: 'cap', title: 'Custom caps and beanies with your logo',
    intro: '6-panel and trucker caps, a sports visor and a cuffed beanie, with your logo, DTF printed. One size, ideal in the kitchen, at trade shows, on site and outdoors.',
    faq: [['Are the caps adjustable?', 'Yes, all our caps have an adjustable strap: one size fits the whole team.'],
      ['Where does the logo go on a beanie?', 'On the front of the cuff, up to 7 × 4 cm. The Rosmal beanie is one size, double layer, in recycled polyester.']],
    details: [
      'A custom cap is a simple, affordable visibility item: in the kitchen, for take-away, at a trade show, on a building site or an outdoor event.',
      'All our caps are adjustable: one size fits everyone, which makes ordering easy.',
      'The logo goes on the front, the most visible area. Light technical caps suit sport and summer, cotton caps everyday wear.',
      'For winter, the Rosmal beanie (double layer, recycled polyester) takes your logo on the cuff: ideal for outdoor crews, building sites and end-of-year gifts.'] },
  'sweats-personnalises': { name: 'Sweatshirts', singular: 'sweatshirt', title: 'Custom sweatshirts and hoodies',
    intro: 'Crew-neck sweatshirts, hoodies and zip hoodies with your logo, DTF printed. Warm and comfortable for winter, for teams, clubs or gifts.',
    faq: [['Can you print on the hood or pocket?', 'We print on the chest, left chest, back, shoulders and large front (except zip hoodies, because of the zip). The hood and pocket are not printed.']],
    details: ['A custom sweatshirt keeps your team warm and visible all winter: in the workshop, at the club or as a gift.', 'Crew neck for a clean look, hoodie for comfort, zip hoodie to wear open or closed. Your logo on the chest, a large print on the back.'] },
  'vestes-personnalisees': { name: 'Jackets & fleeces', singular: 'jacket', title: 'Custom jackets, fleeces and softshells',
    intro: 'Fleeces, softshells and warm jackets with your logo for outdoor teams: construction, delivery, events, clubs.',
    faq: [['Does the logo hold on a softshell or fleece?', 'Yes, DTF printing adheres to fleece and softshell. Wash inside out at 30 °C, no tumble dryer, to make it last.']],
    details: ['Outdoor teams need warm, branded layers: a fleece for mild days, a softshell against wind and drizzle, a hooded jacket for the cold.', 'Your logo goes on the chest and the back, where it is seen from afar.'] },
  'haute-visibilite-personnalisee': { name: 'Hi-vis', singular: 'hi-vis garment', title: 'Custom hi-vis workwear EN ISO 20471',
    intro: 'EN ISO 20471 compliant hi-vis vests, jackets and parkas with your logo for construction, logistics and road works.',
    faq: [['Does the print void the EN ISO 20471 standard?', 'No, as long as the logo does not cover the reflective tapes or the minimum fluorescent area. We place the print accordingly.']],
    details: [
      'Hi-vis garments protect people exposed to traffic or machinery: construction, road works, logistics, warehouses, security. They must comply with EN ISO 20471.',
      'The standard defines three classes based on fluorescent material and reflective tape area. A class 2 vest covers most uses; class 3 is required for the most exposed work.',
      'Your logo can be added without losing compliance, as long as it does not cover the tapes and keeps the minimum fluorescent area: we place the print accordingly.'] },
};

export const SECTORS_EN: Record<string, Pick<Sector, 'name' | 'sub' | 'h1' | 'intro'>> = {
  restauration: { name: 'Restaurants', sub: 'Polos, aprons, caps', h1: 'Custom restaurant uniforms', intro: 'Polo shirts, aprons and caps with your logo for the dining room, the counter and the kitchen.' },
  hotellerie: { name: 'Hotels', sub: 'Shirts, polos, aprons', h1: 'Hotel uniforms with your logo', intro: 'Shirts and polo shirts with your logo for reception, service and housekeeping.' },
  'btp-logistique': { name: 'Construction & logistics', sub: 'Hi-vis, t-shirts', h1: 'Custom workwear for building sites', intro: 'Certified hi-vis, t-shirts and caps with your logo for your field teams.' },
  'evenementiel-associations': { name: 'Events & associations', sub: 'T-shirts, caps', h1: 'T-shirts and caps for your events', intro: 'Custom t-shirts, caps and polo shirts for trade shows, clubs, associations and parties.' },
};

// Noms, résumés et compositions en anglais, relus à partir des données Roly (rolyInfo.ts) : pas de traduction automatique.
export const PRODUCTS_EN: Record<string, Pick<Product, 'name' | 'type' | 'composition'>> = {
  'polo-pegaso': { name: 'Pegaso polo shirt', type: 'Premium piqué polo', composition: '60% cotton, 40% polyester, piqué knit · 190 g/m² (220 g/m² in white)' },
  'polo-montreal': { name: 'Montreal polo shirt', type: 'Contrast trim polo', composition: '100% combed cotton, piqué knit · 230 g/m²' },
  'polo-estrella': { name: 'Estrella polo shirt', type: 'Long sleeves', composition: '100% cotton, piqué knit · 220 g/m²' },
  't-shirt-dogo': { name: 'Dogo t-shirt', type: 'Premium cotton crew neck', composition: '100% cotton, single jersey · 165 g/m²' },
  't-shirt-atomic-150': { name: 'Atomic 150 t-shirt', type: 'Best value', composition: '100% cotton, single jersey · 150 g/m² (heather grey: 85% cotton, 15% viscose)' },
  't-shirt-fox': { name: 'Fox t-shirt', type: 'Heather t-shirt', composition: '65% polyester, 35% cotton, single jersey · 150 g/m²' },
  't-shirt-kutta': { name: 'Kutta t-shirt', type: 'Work t-shirt, 170 g', composition: '60% cotton, 40% polyester · 170 g/m²' },
  'chemise-moscu-homme': { name: 'Moscu shirt, men', type: 'Long sleeves', composition: '97% cotton poplin, 3% elastane · 140 g/m²' },
  'chemise-moscu-femme': { name: 'Moscu shirt, women', type: 'Fitted cut', composition: '97% cotton poplin, 3% spandex · 140 g/m²' },
  'tablier-benoit': { name: 'Benoit apron', type: 'Adjustable bib', composition: '80% polyester, 20% cotton twill · 220 g/m²' },
  'tablier-mini': { name: 'Mini apron', type: 'Waist apron', composition: '80% polyester, 20% cotton twill · 220 g/m²' },
  'tablier-batali': { name: 'Batali apron', type: 'Denim, front pocket', composition: '100% cotton denim · 250 g/m²' },
  'casquette-mercury': { name: 'Mercury cap', type: 'Technical 6-panel', composition: '90% polyester, 10% elastane' },
  'casquette-wizer': { name: 'Wizer visor', type: 'Sports visor, terry sweatband', composition: '100% polyester' },
  'casquette-barny': { name: 'Barny cap', type: 'Mesh trucker', composition: 'Polyester, mesh back' },
  'bonnet-rosmal': { name: 'Rosmal beanie', type: 'Cuffed beanie, double layer', composition: 'Recycled polyester (RPET), 230 g/m², double layer' },
  'gilet-hv-beta': { name: 'Beta hi-vis vest', type: 'Multi-pocket, EN ISO 20471 class 2', composition: 'Main fabric: 65% polyester, 35% cotton twill, 200 g/m². Hi-vis fabric: 50% polyester, 50% cotton twill, 250 g/m²' },
  'gilet-hv-polux': { name: 'Polux hi-vis vest', type: 'Hi-vis vest with badge holder', composition: '100% polyester · 135 g/m²' },
  't-shirt-hv-delta': { name: 'Delta hi-vis t-shirt', type: 'Breathable hi-vis t-shirt', composition: '100% bird\'s eye polyester · 130 g/m²' },
  'polo-hv-polaris': { name: 'Polaris hi-vis polo', type: 'Hi-vis polo with reflective tape', composition: '100% polyester, piqué knit · 170 g/m²' },
  'veste-hv-persei': { name: 'Persei hi-vis jacket', type: 'Reversible, lined, class 3', composition: 'Outer: 100% polyester taffeta. Padding: 100% polyester. Fluorescent fabric: 100% polyester single jersey · 450 g/m²' },
  'parka-hv-epsilon': { name: 'Epsilon hi-vis parka', type: 'Waterproof, hood, EN ISO 20471 class 2', composition: 'Waterproof polyester, polyester lining and wadding · 400 g/m²' },
  'sweat-clasica': { name: 'Clasica sweatshirt', type: 'Crew neck sweatshirt', composition: '50% cotton, 50% polyester · 280 g/m² (heather grey: 55% cotton, 40% polyester, 5% viscose; ash heather: 57% cotton, 42% polyester, 1% viscose)' },
  'sweat-capuche-urban': { name: 'Urban hoodie', type: 'Hood, kangaroo pocket', composition: '50% cotton, 50% polyester · 280 g/m² (heather grey: 55% cotton, 40% polyester, 5% viscose)' },
  'sweat-zippe-montblanc': { name: 'Montblanc zip hoodie', type: 'Full zip, hood', composition: '50% cotton, 50% polyester fleece, cuffs with 3% elastane · 280 g/m² (heather grey: 55% cotton, 40% polyester, 5% viscose)' },
  'polaire-himalaya': { name: 'Himalaya fleece', type: 'Zip fleece', composition: '100% polyester microfleece · 155 g/m²' },
  'softshell-nebraska': { name: 'Nebraska softshell', type: 'Water-repellent windbreaker', composition: '2 layers: 100% polyester outer, extra-warm 100% polyester microfleece inner · 300 g/m²' },
  'veste-oslo': { name: 'Oslo bodywarmer', type: 'Padded sleeveless vest', composition: 'Outer: 100% polyester 300T. Lining: 100% polyester. Wadding: 100% polyester, down-like feel · 290 g/m²' },
  'softshell-antartida': { name: 'Antartida softshell', type: '2-layer softshell, contrast zip', composition: '2 layers: 100% polyester outer, 100% polyester microfleece inner · 300 g/m²' },
  'softshell-antartida-femme': { name: 'Antartida softshell, women', type: '2-layer softshell, women\'s cut', composition: '2 layers: 100% polyester outer, 100% polyester microfleece inner · 300 g/m²' },
  'softshell-nebraska-femme': { name: 'Nebraska softshell, women', type: 'Water-repellent windbreaker, women\'s cut', composition: '2 layers: 100% polyester outer, 100% polyester microfleece inner · 300 g/m²' },
  'softshell-rudolph': { name: 'Rudolph softshell', type: '3-layer softshell, the warmest', composition: '3 layers: 100% polyester outer, 100% polyester microfleece inner · 300 g/m²' },
  'polaire-luciane': { name: 'Luciane fleece', type: 'Full-zip microfleece, 300 g', composition: '100% polyester microfleece · 300 g/m²' },
  'gilet-nevada': { name: 'Nevada bodywarmer', type: 'Sleeveless softshell vest', composition: '2 layers: 100% polyester outer, extra-warm 100% polyester microfleece inner · 300 g/m²' },
  'gilet-quebec': { name: 'Quebec bodywarmer', type: 'Sleeveless softshell vest', composition: '2 layers: 100% polyester outer, extra-warm 100% polyester microfleece inner · 300 g/m²' },
  'gilet-oslo-femme': { name: 'Oslo bodywarmer, women', type: 'Padded sleeveless vest, women\'s cut', composition: 'Outer: 100% polyester 300T. Lining: 100% polyester. Wadding: 100% polyester, down-like feel · 290 g/m²' },
  'doudoune-finland': { name: 'Finland padded jacket', type: 'Waterproof padded jacket', composition: 'Outer: 100% polyester 300T. Padding: 100% polyester. Wadding: 100% polyester, down-like feel · 290 g/m²' },
  'doudoune-finland-femme': { name: 'Finland padded jacket, women', type: 'Padded jacket, women\'s cut', composition: 'Outer: 100% polyester 300T. Padding: 100% polyester. Wadding: 100% polyester, down-like feel · 290 g/m²' },
  'doudoune-norway': { name: 'Norway padded jacket', type: 'Hooded padded jacket', composition: 'Outer: 100% polyester 300T. Lining: 100% polyester. Wadding: 100% polyester, down-like feel · 290 g/m²' },
  'doudoune-norway-femme': { name: 'Norway padded jacket, women', type: 'Hooded padded jacket, women\'s cut', composition: 'Outer: 100% polyester 300T. Lining: 100% polyester. Wadding: 100% polyester, down-like feel · 290 g/m²' },
  'veste-makalu': { name: 'Makalu jacket', type: 'Light jacket, detachable hood', composition: 'Outer: 100% polyester 240T. Padding: 100% polyester. Inner: 100% polyester microfleece · 330 g/m²' },
};

export const HOME_EN_ABOUT = [
  'alwaan prints your workwear and promotional clothing with your logo: polo shirts, t-shirts, shirts, aprons, caps and EN ISO 20471 hi-vis garments. We equip restaurants, hotels, shops, tradespeople, construction and logistics companies, clubs and associations in France and Belgium.',
  'Printing is done in high-definition DTF: vivid colours, gradients and fine details, on light or dark fabric. Order from 1 piece, with no set-up fee. Printing gets cheaper automatically: 15% off from 5 pieces, 20% from 10 and 40% from 30, adding up all pieces carrying the same logo.',
  `The mock-up is shown live with your logo, background removed automatically if needed. The approved mock-up is your print proof: the print reproduces it faithfully. Production in 7 working days, free delivery from €${FREE_SHIPPING_HT} excl. VAT.`,
];
