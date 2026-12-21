'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { CATEGORIES, FREE_SHIPPING_HT } from '@/lib/catalog';
import { qtyOf } from '@/lib/pricing';
import { useCart } from './CartProvider';
import { useT } from '@/i18n/client';
import { categoryL, otherLangPath } from '@/i18n';

const WA = process.env.NEXT_PUBLIC_WHATSAPP || '33608897282';
/** 33608897282 → 06 08 89 72 82 */
const waLabel = (n: string) => (n.startsWith('33') ? `0${n.slice(2)}` : n).replace(/(\d{2})(?=\d)/g, '$1 ').trim();

export function Logo() {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true">
      <defs><linearGradient id="lg" x1="0" x2="1"><stop offset="0" stopColor="#1fb2d4" /><stop offset=".5" stopColor="#2b63d9" /><stop offset="1" stopColor="#d12f7c" /></linearGradient></defs>
      <path d="M20 3 L37 36 L27 36 L20 21 L13 36 L3 36 Z" fill="url(#lg)" />
    </svg>
  );
}

export function Header() {
  const { pro, setPro, lines, vatFactor } = useCart();
  const path = usePathname();
  const count = lines.reduce((a, l) => a + qtyOf(l), 0);
  const { t, l, lang } = useT();
  // Seuil de livraison offerte dans l'affichage choisi : 120 € HT en Pro, 144 € TTC en Particulier.
  const free = Math.round(FREE_SHIPPING_HT * vatFactor), freeFrom = lang === 'en' ? `€${free} ${pro ? 'excl.' : 'incl.'} VAT` : `${free} € ${pro ? 'HT' : 'TTC'}`;
  // Page sans version anglaise (guides, CGV…) : le lien EN mène à l'accueil anglais plutôt qu'à la même page.
  const other = otherLangPath(path, lang);
  // Langue de la page (lecteurs d'écran, traduction automatique), y compris après une navigation FR ↔ EN.
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  return (
    <>
      <div className="promo">{t('Livraison offerte dès {p}', { p: freeFrom })} · {t('Maquette en direct avec votre logo · Dès 1 pièce')}</div>
      <header className="site">
        <div className="wrap hd">
          <Link className="logo" href={l('/')} aria-label={t('alwaan, accueil')}><Logo /><b>alwaan</b></Link>
          <Link className="langsw" href={other} hrefLang={lang === 'en' ? 'fr' : 'en'} aria-label={lang === 'en' ? 'Version française' : 'English version'}>{lang === 'en' ? 'FR' : 'EN'}</Link>
          <div className="mode" role="group" aria-label={t('Affichage des prix')}>
            <button aria-pressed={pro} onClick={() => setPro(true)}>Pro <span className="opt">· {t('HT')}</span></button>
            <button aria-pressed={!pro} onClick={() => setPro(false)}>{t('Particulier')} <span className="opt">· {t('TTC')}</span></button>
          </div>
          <Link className="acctlink" href={l('/recherche')} aria-label={t('Rechercher')} title={t('Rechercher')}><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg></Link>
          <a className="walink" href={`https://wa.me/${WA}`} target="_blank" rel="noopener" aria-label={t('WhatsApp {n}', { n: waLabel(WA) })} title={t('Une question ? WhatsApp')}><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.4-.3Z" /></svg><span className="opt">{waLabel(WA)}</span></a>
          <Link className="acctlink" href={l('/compte')} aria-label={t('Mon compte')} title={t('Mon compte')}><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9Zm0 2c-4.4 0-8 2.2-8 5v2h16v-2c0-2.8-3.6-5-8-5Z" /></svg></Link>
          <Link className="cartlink" href={l('/panier')} aria-label={t('Panier, {n} pièces', { n: count })}><span className="opt">{t('Panier')}</span> <i>{count}</i></Link>
        </div>
        <nav className="wrap menu" aria-label={t('Catégories')}>
          {CATEGORIES.map((c) => (
            <Link key={c.slug} href={l(`/vetements/${c.slug}`)} aria-current={path === l(`/vetements/${c.slug}`) ? 'page' : undefined}>{categoryL(lang, c).name}</Link>
          ))}
          <Link href={l('/idees-cadeaux')} aria-current={path.startsWith(l('/idees-cadeaux')) ? 'page' : undefined}>{t('Cadeaux')}</Link>
          <Link href={l('/devis')} aria-current={path === l('/devis') ? 'page' : undefined}>{t('Devis')}</Link>
          <Link className="menu-cta" href={l('/assistant')} aria-current={path === l('/assistant') ? 'page' : undefined}>{t('Créer ma tenue en 1 min')}</Link>
        </nav>
      </header>
    </>
  );
}
