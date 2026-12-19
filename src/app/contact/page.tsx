import type { Metadata } from 'next';
import { ContactView } from '@/views/ContactView';
import { alternates } from '@/i18n/seo';

export const metadata: Metadata = { title: 'Contact : devis, suivi de commande, SAV', description: 'Téléphone, WhatsApp, email et adresse de l’atelier alwaan à Haubourdin (Nord). Devis, suivi de commande, SAV, question technique.', alternates: alternates('fr', '/contact') };
export default function Page() { return <ContactView lang="fr" />; }
