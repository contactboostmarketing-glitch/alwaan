import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/ui';
import { QuoteForm } from './QuoteForm';
import { alternates } from '@/i18n/seo';

export const metadata: Metadata = { title: 'Demander un devis', description: 'Devis gratuit sous 24 h ouvrées dès 10 pièces : plusieurs modèles, grande quantité ou date de livraison impérative. Prix ferme et délai confirmé.', alternates: alternates('fr', '/devis') };
export default function QuotePage() {
  return (
    <>
      <Breadcrumbs items={[['Devis']]} />
      <section className="wrap page-narrow">
        <h1>Demander un devis</h1>
        <p className="muted mt8">Devis gratuit, réponse sous 24 h ouvrées avec un prix ferme et un délai confirmé.</p>
        <ul className="quote-cases">
          <li><b>Dès 50 pièces</b>, plusieurs modèles ou une date de livraison impérative : nous vérifions le stock et la date avant de vous répondre.</li>
          <li><b>De 10 à 49 pièces</b> : le prix s&apos;affiche déjà sur chaque fiche et vous pouvez commander en ligne tout de suite, au même prix. Le devis reste utile pour un document à faire valider ou un mélange de modèles.</li>
          <li><b>Moins de 10 pièces</b> : commandez directement en ligne, la maquette et le prix s&apos;affichent en direct.</li>
        </ul>
        <QuoteForm />
      </section>
    </>
  );
}
