import { useEffect, useRef, useState } from 'react';
import { GOOGLE_MAP_ID, MOBILE_QUERY, TOKYO_CENTER } from '../config';

declare global {
  interface Window {
    __nuiMapInit?: () => void;
    gm_authFailure?: () => void;
  }
}

let loadPromise: Promise<void> | null = null;

/** Maps JavaScript API 스크립트를 한 번만 넣는다(StrictMode에서 effect가 두 번 돌아도 안전). */
export function loadGoogleMaps(apiKey: string): Promise<void> {
  if (window.google?.maps?.marker) return Promise.resolve();
  if (loadPromise) return loadPromise;

  loadPromise = new Promise<void>((resolve, reject) => {
    window.__nuiMapInit = () => resolve();
    const params = new URLSearchParams({
      key: apiKey,
      v: 'weekly',
      language: 'ja',
      region: 'JP',
      libraries: 'marker',
      loading: 'async',
      callback: '__nuiMapInit',
    });
    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?${params}`;
    script.async = true;
    script.onerror = () => {
      loadPromise = null;
      script.remove();
      reject(new Error('Google マップのスクリプトを読み込めませんでした。'));
    };
    document.head.appendChild(script);
  });
  return loadPromise;
}

export function useGoogleMap(apiKey: string) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [map, setMap] = useState<google.maps.Map | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    // 키가 거부되면(리퍼러 제한 등) Google이 이 전역 함수를 호출한다.
    window.gm_authFailure = () =>
      setError('Google マップの認証に失敗しました。API キーのウェブサイト制限にこの URL が含まれているか確認してください。');

    loadGoogleMaps(apiKey)
      .then(() => {
        if (cancelled || !containerRef.current) return;
        setMap(
          new google.maps.Map(containerRef.current, {
            center: TOKYO_CENTER,
            zoom: 12,
            mapId: GOOGLE_MAP_ID,
            // スマホではズームボタン等を出さず、ピンチ操作に任せる
            disableDefaultUI: window.matchMedia(MOBILE_QUERY).matches,
            mapTypeControl: false,
            streetViewControl: false,
            fullscreenControl: false,
            clickableIcons: false,
            gestureHandling: 'greedy',
          }),
        );
      })
      .catch((e: Error) => {
        if (!cancelled) setError(e.message);
      });

    return () => {
      cancelled = true;
    };
  }, [apiKey]);

  return { containerRef, map, error };
}
