import { useEffect, useRef, useState, type PointerEvent } from 'react';

export type SheetState = 'peek' | 'half' | 'full';

export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mql = window.matchMedia(query);
    const on = () => setMatches(mql.matches);
    mql.addEventListener('change', on);
    return () => mql.removeEventListener('change', on);
  }, [query]);
  return matches;
}

/** 各状態のシートの高さ(px)。peek は検索欄まで見える高さ */
function snapHeights(vh: number): Record<SheetState, number> {
  return { peek: 152, half: Math.round(vh * 0.5), full: vh - 56 };
}

/**
 * スマホ用ボトムシート。ハンドルをドラッグすると一番近い高さに吸着し、タップすると一段ずつ広がる。
 */
export function useBottomSheet() {
  const [state, setState] = useState<SheetState>('half');
  const [vh, setVh] = useState(() => window.innerHeight);
  const [dragHeight, setDragHeight] = useState<number | null>(null);
  const drag = useRef<{ y: number; h: number; moved: boolean } | null>(null);

  useEffect(() => {
    const on = () => setVh(window.innerHeight);
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);

  const heights = snapHeights(vh);
  const snapped = heights[state];
  const clamp = (h: number) => Math.min(heights.full, Math.max(heights.peek - 40, h));

  const end = (e: PointerEvent) => {
    const d = drag.current;
    drag.current = null;
    setDragHeight(null);
    if (!d) return;
    if (!d.moved) {
      setState((s) => (s === 'peek' ? 'half' : s === 'half' ? 'full' : 'half'));
      return;
    }
    const h = clamp(d.h - (e.clientY - d.y));
    const nearest = (Object.keys(heights) as SheetState[]).reduce((a, b) =>
      Math.abs(heights[a] - h) <= Math.abs(heights[b] - h) ? a : b,
    );
    setState(nearest);
  };

  const handleProps = {
    onPointerDown(e: PointerEvent<HTMLElement>) {
      drag.current = { y: e.clientY, h: snapped, moved: false };
      e.currentTarget.setPointerCapture(e.pointerId);
    },
    onPointerMove(e: PointerEvent<HTMLElement>) {
      const d = drag.current;
      if (!d) return;
      const dy = e.clientY - d.y;
      if (Math.abs(dy) > 5) d.moved = true;
      if (d.moved) setDragHeight(clamp(d.h - dy));
    },
    onPointerUp: end,
    onPointerCancel: end,
  };

  return {
    state,
    setState,
    /** 今の見た目の高さ(ドラッグ中は指に追従) */
    height: dragHeight ?? snapped,
    /** 吸着後の高さ(地図の表示領域はこちらに合わせる) */
    snappedHeight: snapped,
    dragging: dragHeight !== null,
    handleProps,
  };
}
