# Journal SEO (tenu par l'agent seo-mensuel)

Entrée la plus récente en haut.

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
