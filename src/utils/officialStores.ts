import storesData from '../data/official-stores.json';
import type { Shop } from '../types';
import { normalize } from './search';

/** research/official-stores.json → src/data/official-stores.json (npm run import-shops 가 복사) */
export interface OfficialStore {
  id: string;
  store_name: string;
  operator?: string;
  top_url: string;
  plush_url: string | null;
  plush_url_type?: 'category' | 'search' | 'top_only';
  keywords: string[];
  verified?: boolean;
  status?: 'active' | 'ended' | 'unknown';
  notes?: string;
}

const STORES = (storesData as OfficialStore[]).filter((s) => s.status !== 'ended');

const STORE_KEYWORDS = STORES.map((store) => ({
  store,
  keywords: store.keywords.map(normalize).filter(Boolean),
}));

/** 가게가 취급하는 캐릭터와 키워드가 겹치는 공식 온라인숍. 겹친 캐릭터도 함께 돌려준다. */
export function officialStoresForShop(shop: Shop): { store: OfficialStore; characters: string[] }[] {
  const chars = shop.brands_characters.map((raw) => ({ raw, norm: normalize(raw) }));
  const out: { store: OfficialStore; characters: string[] }[] = [];
  for (const { store, keywords } of STORE_KEYWORDS) {
    const hit = chars.filter((c) => keywords.some((k) => c.norm === k || c.norm.includes(k)));
    if (hit.length > 0) out.push({ store, characters: hit.map((c) => c.raw) });
  }
  return out.sort((a, b) => b.characters.length - a.characters.length);
}
