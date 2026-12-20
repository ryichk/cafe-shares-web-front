import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';

import { CafeMap } from '../../components/CafeMap';
import { CafeSkeleton } from '../../components/CafeSkeleton';
import { CardList } from '../../components';
import type { Cafe, CafeSearchParams, CafeSearchResult } from '../../lib/cafes/types';
import { serializeSearchParams } from '../../lib/cafes/search-params';
import { filterOpenNow } from '../../lib/open-now';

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
  // 営業中判定はクライアント側で日本時間を使って行う（バッジと同じ理由）。
  // 判定前（now=null）は絞り込み前の店舗を一瞬見せないようスケルトンを出す。
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    if (!searchParams.openNow) return;
    const update = () => setNow(new Date());
    update();
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, [searchParams.openNow]);
  const visibleCafes =
    searchParams.openNow && now ? filterOpenNow(cafes, now) : cafes;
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
    <section className='mx-auto max-w-6xl px-4 py-6 sm:py-8'>
      {/* 件数と表示切り替えはスクロール追従。クレジット表示はフッターに置く */}
      <div className='sticky top-[3.75rem] z-30 mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-surface/90 px-4 py-2.5 shadow-sm backdrop-blur'>
        <p className='text-sm text-muted' aria-live='polite'>
          {searchParams.openNow && !now ? (
            // 判定前（SSR・ハイドレーション前）は未絞り込みの件数を営業中と表示しない
            <>営業中を確認中…</>
          ) : searchParams.openNow ? (
            <>
              表示中{' '}
              <span className='text-lg font-bold text-brand-strong'>
                {visibleCafes.length.toLocaleString()}
              </span>{' '}
              件が営業中
              <span className='ml-1 text-xs'>
                {hasMore
                  ? `（全${totalCount.toLocaleString()}件から順に読み込み中、判定できない店舗は除く）`
                  : `（全${totalCount.toLocaleString()}件中、判定できない店舗は除く）`}
              </span>
            </>
          ) : (
            <>
              <span className='text-lg font-bold text-brand-strong'>
                {totalCount.toLocaleString()}
              </span>{' '}
              件のカフェ
            </>
          )}
        </p>
        <div
          className='flex rounded-full border border-line bg-surface-muted p-1'
          role='group'
          aria-label='表示切り替え'
        >
            <button
              type='button'
              aria-pressed={view === 'list'}
              onClick={() => setView('list')}
              className={
                view === 'list'
                  ? 'rounded-full bg-brand-strong px-4 py-1.5 text-sm font-bold text-on-brand shadow-sm transition'
                  : 'rounded-full px-4 py-1.5 text-sm font-medium text-muted transition hover:text-ink'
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
                  ? 'rounded-full bg-brand-strong px-4 py-1.5 text-sm font-bold text-on-brand shadow-sm transition'
                  : 'rounded-full px-4 py-1.5 text-sm font-medium text-muted transition hover:text-ink'
              }
            >
              地図
            </button>
        </div>
      </div>

      {initialResult.unavailable ? (
        <div className='rounded-3xl border border-dashed border-line bg-surface-muted px-6 py-12 text-center'>
          <p className='text-lg font-bold text-ink'>現在、店舗情報を取得できません</p>
          <p className='mt-2 text-sm text-muted'>
            時間をおいて再度お試しください。条件を変えると表示される場合があります。
          </p>
          <Link
            href='/'
            className='btn btn-sm mt-5 border-brand-strong bg-brand-strong text-on-brand'
          >
            条件をリセットして探す
          </Link>
        </div>
      ) : totalCount === 0 ? (
        <div className='rounded-3xl border border-dashed border-line bg-surface-muted px-6 py-12 text-center'>
          <p className='text-lg font-bold text-ink'>条件に合うカフェが見つかりませんでした</p>
          <p className='mt-2 text-sm text-muted'>
            条件を1つ外すか、エリアを広げると見つかるかもしれません。
          </p>
          <Link
            href='/'
            className='btn btn-sm mt-5 border-brand-strong bg-brand-strong text-on-brand'
          >
            条件をリセットして探す
          </Link>
        </div>
      ) : searchParams.openNow && !now ? (
        <CafeSkeleton />
      ) : view === 'map' ? (
        <>
          <CafeMap cafes={visibleCafes} />
          {hasMore ? (
            <div className='mt-5 text-center'>
              <button
                type='button'
                onClick={() => void loadMore()}
                disabled={loading}
                className='btn btn-sm border-brand-strong bg-brand-strong text-on-brand disabled:opacity-60'
              >
                {loading ? '読み込み中…' : 'さらに読み込む'}
              </button>
            </div>
          ) : null}
        </>
      ) : visibleCafes.length === 0 && !hasMore && !loading ? (
        <div className='rounded-3xl border border-dashed border-line bg-surface-muted px-6 py-12 text-center'>
          <p className='text-lg font-bold text-ink'>いま営業中のカフェが見つかりませんでした</p>
          <p className='mt-2 text-sm text-muted'>
            営業時間を判定できない店舗は表示していません。「営業中」条件を外すと全店舗が見られます。
          </p>
        </div>
      ) : (
        <>
          <CardList cafes={visibleCafes} />
          {loading ? (
            <div className='mt-5' aria-label='読み込み中'>
              <CafeSkeleton />
            </div>
          ) : null}
          {hasMore ? <div ref={sentinelRef} /> : null}
        </>
      )}
    </section>
  );
};
