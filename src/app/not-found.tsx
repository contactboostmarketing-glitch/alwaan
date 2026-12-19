import type { Metadata } from 'next';
import Link from 'next/link';
import { CATEGORIES } from '@/lib/catalog';

export const metadata: Metadata = { title: 'Page introuvable', robots: { index: false, follow: true } };

// Page 404 (statut HTTP 404) : liens utiles plutôt qu'une impasse.
export default function NotFound() {
  return (
    <section className="wrap empty">
      <h1>Page introuvable</h1>
      <p className="muted">Cette page n&apos;existe pas ou a été déplacée.</p>
      <div className="ctas mt"><Link className="btn cta" href="/">Retour à l&apos;accueil</Link><Link className="btn line" href="/recherche">Rechercher un vêtement</Link></div>
      <div className="chips mt">{CATEGORIES.map((c) => <Link key={c.slug} className="chip" href={`/vetements/${c.slug}`}>{c.name}</Link>)}</div>
      <p className="muted small mt">Besoin d&apos;aide ? <Link href="/contact">Contactez-nous</Link>.</p>
    </section>
  );
}
