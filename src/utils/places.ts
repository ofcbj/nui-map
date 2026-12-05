import placeIdsData from '../data/place-ids.json';
import { GOOGLE_MAPS_API_KEY } from '../config';
import { loadGoogleMaps } from '../hooks/useGoogleMap';
import type { Shop } from '../types';

/**
 * 가게 id → Google place_id.
 * Google Maps Platform 약관상 place_id는 영구 저장할 수 있지만, 사진·좌표·영업시간 같은
 * Places 응답 내용은 저장하면 안 되므로 사진은 상세 화면을 열 때마다 받아온다.
 */
export interface PlaceIdEntry {
  place_id: string;
  /** auto: 자동 매칭(거리 기준 통과) / confirmed: 사람이 확인 */
  match: 'auto' | 'confirmed';
}

export const PLACE_IDS = placeIdsData as Record<string, PlaceIdEntry>;

async function placesLib(): Promise<google.maps.PlacesLibrary> {
  await loadGoogleMaps(GOOGLE_MAPS_API_KEY);
  return (await google.maps.importLibrary('places')) as google.maps.PlacesLibrary;
}

export interface PlacePhoto {
  thumb: string;
  full: string;
  authors: { name: string; uri: string | null }[];
}

export interface PlacePhotos {
  mapsUri: string | null;
  photos: PlacePhoto[];
}

const photoCache = new Map<string, Promise<PlacePhotos>>();

/** 같은 세션에서 같은 가게를 다시 열 때는 요청하지 않도록 메모리에만 캐시한다. */
export function fetchPlacePhotos(placeId: string, max = 8): Promise<PlacePhotos> {
  let p = photoCache.get(placeId);
  if (!p) {
    p = (async () => {
      const { Place } = await placesLib();
      const place = new Place({ id: placeId });
      await place.fetchFields({ fields: ['photos', 'googleMapsURI'] });
      return {
        mapsUri: place.googleMapsURI ?? null,
        photos: (place.photos ?? []).slice(0, max).map((ph) => ({
          thumb: ph.getURI({ maxHeight: 240 }),
          full: ph.getURI({ maxWidth: 1600, maxHeight: 1600 }),
          authors: ph.authorAttributions.map((a) => ({ name: a.displayName, uri: a.uri })),
        })),
      };
    })();
    p.catch(() => photoCache.delete(placeId));
    photoCache.set(placeId, p);
  }
  return p;
}

export interface PlaceCandidate {
  id: string;
  name: string;
  address: string;
  distanceM: number;
  businessStatus: string | null;
}

function distanceM(a: google.maps.LatLngLiteral, b: google.maps.LatLngLiteral): number {
  const R = 6371000;
  const rad = (d: number) => (d * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat);
  const dLng = rad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return Math.round(2 * R * Math.asin(Math.sqrt(h)));
}

/** 개발용 매칭 화면에서 쓰는 후보 검색(가게 이름 + 주소, 우리 좌표 근처 우선). */
export async function searchPlaceCandidates(shop: Shop): Promise<PlaceCandidate[]> {
  const { Place } = await placesLib();
  const origin = { lat: shop.lat, lng: shop.lng };
  const { places } = await Place.searchByText({
    textQuery: `${shop.name_ja} ${shop.address_ja}`.trim(),
    fields: ['id', 'displayName', 'formattedAddress', 'location', 'businessStatus'],
    locationBias: { center: origin, radius: 500 },
    language: 'ja',
    region: 'jp',
    maxResultCount: 5,
  });
  return places.map((p) => ({
    id: p.id,
    name: p.displayName ?? '',
    address: p.formattedAddress ?? '',
    distanceM: p.location ? distanceM(origin, p.location.toJSON()) : Infinity,
    businessStatus: p.businessStatus ? String(p.businessStatus) : null,
  }));
}
