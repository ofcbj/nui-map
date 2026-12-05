import { lazy, Suspense, useDeferredValue, useEffect, useMemo, useState } from 'react';
import shopsData from './data/shops.json';
import type { Shop } from './types';
import { areaList, buildIndex, characterFacets, search, type Filters } from './utils/search';
import { ShopMap } from './components/ShopMap';
import { Sidebar } from './components/Sidebar';
import { ShopDetail } from './components/ShopDetail';
import { useBottomSheet, useMediaQuery } from './hooks/useBottomSheet';
import { MOBILE_QUERY } from './config';

const SHOPS = shopsData as Shop[];

// 開発サーバー専用の place_id マッチング画面(#places)。ビルドでは import.meta.env.DEV が false なので含まれない。
const PlaceResolver = import.meta.env.DEV
  ? lazy(() => import('./dev/PlaceResolver').then((m) => ({ default: m.PlaceResolver })))
  : null;

function useHash() {
  const [hash, setHash] = useState(location.hash);
  useEffect(() => {
    const on = () => setHash(location.hash);
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return hash;
}

export default function App() {
  const hash = useHash();
  if (PlaceResolver && hash === '#places') {
    return (
      <Suspense fallback={null}>
        <PlaceResolver shops={SHOPS} />
      </Suspense>
    );
  }
  return <MapApp />;
}

function MapApp() {
  const [filters, setFilters] = useState<Filters>({
    query: '',
    categories: new Set(),
    area: '',
    includeClosed: false,
  });
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const index = useMemo(() => buildIndex(SHOPS), []);
  const areas = useMemo(() => areaList(SHOPS), []);
  const facets = useMemo(() => characterFacets(SHOPS), []);

  // 入力中は文字の反映を優先し、検索と地図の更新は後から追いかける。
  const deferredFilters = useDeferredValue(filters);
  const results = useMemo(() => search(index, deferredFilters), [index, deferredFilters]);
  const visibleIds = useMemo(() => new Set(results.map((r) => r.shop.id)), [results]);

  const selected = selectedId ? SHOPS.find((s) => s.id === selectedId) ?? null : null;

  // スマホ: 全画面の地図 + 下から引き出すシート。地図はシートの上の領域だけを使う
  // (Google のロゴと著作権表示がシートに隠れないようにするため)。
  const isMobile = useMediaQuery(MOBILE_QUERY);
  const sheet = useBottomSheet();

  const select = (id: string | null) => {
    setSelectedId(id);
    if (id && isMobile && sheet.state !== 'half') sheet.setState('half');
  };

  return (
    <div className={`app ${isMobile ? 'mobile' : ''}`}>
      <aside
        className={`sidebar ${isMobile ? 'sheet' : ''} ${sheet.dragging ? 'dragging' : ''}`}
        style={isMobile ? { height: sheet.height } : undefined}
      >
        {isMobile ? (
          <div className="sheet-handle" {...sheet.handleProps} aria-label="リストの高さを変更" role="button">
            <span />
          </div>
        ) : (
          <header>
            <h1>東京ぬいぐるみマップ</h1>
          </header>
        )}
        {selected ? (
          <ShopDetail
            shop={selected}
            onBack={() => setSelectedId(null)}
            onCharacterClick={(name) => {
              setFilters({ ...filters, query: name });
              setSelectedId(null);
            }}
          />
        ) : (
          <Sidebar
            filters={filters}
            onFiltersChange={setFilters}
            areas={areas}
            facets={facets}
            results={results}
            total={SHOPS.length}
            onSelect={select}
            onSearchFocus={isMobile ? () => sheet.setState('full') : undefined}
          />
        )}
      </aside>
      <main className="map-area" style={isMobile ? { bottom: sheet.snappedHeight } : undefined}>
        <ShopMap shops={SHOPS} visibleIds={visibleIds} selectedId={selectedId} onSelect={select} />
      </main>
    </div>
  );
}
