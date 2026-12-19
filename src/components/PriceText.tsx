// Texte contenant des montants HT en jetons (src/lib/priceToken.ts) : chaque montant suit le mode Pro (HT) / Particulier (TTC).
import { splitPrices } from '@/lib/priceToken';
import { Price } from './Price';

export function PriceText({ text }: { text: string }) {
  const parts = splitPrices(text);
  if (parts.length === 1) return <>{text}</>;
  return <>{parts.map((x, i) => (i % 2 ? <Price key={i} ht={+x} /> : x))}</>;
}
