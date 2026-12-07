# Journal SEO (tenu par l'agent seo-mensuel)

Entrée la plus récente en haut.

## 07/12/2026 : routine de décembre (rattrapage de la routine du 01/12)
- **Contexte** : la routine planifiée du 01/12 avait fait le travail mais n'a pas pu le publier (envoi vers GitHub refusé, erreur 403 : dépôt non autorisé dans sa session). Son commit est perdu. Tout a été refait, et chaque fait revérifié dans le code. Le lancement commercial et publicitaire est repoussé au 04/01/2027 ; le site reste ouvert aux commandes.
- **Voix du client** : `/api/insights?jours=90` répond (200, saison « noel »), mais tout est vide : aucun avis, aucune question, aucun devis, aucun retour, aucune commande, aucune rupture. Le calendrier reste la seule base du mois.
- **Créé : page « Textile publicitaire »** (rang 4 du classement Semrush)
  - Adresses : `/textile-publicitaire` et `/en/promotional-clothing`.
  - Requêtes visées : textile publicitaire 720, vêtement publicitaire 320, polo publicitaire 210, textile pro 140.
  - Title : « Textile publicitaire personnalisé dès 1 pièce ». H1 : « Textile publicitaire à votre logo ».
  - Contenu : 6 sections (quel vêtement choisir, prix, salon et événement, emplacements, délais et commandes d'équipe, DTF sans broderie ni sérigraphie), 7 questions de FAQ, cartes produits (T-shirt Atomic 150, Polo Pegaso, Sweat Clasica, Casquette Mercury).
  - Prix calculés avec `unitAt` (1, 10 et 30 pièces) : Atomic 150 au cœur 7,00 / 6,20 / 5,40 € HT ; cœur et dos 13,00 / 11,00 / 9,00 ; Dogo 8,78 / 7,98 / 7,18 ; Pegaso 13,60 / 12,80 / 12,00 ; Clasica 16,50 / 15,70 / 14,90 ; Mercury, logo compris, 6,00 / 5,20 / 4,50 (3,50 dès 100).
  - Délais lus dans `delivery.ts` ; l'express n'est annoncé que « quand tout le panier est en stock à l'atelier ». Date limite de Noël lue dans `seasons.ts`, affichée jusqu'au 25/12 (au 07/12 : commander avant le jeudi 10 décembre).
  - Page fille de la page hub, car elle couvre plusieurs familles : le registre `landings.ts` accepte maintenant une page sans catégorie mère (fil d'Ariane « Vêtements › Textile publicitaire », catalogue de la page hub dans les données structurées).
  - Liens entrants : page hub (FR et EN), catégories t-shirts, polos, sweats et casquettes (« Voir aussi »), métier événementiel (nouveau bloc « Voir aussi » des pages métier, alimenté par `landings.ts`), pied de page, section polos, guides `grammage-t-shirt`, `polo-personnalise-pas-cher` et `t-shirt-personnalise-association-evenement`, `llms.txt`. Plan du site et hreflang automatiques.
- **Créé : guide `grammage-t-shirt`** (rang 15) : « Quel grammage choisir pour un t-shirt personnalisé ? »
  - Environ 1 160 mots, 6 sections, 5 questions de FAQ.
  - Grammages lus dans le catalogue (données Roly) : Atomic 150 et Fox 150 g/m², Dogo 165, Kutta 170, HV Delta 130. Prix calculés, dont 50 t-shirts au cœur : 270,00 € HT en Atomic 150, 359,00 € HT en Dogo.
  - Catégorie : t-shirts. Métiers : événementiel, BTP. Voisins : `grammage-polo-travail`, `t-shirt-personnalise-association-evenement`, `prix-vetement-personnalise-quantite`.
- **Créé : guide `polo-personnalise-pas-cher`** (rang 11) : « Polo personnalisé pas cher : comment payer le juste prix »
  - Environ 1 150 mots, 6 sections, 5 questions de FAQ. Aucun prix plancher promis.
  - Leviers réels : modèle, emplacements, paliers, cumul au même logo. Exemples calculés : 28 polos 358,40 € HT contre 30 polos 360,00 € HT ; 24 polos et 6 tabliers au même logo 346,56 € HT. Frais à anticiper : livraison, express (seulement si tout le panier est en stock), tailles non reprises, TVA.
  - Catégories : polos, t-shirts. Métiers : restauration, hôtellerie. Voisins : `prix-vetement-personnalise-quantite`, `grammage-polo-travail`, `taille-vetement-equipe`.
- **Maillage des guides** : `grammage-t-shirt` est relié depuis `grammage-polo-travail` et `t-shirt-personnalise-association-evenement` ; `polo-personnalise-pas-cher` depuis `grammage-polo-travail` et `prix-vetement-personnalise-quantite`. Les deux sont dans le plan du site (ajout automatique, contrôlé dans le build) et dans `llms.txt`.
- **Rafraîchi** (pages catégories, via `CATEGORY_SEO`, version française)
  - Polos : title « Polos d'entreprise personnalisés à votre logo », H1 « Polos personnalisés pour entreprise ». Section « Polo de travail ou polo publicitaire ? », tableau de prix (Pegaso au cœur 13,60 € HT, 12,00 € HT dès 30 ; cœur et dos ; Montreal ; Estrella), section restauration et hôtellerie, 2 questions (« polo avec le logo de mon entreprise », « brodé ou imprimé ? » : impression DTF uniquement).
  - Vestes et polaires : title « Polaire personnalisée, softshell et veste à logo », H1 « Polaires, softshells et vestes personnalisées ». Section « polaire, softshell ou veste » qui couvre aussi les doudounes et les gilets sans manches, tableau de prix (Himalaya 13,14 € HT au cœur, Luciane, Nebraska, Nevada, Finland), emplacements, 2 questions (prix d'une polaire, gilet sans manches).
  - Sweats : title « Sweat personnalisé entreprise à votre logo », H1, chapeau, tableau de prix, 2 questions.
  - Chemises : title « Chemises d'entreprise personnalisées à votre logo », H1, chapeau, tableau de prix.
- **Corrigé (erreurs factuelles dans des contenus SEO existants)**
  - Guide `grammage-polo-travail` : le Polo Pegaso y était présenté comme un piqué polyester-coton de 200 à 220 g/m² (« Polo Pegaso Premium »). Composition réelle (Roly) : 60 % coton, 40 % polyester, 190 g/m² en couleur et 220 g/m² en blanc, traitement anti-boulochage. Le repère « usage quotidien » passe à 190 à 230 g/m², la fourchette réelle de nos polos (Pegaso, Estrella 220, Montreal 230).
  - Page polos (texte et FAQ de `catalog.ts`, FR et EN) : même repère de grammage ; phrase « Les coupes femme… » retirée, car aucun polo femme n'est au catalogue.
  - Page haute visibilité et FAQ délais de la page hub (FR et EN) : l'express est précisé « quand tout le panier est en stock à l'atelier ».
- **Vérifié : « gilet sans manches »** : aucun guide de ce nom n'existe. Mais le calendrier et le cocon disaient gilets sans manches et doudounes « absents du catalogue », alors que les Gilets Oslo, Oslo Femme, Nevada et Quebec et les Doudounes Finland et Norway (et leurs versions femme) sont en ligne dans Vestes et polaires. Docs corrigés ; le guide « Gilet sans manches » est débloqué et proposé en février.
- **Reporté** : bilan annuel Search Console (pas d'accès).
- **À signaler au gérant**
  - `seasons.ts` cite une famille `vestes-sans-manches-personnalisees` qui n'existe pas (printemps, rentrée, Halloween). Sans effet visible, mais les gilets sans manches sont dans `vestes-personnalisees`.
  - FAQ générale (`GENERAL_FAQ`) et page « Livraison et délais » (`site.ts`) : l'express est dit « pour les articles en stock à l'atelier ». Plus exact : « quand tout le panier est en stock ». Non modifié (FAQ générale et page de conditions, hors périmètre).
  - Composition de repli du Polo Pegaso dans `catalog.ts` et `catalog-en.ts` (65/35, 210 g/m²) : remplacée à l'affichage par la donnée Roly, donc invisible sur le site. À aligner un jour (ligne produit avec les prix, non touchée).
  - Versions anglaises sur mobile : le tableau de prix défile dans son cadre (comme sur `/en/t-shirt-printing`), sans débordement de la page.
- **Vérifié** : `npx tsc --noEmit -p .` et `npm run build` passent. 12 adresses répondent en 200 sur `next start`. Playwright, mobile (390 px) et ordinateur (1280 px) : aucun débordement horizontal. Plan du site (2 pages et 2 guides), canonical et hreflang contrôlés.
- **À faire** : demander l'indexation des 4 nouvelles adresses dans la Search Console après le déploiement. Ads (après le 04/01/2027) : « textile publicitaire » et « polo publicitaire » peuvent pointer vers `/textile-publicitaire`.

## 29/11/2026 : deux pages d'atterrissage Semrush (mission ponctuelle validée par le gérant)
- **Sources** : `docs/semrush-synthese-seo.md` (opportunités 1 et 2), `docs/semrush/fr-volumes-gamme-locale-metiers-2026-11.csv`, `fr-organique-teamshirts-2026-11.csv`, `fr-pages-concurrents-2026-11.csv`, `fr-annonces-maboutiquepro-graphywest-resume-2026-11.csv`, `fr-organique-maboutiquepro-2026-11.csv`, `fr-volumes-candidats-b2b-2026-11.csv`.
- **Voix du client** : `/api/insights?jours=90` répond (200), mais tout est vide (avis, questions, devis, retours, commandes, ruptures). Aucune rupture sur le bonnet ni sur les t-shirts.
- **Créé : page « Bonnet personnalisé »**
  - Adresses : `/bonnet-personnalise` et `/en/custom-beanie`.
  - Requêtes visées : bonnet personnalisé 1 900 (KD 10), bonnet personnalisable 320, bonnet personnalisé logo 260 (KD 7), bonnet personnalisé entreprise 170 (KD 13), bonnet logo entreprise 90. « Bonnet brodé personnalisé » (90) n'est pas visé : une question de FAQ dit honnêtement que nous ne brodons pas.
  - Title : « Bonnet personnalisé avec votre logo, dès 1 pièce ». H1 : « Bonnet personnalisé à votre logo ».
  - Contenu : 6 sections (coloris, prix, usages, comment personnaliser, DTF et pas broderie, délais), 7 questions de FAQ.
  - Prix calculés depuis `CAP_TOP` / `capPrice` : 7,90 € HT à l'unité, 6,85 € dès 10, 5,93 € dès 30, 5,27 € dès 50, 4,61 € dès 100, logo compris. Tableau des paliers avec exemples de total.
  - 4 cartes coloris avec la photo du fabricant (texte alternatif descriptif), chacune ouvre le configurateur dans la bonne couleur (`/produits/bonnet-rosmal?couleur=…`).
  - Délais lus dans `delivery.ts`, date limite de Noël lue dans `seasons.ts` (`orderBy`), affichée seulement pendant la saison. L'express n'est annoncé que « quand tout le panier est en stock à l'atelier » (`expressOk`).
- **Créé : page « Flocage de t-shirt »**
  - Adresses : `/flocage-t-shirt` et `/en/t-shirt-printing`.
  - Requêtes visées : flocage tee shirt 4 400 (KD 18), tee shirt flocage 1 600 (KD 11), flocage sur t-shirt 1 300 (KD 17), flocage tee-shirt 1 000 (KD 10), flocage tshirt 880, floquer t shirt 590, marquage textile 590 (KD 16), flocage textile 480 (KD 16), flocage dtf 90. teamshirts.fr est 1er avec /t-shirt-impression.
  - **Décision du gérant (transmise en cours de mission)** : « flocage » désigne notre service, sans réserve. Une seule explication courte et positive : notre flocage est réalisé en DTF (impression sur film puis transfert à chaud). Pas de comparaison avec le flocage vinyle. Rien d'inventé ; ni broderie ni sérigraphie (dit dans la FAQ).
  - Title : « Flocage de t-shirt personnalisé dès 1 pièce ». H1 : « Flocage de t-shirt à votre logo, dès 1 pièce ».
  - Contenu : 6 sections (technique, choix du t-shirt, emplacements et tarifs, prix, flocage textile sur les autres vêtements, délais et commandes d'équipe), 7 questions de FAQ, cartes des 4 t-shirts vers le configurateur.
  - Prix calculés avec `unitAt` : T-shirt Atomic 150, Dogo et Kutta, logo au cœur et grand devant, à 1, 10 et 30 pièces (ex. Atomic 150 au cœur : 7,00 € HT, 6,20 €, 5,40 €).
- **Mécanisme réutilisable** (pour la page « Textile publicitaire » de décembre) : registre `src/lib/landings.ts`, contenu `src/lib/landingContent.ts`, rendu `src/views/LandingView.tsx`. Données structurées Service, FAQPage et fil d'Ariane. Versions FR et EN, plan du site et hreflang automatiques.
- **Maillage ajouté**
  - Bonnet : catégorie Casquettes et bonnets, fiche du Bonnet Rosmal, pages d'hiver (sweats, vestes et polaires), page hub, guide `dtf-ou-broderie`, pied de page.
  - Flocage : catégorie T-shirts, fiches des 4 t-shirts, page hub, guides `impression-dtf-avantages` et `t-shirt-personnalise-association-evenement`, pied de page.
  - Les guides acceptent maintenant un champ `links` (liens vers des pages d'atterrissage).
  - `llms.txt` : les 2 pages ajoutées ; l'express précise « si tout le panier est en stock ».
- **Vérifié** : `npx tsc --noEmit -p .` et `npm run build` passent. Les 4 pages répondent en 200 sur `next start`. Playwright, ordinateur (1280 px) et mobile (390 px) : aucun débordement horizontal. Le tableau des paliers a été corrigé pour le mobile. Les photos du fabricant ne se chargent pas dans le bac à sable (réseau), elles se chargent en production.
- **À signaler au gérant**
  - Accueil, bloc « alwaan en bref » : « livraison offerte dès 150 € HT », alors que le code dit 120 € HT (`FREE_SHIPPING_HT`). Même erreur en anglais (`HOME_EN_ABOUT`, « €150 »). Non corrigé ici (hors périmètre de la mission).
  - Guide `t-shirt-personnalise-association-evenement` : « préférez 180 g/m² ou plus » (aucun t-shirt du catalogue ne fait 180 g/m²) et « 4 en express » sans la condition de stock.
  - Le guide de janvier « DTF, flocage ou sérigraphie » est à revoir : il doit suivre la décision sur le mot « flocage » et ne pas concurrencer `/flocage-t-shirt`.
  - La date limite de Noël (`orderBy`) ne compte pas le jour de plus d'un article sur commande : les pages renvoient au panier pour la date exacte.
- **À faire** : demander l'indexation des 4 adresses dans la Search Console ; relever les positions dans 4 à 6 semaines ; Google Ads : les requêtes « bonnet personnalisé » et « flocage t-shirt » peuvent pointer vers ces pages.

## 23/11/2026 : passage spécial Semrush (demandé par le gérant)
- **Voix du client** : `/api/insights?jours=90` répond (200), mais tout est vide : aucun avis, aucune question, aucun devis, aucun retour, aucune commande, aucune rupture. Le travail repose donc sur les données Semrush.
- **Classement** des 13 opportunités de `docs/ads-recalage-semrush.md` (section 8), plus 3 repérées dans les CSV : sweat personnalisé entreprise 480, cadeau client entreprise 590, polo personnalisé pas cher 480.
  - Méthode : volume × intention pro × faisabilité.
  - Résultat dans `docs/seo-calendrier.md` : plan détaillé de décembre à février (title, H1, mots-clés, URL, maillage).
- **Créé : page hub « Vêtements de travail personnalisés »**
  - Adresses : `/vetements-de-travail-personnalises` et `/en/custom-workwear`.
  - Requêtes visées : vetement de travail personnalisé 480, vêtement personnalisé entreprise 590, personnalisation et personnalisable 210 + 210, tenue de travail personnalisée 110.
  - Contenu : prix calculés depuis le catalogue, FAQ (7 questions), données structurées Service, FAQPage et fil d'Ariane.
  - Liens entrants : accueil, pied de page, fil d'Ariane des catégories, guides, pages villes, `llms.txt`, plan du site (FR et EN).
- **Enrichi : page haute visibilité**
  - Requêtes visées : gilet de sécurité personnalisé 720, gilet jaune personnalisé 590.
  - Title : « Gilet de sécurité et gilet jaune personnalisés ».
  - H1 : « Gilets de sécurité et vêtements haute visibilité personnalisés ».
  - Contenu ajouté : 5 sections (dont « gilet pour une association ou un événement »), tableau de prix calculé, 3 questions de FAQ.
  - Mécanisme réutilisable : `src/lib/categorySeo.ts`, en français uniquement. La version anglaise et le flux Shopping ne changent pas.
- **Corrigé** dans `llms.txt` : tailles de marquage alignées sur le code (dos et grand devant jusqu'à 27 × 27 cm). Ajout des sweats et des vestes.
- **Non réalisé (passage spécial)** : les contenus de novembre (guide « Commander avant Noël », bloc « dernière minute »). Pour 2026, c'est trop tard pour le référencement naturel, et les dates limites sont déjà affichées. Ils sont reportés à septembre-octobre 2027.
- **Reportés** (produit absent) : gilet sans manches (210), doudoune (210), bonnet (320). La page boulangerie (volume nul) est remplacée par la page Belgique en janvier.
- **À signaler au gérant** :
  - Grammages des t-shirts. `catalog.ts` indique Dogo 180 g/m² et Fox 160 g/m², alors que les fiches Roly affichées sur le site disent 165 et 150 g/m². Le texte de la catégorie t-shirts parle de « 180 g/m² et plus pour un t-shirt porté toute l'année ». À corriger avant le guide grammage de décembre.
  - Sur mobile, le lien panier de l'en-tête dépasse de 2 px sur toutes les pages. Ce défaut existait avant ce passage.
- **Ads** : l'URL finale du groupe « Vêtements de travail personnalisés » est à passer de `/` à `/vetements-de-travail-personnalises` après la mise en ligne.
- **Vérifié** :
  - `npx tsc --noEmit -p .` et `npm run build` passent.
  - Les pages FR et EN répondent en 200 (contrôle avec Playwright sur mobile et sur ordinateur).
  - Commit local, **non poussé** : le gérant regroupe les déploiements.

## Mise en place
- Plan annuel : docs/seo-calendrier.md. Cocon : docs/seo-cocon.md.
- En ligne : 10 guides, 6 catégories, 4 métiers, 14 pages locales, textile vierge, clubs et associations, notre atelier, réalisations, idées cadeaux.
