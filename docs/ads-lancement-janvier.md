# Lancement Google Ads du lundi 04/01/2027 : ce qui doit être prêt

Compte Google Ads 251-489-2270 · Merchant Center 5915162698 · préparé le 14/12/2026 · campagnes **en pause** jusqu'au 04/01.

Ce document complète les deux check-lists précédentes, qui restent la référence pour la structure :
- `docs/ads-audit-prelancement.md` (C1 à C12) ;
- `docs/ads-recalage-semrush.md` (C13 à C22).

Il ajoute ce qui a changé depuis : le site, les prix, les nouvelles pages et le report du lancement. Il contient la check-list **C23 à C38** pour le gérant ou son agent navigateur. Rien n'est activé et aucun budget n'est augmenté.

> **Mise à jour du 21/12** (détail dans `docs/ads-journal.md`, entrée du 21/12)
> - **Photos du flux corrigées.** Depuis le 19/12, elles sont servies par alwaan.fr. Merchant Center a relu le flux le 20/12 à 00 h 07 et Google a récupéré 933 photos, toutes en 200. Prix et disponibilité concordent avec le balisage Product sur les 176 articles. C34 : les refus « image » doivent avoir disparu au 23/12, sinon il faut demander un nouvel examen.
> - **Toujours aucun retour sur C23 à C34**, qui sont dus mercredi 23/12. Au 21/12 : aucun rapport Google Ads dans la boîte Gmail (C36) et aucun stock saisi sur le site.
> - **Fenêtre « −10 % sur votre 1re commande »** en ligne depuis le 19/12, y compris sur les pages d'atterrissage des annonces. Le ROAS d'équilibre d'une commande avec code passe d'environ 2,3 à environ 2,7. Nouvelle décision 10 (section 7).
> - Ajout à C38 : si le stock est saisi, vérifier que le délai affiché tient toujours « Expédié en 7 jours ouvrés ».

---

## 0. En bref

1. **Aucune vente, presque aucun visiteur.** Du 30/11 au 13/12 : 0 commande, 0 devis, 0 question (insights et Shopify).
   - Sur les 7 derniers jours, Netlify compte **13 pages vues depuis la France et 20 depuis la Belgique** (navigateurs, réponses 200).
   - Aucun référent Google n'apparaît parmi les sources.
   - Le zéro vente vient de l'absence de trafic, pas de la conversion. Le 04/01, les annonces seront la première vraie source de visites, et le taux de conversion du site est encore inconnu.
2. **Quatre corrections d'annonces sont obligatoires avant le 04/01.** Ces promesses ne correspondent plus au site :
   - livraison offerte dès **120 € HT** (et non plus 150) ;
   - **aucune mention de l'express** : il n'est proposé que si tout le panier est en stock, et aucun stock n'est saisi ;
   - **suppression des annonces Noël** ;
   - pas de « retouche du logo offerte » (absente du site).
3. **Trois pages récentes à brancher** :
   - `/vetements-de-travail-personnalises` devient l'URL du groupe Vêtements de travail, à la place de l'accueil ;
   - `/textile-publicitaire` : nouveau groupe, environ 1 040 recherches par mois ;
   - `/bonnet-personnalise` : petit groupe pro, pour la saison, jusqu'à fin février.
   - `/flocage-t-shirt` : uniquement pour les requêtes « entreprise » ou « professionnel » (environ 180 par mois). **On n'achète pas** le générique « flocage tee shirt » (4 400 par mois) : ce sont des particuliers qui commandent 1 ou 2 t-shirts, ce qui n'est pas rentable en payant.
4. **Janvier** :
   - plafond de 40 €/j (règle du 04/01) ;
   - dépense attendue d'environ **630 €**, car la demande pro limite la dépense ;
   - deux règles de baisse automatique ramènent le maximum possible à environ **1 040 €** ;
   - scénario médian : environ 10 commandes, ROAS d'environ 2,0, marge nette d'environ −90 € ;
   - au rythme attendu, le seuil « 400 € sans commande » serait atteint vers le **22/01**.
5. **Ce qu'on ne sait pas, faute d'accès aux comptes** : si C1 à C22 ont été faites, si une campagne a dépensé, et l'état de Merchant Center. La check-list commence donc par cet état des lieux (C23).

---

## 1. État au 14/12 : ce qui a été vérifié

| Élément | Constat | Conséquence pour le 04/01 |
|---|---|---|
| Ventes et voix du client | Insights sur 7, 14 et 90 jours (réponse 200) : aucune commande, aucun devis, aucune question, aucun avis, aucun retour, aucune rupture (stock non suivi). Shopify : 1 seule commande sur la période, la commande test #1001 du 23/11, annulée (total net 0 €). | Aucune donnée client pour guider les enchères : on démarre sur les hypothèses. |
| Trafic du site | Netlify, du 07 au 14/12, pages HTML servies (200) à des navigateurs : France 13, Belgique 20 (dont probablement des visites internes). Le reste vient de robots (Inde, États-Unis, Royaume-Uni…). Aucun référent google.* parmi les sources. Shopify : 2 sessions la semaine du 30/11, 1 la semaine du 07/12 (site headless, donc surtout des passages au paiement). | Le référencement naturel et les fiches gratuites n'apportent encore rien de visible. Le payant sera la seule source de trafic en janvier. |
| Mesure | Balise AW-18590441820 sur toutes les pages. GA4 et pixel Meta absents. Ventes par UTM dans les insights (`parCampagne`) : en place. Export des conversions : gclid seul, sans gbraid ni wbraid. Conversion Stripe de secours sans valeur. Formulaire `/devis` sans événement. | « Achat (serveur) » fonctionne pour les ventes avec gclid. Les demandes de devis B2B resteront invisibles (I4). |
| Flux Merchant | 176 articles (41 modèles) contre 95 au 23/11 : arrivée des bonnets, doudounes, gilets et softshells. Tous « in_stock » (valeur fixe du flux). Prix TTC à 1 pièce avec logo cœur, cohérents avec le site : Polo Pegaso 16,32 €, Casquette Mercury 7,20 € (6,00 € HT), Bonnet Rosmal 9,48 € (7,90 € HT), Parka Epsilon 66,00 € (55,00 € HT). Étiquettes 0 à 4 présentes. Tailles encore en plages sur 150 articles ; 176 images encore hébergées chez le fournisseur. « Vestes et polaires » = 72 articles (41 % du flux), dont 69 hors best-seller. | 81 nouveaux articles à faire examiner (jusqu'à 3 jours ouvrés) **avant les fêtes**. Enchère Shopping à baisser sur les vestes peu demandées (C33). |
| Pages d'atterrissage | 22 URL utilisées par les annonces répondent en 200 (0,08 à 0,58 s ; `/textile-publicitaire` 3,5 s au premier appel, puis 0,09 s). `/metiers` et `/vetements-personnalises` sont toujours en 404. | Ne les utiliser nulle part (inchangé). |
| Prix « dès » | Fiche produit : « dès 3,50 € HT la pièce à partir de 100 pièces, logo compris · 6,00 € HT à l'unité » (demande I2 faite). Pages catégorie : « dès … € HT dès N pièces ». | Les titres « Casquette dès 3,50 € HT, 100 pcs » et « Polos dès 12 € HT (30 pièces) » restent exacts. |
| Express | `expressOk` exige un stock saisi et que tout le panier soit en stock. Aucun stock n'étant saisi, l'option n'est proposée à personne. | Retirer l'express de toutes les annonces (C25). |
| Livraison | Site : « Livraison offerte dès 120 € HT », point relais 4,90 € HT, domicile 9,90 € HT. | Titre commun et description n° 7 à corriger. Seuil Merchant à vérifier : 144 € TTC (C34). |
| Délais | `delivery.ts` compte les jours fériés (25/12, 01/01…), mais pas une fermeture de l'atelier ou de Roly. | Si Roly rouvre après le 04/01, le délai de 7 jours ouvrés n'a plus de marge pour les articles hors stock (C38). |
| Rappels programmés | 04/01 à 8 h 10 (contrôle de lancement) et 14/01 à 8 h 40 (point seuil) : actifs. | Rien à faire. |
| Boîte Gmail connectée | Aucun e-mail Google Ads ou Merchant Center pour 251-489-2270 ou 5915162698 depuis le 22/11 (règles, facturation, refus). Les deux seuls e-mails Google Ads (offre « Performance Max » et avoir de 400 €) concernent un autre numéro client (543-714-2764). | Les notifications du compte alwaan n'arrivent pas dans une boîte lue, ou il n'y en a pas eu : à vérifier (C23). |

---

## 2. Ce qui change par rapport aux check-lists C1 à C22

| Point | Prévu jusqu'ici | Maintenant | Pourquoi |
|---|---|---|---|
| Livraison offerte | « Livraison offerte dès 150 € HT » (titre commun, description n° 7) | « … dès **120 € HT** » | Le site affiche 120 € HT depuis le 29/11 |
| Express | « Express : 4 j ouvrés (option) » (Polos, Sweats et vestes) ; « Option express. » (D2) | Retiré. Titres de remplacement : « Polo Pegaso du S au 5XL », « Sweats à capuche ou zippés » ; nouvelle D2 sans l'express | L'option n'est pas proposée sans stock saisi. Même avec du stock, elle ne vaudrait que pour les paniers entièrement en stock : on ne la remettra en annonce qu'en ciblant des produits en stock |
| Noël | Annonces étiquetées « Noël » ; règles des 10, 11 et 21/12 | Annonces et règles supprimées | Date limite passée ; lancement au 04/01 |
| Annonces Janvier | En veille, activées par une règle le 04/01 à 6 h | Activées dès maintenant (la campagne est en veille, donc rien ne diffuse). Nouvelle règle de mise en veille le **16/02/2027 à 00:00** | Une règle de moins le jour J. Le site passe en saison « printemps » le 16/02 |
| Groupe Vêtements de travail | URL finale `/` | `/vetements-de-travail-personnalises` | Page hub en ligne depuis le 23/11 : plus pertinente que l'accueil (meilleur niveau de qualité, meilleure conversion) |
| « textile publicitaire », « vêtement publicitaire » | Groupe T-shirts entreprise et associations, URL t-shirts | Nouveau groupe **Textile publicitaire**, URL `/textile-publicitaire` | Page dédiée en ligne depuis le 07/12 ; titres qui reprennent la requête |
| Flocage | Seulement « flocage tee shirt entreprise » (URL t-shirts) | Requêtes pros ajoutées, URL `/flocage-t-shirt` ; génériques non achetés | Page dédiée en ligne depuis le 29/11 ; voir section 5 |
| Bonnets | Rien | Petit groupe **Bonnets entreprise**, CPC 0,70 €, fin le 01/03 | Page dédiée en ligne ; janvier et février sont le pic de la saison |
| Shopping, Vestes et polaires | 0,50 € pour toute la famille | 0,50 € pour la Softshell Nebraska (best-seller), **0,30 €** pour les 69 autres articles | 15 modèles peu demandés (doudounes, gilets) ; en janvier, acheteurs des soldes à 1 pièce (environ 15 € de marge) |
| Règle du 04/01 à 6 h | 30 € / 8 € / 2 € (règle validée le 23/11) | 27 € / 3 € / 8 € / 2 € si la campagne Génériques existe et est validée, sinon 30 € / 8 € / 2 € | Total inchangé, 40 €/j |
| Plafond mensuel | Aucun | Deux règles de baisse (C32) | Empêcher que janvier dépasse le budget validé |
| « Retouche du logo offerte » | Argument possible (23/11) | **Interdit** tant que le site ne l'affiche pas | Promesse absente du site |

---

## 3. Check-list C23 à C38 (gérant ou agent navigateur)

Libellés de l'interface en français, qui peuvent varier légèrement. **Ne rien activer avant le 04/01.**

**Échéances**
- C23 à C34 **avant le mercredi 23/12** : l'examen des nouveaux articles Merchant peut prendre 3 jours ouvrés, et les fêtes ralentissent tout.
- C35 à C37 **entre le 28 et le 31/12**.
- C38 le **lundi 04/01**.

**C23. État des lieux (à me renvoyer : c'est ce qui manque le plus)**
- [ ] Campagnes > période « 23/11/2026 – aujourd'hui » : la colonne **Coût** est à 0,00 € pour toutes les campagnes. Noter l'état de chaque campagne (En veille, ou date de début).
- [ ] Faire une capture de l'arborescence (campagnes, groupes, mots-clés) et répondre à deux questions :
  - la structure en 7 groupes (C13 à C16) est-elle en place ?
  - la campagne « Search – Génériques » (C17) existe-elle ?
- [ ] Pour C1 à C22 : dire ce qui est fait et ce qui ne l'est pas.
- [ ] Administrateur > **Facturation** : moyen de paiement valide au moins jusqu'à fin février ; aucun prélèvement depuis le 23/11.
- [ ] Facturation > **Promotions** : noter toute offre d'avoir (montant, condition, date limite).
  - Ne rien activer qui impose une nouvelle campagne (par exemple Performance Max).
  - Me transmettre les conditions : je chiffre, le gérant décide.
- [ ] Administrateur > **Validation de l'annonceur** : statut « Validé ». Sinon, faire les étapes **maintenant** : un délai dépassé peut bloquer la diffusion le 04/01.
- [ ] Administrateur > Préférences de notification : les e-mails « Règles », « Facturation » et « Règles publicitaires / refus » doivent arriver dans une boîte réellement lue.

**C24. Nettoyage de Noël et des règles**
- [ ] Annonces > filtre « Titre contient Noël », puis « Description contient Noël » : **supprimer** chaque annonce trouvée (étiquette « Noël »).
- [ ] Éléments (accroches, extraits, liens annexes) : rien ne doit mentionner Noël ou le 10/12.
- [ ] Outils > Actions groupées > **Règles** : **supprimer** les règles suivantes, si elles existent :
  - « Mettre en veille … Noël » (10/12) ;
  - « Budget 11/12 » ;
  - « Budget fêtes 21/12 » ;
  - « Activer le groupe d'annonces Janvier B2B » ;
  - « Activer les annonces » (étiquette Janvier).
- [ ] Garder la règle « **Budget janvier 04/01** » et vérifier : une seule exécution, le **04/01/2027 à 06:00**, avec ces budgets :
  - Search pro **27 €**, Génériques **3 €**, Shopping **8 €**, Marque **2 €** ;
  - si la campagne Génériques n'existe pas ou n'est pas validée : Search pro **30 €**, Shopping **8 €**, Marque **2 €**.
- [ ] Les budgets actuels peuvent rester tels quels, puisque les campagnes sont en veille : la règle du 04/01 les remet au bon niveau.

**C25. Annonces : promesses à corriger (Search pro et Génériques)**
- [ ] Dans chaque annonce, remplacer le titre « Livraison offerte dès 150 € HT » par **« Livraison offerte dès 120 € HT »** (30 caractères).
- [ ] Description n° 7, si elle est utilisée : « Livraison offerte dès 120 € HT. Une question ? Notre atelier répond sur WhatsApp. » (81 caractères).
- [ ] Polos entreprise : remplacer « Express : 4 j ouvrés (option) » par **« Polo Pegaso du S au 5XL »** (23).
- [ ] Sweats et vestes entreprise : remplacer « Express : 4 j ouvrés (option) » par **« Sweats à capuche ou zippés »** (26).
- [ ] Description commune D2 : **« Imprimé en DTF dans notre atelier du Nord, expédié en 7 jours ouvrés. France et Belgique. »** (89).
- [ ] T-shirts entreprise et associations : remplacer le titre « Textile publicitaire à logo » par **« Flocage t-shirt entreprise »** (26). Le textile publicitaire passe dans son groupe (C27).
- [ ] Chercher « express », « 150 € », « Noël » et « retouche » dans Annonces et dans Éléments : il ne doit plus rien en rester.
- [ ] Annonces « Janvier » (Vêtements de travail, Polos entreprise, Haute visibilité) : **les activer maintenant**. La campagne est en veille, donc rien ne diffuse.
- [ ] Nouvelle règle « Mettre en veille les annonces », étiquette Janvier, une seule exécution le **16/02/2027 à 00:00**.

**C26. URL finales**
- [ ] Groupe **Vêtements de travail personnalisés** : URL finale de toutes les annonces, y compris l'annonce Janvier → `https://alwaan.fr/vetements-de-travail-personnalises`.
  - Le mot-clé « chemise personnalisée entreprise » garde son URL `/vetements/chemises-personnalisees`.
- [ ] Bouton « Tester » sur chaque URL modifiée : la page s'ouvre en 200 avec le suffixe UTM.

**C27. Nouveau groupe « Textile publicitaire »** (campagne Search – Pro métiers × produit, qui reste en veille)
- [ ] CPC max du groupe **1,00 €** ; URL finale `https://alwaan.fr/textile-publicitaire`.
- [ ] Mots-clés (expression) :
  - "textile publicitaire" (CPC du mot-clé 1,00 €) ;
  - "vêtement publicitaire" (0,90 €) ;
  - "textile publicitaire personnalisé" ;
  - "vêtement publicitaire personnalisé".
- [ ] **Supprimer** "textile publicitaire" et "vêtement publicitaire" du groupe T-shirts entreprise et associations, pour éviter les doublons.
- [ ] Annonce responsive, aucun titre épinglé :
  - les 10 titres communs ;
  - 5 titres propres : « Textile publicitaire à logo » (27), « Vêtements publicitaires à logo » (30), « Salons, événements, équipes » (27), « T-shirt dès 5,40 € HT (30 pcs) » (30, prix affiché sur la page), « Tenues de salon à votre logo » (28) ;
  - descriptions : D1, D2, « T-shirts, polos, sweats, casquettes et bonnets à votre logo pour salons et événements. » (86) et « Prix calculé en direct selon la quantité, maquette validée avant impression. Dès 1 pièce. » (89).

**C28. Nouveau groupe « Bonnets entreprise »** (même campagne, en veille)
- [ ] CPC max **0,70 €** ; URL finale `https://alwaan.fr/bonnet-personnalise`.
- [ ] Mots-clés (expression) : "bonnet personnalisé logo", "bonnet personnalisé entreprise", "bonnet logo entreprise".
- [ ] **Pas** de [bonnet personnalisé] ni de « bonnet personnalisable » : ce sont surtout des particuliers, et un bonnet seul rapporte environ 4 € de marge.
- [ ] Annonce responsive :
  - les titres communs **sauf** « Marquage -40 % dès 30 pièces » (les bonnets ont leur propre grille de prix) ;
  - 5 titres propres : « Bonnet personnalisé à logo » (26), « Bonnet logo entreprise » (22), « Bonnet 7,90 € HT, logo compris » (30), « Bonnet dès 4,61 € HT, 100 pcs » (29), « Bonnet à revers, double couche » (30) ;
  - descriptions : D1, D2, « Bonnet à revers double couche, taille unique, votre logo imprimé. Dès 1 pièce. » (78) et « Logo compris : 7,90 € HT l'unité, 6,85 € dès 10, 5,93 € dès 30 pièces. » (70).
  - Tous ces prix sont affichés sur `/bonnet-personnalise`.
- [ ] Règle « Mettre en veille le groupe d'annonces Bonnets entreprise », une seule exécution le **01/03/2027 à 00:00** (fin de saison).

**C29. Flocage (requêtes pros uniquement)**
- [ ] T-shirts entreprise et associations :
  - mot-clé existant "flocage tee shirt entreprise" : URL finale du mot-clé → `https://alwaan.fr/flocage-t-shirt` ;
  - ajouter "flocage tee shirt professionnel" et "flocage tee shirt pour entreprise", avec la même URL de mot-clé.
- [ ] Polos entreprise : ajouter "polo flocage entreprise".
- [ ] Vêtements de travail personnalisés : ajouter "flocage vêtement entreprise".
- [ ] **Ne pas acheter** "flocage tee shirt", "tee shirt flocage", "flocage sur t-shirt", "flocage tshirt", "flocage textile" ni "flocage lille" (voir section 5).

**C30. Éléments (extensions)**
- [ ] Liens annexes à ajouter (texte ≤ 25, descriptions ≤ 35, longueurs vérifiées) :
  - « Vêtements de travail » → `/vetements-de-travail-personnalises` (« Polos, gilets, vestes à votre logo » / « Prix et maquette affichés en direct ») ;
  - « Textile publicitaire » → `/textile-publicitaire` (« Salons, événements, équipes » / « T-shirts, polos et casquettes ») ;
  - « Bonnets à votre logo » → `/bonnet-personnalise` (« Logo compris, dès 1 pièce » / « 7,90 € HT l'unité, logo compris »), avec une **date de fin au 28/02/2027**.
- [ ] Prix (« À partir de ») : ajouter **Bonnet Rosmal 4,61 €**, « HT, logo inclus, 100 pcs », vers `https://alwaan.fr/produits/bonnet-rosmal`.
- [ ] Vérifier que les trois prix existants sont toujours exacts au 14/12 : Polo Pegaso 12,00 €, Casquette Mercury 3,50 €, T-shirt Dogo 7,18 €.
- [ ] Accroches : aucune mention de l'express, de Noël, de « 150 € » ou de la retouche de logo.

**C31. Négatifs** (liste « Négatifs alwaan », correspondance expression)
- [ ] Ajouter : crochet, tricot, laine, pompon, bain, bonnet de noël, bonnet noel, velours, thermocollant, fer à repasser.
  - Bonnets faits main, bonnets de bain, bonnets de Noël ; flocage velours ou thermocollant à faire soi-même.
- [ ] Vérifier que « 1 € » et « pas cher 1 » ont bien été supprimés (C7) : ils bloqueraient « dès 1 pièce ».

**C32. Règles de sécurité budgétaire** (baisses automatiques, autorisées sans validation)
- [ ] « Plafond mensuel Search pro » : Règle de campagne > Modifier les budgets.
  - Campagne Search – Pro métiers × produit, **définir le budget sur 10 €**.
  - Condition : « Coût ≥ 650 € » sur la période « Ce mois-ci ».
  - Fréquence : **tous les jours à 06:00**.
- [ ] « Plafond mensuel Shopping » : Shopping standard – Catalogue, **budget 3 €** si « Coût ≥ 200 € » (Ce mois-ci), tous les jours à 06:00.
- [ ] Notification par e-mail à chaque exécution.
- [ ] Effet : même si toutes les campagnes dépensaient leur budget chaque jour, janvier resterait à environ 1 040 € (Search pro environ 690 €, Génériques 84 €, Shopping environ 210 €, Marque 56 €). Une remontée après déclenchement se demande au gérant.

**C33. Shopping standard – Catalogue**
- [ ] Groupe de produits « Vestes et polaires » : subdiviser par **Étiquette personnalisée 1** :
  - « best-seller » : **0,50 €** (Softshell Nebraska) ;
  - « Tout le reste » : **0,30 €** (69 articles).
- [ ] Autres familles : enchères de C10 inchangées. Casquettes à 0,30 € couvre aussi les 4 bonnets du flux.
- [ ] La campagne reste en veille ; elle ne s'active que si Merchant a des articles approuvés (C38).

**C34. Merchant Center (5915162698)**
- [ ] Accueil : le compte est-il « configuré » (C11) ? Sinon, noter l'étape bloquante et me la transmettre.
- [ ] Produits > **Diagnostics** :
  - nombre d'articles approuvés, en attente et refusés, sur **176** ;
  - avertissements « taille », « image » et « prix » ;
  - **images (mise à jour du 21/12)** : les photos sont sur alwaan.fr depuis le 19/12 et Google les a récupérées le 20/12. Si des articles restent refusés pour « image » (par exemple « image non récupérable » ou « bloquée par robots.txt »), noter le nombre et demander un nouvel examen depuis Diagnostics. Ne rien changer d'autre ;
  - export CSV à me transmettre.
- [ ] Sources de données : dernière récupération de moins de 24 h, **176 articles**, pays France **et** Belgique.
- [ ] Expédition, en France et en Belgique :
  - point relais **5,88 € TTC**, domicile **11,88 € TTC** ;
  - **gratuite dès 144 € TTC** (= 120 € HT) ; si l'ancien seuil de 180 € TTC est encore en place, le corriger ;
  - délai de traitement 7 jours ouvrés, transport 1 à 3 jours.
- [ ] Programmes : « Annonces Shopping » et « Fiches gratuites » actifs pour la France et la Belgique.
- [ ] Comptes associés : lien avec Google Ads 251-489-2270 « Actif ».

**C35. Mesure (au plus tard le 31/12)**
- [ ] Objectifs > Conversions > **Achat (serveur)** : action principale, fenêtre de 90 jours.
- [ ] Gestionnaire de données : la **dernière importation date de moins de 48 h**.
  - Sinon, la connexion HTTPS est cassée : me le signaler.
  - L'erreur « GCLID non valide » sur la ligne d'exemple est normale.
- [ ] Paramètres du compte > Suivi : le suffixe UTM est en place (C3) ; le fuseau horaire est Paris.
- [ ] Shopify > Paramètres > Confidentialité des clients : bannière active pour la France et la Belgique. Sinon, appliquer la décision du gérant : déconnecter le pixel secondaire « Google Ads alwaan ».

**C36. Rapports automatiques pour la routine du lundi** (c'est ce qui supprime le principal manque d'accès)
- [ ] Rapports : créer les trois rapports ci-dessous et les **planifier chaque lundi à 06:00**, au format **CSV**, avec envoi par e-mail à une adresse qui a accès au compte (de préférence la boîte Gmail connectée aux sessions de l'agent) :
  1. « Campagnes et groupes, 7 derniers jours » : campagne, groupe, jour, impressions, clics, coût, conversions et valeur « Achat (serveur) », part d'impressions perdue (budget, classement) ;
  2. « Termes de recherche, 7 derniers jours » : terme, campagne, groupe, mot-clé, correspondance, clics, coût, conversions ;
  3. « Shopping, produits, 7 derniers jours » : ID d'article, titre, type de produit, clics, coût, conversions, valeur.
- [ ] Merchant Center : notifications par e-mail activées vers la même boîte (refus, avertissements).

**C37. Prévisions**
- [ ] Outils > Planification > **Planificateur de performances** : prévision de janvier pour Search pro et Génériques (clics, coût). Me la transmettre, pour comparer aux 15 €/j environ attendus (section 4).

**C38. Jour J : lundi 04/01/2027**
1. **8 h 10** : le contrôle automatique programmé vérifie le site, le fichier de conversions, les insights et le stock, puis rend compte au gérant.
2. **Conditions de lancement**, toutes requises :
   - C23 à C35 faits ;
   - annonceur validé ;
   - règle de 6 h exécutée (budgets 27 / 3 / 8 / 2 ou 30 / 8 / 2) ;
   - **Roly rouvert, ou stock A reçu à l'atelier**. Sinon, décaler le lancement au jour de réouverture de Roly : le délai de 7 jours ouvrés n'a aucune marge sans stock.
   - **Si le stock vient d'être saisi** (ajout du 21/12) : un article absent du stock prend 1 jour ouvré de plus (`ON_ORDER_PRINT_DAYS`). Ouvrir une fiche hors stock et vérifier qu'elle dit toujours « Expédié en 7 jours ouvrés ». Sinon, remplacer le titre « Expédié en 7 jours ouvrés » des annonces par le délai affiché par le site.
3. **Vers 9 h** : activer Marque, Search pro (9 groupes) et Génériques (si validée). Activer Shopping **seulement si au moins une famille est approuvée** dans Merchant.
4. Vérifier que les annonces sont « Éligible » et « Approuvée » avec l'outil **Aperçu et diagnostic des annonces**, jamais par une recherche Google (elle fausse les chiffres).
5. **Achat test** (M5) : depuis un téléphone, hors du réseau de l'atelier.
   - Rechercher « gilet de sécurité personnalisé », cliquer sur l'annonce, choisir « Tout accepter », puis passer une vraie commande utile d'environ 20 € (par exemple des casquettes au logo de l'atelier), payée par carte.
   - **Mardi 05/01** : la ligne figure dans le fichier de conversions, et `parCampagne` affiche google / cpc.
   - **Mercredi 06/01** : 1 conversion apparaît dans « Achat (serveur) ».
   - Si ce n'est pas le cas : **pause de Search pro et de Shopping** (Marque maintenue) jusqu'à correction.
   - Noter le numéro de la commande test, pour l'exclure du ROAS.
6. **05/01 et 07/01** : rapport des termes de recherche ; exclusion immédiate des intentions hors cible.
7. **Lundi 11/01** : 1er bilan hebdomadaire. **14/01** : point d'étape (environ 240 € dépensés attendus). Seuil « 400 € sans commande » : vers le 22/01.

---

## 4. Budget de janvier et prévisions

| Campagne | Budget/jour (règle du 04/01) | Dépense attendue/jour | Janvier attendu (28 jours) | Maximum avec les règles C32 |
|---|---|---|---|---|
| Search – Pro métiers × produit (9 groupes) | 27 € | ≈ 15 € (demande pro réelle) | ≈ 420 € | ≈ 690 € |
| Search – Génériques (si validée) | 3 € | ≈ 1 € | ≈ 30 € | 84 € |
| Shopping standard – Catalogue (si Merchant OK) | 8 € | ≈ 6 € | ≈ 170 € | ≈ 210 € |
| Search – Marque alwaan | 2 € | < 0,50 € | ≈ 15 € | 56 € |
| **Total Google** | **40 €** | **≈ 22,50 €** | **≈ 630 €** | **≈ 1 040 €** |
| Meta (reciblage prévu à 70 €) | — | — | **0 €** (pas de compte ni de pixel) | — |

**Prévisions sur 4 semaines** (dépense de 630 €, marge de 43 %) :
- les hypothèses CPC, conversion et panier des scénarios de `docs/ads-strategie.md` § 7.2 ;
- conversion × 0,8 la 1re semaine (site neuf sans historique), × 1,05 ensuite (pic B2B de janvier) ;
- panier × 1,1 ;
- environ 40 % des ventes payantes invisibles dans Google Ads (refus du consentement), mais visibles par les UTM.

| | Prudent | Médian | Ambitieux |
|---|---|---|---|
| Clics | 525 | 700 | 900 |
| Commandes payées (réelles, UTM) | 4,1 | 10,4 | 22,2 |
| dont visibles dans « Achat (serveur) » | ≈ 2,5 | ≈ 6,2 | ≈ 13,3 |
| CA HT | 342 € | 1 255 € | 3 666 € |
| Marge brute (43 %) | 147 € | 539 € | 1 576 € |
| **Marge nette après pub** | **−483 €** | **−91 €** | **+946 €** |
| ROAS | 0,5 | 2,0 | 5,8 |
| CPA | 152 € | 61 € | 28 € |
| Probabilité de n'avoir aucune commande mesurée à 400 € | 21 % | 2 % | ≈ 0 % |

Lecture :
- Décembre a coûté **0 €** au lieu des 980 € prévus, mais il n'a rien appris : janvier redevient le mois d'apprentissage.
- Le seuil de compte de 400 € reste juste : à 400 € sans aucune commande (UTM comprises), on est très probablement dans le scénario prudent.
- Rentabilité des bonnets : marge d'environ 43 € pour 10 bonnets (62 %), environ 93 € pour 30. Le CPC d'équilibre est de 0,64 à 0,85 € pour 10 pièces : un CPC max de 0,70 € est cohérent.

**Seuils de pause par groupe** (1,5 × le CPA d'équilibre, à valider) :

| Groupe | Seuil |
|---|---|
| Vêtements de travail | 120 € |
| Polos entreprise | 110 € |
| Haute visibilité | 200 € |
| T-shirts entreprise et associations | 165 € |
| Sweats et vestes | 165 € |
| Casquettes | 75 € |
| Tabliers | 90 € |
| **Textile publicitaire** | **120 €** |
| **Bonnets entreprise** | **65 €** |

---

## 5. Ce qu'on n'achète pas au lancement, et pourquoi

| Requêtes | Volume/mois | Raison |
|---|---|---|
| "flocage tee shirt", "tee shirt flocage", "flocage sur t-shirt", "flocage tee-shirt", "flocage tshirt" | ≈ 9 200 | Surtout des particuliers à 1 ou 2 t-shirts : 6 à 16 € de marge, CPC de marché de 0,81 à 1,00 €. Il faudrait plus de 6 % de conversion. À revoir au printemps (EVJF, événements), avec les termes de recherche réels et la position SEO de `/flocage-t-shirt`. |
| "flocage textile" | 480 | Intention mêlée (technique, faire soi-même, particuliers). Même décision. |
| [bonnet personnalisé], "bonnet personnalisable" | ≈ 2 200 | Particuliers : un bonnet seul rapporte environ 4 € de marge. |
| "flocage lille" | 110 (CPC 1,11 €) | Intention « boutique près de chez moi ». À tester au printemps si les termes de recherche montrent des pros du Nord. |
| Performance Max | — | Toujours pas sans 30 conversions par mois, même avec une offre d'avoir. |
| Meta | — | Ni compte, ni pixel, ni CAPI. Avec environ 700 clics payants par mois, l'audience de reciblage est trop petite avant mars. |

---

## 6. Demandes à l'informaticien (avant le 04/01, par priorité)

| Priorité | Demande | Pourquoi |
|---|---|---|
| P1 | I4 : conversion secondaire « Demande de devis » (formulaire `/devis` et devis PDF du panier), avec l'attribution (UTM, gclid si consentement) jointe à la demande | Le B2B décide lentement : sans cela, les leads issus des annonces sont invisibles et des groupes rentables risquent d'être coupés |
| P1 | I5 : GA4 (identifiant, API secret, événements) | Aujourd'hui, le seul trafic visible vient des journaux Netlify. Il faut l'entonnoir de la fiche au paiement dès les premiers clics payants |
| P1 | I3 : gbraid et wbraid dans l'export des conversions | Clics iPhone depuis les applications Google |
| P2 | Fermetures exceptionnelles (atelier, Roly) dans `delivery.ts` | Dates estimées justes pendant les fermetures |
| P2 | Conversion Stripe de secours : ajouter `value` HT et `currency` | Action secondaire, faible impact |
| P2 | I6 (images via le CDN), I8 (rétractations), I9 (tailles), I10 (TVA Belgique), I11 (réassurance) | I6 fait le 19/12 pour le flux et le balisage. Les autres sont inchangés depuis le 23/11 |
| P2 | I12 (ajout du 21/12) : dans les insights, part des commandes payées avec un code promo et montant des remises, par source | Mesurer ce que coûte la fenêtre −10 % sur le trafic payant (décision 10) |
| P3 | I13 (ajout du 21/12) : `Content-Type: image/jpeg` forcé sur `/images/photo` ; photos du coloris de `?couleur=` dans le balisage Product ; vignettes « produits associés » via `/images/photo` | 5 photos Wizer partent en `application/octet-stream`. Le balisage montre le coloris par défaut sur 135 articles |
| Agent SEO / gérant | Search Console : demander l'indexation de `/bonnet-personnalise`, `/flocage-t-shirt`, `/textile-publicitaire` et `/vetements-de-travail-personnalises` | Le trafic naturel est presque nul |

---

## 7. Décisions attendues du gérant (avec montants)

1. **Budget de janvier.** Plafond de 40 €/j (règle du 04/01), dépense attendue d'environ **630 €**, maximum d'environ **1 040 €** grâce aux règles C32. Le budget validé le 23/11 était de 1 050 €, dont 70 € de Meta qui ne seront pas dépensés : à confirmer.
2. **Structure du recalage**, en attente depuis le 23/11 : 7 groupes, plus la campagne Génériques à 3 €/j prise sur le Search pro (total inchangé). S'y ajoutent **2 petits groupes** (Textile publicitaire et Bonnets) dans le même budget : **0 € de plus**.
3. **CPC** :
   - T-shirts entreprise et associations : 1,50 € (sinon 1,20 €) ;
   - Polos entreprise : 1,30 €, puis 1,50 € après 14 jours si la conversion atteint au moins 2 %.
4. **Seuils** par groupe (section 4) ; le seuil de compte de 400 € est inchangé.
5. **Enchères** : « Maximiser la valeur de conversion », et non « Maximiser les conversions », après 15 conversions serveur en 30 jours. C'est probablement pour février.
6. **Zones** : +15 % sur le Nord, le Pas-de-Calais, le Hainaut et Bruxelles. C'est une hausse ciblée de CPC, sans hausse de budget.
7. **Pixel Shopify** : le déconnecter si la bannière de confidentialité n'est pas active.
8. **Conditions de lancement** :
   - date de réouverture de Roly et de l'atelier ;
   - stock de départ (produits A, 841 €) : commandé aujourd'hui, comme prévu dans `docs/stock-plan.md` ?
9. **Meta** : accord de principe pour créer le compte Business et poser le pixel et CAPI en février (0 € de média). Le reciblage se proposera fin février pour mars.
10. **Fenêtre « −10 % sur votre 1re commande »** (ajout du 21/12, 0 € de dépense) : la garder pour les visiteurs venus des annonces, ou la masquer pour eux (`utm_medium=cpc` ou gclid présent).
    - Sur une commande pro de 10 polos (176 € HT), le code coûte 17,60 € de marge, soit environ −23 %.
    - Sur janvier (scénario médian), chaque tranche de 10 % de commandes avec code coûte environ 12,50 €.
    - Recommandation : la garder en janvier, mesurer la part des commandes payantes avec code (demande I12), puis trancher fin janvier.
