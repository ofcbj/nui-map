import type { Shop } from '../types';
import { CATEGORIES } from '../categories';
import { PLACE_IDS } from '../utils/places';
import { officialStoresForShop } from '../utils/officialStores';
import { PlacePhotos } from './PlacePhotos';

interface Props {
  shop: Shop;
  onBack: () => void;
  onCharacterClick: (name: string) => void;
}

const CONFIDENCE_LABEL = { high: '高', medium: '中', low: '低' } as const;

export function ShopDetail({ shop, onBack, onCharacterClick }: Props) {
  const cat = CATEGORIES[shop.category];
  const placeId = PLACE_IDS[shop.id]?.place_id;
  const query = encodeURIComponent(`${shop.name_ja} ${shop.address_ja}`);
  const mapsUrl = placeId
    ? `https://www.google.com/maps/search/?api=1&query=${query}&query_place_id=${placeId}`
    : `https://www.google.com/maps/search/?api=1&query=${query}`;
  const dirUrl =
    `https://www.google.com/maps/dir/?api=1&destination=${query}` +
    (placeId ? `&destination_place_id=${placeId}` : '');
  const stores = officialStoresForShop(shop);

  return (
    <div className="detail">
      <button className="link-button" onClick={onBack}>
        ← 一覧に戻る
      </button>

      <h2>{shop.name_ja}</h2>
      {shop.name_en && <div className="sub">{shop.name_en}</div>}
      <div className="badges">
        <span className="badge" style={{ background: cat.color }}>
          {cat.label}
        </span>
        {shop.status === 'closed' && <span className="badge closed">閉店</span>}
        {shop.status === 'unknown' && <span className="badge muted">営業状況未確認</span>}
      </div>

      <div className="actions">
        <a className="action primary" href={dirUrl} target="_blank" rel="noreferrer">
          経路
        </a>
        <a className="action" href={mapsUrl} target="_blank" rel="noreferrer">
          Google マップ
        </a>
        {shop.official_url && (
          <a className="action" href={shop.official_url} target="_blank" rel="noreferrer">
            公式サイト
          </a>
        )}
      </div>

      {placeId && <PlacePhotos placeId={placeId} />}

      <dl>
        <dt>住所</dt>
        <dd>
          {shop.address_ja}
          {shop.coords_confidence === 'estimated' && (
            <div className="warn" title={shop.coords_source}>
              地図上の位置は推定です
            </div>
          )}
        </dd>
        {shop.nearest_stations.length > 0 && (
          <>
            <dt>最寄り駅</dt>
            <dd>{shop.nearest_stations.join('、')}</dd>
          </>
        )}
        {shop.hours && (
          <>
            <dt>営業時間</dt>
            <dd>{shop.hours}</dd>
          </>
        )}
        {shop.closed_days && (
          <>
            <dt>定休日</dt>
            <dd>{shop.closed_days}</dd>
          </>
        )}
      </dl>

      <h3>取扱キャラクター・ブランド</h3>
      <div className="chips">
        {shop.brands_characters.map((c) => (
          <button key={c} className="chip" onClick={() => onCharacterClick(c)} title="このキャラクターで検索">
            {c}
          </button>
        ))}
      </div>
      {shop.plush_notes && <p className="notes">{shop.plush_notes}</p>}

      {stores.length > 0 && (
        <>
          <h3>公式オンラインショップでぬいぐるみを見る</h3>
          <ul className="stores">
            {stores.map(({ store, characters }) => (
              <li key={store.id}>
                <a href={store.plush_url ?? store.top_url} target="_blank" rel="noreferrer">
                  {store.store_name}
                </a>
                <small>
                  {characters.join('、')}
                  {!store.plush_url && '（ぬいぐるみ一覧ページなし・トップページ）'}
                </small>
              </li>
            ))}
          </ul>
          <div className="meta">オンラインショップと店頭の在庫は異なる場合があります。</div>
        </>
      )}

      {shop.inside && shop.inside.length > 0 && (
        <>
          <h3>館内のショップ（{shop.inside.length}店）</h3>
          <ul className="inside">
            {shop.inside.map((x) => (
              <li key={x.name}>
                {x.source ? (
                  <a href={x.source} target="_blank" rel="noreferrer">
                    {x.name}
                  </a>
                ) : (
                  x.name
                )}
                {x.verified && x.verified !== 'official' && <span className="tag">{x.verified}</span>}
                {x.note && <div className="note">{x.note}</div>}
              </li>
            ))}
          </ul>
        </>
      )}

      <div className="meta">
        情報の信頼度：{CONFIDENCE_LABEL[shop.confidence]}
        {shop.verified_at && `・${shop.verified_at} 確認`}
        {shop.sources.length > 0 && (
          <details>
            <summary>出典 {shop.sources.length} 件</summary>
            <ul>
              {shop.sources.map((u) => (
                <li key={u}>
                  <a href={u} target="_blank" rel="noreferrer">
                    {u}
                  </a>
                </li>
              ))}
            </ul>
          </details>
        )}
      </div>
    </div>
  );
}
