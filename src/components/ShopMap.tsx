import { useEffect, useRef } from 'react';
import type { Shop } from '../types';
import { CATEGORIES } from '../categories';
import { useGoogleMap } from '../hooks/useGoogleMap';
import { GOOGLE_MAPS_API_KEY } from '../config';

interface Props {
  shops: Shop[];
  visibleIds: Set<string>;
  selectedId: string | null;
  onSelect: (id: string) => void;
}

function makePin(shop: Shop, selected: boolean): HTMLElement {
  const { color } = CATEGORIES[shop.category];
  const pin = new google.maps.marker.PinElement({
    background: shop.status === 'closed' ? '#9a9a9a' : color,
    borderColor: selected ? '#222' : '#ffffff',
    glyphColor: '#ffffff',
    scale: selected ? 1.4 : 1,
  });
  return pin.element;
}

export function ShopMap({ shops, visibleIds, selectedId, onSelect }: Props) {
  const { containerRef, map, error } = useGoogleMap(GOOGLE_MAPS_API_KEY);
  const markersRef = useRef(new Map<string, google.maps.marker.AdvancedMarkerElement>());
  const onSelectRef = useRef(onSelect);
  onSelectRef.current = onSelect;

  // 가게 목록이 바뀌면 마커를 새로 만든다.
  useEffect(() => {
    if (!map) return;
    const markers = markersRef.current;
    for (const shop of shops) {
      const marker = new google.maps.marker.AdvancedMarkerElement({
        position: { lat: shop.lat, lng: shop.lng },
        title: shop.name_ja,
        content: makePin(shop, false),
        gmpClickable: true,
      });
      marker.addListener('click', () => onSelectRef.current(shop.id));
      markers.set(shop.id, marker);
    }
    return () => {
      for (const m of markers.values()) m.map = null;
      markers.clear();
    };
  }, [map, shops]);

  // 검색·필터 결과만 지도에 남기고, 결과 전체가 보이게 화면을 맞춘다.
  useEffect(() => {
    if (!map) return;
    const bounds = new google.maps.LatLngBounds();
    let count = 0;
    for (const shop of shops) {
      const marker = markersRef.current.get(shop.id);
      if (!marker) continue;
      const visible = visibleIds.has(shop.id);
      marker.map = visible ? map : null;
      if (visible) {
        bounds.extend(marker.position!);
        count++;
      }
    }
    if (count === 1) {
      map.panTo(bounds.getCenter());
      map.setZoom(Math.max(map.getZoom() ?? 12, 15));
    } else if (count > 1) {
      map.fitBounds(bounds, 48);
    }
  }, [map, shops, visibleIds]);

  // 선택된 가게 강조 + 이동
  useEffect(() => {
    if (!map || !selectedId) return;
    const marker = markersRef.current.get(selectedId);
    const shop = shops.find((s) => s.id === selectedId);
    if (!marker || !shop) return;
    marker.content = makePin(shop, true);
    marker.zIndex = 1000;
    map.panTo({ lat: shop.lat, lng: shop.lng });
    if ((map.getZoom() ?? 12) < 15) map.setZoom(15);
    return () => {
      marker.content = makePin(shop, false);
      marker.zIndex = null;
    };
  }, [map, shops, selectedId]);

  return (
    <div className="map-wrap">
      <div ref={containerRef} className="map" />
      {error && <div className="map-error">{error}</div>}
    </div>
  );
}
