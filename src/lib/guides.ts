// Guides du cocon sémantique : chaque guide répond à une recherche précise et renvoie vers
// sa page mère (catégorie ou métier) et vers 2-3 guides voisins.
import { COLOR_NAMES, EXPRESS_FEES, FREE_SHIPPING_HT, RELAY_HT, SAMPLE_EXTRA_DAYS, SAMPLE_MIN, SHIPPING_HT, TIERS, VAT, ZONES, getProduct } from './catalog';
import { eur, round, unitAt } from './pricing';

export type Guide = {
  slug: string;
  title: string; // H1 et balise title
  description: string;
  categories: string[]; // pages mères (slugs de catégories)
  sectors?: string[];
  related: string[]; // guides voisins
  links?: [string, string][]; // autres pages reliées (pages d'atterrissage) : [libellé, adresse]
  intro: string;
  sections: { h2: string; p: string[] }[];
  faq: [string, string][];
  published?: string; // date de publication AAAA-MM-JJ (à renseigner pour chaque nouveau guide)
};

// Prix et grammages lus dans le catalogue (jamais saisis à la main) pour les guides de décembre 2026.
const pu = (slug: string, zones: string[], q: number) => unitAt({ slug, zones }, q);
const ht = (n: number) => `${eur(n)} HT`;
/** Montant rond sans décimales (« 4 € »), sinon format monétaire complet. */
const e0 = (n: number) => (Number.isInteger(n) ? `${n} €` : eur(n));
const prod = (slug: string) => getProduct(slug)!;
const nm = (slug: string) => prod(slug).name;
/** Grammage lu dans la composition du fabricant (« 165 g/m² »). */
const gsm = (slug: string) => prod(slug).composition.match(/\d+\s?g\/m²/)?.[0].replace(/(\d)g/, '$1 g') ?? '';
const zp = (id: string) => ZONES.find((z) => z.id === id)!.price;
const ATOMIC = 't-shirt-atomic-150', DOGO = 't-shirt-dogo', KUTTA = 't-shirt-kutta', FOX = 't-shirt-fox', DELTA = 't-shirt-hv-delta';
const PEGASO = 'polo-pegaso', MONTREAL = 'polo-montreal', ESTRELLA = 'polo-estrella', BENOIT = 'tablier-benoit', HV_POLO = 'polo-hv-polaris';
const TEES = [ATOMIC, KUTTA, DOGO, FOX];
const markTiers = TIERS.filter(([, d]) => d > 0);
const tiersShort = markTiers.map(([m, d]) => `-${Math.round(d * 100)} % dès ${m} pièces`).join(', ');
const topQty = markTiers[markTiers.length - 1][0];
const expressFr = EXPRESS_FEES.map(([max, fee], i) => (max === Infinity ? `${e0(fee)} au-delà` : `${e0(fee)}${i ? '' : ' HT'} jusqu'à ${max}${i ? '' : ' pièces'}`)).join(', ');
const sizesOf = (slug: string) => prod(slug).sizes.split('–');
const nColors = (slug: string) => prod(slug).colors.length;
const colorList = (slug: string) => { const xs = prod(slug).colors.map((c) => COLOR_NAMES[c].toLowerCase()); return `${xs.slice(0, -1).join(', ')} et ${xs[xs.length - 1]}`; };
/** Exemple chiffré : 50 t-shirts avec un logo au cœur. */
const tee50 = (slug: string) => ht(round(50 * pu(slug, ['heart'], 50)));
// Exemple d'équipe : 12 personnes, 2 polos chacune (24 pièces), puis 6 tabliers au même logo (30 pièces).
const team = { polos: 24, aprons: 6 };
const teamPool = team.polos + team.aprons;
const teamPolos = round(team.polos * pu(PEGASO, ['heart'], team.polos));
const teamAll = round(team.polos * pu(PEGASO, ['heart'], teamPool) + team.aprons * pu(BENOIT, ['pocket'], teamPool));
/** « 13,60 € HT de 1 à 4 pièces, 13,00 € HT de 5 à 9, … et 12,00 € HT dès 30 » */
const ladderFr = (slug: string, zones: string[]) => {
  const xs = TIERS.map(([m], i) => {
    const next = TIERS[i + 1]?.[0];
    return `${ht(pu(slug, zones, m))} ${next ? (i ? `de ${m} à ${next - 1}` : `de ${m} à ${next - 1} pièces`) : `dès ${m}`}`;
  });
  // Pas de remplacement par expression régulière : les prix contiennent des virgules.
  return `${xs.slice(0, -1).join(', ')} et ${xs[xs.length - 1]}`;
};
// Exemple de palier : 28 pièces au palier précédent contre 30 au dernier palier.
const near = topQty - 2, nearTotal = round(near * pu(PEGASO, ['heart'], near)), topTotal = round(topQty * pu(PEGASO, ['heart'], topQty));

const tiersText = `sur le marquage (hors grand devant, à prix fixe), ${TIERS.filter(([, d]) => d > 0).map(([m, d]) => `-${Math.round(d * 100)} % dès ${m} pièces`).join(', ')} (les pièces au même logo se cumulent, tous vêtements confondus)`;

export const GUIDES: Guide[] = [
  {
    slug: 'impression-dtf-avantages',
    title: 'Impression DTF : comment ça marche et pourquoi la choisir',
    description: 'Le DTF (Direct To Film) imprime votre logo en couleurs sur tous les textiles, dès 1 pièce. Fonctionnement, durabilité, entretien et limites.',
    categories: ['polos-personnalises', 't-shirts-personnalises', 'casquettes-personnalisees'],
    related: ['dtf-ou-broderie', 'preparer-logo-impression', 'prix-vetement-personnalise-quantite'],
    links: [['Flocage de t-shirt en DTF : prix et délais', '/flocage-t-shirt']],
    intro: 'Le DTF, pour « Direct To Film », est la technique que nous utilisons pour tous nos marquages. Elle permet d\'imprimer un logo en couleurs, avec des dégradés et des détails fins, sur presque tous les textiles, et sans minimum de commande.',
    sections: [
      { h2: 'Comment fonctionne l\'impression DTF', p: [
        'Votre logo est d\'abord imprimé à l\'envers sur un film transparent, avec des encres pigmentées et une couche de blanc qui garantit des couleurs vives même sur un textile foncé. Une poudre adhésive est ensuite déposée sur l\'encre encore humide, puis cuite.',
        'Le film est enfin pressé à chaud sur le vêtement : l\'encre se fixe dans les fibres et le film est retiré. Le résultat est un marquage souple, net et durable.',
      ] },
      { h2: 'Les avantages du DTF', p: [
        'Toutes les couleurs et les dégradés sont possibles, sans surcoût par couleur, contrairement à la sérigraphie.',
        'Il fonctionne sur le coton, le polyester, les mélanges, le denim ou le nylon, sur les vêtements clairs comme foncés.',
        'Il est rentable dès 1 pièce : pas d\'écran ni de programme de broderie à préparer.',
      ] },
      { h2: 'Durabilité et entretien', p: [
        'Un marquage DTF bien posé résiste aux lavages répétés. Pour le faire durer, lavez le vêtement sur l\'envers à 40 °C maximum, évitez le sèche-linge et ne repassez jamais directement sur le marquage.',
      ] },
      { h2: 'Les limites à connaître', p: [
        'Sur de très grandes surfaces, le DTF forme une couche un peu plus sensible au toucher qu\'une broderie. Pour un logo de cœur ou un dos de taille classique, la différence est minime.',
      ] },
    ],
    faq: [
      ['Le DTF craque-t-il au lavage ?', 'Non, si l\'entretien est respecté : lavage sur l\'envers à 40 °C maximum et pas de sèche-linge.'],
      ['Peut-on imprimer une photo en DTF ?', 'Oui, le DTF reproduit les photos et les dégradés.'],
    ],
  },
  {
    slug: 'dtf-ou-broderie',
    title: 'DTF ou broderie : quelle technique pour vos vêtements de travail ?',
    description: 'Comparatif DTF et broderie : rendu, durabilité, prix, délais et quantité minimum, pour choisir le bon marquage selon votre logo et votre budget.',
    categories: ['polos-personnalises', 'casquettes-personnalisees', 'chemises-personnalisees'],
    related: ['impression-dtf-avantages', 'grammage-polo-travail', 'preparer-logo-impression'],
    links: [['Bonnet personnalisé imprimé en DTF', '/bonnet-personnalise']],
    intro: 'La broderie et l\'impression DTF sont les deux techniques les plus courantes pour marquer une tenue professionnelle. Elles ne répondent pas aux mêmes besoins.',
    sections: [
      { h2: 'Le rendu', p: [
        'La broderie donne un relief et un aspect haut de gamme, mais elle simplifie le logo : les dégradés, les petits textes et les détails fins ne passent pas. Le DTF reproduit fidèlement le logo, couleurs et détails compris.',
      ] },
      { h2: 'Le prix et les quantités', p: [
        'La broderie demande de préparer un programme de points pour chaque logo : c\'est un coût fixe qui pénalise les petites séries. Le DTF n\'a pas de coût de préparation, il est donc avantageux dès 1 pièce et pour les commandes variées.',
      ] },
      { h2: 'Notre choix', p: [
        'Nous avons choisi le DTF pour toutes nos commandes : vous voyez votre logo exact sur la maquette en ligne, sans simplification, et vous pouvez commander une seule pièce comme cinq cents.',
      ] },
    ],
    faq: [['Le DTF tient-il aussi bien qu\'une broderie ?', 'Sur un usage professionnel courant, oui, avec un entretien adapté (lavage sur l\'envers, 40 °C maximum).']],
  },
  {
    slug: 'grammage-polo-travail',
    title: 'Quel grammage choisir pour un polo de travail ?',
    description: 'Grammage, matière et coupe : comment choisir un polo de travail confortable et résistant aux lavages fréquents.',
    categories: ['polos-personnalises'],
    sectors: ['restauration', 'hotellerie'],
    related: ['grammage-t-shirt', 'polo-personnalise-pas-cher', 'taille-vetement-equipe', 'tenue-restaurant-personnalisee'],
    intro: 'Le grammage, exprimé en grammes par mètre carré, indique l\'épaisseur du tissu. Il influence le confort, la tenue dans le temps et le prix.',
    sections: [
      { h2: 'Les repères de grammage', p: [
        'Entre 160 et 180 g/m², le polo est léger : adapté à l\'été, aux événements ou aux usages ponctuels.',
        'Entre 190 et 230 g/m², c\'est le bon compromis pour un usage quotidien en salle, en boutique ou à l\'accueil : le tissu garde sa forme et résiste aux lavages fréquents. Nos polos sont dans cette fourchette : Polo Pegaso 190 g/m² en couleur et 220 g/m² en blanc, Polo Estrella 220 g/m², Polo Montreal 230 g/m².',
        'Au-delà, le polo est plus épais et plus chaud, utile en extérieur ou en atelier.',
      ] },
      { h2: 'Coton ou polyester ?', p: [
        'Le coton est doux et respirant. Un mélange polyester et coton sèche plus vite, se froisse moins et limite le boulochage : c\'est souvent le meilleur choix pour une tenue portée tous les jours.',
      ] },
    ],
    faq: [['Quel polo pour la restauration ?', 'Un piqué en coton et polyester, qui sèche vite et résiste aux lavages fréquents, comme le Polo Pegaso : 60 % coton et 40 % polyester, 190 g/m² en couleur et 220 g/m² en blanc, avec un traitement anti-boulochage.']],
  },
  {
    slug: 'preparer-logo-impression',
    title: 'Préparer son logo pour l\'impression sur vêtement',
    description: 'Format, taille, fond transparent : les bons réflexes pour un logo net sur vos vêtements personnalisés.',
    categories: ['polos-personnalises', 't-shirts-personnalises', 'tabliers-personnalises'],
    related: ['impression-dtf-avantages', 'dtf-ou-broderie', 'prix-vetement-personnalise-quantite'],
    intro: 'La netteté de l\'impression dépend directement de la qualité du fichier que vous envoyez. Quelques réflexes suffisent.',
    sections: [
      { h2: 'Le bon format', p: [
        'Le SVG est idéal : c\'est un format vectoriel qui reste net à toutes les tailles. À défaut, un PNG à fond transparent fonctionne très bien.',
        'Évitez les captures d\'écran et les images récupérées sur les réseaux sociaux, souvent trop petites et compressées.',
      ] },
      { h2: 'La bonne taille', p: [
        'Envoyez l\'image la plus grande possible : au moins 800 pixels sur le plus grand côté, idéalement plus de 2 000 pour un grand marquage au dos. Le site vous prévient si votre logo est en petite définition.',
      ] },
      { h2: 'Pas de logo ?', p: [
        'Vous pouvez imprimer un simple texte : le nom de votre entreprise, de votre association ou un slogan.',
      ] },
    ],
    faq: [['Mon logo est un JPG avec un fond blanc, est-ce un problème ?', 'Le fond blanc sera imprimé. Sur un vêtement blanc ce n\'est pas visible ; sur un vêtement de couleur, préférez un PNG à fond transparent.']],
  },
  {
    slug: 'norme-en-iso-20471-haute-visibilite',
    title: 'Norme EN ISO 20471 : tout comprendre sur les vêtements haute visibilité',
    description: 'Classes 1, 2 et 3, surfaces minimales, marquage du logo : ce que dit la norme EN ISO 20471 pour les vêtements de signalisation.',
    categories: ['haute-visibilite-personnalisee'],
    sectors: ['btp-logistique'],
    related: ['preparer-logo-impression', 'taille-vetement-equipe', 'prix-vetement-personnalise-quantite'],
    intro: 'La norme EN ISO 20471 définit les exigences des vêtements haute visibilité portés par les personnes exposées à un risque de collision : chantiers, voirie, entrepôts, logistique.',
    sections: [
      { h2: 'Les trois classes', p: [
        'La norme classe les vêtements selon la surface minimale de matière fluorescente (le fond jaune ou orange) et de bandes rétroréfléchissantes. La classe 3 offre le niveau de visibilité le plus élevé, la classe 1 le plus faible.',
        'À titre indicatif, la classe 2 exige au moins 0,50 m² de matière fluorescente et 0,13 m² de bandes, la classe 3 au moins 0,80 m² et 0,20 m². La classe d\'un vêtement est indiquée sur son étiquette.',
      ] },
      { h2: 'Peut-on ajouter un logo ?', p: [
        'Oui, à condition de ne pas couvrir les bandes rétroréfléchissantes et de ne pas faire descendre la surface fluorescente sous le minimum de la classe. Nous plaçons le marquage en conséquence.',
      ] },
      { h2: 'Choisir sa classe', p: [
        'C\'est l\'évaluation des risques de votre activité qui détermine la classe nécessaire. Un gilet de classe 2 couvre la plupart des usages courants ; la classe 3 s\'impose pour les interventions sur voies rapides ou de nuit.',
      ] },
    ],
    faq: [['Le logo fait-il perdre la certification ?', 'Non, tant qu\'il ne recouvre pas les bandes et que la surface fluorescente minimale est respectée.']],
  },
  {
    slug: 'tenue-restaurant-personnalisee',
    title: 'Tenue de restaurant personnalisée : composer la tenue de votre équipe',
    description: 'Polos, tabliers, casquettes : comment composer une tenue de restaurant à votre logo, pratique, cohérente et facile à entretenir.',
    categories: ['tabliers-personnalises', 'polos-personnalises', 'casquettes-personnalisees'],
    sectors: ['restauration'],
    related: ['grammage-polo-travail', 'tablier-personnalise-quel-modele', 'taille-vetement-equipe'],
    intro: 'Une tenue cohérente rend votre équipe identifiable par les clients et renforce l\'image de votre établissement. Trois pièces suffisent souvent.',
    sections: [
      { h2: 'La base : un polo ou un t-shirt', p: [
        'Le polo donne une image soignée en salle ; le t-shirt est plus économique et adapté à la restauration rapide. Choisissez une couleur qui rappelle votre identité et sur laquelle votre logo ressort bien.',
      ] },
      { h2: 'Le tablier, pièce signature', p: [
        'Bavette pour la cuisine et le comptoir, mi-long pour le service en salle, denim pour un style plus tendance : le tablier porte souvent le logo le plus visible.',
      ] },
      { h2: 'La casquette, pour la cuisine et la vente à emporter', p: [
        'Réglable, elle convient à toute l\'équipe avec une seule taille.',
      ] },
    ],
    faq: [['Combien de tenues prévoir par personne ?', 'Au moins deux à trois par salarié pour assurer la rotation avec les lavages.']],
  },
  {
    slug: 'tablier-personnalise-quel-modele',
    title: 'Tablier personnalisé : quel modèle choisir ?',
    description: 'Bavette, mi-long ou denim : choisir le bon tablier personnalisé selon votre métier, et où placer le logo.',
    categories: ['tabliers-personnalises'],
    sectors: ['restauration', 'hotellerie'],
    related: ['tenue-restaurant-personnalisee', 'preparer-logo-impression', 'prix-vetement-personnalise-quantite'],
    intro: 'Le tablier est l\'une des pièces les plus visibles de votre tenue. Le bon modèle dépend du poste.',
    sections: [
      { h2: 'Le tablier bavette', p: ['Il protège le buste et les jambes : idéal en cuisine, en boulangerie et au comptoir. Le logo se place sur la bavette, entre 8 et 12 cm de large.'] },
      { h2: 'Le tablier mi-long', p: ['Noué à la taille, il laisse le buste libre pour le service en salle. Le logo se place sur la poche ou en bas du tablier.'] },
      { h2: 'Le tablier en denim', p: ['Résistant et tendance, il convient aux bars, cafés, barbiers et ateliers.'] },
    ],
    faq: [['Les tabliers sont-ils réglables ?', 'Oui, nos modèles ont une taille unique avec des liens réglables.']],
  },
  {
    slug: 't-shirt-personnalise-association-evenement',
    title: 'T-shirts personnalisés pour une association ou un événement',
    description: 'Choisir le bon t-shirt pour un club, une association, un salon ou un EVJF : modèle, couleurs, budget et délais.',
    categories: ['t-shirts-personnalises', 'casquettes-personnalisees'],
    sectors: ['evenementiel-associations'],
    related: ['grammage-t-shirt', 'prix-vetement-personnalise-quantite', 'taille-vetement-equipe', 'preparer-logo-impression'],
    links: [['Flocage de t-shirt : prix et délais', '/flocage-t-shirt'], ['Textile publicitaire à votre logo', '/textile-publicitaire']],
    intro: 'Pour un événement, le t-shirt personnalisé fédère votre groupe et le rend visible. Trois questions guident le choix.',
    sections: [
      { h2: 'Usage unique ou durable ?', p: [`Pour un événement d'un jour, un 150 g/m² comme l'Atomic 150 suffit et reste le plus économique. Pour un club qui portera ses t-shirts toute la saison, préférez un t-shirt plus épais : le Dogo (${prod(DOGO).composition.replace(/,? maille single jersey/, '')}) ou le Kutta (${prod(KUTTA).composition}), plus résistants aux lavages répétés.`, 'Les tailles ne sont pas encore connues ? Partagez un lien d\'équipe : chaque membre ou bénévole indique son nom et sa taille, et le panier se remplit seul.'] },
      { h2: 'Le budget par personne', p: [`Le marquage baisse automatiquement avec la quantité : ${tiersText}. Commander toutes les tailles ensemble permet d\'atteindre plus vite un palier.`] },
      { h2: 'Le délai', p: ['Comptez 7 jours ouvrés de production après validation de la maquette (4 en express, quand tous les articles sont en stock), puis 1 à 3 jours ouvrés de transport : anticipez d\'au moins deux semaines avant votre événement.'] },
    ],
    faq: [['Peut-on mélanger les tailles ?', 'Oui, toutes les tailles d\'un même modèle comptent ensemble pour le prix dégressif.']],
  },
  {
    slug: 'prix-vetement-personnalise-quantite',
    title: 'Prix d\'un vêtement personnalisé : ce qui le fait varier',
    description: 'Modèle, nombre d\'emplacements, quantité : comprendre le prix d\'un vêtement personnalisé et comment le réduire.',
    categories: ['polos-personnalises', 't-shirts-personnalises'],
    related: ['polo-personnalise-pas-cher', 'impression-dtf-avantages', 't-shirt-personnalise-association-evenement', 'taille-vetement-equipe'],
    intro: 'Le prix d\'un vêtement personnalisé dépend de trois éléments : le vêtement, le marquage et la quantité commandée.',
    sections: [
      { h2: 'Le vêtement', p: ['Le grammage, la matière et la coupe font varier le prix de base : un t-shirt 150 g/m² coûte moins cher qu\'une veste softshell.'] },
      { h2: 'Le marquage', p: ['Chaque emplacement imprimé s\'ajoute au prix du vêtement : cœur ou anti-cœur (logo jusqu\'à 10 × 10 cm) 4 € HT, dos (jusqu\'à 27 × 27 cm) 6 € HT, grand devant (jusqu\'à 27 × 27 cm) 8 € HT à prix fixe, nuque ou épaule 2,50 € HT. Sur les textiles vendus plus de 25 € HT, le cœur et le dos sont à 5 € HT. Un logo au cœur et un grand logo au dos est la combinaison la plus courante pour une équipe.'] },
      { h2: 'La quantité', p: [`Plus vous commandez, plus le marquage baisse : ${tiersText}. Le site vous indique combien de pièces il manque pour atteindre le palier suivant.`] },
    ],
    faq: [['Y a-t-il des frais de préparation ?', 'Non. Avec l\'impression DTF, il n\'y a ni frais de création d\'écran ni frais de programme.']],
  },
  {
    slug: 'taille-vetement-equipe',
    title: 'Commander les bonnes tailles pour toute une équipe',
    description: 'Répartition type des tailles, guide de mesure et astuces pour commander les vêtements de toute votre équipe sans erreur.',
    categories: ['polos-personnalises', 't-shirts-personnalises', 'haute-visibilite-personnalisee'],
    related: ['grammage-polo-travail', 'tenue-restaurant-personnalisee', 'prix-vetement-personnalise-quantite'],
    intro: 'Les tailles sont la première source d\'erreur dans une commande d\'équipe. Quelques règles simples évitent les mauvaises surprises.',
    sections: [
      { h2: 'Demander plutôt que deviner', p: ['Le plus fiable est de demander à chacun sa taille habituelle dans un vêtement du même type. À défaut, mesurez à plat un vêtement qui lui va, d\'une aisselle à l\'autre, et comparez au tableau du modèle.'] },
      { h2: 'Une répartition type', p: ['Pour une équipe mixte sans information, une répartition courante est d\'environ 10 % de S, 30 % de M, 30 % de L, 20 % de XL et 10 % de XXL. Notre assistant la propose automatiquement, à ajuster ensuite.'] },
      { h2: 'Prévoir une marge', p: ['Ajoutez une ou deux pièces dans les tailles centrales pour les nouveaux arrivants : vous profitez du même prix et du même rendu.'] },
    ],
    faq: [['Les coupes femme taillent-elles plus petit ?', 'Elles sont ajustées : prenez souvent une taille au-dessus de votre taille habituelle unisexe.']],
  },
  // Décembre 2026 (docs/seo-calendrier.md, rang 15) : grammage tee shirt 210, grammage t shirt 170.
  // Grammages et compositions lus dans le catalogue (données Roly, rolyInfo.ts), prix calculés comme au panier.
  {
    slug: 'grammage-t-shirt',
    title: 'Quel grammage choisir pour un t-shirt personnalisé ?',
    description: 'Que valent 150, 165 ou 170 g/m² ? Le bon grammage de t-shirt pour un événement, une équipe ou le travail, avec nos modèles et leurs prix réels.',
    categories: ['t-shirts-personnalises'],
    sectors: ['evenementiel-associations', 'btp-logistique'],
    related: ['grammage-polo-travail', 't-shirt-personnalise-association-evenement', 'prix-vetement-personnalise-quantite'],
    links: [['Flocage de t-shirt : prix et délais', '/flocage-t-shirt'], ['Textile publicitaire à votre logo', '/textile-publicitaire']],
    intro: `Le grammage d'un t-shirt est le poids d'un mètre carré de son tissu, en g/m². Pour un événement d'un jour, 150 g/m² suffit et coûte le moins cher. Pour un t-shirt porté et lavé chaque semaine, visez 165 à 170 g/m². Nos t-shirts vont de ${gsm(ATOMIC)} (${nm(ATOMIC)} et ${nm(FOX)}) à ${gsm(KUTTA)} (${nm(KUTTA)}), en passant par ${gsm(DOGO)} (${nm(DOGO)}).`,
    sections: [
      { h2: 'Le grammage, c\'est quoi ?', p: [
        'Le grammage mesure la densité du tissu : c\'est le poids, en grammes, d\'un mètre carré de tissu. Plus le chiffre est élevé, plus le tissu est dense et épais au toucher.',
        `Il figure dans la composition de chaque modèle, sur sa fiche produit. Dans notre catalogue, les t-shirts vont de ${gsm(DELTA)} (${nm(DELTA)}, un polyester technique) à ${gsm(KUTTA)} (${nm(KUTTA)}).`,
        'Le grammage ne dit pas tout : la matière, la maille et la finition comptent aussi. Deux t-shirts de 150 g/m², l\'un en coton, l\'autre en polyester et coton, n\'ont ni le même toucher ni le même séchage.',
      ] },
      { h2: 'Quel grammage pour quel usage ?', p: [
        `Un événement d'un jour (course, salon, fête, bénévoles) : 150 g/m² suffit. Le ${nm(ATOMIC)} (100 % coton, ${gsm(ATOMIC)}) est notre t-shirt le plus économique : ${ht(pu(ATOMIC, ['heart'], 1))} avec un logo au cœur, ${ht(pu(ATOMIC, ['heart'], topQty))} dès ${topQty} pièces.`,
        `Un t-shirt porté chaque semaine (club, équipe, association) : visez 165 à 170 g/m². Le ${nm(DOGO)} (100 % coton, ${gsm(DOGO)}) a un toucher plus épais. Le ${nm(KUTTA)} (60 % coton, 40 % polyester, ${gsm(KUTTA)}) est conçu comme un t-shirt de travail.`,
        `Un t-shirt vendu aux membres d'un club ou offert en cadeau : la première impression en main compte. Un modèle plus épais, comme le ${nm(DOGO)}, est le choix le plus sûr.`,
        `Le travail au quotidien (atelier, entrepôt, livraison, artisans) : le ${nm(KUTTA)} est notre t-shirt le plus épais, et son mélange coton et polyester sèche plus vite qu'un 100 % coton.`,
        `Sur un chantier ou au bord d'une route, le grammage passe après la sécurité : le ${nm(DELTA)} (${gsm(DELTA)}, polyester respirant) est un t-shirt haute visibilité, avec bandes réfléchissantes.`,
      ] },
      { h2: 'Matière, impression et entretien', p: [
        `Le 100 % coton est doux et respirant : c'est la matière du ${nm(ATOMIC)} et du ${nm(DOGO)}.`,
        `Un mélange coton et polyester sèche plus vite et se froisse moins. C'est le cas du ${nm(KUTTA)} (60 % coton, 40 % polyester) et du ${nm(FOX)} (65 % polyester, 35 % coton), un t-shirt chiné de ${gsm(FOX)}.`,
        'Le marquage DTF se pose aussi bien sur le coton que sur le polyester, du t-shirt le plus léger au plus épais : la matière ne limite pas le choix du logo ni de ses couleurs. Sur un t-shirt léger, un très grand visuel forme une couche un peu plus présente au toucher ; pour un logo au cœur ou un dos de taille classique, la différence est minime.',
        'Pour faire durer le t-shirt et son marquage : lavage sur l\'envers à 40 °C maximum, pas de sèche-linge, et jamais de fer à repasser directement sur le marquage. Un t-shirt plus épais supporte mieux les lavages répétés.',
      ] },
      { h2: 'Grammage et prix : ce que coûte chaque t-shirt', p: [
        `Le prix comprend le t-shirt et le marquage. Le marquage est au même prix sur tous nos t-shirts (${e0(zp('heart'))} HT au cœur, ${e0(zp('back'))} HT au dos, avant remise) : seul le prix du t-shirt change.`,
        `Avec un logo au cœur, à l'unité, dès 10 et dès ${topQty} pièces : ${TEES.map((t) => `${nm(t)} (${gsm(t)}) ${ht(pu(t, ['heart'], 1))}, ${ht(pu(t, ['heart'], 10))} et ${ht(pu(t, ['heart'], topQty))}`).join(' ; ')}.`,
        `Passer du ${nm(ATOMIC)} au ${nm(DOGO)} coûte ${ht(round(prod(DOGO).price - prod(ATOMIC).price))} de plus par t-shirt, quelle que soit la quantité : la remise de quantité ne porte que sur le marquage. Pour 50 t-shirts avec un logo au cœur, comptez ${tee50(ATOMIC)} en ${nm(ATOMIC)} et ${tee50(DOGO)} en ${nm(DOGO)}, livraison offerte dans les deux cas (dès ${FREE_SHIPPING_HT} € HT d'articles).`,
        ...(prod(FOX).price > prod(DOGO).price ? [`Le grammage n'est pas le seul critère de prix : le ${nm(FOX)}, à ${gsm(FOX)}, coûte plus cher que le ${nm(DOGO)}, à ${gsm(DOGO)}. Sa matière chinée en polyester et coton fait la différence de toucher et d'aspect.`] : []),
      ] },
      { h2: 'Coloris et tailles : l\'autre critère de choix', p: [
        `Le grammage ne suffit pas : vérifiez que le modèle existe dans vos couleurs et dans toutes les tailles de l'équipe. Le ${nm(ATOMIC)} existe en ${nColors(ATOMIC)} coloris (${colorList(ATOMIC)}), du ${sizesOf(ATOMIC)[0]} au ${sizesOf(ATOMIC)[1]}.`,
        `Le ${nm(DOGO)} offre le plus de choix, avec ${nColors(DOGO)} coloris du ${sizesOf(DOGO)[0]} au ${sizesOf(DOGO)[1]}. Le ${nm(KUTTA)} existe en ${nColors(KUTTA)} coloris, du ${sizesOf(KUTTA)[0]} au ${sizesOf(KUTTA)[1]}. Le ${nm(FOX)}, chiné, existe en ${nColors(FOX)} coloris (${colorList(FOX)}), du ${sizesOf(FOX)[0]} au ${sizesOf(FOX)[1]}.`,
        'Pour un club ou une association, le plus simple est un seul modèle et une seule couleur pour tout le monde : la commande, le réassort et les nouveaux arrivants restent faciles à gérer.',
      ] },
      { h2: 'Notre conseil pour bien choisir', p: [
        'Posez-vous trois questions : combien de fois le t-shirt sera-t-il porté, par qui, et avec quel budget par personne ? Une seule journée : 150 g/m². Toute une saison ou tous les jours : 165 à 170 g/m².',
        `En cas de doute, commandez une pièce de chaque modèle pour comparer : il n'y a pas de minimum de commande. Dès ${SAMPLE_MIN} pièces, une pièce imprimée vous est envoyée pour validation avant la série, offerte (${SAMPLE_EXTRA_DAYS} jours ouvrés de plus).`,
        'Commandez toutes les tailles en une fois : elles comptent ensemble pour le prix dégressif, comme toutes les pièces qui portent le même logo.',
      ] },
    ],
    faq: [
      ['Quel est le meilleur grammage pour un t-shirt personnalisé ?', 'Il dépend de l\'usage : 150 g/m² pour un événement d\'un jour, 165 à 170 g/m² pour un t-shirt porté et lavé chaque semaine.'],
      ['Un t-shirt de 150 g/m², est-ce de mauvaise qualité ?', `Non. C'est un t-shirt léger, adapté à un usage ponctuel et au budget le plus serré, comme le ${nm(ATOMIC)}. Pour un usage quotidien, un modèle plus épais garde mieux sa forme.`],
      ['Quel grammage pour un t-shirt de travail ?', `${gsm(DOGO).replace(' g/m²', '')} à ${gsm(KUTTA)} : le ${nm(DOGO)} en 100 % coton ou le ${nm(KUTTA)} en coton et polyester. Sur un chantier, préférez le ${nm(DELTA)}, haute visibilité.`],
      ['Le grammage change-t-il le prix du marquage ?', 'Non. Le marquage est au même prix sur tous nos t-shirts ; seul le prix du t-shirt change.'],
      ['Où trouver le grammage d\'un t-shirt ?', 'Dans la composition affichée sur la fiche de chaque modèle, avec la matière et la maille.'],
    ],
  },
  // Décembre 2026 (docs/seo-calendrier.md, rang 11) : polo personnalisé pas cher 480, vetement de travail personnalisé pas cher 70.
  // Aucun prix plancher promis : les leviers réels (modèle, emplacements, paliers, cumul au même logo), prix calculés comme au panier.
  {
    slug: 'polo-personnalise-pas-cher',
    title: 'Polo personnalisé pas cher : comment payer le juste prix',
    description: 'Modèle, emplacements, palier de quantité, cumul au même logo : les vrais leviers pour payer moins cher un polo personnalisé, avec les prix réels.',
    categories: ['polos-personnalises', 't-shirts-personnalises'],
    sectors: ['restauration', 'hotellerie'],
    related: ['prix-vetement-personnalise-quantite', 'grammage-polo-travail', 'taille-vetement-equipe'],
    links: [['Textile publicitaire à votre logo', '/textile-publicitaire']],
    intro: `Chez alwaan, un polo personnalisé avec un logo au cœur coûte ${ht(pu(PEGASO, ['heart'], 1))} à l'unité (${nm(PEGASO)}) et ${ht(pu(PEGASO, ['heart'], topQty))} dès ${topQty} pièces au même logo, sans frais de mise en route. Il n'y a pas de prix plancher magique : le prix dépend de quatre leviers que vous maîtrisez, le modèle, le nombre d'emplacements, la quantité et le cumul des pièces au même logo.`,
    sections: [
      { h2: 'Ce que vous payez vraiment', p: [
        `Le prix d'un polo personnalisé, c'est le prix du polo plus celui de chaque emplacement imprimé. Le ${nm(PEGASO)} seul coûte ${ht(prod(PEGASO).price)} ; le logo au cœur ajoute ${e0(zp('heart'))} HT avant remise, soit ${ht(pu(PEGASO, ['heart'], 1))} la pièce.`,
        'Il n\'y a ni frais de mise en route, ni frais d\'écran, ni programme de broderie : l\'impression DTF se prépare sans coût fixe. Un seul polo coûte donc le même prix unitaire que quatre.',
        'La remise de quantité porte sur le marquage, pas sur le polo. Plus le marquage pèse dans le prix, plus la remise compte.',
        'Le prix s\'affiche en direct sur la fiche du polo et dans le panier : il change dès que vous ajoutez des pièces ou un emplacement. Pas de devis à attendre pour connaître le prix final par pièce.',
      ] },
      { h2: 'Levier 1 : choisir le bon modèle', p: [
        `${nm(PEGASO)} : notre polo le plus économique. Piqué 60 % coton et 40 % polyester, 190 g/m² en couleur et 220 g/m² en blanc, avec un traitement anti-boulochage. Du ${prod(PEGASO).sizes.split('–')[0]} au ${prod(PEGASO).sizes.split('–')[1]}, en ${prod(PEGASO).colors.length} coloris : ${ht(pu(PEGASO, ['heart'], 1))} avec un logo au cœur.`,
        `${nm(MONTREAL)} : 100 % coton peigné, ${gsm(MONTREAL)}, col et manches contrastés, pour une image plus habillée : ${ht(pu(MONTREAL, ['heart'], 1))}. ${nm(ESTRELLA)} : manches longues, 100 % coton, ${gsm(ESTRELLA)}, pour l'hiver ou l'accueil : ${ht(pu(ESTRELLA, ['heart'], 1))}.`,
        `Sur un chantier ou au bord d'une route, le ${nm(HV_POLO)} (polyester piqué, ${gsm(HV_POLO)}, bandes réfléchissantes) coûte ${ht(pu(HV_POLO, ['heart'], 1))} avec un logo au cœur : quand la haute visibilité est exigée, c'est lui qu'il faut, pas le polo le moins cher.`,
        `Si le polo n'est pas indispensable, le t-shirt coûte moins cher : le ${nm(KUTTA)}, t-shirt de travail de ${gsm(KUTTA)}, revient à ${ht(pu(KUTTA, ['heart'], 1))} avec le même logo au cœur.`,
        'Le moins cher à l\'achat n\'est pas toujours le plus économique : un polo porté tous les jours doit tenir les lavages. Remplacer trop tôt des tenues usées coûte plus cher que de bien choisir dès le départ.',
      ] },
      { h2: 'Levier 2 : limiter les emplacements', p: [
        `Chaque emplacement s'ajoute au prix, avant remise : cœur ou anti-cœur ${e0(zp('heart'))} HT, dos ${e0(zp('back'))} HT, épaule ou nuque ${e0(zp('neck'))} HT.`,
        `Exemple avec le ${nm(PEGASO)} : logo au cœur seul, ${ht(pu(PEGASO, ['heart'], 1))} ; cœur et dos, ${ht(pu(PEGASO, ['heart', 'back'], 1))} à l'unité. Dès ${topQty} pièces : ${ht(pu(PEGASO, ['heart'], topQty))} et ${ht(pu(PEGASO, ['heart', 'back'], topQty))}.`,
        'Pas de logo ? Un texte imprimé, comme le nom de l\'entreprise, coûte le même prix qu\'un logo au même emplacement.',
        'En salle, en boutique ou à l\'accueil, un logo au cœur suffit souvent : le client est tout près. Le grand logo au dos se justifie quand il faut être vu de loin : salon, événement, chantier, livraison.',
      ] },
      { h2: 'Levier 3 : viser le bon palier', p: [
        `La remise sur le marquage suit des paliers : ${tiersShort}. Pour le ${nm(PEGASO)} avec un logo au cœur, cela donne ${ladderFr(PEGASO, ['heart'])}.`,
        nearTotal < topTotal
          ? `Près d'un palier, comparez le total : ${near} polos coûtent ${ht(nearTotal)}, et ${topQty} polos ${ht(topTotal)}. Soit ${ht(round(topTotal - nearTotal))} de plus pour deux polos en plus.`
          : `Près d'un palier, comparez le total : ${topQty} polos (${ht(topTotal)}) coûtent moins cher que ${near} (${ht(nearTotal)}).`,
        'Le site indique combien de pièces il manque pour atteindre le palier suivant. Une ou deux pièces de réserve pour les nouveaux arrivants peuvent faire baisser le prix de chaque pièce.',
      ] },
      { h2: 'Levier 4 : cumuler les pièces au même logo', p: [
        'Les paliers se calculent sur toutes les pièces qui portent le même logo dans le panier, tous vêtements, coloris et tailles confondus.',
        `Exemple : une équipe de 12 personnes, avec 2 polos chacune pour la rotation des lavages, commande ${team.polos} polos Pegaso avec un logo au cœur : ${team.polos} × ${ht(pu(PEGASO, ['heart'], team.polos))}, soit ${ht(teamPolos)}, livraison offerte.`,
        `Si l'équipe ajoute ${team.aprons} tabliers Benoit au même logo (sur la poche), la commande atteint ${teamPool} pièces : chaque polo passe à ${ht(pu(PEGASO, ['heart'], teamPool))} et chaque tablier coûte ${ht(pu(BENOIT, ['pocket'], teamPool))}. Total : ${ht(teamAll)} pour ${team.polos} polos et ${team.aprons} tabliers.`,
        'Au-delà de 50 pièces, pour plusieurs modèles ou avec une date de livraison impérative, une demande de devis vous donne un prix ferme et un délai confirmé sous 24 h ouvrées.',
        'Le lien d\'équipe aide à tout regrouper : chacun indique son nom et sa taille, et une seule commande réunit toute l\'équipe.',
      ] },
      { h2: 'Les frais à anticiper', p: [
        `Livraison : offerte dès ${FREE_SHIPPING_HT} € HT d'articles ; en dessous, ${ht(SHIPPING_HT)} à domicile ou ${ht(RELAY_HT)} en point relais. Regrouper vos besoins en une seule commande évite de la payer plusieurs fois.`,
        `Express : en option (${expressFr}), et seulement quand tout le panier est en stock à l'atelier. Commander à l'avance évite ce supplément.`,
        'Tailles : un vêtement marqué à votre logo est fabriqué à la demande et n\'est pas repris pour une erreur de taille. Vérifiez les tailles de chacun avant de commander : c\'est l\'erreur qui coûte le plus cher.',
        `TVA : les prix sont affichés hors taxes. Un particulier paie la TVA de ${Math.round(VAT * 100)} % : le ${nm(PEGASO)} avec un logo au cœur revient à ${eur(round(pu(PEGASO, ['heart'], 1) * (1 + VAT)))} TTC à l'unité. Le bouton Pro ou Particulier, en haut du site, affiche les prix dans le bon mode.`,
      ] },
    ],
    faq: [
      ['Combien coûte un polo personnalisé pas cher ?', `Le ${nm(PEGASO)} avec un logo au cœur coûte ${ht(pu(PEGASO, ['heart'], 1))} à l'unité, ${ht(pu(PEGASO, ['heart'], 10))} dès 10 pièces et ${ht(pu(PEGASO, ['heart'], topQty))} dès ${topQty} pièces au même logo, sans frais de mise en route.`],
      ['Peut-on commander un seul polo personnalisé ?', `Oui, dès 1 pièce, à ${ht(pu(PEGASO, ['heart'], 1))} avec un logo au cœur. Il n'y a pas de minimum de commande.`],
      ['Polo brodé ou imprimé : lequel coûte le moins cher ?', 'Nous ne faisons pas de broderie : nos polos sont imprimés en DTF. La broderie demande un programme de points pour chaque logo, un coût fixe qui pèse sur les petites séries ; le DTF n\'a pas de coût de préparation.'],
      ['Le prix change-t-il selon la taille ?', `Non. Le prix est le même dans toutes les tailles, du ${prod(PEGASO).sizes.split('–')[0]} au ${prod(PEGASO).sizes.split('–')[1]} pour le ${nm(PEGASO)}.`],
      ['La livraison est-elle offerte ?', `Oui, dès ${FREE_SHIPPING_HT} € HT d'articles, en France et en Belgique. En dessous : ${ht(SHIPPING_HT)} à domicile ou ${ht(RELAY_HT)} en point relais.`],
    ],
  },
];

export const getGuide = (slug: string) => GUIDES.find((g) => g.slug === slug);
export const guidesFor = (category: string) => GUIDES.filter((g) => g.categories.includes(category));
export const guidesForSector = (sector: string) => GUIDES.filter((g) => g.sectors?.includes(sector));

// Dates de publication des premiers guides (relevées dans l'historique du dépôt).
const PUBLISHED: Record<string, string> = { 'grammage-t-shirt': '2026-12-07', 'polo-personnalise-pas-cher': '2026-12-07' };
export const guideDate = (g: Guide) => g.published ?? PUBLISHED[g.slug] ?? '2026-11-20';
