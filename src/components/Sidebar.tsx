import type { ShopCategory } from '../types';
import { CATEGORIES, CATEGORY_KEYS } from '../categories';
import type { Filters, SearchResult } from '../utils/search';

interface Props {
  filters: Filters;
  onFiltersChange: (next: Filters) => void;
  areas: string[];
  facets: { name: string; count: number }[];
  results: SearchResult[];
  total: number;
  onSelect: (id: string) => void;
  /** スマホで検索欄にフォーカスしたとき(シートを広げる) */
  onSearchFocus?: () => void;
}

export function Sidebar({ filters, onFiltersChange, areas, facets, results, total, onSelect, onSearchFocus }: Props) {
  const set = (patch: Partial<Filters>) => onFiltersChange({ ...filters, ...patch });

  const toggleCategory = (c: ShopCategory) => {
    const next = new Set(filters.categories);
    if (next.has(c)) next.delete(c);
    else next.add(c);
    set({ categories: next });
  };

  return (
    <>
      <div className="search">
        <input
          type="search"
          enterKeyHint="search"
          placeholder="キャラ・店名・駅で検索"
          value={filters.query}
          onChange={(e) => set({ query: e.target.value })}
          onFocus={onSearchFocus}
          onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
        />
      </div>

      <div className="filters">
        <div className="chips scroll-x">
          {CATEGORY_KEYS.map((c) => (
            <button
              key={c}
              className={`chip cat ${filters.categories.has(c) ? 'on' : ''}`}
              style={{ ['--cat' as string]: CATEGORIES[c].color }}
              onClick={() => toggleCategory(c)}
            >
              {CATEGORIES[c].label}
            </button>
          ))}
        </div>
        <div className="row">
          <select value={filters.area} onChange={(e) => set({ area: e.target.value })} aria-label="エリア">
            <option value="">すべてのエリア</option>
            {areas.map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </select>
          <label className="check">
            <input
              type="checkbox"
              checked={filters.includeClosed}
              onChange={(e) => set({ includeClosed: e.target.checked })}
            />
            閉店も表示
          </label>
        </div>
        {facets.length > 0 && !filters.query && (
          <div className="chips facets scroll-x">
            {facets.map((f) => (
              <button key={f.name} className="chip" onClick={() => set({ query: f.name })}>
                {f.name} <span className="count">{f.count}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="result-count">
        {results.length} / {total} 件
      </div>

      <ul className="results">
        {results.map(({ shop, matchedCharacters }) => (
          <li key={shop.id}>
            <button onClick={() => onSelect(shop.id)}>
              <span className="dot" style={{ background: CATEGORIES[shop.category].color }} />
              <span className="name">{shop.name_ja}</span>
              {shop.status === 'closed' && <span className="badge closed small">閉店</span>}
              <span className="area">
                {shop.area} · {CATEGORIES[shop.category].label}
              </span>
              {matchedCharacters.length > 0 && <span className="matched">{matchedCharacters.join('、')}</span>}
            </button>
          </li>
        ))}
        {total === 0 && (
          <li className="empty">
            店舗データがまだありません。<code>npm run import-shops</code> で research の調査結果を取り込んでください。
          </li>
        )}
        {total > 0 && results.length === 0 && <li className="empty">条件に合うお店が見つかりません。</li>}
      </ul>
    </>
  );
}
