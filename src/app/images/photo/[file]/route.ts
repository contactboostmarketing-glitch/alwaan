import { resolvePhoto } from '@/lib/productImages';

/**
 * Photo produit servie depuis alwaan.fr pour Google (balisage Product, flux Merchant) : /images/photo/<slug>-<hex>-<n>.jpg
 * Le serveur du fournisseur interdit l'accès aux robots ; ici la photo est lue une fois puis gardée en cache sur le CDN
 * (cache durable Netlify, 1 an) : la fonction ne tourne qu'à la première demande de chaque photo.
 */
export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  const src = resolvePhoto((await params).file);
  if (!src) return new Response('Introuvable', { status: 404 });
  const r = await fetch(src);
  if (!r.ok || !r.body) return new Response('Photo indisponible', { status: 502, headers: { 'Cache-Control': 'no-store' } });
  return new Response(r.body, {
    headers: {
      'Content-Type': r.headers.get('content-type') || 'image/jpeg',
      'Cache-Control': 'public, max-age=2592000',
      'Netlify-CDN-Cache-Control': 'public, durable, s-maxage=31536000, stale-while-revalidate=604800',
    },
  });
}
