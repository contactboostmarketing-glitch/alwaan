# Suite de l'audit SEO du 19/12 : actions à faire dans Chrome

À coller dans une session Claude qui tourne sur l'ordinateur d'Ylies avec l'extension Claude in Chrome (application Claude Desktop, ou `claude --chrome` dans le dossier du dépôt). La session cloud ne peut pas piloter Chrome.

## Contexte

- Site : https://alwaan.fr (Next.js sur Netlify, boutique Shopify en headless). Société YCOM SAS, atelier à Haubourdin.
- Tout ce qui se corrige dans le code est en ligne depuis le commit 181f043 du 19/12 :
  - balisage Product complet (photos, livraison, retours, offre vierge) ;
  - prix HT/TTC ;
  - traductions EN ;
  - liens entre guides et produits ;
  - données Organization.
- Point clé pour Merchant Center : les photos venaient de static.gorfactory.es, dont le robots.txt bloque Google. Elles passent maintenant par `https://alwaan.fr/images/photo/...`. Le flux https://alwaan.fr/feeds/google.xml ne contient plus d'image fournisseur.
- Familles d'URL :
  - `/produits/` : 41 fiches, et `/en/products/` : 41 ;
  - `/vetements/<catégorie>` : 8 catégories ;
  - `/vetements-personnalises/<ville>` : 14 villes ;
  - `/metiers/` ;
  - `/guides/` ;
  - `/idees-cadeaux/` : 18 créations + occasions, et `/en/gift-ideas/` : 26 ;
  - landings `/textile-publicitaire`, `/textile-vierge`, `/vetements-de-travail-personnalises`.
- Suivi des événements :
  - GA4 : `view_item`, `add_to_cart`, `begin_checkout`, `generate_lead` (devis) ;
  - Google Ads AW-18590441820 : conversion d'achat sur `/merci` ;
  - Meta : mêmes événements.
- Livraison affichée sur le site : Colissimo 11,88 € TTC, point relais 5,88 € TTC, offerte dès 120 € HT. France et Belgique.
- Retours : articles personnalisés non repris ; vierges sous 14 jours, retour à la charge du client.

## Règles

- Ne jamais coller ni lire à voix haute un mot de passe, une clé ou un code ; ne jamais saisir de coordonnées bancaires.
- Ne rien acheter et ne passer aucune commande payante. Pour tester, utiliser un devis marqué « TEST ».
- Ne rien publier (avis, photo, logo, fiche) sans source et accord d'Ylies.
- Lecture et exports d'abord. Toute modification de réglage (Merchant Center, Ads, fiche Google) se demande à Ylies avant de cliquer.
- Les données restent privées : pas de capture d'écran envoyée ailleurs.

## À faire, par numéro du plan

### Search Console (propriété alwaan.fr)
- **Sitemap :** renvoyer `https://alwaan.fr/sitemap.xml` (220 URL) et noter la date de lecture.
- **Inspection d'URL :** inspecter `/produits/polo-pegaso`, puis cliquer « Tester l'URL en direct ». Vérifier que « Fiches marchand » et « Extraits de produits » sont valides : image, livraison et retours ne doivent plus être en avertissement. Demander l'indexation.
- **04, indexation par famille :** dans le rapport Pages, noter les pages indexées et non indexées, avec la raison, pour chaque famille d'URL ci-dessus.
- **11, données réelles :** dans le rapport Signaux web essentiels, noter les résultats mobile et ordinateur, ainsi que les groupes d'URL lentes. Faire la même chose dans PageSpeed Insights, partie « données réelles », pour `/assistant` et `/`.
- **24, titres :** dans le rapport Performances, sur les 28 derniers jours, exporter les pages avec leurs impressions, clics, taux de clic et position. Repérer celles qui ont beaucoup d'impressions, un taux de clic faible et une position entre 3 et 15 : ce sont les candidates à un nouveau titre.
- **25, langues :** relever les erreurs hreflang éventuelles et les pages anglaises qui reçoivent des impressions.
- **26, villes :** noter les clics, impressions et requêtes des 14 pages `/vetements-personnalises/`.
- **29, cadeaux :** noter les clics, impressions et requêtes des pages `/idees-cadeaux/` et `/en/gift-ideas/`.

### Merchant Center
- **06, flux :** relever le flux principal et lancer une nouvelle récupération du flux.
- Dans Produits puis Diagnostic, noter pour chaque motif de refus ou d'avertissement le nombre de produits concernés et un exemple.
- Vérifier que la livraison et les retours dans Merchant Center correspondent au site (montants ci-dessus). Ne rien modifier sans accord.

### Google Analytics 4 et Google Ads
- **05, bilan initial :** relever sur 28 jours et depuis l'ouverture :
  - sessions par canal ;
  - pages de destination ;
  - événements `generate_lead`, `begin_checkout`, `add_to_cart` ;
  - achats.
- **19, suivi de bout en bout :**
  1. Ouvrir alwaan.fr dans une fenêtre normale et accepter les cookies.
  2. Envoyer un devis marqué « TEST ».
  3. Vérifier que `generate_lead` apparaît dans GA4, en Temps réel ou dans DebugView.
  4. Dans Google Ads, vérifier l'état des conversions : achat et lead.
  5. Ne pas faire de commande payante. L'achat se vérifiera sur la première vraie commande.
- **30, investissements :** comparer les deux dernières périodes de 28 jours. Classer chaque action du plan en « conserver », « corriger » ou « abandonner ».

### Marque (27, 28)
- **Fiche d'établissement Google :** vérifier si l'atelier de Haubourdin peut avoir une fiche, en adresse affichée ou en zone desservie. La création et la validation (vidéo ou courrier) sont faites par Ylies.
- **Profils officiels :** relever les URL des profils alwaan qui existent vraiment (Instagram, Facebook, LinkedIn…). Ils seront ajoutés au balisage Organization (`sameAs`).
- **28, citations :** relever les domaines qui font déjà un lien vers alwaan.fr, dans Search Console, partie Liens.

## Rendu attendu

Si la session a le dépôt, écrire les chiffres dans `docs/audit-suivi-J0.md`, avec un tableau par numéro du plan, puis faire un commit. Sinon, les donner dans la conversation. Ensuite, revenir à la session de code avec ce fichier pour les actions 24, 26, 27 et 29 (titres, villes, sameAs, cadeaux), qui se font dans le code.
