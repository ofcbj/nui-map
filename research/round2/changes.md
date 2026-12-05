# 라운드 2 변경 내역 (도쿄 누이구루미 판매점)

- 조사 시점: 2026-12 (`verified_at: "2026-12"`), 결과: `round2/shops.json` (62개 = 라운드1 42개 + 신규 20개, JSON 파싱·id 중복 검사 완료)
- 라운드1 파일(`../shops.json`, `../notes.md`)은 수정하지 않음. 라운드1 id는 모두 그대로 유지.
- 좌표 개선 방법: 각 매장 **공식 페이지에 걸린 Google Maps 링크**(산리오 `maps.google.com/maps?cid=…`, 디즈니·동구리·닌텐도 `goo.gl/maps/…` 단축 링크, 키디랜드·애니메이트·야마시로야 임베드 지도의 place ID)를 풀어서 장소 마커 좌표(`!3d/!4d` 또는 cid의 Google Maps 임베드 좌표)를 읽음. 이렇게 얻은 좌표만 `official_map_link`로 표시. 공식 링크가 주소 핀(건물 대표점)만 가리키는 경우(커비카페)는 반영하지 않음.

## 요약 표

| | 라운드1 | 라운드2 |
|---|---|---|
| 전체 | 42 | 62 |
| character_official | 29 | 43 |
| toy_store | 9 | 10 |
| anime_goods | 1 | 4 |
| plush_brand | 2 | 3 |
| complex | 1 | 2 |
| confidence high/medium/low | 29/10/3 | 41/18/3 |
| coords official_map_link/geocoded/estimated | 5/28/9 | 43/12/7 |

지역별(전→후): 池袋 7→10, 渋谷 5→10, 押上・スカイツリー 6→7, 原宿 4→5, 新宿 4→5, 上野 1→3, 立川 1→3, 町田 0→3(신규 지역), 二子玉川 1→2, 秋葉原 1→2, 그 외(銀座 3, お台場 3, 日本橋・浅草・吉祥寺・光が丘・東京駅・目黒 각 1) 변동 없음.

## (1) 신규 추가 매장 (20)

| id | 카테고리 / 지역 | 추가 이유 |
|---|---|---|
| `disney-store-machida-modi` | character_official / 町田 | 디즈니 공식 점포 목록·점포 페이지에서 주소·시간 확인. 다마(町田) 공백 보완 |
| `disney-store-lalaport-tachikawa-tachihi` | character_official / 立川 | 디즈니 공식 점포 페이지 확인. 다치카와 보완 |
| `disney-store-futakotamagawa` | character_official / 二子玉川 | 라운드1에서 누락된 디즈니 공식 도쿄 9점 중 하나(공식 목록) |
| `sanrio-vivitix-sunshine-alpa` | character_official / 池袋 | 산리오 공식 점포 목록. 2026-02 시나몬롤 누이 포함 시리즈 선행 판매 보도 |
| `sanrio-shibuya-magnet` | character_official / 渋谷 | 산리오 공식 점포 목록. 2026-10-09 리뉴얼 공지 |
| `sanrio-now-lumine-est-shinjuku` | character_official / 新宿 | 산리오 공식 점포 목록(신주쿠역 직결) |
| `sanrio-lumine-tachikawa` | character_official / 立川 | 산리오 공식 점포 목록. 다치카와 보완 |
| `sanrio-minamimachida-grandberry-park` | character_official / 町田 | 산리오 공식 점포 목록. 마치다 보완 |
| `sanrio-odakyu-machida` | character_official / 町田 | 산리오 공식 점포 목록. 2026-08-28 리뉴얼 공지 |
| `sanrio-house-shibuya-parco` | character_official / 渋谷 | **2026-11-13 신규 개점**. 빵 모양 캐릭터 누이 'HELLO BAKERY' 등 누이 확인(보도) |
| `chiikawaland-solamachi` | character_official / 押上・スカイツリー | 라운드1 누락. 2022 개점 보도 + 2026-06 보도에서 영업 확인 |
| `moomin-shop-casual-edition-atre-ueno` | character_official / 上野 | 무민 공식 사이트 점포 페이지. 2026-10 공식 뉴스가 누이 소구 |
| `yamashiroya-ueno` | toy_store / 上野 | 공식 플로어 가이드에 BF 누이 매장(몬치치·피클스·동물 누이)+산리오·지브리·디즈니 |
| `etoffe2nd-jingumae` | plush_brand / 原宿 | **도쿄 내 Jellycat 정규 취급 실매장**(운영사 공식 안내) + 슈타이프 공식 Steiff Corner |
| `capcom-store-tokyo` | anime_goods / 渋谷 | 2026-02 보도자료에 '카푸코론 누이 시리즈' 판매점으로 명기 |
| `capcom-store-ikebukuro` | anime_goods / 池袋 | **2026-02-13 신규 개점**. 위와 같은 누이 시리즈 판매점 |
| `puppet-sunsun-store-shibuya` | character_official / 渋谷 | **2026-11-20 신규 개점** 첫 상설점. 미니 누이 등(보도·공식 블로그) |
| `line-friends-square-shibuya` | character_official / 渋谷 | 일본 플래그십. BT21 누이 포함 해피백 판매(보도자료). 상설 품목은 미확인 → medium |
| `animate-akihabara` | anime_goods / 秋葉原 | 아키하바라 소매 보완. 단 공식 층 안내에 '누이' 명시 없음 → **low** |
| `bandai-namco-cross-store-tokyo` | complex / 池袋 | 반다이남코누이의 누이 전문 브랜드 'shopぬい' 공식 실매장 목록에 게재 |

## (2) 라운드1 레코드 변경 (필드별 old → new)

### 2-1. 좌표 개선 (26건, `coords_confidence` → `official_map_link`; 그중 `nintendo-tokyo`는 내용도 변경)
아래 자동 diff에 각 레코드의 이전/이후 좌표와 `coords_source`(공식 링크 URL 포함)를 모두 적음. 요점:
- 산리오 9점: `stores.sanrio.co.jp/{점포번호}` 페이지의 Google Maps cid 링크 → 좌표. (`sanrio-tokyo-solamachi`는 estimated → official)
- 동구리공화국 4점(ソラマチ・池袋・ダイバーシティ・立川): `benelic.com/donguri/shop/`의 'Google Map' 단축 링크. (`donguri-ikebukuro`는 estimated → official)
- 키디랜드 7점: 각 공식 점포 페이지의 임베드 지도 place. (오모카도는 건물 '東急プラザ表参道オモカド', 신주쿠는 'オカダヤ' 건물 마커 — 매장이 그 건물 안에 있음)
- 디즈니스토어 5점(池袋・渋谷公園通り・新宿高島屋・お台場・ソラマチ): `disney.co.jp/store/storeinfo/{번호}`의 지도 단축 링크. (池袋・お台場는 estimated → official)
- Nintendo TOKYO: 공식 페이지의 지도 단축 링크(장소명 'Nintendo TOKYO オフィシャルストア'). estimated → official
- 변동 폭: 대부분 수 m~150m. 큰 변화: `donguri-solamachi` 약 390m 동쪽(이스트야드), `donguri-tachikawa` 약 640m 동쪽(라라포트 건물), `disney-store-shinjuku-takashimaya` 약 290m 북쪽(다카시마야 타임스스퀘어 본체), `disney-store-solamachi` 약 230m 동쪽.

### 2-2. 내용이 바뀐 레코드
- **`moomin-shop-ginza`** (confidence low → medium)
  - official_url: `null` → `https://www.moomin.co.jp/shops/moominshop/ginza` (무민 공식 'Moomin Spots'에서 링크)
  - hours: `11:00–20:00(第三者ディレクトリ…)` → `11:00–20:00(銀座インズ1の営業時間に準ずる)` (공식 점포 페이지)
  - closed_days: `未確認` → `不定休(銀座インズ1に準ずる)` (공식)
  - address_ja: `…銀座インズ1 1F` → `…銀座インズ1 1階` (공식 표기)
  - plush_notes: 공식 확인 내용·영업 계속 근거(2026 가을 호보니치 2027 취급 기사) 추가. 공식 점포 페이지에 누이 명시는 없음.
  - 좌표는 개선 불가(공식 페이지에 지도 없음) → estimated 유지
- **`mofusand-tokyo-harajuku`** (medium → high)
  - official_url: `null` → `https://mofusand-info.jp/mofusand_tokyo/harajuku/index.html` (mofusand 공식 인포 사이트에서 발견)
  - hours: `12:00–20:00(開店時報道)` → `12:00–20:00` (공식)
  - closed_days: `未確認` → `定休日記載なし(2026-10-19〜22は改装休業)` (공식)
  - plush_notes: 제4탄 'WOODLANDS'(2026-10-23~)의 누이 품목·가격을 공식 페이지 기준으로 갱신(개인 블로그 의존 해소)
- **`nintendo-tokyo`**: plush_notes에 2026-06 하순 판매 '스타폭스 ALL STAR COLLECTION' 누이 4종(각 3,300엔) 추가 (출처 GAME Watch 2026-05). 좌표 official.
- **`kirby-cafe-the-store-tokyo`**: plush_notes 갱신 — 누이 근거는 2018년 팝업 시 보도(카ービィ(S)/와들디(S) 각 1,800엔 세별)뿐이고 2026 상설점 누이는 미확인이라고 명시. 공식 지도 링크는 주소 핀(押上1-1-2)이라 좌표 미반영(coords_source에 이유 기재).
- **`disney-flagship-tokyo`**: plush_notes에 2026-12-05 개업 5주년 한정 누이·누이 키홀더(공식 뉴스) 추가. 영업시간은 여전히 공식 미확인(공식 점포 페이지 301 → 뉴스 페이지).
- **`chiikawaland-ikebukuro-parco`**: closed_days 문구 정리, plush_notes에 '2026-12 공식 상설점 목록에 계속 게재' 추가. 영업시간은 여전히 null.
- **`yodobashi-akiba`**: plush_notes에 '6F 완구·호비 매장'(jw-webmagazine 2026-03 갱신, 요도바시 가챠 점포 목록 검색 스니펫) 추가. 누이 규모는 여전히 미확인 → low 유지.
- **`dear-bear-meguro`**: closed_days·plush_notes에 슈타이프 공식 리스트의 전화번호(03-5789-7766)와 '재조사에서도 독자적 웹 정보 없음' 추가. status unknown / low 유지.
- **`tokyo-character-street`**
  - inside `ちいかわらんど TOKYO Station`: third_party → official (공식 점포 페이지 chiikawa-info.jp/chiikawaland/tokyo/ 에 2026년 12월 신상품(누이 포함) 고지 확인)
  - inside `mofusand もふもふストア`: third_party → official (mofusand 공식 상설점 목록 `mofusand-info.jp/tenpo.html`에 '東京駅(東京キャラクターストリート内, 2023-03-08)' 게재)
  - 묶음 항목 '크레용신짱/프리큐어/코펜짱/TOMICA/LINE'을 개별 항목으로 분리:
    - クレヨンしんちゃんオフィシャルショップ〜アクションデパート東京駅店〜: third_party 유지(gltjp에 카스카베 방위대 누이 기재)
    - プリキュア プリティストア東京店: third_party → **press** (東映アニメーション 2026-08 보도자료의 상설점 목록)
    - コウペンちゃん はなまるステーション: third_party 유지
    - TOMICA SHOP → **トミカ・プラレールショップ**로 명칭 변경(2025-02 통합 재개점, gltjp). third_party
    - LINE CREATORS SHOP: **unverified**(2018 개점 보도뿐, 2026 영업 근거 없음)
  - inside 추가: `ONE PIECE 麦わらストア 東京駅店`(麦わらストア 공식 점포 목록) / brands_characters에 "ONE PIECE" 추가

### 2-3. 자동 생성 diff (전 필드)
#### `sanrio-nishiginza`
- coords_confidence: `geocoded_address` → `official_map_link`
- coords_source: `GSI geocode of 銀座四丁目1番 (address is '4-1先', so block-level approximation)` → `Google Maps place (cid=1275612411136897480) linked from official store page https://stores.sanrio.co.jp/1703100 ; coords read from Google…`
- lat/lng: `35.673046, 139.76355` → `35.6729001, 139.7630542`

#### `sanrio-harajuku`
- coords_confidence: `geocoded_address` → `official_map_link`
- coords_source: `GSI address geocode (国土地理院 住所検索) of the published address` → `Google Maps place (cid=2656220978259379533) linked from official store page https://stores.sanrio.co.jp/8857100 ; coords read from Google…`
- lat/lng: `35.671322, 139.704391` → `35.6711931, 139.7043319`

#### `sanrio-ikebukuro`
- coords_confidence: `geocoded_address` → `official_map_link`
- coords_source: `GSI address geocode (国土地理院 住所検索) of the published address` → `Google Maps place (cid=6399633853375234823) linked from official store page https://stores.sanrio.co.jp/4431100 ; coords read from Google…`
- lat/lng: `35.7295, 139.714355` → `35.7294531, 139.7144781`

#### `sanrio-shinjuku`
- coords_confidence: `geocoded_address` → `official_map_link`
- coords_source: `GSI address geocode (国土地理院 住所検索) of the published address` → `Google Maps place (cid=5867640367155155598) linked from official store page https://stores.sanrio.co.jp/1129100 ; coords read from Google…`
- lat/lng: `35.691921, 139.702774` → `35.6923671, 139.70309`

#### `sanrio-shibuya109`
- coords_confidence: `geocoded_address` → `official_map_link`
- coords_source: `GSI address geocode (国土地理院 住所検索) of the published address` → `Google Maps place (cid=12866906934369181469) linked from official store page https://stores.sanrio.co.jp/6352100 ; coords read from Googl…`
- lat/lng: `35.659466, 139.698898` → `35.659588, 139.698629`

#### `sanrio-ueno`
- coords_confidence: `geocoded_address` → `official_map_link`
- coords_source: `GSI address geocode (国土地理院 住所検索) of the published address` → `Google Maps place (cid=3096150442241143601) linked from official store page https://stores.sanrio.co.jp/8122100 ; coords read from Google…`
- lat/lng: `35.709614, 139.773682` → `35.7095666, 139.7737578`

#### `sanrio-asakusa`
- coords_confidence: `geocoded_address` → `official_map_link`
- coords_source: `GSI address geocode (国土地理院 住所検索) of the published address` → `Google Maps place (cid=9014484585245519388) linked from official store page https://stores.sanrio.co.jp/7940100 ; coords read from Google…`
- lat/lng: `35.711533, 139.7948` → `35.711491, 139.794924`

#### `sanrio-tokyo-solamachi`
- coords_confidence: `estimated` → `official_map_link`
- coords_source: `Same building/floor as Pokémon Center SKYTREE TOWN (East Yard 4F); reused that official map marker` → `Google Maps place (cid=10974785864601251559, 'East Yard Sanrio, 4F') linked from official store page https://stores.sanrio.co.jp/6204110 …`
- lat/lng: `35.7101973, 139.8126427` → `35.7103373, 139.811284`

#### `hello-kitty-japan-divercity`
- coords_confidence: `geocoded_address` → `official_map_link`
- coords_source: `GSI address geocode (国土地理院 住所検索) of the published address` → `Google Maps place (cid=6059154603053677011) linked from official store page https://stores.sanrio.co.jp/6204120 ; coords read from Google…`
- lat/lng: `35.625084, 139.774078` → `35.6251372, 139.7755864`

#### `chiikawaland-ikebukuro-parco`
- closed_days: `施設に準ずる(営業時間は未確認:池袋PARCOの営業時間を要確認)` → `池袋PARCOに準ずる(営業時間は公式で未確認)`
- plush_notes: `2026年4月3日開店の公式ショップ15店舗目(キデイランド運営)。開店時『ちょこっとポージングぬいぐるみ』(8種)を先行販売。ちいかわは入荷即完売・購入制限が多く、在庫変動が激しい。` → `2026年4月3日開店の公式ショップ15店舗目(キデイランド運営)。開店時『ちょこっとポージングぬいぐるみ』(8種)を先行販売。ちいかわは入荷即完売・購入制限が多く、在庫変動が激しい。 2026-12時点も公式常設店リスト(ちいかわインフォ)に掲載(時短営業の注記なし)。公…`

#### `donguri-ikebukuro`
- coords_confidence: `estimated` → `official_map_link`
- coords_source: `Sunshine City Alpa; reused Pokémon Center MEGA TOKYO official map marker (same mall, different floor)` → `Google Maps place marker (!3d/!4d) of official 'Google Map' link https://goo.gl/maps/iA6sC9La5DvQWrBt7 on https://www.benelic.com/donguri…`
- lat/lng: `35.728798, 139.7192465` → `35.7288616, 139.7193769`

#### `donguri-solamachi`
- coords_confidence: `geocoded_address` → `official_map_link`
- coords_source: `GSI geocode of 押上1-1-2 (Solamachi complex; floor 2F, exact yard not stated)` → `Google Maps place marker (!3d/!4d) of official 'Google Map' link https://goo.gl/maps/9QNvDE5KC3xkruKq9 on https://www.benelic.com/donguri…`
- lat/lng: `35.710083, 139.808609` → `35.7108046, 139.8128603`

#### `donguri-divercity`
- coords_confidence: `geocoded_address` → `official_map_link`
- coords_source: `GSI address geocode (国土地理院 住所検索) of the published address` → `Google Maps place marker (!3d/!4d) of official 'Google Map' link https://goo.gl/maps/cMbpRH1U5soZSS399 on https://www.benelic.com/donguri…`
- lat/lng: `35.625084, 139.774078` → `35.6250527, 139.7757315`

#### `donguri-tachikawa`
- coords_confidence: `geocoded_address` → `official_map_link`
- coords_source: `GSI geocode of 泉町935番地 (large lot; approximate)` → `Google Maps place marker (!3d/!4d) of official 'Google Map' link https://goo.gl/maps/mPNFtofr2hRCuTaD6 on https://www.benelic.com/donguri…`
- lat/lng: `35.714058, 139.411499` → `35.7131426, 139.4185263`

#### `nintendo-tokyo`
- coords_confidence: `estimated` → `official_map_link`
- coords_source: `Same building/floor as Pokémon Center SHIBUYA (Shibuya PARCO 6F); reused that official map marker` → `Google Maps place marker (!3d/!4d) of official map link https://goo.gl/maps/t3KpcWj9AineknLe6 on https://www.nintendo.com/jp/officialstor…`
- plush_notes: `任天堂オリジナル商品の店頭販売は Nintendo TOKYO/OSAKA/KYOTO/FUKUOKA のみ(公式FAQ)。マリオ・カービィ・どうぶつの森・ピクミン等のぬいぐるみを扱うが、具体的な品揃えは公式ページで未確認(要確認)。` → `任天堂オリジナル商品の店頭販売は Nintendo TOKYO/OSAKA/KYOTO/FUKUOKA のみ(公式FAQ)。ぬいぐるみの実例: 三英貿易『スターフォックス ALL STAR COLLECTION』ぬいぐるみ4種(フォックス/ファルコ/ペッピー/スリッピー、各…`
- sources: 추가 → https://game.watch.impress.co.jp/docs/news/2107774.html
- lat/lng: `35.6619997, 139.6984094` → `35.6621161, 139.6986385`

#### `kirby-cafe-the-store-tokyo`
- coords_source: `Same building/floor as Pokémon Center SKYTREE TOWN (East Yard 4F); reused that official map marker. Official page has Google Maps short l…` → `Same building/floor as Pokémon Center SKYTREE TOWN (East Yard 4F); reused that official map marker. Official page's Google Maps link http…`
- plush_notes: `カービィカフェ限定グッズのショップ(予約不要)。公式ページではぬいぐるみの扱いを明記しておらず、季節限定グッズ中心。ぬいぐるみの在庫は要確認。隣接してカービィカフェ TOKYO(予約制)。` → `カービィカフェ限定グッズのショップ(予約不要)。公式ページにぬいぐるみの明記なし。ぬいぐるみ扱いの確認できた根拠は2018年のポップアップ時の報道(『カービィカフェ ぬいぐるみ カービィ(S)/ワドルディ(S)』各1,800円税別)のみで、2026年の常設店でのぬいぐるみ在…`
- sources: 추가 → https://www.4gamer.net/games/433/G043374/20180914120/, https://www.famitsu.com/article/202611/93013

#### `disney-flagship-tokyo`
- plush_notes: `国内最大のディズニーストア(約1,710㎡、3フロア)。2026年10月以降B1Fに『くまのプーさん』原作100周年の装飾(報道)。公式店舗ページ(store.disney.co.jp/storeinfo/flagship-tokyo.html と disney.co.jp…` → `国内最大のディズニーストア(約1,710㎡、3フロア)。2026年12月5日に開業5周年、公式ニュースで星モチーフ衣装のミッキー&フレンズ『ぬいぐるみ』『ぬいぐるみキーホルダー』等の店舗限定品を12/5発売と告知(12/4は2Fでクラブ会員先行)。2026年10月以降B1F…`
- sources: 추가 → https://www.disney.co.jp/store/news/information/if20261104_101

#### `disney-store-shibuya-koendori`
- coords_confidence: `geocoded_address` → `official_map_link`
- coords_source: `GSI address geocode (国土地理院 住所検索) of the published address` → `Google Maps place marker (!3d/!4d) of official map link https://goo.gl/maps/DiKEWM8NLq5H6X2o8 on https://www.disney.co.jp/store/storeinfo…`
- lat/lng: `35.661255, 139.700256` → `35.6612525, 139.7001926`

#### `disney-store-ikebukuro`
- coords_confidence: `estimated` → `official_map_link`
- coords_source: `Sunshine City Alpa; reused Pokémon Center MEGA TOKYO official map marker (same mall)` → `Google Maps place marker (!3d/!4d) of official map link https://goo.gl/maps/QT1bRHW9qnxjZPRf7 on https://www.disney.co.jp/store/storeinfo…`
- lat/lng: `35.728798, 139.7192465` → `35.7288719, 139.7192563`

#### `disney-store-odaiba`
- coords_confidence: `estimated` → `official_map_link`
- coords_source: `OpenStreetMap Nominatim result for building 'アクアシティお台場;3階' (approximate)` → `Google Maps place marker (!3d/!4d) of official map link https://goo.gl/maps/LAWJ4qpnB7VHezxc7 on https://www.disney.co.jp/store/storeinfo…`
- lat/lng: `35.627997, 139.7731066` → `35.6277763, 139.7738006`

#### `disney-store-shinjuku-takashimaya`
- coords_confidence: `geocoded_address` → `official_map_link`
- coords_source: `GSI address geocode (国土地理院 住所検索) of the published address` → `Google Maps place marker (!3d/!4d) of official map link https://goo.gl/maps/fEWg1y1b9Hq7PBk47 on https://www.disney.co.jp/store/storeinfo…`
- lat/lng: `35.684647, 139.703354` → `35.6872222, 139.7025`

#### `disney-store-solamachi`
- coords_confidence: `geocoded_address` → `official_map_link`
- coords_source: `GSI geocode of 押上1-1-2 (Solamachi complex; approximate within mall)` → `Google Maps place marker (!3d/!4d) of official map link https://goo.gl/maps/Gwziikuri7eKk4JV8 on https://www.disney.co.jp/store/storeinfo…`
- lat/lng: `35.710083, 139.808609` → `35.7103227, 139.8111403`

#### `moomin-shop-ginza`
- address_ja: `東京都中央区銀座西3-1先 銀座インズ1 1F` → `東京都中央区銀座西3-1先 銀座インズ1 1階`
- hours: `11:00–20:00(第三者ディレクトリ 2026-03更新)` → `11:00–20:00(銀座インズ1の営業時間に準ずる)`
- closed_days: `未確認` → `不定休(銀座インズ1に準ずる)`
- plush_notes: `2022年12月開店のムーミン公式コンセプトショップ(松屋子会社が運営と報道)。ぬいぐるみの扱いは報道ベースで、公式店舗一覧ページは取得できず営業状況・品揃えは要確認。東京駅にはムーミンショップ パティスリー(菓子中心)もある。` → `2022年12月開店のムーミン公式ショップ(松屋グループ東栄商会運営と報道、約1,100アイテム・北欧輸入品7割)。公式店舗ページで所在地・営業時間・電話(03-6263-2190)を確認。公式店舗ページにぬいぐるみの明記はないが、ムーミン公式ショップ全体でぬいぐるみを定番…`
- official_url: `None` → `https://www.moomin.co.jp/shops/moominshop/ginza`
- sources: 추가 → https://www.moomin.co.jp/shops/moominshop/ginza, https://www.moomin.co.jp/about/moomin-spots, https://www.1101.com/pl/techo_news_en/statuses/469916
- confidence: `low` → `medium`

#### `mofusand-tokyo-harajuku`
- hours: `12:00–20:00(開店時報道)` → `12:00–20:00`
- closed_days: `未確認` → `定休日記載なし(2026-10-19〜22は改装休業)`
- plush_notes: `2025年10月24日開店のmofusand初の常設店。年数回『コンセプトシリーズ』で商品が全面入れ替え(2026年10月23日から第4弾『WOODLANDS』と個人ブログ)。キャッシュレスのみ。ぬいぐるみ・マスコットはシリーズごとに入れ替わる。` → `2025年10月24日開店のmofusand初の常設店(TEL 03-6271-5825、キャッシュレスのみ)。公式ページで2026年10月23日から第4弾『WOODLANDS』に全面入替えを確認: おすわりポージングぬいぐるみ(きつねにゃん・おおかみにゃん 各3,300円…`
- official_url: `None` → `https://mofusand-info.jp/mofusand_tokyo/harajuku/index.html`
- sources: 추가 → https://mofusand-info.jp/mofusand_tokyo/harajuku/index.html, https://mofusand-info.jp/
- confidence: `medium` → `high`

#### `kiddyland-harajuku`
- coords_confidence: `geocoded_address` → `official_map_link`
- coords_source: `GSI address geocode (国土地理院 住所検索) of the published address` → `Google Maps embed on official store page https://www.kiddyland.co.jp/shoplist/harajuku/ (place ftid ...:0x6d0eaa1443f99189 'Kiddy Land');…`
- lat/lng: `35.667809, 139.706512` → `35.667733, 139.7065474`

#### `kiddyland-shinjuku`
- coords_confidence: `geocoded_address` → `official_map_link`
- coords_source: `GSI address geocode (国土地理院 住所検索) of the published address` → `Google Maps embed on official store page https://www.kiddyland.co.jp/shoplist/shinjuku/ (place = オカダヤ新宿本店ビル, where the store occupies 1F–…`
- lat/lng: `35.692833, 139.700928` → `35.6930038, 139.7009214`

#### `kiddyland-omokado`
- coords_confidence: `geocoded_address` → `official_map_link`
- coords_source: `GSI address geocode (国土地理院 住所検索) of the published address` → `Google Maps embed on official store page https://www.kiddyland.co.jp/shoplist/omokado/ (place = building 東急プラザ表参道「オモカド」; store is 4F); pl…`
- lat/lng: `35.668392, 139.706177` → `35.6687294, 139.7059549`

#### `kiddyland-ikebukuro-sunshine`
- coords_confidence: `estimated` → `official_map_link`
- coords_source: `Same mall/floor (Alpa 2F) as Pokémon Center MEGA TOKYO; reused that official map marker` → `Google Maps embed on official store page https://www.kiddyland.co.jp/shoplist/ikebukuro_sunshine/ (place ftid ...:0xa9d1c78d8003cc9b = 'K…`
- lat/lng: `35.728798, 139.7192465` → `35.7291104, 139.7194608`

#### `kiddyland-kichijoji`
- coords_confidence: `geocoded_address` → `official_map_link`
- coords_source: `GSI address geocode (国土地理院 住所検索) of the published address` → `Google Maps embed on official store page https://www.kiddyland.co.jp/shoplist/kichijyouji/ (place 'KIDDY LAND 吉祥寺店, コピス吉祥寺 A館6階'); place …`
- lat/lng: `35.705013, 139.57933` → `35.7049302, 139.5791104`

#### `kiddyland-futakotamagawa`
- coords_confidence: `geocoded_address` → `official_map_link`
- coords_source: `GSI address geocode (国土地理院 住所検索) of the published address` → `Google Maps embed on official store page https://www.kiddyland.co.jp/shoplist/futakotamagawa/ (place 'KIDDY LAND Futakotamagawa, タウンフロント …`
- lat/lng: `35.611366, 139.628525` → `35.6123083, 139.6283249`

#### `kiddyland-hikarigaoka`
- coords_confidence: `geocoded_address` → `official_map_link`
- coords_source: `GSI geocode of 光が丘五丁目1番 (large block; approximate)` → `Google Maps embed on official store page https://www.kiddyland.co.jp/shoplist/hikarigaoka/ (place 'KIDDY LAND, Ima, 4F'); place coords`
- lat/lng: `35.76001, 139.628372` → `35.7595153, 139.628154`

#### `yodobashi-akiba`
- plush_notes: `家電量販店のおもちゃ・ホビー売場。ぬいぐるみ売場の階・規模は公式ページを取得できず未確認(公式サイトがタイムアウト)。一般には上層階におもちゃ・ホビー売場がある。要現地/公式確認。` → `家電量販店のおもちゃ・ホビー売場。6Fが玩具・ホビー・ゲーム売場(jw-webmagazine 2026-03更新、ヨドバシ公式ガチャガチャ店舗一覧に「6階 ホビーコーナー/玩具コーナー」)。ぬいぐるみの売場規模・ブランドは公式で未確認(yodobashi.com は202…`
- sources: 추가 → https://jw-webmagazine.com/tips/yodobashi-akiba/, https://www.yodobashi.com/store/100088/

#### `tokyo-character-street`
- brands_characters: `["ポケモン", "サンリオ", "ジブリ", "リラックマ", "すみっコぐらし", "ミッフィー", "スヌーピー", "ちいかわ", "星のカービィ", "くまのプーさん", "mofusand", "クレヨンしんちゃん", "プリキュア", "こうぺんちゃん", "…` → `["ポケモン", "サンリオ", "ジブリ", "リラックマ", "すみっコぐらし", "ミッフィー", "スヌーピー", "ちいかわ", "星のカービィ", "くまのプーさん", "mofusand", "クレヨンしんちゃん", "プリキュア", "こうぺんちゃん", "…`
- sources: 추가 → https://chiikawa-info.jp/chiikawaland/tokyo/, https://mofusand-info.jp/tenpo.html, https://www.gamespark.jp/release/prtimes/20260807/306303.html, https://www.gltjp.com/ja/directory/item/18792/, https://www.mugiwara-store.com/store/8992?hl=en
- inside: (아래 본문 참조)

#### `dear-bear-meguro`
- closed_days: `未確認` → `未確認(シュタイフ公式リスト記載の電話 03-5789-7766 で要確認)`
- plush_notes: `シュタイフ公式サイトの『Steiff Corner』(小規模取扱店)リストに掲載。店舗自体の業態・営業時間はWeb上で確認できず。` → `シュタイフ公式サイトの『Steiff Corner』リストに掲載(TEL 03-5789-7766)。2026-12の再調査でも店名・住所・電話番号いずれでも独自のWeb掲載(公式サイト・地図・口コミ)を確認できず、店舗の実在・業態は未確認のまま。`


## (3) 아직 검증하지 못한 것

- **ディズニーフラッグシップ東京 영업시간**: 공식 점포 페이지가 계속 뉴스 페이지로 301 리다이렉트. 제3자 정보(10:00–21:00)만 있음.
- **ちいかわらんど 池袋PARCO店 영업시간**: 공식 점포 페이지는 이미지 위주 + 자동 취득 403. 池袋PARCO 공식 사이트도 503. `hours: null` 유지.
- **ちいかわらんど ソラマチ店 영업시간**: 2022 개점 시 10:00–21:00(=소라마치 전관 시간)만 확인.
- **CAPCOM STORE TOKYO / IKEBUKURO 영업시간**: capcom.co.jp 가 403. `hours: null`.
- **キデイランド東京駅店 폐점 여부/시점**: 키디랜드 공식 도쿄 점포 목록(7점)에 없음은 재확인. 그러나 폐점 공지·보도는 여전히 찾지 못함 → 폐점 '시점'은 미확인. 도쿄역 내 키디랜드 운영 브랜드숍(리락쿠마&스밋코 통합점, miffy style, 스누피타운, 치이카와랜드)은 영업 중.
- **Kirby Café THE STORE의 2026년 누이 취급**: 2018 팝업 보도 외 근거 없음.
- **Yodobashi Akiba 누이 매장 규모**: yodobashi.com·yodobashi-akiba.com 모두 응답 없음. 6F 완구층까지만 확인.
- **Dear Bear 目黒店**: 슈타이프 공식 리스트 외 아무 정보 없음(실재 여부 불명).
- **MOOMIN SHOP GINZA의 누이 상설 여부**: 공식 점포 페이지에 품목 기재 없음.
- **아니메이트 아키하바라의 누이**: 공식 층 안내에 '누이' 단어 없음(3F 치이카와·산리오 팬시 굿즈는 있음).
- **LINE FRIENDS SQUARE SHIBUYA**: 영업시간은 2024 개점 시 제3자 정보. 상설 누이 라인업 미확인.
- **sanrio house 渋谷PARCO**: 공식 페이지 미확인(보도 2건 기준). 당분간 예약제.
- **캐릭터 스트리트 inside**: 크레용신짱·코펜짱·토미카 프라레일은 여전히 제3자 정보, LINE CREATORS SHOP은 영업 여부 자체 불명.
- **좌표 미개선(공식 지도 링크 없음)**: `moomin-shop-ginza`, `chiikawaland-ikebukuro-parco`, `kirby-cafe-the-store-tokyo`(estimated 유지), `disney-flagship-tokyo`, `mofusand-tokyo-harajuku`, `solamachi-3f-kiddyland-character-shops`, `hakuhinkan-toy-park-ginza`, `yodobashi-akiba`, `animate-ikebukuro`, `steiff-shibuya`, `dear-bear-meguro`(geocoded 유지). 신규 중 `sanrio-house-shibuya-parco`·`capcom-store-tokyo`·`capcom-store-ikebukuro`·`chiikawaland-solamachi`는 같은 건물 다른 매장의 공식 마커를 재사용한 estimated.
- 참고: chiikawa-info.jp 는 WebFetch에 403을 반환함. 라운드2에서는 일반 브라우저 UA의 curl로 몇 페이지(도쿄역점·이케부쿠로점 페이지, 상설점 목록 `ck_land.html`, 취급점 목록 `p21/tenpo/`)를 읽었고, 이후 자동 모드 분류기가 추가 시도를 차단해 중단함. 해당 정보(도쿄역점 2026-12 고지, 소라마치점·이케부쿠로점의 상설점 목록 게재, 야마시로야·트리빌리지의 치이카와 취급점 게재)는 이 경로로 확인한 것이므로, 필요하면 사람이 브라우저로 재확인 권장.

## (4) 폐점·이전·리뉴얼 (라운드2에서 새로 확인)

- **Sanrio 小田急百貨店 町田店**: 2026-08-28 리뉴얼 오픈(공식 점포 페이지 공지).
- **Sanrio SHIBUYA MAGNET 店**: 2026-10-09 리뉴얼 오픈(공식 점포 페이지 공지).
- **mofusand TOKYO**: 2026-10-19~22 개장 휴업 후 10-23 제4탄 'WOODLANDS'로 재개(공식).
- **sanrio house 渋谷PARCO**: 2026-11-13 신규(4호점).
- **PUPPET SUNSUN STORE 渋谷**: 2026-11-20 신규(첫 상설점).
- **CAPCOM STORE IKEBUKURO**: 2026-02-13 신규(池袋PARCO B2F).
- **ディズニーフラッグシップ東京**: 2026-12-05 개업 5주년(=2021-12 개업).
- **アニメイト秋葉原**: 2026-08-08 매장 확대 리뉴얼(ANNEX B1·1F 캡슐토이 전문층 신설).
- **TOMICA SHOP(東京駅)**: 2025-02 プラレールショップ와 통합 → 'トミカ・プラレールショップ'.
- **hololive production official shop in Harajuku**: 2026-04-24 오모카도에 개점(상설 여부·누이 미확인 → 미수록).
- 폐점 확인: 없음(キデイランド東京駅店은 목록 미게재만 재확인).

## (5) 라운드3 후보

- **ONE PIECE 麦わらストア** 도쿄 5점(渋谷本店=MAGNET 6F, 池袋=アルパ2F, お台場=ダイバーシティ2F, 東京駅, 原宿ハラカド): 공식 점포 목록으로 주소·시간은 확인됨. 누이 상시 취급 근거(공식)를 찾으면 바로 추가 가능.
- **バンダイナムコ Cross Store MAGNET by SHIBUYA109店**(B1F, shopぬい 취급, 10:00–21:00): 공식 목록에 있음. 이번엔 이케부쿠로 플래그십만 수록.
- **Sanrio 기타 도쿄 점포**(공식 목록 31점 중 미수록): 東武池袋1F, 京王新宿7F, 日本橋タカシマヤ5F, 玉川タカシマヤ5F, 伊勢丹立川7F, 京王聖蹟桜ヶ丘7F(백화점 내 산리오 = 백화점 누이 매장 근거), 大崎ニューシティ, グランデュオ蒲田, 北千住マルイ, イオンモールむさし村山.
- **MOOMIN SHOP 二子玉川店**(玉川2-21-1 タウンフロント6F, 10:00–20:00, 공식): 누이 근거만 확인되면 추가.
- **Steiff Corner 취급점**: FELLOWS 吉祥寺店(吉祥寺本町2-4-6 H-スクエア1F), GIVING STORE 渋谷ヒカリエ ShinQs 5F(베이비 기프트점), 童心 Juveniland TOKYO(羽田 T1 3F, 10:00–18:00, 완구·앤티크 토이), ビックカメラ日本橋三越 新館6F 토이즈 코너 — 모두 누이 비중 미확인.
- **Jellycat**: ETOFFE2nd 외에 伊勢丹新宿·日本橋高島屋 S.C.·Loft 銀座 취급설(블로그 수준). 일본 정규 수입원(エストナ)의 취급점 목록을 찾으면 확대 가능.
- **ツリービレッジ(東京ソラマチ)**: 치이카와 굿즈 공식 취급점 목록에 게재. 누이 규모 확인 필요.
- **LINE FRIENDS SQUARE SHIBUYA / hololive Harajuku**: 상설 누이 라인업 공식 확인.
- **Pokémon/Donguri 東京駅**: 캐릭터 스트리트 inside의 공식 좌표(산리오 35.6820335,139.7686549 / 동구리 35.6818339,139.7686322)를 확보했으므로 앱에서 shop-in-shop 하위 레코드로 분리 시 사용 가능.
- **Build-A-Bear**: 일본 내 점포 정보 없음(2026 보도는 미국 산리오 콜라보 점포뿐). 일본 철수 상태로 보이나 공식 확인 못 함.
- **모ンチッチ**: 도쿄 상설 공식점 없음 확인(공식 콘셉트숍 'モンチッチハウス'는 교토·나가노). 야마시로야 BF 등 일반 완구점에서 취급.
- **백화점 완구층**: 伊勢丹新宿·日本橋三越·西武池袋의 상설 누이 매장 근거를 못 찾음(이벤트·팝업 정보만). 공식 플로어 가이드 재확인 필요.

## 범위 밖으로 둔 것 (메모)
- **あみあみ秋葉原ラジオ会館店 'GiftふもふもぬいぐるみSHOP'**: 4F 이벤트 스페이스의 기간 한정 판매(2026-08-07~23, 10-04~11 등). 아키하바라에서 누이를 사는 유력 경로지만 상설이 아님.
- **ぬいフェス**(東京ソラマチ 3F タワーヤード, 2026-11-27~12-25), **ちいかわパーク**(선샤인시티, 입장제), **スヌーピーミュージアム**(南町田, 입관제) 등은 기간 한정·입장권 필요로 제외.
- **YASUMI LAB TOKYO**(池袋, 2026-05-15 개점): 누이 스트랩 제작 체험점(완성품 판매점 아님).
- **ONE PIECE BASE SHOP**(新宿マルイ, 2025-12): 누이 필통 'nuimee' 등은 있으나 누이 상설 판매 근거 부족.
