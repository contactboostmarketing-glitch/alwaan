import type { Metadata } from 'next';
import { WorkView, workIndexable } from '@/views/WorkView';
import { alternates } from '@/i18n/seo';

export const revalidate = 3600;
export async function generateMetadata(): Promise<Metadata> {
  const ok = await workIndexable();
  return { title: ok ? 'Customer work and reviews' : 'Our work: from mock-up to delivery', description: ok ? 'Photos of custom workwear worn by our customers and verified reviews.' : 'Mock-up to approve, DTF printing, photo check before shipping: what you get with alwaan.', alternates: alternates('en', '/realisations'), robots: ok ? undefined : { index: false, follow: true } };
}
export default function Page() { return <WorkView lang="en" />; }
