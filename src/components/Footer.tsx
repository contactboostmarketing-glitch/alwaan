'use client';
import Link from 'next/link';
import { CATEGORIES, SECTORS, customName } from '@/lib/catalog';
import { CITIES } from '@/lib/cities';
import { categoryL, otherLangPath, sectorL } from '@/i18n';
import { usePathname } from 'next/navigation';
import { useT } from '@/i18n/client';
import { COMPANY } from '@/lib/site';
import { LANDINGS } from '@/lib/landings';

const WA = process.env.NEXT_PUBLIC_WHATSAPP || '33608897282';
const waLabel = (n: string) => (n.startsWith('33') ? `0${n.slice(2)}` : n).replace(/(\d{2})(?=\d)/g, '$1 ').trim();

export function Footer() {
  const { t, l, lang } = useT();
  const fr = lang === 'en' ? ' (FR)' : '';
  const path = usePathname() || '/';
  return (
    <footer className="site"><div className="wrap">
      <div className="fcols">
        <div><b>{t('Vêtements')}</b><Link href={l('/vetements-de-travail-personnalises')}>{t('Vêtements de travail personnalisés')}</Link>{LANDINGS.map((x) => <Link key={x.id} href={l(x.path)}>{x.nav[lang]}</Link>)}{CATEGORIES.map((c) => <Link key={c.slug} href={l(`/vetements/${c.slug}`)}>{lang === 'en' ? `Custom ${categoryL(lang, c).name.toLowerCase()}` : customName(c)}</Link>)}<Link href={l('/textile-vierge')}>{t('Textile vierge')}</Link></div>
        <div><b>{t('Métiers')}</b>{SECTORS.map((s) => <Link key={s.slug} href={l(`/metiers/${s.slug}`)}>{sectorL(lang, s).name}</Link>)}</div>
        <div><b>{t('Aide')}</b><Link href="/livraison">{t('Livraison et délais')}{fr}</Link><Link href="/retours">{t('Retours et SAV')}{fr}</Link>{lang === 'fr' && <Link href="/guides">Guides et conseils</Link>}<Link href={l('/faq')}>{t('Questions fréquentes')}</Link><Link href={l('/notre-atelier')}>{t('Notre atelier')}</Link><Link href={l('/realisations')}>{t('Nos réalisations')}</Link><Link href={l('/clubs-associations')}>{t('Clubs et associations')}</Link><Link href={l('/devis')}>{t('Demander un devis')}</Link></div>
        <div><b>{t('Contact')}</b><Link href={l('/contact')}>{t('Nous contacter')}</Link>{COMPANY.phone && <a href={`tel:${COMPANY.phone.replace(/\s/g, '')}`}>{t('Téléphone')} {COMPANY.phone.replace(/^\+33 ?/, '0')}</a>}<span className="muted small">{lang === 'en' ? COMPANY.hours.en : COMPANY.hours.fr.replace(/^du/, 'Du')}</span><a href={`https://wa.me/${WA}`} target="_blank" rel="noopener">WhatsApp {waLabel(WA)}</a>{COMPANY.email && <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>}<span className="muted small">{t('Atelier à Haubourdin (59)')}</span></div>
        <div><b>{t('Informations légales')}</b><Link href="/cgv">{t('CGV')}{fr}</Link><Link href="/mentions-legales">{t('Mentions légales')}{fr}</Link><Link href="/confidentialite">{t('Confidentialité')}{fr}</Link><Link href="/cookies">{t('Cookies')}{fr}</Link><Link href="/mediation">{t('Médiation')}{fr}</Link></div>
      </div>
      {lang === 'fr' && <p className="fcities"><b>Nous livrons</b> {CITIES.map((c, i) => <span key={c.slug}>{i ? ' · ' : ''}<Link href={`/vetements-personnalises/${c.slug}`}>{c.name}</Link></span>)}</p>}
      <div className="fbot"><span>{t('alwaan · tenues professionnelles personnalisées')} · <Link href={otherLangPath(path, lang)} hrefLang={lang === 'en' ? 'fr' : 'en'}>{lang === 'en' ? 'Version française' : 'English version'}</Link></span><span>{t('Paiement sécurisé · CB, Apple Pay, Google Pay')}</span></div>
    </div></footer>
  );
}
