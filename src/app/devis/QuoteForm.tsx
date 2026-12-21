'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useT } from '@/i18n/client';

// Formulaire de devis : libellés toujours visibles, quantité, date souhaitée, logo joint, confirmation claire.
const QTY = ['10 à 49 pièces', '50 à 99 pièces', '100 à 299 pièces', '300 pièces et plus', 'Je ne sais pas encore'];

export function QuoteForm() {
  const { t, l } = useT();
  const [state, setState] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle');
  const [logo, setLogo] = useState<{ id?: string; name: string; busy?: boolean; err?: string } | null>(null);
  const [sentTo, setSentTo] = useState('');
  const today = new Date().toISOString().slice(0, 10);
  const upload = async (f: File | undefined) => {
    if (!f) { setLogo(null); return; }
    setLogo({ name: f.name, busy: true });
    const fd = new FormData(); fd.append('file', f);
    const r = await fetch('/api/logo', { method: 'POST', body: fd }).catch(() => null);
    const d = r ? await r.json().catch(() => ({})) : {};
    setLogo(r?.ok && d.id ? { id: d.id, name: f.name } : { name: f.name, err: t(d.error || 'Envoi du fichier impossible. Vous pourrez l\'envoyer par email.') });
  };
  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setState('sending');
    const data: Record<string, unknown> = { ...Object.fromEntries(new FormData(e.currentTarget)), logoId: logo?.id, logoName: logo?.id ? logo.name : undefined };
    delete data.file;
    const r = await fetch('/api/devis', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }).catch(() => null);
    setSentTo(String(data.email || ''));
    setState(r?.ok ? 'ok' : 'error');
  };
  if (state === 'ok') return (
    <div className="nudge ok mt quote-ok" role="status">
      <b>{t('Demande envoyée.')}</b>
      <p>{t('Nous vous répondons sous 24 h ouvrées à {e}, avec un prix et un délai.', { e: sentTo })}</p>
      <p className="small">{t('Moins de 50 pièces ? Vous pouvez aussi commander directement, prix et maquette en direct :')} <Link href={l('/assistant')}>{t('créer ma tenue')}</Link>.</p>
    </div>
  );
  return (
    <form className="form quote-form" onSubmit={onSubmit}>
      <label className="fld">{t('Prénom et nom')} *<input type="text" name="name" autoComplete="name" required /></label>
      <label className="fld"><span>{t('Société ou association')} <small>{t('(facultatif)')}</small></span><input type="text" name="company" autoComplete="organization" /></label>
      <div className="fld-row">
        <label className="fld">Email *<input type="email" name="email" autoComplete="email" required /></label>
        <label className="fld"><span>{t('Téléphone')} <small>{t('(facultatif)')}</small></span><input type="tel" name="phone" autoComplete="tel" /></label>
      </div>
      <div className="fld-row">
        <label className="fld">{t('Quantité totale')} *<select name="qty" required defaultValue=""><option value="" disabled>{t('Choisir')}</option>{QTY.map((q) => <option key={q} value={q}>{t(q)}</option>)}</select></label>
        <label className="fld"><span>{t('Réception souhaitée le')} <small>{t('(facultatif)')}</small></span><input type="date" name="date" min={today} /></label>
      </div>
      <label className="fld">{t('Votre besoin')} *<small>{t('Vêtements, couleurs, emplacements du logo, tailles si vous les connaissez.')}</small><textarea name="need" placeholder={t('Ex : 40 polos + 40 tabliers avec logo cœur, pour le 15 mars')} required /></label>
      <label className="fld"><span>{t('Votre logo')} <small>{t('(facultatif : PNG, JPG, SVG, PDF, AI ou EPS, 15 Mo maximum)')}</small></span><input type="file" name="file" accept="image/*,.pdf,.ai,.eps,.svg" onChange={(e) => upload(e.target.files?.[0])} /></label>
      {logo?.busy && <p className="muted small">{t('Envoi du fichier…')}</p>}
      {logo?.id && <p className="muted small">✓ {logo.name}</p>}
      {logo?.err && <p className="err small" role="alert">{logo.err}</p>}
      <label className="consent"><input type="checkbox" name="rgpd" required /><span>{t('J\'accepte que mes données soient utilisées pour traiter ma demande')} (<Link href="/confidentialite">{t('politique de confidentialité')}</Link>).</span></label>
      <button className="btn cta" type="submit" disabled={state === 'sending' || !!logo?.busy}>{state === 'sending' ? t('Envoi…') : t('Envoyer ma demande')}</button>
      {state === 'error' && <p className="err" role="alert">{t('L\'envoi a échoué. Réessayez ou écrivez-nous directement.')}</p>}
    </form>
  );
}
