import { useRouter } from 'next/router';
import { useState } from 'react';

import { largeAreas } from '../data';
import { CheckIcon, LocationIcon, SearchIcon } from '../icons';
import type { CafeSearchParams } from '../lib/cafes/types';
import { serializeSearchParams } from '../lib/cafes/search-params';
import { ATTRIBUTE_LABELS, AttributeIcon, type AttributeKey } from './AttributeIcon';
import { SearchModal } from './SearchModal';

const CHIP_KEYS: Array<AttributeKey> = [
  'wifi',
  'privateRoom',
  'nonSmoking',
  'parking',
  'petAllowed',
  'cardAccepted',
];

/**
 * ヒーロー検索パネル。
 * エリア選択・キーワード・条件チップを1つのまとまりにし、
 * チップは1タップで検索へ反映、詳細条件はボトムシート（SearchModal）で開く。
 * 将来の属性（電源など）もチップとして追加できる形にしている。
 */
export interface SearchControlsProps {
  searchParams: CafeSearchParams;
  /** 見出し上の小さいラベル（エリアページ用に差し替え可能） */
  eyebrow?: string;
  /** H1見出し（エリアページ用に差し替え可能） */
  heading?: React.ReactNode;
  /** 見出し下の説明文（エリアページ用に差し替え可能） */
  description?: string;
}

export const SearchControls: React.FC<SearchControlsProps> = ({
  searchParams,
  eyebrow = '目的に合うカフェ探し',
  heading,
  description = '作業、打ち合わせ、ペットとの時間。エリアと条件で、目的に合うカフェを絞り込めます。',
}) => {
  const router = useRouter();
  const [keyword, setKeyword] = useState(searchParams.keyword);
  const apply = (next: CafeSearchParams) => {
    void router.push(`/search/${serializeSearchParams({ ...next, start: 1 })}`);
  };

  return (
    <section className='hero-band relative overflow-hidden border-b border-line'>
      <div className='hero-pattern pointer-events-none absolute inset-0' aria-hidden='true' />
      <div className='relative mx-auto max-w-6xl px-4 pb-8 pt-8 sm:pb-10 sm:pt-12'>
        <p className='text-xs font-bold tracking-[0.2em] text-terracotta-strong'>{eyebrow}</p>
        <h1 className='mt-2 text-3xl font-bold leading-tight text-ink sm:text-4xl'>
          {heading ?? (
            <>
              今日のカフェを、
              <br className='sm:hidden' />
              条件で見つける。
            </>
          )}
        </h1>
        <p className='mt-2 max-w-xl text-sm text-muted sm:text-base'>{description}</p>

        <div className='mt-6 rounded-3xl border border-line bg-surface/95 p-4 shadow-md backdrop-blur sm:p-5'>
          <form
            className='flex flex-col gap-2 sm:flex-row'
            onSubmit={(event) => {
              event.preventDefault();
              apply({ ...searchParams, keyword: keyword.trim() });
            }}
          >
            <label className='relative shrink-0 sm:w-48'>
              <span className='sr-only'>エリア</span>
              <LocationIcon classes='pointer-events-none absolute left-3 top-1/2 z-10 h-5 w-5 -translate-y-1/2 text-brand-strong' />
              <select
                className='select w-full border border-line bg-surface-muted/60 pl-10 font-medium text-ink'
                value={searchParams.areaCode}
                onChange={(event) => apply({ ...searchParams, areaCode: event.target.value })}
              >
                {largeAreas.map((area) => (
                  <option key={area.code} value={area.code}>
                    {area.name}
                  </option>
                ))}
              </select>
            </label>
            <label className='relative flex-1'>
              <span className='sr-only'>キーワード（駅名・店名）</span>
              <SearchIcon classes='pointer-events-none absolute left-3 top-1/2 z-10 h-5 w-5 -translate-y-1/2 text-muted' />
              <input
                type='search'
                value={keyword}
                onChange={(event) => setKeyword(event.target.value)}
                placeholder='駅名・店名で探す（例: 恵比寿）'
                className='input w-full border border-line bg-surface-muted/60 pl-10 text-ink placeholder:text-muted'
              />
            </label>
            <button
              type='submit'
              className='btn border-brand-strong bg-brand-strong px-6 text-on-brand hover:opacity-90'
            >
              <SearchIcon classes='h-5 w-5' />
              探す
            </button>
          </form>

          <div className='mt-4 flex flex-wrap items-center gap-2'>
            <button
              type='button'
              aria-pressed={searchParams.openNow}
              onClick={() => apply({ ...searchParams, openNow: !searchParams.openNow })}
              className={
                searchParams.openNow
                  ? 'btn btn-sm gap-1.5 rounded-full border-brand-strong bg-brand-strong text-on-brand shadow-sm'
                  : 'btn btn-sm gap-1.5 rounded-full border-line bg-surface text-ink hover:border-brand hover:bg-brand-soft'
              }
            >
              {searchParams.openNow ? (
                <CheckIcon classes='h-4 w-4' />
              ) : (
                <span className='h-2 w-2 rounded-full bg-emerald-500' aria-hidden='true' />
              )}
              営業中
            </button>
            {CHIP_KEYS.map((key) => {
              const active = searchParams[key];
              return (
                <button
                  key={key}
                  type='button'
                  aria-pressed={active}
                  onClick={() => apply({ ...searchParams, [key]: !active })}
                  className={
                    active
                      ? 'btn btn-sm gap-1.5 rounded-full border-brand-strong bg-brand-strong text-on-brand shadow-sm'
                      : 'btn btn-sm gap-1.5 rounded-full border-line bg-surface text-ink hover:border-brand hover:bg-brand-soft'
                  }
                >
                  {active ? (
                    <CheckIcon classes='h-4 w-4' />
                  ) : (
                    <AttributeIcon attribute={key} classes='h-4 w-4 text-brand-strong' />
                  )}
                  {ATTRIBUTE_LABELS[key]}
                </button>
              );
            })}
            <SearchModal />
          </div>
        </div>
      </div>
    </section>
  );
};
