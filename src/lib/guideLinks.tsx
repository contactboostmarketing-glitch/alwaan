// Liens contextuels des guides : à sa première mention dans le guide, chaque modèle du catalogue (« Pegaso », « Atomic 150 »…)
// renvoie vers sa fiche, et « lien d'équipe » / « devis » vers leur page. Une seule fois par guide, pour rester lisible.
import Link from 'next/link';
import type { ReactNode } from 'react';
import { PRODUCTS } from './catalog';

const GENERIC = /^(T-shirt|Polo|Chemise|Tablier|Casquette|Visière|Bonnet|Sweat|Polaire|Softshell|Gilet|Doudoune|Veste|Parka|HV|Femme)$/;
/** Nom du modèle sans le type de vêtement : « T-shirt Atomic 150 » → « Atomic 150 ». La première fiche d'un nom l'emporte (homme avant femme). */
const TARGETS = new Map<string, string>();
for (const p of PRODUCTS) {
  const model = p.name.split(' ').filter((w) => /^[A-Z0-9]/.test(w) && !GENERIC.test(w)).join(' ');
  if (model && !TARGETS.has(model)) TARGETS.set(model, `/produits/${p.slug}`);
}
TARGETS.set('lien d\'équipe', '/lien-equipe');
TARGETS.set('devis', '/devis');
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const RE = new RegExp(`(?<![\\p{L}\\d-])(${[...TARGETS.keys()].sort((a, b) => b.length - a.length).map(esc).join('|')})(?![\\p{L}\\d-])`, 'gu');

/** Texte avec ses liens ; `done` garde les destinations déjà reliées dans le guide. */
export function linkify(text: string, done: Set<string>): ReactNode {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(RE)) {
    const to = TARGETS.get(m[1])!;
    if (done.has(to)) continue;
    done.add(to);
    out.push(text.slice(last, m.index), <Link key={m.index} href={to}>{m[1]}</Link>);
    last = m.index! + m[1].length;
  }
  if (!out.length) return text;
  out.push(text.slice(last));
  return out;
}
