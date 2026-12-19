'use client';
// Liste des modèles d'une catégorie avec tri (prix) et filtres (famille, couleur), à partir de 4 modèles.
// Les cartes sont rendues côté serveur et passées telles quelles : le navigateur ne fait que trier et masquer.
import { useState, type ReactNode } from 'react';
import { useT } from '@/i18n/client';

export type GridItem = { slug: string; price: number; colors: [string, string][]; family: string };

export function CatalogGrid({ items, cards, extra }: { items: GridItem[]; cards: ReactNode[]; extra?: ReactNode }) {
  const { t } = useT();
  const [sort, setSort] = useState<'reco' | 'asc' | 'desc'>('reco');
  const [family, setFamily] = useState(''), [color, setColor] = useState('');
  const families = [...new Set(items.map((x) => x.family))];
  const colors = [...new Map(items.flatMap((x) => x.colors)).entries()];
  const tools = items.length >= 4;
  const shown = items.map((x, i) => ({ x, card: cards[i], i }))
    .filter(({ x }) => (!family || x.family === family) && (!color || x.colors.some(([c]) => c === color)))
    .sort((a, b) => (sort === 'asc' ? a.x.price - b.x.price : sort === 'desc' ? b.x.price - a.x.price : a.i - b.i));
  const reset = () => { setFamily(''); setColor(''); setSort('reco'); };
  return (
    <>
      {tools && (
        <div className="cat-tools" role="group" aria-label={t('Trier et filtrer')}>
          {families.length > 1 && <div className="chips">
            <button type="button" className="chip" aria-pressed={!family} onClick={() => setFamily('')}>{t('Tous')}</button>
            {families.map((f) => <button key={f} type="button" className="chip" aria-pressed={family === f} onClick={() => setFamily(family === f ? '' : f)}>{f}</button>)}
          </div>}
          <div className="cat-colors" role="group" aria-label={t('Couleur')}>
            {colors.map(([c, name]) => <button key={c} type="button" className="sw" style={{ background: c }} aria-label={name} title={name} aria-pressed={color === c} onClick={() => setColor(color === c ? '' : c)} />)}
          </div>
          <div className="cat-tools-row">
            <p className="muted small" role="status">{t(shown.length > 1 ? '{n} modèles' : '{n} modèle', { n: shown.length })}{(family || color) && <> · <button type="button" className="link small" onClick={reset}>{t('Tout afficher')}</button></>}</p>
            <label className="cat-sort">{t('Trier')}
              <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)}>
                <option value="reco">{t('Recommandés')}</option>
                <option value="asc">{t('Prix croissant')}</option>
                <option value="desc">{t('Prix décroissant')}</option>
              </select>
            </label>
          </div>
        </div>
      )}
      <div className="grid cat-grid">
        {shown.map(({ x, card }) => <div key={x.slug} className="cat-cell">{card}</div>)}
        {extra}
      </div>
    </>
  );
}
