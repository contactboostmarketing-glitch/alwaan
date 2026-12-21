import type { Metadata } from 'next';
import { ContactView } from '@/views/ContactView';
import { alternates } from '@/i18n/seo';

export const metadata: Metadata = { title: 'Contact: quotes, order tracking, after-sales', description: 'Phone, WhatsApp, email and address of the alwaan workshop in Haubourdin, northern France. Quotes, order tracking, after-sales, technical questions.', alternates: alternates('en', '/contact') };
export default function Page() { return <ContactView lang="en" />; }
