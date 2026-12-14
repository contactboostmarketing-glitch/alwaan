import { LandingView, landingMeta } from '@/views/LandingView';

// Date de réception estimée et date limite de saison (Noël) mises à jour chaque jour.
export const revalidate = 86400;
export const metadata = landingMeta('pub', 'en');
export default function Page() { return <LandingView id="pub" lang="en" />; }
