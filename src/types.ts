export type ShopCategory =
  | 'character_official'
  | 'plush_brand'
  | 'toy_store'
  | 'anime_goods'
  | 'complex';

export type ShopStatus = 'open' | 'closed' | 'unknown';
export type Confidence = 'high' | 'medium' | 'low';

/** src/data/shops.json 한 건. scripts/import-shops.mjs가 research/shops.json을 이 형태로 정규화한다. */
export interface Shop {
  id: string;
  name_ja: string;
  name_en?: string;
  category: ShopCategory;
  address_ja: string;
  area: string;
  lat: number;
  lng: number;
  coords_confidence?: 'verified' | 'estimated';
  nearest_stations: string[];
  hours?: string;
  closed_days?: string;
  /** 취급하는 누이구루미의 캐릭터/브랜드 */
  brands_characters: string[];
  plush_notes?: string;
  official_url?: string;
  sources: string[];
  verified_at?: string;
  status: ShopStatus;
  confidence: Confidence;
  /** 좌표를 어디서 얻었는지(공식 지도 링크, 국토지리원 주소 검색 등) */
  coords_source?: string;
  /** 캐릭터 스트리트 같은 복합 매장 안의 개별 가게 */
  inside?: InnerShop[];
}

export interface InnerShop {
  name: string;
  note?: string;
  source?: string;
  /** official / press / third_party 등 확인 방법 */
  verified?: string;
}
