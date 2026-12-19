// Montants HT glissés dans un texte (pages catégories, pages d'atterrissage, FAQ) : on écrit un jeton ⟦13.6⟧ au lieu
// de « 13,60 € HT ». À l'affichage, <PriceText> remplace chaque jeton par <Price>, qui suit le sélecteur Pro (HT) /
// Particulier (TTC) comme les cartes et le configurateur. Pour les balises meta et le JSON-LD (texte figé), plainPrices()
// écrit le montant HT en toutes lettres. Pas d'import de pricing.ts : catalog.ts utilise ce module au chargement.
const TOKEN = /⟦(-?\d+(?:\.\d+)?)⟧/g;
const r2 = (n: number) => Math.round(n * 100) / 100;
const fmt = (n: number, lang: 'fr' | 'en') => n.toLocaleString(lang === 'en' ? 'en-IE' : 'fr-FR', { style: 'currency', currency: 'EUR' });

/** Jeton d'un montant HT, rendu selon le mode d'affichage (HT ou TTC, avec son libellé). */
export const htTok = (n: number) => `⟦${r2(n)}⟧`;
/** Texte figé : montants HT écrits (« 13,60 € HT », « €13.60 excl. VAT »). */
export const plainPrices = (s: string, lang: 'fr' | 'en' = 'fr') => s.replace(TOKEN, (_, n: string) => (lang === 'en' ? `${fmt(+n, 'en')} excl. VAT` : `${fmt(+n, 'fr')} HT`));
/** Découpe un texte : indices pairs = texte, indices impairs = montant HT. */
export const splitPrices = (s: string) => s.split(/⟦(-?\d+(?:\.\d+)?)⟧/);
export const hasPrices = (s: string) => s.includes('⟦');
