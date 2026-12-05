import type { ShopCategory } from './types';

export const CATEGORIES: Record<ShopCategory, { label: string; color: string }> = {
  character_official: { label: 'キャラクター公式', color: '#e8578c' },
  plush_brand: { label: 'ぬいぐるみブランド', color: '#9b6bd6' },
  toy_store: { label: 'おもちゃ屋', color: '#f08c2e' },
  anime_goods: { label: 'アニメグッズ', color: '#2e8fd6' },
  complex: { label: '複合施設', color: '#2ea37a' },
};

export const CATEGORY_KEYS = Object.keys(CATEGORIES) as ShopCategory[];
