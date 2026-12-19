// Photos produits lisibles par Google (balisage Product, flux Merchant Center).
// Les photos Roly sont hébergées sur static.gorfactory.es, dont le robots.txt interdit tout aux robots (« Disallow: / ») :
// Google ne peut pas les télécharger. On les ressert donc depuis alwaan.fr (/images/photo/…), mises en cache longtemps
// sur le CDN : une seule lecture chez le fournisseur par photo. Le site, lui, continue d'afficher les photos du fournisseur.
// Côté serveur uniquement (ROLY_PHOTOS est volumineux).
import { ROLY_PHOTOS } from './rolyPhotos';
import { rolyColor } from './rolyMatch';
import { getProduct } from './catalog';
import { SITE_URL } from './site';

/** Photos Roly d'un produit dans une couleur du site (URL du fournisseur), dans l'ordre du fournisseur. */
export function rolyImages(slug: string, hex: string): string[] {
  const rp = ROLY_PHOTOS[slug];
  return (rp && rolyColor(rp.colors, hex)?.images) || [];
}

/** Adresse publique (alwaan.fr) de la n-ième photo d'un produit dans une couleur ; dessin PNG s'il n'y a pas de photo. */
export function productImageUrl(slug: string, hex: string, n = 0): string {
  const h = hex.replace('#', '').toLowerCase();
  return rolyImages(slug, hex)[n] ? `${SITE_URL}/images/photo/${slug}-${h}-${n}.jpg` : `${SITE_URL}/images/produits/${slug}-${h}.png`;
}

/** Jusqu'à `max` photos (adresses alwaan.fr) d'un produit dans une couleur. */
export function productImageUrls(slug: string, hex: string, max = 3): string[] {
  const n = Math.min(max, rolyImages(slug, hex).length);
  return n ? Array.from({ length: n }, (_, i) => productImageUrl(slug, hex, i)) : [productImageUrl(slug, hex)];
}

/** Photo fournisseur derrière une adresse /images/photo/<slug>-<hex>-<n>.jpg (seules les photos du catalogue sont servies). */
export function resolvePhoto(file: string): string | undefined {
  const m = file.match(/^([a-z0-9-]+?)-([0-9a-f]{6})-(\d)\.jpg$/);
  const p = m && getProduct(m[1]);
  if (!m || !p || !p.colors.includes(`#${m[2]}`)) return undefined;
  return rolyImages(p.slug, `#${m[2]}`)[Number(m[3])];
}
