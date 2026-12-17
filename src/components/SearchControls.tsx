import { useRouter } from 'next/router';

import { largeAreas } from '../data';
import type { CafeSearchParams } from '../lib/cafes/types';
import { serializeSearchParams } from '../lib/cafes/search-params';
import { SearchModal } from './SearchModal';

type ChipKey = 'wifi' | 'privateRoom' | 'nonSmoking' | 'parking' | 'petAllowed' | 'cardAccepted';

const CHIPS: Array<{ key: ChipKey; label: string }> = [
  { key: 'wifi', label: 'Wi-Fi' },
  { key: 'privateRoom', label: '個室' },
  { key: 'nonSmoking', label: '禁煙席' },
  { key: 'parking', label: '駐車場' },
  { key: 'petAllowed', label: 'ペット可' },
  { key: 'cardAccepted', label: 'カード可' },
];

/**
 * モバイルファーストの検索コントロール。
 * エリア選択と条件チップは1タップで検索へ反映し、詳細条件はボトムシート（SearchModal）で開く。
 * 将来の属性（電源など）もチップとして追加できる形にしている。
 */
export const SearchControls: React.FC<{ searchParams: CafeSearchParams }> = ({
  searchParams,
}) => {
  const router = useRouter();
  const apply = (next: CafeSearchParams) => {
    void router.push(`/search/${serializeSearchParams({ ...next, start: 1 })}`);
  };

  return (
    <section className='mx-auto max-w-6xl px-4 pt-6'>
      <h1 className='text-2xl font-bold text-ink sm:text-3xl'>カフェを探す</h1>
      <p className='mt-1 text-sm text-muted'>エリアと条件で、目的に合うカフェを絞り込めます。</p>
      <div className='mt-4 flex flex-wrap items-center gap-2'>
        <label className='sr-only' htmlFor='area-select'>
          エリア
        </label>
        <select
          id='area-select'
          className='select select-bordered select-sm w-40 bg-surface text-ink'
          value={searchParams.areaCode}
          onChange={(event) => apply({ ...searchParams, areaCode: event.target.value })}
        >
          {largeAreas.map((area) => (
            <option key={area.code} value={area.code}>
              {area.name}
            </option>
          ))}
        </select>
        {CHIPS.map(({ key, label }) => {
          const active = searchParams[key];
          return (
            <button
              key={key}
              type='button'
              aria-pressed={active}
              onClick={() => apply({ ...searchParams, [key]: !active })}
              className={
                active
                  ? 'btn btn-sm rounded-full border-brand-strong bg-brand-strong text-on-brand'
                  : 'btn btn-sm rounded-full border-line bg-surface text-ink'
              }
            >
              {label}
            </button>
          );
        })}
        <SearchModal />
      </div>
    </section>
  );
};
