// research/shops.json(조사 에이전트 결과)을 앱이 쓰는 src/data/shops.json 형태로 정규화한다.
// 사용법: npm run import-shops [-- 입력파일]
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
// 가장 최근 조사 라운드를 기본 입력으로 쓴다(round2 → 1차 shops.json 순).
const defaultInput = ['research/round2/shops.json', 'research/shops.json']
  .map((p) => resolve(root, p))
  .find((p) => existsSync(p));
const input = process.argv[2] ? resolve(root, process.argv[2]) : defaultInput;
const output = resolve(root, 'src/data/shops.json');

const CATEGORIES = ['character_official', 'plush_brand', 'toy_store', 'anime_goods', 'complex'];
const STATUSES = ['open', 'closed', 'unknown'];
const CONFIDENCES = ['high', 'medium', 'low'];

/** 문자열 / 배열 / {name, lines} 객체 등을 문자열 배열로 */
function toStringList(value) {
  if (value == null || value === '') return [];
  const list = Array.isArray(value) ? value : [value];
  return list
    .map((v) => {
      if (typeof v === 'string') return v.trim();
      if (v && typeof v === 'object') {
        const name = v.name ?? v.station ?? v.name_ja ?? '';
        const lines = toStringList(v.lines ?? v.line);
        const walk = v.walk ?? v.distance ?? '';
        return [name, lines.length ? `(${lines.join('・')})` : '', walk].filter(Boolean).join(' ').trim();
      }
      return String(v);
    })
    .filter(Boolean);
}

function optString(v) {
  if (v == null) return undefined;
  if (Array.isArray(v)) return v.join(' / ');
  if (typeof v === 'object') return Object.entries(v).map(([k, x]) => `${k}: ${x}`).join(' / ');
  const s = String(v).trim();
  return s || undefined;
}

const raw = JSON.parse(readFileSync(input, 'utf8'));
const items = Array.isArray(raw) ? raw : raw.shops;
if (!Array.isArray(items)) throw new Error(`${input}: 배열(또는 {shops: []})이 아닙니다`);

const shops = [];
const problems = [];
const seen = new Set();

for (const [i, s] of items.entries()) {
  const label = s.id ?? s.name_ja ?? `#${i}`;
  const lat = Number(s.lat ?? s.latitude);
  const lng = Number(s.lng ?? s.lon ?? s.longitude);
  // 도쿄 근처가 아닌 좌표는 잘못된 값으로 본다
  if (!Number.isFinite(lat) || !Number.isFinite(lng) || lat < 35.4 || lat > 35.95 || lng < 138.9 || lng > 140.0) {
    problems.push(`${label}: 좌표 없음/범위 밖 (${s.lat}, ${s.lng}) → 제외`);
    continue;
  }
  if (!s.id || !s.name_ja) {
    problems.push(`${label}: id 또는 name_ja 없음 → 제외`);
    continue;
  }
  if (seen.has(s.id)) {
    problems.push(`${label}: id 중복 → 제외`);
    continue;
  }
  seen.add(s.id);

  let category = s.category;
  if (!CATEGORIES.includes(category)) {
    problems.push(`${label}: 알 수 없는 category "${category}" → complex로 처리`);
    category = 'complex';
  }
  const coordsConf = String(s.coords_confidence ?? '').toLowerCase();

  shops.push({
    id: s.id,
    name_ja: s.name_ja,
    name_en: optString(s.name_en),
    category,
    address_ja: optString(s.address_ja) ?? '',
    area: optString(s.area) ?? 'その他',
    lat,
    lng,
    coords_confidence: coordsConf === 'estimated' || coordsConf === 'low' ? 'estimated' : 'verified',
    nearest_stations: toStringList(s.nearest_stations ?? s.nearest_station ?? s['nearest_station(s)']),
    hours: optString(s.hours),
    closed_days: optString(s.closed_days),
    brands_characters: toStringList(s.brands_characters),
    plush_notes: optString(s.plush_notes),
    official_url: optString(s.official_url),
    sources: toStringList(s.sources),
    verified_at: optString(s.verified_at),
    status: STATUSES.includes(s.status) ? s.status : 'unknown',
    confidence: CONFIDENCES.includes(s.confidence) ? s.confidence : 'low',
    coords_source: optString(s.coords_source),
    inside: Array.isArray(s.inside)
      ? s.inside
          .filter((x) => x && x.name)
          .map((x) => ({
            name: String(x.name),
            note: optString(x.note),
            source: optString(x.source),
            verified: optString(x.verified),
          }))
      : undefined,
  });
}

writeFileSync(output, JSON.stringify(shops, null, 2) + '\n');
console.log(`${shops.length}/${items.length}곳을 ${output} 에 썼습니다.`);

// 공식 온라인숍 링크(research/official-stores.json)가 있으면 함께 가져온다.
const storesIn = resolve(root, 'research/official-stores.json');
if (existsSync(storesIn)) {
  const stores = JSON.parse(readFileSync(storesIn, 'utf8'));
  if (!Array.isArray(stores)) throw new Error(`${storesIn}: 배열이 아닙니다`);
  const ok = stores.filter((s) => s && s.id && s.store_name && s.top_url && Array.isArray(s.keywords));
  writeFileSync(resolve(root, 'src/data/official-stores.json'), JSON.stringify(ok, null, 2) + '\n');
  console.log(`공식 온라인숍 ${ok.length}/${stores.length}곳을 src/data/official-stores.json 에 썼습니다.`);
}

// place_id가 있는데 가게 목록에서 빠진 항목 알림
const placeIdsFile = resolve(root, 'src/data/place-ids.json');
if (existsSync(placeIdsFile)) {
  const placeIds = JSON.parse(readFileSync(placeIdsFile, 'utf8'));
  const orphan = Object.keys(placeIds).filter((id) => !seen.has(id));
  if (orphan.length) problems.push(`place-ids.json에만 있는 id: ${orphan.join(', ')}`);
  const missing = shops.filter((s) => !placeIds[s.id]).length;
  if (missing) console.log(`place_id 미매칭 ${missing}곳 → 개발 서버의 #places 화면에서 매칭`);
}
if (problems.length) {
  console.log(`\n확인 필요 ${problems.length}건:`);
  for (const p of problems) console.log(' - ' + p);
}
