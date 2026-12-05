import type { Shop, ShopCategory } from '../types';

/**
 * 검색용 정규화: 전각/반각 통일(NFKC), 소문자, 가타카나→히라가나, 공백·구분 기호 제거.
 * "ポケモン" / "ぽけもん" / "ﾎﾟｹﾓﾝ" 가 서로 맞도록 한다.
 */
export function normalize(text: string): string {
  return text
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60))
    .replace(/[\s・·\-_ー〜~/／()（）「」『』]/g, '');
}

interface IndexedShop {
  shop: Shop;
  /** 가게 이름·지역·역·주소를 합친 문자열 */
  base: string;
  /** 캐릭터별 정규화 문자열 */
  characters: { raw: string; norm: string }[];
}

export function buildIndex(shops: Shop[]): IndexedShop[] {
  return shops.map((shop) => ({
    shop,
    base: normalize(
      [
        shop.name_ja,
        shop.name_en ?? '',
        shop.area,
        shop.address_ja,
        ...shop.nearest_stations,
        shop.plush_notes ?? '',
        ...(shop.inside ?? []).map((x) => x.name),
      ].join(' '),
    ),
    characters: shop.brands_characters.map((raw) => ({ raw, norm: normalize(raw) })),
  }));
}

export interface Filters {
  query: string;
  categories: Set<ShopCategory>;
  area: string;
  includeClosed: boolean;
}

export interface SearchResult {
  shop: Shop;
  /** 검색어에 걸린 캐릭터 (목록에서 강조 표시용) */
  matchedCharacters: string[];
}

/** 검색어를 공백으로 나눠 모든 단어가 맞는 가게만 남긴다(AND). */
export function search(index: IndexedShop[], filters: Filters): SearchResult[] {
  const tokens = filters.query
    .split(/[\s　]+/)
    .map(normalize)
    .filter(Boolean);

  const results: SearchResult[] = [];
  for (const entry of index) {
    const { shop } = entry;
    if (!filters.includeClosed && shop.status === 'closed') continue;
    if (filters.categories.size > 0 && !filters.categories.has(shop.category)) continue;
    if (filters.area && shop.area !== filters.area) continue;

    const matched = new Set<string>();
    const ok = tokens.every((t) => {
      let hit = entry.base.includes(t);
      for (const c of entry.characters) {
        if (c.norm.includes(t)) {
          matched.add(c.raw);
          hit = true;
        }
      }
      return hit;
    });
    if (ok) results.push({ shop, matchedCharacters: [...matched] });
  }
  return results;
}

/** 전체 데이터에서 가게 수가 많은 순으로 캐릭터 목록을 만든다(빠른 검색 칩용). */
export function characterFacets(shops: Shop[], limit = 24): { name: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const s of shops) {
    for (const c of new Set(s.brands_characters)) counts.set(c, (counts.get(c) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'ja'))
    .slice(0, limit);
}

export function areaList(shops: Shop[]): string[] {
  return [...new Set(shops.map((s) => s.area))].sort((a, b) => a.localeCompare(b, 'ja'));
}
