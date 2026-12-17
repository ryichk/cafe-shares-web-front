import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';

import hotpepperImg from '../../assets/images/hotpepper-s.gif';
import { CafeMap } from '../../components/CafeMap';
import { CafeSkeleton } from '../../components/CafeSkeleton';
import { CardList } from '../../components';
import type { Cafe, CafeSearchParams, CafeSearchResult } from '../../lib/cafes/types';
import { serializeSearchParams } from '../../lib/cafes/search-params';

export interface SearchResultContainerProps {
  initialResult: CafeSearchResult;
  searchParams: CafeSearchParams;
}

export const SearchResultContainer: React.FC<SearchResultContainerProps> = ({
  initialResult,
  searchParams,
}) => {
  const [cafes, setCafes] = useState<Array<Cafe>>(initialResult.cafes);
  const [totalCount] = useState(initialResult.totalCount);
  const [nextStart, setNextStart] = useState(initialResult.start + initialResult.returnedCount);
  const [loading, setLoading] = useState(false);
  const [view, setView] = useState<'list' | 'map'>('list');
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const loadingRef = useRef(false);

  const hasMore = !initialResult.unavailable && cafes.length < totalCount;

  const loadMore = useCallback(async () => {
    if (loadingRef.current) return;
    loadingRef.current = true;
    setLoading(true);
    try {
      const query = serializeSearchParams({ ...searchParams, start: nextStart });
      const response = await fetch(`/api/search?${query}`);
      const result = (await response.json()) as CafeSearchResult;
      if (result.cafes.length > 0) {
        setCafes((prev) => [...prev, ...result.cafes]);
        setNextStart(result.start + result.returnedCount);
      }
    } catch {
      // 取得失敗時は現在の表示を維持する
    } finally {
      loadingRef.current = false;
      setLoading(false);
    }
  }, [nextStart, searchParams]);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || !hasMore || view !== 'list') return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) void loadMore();
      },
      { rootMargin: '0px', threshold: 0 },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [hasMore, loadMore, view]);

  return (
    <section className='mx-auto max-w-6xl px-4 py-6'>
      <div className='mb-4 flex flex-wrap items-center justify-between gap-3'>
        <p className='text-sm text-muted'>
          <span className='font-bold text-ink'>{totalCount.toLocaleString()}</span> 件のカフェ
        </p>
        <div className='flex items-center gap-3'>
          <Image src={hotpepperImg} alt='Powered by ホットペッパーグルメ Webサービス' />
          <div className='join' role='group' aria-label='表示切り替え'>
            <button
              type='button'
              aria-pressed={view === 'list'}
              onClick={() => setView('list')}
              className={
                view === 'list'
                  ? 'btn btn-sm join-item border-brand-strong bg-brand-strong text-on-brand'
                  : 'btn btn-sm join-item border-line bg-surface text-ink'
              }
            >
              一覧
            </button>
            <button
              type='button'
              aria-pressed={view === 'map'}
              onClick={() => setView('map')}
              className={
                view === 'map'
                  ? 'btn btn-sm join-item border-brand-strong bg-brand-strong text-on-brand'
                  : 'btn btn-sm join-item border-line bg-surface text-ink'
              }
            >
              地図
            </button>
          </div>
        </div>
      </div>

      {initialResult.unavailable ? (
        <div className='rounded-card border border-line bg-surface-muted p-6 text-center'>
          <p className='font-bold text-ink'>現在、店舗情報を取得できません</p>
          <p className='mt-1 text-sm text-muted'>時間をおいて再度お試しください。</p>
        </div>
      ) : totalCount === 0 ? (
        <div className='rounded-card border border-line bg-surface-muted p-6 text-center'>
          <p className='font-bold text-ink'>条件に合うカフェが見つかりませんでした</p>
          <p className='mt-1 text-sm text-muted'>エリアや条件を変えてお試しください。</p>
        </div>
      ) : view === 'map' ? (
        <CafeMap cafes={cafes} />
      ) : (
        <>
          <CardList cafes={cafes} />
          {loading ? (
            <div className='mt-4'>
              <CafeSkeleton />
            </div>
          ) : null}
          {hasMore ? <div ref={sentinelRef} /> : null}
        </>
      )}
    </section>
  );
};
