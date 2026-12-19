// Contenu SEO en plus de catalog.ts pour certaines pages catégories (version française) :
// balise title, H1, chapeau, sections visibles, exemples de prix et questions fréquentes.
// Les mots-clés visés viennent de l'analyse Semrush (docs/seo-calendrier.md).
// Aucun prix saisi à la main : tout est calculé depuis le catalogue, comme au panier. Les montants sont des jetons
// (priceToken.ts) : HT ou TTC à l'écran selon le mode choisi, HT dans les balises meta et le JSON-LD.
import { CAP_LADDER, COLOR_NAMES, FREE_SHIPPING_HT, PREMIUM_MARK, PREMIUM_PRICE, RELAY_HT, SHIPPING_HT, TIERS, defaultZone, getProduct, zonesFor } from './catalog';
import { EXPRESS_DAYS, PRODUCTION_DAYS } from './delivery';
import { unitAt } from './pricing';
import { htTok } from './priceToken';

/** Une ligne du tableau d'exemples de prix : un vêtement, ses emplacements imprimés. */
export type PriceRow = { slug: string; zones: string[]; label: string };
export type SeoSection = { h2: string; p: string[]; prices?: PriceRow[]; qtys?: number[]; links?: [string, string][] };
export type CategorySeo = { title: string; h1: string; description: string; lead: string; sections: SeoSection[]; faq: [string, string][] };

/** Prix unitaire pour q pièces au même logo, en jeton : affiché en HT ou en TTC selon le mode (PriceText). */
export const unitHt = (slug: string, zones: string[], q: number) => htTok(unitAt({ slug, zones }, q));
const name = (slug: string) => getProduct(slug)!.name;
const sizes = (slug: string) => getProduct(slug)!.sizes.split('–');
const colors = (slug: string) => getProduct(slug)!.colors.map((c) => COLOR_NAMES[c].toLowerCase()).join(' et ');
/** « -15 % dès 5 pièces, -20 % dès 10 pièces, -40 % dès 30 pièces » */
export const tiersFr = TIERS.filter(([, d]) => d > 0).map(([m, d]) => `-${Math.round(d * 100)} % dès ${m} pièces`).join(', ');

const BETA = 'gilet-hv-beta', PERSEI = 'veste-hv-persei', EPSILON = 'parka-hv-epsilon';
const PEGASO = 'polo-pegaso', MONTREAL = 'polo-montreal', ESTRELLA = 'polo-estrella';
const HIMALAYA = 'polaire-himalaya', LUCIANE = 'polaire-luciane', NEBRASKA = 'softshell-nebraska', ANTARTIDA = 'softshell-antartida', RUDOLPH = 'softshell-rudolph';
const FINLAND = 'doudoune-finland', NORWAY = 'doudoune-norway', MAKALU = 'veste-makalu', OSLO = 'veste-oslo', OSLO_F = 'gilet-oslo-femme', NEVADA = 'gilet-nevada', QUEBEC = 'gilet-quebec';
const CLASICA = 'sweat-clasica', URBAN = 'sweat-capuche-urban', MONTBLANC = 'sweat-zippe-montblanc';
const MOSCU = 'chemise-moscu-homme', MOSCU_F = 'chemise-moscu-femme';
const MERCURY = 'casquette-mercury', BARNY = 'casquette-barny', WIZER = 'casquette-wizer', ROSMAL = 'bonnet-rosmal';
/** Emplacement unique des casquettes et du bonnet (face, revers) et sa taille. */
const capZ = (slug: string) => [defaultZone(getProduct(slug)!)];
const capSize = (slug: string) => zonesFor(getProduct(slug)!)[0].size;
const capSteps = CAP_LADDER.slice(1).map(([m]) => m);

export const CATEGORY_SEO: Record<string, CategorySeo> = {
  // Cible : gilet de sécurité personnalisé (720), gilet jaune personnalisé (590), personnaliser gilet jaune (390),
  // gilet fluo personnalisé (320), gilet haute visibilité personnalisé (260), gilet personnalisé association (140).
  'haute-visibilite-personnalisee': {
    title: 'Gilet de sécurité et gilet jaune personnalisés',
    h1: 'Gilets de sécurité et vêtements haute visibilité personnalisés',
    description: 'Gilet jaune ou orange fluo, veste et parka haute visibilité EN ISO 20471 à votre logo, dès 1 pièce. Maquette et prix en direct, imprimé dans le Nord.',
    lead: `Gilets de sécurité jaune fluo ou orange fluo, vestes et parkas haute visibilité conformes EN ISO 20471, imprimés à votre logo dès 1 pièce. Le ${name(BETA)} avec un logo au cœur coûte ${unitHt(BETA, ['heart'], 1)} à l'unité. Pour le BTP, la logistique, la voirie, les associations et les événements.`,
    sections: [
      { h2: 'Gilet jaune ou orange fluo ?', p: [
        `Le ${name(BETA)} existe en ${colors(BETA)}, en classe 2 EN ISO 20471, du ${sizes(BETA)[0]} au ${sizes(BETA)[1]}. Le jaune fluo est le plus courant : c'est le « gilet jaune » que tout le monde reconnaît. L'orange fluo permet de se distinguer d'un décor déjà jaune ou d'une autre équipe présente sur le même site.`,
        'Si votre client, votre chantier ou votre règlement intérieur impose une couleur, suivez sa consigne. Une seule couleur pour toute l\'équipe simplifie aussi la commande et le réassort.',
      ] },
      { h2: 'Où placer le logo sur un gilet de sécurité ?', p: [
        'Le logo se place au cœur ou à l\'anti-cœur pour un marquage discret, et en grand au dos pour être lu de loin. La nuque peut recevoir un petit texte.',
        'Nous plaçons le marquage sans recouvrir les bandes rétroréfléchissantes et sans réduire la surface fluorescente sous le minimum de la classe : le gilet reste conforme à la norme.',
        'Pas de logo ? Un simple texte suffit : le nom de l\'entreprise ou de l\'association, « Bénévole », « Organisation » ou « Staff ».',
      ], links: [['Norme EN ISO 20471 : le guide', '/guides/norme-en-iso-20471-haute-visibilite'], ['Préparer son logo pour l\'impression', '/guides/preparer-logo-impression']] },
      { h2: 'Combien coûte un gilet de sécurité personnalisé ?', p: [
        `Prix par pièce, logo compris, sans frais de préparation. Le marquage baisse avec la quantité (hors grand devant) : ${tiersFr}, en cumulant toutes les pièces au même logo.`,
        `Production en ${PRODUCTION_DAYS} jours ouvrés après la commande, ${EXPRESS_DAYS} en express quand tout le panier est en stock à l'atelier. Livraison offerte dès ${htTok(FREE_SHIPPING_HT)} d'articles, sinon ${htTok(SHIPPING_HT)} à domicile ou ${htTok(RELAY_HT)} en point relais, en France et en Belgique.`,
      ], prices: [
        { slug: BETA, zones: ['heart'], label: `${name(BETA)}, logo au cœur` },
        { slug: BETA, zones: ['heart', 'back'], label: `${name(BETA)}, cœur et dos` },
        { slug: PERSEI, zones: ['heart'], label: `${name(PERSEI)}, logo au cœur` },
        { slug: EPSILON, zones: ['heart'], label: `${name(EPSILON)}, logo au cœur` },
      ] },
      { h2: 'Gilet personnalisé pour une association ou un événement', p: [
        'Course, randonnée, brocante, fête de village, sortie scolaire : un gilet jaune au nom de l\'association rend les bénévoles et l\'équipe d\'organisation faciles à repérer.',
        'Vous commandez dès 1 pièce. Pour équiper tous les bénévoles, le lien d\'équipe permet à chacun d\'indiquer son nom et sa taille : votre panier se remplit seul.',
      ], links: [['Clubs et associations', '/clubs-associations'], ['Lien d\'équipe', '/lien-equipe'], ['Tenues pour vos événements', '/metiers/evenementiel-associations']] },
      { h2: 'Gilet, veste ou parka : quelle classe choisir ?', p: [
        `Le ${name(BETA)} et la ${name(EPSILON)} sont en classe 2, la ${name(PERSEI)} en classe 3. La classe 2 couvre la plupart des usages courants ; la classe 3 s'impose pour les interventions les plus exposées, sur voie rapide ou de nuit.`,
        `C'est l'évaluation des risques de votre activité qui fixe la classe nécessaire. Pour l'hiver, la ${name(PERSEI)} est doublée et la ${name(EPSILON)} imperméable, avec capuche.`,
      ], links: [['Vêtements de chantier personnalisés', '/metiers/btp-logistique'], ['Tous nos vêtements de travail', '/vetements-de-travail-personnalises']] },
    ],
    faq: [
      ['Combien coûte un gilet jaune personnalisé ?', `Le ${name(BETA)} avec votre logo au cœur coûte ${unitHt(BETA, ['heart'], 1)} à l'unité, ${unitHt(BETA, ['heart'], 10)} dès 10 pièces et ${unitHt(BETA, ['heart'], 30)} dès 30 pièces, sans frais de préparation. Avec un grand logo au dos en plus : ${unitHt(BETA, ['heart', 'back'], 1)} à l'unité, ${unitHt(BETA, ['heart', 'back'], 30)} dès 30 pièces.`],
      ['Gilet jaune ou orange fluo : lequel choisir ?', 'Le jaune fluo est le plus courant. L\'orange fluo aide à se distinguer d\'un décor jaune ou d\'une autre équipe. Si votre client ou votre site impose une couleur, suivez sa consigne.'],
      ['Peut-on imprimer « Bénévole » ou le nom de l\'association sans logo ?', 'Oui. Sans logo, vous pouvez imprimer un texte d\'une ou deux lignes : le nom de l\'association, « Bénévole », « Organisation » ou « Staff ».'],
    ],
  },

  // Décembre 2026 (rang 3) : polo entreprise 390, polo personnalisé entreprise 390, polos personnalisés entreprise 260,
  // polo avec logo entreprise 210, polo(s) publicitaire(s) 210, polo de travail personnalisé 70.
  // Compositions et grammages : données du fabricant (rolyInfo.ts), lues via le catalogue.
  'polos-personnalises': {
    title: 'Polos d\'entreprise personnalisés à votre logo',
    h1: 'Polos personnalisés pour entreprise',
    description: `Polo d'entreprise à votre logo dès 1 pièce : ${name(PEGASO)} logo au cœur ${unitHt(PEGASO, ['heart'], 1)}, ${unitHt(PEGASO, ['heart'], 30)} dès 30. Polo de travail ou polo publicitaire, imprimé près de Lille.`,
    lead: `Polos d'entreprise imprimés à votre logo, dès 1 pièce et sans frais de mise en route, pour la restauration, l'accueil, le commerce, les artisans, les salons et les équipes terrain. Le ${name(PEGASO)} avec un logo au cœur coûte ${unitHt(PEGASO, ['heart'], 1)} à l'unité et ${unitHt(PEGASO, ['heart'], 30)} dès 30 pièces au même logo.`,
    sections: [
      { h2: 'Polo de travail ou polo publicitaire ?', p: [
        `Le polo de travail est porté tous les jours et lavé souvent. Le ${name(PEGASO)} est fait pour cela : piqué 60 % coton et 40 % polyester, 190 g/m² en couleur et 220 g/m² en blanc, avec un traitement anti-boulochage, du ${sizes(PEGASO)[0]} au ${sizes(PEGASO)[1]}.`,
        'Le polo publicitaire habille une équipe le temps d\'un salon, d\'un lancement ou d\'un événement : votre logo doit se voir. Ajoutez un grand logo au dos pour être lu de loin. Pour un usage ponctuel à petit budget, un t-shirt suffit souvent.',
        `Pour une image plus habillée, le ${name(MONTREAL)} (${getProduct(MONTREAL)!.composition}) a un col et des manches contrastés. Le ${name(ESTRELLA)}, à manches longues, convient à l'hiver et à l'accueil.`,
      ], links: [['Textile publicitaire à votre logo', '/textile-publicitaire'], ['Polo personnalisé pas cher : payer le juste prix', '/guides/polo-personnalise-pas-cher'], ['Quel grammage pour un polo de travail ?', '/guides/grammage-polo-travail']] },
      { h2: 'Combien coûte un polo avec le logo de votre entreprise ?', p: [
        `Prix par pièce, logo compris, sans frais de préparation. Le marquage baisse avec la quantité (hors grand devant) : ${tiersFr}, en cumulant toutes les pièces au même logo, polos, t-shirts, tabliers et casquettes compris.`,
        `Livraison offerte dès ${htTok(FREE_SHIPPING_HT)} d'articles, sinon ${htTok(SHIPPING_HT)} à domicile ou ${htTok(RELAY_HT)} en point relais, en France et en Belgique.`,
      ], prices: [
        { slug: PEGASO, zones: ['heart'], label: `${name(PEGASO)}, logo au cœur` },
        { slug: PEGASO, zones: ['heart', 'back'], label: `${name(PEGASO)}, cœur et dos` },
        { slug: MONTREAL, zones: ['heart'], label: `${name(MONTREAL)}, logo au cœur` },
        { slug: ESTRELLA, zones: ['heart'], label: `${name(ESTRELLA)}, logo au cœur` },
      ] },
      { h2: 'Polos pour la restauration, l\'hôtellerie et le commerce', p: [
        'En salle, au comptoir ou à la réception, le polo donne une image soignée et reste plus pratique qu\'une chemise. Un logo au cœur suffit souvent ; complétez avec un tablier ou une casquette au même logo pour profiter du même palier de prix.',
        'Pour toute une équipe, le lien d\'équipe remplace le tableau des tailles : chacun indique son nom et sa taille, et votre panier se remplit seul.',
      ], links: [['Tenues de restaurant', '/metiers/restauration'], ['Tenues d\'hôtellerie', '/metiers/hotellerie'], ['Lien d\'équipe', '/lien-equipe'], ['Tous nos vêtements de travail', '/vetements-de-travail-personnalises']] },
    ],
    faq: [
      ['Combien coûte un polo avec le logo de mon entreprise ?', `Le ${name(PEGASO)} avec votre logo au cœur coûte ${unitHt(PEGASO, ['heart'], 1)} à l'unité, ${unitHt(PEGASO, ['heart'], 10)} dès 10 pièces et ${unitHt(PEGASO, ['heart'], 30)} dès 30 pièces, sans frais de préparation. Avec un grand logo au dos en plus : ${unitHt(PEGASO, ['heart', 'back'], 1)} à l'unité, ${unitHt(PEGASO, ['heart', 'back'], 30)} dès 30 pièces.`],
      ['Polo brodé ou imprimé : que proposez-vous ?', 'Uniquement l\'impression. Nous ne faisons pas de broderie : votre logo est imprimé en DTF, avec toutes ses couleurs et ses détails, dès 1 pièce et sans frais de programme.'],
    ],
  },

  // Décembre 2026 (rang 7) : polaire personnalisée 720, softshell personnalisée 140, veste softshell personnalisée 70,
  // gilet sans manche personnalisé 210 et doudoune personnalisable entreprise 210 (désormais au catalogue).
  'vestes-personnalisees': {
    title: 'Polaire personnalisée, softshell et veste à logo',
    h1: 'Polaires, softshells et vestes personnalisées',
    description: `Polaire, softshell, doudoune ou gilet sans manches à votre logo, dès 1 pièce : ${name(HIMALAYA)} logo au cœur ${unitHt(HIMALAYA, ['heart'], 1)}. Imprimé en DTF près de Lille.`,
    lead: `Polaires, softshells, doudounes et gilets sans manches à votre logo, dès 1 pièce, en coupe homme et femme pour plusieurs modèles. La ${name(HIMALAYA)} avec un logo au cœur coûte ${unitHt(HIMALAYA, ['heart'], 1)} à l'unité, la ${name(NEBRASKA)} ${unitHt(NEBRASKA, ['heart'], 1)}. Pour les équipes en extérieur : chantier, livraison, événements, clubs.`,
    sections: [
      { h2: 'Polaire, softshell ou veste : que choisir ?', p: [
        `La polaire, pour les journées fraîches : la ${name(HIMALAYA)} est une micropolaire légère à col montant et demi-zip (${getProduct(HIMALAYA)!.composition.match(/\d+ g\/m²/)?.[0] ?? ''}) ; la ${name(LUCIANE)}, une veste micropolaire zippée, est plus épaisse (${getProduct(LUCIANE)!.composition.match(/\d+ g\/m²/)?.[0] ?? ''}).`,
        `La softshell, contre le vent et la bruine : déperlante, coupe-vent et doublée de micropolaire. ${name(NEBRASKA)} et ${name(ANTARTIDA)} (2 couches, avec une version femme chacune), ${name(RUDOLPH)} (3 couches, la plus chaude).`,
        `La doudoune, pour le froid : vestes matelassées imperméables ${name(FINLAND)} et ${name(NORWAY)} (à capuche), avec une version femme chacune. La ${name(MAKALU)} est une veste légère à capuche amovible.`,
        `Le gilet sans manches, pour garder les bras libres : ${name(OSLO)} (matelassé, imperméable, avec une version femme), ${name(NEVADA)} et ${name(QUEBEC)} (softshell doublée de micropolaire).`,
      ], links: [['Vêtements de chantier personnalisés', '/metiers/btp-logistique'], ['Vêtements haute visibilité', '/vetements/haute-visibilite-personnalisee'], ['Sweats personnalisés', '/vetements/sweats-personnalises'], ['Bonnet personnalisé', '/bonnet-personnalise']] },
      { h2: 'Combien coûte une polaire ou une softshell personnalisée ?', p: [
        `Prix par pièce, logo compris, sans frais de préparation. Le marquage baisse avec la quantité : ${tiersFr}, en cumulant toutes les pièces au même logo. Sur les vêtements vendus plus de ${htTok(PREMIUM_PRICE)}, le logo au cœur et le dos sont à ${htTok(PREMIUM_MARK)} avant remise.`,
        `Livraison offerte dès ${htTok(FREE_SHIPPING_HT)} d'articles, sinon ${htTok(SHIPPING_HT)} à domicile ou ${htTok(RELAY_HT)} en point relais, en France et en Belgique.`,
      ], prices: [
        { slug: HIMALAYA, zones: ['heart'], label: `${name(HIMALAYA)}, logo au cœur` },
        { slug: LUCIANE, zones: ['heart'], label: `${name(LUCIANE)}, logo au cœur` },
        { slug: NEBRASKA, zones: ['heart'], label: `${name(NEBRASKA)}, logo au cœur` },
        { slug: NEBRASKA, zones: ['heart', 'back'], label: `${name(NEBRASKA)}, cœur et dos` },
        { slug: NEVADA, zones: ['heart'], label: `${name(NEVADA)}, logo au cœur` },
        { slug: FINLAND, zones: ['heart'], label: `${name(FINLAND)}, logo au cœur` },
      ] },
      { h2: 'Où placer le logo sur une veste ?', p: [
        'Au cœur pour un marquage discret, et en grand au dos pour être vu de loin. Le zip empêche le grand devant ; le col et la capuche empêchent la nuque. Sur un gilet sans manches, il n\'y a pas d\'épaule à marquer.',
      ] },
    ],
    faq: [
      ['Combien coûte une polaire personnalisée ?', `La ${name(HIMALAYA)} avec votre logo au cœur coûte ${unitHt(HIMALAYA, ['heart'], 1)} à l'unité, ${unitHt(HIMALAYA, ['heart'], 10)} dès 10 pièces et ${unitHt(HIMALAYA, ['heart'], 30)} dès 30 pièces. La ${name(LUCIANE)}, plus épaisse : ${unitHt(LUCIANE, ['heart'], 1)} à l'unité.`],
      ['Peut-on personnaliser un gilet sans manches ?', `Oui : ${name(OSLO)}, ${name(OSLO_F)}, ${name(NEVADA)} et ${name(QUEBEC)}, avec un logo au cœur et au dos. Le ${name(NEVADA)} avec un logo au cœur coûte ${unitHt(NEVADA, ['heart'], 1)} à l'unité.`],
    ],
  },

  // Décembre 2026 (rang 9) : sweat personnalisé entreprise 480, sweat logo entreprise 30.
  'sweats-personnalises': {
    title: 'Sweat personnalisé entreprise à votre logo',
    h1: 'Sweats personnalisés pour entreprise',
    description: `Sweat col rond, à capuche ou zippé à votre logo d'entreprise, dès 1 pièce : ${name(CLASICA)} logo au cœur ${unitHt(CLASICA, ['heart'], 1)}, ${unitHt(CLASICA, ['heart'], 30)} dès 30. Imprimé près de Lille.`,
    lead: `Sweats d'entreprise à votre logo, dès 1 pièce : col rond, à capuche ou zippé, en molleton coton et polyester de 280 g/m². Le ${name(CLASICA)} avec un logo au cœur coûte ${unitHt(CLASICA, ['heart'], 1)} à l'unité et ${unitHt(CLASICA, ['heart'], 30)} dès 30 pièces au même logo. Pour vos équipes l'hiver, au club ou en cadeau de fin d'année.`,
    sections: [
      { h2: 'Combien coûte un sweat personnalisé ?', p: [
        `Prix par pièce, logo compris, sans frais de préparation. Le marquage baisse avec la quantité (hors grand devant) : ${tiersFr}, en cumulant toutes les pièces au même logo.`,
      ], prices: [
        { slug: CLASICA, zones: ['heart'], label: `${name(CLASICA)}, logo au cœur` },
        { slug: CLASICA, zones: ['heart', 'back'], label: `${name(CLASICA)}, cœur et dos` },
        { slug: URBAN, zones: ['heart'], label: `${name(URBAN)}, logo au cœur` },
        { slug: MONTBLANC, zones: ['heart'], label: `${name(MONTBLANC)}, logo au cœur` },
      ], links: [['Polaires et softshells personnalisées', '/vetements/vestes-personnalisees'], ['Bonnet personnalisé', '/bonnet-personnalise'], ['Tous nos vêtements de travail', '/vetements-de-travail-personnalises']] },
    ],
    faq: [
      ['Combien coûte un sweat personnalisé avec le logo de l\'entreprise ?', `Le ${name(CLASICA)} avec votre logo au cœur coûte ${unitHt(CLASICA, ['heart'], 1)} à l'unité, ${unitHt(CLASICA, ['heart'], 10)} dès 10 pièces et ${unitHt(CLASICA, ['heart'], 30)} dès 30 pièces. Le ${name(URBAN)} : ${unitHt(URBAN, ['heart'], 1)} à l'unité.`],
      ['Sweat col rond, à capuche ou zippé : lequel choisir pour une équipe ?', 'Le col rond donne une tenue nette, la capuche apporte du confort en extérieur, le zippé s\'ouvre et se ferme selon la température. Sur le sweat zippé, le grand devant n\'est pas possible à cause du zip : le logo se place au cœur, à l\'anti-cœur, aux épaules ou au dos.'],
    ],
  },

  // Décembre 2026 (rang 13) : chemise personnalisée entreprise 210.
  'chemises-personnalisees': {
    title: 'Chemises d\'entreprise personnalisées à votre logo',
    h1: 'Chemises personnalisées pour entreprise',
    description: `Chemise d'entreprise à votre logo, coupes homme et femme, dès 1 pièce : logo au cœur ${unitHt(MOSCU, ['heart'], 1)}. Popeline de coton extensible, imprimée près de Lille.`,
    lead: `Chemises d'entreprise à votre logo pour l'accueil, l'hôtellerie, la réception et le conseil, dès 1 pièce. Les chemises Moscu homme et femme, en popeline 97 % coton et 3 % élasthanne, existent en ${colors(MOSCU)}, du ${sizes(MOSCU)[0]} au ${sizes(MOSCU)[1]}. Avec un logo au cœur : ${unitHt(MOSCU, ['heart'], 1)} à l'unité, ${unitHt(MOSCU, ['heart'], 30)} dès 30 pièces au même logo.`,
    sections: [
      { h2: 'Combien coûte une chemise personnalisée ?', p: [
        `Prix par pièce, logo compris, sans frais de préparation. Le marquage baisse avec la quantité : ${tiersFr}, en cumulant toutes les pièces au même logo, chemises et polos compris.`,
      ], prices: [
        { slug: MOSCU, zones: ['heart'], label: `${name(MOSCU)}, logo au cœur` },
        { slug: MOSCU_F, zones: ['heart'], label: `${name(MOSCU_F)}, logo au cœur` },
        { slug: MOSCU, zones: ['heart', 'back'], label: `${name(MOSCU)}, cœur et dos` },
      ], links: [['Tenues d\'hôtellerie', '/metiers/hotellerie'], ['Polos personnalisés pour entreprise', '/vetements/polos-personnalises'], ['Tous nos vêtements de travail', '/vetements-de-travail-personnalises']] },
    ],
    faq: [],
  },

  // Casquettes et bonnet : prix tout compris (article + logo) par palier, jusqu'à 100 pièces. La Wizer est une visière.
  'casquettes-personnalisees': {
    title: 'Casquette personnalisée, visière et bonnet à votre logo',
    h1: 'Casquettes, visière et bonnet personnalisés',
    description: `Casquette 6 pans, trucker, visière de sport et bonnet à votre logo, dès 1 pièce : ${name(MERCURY)} ${unitHt(MERCURY, capZ(MERCURY), 1)} logo compris, ${unitHt(MERCURY, capZ(MERCURY), 100)} dès 100 pièces.`,
    lead: `Casquettes, visière et bonnet imprimés à votre logo dès 1 pièce, à prix tout compris (article et logo) qui baisse par palier jusqu'à 100 pièces. La ${name(MERCURY)} coûte ${unitHt(MERCURY, capZ(MERCURY), 1)} à l'unité, ${unitHt(MERCURY, capZ(MERCURY), 30)} dès 30 pièces et ${unitHt(MERCURY, capZ(MERCURY), 100)} dès 100 pièces au même logo.`,
    sections: [
      { h2: 'Casquette, visière ou bonnet : que choisir ?', p: [
        `La ${name(MERCURY)} est une casquette 6 pans technique (${getProduct(MERCURY)!.composition}), légère et respirante : cuisine, chantier, sport et événements. La ${name(BARNY)} est une casquette trucker à filet arrière, plus décontractée, pour les salons et les équipes en extérieur.`,
        `La ${name(WIZER)} n'est pas une casquette mais une visière de sport : elle protège les yeux du soleil sans couvrir la tête. Elle convient aux courses, aux tournois et aux animations en plein air.`,
        `Le ${name(ROSMAL)} est un bonnet à revers double couche (${getProduct(ROSMAL)!.composition}) : le logo s'imprime sur le revers. Toutes ces pièces sont en taille unique réglable ou extensible.`,
      ], links: [['Bonnet personnalisé', '/bonnet-personnalise'], ['Tenues de restaurant', '/metiers/restauration'], ['Tenues pour vos événements', '/metiers/evenementiel-associations']] },
      { h2: 'Combien coûte une casquette personnalisée ?', p: [
        `Prix tout compris : l'article et l'impression de votre logo de face (${capSize(MERCURY)}, ${capSize(ROSMAL)} sur le revers du bonnet), sans frais de préparation. Le prix baisse à chaque palier (${capSteps.join(', ').replace(/, (?=[^,]*$)/, ' et ')} pièces), en cumulant toutes les pièces au même logo, casquettes, bonnets et vêtements compris.`,
        `Livraison offerte dès ${htTok(FREE_SHIPPING_HT)} d'articles, sinon ${htTok(SHIPPING_HT)} à domicile ou ${htTok(RELAY_HT)} en point relais, en France et en Belgique.`,
      ], qtys: [1, 10, 30, 100], prices: [
        { slug: MERCURY, zones: capZ(MERCURY), label: `${name(MERCURY)}, logo de face` },
        { slug: BARNY, zones: capZ(BARNY), label: `${name(BARNY)}, logo de face` },
        { slug: WIZER, zones: capZ(WIZER), label: `${name(WIZER)}, logo de face` },
        { slug: ROSMAL, zones: capZ(ROSMAL), label: `${name(ROSMAL)}, logo sur le revers` },
      ] },
    ],
    faq: [
      ['Combien coûte une casquette avec mon logo ?', `La ${name(MERCURY)} avec votre logo de face coûte ${unitHt(MERCURY, capZ(MERCURY), 1)} à l'unité, ${unitHt(MERCURY, capZ(MERCURY), 10)} dès 10 pièces, ${unitHt(MERCURY, capZ(MERCURY), 30)} dès 30 pièces et ${unitHt(MERCURY, capZ(MERCURY), 100)} dès 100 pièces, sans frais de préparation.`],
      ['La Wizer est-elle une casquette ?', `Non, c'est une visière de sport : une visière et un bandeau réglable, sans calotte. Votre logo s'imprime sur l'avant (${capSize(WIZER)}).`],
    ],
  },
};
