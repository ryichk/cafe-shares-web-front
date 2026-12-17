import Link from 'next/link';
import React from 'react';

import type { Cafe } from '../../../lib/cafes/types';
import { LocationIcon } from '../../../icons';

const BADGES: Array<{ key: keyof Cafe['attributes']; label: string }> = [
  { key: 'wifi', label: 'Wi-Fi' },
  { key: 'privateRoom', label: '個室' },
  { key: 'nonSmoking', label: '禁煙席' },
  { key: 'parking', label: '駐車場' },
  { key: 'petAllowed', label: 'ペット可' },
  { key: 'cardAccepted', label: 'カード可' },
];

export const AttributeBadges: React.FC<{ cafe: Cafe }> = ({ cafe }) => {
  const active = BADGES.filter(({ key }) => cafe.attributes[key]);
  if (active.length === 0) return null;
  return (
    <ul className='flex flex-wrap gap-1' aria-label='属性'>
      {active.map(({ key, label }) => (
        <li
          key={key}
          className='rounded-full bg-brand-soft px-2 py-0.5 text-xs font-medium text-brand-strong'
        >
          {label}
        </li>
      ))}
    </ul>
  );
};

export const Card: React.FC<{ cafe: Cafe }> = ({ cafe }) => (
  <Link
    href={`/cafe/${cafe.id}`}
    className='block overflow-hidden rounded-card border border-line bg-surface shadow-sm transition hover:shadow-md'
  >
    <div
      className='h-44 bg-surface-muted bg-cover bg-center'
      style={{ backgroundImage: `url(${cafe.imageUrl})` }}
      role='img'
      aria-label={cafe.name}
    />
    <div className='space-y-2 p-4'>
      <h2 className='text-lg font-bold leading-snug text-ink'>{cafe.name}</h2>
      {cafe.catchCopy ? <p className='text-sm text-muted'>{cafe.catchCopy}</p> : null}
      <AttributeBadges cafe={cafe} />
      <p className='flex items-center gap-1 text-xs text-muted'>
        <LocationIcon classes='h-4 w-4 shrink-0' />
        <span>
          {cafe.areaLabel}
          {cafe.stationName ? `・${cafe.stationName}駅` : ''}
          {cafe.budgetLabel ? `・予算 ${cafe.budgetLabel}` : ''}
        </span>
      </p>
      <p className='text-xs text-muted'>{cafe.genreLabel}</p>
    </div>
  </Link>
);
