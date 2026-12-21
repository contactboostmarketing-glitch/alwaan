import type { Metadata } from 'next';
import { WorkView, workIndexable } from '@/views/WorkView';
import { alternates } from '@/i18n/seo';

export const revalidate = 3600;
export async function generateMetadata(): Promise<Metadata> {
  const ok = await workIndexable();
  return { title: ok ? 'Réalisations et avis clients' : 'Nos réalisations : de la maquette à la livraison', description: ok ? 'Photos de tenues personnalisées portées par nos clients (restaurants, artisans, clubs, entreprises) et avis vérifiés.' : 'Maquette à valider, impression DTF, photo de contrôle avant envoi : ce que vous recevez avec alwaan.', alternates: alternates('fr', '/realisations'), robots: ok ? undefined : { index: false, follow: true } };
}
export default function Page() { return <WorkView lang="fr" />; }
