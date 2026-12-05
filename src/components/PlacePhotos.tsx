import { useEffect, useRef, useState } from 'react';
import { fetchPlacePhotos, type PlacePhotos as Photos } from '../utils/places';

/**
 * Google マップにユーザーが投稿した店舗写真。規約上、写真ごとに投稿者の表示が必要。
 */
export function PlacePhotos({ placeId }: { placeId: string }) {
  const [data, setData] = useState<Photos | null>(null);
  const [error, setError] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const touchX = useRef<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    setData(null);
    setError(false);
    setOpen(null);
    fetchPlacePhotos(placeId)
      .then((d) => !cancelled && setData(d))
      .catch(() => !cancelled && setError(true));
    return () => {
      cancelled = true;
    };
  }, [placeId]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight' && data) setOpen((i) => (i! + 1) % data.photos.length);
      if (e.key === 'ArrowLeft' && data) setOpen((i) => (i! - 1 + data.photos.length) % data.photos.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, data]);

  if (error) return <div className="photos-msg">店舗写真を読み込めませんでした。</div>;
  if (!data) return <div className="photos-strip loading" />;
  if (data.photos.length === 0) return <div className="photos-msg">Google マップに投稿された写真はありません。</div>;

  const current = open !== null ? data.photos[open] : null;

  return (
    <>
      <div className="photos-strip">
        {data.photos.map((p, i) => (
          <button key={p.thumb} className="photo" onClick={() => setOpen(i)}>
            <img src={p.thumb} alt="" loading="lazy" referrerPolicy="origin" />
            {p.authors[0] && <span className="by">{p.authors[0].name}</span>}
          </button>
        ))}
      </div>
      <div className="photos-credit">
        写真：Google マップのユーザー投稿
        {data.mapsUri && (
          <>
            {' · '}
            <a href={data.mapsUri} target="_blank" rel="noreferrer">
              写真をもっと見る
            </a>
          </>
        )}
      </div>

      {current && (
        <div
          className="lightbox"
          onClick={() => setOpen(null)}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            // 左右スワイプで前後の写真へ
            const start = touchX.current;
            touchX.current = null;
            if (start === null) return;
            const dx = e.changedTouches[0].clientX - start;
            if (Math.abs(dx) < 50) return;
            const n = data.photos.length;
            setOpen((i) => (dx < 0 ? (i! + 1) % n : (i! - 1 + n) % n));
          }}
        >
          <img src={current.full} alt="" referrerPolicy="origin" onClick={(e) => e.stopPropagation()} />
          <div className="lightbox-bar" onClick={(e) => e.stopPropagation()}>
            <span>
              {open! + 1} / {data.photos.length} · 撮影：{' '}
              {current.authors.map((a, i) => (
                <span key={i}>
                  {i > 0 && ', '}
                  {a.uri ? (
                    <a href={a.uri} target="_blank" rel="noreferrer">
                      {a.name}
                    </a>
                  ) : (
                    a.name
                  )}
                </span>
              ))}
            </span>
            <span>
              <button onClick={() => setOpen((open! - 1 + data.photos.length) % data.photos.length)}>‹</button>
              <button onClick={() => setOpen((open! + 1) % data.photos.length)}>›</button>
              <button onClick={() => setOpen(null)}>✕</button>
            </span>
          </div>
        </div>
      )}
    </>
  );
}
