import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';

import hotpepperImg from '../../assets/images/hotpepper-s.gif';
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
  const [nextStart, setNextStart] = useState(
    initialResult.start + initialResult.returnedCount,
  );
  const [loading, setLoading] = useState(false);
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
    if (!sentinel || !hasMore) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          void loadMore();
        }
      },
      { rootMargin: '0px', threshold: 0 },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [hasMore, loadMore]);

  return (
    <div className='container max-w-full mx-auto py-7'>
      <div className='flex max-w-md m-auto mb-5 text-gray-600'>
        <span className='m-auto'>{totalCount.toLocaleString()} cafes</span>
        <div className='m-auto'>
          <Image src={hotpepperImg} alt='Powered by ホットペッパーグルメ Webサービス' />
        </div>
      </div>
      <div className='flex flex-wrap lg:flex-row sm:flex-col sm:justify-center'>
        {initialResult.unavailable ? (
          <p className='m-10'>現在、店舗情報を取得できません。時間をおいて再度お試しください。</p>
        ) : totalCount === 0 ? (
          <p className='m-10'>お探しの条件では検索結果がヒットしませんでした。</p>
        ) : (
          <CardList cafes={cafes} />
        )}
      </div>
      {loading ? <p className='text-center text-gray-500'>Loading...</p> : null}
      {hasMore ? <div ref={sentinelRef} /> : null}
    </div>
  );
};
