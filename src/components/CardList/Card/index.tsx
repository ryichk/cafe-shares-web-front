import Link from 'next/link';
import React from 'react';

import { LocationIcon } from '../../../icons';
import type { Cafe } from '../../../lib/cafes/types';
import { ATTRIBUTE_LABELS, AttributeIcon, type AttributeKey } from '../../AttributeIcon';
import { CafePhoto } from '../../CafePhoto';
import { FavoriteButton } from '../../FavoriteButton';
import { OpenNowBadge } from '../../OpenNowBadge';

const BADGE_KEYS: Array<AttributeKey> = [
  'wifi',
  'privateRoom',
  'nonSmoking',
  'parking',
  'petAllowed',
  'cardAccepted',
];

export const AttributeBadges: React.FC<{ cafe: Cafe; size?: 'sm' | 'md' }> = ({
  cafe,
  size = 'sm',
}) => {
  const active = BADGE_KEYS.filter((key) => cafe.attributes[key]);
  return (
    <ul className='flex flex-wrap gap-1.5 empty:hidden' aria-label='属性'>
      <li className='contents'>
        <OpenNowBadge openingHours={cafe.openingHours} closedDays={cafe.closedDays} size={size} />
      </li>
      {active.map((key) => (
        <li
          key={key}
          className={`inline-flex items-center gap-1 rounded-full bg-brand-soft font-medium text-brand-strong ${
            size === 'md' ? 'px-3 py-1 text-sm' : 'px-2.5 py-0.5 text-xs'
          }`}
        >
          <AttributeIcon attribute={key} classes={size === 'md' ? 'h-4 w-4' : 'h-3.5 w-3.5'} />
          {ATTRIBUTE_LABELS[key]}
        </li>
      ))}
    </ul>
  );
};

export const Card: React.FC<{ cafe: Cafe }> = ({ cafe }) => (
  <Link
    href={`/cafe/${cafe.id}`}
    className='group block overflow-hidden rounded-card border border-line bg-surface shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-brand hover:shadow-lg active:translate-y-0'
  >
    <CafePhoto imageUrl={cafe.imageUrl} name={cafe.name} className='aspect-[16/10]'>
      <div
        className='pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/45 to-transparent'
        aria-hidden='true'
      />
      {cafe.genreLabel ? (
        <span className='absolute bottom-3 left-3 rounded-full bg-black/55 px-2.5 py-0.5 text-xs font-medium text-white backdrop-blur-sm'>
          {cafe.genreLabel}
        </span>
      ) : null}
      <FavoriteButton cafe={cafe} />
      {cafe.budgetLabel ? (
        <span className='absolute bottom-3 right-3 rounded-full bg-surface/90 px-2.5 py-0.5 text-xs font-bold text-brand-strong backdrop-blur-sm'>
          予算 {cafe.budgetLabel}
        </span>
      ) : null}
    </CafePhoto>
    <div className='space-y-2.5 p-4 sm:p-5'>
      <h2 className='text-lg font-bold leading-snug text-ink group-hover:text-brand-strong'>
        {cafe.name}
      </h2>
      {cafe.catchCopy ? (
        <p className='line-clamp-2 text-sm leading-relaxed text-muted'>{cafe.catchCopy}</p>
      ) : null}
      <AttributeBadges cafe={cafe} />
      <p className='flex items-center gap-1 border-t border-line pt-2.5 text-xs text-muted'>
        <LocationIcon classes='h-4 w-4 shrink-0 text-brand-strong' />
        <span>
          {cafe.areaLabel}
          {cafe.stationName ? `・${cafe.stationName}駅` : ''}
        </span>
      </p>
    </div>
  </Link>
);
