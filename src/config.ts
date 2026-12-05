// nui-map 전용 키(Maps JavaScript API + Places API (New)).
// Google Cloud Console에서 웹사이트 제한(localhost:5173, ofcbj.github.io)과 API 제한이 걸려 있다.
// 기존 tokyo-metro 키는 Places API (New) 요청이 ACCESS_DENIED로 거부되어 쓰지 않는다.
// 로컬에서 다른 키를 쓰려면 .env.local 에 VITE_GOOGLE_MAPS_API_KEY=... 를 둔다.
export const GOOGLE_MAPS_API_KEY: string =
  import.meta.env.VITE_GOOGLE_MAPS_API_KEY || 'AIzaSyA75ex0IoY75Un2rV_IGQFVEu4ai_YJZXg';

// AdvancedMarkerElement에는 mapId가 필요하다. 클라우드 지도 스타일을 만들면 그 ID로 바꾼다.
export const GOOGLE_MAP_ID: string = import.meta.env.VITE_GOOGLE_MAP_ID ?? 'DEMO_MAP_ID';

export const TOKYO_CENTER = { lat: 35.6812, lng: 139.7671 };

/** この幅以下はスマホ用レイアウト(全画面地図 + ボトムシート)。index.css の @media と揃える */
export const MOBILE_QUERY = '(max-width: 760px)';
