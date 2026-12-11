# Cocon sémantique alwaan.fr (France + Belgique)

Règle de maillage : chaque page fille renvoie vers sa page mère et vers 2-3 pages sœurs ;
chaque page mère renvoie vers ses filles. Les produits renvoient vers leur catégorie et leurs métiers.

## Niveau 1 : accueil
« Vêtements personnalisés pour professionnels » → page hub, catégories, métiers, assistant, guides.

## Niveau 1 bis : page hub (en ligne depuis le 23/11/2026)
| Page | Requêtes visées (Semrush, volume/mois) | Liens |
|---|---|---|
| /vetements-de-travail-personnalises (+ /en/custom-workwear) | vetement de travail personnalisé 480, vêtement personnalisé entreprise 590, personnalisation / personnalisable 210 + 210, tenue de travail personnalisée 110, vêtement logo entreprise 70 | Reçoit : accueil, pied de page, fil d'Ariane des catégories (« Vêtements »), guides, pages villes. Donne : 8 catégories, 4 métiers + clubs, 6 guides |

## Niveau 2 bis : pages d'atterrissage (en ligne depuis le 29/11/2026)
Filles d'une catégorie (fil d'Ariane : Vêtements › catégorie › page). Registre : `src/lib/landings.ts` ; contenu : `src/lib/landingContent.ts`.
| Page | Requêtes visées (Semrush, volume/mois) | Liens |
|---|---|---|
| /bonnet-personnalise (+ /en/custom-beanie) | bonnet personnalisé 1 900, bonnet personnalisable 320, bonnet personnalisé logo 260, bonnet personnalisé entreprise 170 | Reçoit : Casquettes et bonnets, fiche Bonnet Rosmal, sweats, vestes et polaires, page hub, guide dtf-ou-broderie, pied de page. Donne : fiche produit (configurateur par coloris), BTP, clubs, événementiel, sweats, vestes, guides preparer-logo-impression, dtf-ou-broderie, impression-dtf-avantages |
| /textile-publicitaire (+ /en/promotional-clothing), en ligne le 07/12/2026, fille de la page hub (plusieurs familles, sans catégorie mère) | textile publicitaire 720, vêtement publicitaire 320, polo publicitaire 210, textile pro 140 | Reçoit : page hub (FR, EN), T-shirts, Polos, Sweats, Casquettes et bonnets (« Voir aussi »), métier événementiel (« Voir aussi »), section polos, guides grammage-t-shirt, polo-personnalise-pas-cher, t-shirt-personnalise-association-evenement, pied de page, llms.txt. Donne : 4 fiches (Atomic 150, Pegaso, Clasica, Mercury), T-shirts, Polos, Sweats, Casquettes, haute visibilité, bonnet, flocage, événementiel, clubs, lien d'équipe, guides grammage-t-shirt, prix, polo pas cher, t-shirt association, préparer son logo, tailles, DTF |
| /flocage-t-shirt (+ /en/t-shirt-printing) | flocage tee shirt 4 400, tee shirt flocage 1 600, flocage sur t-shirt 1 300, flocage tee-shirt 1 000, marquage textile 590, flocage textile 480 | Reçoit : T-shirts, fiches des 4 t-shirts, page hub, guides impression-dtf-avantages et t-shirt-personnalise-association-evenement, pied de page. Donne : 4 fiches t-shirts, T-shirts, haute visibilité, polos, sweats, casquettes, bonnet, lien d'équipe, clubs, guides prix et tailles |

## Niveau 2 : pages mères (en ligne)
| Page | Requête principale visée | Guides rattachés |
|---|---|---|
| /vetements/polos-personnalises | polo entreprise 390, polo personnalisé entreprise 390, polo publicitaire 210 (enrichie le 07/12/2026) | grammage-polo-travail, polo-personnalise-pas-cher, dtf-ou-broderie, taille-vetement-equipe, prix-… |
| /vetements/t-shirts-personnalises | t-shirt personnalisé | grammage-t-shirt, t-shirt-personnalise-association-evenement, impression-dtf-avantages, prix-…, polo-personnalise-pas-cher |
| /vetements/chemises-personnalisees | chemise personnalisée entreprise 210 (enrichie le 07/12/2026) | dtf-ou-broderie |
| /vetements/sweats-personnalises | sweat personnalisé entreprise 480 (enrichie le 07/12/2026) | (aucun guide ; « Sweat à capuche entreprise » prévu en septembre) |
| /vetements/vestes-personnalisees | polaire personnalisée 720, softshell personnalisée 140, gilet sans manche personnalisé 210, doudoune personnalisable entreprise 210 (enrichie le 07/12/2026) | (guide « Gilet sans manches » prévu en mars) |
| /vetements/tabliers-personnalises | tablier personnalisé professionnel 320, tablier serveur personnalisé 170 (janvier) ; pas « tablier personnalisé » seul (cadeaux) | tablier-personnalise-quel-modele, tenue-restaurant-personnalisee, preparer-logo-impression |
| /vetements/casquettes-personnalisees | casquette personnalisée | impression-dtf-avantages, dtf-ou-broderie, t-shirt-… |
| /vetements/haute-visibilite-personnalisee | gilet de sécurité personnalisé 720, gilet jaune personnalisé 590, gilet haute visibilité personnalisé 260 (enrichie le 23/11/2026) | norme-en-iso-20471-haute-visibilite, taille-vetement-equipe |
| /metiers/restauration | tenue restaurant personnalisée | tenue-restaurant-personnalisee, grammage-polo-travail, tablier-… |
| /metiers/hotellerie | tenue hôtellerie personnalisée | grammage-polo-travail, tablier-… |
| /metiers/btp-logistique | vêtement de chantier personnalisé | norme-en-iso-20471-haute-visibilite |
| /metiers/evenementiel-associations | t-shirt association personnalisé | t-shirt-personnalise-association-evenement, grammage-t-shirt ; « Voir aussi » vers /textile-publicitaire |

## Niveau 3 : guides (12 en ligne)
impression-dtf-avantages · dtf-ou-broderie · grammage-polo-travail · preparer-logo-impression ·
norme-en-iso-20471-haute-visibilite · tenue-restaurant-personnalisee · tablier-personnalise-quel-modele ·
t-shirt-personnalise-association-evenement · prix-vetement-personnalise-quantite · taille-vetement-equipe ·
grammage-t-shirt (07/12/2026) · polo-personnalise-pas-cher (07/12/2026)

## À créer (après validation des volumes de recherche)
- Ordre et volumes : voir « Priorités issues de Semrush » dans docs/seo-calendrier.md (Belgique, DTF / flocage / sérigraphie ; textile publicitaire et guides grammage t-shirt et « pas cher » faits le 07/12/2026).
- Pages catégories enrichies : `src/lib/categorySeo.ts` (title, H1, sections, prix calculés, FAQ).
- ~~Nouvelles catégories sweats, vestes et gilets~~ : en ligne (gilets sans manches et doudounes dans Vestes et polaires, vérifié le 07/12/2026).
- Métiers : boulangerie, artisans (plombier, électricien), auto-école, club sportif, mariage et EVJF, commerce, nettoyage, santé et esthétique.
- Guides : gilet sans manches personnalisé (mars), sweat à capuche entreprise, vêtement de travail personnalisé petite quantité, entretien d'un vêtement imprimé, cadeau d'entreprise textile.
- Belgique : une page « livraison en Belgique » (délais, TVA, frais) ; pas de pages par ville sans contenu réellement local.

## SEA (Google Ads, Meta)
- Une campagne par métier et par catégorie, chaque groupe d'annonces renvoyant vers sa page mère.
- Campagne Performance Max / Shopping alimentée par le flux Shopify (application Google & YouTube).
- Meta : catalogue Shopify + audiences de relance (visiteurs de l'assistant, maquettes non validées).
- Conversions à suivre : maquette validée, ajout au panier, paiement (applications Google et Meta de Shopify), après consentement.

## GEO (moteurs IA)
- /llms.txt en ligne, FAQ balisées, chiffres précis, page À propos.
- À faire : compléter À propos (raison sociale, adresse, SIRET), Google Business Profile, avis clients.
