import type { Metadata, Viewport } from 'next';
import { Inter, Oswald } from 'next/font/google';
import { CartProvider } from '@/components/CartProvider';
import { CONSENT_PREPAINT, CookieBanner } from '@/components/CookieBanner';
import { Tracking } from '@/components/Tracking';
import { ContactFloat } from '@/components/Contact';
import { SignupNudge } from '@/components/SignupNudge';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { DeadlineStrip } from '@/components/DeadlineStrip';
import { JsonLd } from '@/components/ui';
import { COMPANY, INDEXABLE, SITE_NAME, SITE_URL, TAGLINE } from '@/lib/site';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const oswald = Oswald({ subsets: ['latin'], weight: ['500', '600'], variable: '--font-oswald', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // Google Search Console / Merchant Center : code de vérification (méthode « balise HTML ») dans Netlify.
  // Merchant Center alwaan (ID 5915162698) ; un autre code (Search Console…) peut s'ajouter via GOOGLE_SITE_VERIFICATION.
  verification: { google: ['asz915yQZuBiu-wWAUsjPnRklOXhDeygxhWCtTMKBHA', ...(process.env.GOOGLE_SITE_VERIFICATION ? [process.env.GOOGLE_SITE_VERIFICATION] : [])] },
  title: { default: `${SITE_NAME} · ${TAGLINE}`, template: `%s · ${SITE_NAME}` },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }, { url: '/favicon.ico', sizes: '48x48' }], apple: '/logo.png' },
  description: 'Polos, t-shirts, tabliers, casquettes et haute visibilité à votre logo. Dès 1 pièce, maquette en direct avec votre logo, expédition en 7 jours ouvrés.',
  openGraph: { siteName: SITE_NAME, locale: 'fr_FR', type: 'website' },
  robots: INDEXABLE ? undefined : { index: false, follow: false },
  alternates: { canonical: '/', languages: { 'fr-FR': '/', 'fr-BE': '/', en: '/en', 'x-default': '/' } },
};
export const viewport: Viewport = { themeColor: '#ffffff', viewportFit: 'cover' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${inter.variable} ${oswald.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: CONSENT_PREPAINT }} /></head>
      <body>
        <CartProvider>
          <Header />
          <DeadlineStrip />
          <main>{children}</main>
          <Footer />
          <CookieBanner />
          <Tracking />
          <ContactFloat />
          <SignupNudge />
        </CartProvider>
        {/* Organization : marque, logo, coordonnées publiques (mentions légales). Profils sociaux (sameAs) à ajouter quand ils existeront. */}
        <JsonLd data={{
          '@context': 'https://schema.org', '@type': 'Organization', '@id': `${SITE_URL}/#organisation`, name: SITE_NAME, legalName: `${COMPANY.name} ${COMPANY.legalForm}`, url: SITE_URL,
          logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo.png`, width: 512, height: 512 }, image: `${SITE_URL}/logo.png`, description: TAGLINE,
          email: COMPANY.email, telephone: COMPANY.phone, vatID: COMPANY.vat.replace(/\s/g, ''), taxID: COMPANY.siren.replace(/\s/g, ''),
          address: { '@type': 'PostalAddress', streetAddress: '121 rue Léon Gambetta', postalCode: '59320', addressLocality: 'Haubourdin', addressRegion: 'Hauts-de-France', addressCountry: 'FR' },
          contactPoint: [{ '@type': 'ContactPoint', contactType: 'customer service', email: COMPANY.email, telephone: COMPANY.phone, areaServed: ['FR', 'BE'], availableLanguage: ['French', 'English'] }],
          areaServed: [{ '@type': 'Country', name: 'France' }, { '@type': 'Country', name: 'Belgique' }], knowsAbout: ['vêtements personnalisés', 'impression DTF', 'vêtements de travail', 'haute visibilité EN ISO 20471'],
        }} />
      </body>
    </html>
  );
}
