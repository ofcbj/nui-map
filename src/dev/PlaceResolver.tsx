import { useState } from 'react';
import type { Shop } from '../types';
import { PLACE_IDS, searchPlaceCandidates, type PlaceCandidate, type PlaceIdEntry } from '../utils/places';

/** 이 거리 안의 1순위 후보는 자동으로 매칭한다(그 밖은 사람이 고른다). */
const AUTO_MATCH_M = 300;

interface Row {
  candidates?: PlaceCandidate[];
  error?: string;
  loading?: boolean;
}

/**
 * 개발 서버 전용 화면(#places): 가게마다 Google place_id를 찾아 src/data/place-ids.json에 저장한다.
 * Text Search 요청마다 과금되므로 "미매칭만 자동 매칭"을 기본으로 쓴다.
 */
export function PlaceResolver({ shops }: { shops: Shop[] }) {
  const [ids, setIds] = useState<Record<string, PlaceIdEntry>>({ ...PLACE_IDS });
  const [rows, setRows] = useState<Record<string, Row>>({});
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState<string>('');

  const patchRow = (id: string, row: Row) => setRows((r) => ({ ...r, [id]: row }));

  async function lookup(shop: Shop, autoPick: boolean) {
    patchRow(shop.id, { loading: true });
    try {
      const candidates = await searchPlaceCandidates(shop);
      patchRow(shop.id, { candidates });
      const best = candidates[0];
      if (autoPick && best && best.distanceM <= AUTO_MATCH_M) {
        setIds((m) => ({ ...m, [shop.id]: { place_id: best.id, match: 'auto' } }));
      }
    } catch (e) {
      patchRow(shop.id, { error: e instanceof Error ? e.message : String(e) });
    }
  }

  async function autoMatchMissing() {
    setBusy(true);
    for (const shop of shops) {
      if (ids[shop.id]) continue;
      await lookup(shop, true);
      await new Promise((r) => setTimeout(r, 150));
    }
    setBusy(false);
  }

  async function save() {
    const res = await fetch('/__dev/place-ids', { method: 'POST', body: JSON.stringify(ids) });
    setSaved(res.ok ? `保存しました（${Object.keys(ids).length} 件）` : `保存に失敗しました: ${await res.text()}`);
  }

  const matched = shops.filter((s) => ids[s.id]).length;

  return (
    <div className="resolver">
      <h1>place_id マッチング（開発用）</h1>
      <p>
        {matched} / {shops.length} 件マッチ済み。1位の候補が {AUTO_MATCH_M}m 以内なら自動でマッチします。
      </p>
      <div className="resolver-actions">
        <button disabled={busy} onClick={autoMatchMissing}>
          {busy ? '検索中…' : '未マッチの店舗を自動マッチ'}
        </button>
        <button onClick={save}>place-ids.json に保存</button>
        <span>{saved}</span>
        <a href="#">← 地図へ</a>
      </div>
      <table>
        <thead>
          <tr>
            <th>店舗</th>
            <th>状態</th>
            <th>候補（距離・営業状態）</th>
          </tr>
        </thead>
        <tbody>
          {shops.map((shop) => {
            const entry = ids[shop.id];
            const row = rows[shop.id] ?? {};
            return (
              <tr key={shop.id}>
                <td>
                  <div>{shop.name_ja}</div>
                  <small>{shop.address_ja}</small>
                </td>
                <td>
                  {entry ? (
                    <>
                      <span className={`match ${entry.match}`}>{entry.match}</span>
                      {entry.match === 'auto' && (
                        <button
                          onClick={() => setIds((m) => ({ ...m, [shop.id]: { ...entry, match: 'confirmed' } }))}
                        >
                          確定
                        </button>
                      )}
                      <button
                        onClick={() =>
                          setIds((m) => {
                            const next = { ...m };
                            delete next[shop.id];
                            return next;
                          })
                        }
                      >
                        解除
                      </button>
                    </>
                  ) : (
                    <span className="match none">なし</span>
                  )}
                  <button disabled={row.loading} onClick={() => lookup(shop, false)}>
                    検索
                  </button>
                </td>
                <td>
                  {row.loading && '…'}
                  {row.error && <span className="err">{row.error}</span>}
                  {row.candidates?.length === 0 && '候補なし'}
                  {row.candidates?.map((c) => (
                    <label key={c.id} className={c.distanceM > AUTO_MATCH_M ? 'far' : ''}>
                      <input
                        type="radio"
                        name={shop.id}
                        checked={entry?.place_id === c.id}
                        onChange={() => setIds((m) => ({ ...m, [shop.id]: { place_id: c.id, match: 'confirmed' } }))}
                      />
                      {c.name} · {c.distanceM}m
                      {c.businessStatus && c.businessStatus !== 'OPERATIONAL' && (
                        <b className="err"> {c.businessStatus}</b>
                      )}
                      <small> {c.address}</small>
                    </label>
                  ))}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
