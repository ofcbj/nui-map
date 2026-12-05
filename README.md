# 東京ぬいぐるみマップ

도쿄에서 누이구루미(ぬいぐるみ)를 파는 가게를 지도에 표시하고, 캐릭터·가게 이름·지역·역으로 검색하는 웹 앱입니다. 화면은 일본어입니다.

- 가게 62곳 (캐릭터 공식 매장, 인형 브랜드, 완구점, 애니메이션 굿즈 매장, 복합 시설)
- 가게마다 취급 캐릭터, 영업시간, 가까운 역, 출처, 정보 신뢰도
- Google 지도에 방문자가 올린 매장 사진 (Places API)
- 캐릭터별 공식 온라인숍의 인형 목록 링크
- 스마트폰: 전체 화면 지도 + 아래에서 끌어올리는 목록

## 실행

```bash
npm install
npm run dev
```

`http://localhost:5173/nui-map/` 를 엽니다. Google Maps API 키에 `localhost:5173` 사이트 제한이 걸려 있어서 포트는 5173으로 고정입니다.

## 배포

`main` 브랜치에 푸시하면 GitHub Actions가 GitHub Pages로 배포합니다([.github/workflows/deploy.yml](.github/workflows/deploy.yml)). 배포 경로가 `/nui-map/` 이라서 [vite.config.ts](vite.config.ts)의 `base`가 `/nui-map/` 입니다.

## Google Maps API 키

[src/config.ts](src/config.ts)에 있습니다. Maps JavaScript API와 Places API (New)를 쓰고, Google Cloud Console에서 웹사이트 제한(localhost:5173, GitHub Pages 도메인)과 API 제한을 걸어 둡니다. 로컬에서 다른 키를 쓰려면 `.env.local`에 `VITE_GOOGLE_MAPS_API_KEY=...`를 넣습니다.

## 데이터

| 파일 | 내용 |
|---|---|
| `research/shops.json`, `research/notes.md` | 1차 조사 결과 (42곳) |
| `research/round2/shops.json`, `research/round2/changes.md` | 2차 조사 결과 (62곳, 1차 포함) |
| `research/official-stores.json` | 캐릭터별 공식 온라인숍 링크 |
| `src/data/shops.json`, `src/data/official-stores.json` | 앱이 읽는 데이터. `npm run import-shops`로 research에서 생성 |
| `src/data/place-ids.json` | 가게 ↔ Google place_id 매칭 |

조사 결과를 고친 뒤에는 `npm run import-shops`를 실행합니다. 새 가게를 추가하면 개발 서버에서 `http://localhost:5173/nui-map/#places` 화면을 열어 place_id를 매칭하고 저장합니다.

Google Maps Platform 약관상 place_id는 저장할 수 있지만 사진·좌표·영업시간 같은 Places 응답은 저장할 수 없습니다. 그래서 사진은 상세 화면을 열 때마다 불러오고, 사진마다 올린 사람을 표시합니다.
