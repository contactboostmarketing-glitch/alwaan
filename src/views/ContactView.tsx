import Link from 'next/link';
import { Breadcrumbs, JsonLd } from '@/components/ui';
import { I } from '@/components/Icons';
import { ChatButton } from '@/components/ChatButton';
import { href, type Lang } from '@/i18n';
import { COMPANY, SITE_URL } from '@/lib/site';

const WA = process.env.NEXT_PUBLIC_WHATSAPP || '33608897282';
const waLabel = (n: string) => (n.startsWith('33') ? `0${n.slice(2)}` : n).replace(/(\d{2})(?=\d)/g, '$1 ').trim();

// Chaque demande a sa porte d'entrée : devis, suivi, SAV, question technique, club ou revendeur.
const T = {
  fr: {
    crumb: 'Contact', h1: 'Contacter alwaan',
    lead: 'Une équipe dans notre atelier de Haubourdin, près de Lille. Choisissez votre demande, ou écrivez-nous directement.',
    intentsH: 'Votre demande',
    intents: [
      ['file', 'Demander un devis', 'Dès 50 pièces, plusieurs modèles ou une date précise : réponse avec un prix sous 24 h ouvrées.', '/devis'],
      ['truck', 'Suivre ma commande', 'Statut, photo de contrôle avant envoi et suivi du colis, dans votre espace client.', '/compte'],
      ['redo', 'Un problème avec ma commande', 'Défaut, erreur ou colis abîmé : signalez-le sous 7 jours avec une photo. Nous réimprimons ou remboursons.', '/retours'],
      ['users', 'Club, association ou revendeur', 'Boutique du club, tarifs revendeur, grandes séries.', '/clubs-associations'],
    ],
    tech: ['palette', 'Question technique', 'Fichier du logo, emplacement, tailles, textile : le conseiller en ligne répond tout de suite, l\'équipe prend le relais sur WhatsApp.', 'Poser ma question'],
    coordH: 'Nos coordonnées', phone: 'Téléphone', mail: 'Email', address: 'Atelier et siège', hours: COMPANY.hours.fr.replace(/^du/, 'Du'),
    reply: 'Nous répondons aux emails et messages WhatsApp sous 24 h ouvrées.',
    legal: `alwaan est une marque de ${COMPANY.name} ${COMPANY.legalForm}, ${COMPANY.rcs}.`,
  },
  en: {
    crumb: 'Contact', h1: 'Contact alwaan',
    lead: 'A team in our workshop in Haubourdin, near Lille. Pick your request, or write to us directly.',
    intentsH: 'Your request',
    intents: [
      ['file', 'Request a quote', 'From 50 pieces, several models or a fixed date: a price within 24 working hours.', '/devis'],
      ['truck', 'Track my order', 'Status, photo check before shipping and parcel tracking, in your account.', '/compte'],
      ['redo', 'A problem with my order', 'Defect, mistake or damaged parcel: report it within 7 days with a photo. We reprint or refund.', '/retours'],
      ['users', 'Club, association or reseller', 'Club shop, reseller prices, large runs.', '/clubs-associations'],
    ],
    tech: ['palette', 'Technical question', 'Logo file, placement, sizes, fabric: the online assistant answers right away, and our team takes over on WhatsApp.', 'Ask my question'],
    coordH: 'Our details', phone: 'Phone', mail: 'Email', address: 'Workshop and head office', hours: COMPANY.hours.en,
    reply: 'We answer emails and WhatsApp messages within 24 working hours.',
    legal: `alwaan is a brand of ${COMPANY.name} ${COMPANY.legalForm}, ${COMPANY.rcs}.`,
  },
};

export function ContactView({ lang }: { lang: Lang }) {
  const t = T[lang];
  const tel = COMPANY.phone.replace(/\s/g, '');
  return (
    <>
      <Breadcrumbs lang={lang} items={[[t.crumb]]} />
      <section className="wrap contact-page">
        <h1>{t.h1}</h1>
        <p className="lead">{t.lead}</p>
        <h2 className="mt">{t.intentsH}</h2>
        <div className="advantages contact-intents">
          {t.intents.map(([ic, b, s, to]) => <Link key={b} className="adv" href={href(lang, to)}><span className="adv-ic"><I name={ic} size={22} /></span><b>{b} →</b><small>{s}</small></Link>)}
          <ChatButton className="adv"><span className="adv-ic"><I name={t.tech[0]} size={22} /></span><b>{t.tech[1]} →</b><small>{t.tech[2]}</small></ChatButton>
        </div>
        <h2 className="mt">{t.coordH}</h2>
        <div className="contact-coord">
          <div><I name="bell" size={20} /><span><b>{t.phone}</b><a href={`tel:${tel}`}>{COMPANY.phone.replace(/^\+33 ?/, '0')}</a><small className="muted">{t.hours}</small></span></div>
          <div><I name="sparkles" size={20} /><span><b>WhatsApp</b><a href={`https://wa.me/${WA}`} target="_blank" rel="noopener">{waLabel(WA)}</a></span></div>
          <div><I name="mail" size={20} /><span><b>{t.mail}</b><a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></span></div>
          <div><I name="pin" size={20} /><span><b>{t.address}</b>{COMPANY.address}</span></div>
        </div>
        <p className="muted mt8">{t.reply}</p>
        <p className="muted small">{t.legal}</p>
      </section>
      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'ContactPage', url: `${SITE_URL}${href(lang, '/contact')}`, name: t.h1,
        mainEntity: { '@type': 'Organization', name: 'alwaan', legalName: COMPANY.name, url: SITE_URL, email: COMPANY.email, telephone: COMPANY.phone,
          address: { '@type': 'PostalAddress', streetAddress: '121 rue Léon Gambetta', postalCode: '59320', addressLocality: 'Haubourdin', addressCountry: 'FR' },
          contactPoint: [{ '@type': 'ContactPoint', contactType: 'customer service', telephone: COMPANY.phone, email: COMPANY.email, availableLanguage: ['French', 'English'], areaServed: ['FR', 'BE'] }] },
      }} />
    </>
  );
}
