# Journal acquisition payante alwaan.fr

Entrée la plus récente en haut. Pas de donnée personnelle ici. Stratégie de référence : `docs/ads-strategie.md`.

## Tests en cours
Aucun. Pas de test A/B avant d'avoir au moins 30 conversions par mois : janvier sert à apprendre des termes de recherche.

## Demandes en attente
État au 21/12/2026.

| Date | Pour | Demande | Priorité | État |
|---|---|---|---|---|
| 23/11/2026 | Informaticien | Conversion « Achat (serveur) » vers Google Ads depuis le webhook (gclid, valeur HT, n° de commande, virements compris, rétractations) ; pixel Shopify en secondaire | P0 | Fait le 23/11 (import planifié). Restent les rétractations (I8) et gbraid/wbraid (I3) : au 21/12, l'export ne contient toujours que le gclid (code inchangé depuis le 23/11) |
| 23/11/2026 | Informaticien | GA4 : identifiants + API secret, vérification des événements | P1 | Ouvert. Au 21/12, aucun identifiant GA4 dans le code publié |
| 23/11/2026 | Informaticien / gérant | Bannière de confidentialité Shopify active sur le checkout (FR, BE) ; pixel « Google Ads alwaan » connecté | P0 | Ouvert. Non vérifiable sans accès (C35) |
| 23/11/2026 | Informaticien | Conversion Stripe de secours : ajouter la valeur HT | P2 | Ouvert. Au 14/12, toujours sans valeur ; passée en P2, car c'est une action secondaire |
| 23/11/2026 | Informaticien + gérant | Achat test réel visible dans Google Ads, puis remboursement et rétractation | P0 | Reporté au 04/01 (C38 ; rappel programmé à 8 h 10) |
| 23/11/2026 | Informaticien | Flux : custom_label 2/3/4 (marge, saison, cible), taille valide, images sur alwaan.fr, Offer au prix du flux (lowPrice 14,40 contre 16,32), diffusion BE | P1 | Labels et Offer faits le 23/11. Images sur alwaan.fr faites le 19/12 (commit 181f043) : flux relu par Merchant le 20/12 à 00 h 07, puis 933 photos récupérées par Googlebot-Image, toutes en 200. Restent les tailles en plage (150 articles, I9) et la diffusion BE (non vérifiable sans accès) |
| 23/11/2026 | Informaticien | Micro-conversions : devis /devis, lien d'équipe, boutique club, clic WhatsApp | P1 | Ouvert. Au 21/12, toujours aucun événement sur /devis (le formulaire a été refait le 19/12, sans suivi) |
| 23/11/2026 | Informaticien | Pages : « Nouvelles tenues 2027 » (04/01), « Restauration printemps » (09/02) | P1 | « Nouvelles tenues » : remplacée par le bloc saison janvier de l'accueil (automatique dès le 26/12) et par la page hub. « Restauration printemps » : ouvert, brief au plus tard le 11/01 |
| 23/11/2026 | Gérant | Coût réel du marquage DTF et de la main-d'œuvre (hypothèses : 0,40 € / 1,50 € par zone, 1,00 € + 0,40 € par zone) ; port réel ; coûts Wizer et Barny ; tarifs Roly définitifs | — | Marquage reçu (≈ 2 € par zone). Restent le port réel, Wizer, Barny, les tarifs Roly et, depuis le 14/12, le coût du marquage du bonnet Rosmal |
| 23/11/2026 | Gérant | Part acceptable de la marge pour la pub (35 % proposé ; équilibre accepté pendant l'apprentissage déc.–janv.) | — | Validé le 23/11 |
| 23/11/2026 | Gérant | Validation écrite du budget de décembre : 630 € (30/11 → 03/01) | — | Validé le 23/11 (980 €), puis annulé le 29/11 : 0 € dépensé |
| 23/11/2026 | Gérant | Accord de principe pour créer le compte Meta Business (reciblage en janvier, 70 €) | — | Ouvert. Reformulé le 14/12 : compte, pixel et CAPI en février (0 € de média), reciblage proposé pour mars ; les 70 € de janvier ne seront pas dépensés |
| 23/11/2026 | Informaticien | I1 : ventes par utm_campaign / utm_content / utm_term, avec ou sans gclid (ROAS réel malgré le refus de consentement) | P0 | Fait (`parCampagne` dans les insights, vérifié le 14/12) |
| 23/11/2026 | Informaticien | I2 : fiche produit, « dès … la pièce » avec la quantité + prix à 1 pièce et paliers visibles sans interaction | P0 | Fait. Vérifié le 14/12 : « dès 3,50 € HT la pièce à partir de 100 pièces, logo compris · 6,00 € HT à l'unité » |
| 23/11/2026 | Informaticien | I3 bis : bandeau date limite de Noël sur les pages catégorie, métiers et villes jusqu'au 10/12 | P0 | Fait le 23/11 ; sans objet depuis le 10/12 |
| 23/11/2026 | Informaticien | I3 : colonnes GBRAID / WBRAID dans l'export des conversions (ou API) | P1 | Ouvert |
| 23/11/2026 | Informaticien | I4 : conversion secondaire « Demande de devis » + attribution jointe aux demandes de devis | P1 | Ouvert au 21/12. À faire avant le 04/01 si possible |
| 23/11/2026 | Informaticien | I6 à I11 : images via le CDN, page hub travail, rétractations, tailles, TVA B2B Belgique, réassurance (voir `docs/ads-audit-prelancement.md`) | P2 | I7 fait (page hub en ligne). I6 fait le 19/12 pour le flux et le balisage ; les vignettes « produits associés » des pages restent chez le fournisseur (I13). I8, I9, I10 et I11 ouverts |
| 23/11/2026 | Agent navigateur | Check-list C1 à C12 de `docs/ads-audit-prelancement.md` avant le 30/11 (campagnes en pause) | — | État inconnu, aucun retour : à confirmer par C23 |
| 23/11/2026 | Gérant | Décisions audit : budget décembre 800 ou 980 € ; seuils par groupe à 1,5 × CPA d'équilibre ; CPC Clubs 1,20 € ; « Maximiser la valeur » au lieu de « Maximiser les conversions » ; pixel Shopify déconnecté si la bannière n'est pas prête | — | Budget de décembre et CPC Clubs sans objet (le groupe Clubs est fusionné). Restent les seuils, « Maximiser la valeur », +15 % géographique et le pixel Shopify |
| 23/11/2026 | Agent navigateur | Check-list C13 à C22 de `docs/ads-recalage-semrush.md` (restructuration en 7 groupes, campagne Génériques à 3 €/j, nouveaux mots-clés, négatifs, annonces, règles), après C1 à C12 | — | État inconnu : à confirmer par C23 |
| 23/11/2026 | Gérant | Décisions recalage : 7 groupes + suppression de Local, Noël et Janvier ; option Noël par annonces ; Génériques 3 €/j (Search pro 27 €/j, total inchangé) ; CPC T-shirts 1,50 € ; polos 1,30 puis 1,50 € | — | Ouvert. L'option Noël est sans objet |
| 23/11/2026 | Agent SEO | 13 opportunités SEO (section 8 de `docs/ads-recalage-semrush.md`), en priorité la page hub vêtements de travail, la page HV « gilet de sécurité / gilet jaune » et la page polos « entreprise » | — | En cours : opportunités 1, 2, 3, 4, 5, 7 et 9 faites (journal SEO des 23/11, 29/11 et 07/12), plus les pages bonnet et flocage |
| 14/12/2026 | Agent navigateur / gérant | Check-list C23 à C38 de `docs/ads-lancement-janvier.md` : C23 à C34 avant le 23/12, C35 à C37 avant le 31/12, C38 le 04/01 | — | Ouvert. Aucun retour au 21/12 : **C23 à C34 sont dus mercredi 23/12** |
| 14/12/2026 | Gérant | Trois rapports Google Ads planifiés chaque lundi à 6 h (CSV, envoi à la boîte Gmail connectée) + notifications Merchant Center (C36) | — | Ouvert. Au 21/12, aucun rapport ni aucune notification dans la boîte Gmail connectée |
| 14/12/2026 | Gérant | Budget de janvier : plafond 40 €/j, dépense attendue ≈ 630 €, maximum ≈ 1 040 € (règles C32) ; 2 nouveaux groupes sans budget supplémentaire | — | Ouvert |
| 14/12/2026 | Gérant | Dates de réouverture de Roly et de l'atelier ; stock de départ (produits A, 841 €) commandé ? | — | Ouvert. Au 21/12, aucun stock saisi sur le site (`/api/stock` : `tracking: false`) |
| 14/12/2026 | Informaticien | Fermetures exceptionnelles de l'atelier et de Roly dans `delivery.ts` (seuls les jours fériés sont comptés) | P2 | Ouvert au 21/12 |
| 14/12/2026 | Gérant | Fuseau horaire de la boutique Shopify : America/New_York → Europe/Paris (les rapports Shopify sont décalés de 6 h) | P2 | Ouvert. Toujours America/New_York au 21/12 |
| 14/12/2026 | Gérant | Fiche `.claude/agents/ads-senior.md` à mettre à jour : livraison offerte dès 120 € HT (et non 150), Merchant 144 € TTC (et non 180), lancement au 04/01 | — | Fait pour la livraison (commit 3327642). La date de lancement n'y figure pas : elle reste dans ce journal |
| 21/12/2026 | Gérant | Fenêtre « −10 % sur votre 1re commande » (en ligne depuis le 19/12) : la garder ou la masquer pour les visiteurs venus des annonces (0 € de dépense, voir l'entrée du 21/12) | — | Ouvert. Recommandation : la garder en janvier et mesurer |
| 21/12/2026 | Informaticien | I12 : dans les insights, part des commandes payées avec un code promo et montant des remises, par source (google / cpc, autres) | P2 | Ouvert. Nécessaire pour le bilan de janvier |
| 21/12/2026 | Informaticien | I13 : route `/images/photo`, forcer `Content-Type: image/jpeg` (5 photos de la visière Wizer en `application/octet-stream`) ; balisage Product, photos du coloris de `?couleur=` ; vignettes « produits associés » servies par `/images/photo` | P3 | Ouvert. Sans effet sur l'approbation Merchant |

---

## 21/12/2026 : bilan de la semaine du 14/12, contrôle du flux après le passage des photos sur alwaan.fr

**Contexte**
- Routine hebdomadaire. Le lancement publicitaire reste fixé au lundi 04/01/2027 et le site reste ouvert aux commandes.
- En ligne depuis le 19/12 (commit 181f043) :
  - photos du flux et du balisage Product servies depuis `https://alwaan.fr/images/photo/…`, et non plus depuis static.gorfactory.es, dont le robots.txt bloque Google ;
  - balisage Product avec la livraison FR/BE et les retours ;
  - bandeau cookies rendu côté serveur, gtag.js chargé en lazyOnload.
- Aussi en ligne depuis le 19/12 (commit 4d5e637) : une fenêtre « −10 % sur votre 1re commande » qui s'ouvre à partir de la 2e page vue (voir plus bas).

**Données lues**
- Insights sur 7, 14 et 90 jours (réponse 200, saison « janvier ») : 0 commande, 0 avis, 0 question, 0 retour, 0 rupture. Le stock n'est pas suivi (`/api/stock` : `tracking: false`). Une seule demande de devis, le 19/12, marquée « TEST, à ignorer » : exclue.
- Shopify (ShopifyQL, lecture seule), semaine du 14/12 : 0 commande, 0 € de ventes, 1 session. Le fuseau de la boutique est toujours America/New_York.
- Flux Merchant (176 articles, 41 modèles) : toutes les images, tous les prix, toutes les disponibilités, comparés au balisage Product des 176 pages du flux.
- Netlify, journaux du 14 au 21/12 : lectures du flux par Merchant Center, passages de Googlebot-Image et d'AdsBot, pages vues.
- 25 URL du site utilisées ou citées par les annonces : statut, temps de réponse, prix « dès », livraison, express, Noël.
- Code : `Tracking.tsx`, `track.ts`, `CookieBanner.tsx`, `SignupNudge.tsx`, `pricing.ts`, `stockTypes.ts`, `delivery.ts`, `adsConversions.ts`, `images/photo/[file]/route.ts`, `feeds/google.xml/route.ts`.
- Gmail : aucun e-mail Google Ads ni Merchant Center depuis le 13/12 (pas de rapport planifié C36, pas de notification).
- **Pas d'accès** à Google Ads, Merchant Center, GA4, Search Console, Meta ni TikTok.
  - Aucun connecteur pour ces comptes dans la session.
  - Zapier propose une application Google Ads, mais elle n'est pas connectée.
  - L'extension Claude in Chrome ne fonctionne pas dans une session cloud.

**Chiffres**

| Semaine | Dépense Google Ads | Commandes payées | CA HT | CPA | ROAS | Marge estimée | Devis | Sessions Shopify |
|---|---|---|---|---|---|---|---|---|
| 14/12 → 20/12 | 0 € attendu (campagnes en veille jusqu'au 04/01, non vérifié) | 0 | 0 € | — | — | 0 € | 0 (1 test exclu) | 1 |
| Cumul depuis le 23/11 | 0 € (non vérifié) | 0 (commande test #1001 annulée, exclue) | 0 € | — | — | 0 € | 0 | — |

Trafic, d'après Netlify (pages HTML servies en 200 à des navigateurs) :
- France 248 et Belgique 34, contre 13 et 20 la semaine précédente. La hausse vient probablement des vérifications des audits du 19/12, que Netlify ne permet pas de séparer.
- 50 pages vues avec un référent www.google.com, contre aucune la semaine précédente. Ce sont probablement les premiers clics venus de Google (recherche ou fiches gratuites), à confirmer dans Search Console.

**Flux et balisage après le passage des photos sur alwaan.fr**

| Contrôle | Résultat |
|---|---|
| Hôte des images | Les 176 images principales et les 792 secondaires sont toutes sur `https://alwaan.fr/images/photo/…`. Le flux ne contient plus aucun lien vers static.gorfactory.es |
| Réponse des images | 176 images principales sur 176 en 200, en JPEG 600 × 600 (Google demande au moins 250 × 250 pour l'habillement). 792 secondaires sur 792 en 200. Cache de 30 jours côté navigateur et d'un an dans le cache durable Netlify. Le robots.txt d'alwaan.fr n'interdit pas `/images/` |
| Lecture par Google | Merchant Center (robot google-xrawler) lit le flux **chaque nuit à 00 h 07**, heure de Paris, en 200. Googlebot-Image n'avait jamais lu `/images/photo` avant la lecture du 20/12 à 00 h 07. Dans l'heure qui a suivi, il a récupéré **933 photos, toutes en 200**, puis 187 autres dans la nuit du 20 au 21/12 |
| Erreurs | 3 photos secondaires en erreur 500 le 21/12 vers 1 h (doudoune Finland femme, gilet HV Beta, sweat Montblanc). L'erreur était passagère : les 3 répondent en 200 au nouveau contrôle. 5 photos secondaires de la visière Wizer partent avec le type `application/octet-stream` au lieu de `image/jpeg` ; ce sont pourtant bien des JPEG (I13) |
| Prix | Sur les 176 articles, le prix du flux est identique au prix de l'`Offer` du balisage Product (TTC, 1 pièce, logo cœur). Aucun prix n'a changé depuis le 14/12 : Polo Pegaso 16,32 €, Mercury 7,20 €, Rosmal 9,48 €, Epsilon 66,00 € TTC |
| Disponibilité | 176 « in_stock » dans le flux et 176 « InStock » dans le balisage. C'est cohérent : sans stock saisi, tout est fabriqué à la commande en 7 jours ouvrés |
| Livraison (balisage) | Colissimo 11,88 € TTC et point relais 5,88 € TTC, France et Belgique. Préparation de 7 à 8 jours ouvrés, transport de 1 à 3 jours. Le seuil de gratuité (120 € HT) n'est pas balisé, ce qui est normal pour une offre à 1 pièce |
| Retours (balisage) | « Retour non accepté » (article personnalisé), France et Belgique. C'est identique à l'étiquette `personnalise` de Merchant Center |
| Restent ouverts | Tailles en plage sur 150 articles (I9). Le balisage montre les photos du coloris par défaut, quel que soit `?couleur=` : sur 135 articles, l'image du flux ne fait pas partie des images balisées de sa page. C'est sans effet sur l'approbation, à corriger plus tard (I13). Les vignettes « produits associés » des pages viennent toujours de static.gorfactory.es : c'est un sujet SEO, pas Merchant |

**Ce qu'on en conclut**
- Côté site, la cause probable des refus d'images est levée.
- Merchant a relu le flux et les photos le 20/12. Les refus « image » devraient disparaître d'ici le 23/12, puisque le réexamen prend au plus 3 jours ouvrés. À vérifier dans Diagnostics (C34).
- Shopping peut donc démarrer le 04/01 si des articles sont approuvés.

**Mesure**
- gtag.js en lazyOnload n'a aucun effet sur « Achat (serveur) », la conversion principale. Le gclid, le gbraid, le wbraid et les UTM sont lus par le code du site (`captureAttribution`), pas par gtag.js. Le seul effet, faible, porte sur la balise secondaire : un visiteur qui part avant le chargement de gtag.js n'a pas de cookie de clic Google.
- Avec le bandeau cookies rendu côté serveur, le refus par défaut et la mise à jour du consentement restent inchangés.
- La balise AW-18590441820 est bien dans le code publié. Elle est chargée par le JavaScript du site et n'apparaît donc pas dans le HTML initial.
- Toujours absents :
  - GA4 : aucun identifiant G- dans le code publié ;
  - événement sur le formulaire `/devis` (I4) ;
  - gbraid et wbraid dans l'export (I3) ;
  - rétractations (I8).

**Promesses : le site contre les annonces**
- Ces promesses n'ont pas changé et restent exactes :
  - livraison offerte dès 120 € HT ;
  - Polo Pegaso 13,60 € HT à l'unité, 12,00 € HT dès 30 ;
  - Casquette Mercury 6,00 € HT à l'unité, 3,50 € HT dès 100 ;
  - T-shirt Dogo 7,18 € HT dès 30 ;
  - bonnet Rosmal 7,90 € HT, 6,85 € dès 10, 5,93 € dès 30, 4,61 € dès 100 ;
  - t-shirt dès 5,40 € HT (30 pièces) sur `/textile-publicitaire`.
- Le rendu serveur affiche les prix en HT (mode Pro) par défaut.
- L'express n'est toujours pas proposé (`tracking: false`) et reste interdit en annonce.
- 23 URL d'annonces répondent en 200 (0,17 à 0,48 s). `/metiers` et `/vetements-personnalises` sont toujours en 404 et ne sont utilisées nulle part.
- Si le stock est saisi avant le 04/01, un article absent du stock prend 1 jour ouvré de plus (`ON_ORDER_PRINT_DAYS`). Il faudra alors vérifier que la fiche dit toujours « Expédié en 7 jours ouvrés », comme les annonces (ajouté à C38).

**Nouveau : la fenêtre −10 % pèse sur la marge**
- Fonctionnement :
  - depuis le 19/12, la fenêtre propose un code personnel de −10 %, envoyé par e-mail et valable 30 jours ;
  - elle s'ouvre à partir de la 2e page vue, après 40 s ou aux deux tiers de la page ;
  - elle est masquée sur les fiches produit, le panier, le devis, le lien d'équipe et l'assistant, mais **visible sur les catégories et les pages d'atterrissage des annonces** ;
  - elle est active (`/api/inscription` : `enabled: true`).
- Le code porte sur les articles et le marquage, et s'ajoute à la remise de quantité. Il ne se cumule ni avec la remise revendeur ni avec un bon d'achat (un seul avantage par commande).
- Effet sur une commande pro de 10 polos à 176 € HT : −17,60 € de marge, soit environ −23 %.
  - ROAS d'équilibre d'une commande avec code : d'environ 2,3 à environ 2,7.
  - ROAS cible (35 % de la marge) : d'environ 6,6 à environ 7,8.
- Sur la prévision médiane de janvier (CA d'environ 1 255 € HT), chaque tranche de 10 % de commandes avec le code coûte environ 12,50 € de marge.
- Les insights ne montrent pas la part des commandes avec code : demande I12.
- **Décision du gérant** (aucune dépense) : garder la fenêtre pour les visiteurs venus des annonces, ou la masquer pour eux (`utm_medium=cpc` ou gclid présent).
  - Ma recommandation : la garder en janvier. Elle peut aider les particuliers et elle collecte des e-mails.
  - On tranche fin janvier sur la part des commandes payantes avec code : au-delà de 50 % chez les pros sans hausse visible du taux de conversion, on la masque pour le trafic payant.

**Décisions prises**
- Aucune. Rien ne diffuse : il n'y a rien à couper ni à baisser, et ni la structure, ni les budgets, ni les annonces ne changent.

**Proposé, à valider (aucune dépense de plus)**
- Fenêtre −10 % sur le trafic payant : voir plus haut.
- Merchant : si des refus « image » restent au 23/12, demander un nouvel examen des articles concernés depuis Diagnostics, sans rien changer d'autre.

**Budgets**
- Décembre : 0 € dépensé.
- Janvier : inchangé et toujours en attente de confirmation. Plafond de 40 €/j, environ 630 € attendus, environ 1 040 € au maximum avec les règles C32.
- Meta et TikTok : 0 €.

**En attente du gérant**
- La section 7 de `docs/ads-lancement-janvier.md`, plus la décision sur la fenêtre −10 %.
- **Urgent** :
  - retour de C23 à C34 d'ici mercredi 23/12 (aucun retour à ce jour) ;
  - rapports du lundi (C36), pour que le bilan du 28/12 ait enfin les chiffres du compte ;
  - dates de réouverture de Roly et de l'atelier ;
  - stock A (841 €) : reçu ? Au 21/12, aucun stock n'est saisi sur le site.

**Apprentissages**
- En attendant l'accès à Merchant Center, les journaux Netlify montrent ce que Google lit (flux, photos, pages). À refaire chaque lundi.
- Merchant Center lit le flux à 00 h 07 : une correction mise en ligne avant minuit est prise en compte la nuit même.
- Les changements du site touchent aussi la rentabilité (fenêtre −10 %), pas seulement les promesses. Chaque routine relit les commits de la semaine.

**Prochaine étape**
- Mercredi 23/12 : C23 à C34, dont les Diagnostics Merchant (les refus d'images sont-ils levés ?), et C36.
- Lundi 28/12 : bilan de la semaine. C35 à C37 entre le 28 et le 31/12.
- Lundi 04/01 : lancement si les conditions de C38 sont réunies. 05/01 : préparation du printemps (saison du site dès le 16/02). Lundi 11/01 : 1er bilan. 14/01 : point d'étape. Brief « Restauration printemps » au plus tard le 11/01.

---

## 14/12/2026 : bilans des semaines du 30/11 et du 07/12, préparation du lancement du 04/01

**Contexte**
- Routine hebdomadaire.
- Le bilan du lundi 07/12 n'a pas pu être enregistré : la routine d'alors n'avait pas accès au dépôt. Les deux semaines sont couvertes ici.
- Lancement publicitaire repoussé au lundi 04/01/2027 (décision du 29/11). Le site reste ouvert aux commandes.

**Données lues**
- Insights sur 7, 14 et 90 jours (réponse 200, saison « noel ») : tout est vide (commandes, sources, `parCampagne`, avis, questions, devis, retours, ruptures).
- Shopify (connecteur en lecture seule, rapports ShopifyQL) : commandes et sessions par semaine depuis le 15/09.
- Netlify : journaux des 7 derniers jours (pays, référents, types de clients).
- Flux Merchant (176 articles) et 24 URL du site (titres, prix, promesses).
- Code : `delivery.ts`, `stockTypes.ts`, `adsConversions.ts`, `track.ts`, `merci/Conversion.tsx`, `seasons.ts`.
- Gmail connecté : recherche des notifications Google Ads et Merchant Center.
- Tâches programmées : les rappels du 04/01 (8 h 10) et du 14/01 (8 h 40) sont actifs.
- **Pas d'accès** à Google Ads, Merchant Center, GA4 ni Search Console : aucun connecteur dans la session. Zapier propose une application Google Ads, mais elle n'est pas connectée.

**Chiffres**

| Semaine | Dépense Google Ads | Commandes payées | CA HT | CPA | ROAS | Marge estimée | Devis | Sessions Shopify |
|---|---|---|---|---|---|---|---|---|
| 30/11 → 06/12 (bilan du 07/12) | 0 € attendu (campagnes non lancées, non vérifié) | 0 | 0 € | — | — | 0 € | 0 | 2 |
| 07/12 → 13/12 | 0 € attendu (non vérifié) | 0 | 0 € | — | — | 0 € | 0 | 1 |
| Cumul depuis le 23/11 | 0 € (980 € prévus avant le report) | 0 (commande test #1001 annulée, exclue) | 0 € | — | — | 0 € | 0 | — |

Trafic du 07 au 14/12 (Netlify, pages HTML servies en 200 à des navigateurs) : France 13, Belgique 20, aucun référent Google. Le reste vient de robots.

**Constats**
- **Pas de vente, parce qu'il n'y a pas de visiteurs.**
  - Le SEO est trop jeune : les pages datent du 23/11 au 07/12.
  - Les fiches gratuites Shopping n'apportent rien de visible ; l'état de Merchant est inconnu.
  - Le taux de conversion du site ne pourra être mesuré qu'avec le trafic payant.
- **Le site a changé depuis la préparation des annonces.**
  - Livraison offerte dès 120 € HT, alors que les annonces disent 150 €.
  - L'express n'est proposé que si tout le panier est en stock. Aucun stock n'étant saisi, il n'est jamais proposé.
  - Noël est terminé.
  - 3 nouvelles pages (bonnet, flocage, textile publicitaire) s'ajoutent à la page hub.
- **Flux** : 176 articles (+81), tous en stock, prix cohérents. Les tailles en plages et les images chez le fournisseur restent à corriger. Les vestes et polaires comptent 72 articles, dont 69 peu demandés.
- **Demandes techniques** : I1, I2 et I7 sont faites. I3, I4 et I5 (GA4) restent ouvertes : sans I4, les demandes de devis resteront invisibles en janvier.
- **Boîte Gmail connectée** : aucune notification Google Ads ni Merchant Center pour les comptes alwaan. Les deux seuls e-mails Google Ads (offre Performance Max, avoir de 400 €) concernent un autre numéro client (543-714-2764).
- **Rappel du 04/01** : il cite un groupe « flocage t-shirt ». Ce groupe est remplacé par les seules requêtes pros (section 5 de `docs/ads-lancement-janvier.md`).

**Décisions prises**

Ce sont des corrections de promesses et des baisses, autorisées sans validation. L'agent navigateur les applique ; les campagnes restent en pause.
- Titre et description : « Livraison offerte dès 120 € HT ».
- Express retiré de toutes les annonces (titres Polos et Sweats, description D2).
- Annonces et règles Noël supprimées.
- Annonces Janvier activées (la campagne est en veille, donc rien ne diffuse), avec une mise en veille programmée le 16/02.
- URL du groupe Vêtements de travail : la page hub.
- Shopping, Vestes et polaires : 0,30 € hors best-seller, au lieu de 0,50 €.
- Règles de plafond mensuel :
  - Search pro passe à 10 €/j au-delà de 650 € dans le mois ;
  - Shopping passe à 3 €/j au-delà de 200 €.
- Non achetés : « flocage tee shirt » générique, [bonnet personnalisé] et « flocage lille ».
- « Retouche du logo offerte » interdite en annonce tant que le site ne l'affiche pas.

**Proposé, à valider (sans budget supplémentaire)**
- Groupe Textile publicitaire, CPC 1,00 €.
- Groupe Bonnets entreprise, CPC 0,70 €, mis en veille le 01/03.
- Mots-clés flocage pros.
- Liens annexes et extension de prix pour le bonnet.
- Détail dans la check-list C23 à C38.

**Budgets**
- Décembre : 0 € dépensé.
- Janvier :
  - plafond de 40 €/j (règle du 04/01 validée le 23/11) ;
  - dépense attendue d'environ 630 €, maximum d'environ 1 040 € avec les règles ;
  - Meta : 0 € au lieu de 70 €.
- Prévision médiane : environ 10 commandes, CA d'environ 1 250 € HT, ROAS d'environ 2,0, marge nette d'environ −90 €. Prudent : environ −480 €. Ambitieux : environ +950 €.
- Au rythme attendu, le seuil des 400 € sans commande serait atteint vers le 22/01.

**En attente du gérant** : section 7 de `docs/ads-lancement-janvier.md` (budget de janvier, structure, CPC, seuils, enchères, zones, pixel, Roly et stock, Meta).

**Apprentissages**
- Sans publicité, alwaan.fr ne reçoit presque aucun visiteur : on ne pourra rien conclure sur l'offre ou le site avant les premiers clics payants.
- Les promesses du site changent vite (seuil de livraison, express) : chaque routine recontrôle les textes d'annonce contre le site.

**Prochaine étape**
- C23 (état des lieux) avant le 23/12.
- C35 à C37 entre le 28 et le 31/12.
- Le 04/01 : lancement si les conditions de C38 sont réunies.
- Lundi 11/01 : 1er bilan. 14/01 : point d'étape.
- Préparation du printemps (saison du site à partir du 16/02), dès le 04/01 : annonces étiquetées « Printemps » dans les groupes Tabliers professionnels et Polos entreprise.

---

## 29/11/2026 : lancement repoussé au lundi 04/01/2027 (décision du gérant)
- **Pas de publicité en décembre.** Les 3 campagnes (Marque, Search pro, Shopping) ne doivent pas diffuser avant le 04/01/2027 : date de début des campagnes mise au 04/01 (ou campagnes en pause jusque-là). Les éléments « Noël » (annonces, extensions, règle « Noël pro ») deviennent sans objet ; la règle du 21/12 (passage à 10 €/j) est à supprimer, celle du 04/01 6 h (30 € / 8 € / 2 €) est conservée.
- **Le site reste ouvert aux commandes** pendant le report (référencement naturel, fiches gratuites Google Shopping, réseau du gérant). L'express reste masqué tant qu'aucun stock n'est saisi.
- **Budget** : décembre 0 € (au lieu de 980 €) ; janvier 1 050 € et février 1 225 € inchangés, à confirmer au lancement. Les prévisions de `docs/ads-strategie.md` § 7 se décalent d'un mois (S1 = semaine du 04/01). On perd la saison de Noël mais on lance sur le pic des commandes de pros (janvier).
- **Rappels reprogrammés** : contrôle de lancement le 04/01/2027 à 8 h 10, point seuil d'arrêt le 14/01/2027 à 8 h 40 (400 € sans commande → pause hors marque).
- **Stock** (`docs/stock-plan.md`) : commander le stock de départ (produits A, 841 €) au plus tard le **lundi 14/12** pour une réception le 21/12, avant la fermeture de fin d'année de Roly (à confirmer) ; saisir le stock à réception.

## 23/11/2026 (nuit) : recalage sur les données Semrush

**Données lues (Semrush, environ 7 700 unités consommées sur ce passage, 40 150 restantes)** : volumes Belgique sur 36 mots-clés ; concurrents payants de maboutiquepro.com ; mots-clés achetés par th4.com, teamshirts.fr et vetementpro.com (30 chacun) ; variantes en requête large de « vetement de travail personnalisé », « polo entreprise », « gilet personnalisé », « logo entreprise vetement », « tablier personnalisé » ; volumes FR de 42 mots-clés candidats ; 10 textes d'annonces de maboutiquepro.com. Plus les données du coordinateur (57 mots-clés FR, annonceurs, maboutiquepro et graphywest). Bruts dans `docs/semrush/`.

**Constats**
- Groupes sans volume : Restauration (sauf tabliers pros), Clubs, Local Nord/BE, Noël pro, Janvier B2B. Ils n'auraient reçu aucun clic.
- Vraie demande pro ≈ 13 000 recherches/mois (FR + BE) :
  - HV ≈ 4 200 (gilet de sécurité 720, gilet jaune 590) ;
  - vêtements de travail personnalisés ≈ 2 600 ;
  - polos « entreprise » ≈ 2 400 ;
  - t-shirts entreprise et textile publicitaire ≈ 2 000 ;
  - tabliers pros ≈ 860 ; sweats et vestes ≈ 800.
- Belgique : demande pro faible (de 20 à 50 par terme), terme local « horeca ». Pas de groupe dédié.
- Génériques « vêtement de travail / vêtement pro » : achats de vêtements non marqués (vetementpro.com), à exclure en exact.
- « tablier personnalisé » (5 400) = cadeaux de particuliers, confirmé par les variantes (homme, photo, barbecue).
- La demande pro solvable ne consomme qu'environ **14 à 18 €/j** sur les 30 €/j de Search. Décembre réel probable ≈ 550 à 650 €.
- Concurrents :
  - maboutiquepro : « dès 1 pièce, sans frais fixes, imprimé en France » ;
  - graphywest : « N°1, dès 10 pièces » ;
  - th4 et teamshirts : marques concurrentes, transferts DTF, maillots.
  - Nos angles : maquette et prix en direct, lien d'équipe, sans frais de préparation, atelier à Haubourdin, devis PDF, express en 4 jours ouvrés (option).

**Décisions proposées (campagnes toujours en pause)**
- Search pro en 7 groupes ; Local, Noël et Janvier supprimés ; Noël et Janvier passent par des annonces étiquetées avec des règles.
- Campagne « Search – Génériques », en exact, plafonnée à 3 €/j : [polo personnalisé], [casquette personnalisée], [sweat personnalisé], [polaire personnalisée], [casquette logo].
- CPC max : HV 1,50 ; Vêtements de travail 1,40 ; Polos entreprise 1,30 ; T-shirts 1,50 (à valider) ; Sweats et vestes 1,50 ; Casquettes 0,90 ; Tabliers 0,90. Ces valeurs remplacent l'audit.
- Négatifs : sérigraphie, transferts, gilets hors sujet, polo automobile, sport, 18 marques concurrentes, vêtements de travail génériques en exact.

**Budgets validés** : inchangés. Le total Search reste à 30 €/j (27 + 3), et rien n'est dépensé.

**Prochaine étape** :
- validation du gérant (section 9 de `docs/ads-recalage-semrush.md`) ;
- l'agent navigateur applique C1 à C22 ;
- le 30/11 : activation et test de bout en bout ;
- après 7 jours : comparer les clics réels aux estimations de la section 6.

---

## 23/11/2026 (soir) : audit pré-lancement des campagnes Google Ads

**Données lues** : `docs/ads-campagnes-google.md` (décisions validées) ; état rapporté par l'agent navigateur (3 campagnes en pause, « Achat (serveur) » principale en import planifié, Merchant « compte pas encore configuré », extrait « Types », plus de ciblage par langue, brouillon à supprimer, bannière Shopify non confirmée) ; `src/lib/adsConversions.ts`, `track.ts`, `CookieBanner.tsx`, `QuoteForm.tsx`, `Configurator.tsx` ; flux relu (labels 2/3/4 présents, une seule valeur de marge par catégorie, tailles encore en plages) ; 16 pages d'atterrissage (200, 0,2 à 0,36 s ; accueil 0,75 s ; `/metiers` et `/vetements-personnalises` en 404).

**Marges recalculées** avec le coût réel du marquage (≈ 2 € par zone ; Mercury 1,12 € tout compris) : taux moyen ≈ 43 % ; ROAS d'équilibre ≈ 2,3, cible (35 %) ≈ 6,6. Casquettes de 57 à 65 % ; t-shirts Atomic à 50 pièces : 29 %.

**Constats principaux** (détail et check-list dans `docs/ads-audit-prelancement.md`)
- Mesure : le gclid n'est transmis qu'avec l'accord publicité, donc 30 à 45 % des ventes payantes sont attendues hors de « Achat (serveur) ». Correctif : suffixe UTM au niveau du compte + ventilation UTM dans les insights (I1). gbraid et wbraid ne sont pas exportés (I3). Aucun test de bout en bout : prévu le 30/11 avec une commande réelle utile.
- Mots-clés génériques à forte part de particuliers ([polo personnalisé], casquette personnalisée, tablier personnalisé, tablier logo, sweat personnalisé logo noël) : estimés à 30 à 40 % de la dépense Search pro en décembre, pour un ROAS d'environ 0,4.
- Négatif « 1 € » : risque de bloquer « 1 pièce ». À supprimer.
- Automatismes Google (recommandations auto, ressources générées, AI Max) à désactiver.
- Règle Noël : passer de 14 h à 12 h (exécution possible jusqu'à 1 h après l'heure prévue). Baisses de budget à automatiser par des règles.
- Prix d'annonce non visibles sur les pages (13,60 €, 5,50 €, 8,78 €) : à remplacer par des prix « dès … (quantité) » visibles. Fiche produit : « dès … la pièce » sans quantité (I2, promesse).
- Le groupe Noël pointe vers une page sans la date limite : URL → accueil.
- Shopping : bloqué par Merchant. Les étiquettes de marge n'ont qu'une valeur par catégorie, donc les « +20 % / −20 % » sont sans effet : enchères par catégorie à la place.
- Seuil « 60 € par groupe » trop serré : environ 50 % de chances de couper un groupe rentable à l'équilibre. Proposé : 1,5 × CPA d'équilibre par groupe ; le seuil de compte de 400 € reste inchangé.
- « Maximiser les conversions » favoriserait les petites commandes de particuliers. Proposé : « Maximiser la valeur de conversion », puis un ROAS cible de 250 % à partir de 30 conversions.
- Écart de budget de décembre : 800 € (fiche) contre 980 € (journal).

**Décisions prises (baisses autorisées, à appliquer par l'agent navigateur, campagnes toujours en pause)** :
- CPC max : Tenue 1,20 ; Polos 1,00 ; Restauration 1,00 ; Casquettes 0,70 ; Janvier 1,20 ; [polo personnalisé] et « casquette personnalisée » 0,55 ;
- pause de « tablier personnalisé » et « tablier logo » jusqu'au 15/01 ;
- enchères Shopping par catégorie (0,20 à 0,50 €) ;
- mobile −20 %, week-end −30 %, nuit exclue ;
- zones Nord, Pas-de-Calais, Hainaut et Bruxelles à +15 % (ajustement géographique à confirmer par le gérant, car c'est une hausse ciblée).

**En attente de validation du gérant** :
- budget de décembre, 800 ou 980 € ;
- seuils révisés ;
- CPC Clubs 1,20 € ;
- stratégie « Maximiser la valeur » ;
- +15 % géographique ;
- pixel Shopify déconnecté si la bannière n'est pas prête lundi.

**Impact estimé des correctifs (30/11 → 20/12)** : ROAS d'environ 1,45 à environ 1,85 ; marge nette d'environ −235 € à environ −115 €, soit environ +120 €.

**Budgets validés** : inchangés (rien n'est dépensé, campagnes en pause).

**Prochaine étape** :
- vérifier la check-list C1 à C12 ;
- le 30/11 : activation, puis test de bout en bout ;
- du 01 au 02/12 : contrôle de l'import ;
- le 04/12 : 1er bilan hebdomadaire.

---

## 23/11/2026 : premier passage (audit et stratégie de lancement)

**Données lues**
- Insights 90 j (depuis le 25/08) : saison `noel` ; 0 commande, 0 avis, 0 devis, 0 question, 0 rupture. La commande test #1001 (payée puis annulée) est exclue.
- Flux Merchant : 95 articles, 23 modèles, tous en stock. Prix TTC à 1 pièce avec logo cœur, cohérents avec `catalog.ts` (ex. Polo Pegaso 16,32 € TTC, Mercury 6,60 € TTC).
- Code : `catalog.ts`, `pricing.ts`, `seasons.ts`, `delivery.ts`, `Tracking.tsx`, `track.ts`, `conversions.ts`, webhook Shopify, pixel Shopify, `merci/Conversion.tsx`.
- Site : « Commandez avant le jeu. 10 déc. pour être livré au plus tard le 24 décembre ». Données structurées produit : AggregateOffer lowPrice 14,40 €.

**Constats**
- Mesure insuffisante pour dépenser. Checkout Shopify sur un autre domaine : le pixel n'a pas le gclid, il dépend du consentement côté Shopify, et les commandes par virement ne sont pas captées. Pas d'envoi serveur vers Google Ads. GA4 et Meta inactifs (variables absentes). Conversion Stripe sans valeur.
- Marge sur coûts variables d'environ 45 % (hypothèses DTF et main-d'œuvre non validées). ROAS d'équilibre 2,2, ROAS cible 6,3 (35 %). CPA max pour un panier pro de 10 pièces : 28 à 57 € ; pour un particulier à 1 ou 2 pièces : 3 à 6 €.

**Décisions (propositions, rien n'est activé)**
- Aucune dépense tant qu'un achat n'est pas visible côté serveur dans Google Ads.
- Le payant cible les pros et les clubs. Pas de Search « cadeau particulier ». Particuliers seulement via Shopping avec des enchères basses.
- Shopping standard plutôt que Performance Max au lancement (comparaison en mars, après 30 conversions).
- Campagne « Search – Marque alwaan » laissée **en pause** ; réactivation proposée à 2 €/j après validation.
- Annonces « Noël » limitées au 10/12, 14 h (date du site).

**Budgets proposés (à valider)**
- Décembre (30/11 → 03/01) : 630 € Google (marque 2 €/j, Search pro 15 €/j, Shopping 8 €/j, puis 10 €/j au total du 21/12 au 03/01).
- Janvier : 1 050 € (Google 980 €, Meta reciblage 70 € si pixel). Février : 1 225 € (Google 910 €, Meta 315 €). Total sur 12 semaines : 2 905 €.
- Prévisions sur 12 semaines : prudent −1 238 € de marge nette (seuils déclenchés, 1 785 € dépensés) ; médian −115 € (55 commandes, 6 200 € HT) ; ambitieux +5 108 € (116 commandes, 17 806 € HT).

**Budgets validés** : aucun.

**Seuils d'arrêt retenus** : 400 € cumulés sans commande payée → tout en pause sauf la marque ; groupe Search à 60 € sans commande ni devis → pause ; ROAS 14 j < 1,0 → budget −50 %.

**Apprentissages** : aucun pour l'instant (pas de données).

**Prochaine étape** : vérifier l'avancement des P0 et l'achat test ; contrôler les CPC estimés du Planificateur de mots-clés ; lancement possible le lundi 30/11 si tout est validé.

---

## 23/11/2026 (suite) : validations du gérant

**Validé par écrit par le gérant**
- Budgets du plan : décembre, janvier et février **validés**.
- **Décembre relevé** : Search pro à **30 €/j** (au lieu de 15 €/j). Budget de décembre recalculé :
  - du 30/11 au 20/12 (21 jours) : marque 2 €/j + Search pro 30 €/j + Shopping 8 €/j = 40 €/j, soit **840 €** ;
  - du 21/12 au 03/01 (14 jours) : 10 €/j au total, soit **140 €** ;
  - **total décembre ≈ 980 €** (au lieu de 630 €). Janvier 1 050 €, février 1 225 € inchangés. Total 12 semaines ≈ **3 255 €**.
- **Coût réel marquage** : environ **4 € HT** de main-d'œuvre + impression pour un **cœur + dos** (≈ 2 € par zone). Remplace les hypothèses DTF + main-d'œuvre de la section 2.1 (plus favorable sur les grands visuels).
- Casquette Mercury : coût réel **1,12 € HT avec marquage**.
- Part de la marge accordée à la pub : 35 % (cible), équilibre accepté pendant l'apprentissage de décembre.

**Mis en place sur le site (P0/P1, 23/11)**
- Conversion « Achat » côté serveur : chaque commande payée (carte ou virement pro reçu) enregistre gclid/gbraid/wbraid et la date de paiement. Fichier d'import planifié pour Google Ads : `/api/ads/conversions?k=…` (adresse complète : `GET /api/ads/conversions?url` avec la clé de synchro). Commandes annulées exclues automatiquement (webhook orders/cancelled).
- Flux Merchant : `custom_label_2` marge (haute / moyenne / basse), `custom_label_3` saison, `custom_label_4` cible (pro / mixte) ; description des casquettes avec le prix dégressif.
- Données structurées produit : `Offer` au prix TTC du flux (1 pièce, logo à l'emplacement par défaut), fin de l'écart avec Merchant Center.

**Reste à faire avant la première dépense (côté gérant, dans les comptes)**
- Google Ads : créer l'action « Achat (serveur) » (Importer > Clics, principale), passer « Achat » (pixel Shopify) en secondaire, programmer l'import quotidien depuis l'URL HTTPS.
- Shopify : activer la bannière de confidentialité (France, Belgique) et vérifier que le pixel « Google Ads alwaan » est « Connecté ».
- Achat test après clic sur annonce, puis vérification dans Google Ads (jusqu'à 24 h).
- Création des campagnes selon la section 6, réactivation de « Marque alwaan » à 2 €/j.

**Seuils d'arrêt** : inchangés (400 € sans commande → pause sauf marque ; 60 € par groupe sans commande ni devis → pause ; ROAS 14 j < 1,0 → −50 %). Avec 30 €/j sur le Search pro, le seuil de 400 € peut être atteint vers le 10/12 : point obligatoire à cette date.

**23/11 (fin de journée) : mesure serveur en place**
- Google Ads : action « Achat (serveur) » créée (principale, hors ligne, valeurs différentes, toutes les conversions) ; « Achat » (balise / pixel Shopify) passée en secondaire.
- Import planifié via le Gestionnaire de données : connexion HTTPS « alwaan - ventes (serveur) », fichier `/feeds/conversions/<clé>-ventes.csv`, chaque jour entre 3 h et 4 h (Paris). Colonnes : Google Click ID, Conversion Time (ISO avec fuseau), Conversion Value (HT), Conversion Currency, Order ID.
- Tant qu'il n'y a aucune vente issue d'une annonce, le fichier contient une ligne d'exemple au GCLID invalide (rejetée chaque jour, aucune conversion comptée) : avertissement normal.
- Campagne « Marque alwaan » toujours en pause. Reste : bannière de confidentialité Shopify, création des campagnes (section 6), lancement prévu le 30/11.

**23/11 (soir) : demandes P0 de l'audit réalisées sur le site**
- I1 : chaque commande enregistre ses UTM (source, medium, campagne, groupe = utm_content, mot-clé = utm_term). Insights : `commandes.parCampagne` (commandes, CA HT, avec / sans gclid). « google / cpc » compté en Google Ads même sans gclid. Suffixe d'URL finale à poser au niveau du compte : `utm_source=google&utm_medium=cpc&utm_campaign={campaignid}&utm_content={adgroupid}&utm_term={keyword}`.
- I2 : fiche produit « dès X € HT la pièce à partir de N pièces, logo compris · Y € HT à l'unité » (aussi dans le rendu serveur) ; tableau des paliers inchangé.
- I3 bis : bandeau « Noël : commandez avant le … pour être livré au plus tard le 24 décembre » sur les pages produits, catégories, métiers et villes (FR et EN), calculé à la date du jour ; disparaît après la date limite.
- En attente du gérant : budget de décembre (800 € recommandé ou 980 €), seuils par groupe, hausses CPC Clubs / zones Nord-Belgique, bannière cookies Shopify.

**23/11 (nuit) : décisions finales avant lancement**
- Budget de décembre **980 €** retenu par le gérant : 40 €/j du 30/11 au 20/12 (Search pro 30 €, Shopping 8 €, Marque 2 €), pas de baisse le 11/12.
- Règles automatiques (exécution unique, e-mail à chaque exécution) : 21/12 0 h → 6 € / 3 € / 1 € (10 €/j) ; 04/01 6 h → 30 € / 8 € / 2 €.
- Point de contrôle obligatoire le **10/12** : à 40 €/j, le seuil de 400 € sans commande payée peut être atteint ce jour-là.
- Livraison : point relais Mondial Relay 4,90 € HT (5,88 € TTC dans Merchant, prix le plus bas affiché par Shopping), domicile 9,90 € HT, offerts dès 150 € HT, France et Belgique. Expédition depuis l'atelier, 121 rue Léon Gambetta, Haubourdin (Sendcloud).

**23/11 (nuit) : décisions prix du gérant après l'audit concurrents**
- Casquettes : Mercury 6,00 € HT tout compris (logo face) → 5,20 (10+) → 4,50 (30+) → 4,00 (50+) → **3,50 € dès 100** ; Wizer et Barny en proportion. **Annonces à mettre à jour** : « Casquette dès 3,50 € HT, 100 pcs » / « Casquette + logo 6 € HT » (et extension de prix 3,50 €).
- Parka HV Epsilon : 50 € HT le vêtement (55 € HT avec logo cœur).
- Retouche du logo par le graphiste : **offerte** (argument d'annonce possible : « Retouche du logo offerte »).
- Livraison offerte dès **120 € HT** (Merchant : seuil 144 € TTC ; Shopify : règles 119,99 / 120).
- Téléphone affiché : 06 08 89 72 82, du lundi au vendredi 9 h 30 – 18 h (extension d'appel possible aux mêmes horaires).
- Palier 100 pièces : non retenu (prix actuels conservés).
