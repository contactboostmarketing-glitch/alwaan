# Données Semrush (essai, novembre 2026)

Extraits bruts conservés après la fin de l'essai. Séparateur `;`. Volumes = recherches mensuelles moyennes ; CPC en € ; Competition 0–1 (densité d'annonceurs) ; KD = difficulté organique 0–100 ; Intent (codes Semrush) : 0 commercial, 1 informationnel, 2 navigationnel, 3 transactionnel.

| Fichier | Rapport Semrush | Base | Date |
|---|---|---|---|
| `be-volumes-mots-cles-2026-11.csv` | phrase_these (36 mots-clés) | be | 23/11/2026 |
| `fr-concurrents-payants-maboutiquepro-2026-11.csv` | domain_adwords_adwords (10) | fr | 23/11/2026 |
| `fr-annonces-th4-2026-11.csv` | resource_adwords (30, tri trafic) | fr | 23/11/2026 |
| `fr-annonces-teamshirts-2026-11.csv` | resource_adwords (30) | fr | 23/11/2026 |
| `fr-annonces-vetementpro-2026-11.csv` | resource_adwords (30) | fr | 23/11/2026 |
| `fr-variantes-vetement-de-travail-personnalise-2026-11.csv` | phrase_fullsearch (50, tri volume) | fr | 23/11/2026 |
| `fr-variantes-polo-entreprise-2026-11.csv` | phrase_fullsearch (50) | fr | 23/11/2026 |
| `fr-variantes-gilet-personnalise-2026-11.csv` | phrase_fullsearch (50) | fr | 23/11/2026 |
| `fr-variantes-vetement-logo-entreprise-2026-11.csv` | phrase_fullsearch (38) | fr | 23/11/2026 |
| `fr-variantes-tablier-personnalise-2026-11.csv` | phrase_fullsearch (30) | fr | 23/11/2026 |
| `fr-volumes-candidats-b2b-2026-11.csv` | phrase_these (42 mots-clés) | fr | 23/11/2026 |
| `fr-textes-annonces-maboutiquepro-2026-11.csv` | resource_adwords_unique (10) | fr | 23/11/2026 |
| `fr-organique-tee-shirts-express-2026-11.csv` | resource_organic (250 extraites, tri trafic) : 230 lignes après retrait de 20 requêtes de marque (« tee shirt express », « design partner »…) | fr | 29/11/2026 |
| `fr-organique-teamshirts-2026-11.csv` | resource_organic (80, tri trafic, requêtes contenant « team » ou « spized » exclues à la source) : 80 lignes | fr | 29/11/2026 |
| `fr-organique-maboutiquepro-2026-11.csv` | resource_organic (80, tri trafic, « maboutique » / « boutique pro » exclues à la source) : 68 lignes après retrait de 12 requêtes de marque ou hors sujet (« ma boutique »…) | fr | 29/11/2026 |
| `fr-organique-graphywest-2026-11.csv` | resource_organic (70, tri trafic, « graphy » exclu à la source) : 65 lignes après retrait de 5 requêtes hors sujet contenant « west » | fr | 29/11/2026 |
| `fr-pages-concurrents-2026-11.csv` | calculé (pas un rapport Semrush) : agrégation par URL des 4 fichiers organiques ci-dessus, trafic total et hors marque : 121 lignes | fr | 29/11/2026 |
| `fr-volumes-gamme-locale-metiers-2026-11.csv` | phrase_these (96 mots-clés : gamme, local, métiers, génériques ; KD, intention, tendance 12 mois) : 96 lignes dont 32 absentes de la base | fr | 29/11/2026 |
| `fr-questions-6-graines-2026-11.csv` | phrase_questions (6 par graine, tri volume) : 23 lignes (aucune question pour « vêtement de travail personnalisé ») | fr | 29/11/2026 |
| `fr-liens-concurrents-2026-11.csv` | backlinks_refdomains (10 par domaine, domaines en .fr, tri Authority Score) pour tee-shirts-express.com et graphywest.com : 20 lignes, aucun domaine commun dans cet échantillon ; colonne « Type » ajoutée à la main | — | 29/11/2026 |
| `fr-organique-alwaan-2026-11.csv` | resource_organic alwaan.fr : 1 ligne (point de départ) | fr | 29/11/2026 |

Notes sur le passage du 29/11/2026 :
- Colonne `Intention` = libellé des codes `Intent`. `Traffic` = visites mensuelles estimées par Semrush pour la ligne.
- `Trends` = 12 valeurs relatives (1,00 = mois le plus fort), dans l'ordre fourni par Semrush (du plus ancien au plus récent) ; l'API n'indique pas les mois exacts.
- Mot-clé « absent de la base » : Semrush n'a pas de données (volume nul ou trop faible).
- Les fichiers organiques sont des échantillons (les N premières lignes par trafic), pas la liste complète des positions.

Données récupérées avant ce passage (par le coordinateur) : `docs/semrush-mots-cles.txt` (liste des 57 mots-clés FR) ; volumes FR, annonceurs de « polo personnalisé » et « casquette personnalisée », mots-clés achetés par maboutiquepro.com et graphywest.com (résumés dans `docs/ads-recalage-semrush.md`).

Unités consommées par ce passage : environ 7 700 (de 47 850 à 40 150 restantes).

Passage du 29/11/2026 : le compte n'avait plus qu'environ 7 800 unités au départ (et non ~40 000 : 5 300 restantes après le premier rapport, qui en coûtait 2 500). Le plan a donc été réduit : 7 130 unités consommées, 670 restantes. Non extraits faute d'unités : questions à 30 lignes par graine, 100 domaines référents par concurrent et calcul des domaines communs.
